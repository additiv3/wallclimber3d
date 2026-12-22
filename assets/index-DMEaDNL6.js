var Eu=Object.defineProperty;var wu=(i,t,e)=>t in i?Eu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var at=(i,t,e)=>wu(i,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xn="srgb",ca="srgb-linear",ha="linear",Ae="srgb";const Rl="300 es";function Tu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){const i=ua("canvas");return i.style.display="block",i}const Cl={};function fa(...i){const t="THREE."+i.shift();console.log(t,...i)}function th(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=th(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=th(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ri(...i){const t=i.join(" ");t in Cl||(Cl[t]=!0,$t(...i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Cu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class Vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const Js=Math.PI/180,lr=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Go(i,t){return(i%t+t)%t}function Pu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lu(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function Du(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function Iu(i,t=1){return t-Math.abs(Go(i,t*2)-t)}function Nu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zu(i,t){return i+Math.random()*(t-i)}function Ou(i){return i*(.5-Math.random())}function Bu(i){i!==void 0&&(Pl=i);let t=Pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gu(i){return i*Js}function ku(i){return i*lr}function Hu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wu(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*p,o*f,l*c);break;case"YZY":i.set(o*f,l*h,o*p,l*c);break;case"ZXZ":i.set(o*p,o*f,l*h,l*c);break;case"XZX":i.set(l*h,o*_,o*d,l*c);break;case"YXY":i.set(o*d,l*h,o*_,l*c);break;case"ZYZ":i.set(o*_,o*d,l*h,l*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ba(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ko(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=ba(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ho(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=ba(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Xu={DEG2RAD:Js,RAD2DEG:lr,generateUUID:ci,clamp:ue,euclideanModulo:Go,mapLinear:Pu,inverseLerp:Lu,lerp:$s,damp:Du,pingpong:Iu,smoothstep:Nu,smootherstep:Fu,randInt:Uu,randFloat:zu,randFloatSpread:Ou,seededRandom:Bu,degToRad:Gu,radToDeg:ku,isPowerOfTwo:Hu,ceilPowerOfTwo:Vu,floorPowerOfTwo:da,setQuaternionFromProperEuler:Wu,normalize:Ho,denormalize:ko},dl=class dl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let dt=dl;class yi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],v=r[a+3];if(p!==v||o!==f||c!==d||h!==_){let m=o*f+c*d+h*_+p*v;m<0&&(f=-f,d=-d,_=-_,v=-v,m=-m);let g=1-l;if(m<.9995){const M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,l=Math.sin(l*M)/T,o=o*g+f*l,c=c*g+d*l,h=h*g+_*l,p=p*g+v*l}else{o=o*g+f*l,c=c*g+d*l,h=h*g+_*l,p=p*g+v*l;const M=1/Math.sqrt(o*o+c*c+h*h+p*p);o*=M,c*=M,h*=M,p*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=l*_+h*p+o*d-c*f,t[e+1]=o*_+h*f+c*p-l*d,t[e+2]=c*_+h*d+l*f-o*p,t[e+3]=h*_-l*p-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),p=l(r/2),f=o(n/2),d=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=f*h*p+c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p-f*d*_;break;case"YXZ":this._x=f*h*p+c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p+f*d*_;break;case"ZXY":this._x=f*h*p-c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p-f*d*_;break;case"ZYX":this._x=f*h*p-c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p+f*d*_;break;case"YZX":this._x=f*h*p+c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p-f*d*_;break;case"XZY":this._x=f*h*p-c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p+f*d*_;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],p=e[10],f=n+l+p;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>p){const d=2*Math.sqrt(1+n-l-p);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>p){const d=2*Math.sqrt(1+l-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{const d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){const c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pl=class pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+o*c+a*p-l*h,this.y=n+o*h+l*c-r*p,this.z=s+o*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;let O=pl;const ka=new O,Ll=new yi,ml=class ml{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],p=n[7],f=n[2],d=n[5],_=n[8],v=s[0],m=s[3],g=s[6],M=s[1],T=s[4],x=s[7],y=s[2],b=s[5],u=s[8];return r[0]=a*v+l*M+o*y,r[3]=a*m+l*T+o*b,r[6]=a*g+l*x+o*u,r[1]=c*v+h*M+p*y,r[4]=c*m+h*T+p*b,r[7]=c*g+h*x+p*u,r[2]=f*v+d*M+_*y,r[5]=f*m+d*T+_*b,r[8]=f*g+d*x+_*u,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],p=h*a-l*c,f=l*o-h*r,d=c*r-a*o,_=e*p+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*o-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;let te=ml;const Ha=new te,Dl=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){const i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const _e=qu();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Yu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=ua("canvas")),Yi.width=t.width,Yi.height=t.height;const s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ua("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zu=0;class Vo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let Ku=0;const Wa=new O;class cn extends Vi{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,l=1023,o=1009,c=cn.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ci(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=300;cn.DEFAULT_ANISOTROPY=1;const gl=class gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ue(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,c=o[0],h=o[4],p=o[8],f=o[1],d=o[5],_=o[9],v=o[2],m=o[6],g=o[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,x=(d+1)/2,y=(g+1)/2,b=(h+f)/4,u=(p+v)/4,S=(_+m)/4;return T>x&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=u/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=S/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=u/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(p-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;let Le=gl;class Ju extends Vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class eh extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $u extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ya=class ya{constructor(t,e,n,s,r,a,l,o,c,h,p,f,d,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,p,f,d,_,v,m)}set(t,e,n,s,r,a,l,o,c,h,p,f,d,_,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=d,g[7]=_,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*p,_=l*h,v=l*p;e[0]=o*h,e[4]=-o*p,e[8]=c,e[1]=d+_*c,e[5]=f-v*c,e[9]=-l*o,e[2]=v-f*c,e[6]=_+d*c,e[10]=a*o}else if(t.order==="YXZ"){const f=o*h,d=o*p,_=c*h,v=c*p;e[0]=f+v*l,e[4]=_*l-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-l,e[2]=d*l-_,e[6]=v+f*l,e[10]=a*o}else if(t.order==="ZXY"){const f=o*h,d=o*p,_=c*h,v=c*p;e[0]=f-v*l,e[4]=-a*p,e[8]=_+d*l,e[1]=d+_*l,e[5]=a*h,e[9]=v-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){const f=a*h,d=a*p,_=l*h,v=l*p;e[0]=o*h,e[4]=_*c-d,e[8]=f*c+v,e[1]=o*p,e[5]=v*c+f,e[9]=d*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){const f=a*o,d=a*c,_=l*o,v=l*c;e[0]=o*h,e[4]=v-f*p,e[8]=_*p+d,e[1]=p,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*p+_,e[10]=f-v*p}else if(t.order==="XZY"){const f=a*o,d=a*c,_=l*o,v=l*c;e[0]=o*h,e[4]=-p,e[8]=c*h,e[1]=f*p+v,e[5]=a*h,e[9]=d*p-_,e[2]=_*p-d,e[6]=l*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qu,t,ju)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),fi.crossVectors(n,gn),fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),fi.crossVectors(n,gn)),fi.normalize(),Sr.crossVectors(gn,fi),s[0]=fi.x,s[4]=Sr.x,s[8]=gn.x,s[1]=fi.y,s[5]=Sr.y,s[9]=gn.y,s[2]=fi.z,s[6]=Sr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],p=n[5],f=n[9],d=n[13],_=n[2],v=n[6],m=n[10],g=n[14],M=n[3],T=n[7],x=n[11],y=n[15],b=s[0],u=s[4],S=s[8],w=s[12],E=s[1],C=s[5],L=s[9],N=s[13],k=s[2],U=s[6],W=s[10],V=s[14],$=s[3],D=s[7],H=s[11],nt=s[15];return r[0]=a*b+l*E+o*k+c*$,r[4]=a*u+l*C+o*U+c*D,r[8]=a*S+l*L+o*W+c*H,r[12]=a*w+l*N+o*V+c*nt,r[1]=h*b+p*E+f*k+d*$,r[5]=h*u+p*C+f*U+d*D,r[9]=h*S+p*L+f*W+d*H,r[13]=h*w+p*N+f*V+d*nt,r[2]=_*b+v*E+m*k+g*$,r[6]=_*u+v*C+m*U+g*D,r[10]=_*S+v*L+m*W+g*H,r[14]=_*w+v*N+m*V+g*nt,r[3]=M*b+T*E+x*k+y*$,r[7]=M*u+T*C+x*U+y*D,r[11]=M*S+T*L+x*W+y*H,r[15]=M*w+T*N+x*V+y*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],p=t[6],f=t[10],d=t[14],_=t[3],v=t[7],m=t[11],g=t[15],M=o*d-c*f,T=l*d-c*p,x=l*f-o*p,y=a*d-c*h,b=a*f-o*h,u=a*p-l*h;return e*(v*M-m*T+g*x)-n*(_*M-m*y+g*b)+s*(_*T-v*y+g*u)-r*(_*x-v*b+m*u)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],p=t[9],f=t[10],d=t[11],_=t[12],v=t[13],m=t[14],g=t[15],M=e*l-n*a,T=e*o-s*a,x=e*c-r*a,y=n*o-s*l,b=n*c-r*l,u=s*c-r*o,S=h*v-p*_,w=h*m-f*_,E=h*g-d*_,C=p*m-f*v,L=p*g-d*v,N=f*g-d*m,k=M*N-T*L+x*C+y*E-b*w+u*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/k;return t[0]=(l*N-o*L+c*C)*U,t[1]=(s*L-n*N-r*C)*U,t[2]=(v*u-m*b+g*y)*U,t[3]=(f*b-p*u-d*y)*U,t[4]=(o*E-a*N-c*w)*U,t[5]=(e*N-s*E+r*w)*U,t[6]=(m*x-_*u-g*T)*U,t[7]=(h*u-f*x+d*T)*U,t[8]=(a*L-l*E+c*S)*U,t[9]=(n*E-e*L-r*S)*U,t[10]=(_*b-v*x+g*M)*U,t[11]=(p*x-h*b-d*M)*U,t[12]=(l*w-a*C-o*S)*U,t[13]=(e*C-n*w+s*S)*U,t[14]=(v*T-_*y-m*M)*U,t[15]=(h*y-p*T+f*M)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,p=l+l,f=r*c,d=r*h,_=r*p,v=a*h,m=a*p,g=l*p,M=o*c,T=o*h,x=o*p,y=n.x,b=n.y,u=n.z;return s[0]=(1-(v+g))*y,s[1]=(d+x)*y,s[2]=(_-T)*y,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(f+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(_+T)*u,s[9]=(m-M)*u,s[10]=(1-(f+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length();const l=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const c=1/a,h=1/l,p=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=p,Tn.elements[9]*=p,Tn.elements[10]*=p,e.setFromRotationMatrix(Tn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=2e3,o=!1){const c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let _,v;if(o)_=r/(a-r),v=a*r/(a-r);else if(l===2e3)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===2001)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=2e3,o=!1){const c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let _,v;if(o)_=1/(a-r),v=a/(a-r);else if(l===2e3)_=-2/(a-r),v=-(a+r)/(a-r);else if(l===2001)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ya.prototype.isMatrix4=!0;let Ee=ya;const Zi=new O,Tn=new Ee,Qu=new O(0,0,0),ju=new O(1,1,1),fi=new O,Sr=new O,gn=new O,Nl=new Ee,Fl=new yi;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ue(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tf=0;const Ul=new O,Ki=new yi,Xn=new Ee,yr=new O,Is=new O,ef=new O,nf=new yi,zl=new O(1,0,0),Ol=new O(0,1,0),Bl=new O(0,0,1),Gl={type:"added"},sf={type:"removed"},Ji={type:"childadded",child:null},Xa={type:"childremoved",child:null};let qa=!0,Ya=!0;class nn extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new O,e=new Hn,n=new yi,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new te}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=qa,this.matrixWorldAutoUpdate=Ya,this.matrixWorldNeedsUpdate=!1,this.layers=new nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Is,yr,this.up):Xn.lookAt(yr,Is,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sf),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const p=o[c];r(t.shapes,p)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){const l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya=t}}nn.DEFAULT_UP=new O(0,1,0);class ie extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function Ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Go(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ka(a,r,t+1/3),this.g=Ka(a,r,t),this.b=Ka(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return _e.workingToColorSpace(on.copy(this),t),Math.round(ue(on.r*255,0,255))*65536+Math.round(ue(on.g*255,0,255))*256+Math.round(ue(on.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(on.copy(this),e);const n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let o,c;const h=(l+a)/2;if(l===a)o=0,c=0;else{const p=a-l;switch(c=h<=.5?p/(a+l):p/(2-a-l),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=xn){_e.workingToColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ri),An.s===0&&(An.h=Ri.h),Ri.s===0&&(Ri.h=An.h);const n=$s(An.h,Ri.h,e),s=$s(An.s,Ri.s,e),r=$s(An.l,Ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ht;Ht.NAMES=ih;class Ea{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wa extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rn=new O,qn=new O,Ja=new O,Yn=new O,$i=new O,Qi=new O,kl=new O,$a=new O,Qa=new O,ja=new O,to=new Le,eo=new Le,no=new Le;class ei{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),qn.subVectors(n,e),Ja.subVectors(t,e);const a=Rn.dot(Rn),l=Rn.dot(qn),o=Rn.dot(Ja),c=qn.dot(qn),h=qn.dot(Ja),p=a*c-l*l;if(p===0)return r.set(0,0,0),null;const f=1/p,d=(c*o-l*h)*f,_=(a*h-l*o)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Yn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Yn.x),o.addScaledVector(a,Yn.y),o.addScaledVector(l,Yn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),qn.subVectors(t,e),Rn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;$i.subVectors(s,n),Qi.subVectors(r,n),$a.subVectors(t,n);const o=$i.dot($a),c=Qi.dot($a);if(o<=0&&c<=0)return e.copy(n);Qa.subVectors(t,s);const h=$i.dot(Qa),p=Qi.dot(Qa);if(h>=0&&p<=h)return e.copy(s);const f=o*p-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector($i,a);ja.subVectors(t,r);const d=$i.dot(ja),_=Qi.dot(ja);if(_>=0&&d<=_)return e.copy(r);const v=d*c-o*_;if(v<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(Qi,l);const m=h*_-d*p;if(m<=0&&p-h>=0&&d-_>=0)return kl.subVectors(r,s),l=(p-h)/(p-h+(d-_)),e.copy(s).addScaledVector(kl,l);const g=1/(m+v+f);return a=v*g,l=f*g,e.copy(n).addScaledVector($i,a).addScaledVector(Qi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Wi{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ns),Er.subVectors(this.max,Ns),ji.subVectors(t.a,Ns),ts.subVectors(t.b,Ns),es.subVectors(t.c,Ns),!io(af,ji,ts,es,Er)))return!1;di.subVectors(ts,ji),pi.subVectors(es,ts),Ci.subVectors(ji,es);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return io(e,ji,ts,es,Er)?(wr.crossVectors(di,pi),e=[wr.x,wr.y,wr.z],io(e,ji,ts,es,Er)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,br=new Wi,ji=new O,ts=new O,es=new O,di=new O,pi=new O,Ci=new O,Ns=new O,Er=new O,wr=new O,Pi=new O,af=[1,0,0,0,1,0,0,0,1];function io(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const l=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),o=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const Ve=new O,Tr=new dt;let of=0;class Pn extends Vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?ba(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ko(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ho(t,this.array)}}class sh extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rh extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const lf=new Wi,Fs=new O,so=new O;class As{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(so)),this.expandByPoint(Fs.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let cf=0;const vn=new Ee,ro=new nn,ns=new O,_n=new Wi,Us=new Wi,Dn=new O,Ar=new O,Rr=new O;class ze extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?rh:sh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,_n.min),Rr.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(Rr)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];Us.setFromBufferAttribute(l),this.morphTargetsRelative?(Ar.addVectors(_n.min,Us.min),Rr.addVectors(_n.max,Us.max),_n.expandByPoint(Ar),_n.expandByPoint(Rr)):(_n.expandByPoint(Us.min),_n.expandByPoint(Us.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Dn.fromBufferAttribute(l,c),o&&(ns.fromBufferAttribute(t,c),Dn.add(ns)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const l=[],o=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)l[w]=new O,o[w]=new O;const h=new O,p=new O,f=new O,d=new dt,_=new dt,v=new dt,m=new O,g=new O;function M(w,E,C){c[w]=c[E]=c[C]=1,h.fromBufferAttribute(n,w),p.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,w),_.fromBufferAttribute(r,E),v.fromBufferAttribute(r,C),p.sub(h),f.sub(h),_.sub(d),v.sub(d);const L=1/(_.x*v.y-v.x*_.y);isFinite(L)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(L),g.copy(f).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(L),l[w].add(m),l[E].add(m),l[C].add(m),o[w].add(g),o[E].add(g),o[C].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,E=T.length;w<E;++w){const C=T[w],L=C.start,N=C.count;for(let k=L,U=Math.min(t.count,L+N);k<U;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new O,y=new O,b=new O,u=new O;function S(w){b.fromBufferAttribute(s,w),u.copy(b);const E=l[w];x.copy(E),x.sub(b.multiplyScalar(b.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(u.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(u,x).normalize()),y.crossVectors(u,E);const L=y.dot(o[w])<0?-1:1;a.setXYZW(w,x.x,x.y,x.z,L)}for(let w=0,E=n.count;w<E;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,h=new O,p=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(l,o){const c=l.array,h=l.itemSize,p=l.normalized,f=new c.constructor(o.length*h);let d=0,_=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?d=o[v]*l.data.stride+l.offset:d=o[v]*h;for(let g=0;g<h;g++)f[_++]=c[d++]}return new Pn(f,h,p)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=t(o,n);e.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let h=0,p=c.length;h<p;h++){const f=c[h],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const c=n[o];t.data.attributes[o]=c.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let p=0,f=c.length;p<f;p++){const d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],p=r[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Hl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const fn=new O;class pa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ba(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ko(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ho(t,this.data.array)}}const ao=new O,uf=new O,ff=new te;class gi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ao.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ff.getNormalMatrix(t),s=this.coplanarPoint(ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let df=0;class bi extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ah extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const zs=new O,ss=new O,rs=new O,as=new dt,Os=new dt,oh=new Ee,Cr=new O,Bs=new O,Pr=new O,Vl=new dt,oo=new dt,Wl=new dt;class pf extends nn{constructor(t=new ah){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hf(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new pa(n,3,0,!1)),is.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Lr(Cr.set(-.5,-.5,0),rs,a,ss,s,r),Lr(Bs.set(.5,-.5,0),rs,a,ss,s,r),Lr(Pr.set(.5,.5,0),rs,a,ss,s,r),Vl.set(0,0),oo.set(1,0),Wl.set(1,1);let l=t.ray.intersectTriangle(Cr,Bs,Pr,!1,zs);if(l===null&&(Lr(Bs.set(-.5,.5,0),rs,a,ss,s,r),oo.set(0,1),l=t.ray.intersectTriangle(Cr,Pr,Bs,!1,zs),l===null))return;const o=t.ray.origin.distanceTo(zs);o<t.near||o>t.far||e.push({distance:o,point:zs.clone(),uv:ei.getInterpolation(zs,Cr,Bs,Pr,Vl,oo,Wl,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Lr(i,t,e,n,s,r){as.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*as.x-s*as.y,Os.y=s*as.x+r*as.y):Os.copy(as),i.copy(t),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(oh)}const Kn=new O,lo=new O,Dr=new O,Ir=new O;class lh{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),Ir.copy(this.origin).sub(lo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Dr),l=Ir.dot(this.direction),o=-Ir.dot(Dr),c=Ir.lengthSq(),h=Math.abs(1-a*a);let p,f,d,_;if(h>0)if(p=a*o-l,f=a*l-o,_=r*h,p>=0)if(f>=-_)if(f<=_){const v=1/h;p*=v,f*=v,d=p*(p+a*f+2*l)+f*(a*p+f+2*o)+c}else f=r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*o)+c;else f=-r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*o)+c;else f<=-_?(p=Math.max(0,-(-a*r+l)),f=p>0?-r:Math.min(Math.max(-r,-o),r),d=-p*p+f*(f+2*o)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(p=Math.max(0,-(a*r+l)),f=p>0?r:Math.min(Math.max(-r,-o),r),d=-p*p+f*(f+2*o)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(lo).addScaledVector(Dr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-f.z)*p,o=(t.max.z-f.z)*p):(l=(t.max.z-f.z)*p,o=(t.min.z-f.z)*p),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,p=t.x-a.x,f=t.y-a.y,d=t.z-a.z,_=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,x=Math.abs(o),y=Math.abs(c),b=Math.abs(h);let u,S,w,E,C,L,N,k,U,W,V,$;if(x>=y&&x>=b?(w=o,L=p,U=_,$=g,o>=0?(u=c,S=h,E=f,C=d,N=v,k=m,W=M,V=T):(u=h,S=c,E=d,C=f,N=m,k=v,W=T,V=M)):y>=b?(w=c,L=f,U=v,$=M,c>=0?(u=h,S=o,E=d,C=p,N=m,k=_,W=T,V=g):(u=o,S=h,E=p,C=d,N=_,k=m,W=g,V=T)):(w=h,L=d,U=m,$=T,h>=0?(u=o,S=c,E=p,C=f,N=_,k=v,W=g,V=M):(u=c,S=o,E=f,C=p,N=v,k=_,W=M,V=g)),w===0)return null;const D=u/w,H=S/w,nt=1/w,lt=E-D*L,yt=C-H*L,K=N-D*U,_t=k-H*U,ot=W-D*$,vt=V-H*$,gt=ot*_t-vt*K,Ft=lt*vt-yt*ot,le=K*yt-_t*lt;if(s){if(gt<0||Ft<0||le<0)return null}else if((gt<0||Ft<0||le<0)&&(gt>0||Ft>0||le>0))return null;const Lt=gt+Ft+le;if(Lt===0)return null;const Wt=nt*(gt*L+Ft*U+le*$);return(Lt>0?Wt<0:Wt>0)?null:this.at(Wt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xl=new Ee,Li=new lh,Nr=new As,ql=new O,Fr=new O,Ur=new O,zr=new O,Yl=new O,Zl=new O,Kl=new O,Or=new dt,Br=new dt,Gr=new dt,co=new Le,kr=new Le,Jl=new O,Hr=new O;class Te extends nn{constructor(t=new ze,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){kr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const p=o[c];p!==0&&(co.fromBufferAttribute(a[c],e),l?kr.addScaledVector(co,p):kr.addScaledVector(co.sub(n),p))}n.add(kr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Nr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Nr,ql)===null||Li.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const m=f[_],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=T;x<y;x+=3){const b=l.getX(x),u=l.getX(x+1),S=l.getX(x+2);s=Vr(this,g,t,n,c,h,p,b,u,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=_,g=v;m<g;m+=3){const M=l.getX(m),T=l.getX(m+1),x=l.getX(m+2);s=Vr(this,a,t,n,c,h,p,M,T,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const m=f[_],g=a[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,y=T;x<y;x+=3){const b=x,u=x+1,S=x+2;s=Vr(this,g,t,n,c,h,p,b,u,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=_,g=v;m<g;m+=3){const M=m,T=m+1,x=m+2;s=Vr(this,a,t,n,c,h,p,M,T,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mf(i,t,e,n,s,r,a,l){let o;if(t.side===1?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===0,l),o===null)return null;Hr.copy(l),Hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Fr),i.getVertexAttribute("position",o,Ur),i.getVertexAttribute("position",c,zr);const h=mf(i,t,e,n,Fr,Ur,zr,Jl);if(h){const p=new O;ei.getBarycoord(Jl,Fr,Ur,zr,p),s&&(i.getVertexAttribute("uv",l,Or),i.getVertexAttribute("uv",o,Br),i.getVertexAttribute("uv",c,Gr),h.uv=new dt().addScaledVector(Or,p.x).addScaledVector(Br,p.y).addScaledVector(Gr,p.z)),r&&(i.getVertexAttribute("uv1",l,Or),i.getVertexAttribute("uv1",o,Br),i.getVertexAttribute("uv1",c,Gr),h.uv1=new dt().addScaledVector(Or,p.x).addScaledVector(Br,p.y).addScaledVector(Gr,p.z)),a&&(i.getVertexAttribute("normal",l,Yl),i.getVertexAttribute("normal",o,Zl),i.getVertexAttribute("normal",c,Kl),h.normal=new O().addScaledVector(Yl,p.x).addScaledVector(Zl,p.y).addScaledVector(Kl,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new O,materialIndex:0};ei.getNormal(Fr,Ur,zr,f.normal),h.face=f,h.barycoord=p}return h}class Wo extends cn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=1003,h=1003,p,f){super(null,a,l,o,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $l extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new Ee,Ql=new Ee,Wr=[],jl=new Wi,gf=new Ee,Gs=new Te,ks=new As;class wo extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),jl.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),ks.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Ql.multiplyMatrices(n,os),Gs.matrixWorld=Ql,Gs.raycast(t,Wr);for(let a=0,l=Wr.length;a<l;a++){const o=Wr[a];o.instanceId=r,o.object=this,e.push(o)}Wr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Di=new As,_f=new dt(.5,.5),Xr=new O;class cr{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],p=r[5],f=r[6],d=r[7],_=r[8],v=r[9],m=r[10],g=r[11],M=r[12],T=r[13],x=r[14],y=r[15];if(s[0].setComponents(c-a,d-h,g-_,y-M).normalize(),s[1].setComponents(c+a,d+h,g+_,y+M).normalize(),s[2].setComponents(c+l,d+p,g+v,y+T).normalize(),s[3].setComponents(c-l,d-p,g-v,y-T).normalize(),n)s[4].setComponents(o,f,m,x).normalize(),s[5].setComponents(c-o,d-f,g-m,y-x).normalize();else if(s[4].setComponents(c-o,d-f,g-m,y-x).normalize(),e===2e3)s[5].setComponents(c+o,d+f,g+m,y+x).normalize();else if(e===2001)s[5].setComponents(o,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);const e=_f.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tc=new Ee;class Xo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Xo().copy(this)}}class ch extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ec=new Ee,To=new lh,qr=new As,Yr=new O;class nc extends nn{constructor(t=new ze,e=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;ec.copy(s).invert(),To.copy(t.ray).applyMatrix4(ec);const l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,p=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,v=d;_<v;_++){const m=c.getX(_);Yr.fromBufferAttribute(p,m),ic(Yr,m,o,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let _=f,v=d;_<v;_++)Yr.fromBufferAttribute(p,_),ic(Yr,_,o,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function ic(i,t,e,n,s,r,a){const l=To.distanceSqToPoint(i);if(l<e){const o=new O;To.closestPointToPoint(i,o),o.applyMatrix4(n);const c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class hh extends cn{constructor(t=[],e=301,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qo extends cn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es extends cn{constructor(t,e,n=1014,s,r,a,l=1003,o=1003,c,h=1026,p=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:p};super(f,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class uh extends Es{constructor(t,e=1014,n=301,s,r,a=1003,l=1003,o,c=1026){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fh extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xi extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],h=[],p=[];let f=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(p,2));function _(v,m,g,M,T,x,y,b,u,S,w){const E=x/u,C=y/S,L=x/2,N=y/2,k=b/2,U=u+1,W=S+1;let V=0,$=0;const D=new O;for(let H=0;H<W;H++){const nt=H*C-N;for(let lt=0;lt<U;lt++){const yt=lt*E-L;D[v]=yt*M,D[m]=nt*T,D[g]=k,c.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[g]=b>0?1:-1,h.push(D.x,D.y,D.z),p.push(lt/u),p.push(1-H/S),V+=1}}for(let H=0;H<S;H++)for(let nt=0;nt<u;nt++){const lt=f+nt+U*H,yt=f+nt+U*(H+1),K=f+(nt+1)+U*(H+1),_t=f+(nt+1)+U*H;o.push(lt,yt,_t),o.push(yt,K,_t),$+=6}l.addGroup(d,$,w),d+=$,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ta extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],o=[],c=[],h=e/2,p=Math.PI/2*t,f=e,d=2*p+f,_=n*2+r,v=s+1,m=new O,g=new O;for(let M=0;M<=_;M++){let T=0,x=0,y=0,b=0;if(M<=n){const w=M/n,E=w*Math.PI/2;x=-h-t*Math.cos(E),y=t*Math.sin(E),b=-t*Math.cos(E),T=w*p}else if(M<=n+r){const w=(M-n)/r;x=-h+w*e,y=t,b=0,T=p+w*f}else{const w=(M-n-r)/n,E=w*Math.PI/2;x=h+t*Math.sin(E),y=t*Math.cos(E),b=t*Math.sin(E),T=p+f+w*p}const u=Math.max(0,Math.min(1,T/d));let S=0;M===0?S=-.5/s:M===_&&(S=.5/s);for(let w=0;w<=s;w++){const E=w/s,C=E*Math.PI*2,L=Math.sin(C),N=Math.cos(C);g.x=-y*N,g.y=x,g.z=y*L,l.push(g.x,g.y,g.z),m.set(-y*N,b,y*L),m.normalize(),o.push(m.x,m.y,m.z),c.push(E+S,u)}if(M>0){const w=(M-1)*v;for(let E=0;E<s;E++){const C=w+E,L=w+E+1,N=M*v+E,k=M*v+E+1;a.push(C,L,N),a.push(L,k,N)}}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class _r extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],o=[],c=new O,h=new dt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){const d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,o.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gn extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],p=[],f=[],d=[];let _=0;const v=[],m=n/2;let g=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function M(){const x=new O,y=new O;let b=0;const u=(e-t)/n;for(let S=0;S<=r;S++){const w=[],E=S/r,C=E*(e-t)+t;for(let L=0;L<=s;L++){const N=L/s,k=N*o+l,U=Math.sin(k),W=Math.cos(k);y.x=C*U,y.y=-E*n+m,y.z=C*W,p.push(y.x,y.y,y.z),x.set(U,u,W).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-E),w.push(_++)}v.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){const E=v[w][S],C=v[w+1][S],L=v[w+1][S+1],N=v[w][S+1];(t>0||w!==0)&&(h.push(E,C,N),b+=3),(e>0||w!==r-1)&&(h.push(C,L,N),b+=3)}c.addGroup(g,b,0),g+=b}function T(x){const y=_,b=new dt,u=new O;let S=0;const w=x===!0?t:e,E=x===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),_++;const C=_;for(let L=0;L<=s;L++){const k=L/s*o+l,U=Math.cos(k),W=Math.sin(k);u.x=w*W,u.y=m*E,u.z=w*U,p.push(u.x,u.y,u.z),f.push(0,E,0),b.x=U*.5+.5,b.y=W*.5*E+.5,d.push(b.x,b.y),_++}for(let L=0;L<s;L++){const N=y+L,k=C+L;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ma extends Gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new ma(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Aa extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const T=new O,x=new O,y=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],x),d(e[b+2],y),o(T,x,y,M)}function o(M,T,x,y){const b=y+1,u=[];for(let S=0;S<=b;S++){u[S]=[];const w=M.clone().lerp(x,S/b),E=T.clone().lerp(x,S/b),C=b-S;for(let L=0;L<=C;L++)L===0&&S===b?u[S][L]=w:u[S][L]=w.clone().lerp(E,L/C)}for(let S=0;S<b;S++)for(let w=0;w<2*(b-S)-1;w++){const E=Math.floor(w/2);w%2===0?(f(u[S][E+1]),f(u[S+1][E]),f(u[S][E])):(f(u[S][E+1]),f(u[S+1][E+1]),f(u[S+1][E]))}}function c(M){const T=new O;for(let x=0;x<r.length;x+=3)T.x=r[x+0],T.y=r[x+1],T.z=r[x+2],T.normalize().multiplyScalar(M),r[x+0]=T.x,r[x+1]=T.y,r[x+2]=T.z}function h(){const M=new O;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];const x=m(M)/2/Math.PI+.5,y=g(M)/Math.PI+.5;a.push(x,1-y)}_(),p()}function p(){for(let M=0;M<a.length;M+=6){const T=a[M+0],x=a[M+2],y=a[M+4],b=Math.max(T,x,y),u=Math.min(T,x,y);b>.9&&u<.1&&(T<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,T){const x=M*3;T.x=t[x+0],T.y=t[x+1],T.z=t[x+2]}function _(){const M=new O,T=new O,x=new O,y=new O,b=new dt,u=new dt,S=new dt;for(let w=0,E=0;w<r.length;w+=9,E+=6){M.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(a[E+0],a[E+1]),u.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),y.copy(M).add(T).add(x).divideScalar(3);const C=m(y);v(b,E+0,M,C),v(u,E+2,T,C),v(S,E+4,x,C)}}function v(M,T,x,y){y<0&&M.x===1&&(a[T]=M.x-1),x.x===0&&x.z===0&&(a[T]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.vertices,t.indices,t.radius,t.detail)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new dt:new O);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],a=[],l=new O,o=new Ee;for(let d=0;d<=t;d++){const _=d/t;s[d]=this.getTangentAt(_,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();const _=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(o.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Yo extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=o-this.aX,d=c-this.aY;o=f*h-d*p+this.aX,c=f*p+d*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xf extends Yo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zo(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,p){let f=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+p)+(o-l)/p;f*=h,d*=h,s(a,l,f,d)},calc:function(r){const a=r*r,l=a*r;return i+t*r+e*a+n*l}}}const sc=new O,rc=new O,ho=new Zo,uo=new Zo,fo=new Zo;class dh extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(rc.subVectors(s[0],s[1]).add(s[0]),c=rc);const p=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(sc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),ho.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,_,v,m),uo.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,_,v,m),fo.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),uo.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),fo.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(ho.calc(o),uo.calc(o),fo.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ac(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function vf(i,t){const e=1-i;return e*e*t}function Mf(i,t){return 2*(1-i)*i*t}function Sf(i,t){return i*i*t}function Qs(i,t,e,n){return vf(i,t)+Mf(i,e)+Sf(i,n)}function yf(i,t){const e=1-i;return e*e*e*t}function bf(i,t){const e=1-i;return 3*e*e*i*t}function Ef(i,t){return 3*(1-i)*i*i*t}function wf(i,t){return i*i*i*t}function js(i,t,e,n,s){return yf(i,t)+bf(i,e)+Ef(i,n)+wf(i,s)}class ph extends Vn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(js(t,s.x,r.x,a.x,l.x),js(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tf extends Vn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(js(t,s.x,r.x,a.x,l.x),js(t,s.y,r.y,a.y,l.y),js(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mh extends Vn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends Vn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Vn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Vn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(ac(l,o.x,c.x,h.x,p.x),ac(l,o.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Ao=Object.freeze({__proto__:null,ArcCurve:xf,CatmullRomCurve3:dh,CubicBezierCurve:ph,CubicBezierCurve3:Tf,EllipseCurve:Yo,LineCurve:mh,LineCurve3:Af,QuadraticBezierCurve:gh,QuadraticBezierCurve3:Rf,SplineCurve:_h});class Cf extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){const h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ao[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}let oc=class extends Cf{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new mh(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new gh(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const l=new ph(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){const c=new Yo(t,e,n,s,r,a,l,o);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};class xh extends oc{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new oc().fromJSON(s))}return this}}function Pf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=vh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=Ff(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,p=o;for(let f=e;f<s;f+=e){const d=i[f],_=i[f+1];d<l&&(l=d),_<o&&(o=_),d>h&&(h=d),_>p&&(p=_)}c=Math.max(h-l,p-o),c=c!==0?32767/c:0}return hr(r,a,e,l,o,c,0),a}function vh(i,t,e,n,s){let r;if(s===qf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=lc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=lc(a/n|0,i[a],i[a+1],r);return r&&ws(r,r.next)&&(fr(r),r=r.next),r}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||Fe(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Gf(i,n,s,r);let l=i;for(;i.prev!==i.next;){const o=i.prev,c=i.next;if(r?Df(i,n,s,r):Lf(i)){t.push(o.i,i.i,c.i),fr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=If(Hi(i),t),hr(i,t,e,n,s,r,2)):a===2&&Nf(i,t,e,n,s,r):hr(Hi(i),t,e,n,s,r,1);break}}}function Lf(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(l,o,c),f=Math.max(s,r,a),d=Math.max(l,o,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=p&&_.y<=d&&Ys(s,l,r,o,a,c,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Df(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Fe(s,r,a)>=0)return!1;const l=s.x,o=r.x,c=a.x,h=s.y,p=r.y,f=a.y,d=Math.min(l,o,c),_=Math.min(h,p,f),v=Math.max(l,o,c),m=Math.max(h,p,f),g=Ro(d,_,t,e,n),M=Ro(v,m,t,e,n);let T=i.prevZ,x=i.nextZ;for(;T&&T.z>=g&&x&&x.z<=M;){if(T.x>=d&&T.x<=v&&T.y>=_&&T.y<=m&&T!==s&&T!==a&&Ys(l,h,o,p,c,f,T.x,T.y)&&Fe(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ys(l,h,o,p,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=_&&T.y<=m&&T!==s&&T!==a&&Ys(l,h,o,p,c,f,T.x,T.y)&&Fe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ys(l,h,o,p,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function If(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ws(n,s)&&Sh(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return Hi(e)}function Nf(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Vf(a,l)){let o=yh(a,l);a=Hi(a,a.next),o=Hi(o,o.next),hr(a,t,e,n,s,r,0),hr(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Ff(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=vh(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Hf(c))}s.sort(Uf);for(let r=0;r<s.length;r++)e=zf(s[r],e);return e}function Uf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zf(i,t){const e=Of(i,t);if(!e)return t;const n=yh(e,i);return Hi(n,n.next),Hi(e,e.next)}function Of(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(ws(i,e))return e;do{if(ws(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;const l=a,o=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Mh(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){const p=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&Bf(a,e)))&&(a=e,h=p)}e=e.next}while(e!==l);return a}function Bf(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Gf(i,t,e,n){let s=i;do s.z===0&&(s.z=Ro(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ro(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mh(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Ys(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Mh(i,t,e,n,s,r,a,l)}function Vf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wf(i,t)&&(ur(i,t)&&ur(t,i)&&Xf(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||ws(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ws(i,t){return i.x===t.x&&i.y===t.y}function Sh(i,t,e,n){const s=Kr(Fe(i,t,e)),r=Kr(Fe(i,t,n)),a=Kr(Fe(e,n,i)),l=Kr(Fe(e,n,t));return!!(s!==r&&a!==l||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||a===0&&Zr(e,i,n)||l===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Kr(i){return i>0?1:i<0?-1:0}function Wf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Xf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yh(i,t){const e=Co(i.i,i.x,i.y),n=Co(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lc(i,t,e,n){const s=Co(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Co(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Yf{static triangulate(t,e,n=2){return Pf(t,e,n)}}class ps{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];cc(t),hc(n,t);let a=t.length;e.forEach(cc);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,hc(n,e[o]);const l=Yf.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}}function cc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ko extends ze{constructor(t=new xh([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){const c=t[l];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(l){const o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Zf;let T,x=!1,y,b,u,S;if(g){T=g.getSpacedPoints(h),x=!0,f=!1;const Q=g.isCatmullRomCurve3?g.closed:!1;y=g.computeFrenetFrames(h,Q),b=new O,u=new O,S=new O}f||(m=0,d=0,_=0,v=0);const w=l.extractPoints(c);let E=w.shape;const C=w.holes;!ps.isClockWise(E)&&(E=E.reverse());for(let Q=0,ct=C.length;Q<ct;Q++){const st=C[Q];ps.isClockWise(st)&&(C[Q]=st.reverse())}function N(Q){const st=10000000000000001e-36;let Rt=Q[0];for(let rt=1;rt<=Q.length;rt++){const qt=rt%Q.length,zt=Q[qt],ee=zt.x-Rt.x,de=zt.y-Rt.y,xe=ee*ee+de*de,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Oe=st*B*B;if(xe<=Oe){Q.splice(qt,1),rt--;continue}Rt=zt}}N(E),C.forEach(N);const k=C.length,U=E;for(let Q=0;Q<k;Q++){const ct=C[Q];E=E.concat(ct)}function W(Q,ct,st){return ct||Se("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,st)}const V=E.length;function $(Q,ct,st){let Rt,rt,qt;const zt=Q.x-ct.x,ee=Q.y-ct.y,de=st.x-Q.x,xe=st.y-Q.y,B=zt*zt+ee*ee,Oe=zt*xe-ee*de;if(Math.abs(Oe)>Number.EPSILON){const se=Math.sqrt(B),ye=Math.sqrt(de*de+xe*xe),Mt=ct.x-ee/se,De=ct.y+zt/se,Yt=st.x-xe/ye,Jt=st.y+de/ye,I=((Yt-Mt)*xe-(Jt-De)*de)/(zt*xe-ee*de);Rt=Mt+zt*I-Q.x,rt=De+ee*I-Q.y;const R=Rt*Rt+rt*rt;if(R<=2)return new dt(Rt,rt);qt=Math.sqrt(R/2)}else{let se=!1;zt>Number.EPSILON?de>Number.EPSILON&&(se=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(se=!0):Math.sign(ee)===Math.sign(xe)&&(se=!0),se?(Rt=-ee,rt=zt,qt=Math.sqrt(B)):(Rt=zt,rt=ee,qt=Math.sqrt(B/2))}return new dt(Rt/qt,rt/qt)}const D=[];for(let Q=0,ct=U.length,st=ct-1,Rt=Q+1;Q<ct;Q++,st++,Rt++)st===ct&&(st=0),Rt===ct&&(Rt=0),D[Q]=$(U[Q],U[st],U[Rt]);const H=[];let nt,lt=D.concat();for(let Q=0,ct=k;Q<ct;Q++){const st=C[Q];nt=[];for(let Rt=0,rt=st.length,qt=rt-1,zt=Rt+1;Rt<rt;Rt++,qt++,zt++)qt===rt&&(qt=0),zt===rt&&(zt=0),nt[Rt]=$(st[Rt],st[qt],st[zt]);H.push(nt),lt=lt.concat(nt)}let yt;if(m===0)yt=ps.triangulateShape(U,C);else{const Q=[],ct=[];for(let st=0;st<m;st++){const Rt=st/m,rt=d*Math.cos(Rt*Math.PI/2),qt=_*Math.sin(Rt*Math.PI/2)+v;for(let zt=0,ee=U.length;zt<ee;zt++){const de=W(U[zt],D[zt],qt);Ft(de.x,de.y,-rt),Rt===0&&Q.push(de)}for(let zt=0,ee=k;zt<ee;zt++){const de=C[zt];nt=H[zt];const xe=[];for(let B=0,Oe=de.length;B<Oe;B++){const se=W(de[B],nt[B],qt);Ft(se.x,se.y,-rt),Rt===0&&xe.push(se)}Rt===0&&ct.push(xe)}}yt=ps.triangulateShape(Q,ct)}const K=yt.length,_t=_+v;for(let Q=0;Q<V;Q++){const ct=f?W(E[Q],lt[Q],_t):E[Q];x?(u.copy(y.normals[0]).multiplyScalar(ct.x),b.copy(y.binormals[0]).multiplyScalar(ct.y),S.copy(T[0]).add(u).add(b),Ft(S.x,S.y,S.z)):Ft(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<V;ct++){const st=f?W(E[ct],lt[ct],_t):E[ct];x?(u.copy(y.normals[Q]).multiplyScalar(st.x),b.copy(y.binormals[Q]).multiplyScalar(st.y),S.copy(T[Q]).add(u).add(b),Ft(S.x,S.y,S.z)):Ft(st.x,st.y,p/h*Q)}for(let Q=m-1;Q>=0;Q--){const ct=Q/m,st=d*Math.cos(ct*Math.PI/2),Rt=_*Math.sin(ct*Math.PI/2)+v;for(let rt=0,qt=U.length;rt<qt;rt++){const zt=W(U[rt],D[rt],Rt);Ft(zt.x,zt.y,p+st)}for(let rt=0,qt=C.length;rt<qt;rt++){const zt=C[rt];nt=H[rt];for(let ee=0,de=zt.length;ee<de;ee++){const xe=W(zt[ee],nt[ee],Rt);x?Ft(xe.x,xe.y+T[h-1].y,T[h-1].x+st):Ft(xe.x,xe.y,p+st)}}}ot(),vt();function ot(){const Q=s.length/3;if(f){let ct=0,st=V*ct;for(let Rt=0;Rt<K;Rt++){const rt=yt[Rt];le(rt[2]+st,rt[1]+st,rt[0]+st)}ct=h+m*2,st=V*ct;for(let Rt=0;Rt<K;Rt++){const rt=yt[Rt];le(rt[0]+st,rt[1]+st,rt[2]+st)}}else{for(let ct=0;ct<K;ct++){const st=yt[ct];le(st[2],st[1],st[0])}for(let ct=0;ct<K;ct++){const st=yt[ct];le(st[0]+V*h,st[1]+V*h,st[2]+V*h)}}n.addGroup(Q,s.length/3-Q,0)}function vt(){const Q=s.length/3;let ct=0;gt(U,ct),ct+=U.length;for(let st=0,Rt=C.length;st<Rt;st++){const rt=C[st];gt(rt,ct),ct+=rt.length}n.addGroup(Q,s.length/3-Q,1)}function gt(Q,ct){let st=Q.length;for(;--st>=0;){const Rt=st;let rt=st-1;rt<0&&(rt=Q.length-1);for(let qt=0,zt=h+m*2;qt<zt;qt++){const ee=V*qt,de=V*(qt+1),xe=ct+Rt+ee,B=ct+rt+ee,Oe=ct+rt+de,se=ct+Rt+de;Lt(xe,B,Oe,se)}}}function Ft(Q,ct,st){o.push(Q),o.push(ct),o.push(st)}function le(Q,ct,st){Wt(Q),Wt(ct),Wt(st);const Rt=s.length/3,rt=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);jt(rt[0]),jt(rt[1]),jt(rt[2])}function Lt(Q,ct,st,Rt){Wt(Q),Wt(ct),Wt(Rt),Wt(ct),Wt(st),Wt(Rt);const rt=s.length/3,qt=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);jt(qt[0]),jt(qt[1]),jt(qt[3]),jt(qt[1]),jt(qt[2]),jt(qt[3])}function Wt(Q){s.push(o[Q*3+0]),s.push(o[Q*3+1]),s.push(o[Q*3+2])}function jt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];n.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ao[s.type]().fromJSON(s)),new Ko(n,t.options)}}const Zf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(l,o),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new dt(a,1-o),new dt(c,1-p),new dt(f,1-_),new dt(v,1-g)]:[new dt(l,1-o),new dt(h,1-p),new dt(d,1-_),new dt(m,1-g)]}};function Kf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ms extends Aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ms(t.radius,t.detail)}}class Ra extends ze{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);const r=[],a=[],l=[],o=[],c=[],h=1/e,p=new O,f=new dt,d=new O,_=new O,v=new O;let m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(_)}for(let M=0;M<=e;M++){const T=n+M*h*s,x=Math.sin(T),y=Math.cos(T);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*x,p.y=t[b].y,p.z=t[b].x*y,a.push(p.x,p.y,p.z),f.x=M/e,f.y=b/(t.length-1),l.push(f.x,f.y);const u=o[3*b+0]*x,S=o[3*b+1],w=o[3*b+0]*y;c.push(u,S,w)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){const x=T+M*t.length,y=x,b=x+t.length,u=x+t.length+1,S=x+1;r.push(y,b,S),r.push(u,S,b)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(l,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.points,t.segments,t.phiStart,t.phiLength)}}class Jo extends Aa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class hi extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,p=t/l,f=e/o,d=[],_=[],v=[],m=[];for(let g=0;g<h;g++){const M=g*f-a;for(let T=0;T<c;T++){const x=T*p-r;_.push(x,-M,0),v.push(0,0,1),m.push(T/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let M=0;M<l;M++){const T=M+c*g,x=M+c*(g+1),y=M+1+c*(g+1),b=M+1+c*g;d.push(T,x,b),d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class On extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+l,Math.PI);let c=0;const h=[],p=new O,f=new O,d=[],_=[],v=[],m=[];for(let g=0;g<=n;g++){const M=[],T=g/n,x=a+T*l,y=t*Math.cos(x),b=Math.sqrt(t*t-y*y);let u=0;g===0&&a===0?u=.5/e:g===n&&o===Math.PI&&(u=-.5/e);for(let S=0;S<=e;S++){const w=S/e,E=s+w*r;p.x=-b*Math.cos(E),p.y=y,p.z=b*Math.sin(E),_.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),m.push(w+u,1-T),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const T=h[g][M+1],x=h[g][M],y=h[g+1][M],b=h[g+1][M+1];(g!==0||a>0)&&d.push(T,x,b),(g!==n-1||o<Math.PI)&&d.push(x,y,b)}this.setIndex(d),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ms extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);const o=[],c=[],h=[],p=[],f=new O,d=new O,_=new O;for(let v=0;v<=n;v++){const m=a+v/n*l;for(let g=0;g<=s;g++){const M=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),p.push(g/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,x=(s+1)*v+m;o.push(g,M,x),o.push(M,T,x)}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(uc(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uc(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=Ts(i[e]);for(const s in n)t[s]=n[s]}return t}function uc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const $f={clone:Ts,merge:dn};var Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class td extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rs extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ca extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ed extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nd extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $o extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Eh extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const po=new Ee,fc=new O,dc=new O;class wh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(po,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jr=new O,$r=new yi,In=new O;class Th extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jr,$r,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jr,$r,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const mi=new O,pc=new dt,mc=new dt;class yn extends Th{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class id extends wh{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class sd extends $o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Qo extends Th{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rd extends wh{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ah extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ls=-90,cs=1;class jo extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new yn(ls,cs,t,e);r.layers=this.layers,this.add(r);const a=new yn(ls,cs,t,e);a.layers=this.layers,this.add(a);const l=new yn(ls,cs,t,e);l.layers=this.layers,this.add(l);const o=new yn(ls,cs,t,e);o.layers=this.layers,this.add(o);const c=new yn(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ad extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function gc(i,t,e,n){const s=od(n);switch(e){case 1021:return i*t;case 1028:return i*t/s.components*s.byteLength;case 1029:return i*t/s.components*s.byteLength;case 1030:return i*t*2/s.components*s.byteLength;case 1031:return i*t*2/s.components*s.byteLength;case 1022:return i*t*3/s.components*s.byteLength;case 1023:return i*t*4/s.components*s.byteLength;case 1033:return i*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function od(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ld(i){const t=new WeakMap;function e(o,c){const h=o.array,p=o.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,p),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,h){const p=c.array,f=c.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){const v=f[d],m=f[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let _=0,v=f.length;_<v;_++){const m=f[_];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ANISOTROPY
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
}`,o0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform float backgroundBlurriness;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,mp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:vd,beginnormal_vertex:Md,bsdfs:Sd,iridescence_fragment:yd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Ld,common:Dd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Ud,emissivemap_pars_fragment:zd,colorspace_fragment:Od,colorspace_pars_fragment:Bd,envmap_fragment:Gd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Hd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:t0,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Qd,lights_pars_begin:jd,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:l0,lights_fragment_end:c0,lightprobes_pars_fragment:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:_0,map_particle_pars_fragment:x0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:y0,morphnormal_vertex:b0,morphtarget_pars_vertex:E0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:U0,packing:z0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:G0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:K0,skinning_vertex:J0,skinnormal_vertex:$0,specularmap_fragment:Q0,specularmap_pars_fragment:j0,tonemapping_fragment:tp,tonemapping_pars_fragment:ep,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:op,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:up,cube_vert:fp,cube_frag:dp,depth_vert:pp,depth_frag:mp,distance_vert:gp,distance_frag:_p,equirect_vert:xp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:yp,meshbasic_frag:bp,meshlambert_vert:Ep,meshlambert_frag:wp,meshmatcap_vert:Tp,meshmatcap_frag:Ap,meshnormal_vert:Rp,meshnormal_frag:Cp,meshphong_vert:Pp,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Ip,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Up,points_frag:zp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:Gp,sprite_frag:kp};class tl extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const a=new Te(s,r),l=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new jo(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ch{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jo(1,10,null),this._boxMesh=new Te(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ga(i,t,e){return new tl(i,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:ca,depthBuffer:e})}function Cs(i,t,e){return new pn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _c(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xc(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Hp=256,vc=256,Vp=512;class Wp{constructor(t){this._cubeMapGenerator=new Ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(da(6/r),16),Hp),l=Math.min(2*a,vc),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ga(a,!1,!1),n.texture.minFilter=1006);const p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xp());const f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===301||t.mapping===302?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(da(s),vc),Vp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ga(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Xp(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},zn={basic:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:dn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:dn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:dn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:dn([Dt.points,Dt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:dn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:dn([Dt.common,Dt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:dn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:dn([Dt.sprite,Dt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:dn([Dt.common,Dt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:dn([Dt.lights,Dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};zn.physical={uniforms:dn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Qr={r:0,b:0,g:0},qp=new Ee,Ph=new te;Ph.set(-1,0,0,0,1,0,0,0,1);function Yp(i,t,e,n,s,r){const a=new Ht(0);let l=s===!0?0:1,o,c,h=null,p=0,f=null,d=new WeakMap,_=null;function v(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){const u=b.mapping;(u===301||u===302||u===303||u===304)&&y.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(y):b=t.get(b)}return b}function m(y){const b=y.background;let u=d.get(y);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},d.set(y,u));const S=y.backgroundBlurriness;if(u.texture!==b||u.version!==b.pmremVersion||u.blurriness!==S){const w=b.image;if(!(w&&(b.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new Wp(i)),u.renderTarget=_.fromTexture(b,S,u.renderTarget),u.texture!==b&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),b.addEventListener("dispose",u.onTextureDispose),u.texture=b),u.version=b.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function g(y){let b=!1;const u=v(y);u===null?T(a,l):u&&u.isColor&&(T(u,1),b=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,b){const u=v(b);u&&u.isCubeTexture?(c===void 0&&(c=new Te(new Xi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ts(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(b.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ph),c.material.toneMapped=_e.getTransfer(u.colorSpace)!==Ae,(h!==u||p!==u.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,p=u.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(o===void 0&&(o=new Te(new hi(2,2),new pn({name:"BackgroundMaterial",uniforms:Ts(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=u,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=_e.getTransfer(u.colorSpace)!==Ae,u.matrixAutoUpdate===!0&&u.updateMatrix(),o.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||p!==u.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=u,p=u.version,f=i.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null))}function T(y,b){y.getRGB(Qr,bh(i)),e.buffers.color.setClear(Qr.r,Qr.g,Qr.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,T(a,l)},render:g,addToRenderList:M,dispose:x}}function Zp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function l(C,L,N,k,U){let W=!1;const V=p(C,k,N,L);r!==V&&(r=V,c(r.object)),W=d(C,k,N,U),W&&_(C,k,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(C,L,N,k),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function p(C,L,N,k){const U=k.wireframe===!0;let W=n[L.id];W===void 0&&(W={},n[L.id]=W);const V=C.isInstancedMesh===!0?C.id:0;let $=W[V];$===void 0&&($={},W[V]=$);let D=$[N.id];D===void 0&&(D={},$[N.id]=D);let H=D[U];return H===void 0&&(H=f(o()),D[U]=H),H}function f(C){const L=[],N=[],k=[];for(let U=0;U<e;U++)L[U]=0,N[U]=0,k[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:C,attributes:{},index:null}}function d(C,L,N,k){const U=r.attributes,W=L.attributes;let V=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){const nt=U[D];let lt=W[D];if(lt===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),nt===void 0||nt.attribute!==lt||lt&&nt.data!==lt.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function _(C,L,N,k){const U={},W=L.attributes;let V=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){let nt=W[D];nt===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));const lt={};lt.attribute=nt,nt&&nt.data&&(lt.data=nt.data),U[D]=lt,V++}r.attributes=U,r.attributesNum=V,r.index=k}function v(){const C=r.newAttributes;for(let L=0,N=C.length;L<N;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){const N=r.newAttributes,k=r.enabledAttributes,U=r.attributeDivisors;N[C]=1,k[C]===0&&(i.enableVertexAttribArray(C),k[C]=1),U[C]!==L&&(i.vertexAttribDivisor(C,L),U[C]=L)}function M(){const C=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==C[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function T(C,L,N,k,U,W,V){V===!0?i.vertexAttribIPointer(C,L,N,U,W):i.vertexAttribPointer(C,L,N,k,U,W)}function x(C,L,N,k){v();const U=k.attributes,W=N.getAttributes(),V=L.defaultAttributeValues;for(const $ in W){const D=W[$];if(D.location>=0){let H=U[$];if(H===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){const nt=H.normalized,lt=H.itemSize,yt=t.get(H);if(yt===void 0)continue;const K=yt.buffer,_t=yt.type,ot=yt.bytesPerElement,vt=_t===i.INT||_t===i.UNSIGNED_INT||H.gpuType===1013;if(H.isInterleavedBufferAttribute){const gt=H.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,le=H.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Lt=0;Lt<D.locationSize;Lt++)g(D.location+Lt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Lt=0;Lt<D.locationSize;Lt++)m(D.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Lt=0;Lt<D.locationSize;Lt++)T(D.location+Lt,lt/D.locationSize,_t,nt,Ft*ot,(le+lt/D.locationSize*Lt)*ot,vt)}else{if(H.isInstancedBufferAttribute){for(let gt=0;gt<D.locationSize;gt++)g(D.location+gt,H.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let gt=0;gt<D.locationSize;gt++)m(D.location+gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let gt=0;gt<D.locationSize;gt++)T(D.location+gt,lt/D.locationSize,_t,nt,lt*ot,lt/D.locationSize*gt*ot,vt)}}else if(V!==void 0){const nt=V[$];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(D.location,nt);break;case 3:i.vertexAttrib3fv(D.location,nt);break;case 4:i.vertexAttrib4fv(D.location,nt);break;default:i.vertexAttrib1fv(D.location,nt)}}}}M()}function y(){w();for(const C in n){const L=n[C];for(const N in L){const k=L[N];for(const U in k){const W=k[U];for(const V in W)h(W[V].object),delete W[V];delete k[U]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;const L=n[C.id];for(const N in L){const k=L[N];for(const U in k){const W=k[U];for(const V in W)h(W[V].object),delete W[V];delete k[U]}}delete n[C.id]}function u(C){for(const L in n){const N=n[L];for(const k in N){const U=N[k];if(U[C.id]===void 0)continue;const W=U[C.id];for(const V in W)h(W[V].object),delete W[V];delete U[C.id]}}}function S(C){for(const L in n){const N=n[L],k=C.isInstancedMesh===!0?C.id:0,U=N[k];if(U!==void 0){for(const W in U){const V=U[W];for(const $ in V)h(V[$].object),delete V[$];delete U[W]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function w(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Kp(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==1023&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){const S=u===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==1009&&u!==1015&&!S&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=o(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:y,samples:b}}function $p(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new gi,l=new te,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,d){const _=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,T=M*4;let x=g.clippingState||null;o.value=x,x=h(_,f,T,d);for(let y=0;y!==T;++y)x[y]=e[y];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,d,_){const v=p!==null?p.length:0;let m=null;if(v!==0){if(m=o.value,_!==!0||m===null){const g=d+v*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=d;T!==v;++T,x+=4)a.copy(p[T]).applyMatrix4(M,l),a.normal.toArray(m,x),m[x+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Mc=256,Qp=3,jp=20,Lh=256,Dh=16,tm=3,em=new O,nm=new Ht;class dr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:l=em}=r,o=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const p=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,_=o.autoClearStencil,v=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(t.background=o.getClearColor(nm));const m=new jo(n,s,h);return m.position.copy(l),m.update(o,t),o.autoClear=p,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mc,da(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Mc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ga(t,!1,!1),n=Math.log2(t)-Qp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ga(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(),this._integrationMaterial=sm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dh);for(let a=0;a<=n;a++){const l=dr.lodToRoughness(a,n);if(a>n-tm)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const o=l>0?Math.log2(e)+.5*Math.log2(6/(Lh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function im(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lh}u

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
	`)}function sm(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dh}},`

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
	`)}function rm(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jp}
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
	`)}function am(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===303||d===304)if(t.has(f)){const _=t.get(f).texture;return l(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const v=new tl(_.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===303||d===304,v=d===301||d===302;if(_||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new dr(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return _&&M&&M.height>0||v&&M&&o(M)?(n===null&&(n=new dr(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===303?f.mapping=301:d===304&&(f.mapping=302),f}function o(f){let d=0;const _=6;for(let v=0;v<_;v++)f[v]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function om(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(const m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);const v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){const v=_.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function p(_){const v=_.index,m=_.attributes.position;let g=0;if(m===void 0)return;const M=v!==null?v.count:m.count-1,T=m.count>=65535?rh:sh,x=new T(Math.ceil(M/3)*6,1),y=x.array;if(v!==null){const u=v.array;g=v.version;for(let S=0,w=0;S<M;S+=3){const E=u[S+0],C=u[S+1],L=u[S+2];y[w++]=E,y[w++]=C,y[w++]=C,y[w++]=L,y[w++]=L,y[w++]=E}}else{g=m.version;for(let u=0,S=0;u<M;u+=3){const w=u+0,E=u+1,C=u+2;y[S++]=w,y[S++]=E,y[S++]=E,y[S++]=C,y[S++]=C,y[S++]=w}}x.version=g;const b=r.get(_);b&&t.remove(b),r.set(_,x)}function f(_){const v=r.get(_);if(v){const m=_.index;m!==null&&v.version<m.version&&p(_)}else p(_);return r.get(_)}function d(){for(const _ in s){const v=s[_].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function cm(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function o(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*a,d),e.update(f,n,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function hm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function um(i,t,e){const n=new WeakMap,s=new Le;function r(a,l,o){const c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0;let f=n.get(l);if(f===void 0||f.count!==p){let E=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const _=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],T=l.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let y=l.attributes.position.count*x,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const u=new Float32Array(y*b*4*p),S=new eh(u,y,b,p);S.type=1015,S.needsUpdate=!0;const w=x*4;for(let C=0;C<p;C++){const L=g[C],N=M[C],k=T[C],U=y*b*4*C;for(let W=0;W<L.count;W++){const V=W*w;_===!0&&(s.fromBufferAttribute(L,W),u[U+V+0]=s.x,u[U+V+1]=s.y,u[U+V+2]=s.z,u[U+V+3]=0),v===!0&&(s.fromBufferAttribute(N,W),u[U+V+4]=s.x,u[U+V+5]=s.y,u[U+V+6]=s.z,u[U+V+7]=0),m===!0&&(s.fromBufferAttribute(k,W),u[U+V+8]=s.x,u[U+V+9]=s.y,u[U+V+10]=s.z,u[U+V+11]=k.itemSize===4?s.w:1)}}f={count:p,texture:S,size:new dt(y,b)},n.set(l,f),l.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=l.morphTargetsRelative?1:1-_;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fm(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}const dm={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function pm(i,t,e,n,s,r){const a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const h=new ze;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));const p=new td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,p),d=new Qo(-1,1,1,-1,0,1);let _=null,v=null,m=!1,g,M=null,T=[],x=!1,y=performance.now();this.setSize=function(b,u){a.setSize(b,u),l!==null&&l.setSize(b,u),o!==null&&o.setSize(b,u);for(let S=0;S<T.length;S++){const w=T[S];w.setSize&&w.setSize(b,u)}},this.setEffects=function(b){T=b,x=T.length>0&&T[0].isRenderPass===!0;const u=a.width,S=a.height;T.length>0&&l===null&&(l=new bn(u,S,{type:1016,depthBuffer:!1,stencilBuffer:!1}),o=new bn(u,S,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&T.some(E=>E.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Es(u,S),r===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let E=0;E<T.length;E++){const C=T[E];C.setSize&&C.setSize(u,S),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,u){if(m||b.toneMapping===0&&T.length===0)return!1;if(M=u,u!==null){const S=u.width,w=u.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return x===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(b){b.toneMapping=g,m=!0;const u=performance.now(),S=(u-y)/1e3;y=u;let w=a,E=l;for(let C=0;C<T.length;C++){const L=T[C];L.enabled!==!1&&(L.render(b,E,w,S),L.needsSwap!==!1&&(w=E,E=E===l?o:l))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,p.defines={},_e.getTransfer(_)===Ae&&(p.defines.SRGB_TRANSFER="");const C=dm[v];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(M),b.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const Ih=new cn,Nh=new Es(1,1),Fh=new uh(1),Uh=new eh,zh=new $u,Oh=new hh,Sc=[],yc=[],bc=new Float32Array(16),Ec=new Float32Array(9),wc=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Sc[s];if(r===void 0&&(r=new Float32Array(s),Sc[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),Ze(e,n)}}function Mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ec.set(n),i.uniformMatrix3fv(this.addr,!1,Ec),Ze(e,n)}}function Sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),Ze(e,n)}}function ym(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function La(i){return i.version===0&&(i.compareFunction=519,i.needsUpdate=!0),i}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=La(Nh):r=Ih,e.setTexture2D(t||r,s)}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=La(Fh):r=Oh,e.setTextureCube(t||r,s)}function Im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uh,s)}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Um(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function zm(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Om(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Bm(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gm(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function km(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Wm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function Zm(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=La(Nh):a=Ih;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function $m(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zh,r[a])}function Qm(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=La(Fh):a=Oh;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function jm(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uh,r[a])}function t1(i){switch(i){case 5126:return Fm;case 35664:return Um;case 35665:return zm;case 35666:return Om;case 35674:return Bm;case 35675:return Gm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return jm}}class e1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}}class n1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}}class i1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Tc(i,t){i.seq.push(t),i.map[t.id]=t}function s1(i,t,e){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),a=mo.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Tc(e,c===void 0?new e1(l,i,t):new n1(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new i1(l),Tc(e,p)),e=p}}}class aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);s1(l,o,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ac(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const r1=37297;let a1=0;function o1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}const Rc=new te;function l1(i){_e._getMatrix(Rc,_e.workingColorSpace,i);const t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(t),l)}else return r}function c1(i,t){const e=l1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const h1={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function u1(i,t){const e=h1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new O;function f1(){_e.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function p1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Zs(i){return i!==""}function Pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(i){return i.replace(g1,_1)}function _1(i,t){const e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Po(e)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(x1,v1)}function v1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const M1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function S1(i){return M1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y1={302:"ENVMAP_MODE_REFRACTION"};function b1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const E1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function w1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E1[i.combine]||"ENVMAP_BLENDING_NONE"}function T1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const o=S1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b1(e),p=w1(e),f=d1(e),d=p1(r),_=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(v=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?he.tonemapping_pars_fragment:"",e.toneMapping!==0?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,c1("linearToOutputTexel",e.outputColorSpace),f1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Po(a),a=Pc(a,e),a=Lc(a,e),l=Po(l),l=Pc(l,e),l=Lc(l,e),a=Dc(a),l=Dc(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+a,T=g+m+l,x=Ac(s,s.VERTEX_SHADER,M),y=Ac(s,s.FRAGMENT_SHADER,T);s.attachShader(_,x),s.attachShader(_,y),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(E){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(y)||"",k=C.trim(),U=L.trim(),W=N.trim();let V=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,y);else{const D=Cc(s,x,"vertex"),H=Cc(s,y,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+D+`
`+H)}else k!==""?$t("WebGLProgram: Program Info Log:",k):(U===""||W==="")&&($=!1);$&&(E.diagnostics={runnable:V,programLog:k,vertexShader:{log:U,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(x),s.deleteShader(y),u=new aa(s,_),S=m1(s,_)}let u;this.getUniforms=function(){return u===void 0&&b(this),u};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,r1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=y,this}let A1=0;class R1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new C1(t),e.set(t,n)),n}}class C1{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}}function P1(i){return i===1030||i===37490||i===36285}function L1(i,t,e,n,s,r){const a=new nh,l=new R1,o=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(u){return o.add(u),u===0?"uv":`uv${u}`}function _(u,S,w,E,C,L){const N=E.fog,k=C.geometry,U=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,W=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,V=t.get(u.envMap||U,W),$=f[u.type];let D=n.precision;u.precision!==null&&(D=n.getMaxPrecision(u.precision),D!==u.precision&&$t("WebGLProgram.getParameters:",u.precision,"not supported, using",D,"instead."));const H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,nt=H!==void 0?H.length:0;let lt=0;k.morphAttributes.position!==void 0&&(lt=1),k.morphAttributes.normal!==void 0&&(lt=2),k.morphAttributes.color!==void 0&&(lt=3);let yt,K,_t,ot;if($){const Pt=zn[$];yt=Pt.vertexShader,K=Pt.fragmentShader}else{yt=u.vertexShader,K=u.fragmentShader;const Pt=l.getVertexShaderStage(u),ce=l.getFragmentShaderStage(u);l.update(u,Pt,ce),_t=Pt.id,ot=ce.id}const vt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,le=C.isBatchedMesh===!0,Lt=!!u.map,Wt=!!u.matcap,jt=!!V,Q=jt&&V.isPMREMTexture===!0,ct=!!u.aoMap,st=!!u.lightMap,Rt=!!u.bumpMap&&u.wireframe===!1,rt=!!u.normalMap,qt=!!u.displacementMap,zt=!!u.emissiveMap,ee=!!u.metalnessMap,de=!!u.roughnessMap,xe=u.anisotropy>0,B=u.clearcoat>0,Oe=u.diffuseRoughness>0,se=u.dispersion>0,ye=u.retroreflectivity>0,Mt=u.iridescence>0,De=u.sheen>0,Yt=u.transmission>0,Jt=xe&&!!u.anisotropyMap,I=B&&!!u.clearcoatMap,R=B&&!!u.clearcoatNormalMap,X=B&&!!u.clearcoatRoughnessMap,ht=Oe&&!!u.diffuseRoughnessMap,it=Mt&&!!u.iridescenceMap,St=Mt&&!!u.iridescenceThicknessMap,Et=De&&!!u.sheenColorMap,tt=De&&!!u.sheenRoughnessMap,et=!!u.specularMap,bt=!!u.specularColorMap,Ot=!!u.specularIntensityMap,z=Yt&&!!u.transmissionMap,j=Yt&&!!u.thicknessMap,ut=!!u.gradientMap,xt=!!u.alphaMap,At=u.alphaTest>0,Ct=!!u.alphaHash,Zt=!!u.extensions;let ft=0;u.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ft=i.toneMapping);const oe=Q?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Vt={shaderID:$,shaderType:u.type,shaderName:u.name,vertexShader:yt,fragmentShader:K,defines:u.defines,customVertexShaderID:_t,customFragmentShaderID:ot,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:D,batching:le,batchingColor:le&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Lt,matcap:Wt,envMap:jt,envMapMode:jt&&V.mapping,envMapPMREM:Q,envMapMaxLod:Q?oe.length-1:null,envMapSize:Q?oe[0].width:null,aoMap:ct,lightMap:st,bumpMap:Rt,normalMap:rt,displacementMap:qt,emissiveMap:zt,normalMapObjectSpace:rt&&u.normalMapType===1,normalMapTangentSpace:rt&&u.normalMapType===0,packedNormalMap:rt&&u.normalMapType===0&&P1(u.normalMap.format),metalnessMap:ee,roughnessMap:de,anisotropy:xe,anisotropyMap:Jt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:X,diffuseRoughness:Oe,diffuseRoughnessMap:ht,dispersion:se,retroreflection:ye,iridescence:Mt,iridescenceMap:it,iridescenceThicknessMap:St,sheen:De,sheenColorMap:Et,sheenRoughnessMap:tt,specularMap:et,specularColorMap:bt,specularIntensityMap:Ot,transmission:Yt,transmissionMap:z,thicknessMap:j,gradientMap:ut,opaque:u.transparent===!1&&u.blending===1&&u.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Ct,combine:u.combine,mapUv:Lt&&d(u.map.channel),aoMapUv:ct&&d(u.aoMap.channel),lightMapUv:st&&d(u.lightMap.channel),bumpMapUv:Rt&&d(u.bumpMap.channel),normalMapUv:rt&&d(u.normalMap.channel),displacementMapUv:qt&&d(u.displacementMap.channel),emissiveMapUv:zt&&d(u.emissiveMap.channel),metalnessMapUv:ee&&d(u.metalnessMap.channel),roughnessMapUv:de&&d(u.roughnessMap.channel),anisotropyMapUv:Jt&&d(u.anisotropyMap.channel),clearcoatMapUv:I&&d(u.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(u.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(u.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(u.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(u.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(u.sheenRoughnessMap.channel),specularMapUv:et&&d(u.specularMap.channel),specularColorMapUv:bt&&d(u.specularColorMap.channel),specularIntensityMapUv:Ot&&d(u.specularIntensityMap.channel),transmissionMapUv:z&&d(u.transmissionMap.channel),thicknessMapUv:j&&d(u.thicknessMap.channel),alphaMapUv:xt&&d(u.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(rt||xe),vertexNormals:!!k.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(Lt||xt),fog:!!N,useFog:u.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||k.attributes.normal===void 0&&rt===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Lt&&u.map.isVideoTexture===!0&&_e.getTransfer(u.map.colorSpace)===Ae,decodeVideoTextureEmissive:zt&&u.emissiveMap.isVideoTexture===!0&&_e.getTransfer(u.emissiveMap.colorSpace)===Ae,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===2,flipSided:u.side===1,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Zt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&u.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Vt.vertexUv1s=o.has(1),Vt.vertexUv2s=o.has(2),Vt.vertexUv3s=o.has(3),o.clear(),Vt}function v(u){const S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(const w in u.defines)S.push(w),S.push(u.defines[w]);return u.isRawShaderMaterial===!1&&(m(S,u),g(S,u)),S.push(u.customProgramCacheKey),S.join()}function m(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function g(u,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function M(u){const S=f[u.type];let w;if(S){const E=zn[S];w=$f.clone(E.uniforms)}else w=u.uniforms;return w}function T(u,S){let w=h.get(S);return w!==void 0?++w.usedTimes:(w=new T1(i,S,u,s),c.push(w),h.set(S,w)),w}function x(u){if(--u.usedTimes===0){const S=c.indexOf(u);c[S]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function y(u){l.remove(u)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:x,releaseShaderCache:y,programs:c,dispose:b}}function D1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,_,v,m,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=_,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function o(f,d,_,v,m,g,M){M.reversedDepth===!0&&(m=-m);const T=l(f,d,_,v,m,g);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(f,d,_,v,m,g){const M=l(f,d,_,v,m,g);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||I1),n.length>1&&n.sort(d||Nc),s.length>1&&s.sort(d||Nc)}function p(){for(let f=t,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:p,sort:h}}function N1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fc,i.set(n,[a])):s>=r.length?(a=new Fc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function F1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ht};break;case"SpotLight":e={position:new O,direction:new O,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function U1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let z1=0;function O1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B1(i){const t=new F1,e=U1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ee,a=new Ee;function l(c){let h=0,p=0,f=0,d=0,_=0,v=0,m=0,g=0,M=0,T=0,x=0,y=0,b=0,u=0,S=0,w=0;c.sort(O1);for(let C=0,L=c.length;C<L;C++){const N=c[C],k=N.color,U=N.intensity,W=N.distance;let V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===1030?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*U,p+=k.g*U,f+=k.b*U;else if(N.isSunLight){const $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,H=e.get(N);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[_]=H,n.sunShadowMap[_]=V;const nt=D.getViewportCount();for(let lt=0;lt<nt;lt++)n.sunShadowMatrix[v+lt]=D.getMatrix(lt),n.sunShadowCascade[v+lt]=D._cascadeData[lt];v+=nt,_++}n.sun[d]=$,d++}else if(N.isDirectionalLight){const $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,H=e.get(N);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=N.shadow.matrix,y++}n.directional[m]=$,m++}else if(N.isSpotLight){const $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(k).multiplyScalar(U),$.distance=W,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[M]=$;const D=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,D.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[M]=D.matrix,N.castShadow){const H=e.get(N);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=V,u++}M++}else if(N.isRectAreaLight){const $=t.get(N);$.color.copy(k).multiplyScalar(U),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=$,T++}else if(N.isPointLight){const $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const D=N.shadow,H=e.get(N);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=$,g++}else if(N.isHemisphereLight){const $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(U),$.groundColor.copy(N.groundColor).multiplyScalar(U),n.hemi[x]=$,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;const E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==M||E.rectAreaLength!==T||E.hemiLength!==x||E.numSunShadows!==_||E.numDirectionalShadows!==y||E.numPointShadows!==b||E.numSpotShadows!==u||E.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=M,E.rectAreaLength=T,E.hemiLength=x,E.numSunShadows=_,E.numDirectionalShadows=y,E.numPointShadows=b,E.numSpotShadows=u,E.numSpotMaps=S,n.version=z1++)}function o(c,h){let p=0,f=0,d=0,_=0,v=0,m=0;const g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){const x=c[M];if(x.isSunLight){const y=n.sun[p];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),p++}else if(x.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){const y=n.spot[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),_++}else if(x.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function Uc(i){const t=new B1(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function o(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function G1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new Uc(i),t.set(s,[l])):r>=a.length?(l=new Uc(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`,V1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],W1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],zc=new Ee,Hs=new O,go=new O;function X1(i,t,e){let n=new cr;const s=new dt,r=new dt,a=new Le,l=new ed,o=new nd,c={},h=e.maxTextureSize,p={0:1,1:0,2:2},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:k1,fragmentShader:H1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new ze;_.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Te(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(b,u,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===2&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const w=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=g!==this.type;N&&u.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(U=>U.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,U=b.length;k<U;k++){const W=b[k],V=W.shadow;if(V===void 0){$t("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=D,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===3){if(W.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new bn(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Es(s.x,s.y,1015),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=1026,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=1003,V.map.depthTexture.magFilter=1003}else W.isPointLight?(V.map=new tl(s.x),V.map.depthTexture=new uh(s.x,1014)):(V.map=new bn(s.x,s.y),V.map.depthTexture=new Es(s.x,s.y,1014)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=1026,this.type===1?(V.map.depthTexture.compareFunction=D?518:515,V.map.depthTexture.minFilter=1006,V.map.depthTexture.magFilter=1006):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=1003,V.map.depthTexture.magFilter=1003);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const H=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,S);const nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let lt=0;lt<H;lt++){const yt=V.getCamera(lt);if(W.isPointLight){const K=V.camera,_t=V.matrix,ot=W.distance||K.far;ot!==K.far&&(K.far=ot,K.updateProjectionMatrix()),Hs.setFromMatrixPosition(W.matrixWorld),K.position.copy(Hs),go.copy(K.position),go.add(V1[lt]),K.up.copy(W1[lt]),K.lookAt(go),K.updateMatrixWorld(),_t.makeTranslation(-Hs.x,-Hs.y,-Hs.z),zc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(zc,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(V.map),i.clear());const K=V.getViewport(lt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=V.getFrustum(lt),x(u,S,yt,W,nt,this.type)}V.isPointLightShadow!==!0&&this.type===3&&M(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,E,C)};function M(b,u){const S=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new bn(s.x,s.y,{format:1030,type:1016}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(u,null,S,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(u,null,S,d,v,null)}function T(b,u,S,w){let E=null;const C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?o:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){const L=E.uuid,N=u.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let U=k[N];U===void 0&&(U=E.clone(),k[N]=U,u.addEventListener("dispose",y)),E=U}if(E.visible=u.visible,E.wireframe=u.wireframe,w===3?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:p[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=i.properties.get(E);L.light=S}return E}function x(b,u,S,w,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===3)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const k=t.update(b),U=b.material;if(Array.isArray(U)){const W=k.groups;for(let V=0,$=W.length;V<$;V++){const D=W[V],H=U[D.materialIndex];if(H&&H.visible){const nt=T(b,H,w,C);b.onBeforeShadow(i,b,u,S,k,nt,D),i.renderBufferDirect(S,null,k,nt,b,D),b.onAfterShadow(i,b,u,S,k,nt,D)}}}else if(U.visible){const W=T(b,U,w,C);b.onBeforeShadow(i,b,u,S,k,W,null),i.renderBufferDirect(S,null,k,W,b,null),b.onAfterShadow(i,b,u,S,k,W,null)}}const N=b.children;for(let k=0,U=N.length;k<U;k++)x(N[k],u,S,w,E,C)}function y(b){b.target.removeEventListener("dispose",y);for(const S in c){const w=c[S],E=b.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function q1(i,t){function e(){let z=!1;const j=new Le;let ut=null;const xt=new Le(0,0,0,0);return{setMask:function(At){ut!==At&&!z&&(i.colorMask(At,At,At,At),ut=At)},setLocked:function(At){z=At},setClear:function(At,Ct,Zt,ft,oe){oe===!0&&(At*=ft,Ct*=ft,Zt*=ft),j.set(At,Ct,Zt,ft),xt.equals(j)===!1&&(i.clearColor(At,Ct,Zt,ft),xt.copy(j))},reset:function(){z=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let z=!1,j=!1,ut=null,xt=null,At=null;return{setReversed:function(Ct){if(j!==Ct){const Zt=t.get("EXT_clip_control");Ct?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;const ft=At;At=null,this.setClear(ft)}},getReversed:function(){return j},setTest:function(Ct){Ct?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!z&&(i.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(j&&(Ct=Cu[Ct]),xt!==Ct){switch(Ct){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,j&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){z=!1,ut=null,xt=null,At=null,j=!1}}}function s(){let z=!1,j=null,ut=null,xt=null,At=null,Ct=null,Zt=null,ft=null,oe=null;return{setTest:function(Vt){z||(Vt?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Vt){j!==Vt&&!z&&(i.stencilMask(Vt),j=Vt)},setFunc:function(Vt,Pt,ce){(ut!==Vt||xt!==Pt||At!==ce)&&(i.stencilFunc(Vt,Pt,ce),ut=Vt,xt=Pt,At=ce)},setOp:function(Vt,Pt,ce){(Ct!==Vt||Zt!==Pt||ft!==ce)&&(i.stencilOp(Vt,Pt,ce),Ct=Vt,Zt=Pt,ft=ce)},setLocked:function(Vt){z=Vt},setClear:function(Vt){oe!==Vt&&(i.clearStencil(Vt),oe=Vt)},reset:function(){z=!1,j=null,ut=null,xt=null,At=null,Ct=null,Zt=null,ft=null,oe=null}}}const r=new e,a=new n,l=new s;let o={};const c=new WeakMap;let h={},p={},f={},d=new WeakMap,_=[],v=null,m=!1,g=null,M=null,T=null,x=null,y=null,b=null,u=null,S=new Ht(0,0,0),w=0,E=!1,C=null,L=null,N=null,k=null,U=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=$>=2);let H=null,nt={};const lt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),K=new Le().fromArray(lt),_t=new Le().fromArray(yt);function ot(z,j,ut,xt){const At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ut;Zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(j+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}const vt={};vt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),gt(i.DEPTH_TEST),a.setFunc(3),rt(!1),qt(1),gt(i.CULL_FACE),st(0);function gt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ft(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function le(z,j){return z===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[z]===j?!1:(i.bindFramebuffer(z,j),f[z]=j,!0)}function Lt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),f[z]||null}function Wt(z,j){let ut=_,xt=!1;if(z){ut=d.get(j),ut===void 0&&(ut=[],d.set(j,ut));const At=z.textures;if(ut.length!==At.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Zt=At.length;Ct<Zt;Ct++)ut[Ct]=i.COLOR_ATTACHMENT0+Ct;ut.length=At.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function jt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Q={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Q[103]=i.MIN,Q[104]=i.MAX;const ct={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,j,ut,xt,At,Ct,Zt,ft,oe,Vt){if(z===0){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),z!==5){if(z!==g||Vt!==E){if((M!==100||y!==100)&&(i.blendEquation(i.FUNC_ADD),M=100,y=100),Vt)switch(z){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",z);break}else switch(z){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",z);break}T=null,x=null,b=null,u=null,S.set(0,0,0),w=0,g=z,E=Vt}return}At=At||j,Ct=Ct||ut,Zt=Zt||xt,(j!==M||At!==y)&&(i.blendEquationSeparate(Q[j],Q[At]),M=j,y=At),(ut!==T||xt!==x||Ct!==b||Zt!==u)&&(i.blendFuncSeparate(ct[ut],ct[xt],ct[Ct],ct[Zt]),T=ut,x=xt,b=Ct,u=Zt),(ft.equals(S)===!1||oe!==w)&&(i.blendColor(ft.r,ft.g,ft.b,oe),S.copy(ft),w=oe),g=z,E=!1}function Rt(z,j){z.side===2?Ft(i.CULL_FACE):gt(i.CULL_FACE);let ut=z.side===1;j&&(ut=!ut),rt(ut),z.blending===1&&z.transparent===!1?st(0):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const xt=z.stencilWrite;l.setTest(xt),xt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(z){C!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),C=z)}function qt(z){z!==0?(gt(i.CULL_FACE),z!==L&&(z===1?i.cullFace(i.BACK):z===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),L=z}function zt(z){z!==N&&(V&&i.lineWidth(z),N=z)}function ee(z,j,ut){z?(gt(i.POLYGON_OFFSET_FILL),(k!==j||U!==ut)&&(k=j,U=ut,a.getReversed()&&(j=-j,ut=-ut),i.polygonOffset(j,ut))):Ft(i.POLYGON_OFFSET_FILL)}function de(z){z?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function xe(z){z===void 0&&(z=i.TEXTURE0+W-1),H!==z&&(i.activeTexture(z),H=z)}function B(z,j,ut){ut===void 0&&(H===null?ut=i.TEXTURE0+W-1:ut=H);let xt=nt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},nt[ut]=xt),(xt.type!==z||xt.texture!==j)&&(H!==ut&&(i.activeTexture(ut),H=ut),i.bindTexture(z,j||vt[z]),xt.type=z,xt.texture=j)}function Oe(){const z=nt[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(z){Se("WebGLState:",z)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(z){Se("WebGLState:",z)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(z){Se("WebGLState:",z)}}function De(){try{i.texSubImage3D(...arguments)}catch(z){Se("WebGLState:",z)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Se("WebGLState:",z)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Se("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){Se("WebGLState:",z)}}function R(){try{i.texStorage3D(...arguments)}catch(z){Se("WebGLState:",z)}}function X(){try{i.texImage2D(...arguments)}catch(z){Se("WebGLState:",z)}}function ht(){try{i.texImage3D(...arguments)}catch(z){Se("WebGLState:",z)}}function it(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function St(z,j){p[z]!==j&&(i.pixelStorei(z,j),p[z]=j)}function Et(z){K.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function tt(z){_t.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),_t.copy(z))}function et(z,j){let ut=c.get(j);ut===void 0&&(ut=new WeakMap,c.set(j,ut));let xt=ut.get(z);xt===void 0&&(xt=i.getUniformBlockIndex(j,z.name),i.uniformBlockBinding(j,xt,xt),ut.set(z,xt))}function bt(z,j,ut){const At=c.get(j).get(z);o[At]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ut),o[At]=ut)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},H=null,nt={},f={},o={},d=new WeakMap,_=[],v=null,m=!1,g=null,M=null,T=null,x=null,y=null,b=null,u=null,S=new Ht(0,0,0),w=0,E=!1,C=null,L=null,N=null,k=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:gt,disable:Ft,bindFramebuffer:le,getBoundFramebuffer:Lt,drawBuffers:Wt,useProgram:jt,setBlending:st,setMaterial:Rt,setFlipSided:rt,setCullFace:qt,setLineWidth:zt,setPolygonOffset:ee,setScissorTest:de,activeTexture:xe,bindTexture:B,unbindTexture:Oe,compressedTexImage2D:se,compressedTexImage3D:ye,texImage2D:X,texImage3D:ht,pixelStorei:St,getParameter:it,updateUBOMapping:et,uniformBlockBinding:bt,texStorage2D:I,texStorage3D:R,texSubImage2D:Mt,texSubImage3D:De,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Jt,scissor:Et,viewport:tt,reset:Ot}}function Y1(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,p=new Set;let f;const d=new WeakMap,_=new Set,v=new FinalizationRegistry(I=>_.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return m?new OffscreenCanvas(I,R):ua("canvas")}function M(I,R,X){let ht=1;const it=Jt(I);if((it.width>X||it.height>X)&&(ht=X/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const St=Math.floor(ht*it.width),Et=Math.floor(ht*it.height);f===void 0&&(f=g(St,Et));const tt=R?g(St,Et):f;return tt.width=St,tt.height=Et,tt.getContext("2d").drawImage(I,0,0,St,Et),$t("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+St+"x"+Et+")."),tt}else return"data"in I&&$t("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function T(I){return I.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function x(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,R,X,ht,it,St=!1){if(I!==null){if(i[I]!==void 0)return i[I];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et;ht&&(Et=t.get("EXT_texture_norm16"),Et||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=R;if(R===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8),X===i.UNSIGNED_SHORT&&Et&&(tt=Et.R16_EXT),X===i.SHORT&&Et&&(tt=Et.R16_SNORM_EXT)),R===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),R===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8),X===i.UNSIGNED_SHORT&&Et&&(tt=Et.RG16_EXT),X===i.SHORT&&Et&&(tt=Et.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),R===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),R===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),R===i.RGB&&(X===i.UNSIGNED_SHORT&&Et&&(tt=Et.RGB16_EXT),X===i.SHORT&&Et&&(tt=Et.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),R===i.RGBA){const et=St?ha:_e.getTransfer(it);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=et===Ae?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Et&&(tt=Et.RGBA16_EXT),X===i.SHORT&&Et&&(tt=Et.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function u(I,R){let X;return I?R===null||R===1014||R===1020?X=i.DEPTH24_STENCIL8:R===1015?X=i.DEPTH32F_STENCIL8:R===1012&&(X=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===1014||R===1020?X=i.DEPTH_COMPONENT24:R===1015?X=i.DEPTH_COMPONENT32F:R===1012&&(X=i.DEPTH_COMPONENT16),X}function S(I,R){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function w(I){const R=new WeakRef(I);n.get(I).__ref=R,_.add(R),v.register(I,R,R)}function E(I){const R=n.get(I).__ref;R!==void 0&&(_.delete(R),v.unregister(R))}function C(I){N(I.target)}function L(I){k(I.target)}function N(I){I.removeEventListener("dispose",C),E(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function k(I){I.removeEventListener("dispose",L),E(I),$(I)}function U(){for(const I of _){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):N(R))}_.clear(),p.clear()}function W(I){const R=n.get(I);if(R.__webglInit===void 0)return;const X=I.source,ht=d.get(X);if(ht){const it=ht[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&V(I),Object.keys(ht).length===0&&d.delete(X)}n.remove(I)}function V(I){const R=n.get(I);i.deleteTexture(R.__webglTexture);const X=I.source,ht=d.get(X);delete ht[R.__cacheKey],a.memory.textures--}function $(I){const R=n.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const X=I.depthTexture;if(X&&X.renderTarget===I&&N(X),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let St=0;St<R.__webglFramebuffer[it].length;St++)i.deleteFramebuffer(R.__webglFramebuffer[it][St]);else i.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)i.deleteFramebuffer(R.__webglFramebuffer[it]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ht=I.textures;for(let it=0,St=ht.length;it<St;it++){const Et=n.get(ht[it]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(ht[it])}n.remove(I)}let D=0;function H(){D=0}function nt(){return D}function lt(I){D=I}function yt(){const I=D;return I>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function K(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function _t(I,R){const X=n.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const ht=I.image;if(ht===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{st(X,I,R);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+R)}function ot(I,R){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){st(X,I,R);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+R)}function vt(I,R){const X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){st(X,I,R);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+R)}function gt(I,R){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Rt(X,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+R)}const Ft={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},le={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Lt={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Wt(I,R){let X=R.magFilter,ht=R.minFilter;if(R.type===1015&&R.format!==1026&&R.format!==1027&&t.has("OES_texture_float_linear")===!1&&((X!==1003||ht!==1003&&ht!==1004)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=1003,ht=ht!==1003&&ht!==1006&&R.mipmaps.length>0?1004:1003),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,le[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,le[ht]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===1003||R.minFilter!==1005&&R.minFilter!==1008||R.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function jt(I,R){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",C),w(R));const ht=R.source;let it=d.get(ht);it===void 0&&(it={},d.set(ht,it));const St=K(R);if(St!==I.__cacheKey){it[St]===void 0&&(it[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[St].usedTimes++;const Et=it[I.__cacheKey];Et!==void 0&&(it[I.__cacheKey].usedTimes--,Et.usedTimes===0&&V(R)),I.__cacheKey=St,I.__webglTexture=it[St].texture}return X}function Q(I,R,X){return Math.floor(Math.floor(I/X)/R)}function ct(I,R,X,ht){const St=I.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,X,ht,R.data);else{St.sort((Ot,z)=>Ot.start-z.start);let Et=0;for(let Ot=1;Ot<St.length;Ot++){const z=St[Et],j=St[Ot],ut=z.start+z.count,xt=Q(j.start,R.width,4),At=Q(z.start,R.width,4);j.start<=ut+1&&xt===At&&Q(j.start+j.count-1,R.width,4)===xt?z.count=Math.max(z.count,j.start+j.count-z.start):(++Et,St[Et]=j)}St.length=Et+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ot=0,z=St.length;Ot<z;Ot++){const j=St[Ot],ut=Math.floor(j.start/4),xt=Math.ceil(j.count/4),At=ut%R.width,Ct=Math.floor(ut/R.width),Zt=xt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,At,Ct,Zt,ft,X,ht,R.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function st(I,R,X){let ht=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ht=i.TEXTURE_3D);const it=jt(I,R),St=R.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+X);const Et=n.get(St);if(St.version!==Et.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ft=_e.getPrimaries(_e.workingColorSpace),oe=R.colorSpace===""?null:_e.getPrimaries(R.colorSpace),Vt=R.colorSpace===""||ft===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let et=M(R.image,!1,s.maxTextureSize);et=Yt(R,et);const bt=r.convert(R.format,R.colorSpace),Ot=r.convert(R.type);let z=b(R.internalFormat,bt,Ot,R.normalized,R.colorSpace,R.isVideoTexture);Wt(ht,R);let j;const ut=R.mipmaps,xt=R.isVideoTexture!==!0,At=Et.__version===void 0||it===!0,Ct=St.dataReady,Zt=S(R,et);if(R.isDepthTexture)z=u(R.format===1027,R.type),At&&(xt?e.texStorage2D(i.TEXTURE_2D,1,z,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,z,et.width,et.height,0,bt,Ot,null));else if(R.isDataTexture)if(ut.length>0){xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,z,ut[0].width,ut[0].height);for(let ft=0,oe=ut.length;ft<oe;ft++)j=ut[ft],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,bt,Ot,j.data):e.texImage2D(i.TEXTURE_2D,ft,z,j.width,j.height,0,bt,Ot,j.data);R.generateMipmaps=!1}else xt?(At&&e.texStorage2D(i.TEXTURE_2D,Zt,z,et.width,et.height),Ct&&ct(R,et,bt,Ot)):e.texImage2D(i.TEXTURE_2D,0,z,et.width,et.height,0,bt,Ot,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,z,ut[0].width,ut[0].height,et.depth);for(let ft=0,oe=ut.length;ft<oe;ft++)if(j=ut[ft],R.format!==1023)if(bt!==null)if(xt){if(Ct)if(R.layerUpdates.size>0){const Vt=gc(j.width,j.height,R.format,R.type);for(const Pt of R.layerUpdates){const ce=j.data.subarray(Pt*Vt/j.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Pt,j.width,j.height,1,bt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,et.depth,bt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,z,j.width,j.height,et.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,et.depth,bt,Ot,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,z,j.width,j.height,et.depth,0,bt,Ot,j.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,z,ut[0].width,ut[0].height);for(let ft=0,oe=ut.length;ft<oe;ft++)j=ut[ft],R.format!==1023?bt!==null?xt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,bt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,z,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,bt,Ot,j.data):e.texImage2D(i.TEXTURE_2D,ft,z,j.width,j.height,0,bt,Ot,j.data)}else if(R.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,z,et.width,et.height,et.depth),Ct)if(R.layerUpdates.size>0){const ft=gc(et.width,et.height,R.format,R.type);for(const oe of R.layerUpdates){const Vt=et.data.subarray(oe*ft/et.data.BYTES_PER_ELEMENT,(oe+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,et.width,et.height,1,bt,Ot,Vt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,Ot,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,et.width,et.height,et.depth,0,bt,Ot,et.data);else if(R.isData3DTexture)xt?(At&&e.texStorage3D(i.TEXTURE_3D,Zt,z,et.width,et.height,et.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,Ot,et.data)):e.texImage3D(i.TEXTURE_3D,0,z,et.width,et.height,et.depth,0,bt,Ot,et.data);else if(R.isFramebufferTexture){if(At)if(xt)e.texStorage2D(i.TEXTURE_2D,Zt,z,et.width,et.height);else{let ft=et.width,oe=et.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,z,ft,oe,0,bt,Ot,null),ft>>=1,oe>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ft){ft.appendChild(et),p.add(R),ft.onpaint=ce=>{const He=ce.changedElements;for(const En of p)He.includes(En.image)&&(En.needsUpdate=!0)},ft.requestPaint();return}let oe;try{oe=ft.getElementImageDefaultSize(et)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ft.requestPaint();return}const Vt=Math.ceil(oe.width),Pt=Math.ceil(oe.height);if(Vt===0||Pt===0)return;(At||I.__width!==Vt||I.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Vt,I.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Vt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&At){const ft=Jt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Zt,z,ft.width,ft.height)}for(let ft=0,oe=ut.length;ft<oe;ft++)j=ut[ft],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,Ot,j):e.texImage2D(i.TEXTURE_2D,ft,z,bt,Ot,j);R.generateMipmaps=!1}else if(xt){if(At){const ft=Jt(et);e.texStorage2D(i.TEXTURE_2D,Zt,z,ft.width,ft.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ot,et)}else e.texImage2D(i.TEXTURE_2D,0,z,bt,Ot,et);T(R)&&R.mipmapsAutoUpdate===!0&&x(ht),Et.__version=St.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Rt(I,R,X){if(R.image.length!==6)return;const ht=jt(I,R),it=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);const St=n.get(it);if(it.version!==St.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);const Et=_e.getPrimaries(_e.workingColorSpace),tt=R.colorSpace===""?null:_e.getPrimaries(R.colorSpace),et=R.colorSpace===""||Et===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const bt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ot=R.image[0]&&R.image[0].isDataTexture,z=[];for(let Pt=0;Pt<6;Pt++)!bt&&!Ot?z[Pt]=M(R.image[Pt],!0,s.maxCubemapSize):z[Pt]=Ot?R.image[Pt].image:R.image[Pt],z[Pt]=Yt(R,z[Pt]);const j=z[0],ut=r.convert(R.format,R.colorSpace),xt=r.convert(R.type);let At=b(R.internalFormat,ut,xt,R.normalized,R.colorSpace);const Ct=R.isVideoTexture!==!0,Zt=St.__version===void 0||ht===!0,ft=it.dataReady;let oe=S(R,j);Wt(i.TEXTURE_CUBE_MAP,R);let Vt;if(R.isDepthTexture){if(At=u(R.format===1027,R.type),Zt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,j.width,j.height,0,ut,xt,null)}else if(bt){Ct&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,At,j.width,j.height);for(let Pt=0;Pt<6;Pt++){Vt=z[Pt].mipmaps;for(let ce=0;ce<Vt.length;ce++){const He=Vt[ce];R.format!==1023?ut!==null?Ct?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,0,0,He.width,He.height,ut,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,At,He.width,He.height,0,He.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,0,0,He.width,He.height,ut,xt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,At,He.width,He.height,0,ut,xt,He.data)}}}else{if(Vt=R.mipmaps,Ct&&Zt){Vt.length>0&&oe++;const Pt=Jt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ot){Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,z[Pt].width,z[Pt].height,ut,xt,z[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,z[Pt].width,z[Pt].height,0,ut,xt,z[Pt].data);for(let ce=0;ce<Vt.length;ce++){const En=Vt[ce].image[Pt].image;Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,0,0,En.width,En.height,ut,xt,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,At,En.width,En.height,0,ut,xt,En.data)}}else{Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ut,xt,z[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,ut,xt,z[Pt]);for(let ce=0;ce<Vt.length;ce++){const He=Vt[ce];Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,0,0,ut,xt,He.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,At,ut,xt,He.image[Pt])}}}T(R)&&R.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),St.__version=it.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function rt(I,R,X,ht,it,St){const Et=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),et=b(X.internalFormat,Et,tt,X.normalized,X.colorSpace),bt=n.get(R),Ot=n.get(X);if(Ot.__renderTarget=R,!bt.__hasExternalTextures){const z=Math.max(1,R.width>>St),j=Math.max(1,R.height>>St);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,St,et,z,j,R.depth,0,Et,tt,null):e.texImage2D(it,St,et,z,j,0,Et,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,it,Ot.__webglTexture,0,ye(R)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,it,Ot.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(I,R,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){const ht=R.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,St=u(R.stencilBuffer,it),Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),St,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),St,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,St,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{const ht=R.textures;for(let it=0;it<ht.length;it++){const St=ht[it],Et=r.convert(St.format,St.colorSpace),tt=r.convert(St.type),et=b(St.internalFormat,Et,tt,St.normalized,St.colorSpace);Mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),et,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,et,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,R,X){const ht=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(R.depthTexture);it.__renderTarget=R;const St=ht?R.depthTexture.image[0]:R.depthTexture.image;(!it.__webglTexture||St.width!==R.width||St.height!==R.height)&&(St.width=R.width,St.height=R.height,R.depthTexture.needsUpdate=!0),ht?gt(R.depthTexture,0):_t(R.depthTexture,0);const Et=it.__webglTexture,tt=ye(R),et=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,bt=R.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===1026)Mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,Et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,Et,0);else if(R.depthTexture.format===1027)Mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,Et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(I){const R=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const ht=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ht){const it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=ht}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)zt(R.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?zt(R.__webglFramebuffer[0],I,0):zt(R.__webglFramebuffer,I,0);else if(X){R.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ht]),R.__webglDepthbuffer[ht]===void 0)R.__webglDepthbuffer[ht]=i.createRenderbuffer(),qt(R.__webglDepthbuffer[ht],I,!1);else{const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),qt(R.__webglDepthbuffer,I,!1);else{const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,R,X){const ht=n.get(I);R!==void 0&&rt(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ee(I)}function xe(I){const R=I.texture,X=n.get(I),ht=n.get(R);I.addEventListener("dispose",L),w(I);const it=I.textures,St=I.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=R.version,a.memory.textures++),St){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let et=0;et<R.mipmaps.length;et++)X.__webglFramebuffer[tt][et]=i.createFramebuffer()}else X.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<R.mipmaps.length;tt++)X.__webglFramebuffer[tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Et)for(let tt=0,et=it.length;tt<et;tt++){const bt=n.get(it[tt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Mt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){const et=it[tt];X.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);const bt=r.convert(et.format,et.colorSpace),Ot=r.convert(et.type),z=b(et.internalFormat,bt,Ot,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),j=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,R);for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)rt(X.__webglFramebuffer[tt][et],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else rt(X.__webglFramebuffer[tt],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(R)?x(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let tt=0,et=it.length;tt<et;tt++){const bt=it[tt],Ot=n.get(bt);let z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Ot.__webglTexture),Wt(z,bt),rt(X.__webglFramebuffer,I,bt,i.COLOR_ATTACHMENT0+tt,z,0),T(bt)&&x(z)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ht.__webglTexture),Wt(tt,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)rt(X.__webglFramebuffer[et],I,R,i.COLOR_ATTACHMENT0,tt,et);else rt(X.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,tt,0);T(R)?x(tt):R.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ee(I)}function B(I){const R=I.textures;for(let X=0,ht=R.length;X<ht;X++){const it=R[X];if(T(it)&&it.mipmapsAutoUpdate===!0){const St=y(I),Et=n.get(it).__webglTexture;e.bindTexture(St,Et),x(St),e.unbindTexture()}}}const Oe=[];function se(I){if(I.samples>0){if(Mt(I)===!1){const R=I.textures,X=I.width,ht=I.height;let it=i.COLOR_BUFFER_BIT;const St=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),tt=R.length>1;if(tt)for(let bt=0;bt<R.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<R.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const Ot=n.get(R[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,it,i.NEAREST),o===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Oe.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let bt=0;bt<R.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);const Ot=n.get(R[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){const R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){const R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function De(I){const R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Yt(I,R){const X=I.colorSpace,ht=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ca&&X!==""&&(_e.getTransfer(X)===Ae?(ht!==1023||it!==1009)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",X)),R}function Jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=H,this.getTextureUnits=nt,this.setTextureUnits=lt,this.setTexture2D=_t,this.setTexture2DArray=ot,this.setTexture3D=vt,this.setTextureCube=gt,this.rebindTextures=de,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Mt,this.dispose=U}function Z1(i,t){function e(n,s=""){let r;const a=_e.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return r.COMPRESSED_R11_EAC;if(n===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return r.COMPRESSED_RG11_EAC;if(n===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`;class $1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new fh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pn({vertexShader:K1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q1 extends Vi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,p=null,f=null,d=null,_=null;const v=typeof XRWebGLBinding<"u",m=new $1,g={},M=e.getContextAttributes();let T=null,x=null;const y=[],b=[],u=new dt;let S=null,w=null;const E=new yn;E.viewport=new Le;const C=new yn;C.viewport=new Le;const L=[E,C],N=new ad;let k=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=y[K];return _t===void 0&&(_t=new Za,y[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=y[K];return _t===void 0&&(_t=new Za,y[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=y[K];return _t===void 0&&(_t=new Za,y[K]=_t),_t.getHandSpace()};function W(K){const _t=b.indexOf(K.inputSource);if(_t===-1)return;const ot=y[_t];ot!==void 0&&(ot.update(K.inputSource,K.frame,c||a),ot.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let K=0;K<y.length;K++){const _t=b[K];_t!==null&&(b[K]=null,y[K].disconnect(_t))}k=null,U=null,m.reset();for(const K in g)delete g[K];if(t.setRenderTarget(T),d=null,f=null,p=null,s=null,x=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(u.width,u.height,!1),w!==null){const K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,vt=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?1027:1026,vt=M.stencil?1020:1014);const Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new bn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Es(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new bn(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let _t=0;_t<K.removed.length;_t++){const ot=K.removed[_t],vt=b.indexOf(ot);vt>=0&&(b[vt]=null,y[vt].disconnect(ot))}for(let _t=0;_t<K.added.length;_t++){const ot=K.added[_t];let vt=b.indexOf(ot);if(vt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=b.length){b.push(ot),vt=Ft;break}else if(b[Ft]===null){b[Ft]=ot,vt=Ft;break}if(vt===-1)break}const gt=y[vt];gt&&gt.connect(ot)}}function D(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,ot=K.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),N.near=C.near=E.near=_t,N.far=C.far=E.far=ot,(k!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,U=N.far),N.layers.mask=K.layers.mask|6,E.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const vt=K.parent,gt=N.cameras;D(N,vt);for(let Ft=0;Ft<gt.length;Ft++)D(gt[Ft],vt);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),H(K,N,vt)};function H(K,_t,ot){ot===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(ot.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(K){o=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let nt=null;function lt(K,_t){if(h=_t.getViewerPose(c||a),_=_t,h!==null){const ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let vt=!1;ot.length!==N.cameras.length&&(N.cameras.length=0,vt=!0);for(let Lt=0;Lt<ot.length;Lt++){const Wt=ot[Lt];let jt=null;if(d!==null)jt=d.getViewport(Wt);else{const ct=p.getViewSubImage(f,Wt);jt=ct.viewport,Lt===0&&(t.setRenderTargetTextures(x,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(x))}let Q=L[Lt];Q===void 0&&(Q=new yn,Q.layers.enable(Lt),Q.viewport=new Le,L[Lt]=Q),Q.matrix.fromArray(Wt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Wt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(jt.x,jt.y,jt.width,jt.height),Lt===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),vt===!0&&N.cameras.push(Q)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();const Lt=p.getDepthInformation(ot[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Lt=0;Lt<ot.length;Lt++){const Wt=ot[Lt].camera;if(Wt){let jt=g[Wt];jt||(jt=new fh,g[Wt]=jt);const Q=p.getCameraImage(Wt);jt.sourceTexture=Q}}}}for(let ot=0;ot<y.length;ot++){const vt=b[ot],gt=y[ot];vt!==null&&gt!==void 0&&gt.update(vt,_t,c||a)}nt&&nt(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}const yt=new Rh;yt.setAnimationLoop(lt),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}}const j1=new Ee,Bh=new te;Bh.set(-1,0,0,0,1,0,0,0,1);function tg(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===1&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===1&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),T=M.envMap,x=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,t,e,n){let s={},r={};function a(M,T){const x=T.program;n.uniformBlockBinding(M,x,s[M.id])}function l(M,T){let x=s[M.id];x===void 0&&(_(M),x=o(M),s[M.id]=x,M.addEventListener("dispose",m));const y=T.program;n.updateUBOMapping(M,y);const b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function o(M){const T=i.createBuffer(),x=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){const T=s[M.id],x=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,u=x.length;b<u;b++){const S=x[b];if(Array.isArray(S))for(let w=0,E=S.length;w<E;w++)h(S[w],b,w,y);else h(S,b,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,x,y){if(f(M,T,x,y)===!0){const b=M.__offset,u=M.value;if(Array.isArray(u)){let S=0;for(let w=0;w<u.length;w++){const E=u[w],C=v(E,!0);p(E,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function p(M,T,x){typeof M=="number"||typeof M=="boolean"?T[x]=M:M.isMatrix3?(T[x]=M.elements[0],T[x+1]=M.elements[1],T[x+2]=M.elements[2],T[x+3]=0,T[x+4]=M.elements[3],T[x+5]=M.elements[4],T[x+6]=M.elements[5],T[x+7]=0,T[x+8]=M.elements[6],T[x+9]=M.elements[7],T[x+10]=M.elements[8],T[x+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-x),x):M.toArray(T,x)}function f(M,T,x,y){const b=M.value,u=T+"_"+x;if(Array.isArray(b)){y[u]===void 0&&(y[u]=[]);const S=y[u];let w=!1;for(let E=0;E<b.length;E++)d(b[E],S,E)===!0&&(w=!0);return w}return d(b,y,u)}function d(M,T,x){if(T[x]===void 0)return typeof M=="number"||typeof M=="boolean"?T[x]=M:ArrayBuffer.isView(M)?T[x]=M.slice():T[x]=M.clone(),!0;{const y=T[x];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return T[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function _(M){const T=M.uniforms;let x=0;const y=16;for(let u=0,S=T.length;u<S;u++){const w=Array.isArray(T[u])?T[u]:[T[u]];for(let E=0,C=w.length;E<C;E++){const L=w[E],N=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(T[u])||Array.isArray(L.value);let U=x;for(let V=0,$=N.length;V<$;V++){const D=N[V],H=v(D,k),nt=x%y,lt=nt%H.boundary,yt=nt+lt;x+=lt,yt!==0&&y-yt<H.storage&&(x+=y-yt),V===0&&(U=x),x+=H.storage}const W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((x-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}const b=x%y;return b>0&&(x+=y-b),M.__size=x,M.__cache={},this}function v(M,T){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){const T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:g}}const ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function ig(){return Nn===null&&(Nn=new Wo(ng,16,16,1030,1016),Nn.name="DFG_LUT",Nn.minFilter=1006,Nn.magFilter=1006,Nn.wrapS=1001,Nn.wrapT=1001,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class sg{constructor(t={}){const{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=1009}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=d,m=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),M=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let y=null,b=null;const u=[],S=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,L=null,N=null,k=null,U=null;this._outputColorSpace=xn;let W=0,V=0,$=null,D=-1,H=null;const nt=new Le,lt=new Le;let yt=null;const K=new Ht(0);let _t=0,ot=e.width,vt=e.height,gt=1,Ft=null,le=null;const Lt=new Le(0,0,ot,vt),Wt=new Le(0,0,ot,vt);let jt=!1;const Q=new cr,ct=new Xo;let st=!1,Rt=!1;const rt=new Ee,qt=new O,zt=new Le,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function xe(){return $===null?gt:1}let B=n;function Oe(P,G){return e.getContext(P,G)}let se,ye,Mt,De,Yt,Jt,I,R,X,ht,it,St,Et,tt,et,bt,Ot,z,j,ut,xt,At,Ct;try{const P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r188"),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),B===null){const G="webgl2";if(B=Oe(G,P),B===null)throw Oe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(P){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Se("WebGLRenderer: "+P.message),P}function Zt(){se=new om(B),se.init(),xt=new Z1(B,se),ye=new Jp(B,se,t,xt),Mt=new q1(B,se),ye.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),k=B.createFramebuffer(),U=B.createFramebuffer(),De=new hm(B),Yt=new D1,Jt=new Y1(B,se,Mt,Yt,ye,xt,De),I=new am(E),R=new ld(B),At=new Zp(B,R),X=new lm(B,R,De,At),ht=new fm(B,X,R,At,De),z=new um(B,ye,Jt),et=new $p(Yt),it=new L1(E,I,se,ye,At,et),St=new tg(E,Yt),Et=new N1,tt=new G1(se),Ot=new Yp(E,I,Mt,ht,_,o),bt=new X1(E,ht,ye),Ct=new eg(B,De,ye,Mt),j=new Kp(B,se,De),ut=new cm(B,se,De),De.programs=it.programs,E.capabilities=ye,E.extensions=se,E.properties=Yt,E.renderLists=Et,E.shadowMap=bt,E.state=Mt,E.info=De}v!==1009&&(w=new pm(v,e.width,e.height,l,s,r));const ft=new Q1(E,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(P){P===void 0||P===gt||(gt=P,this.setSize(ot,vt,!1))},this.getSize=function(P){return P.set(ot,vt)},this.setSize=function(P,G,J=!0){if(ft.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=P,vt=G,e.width=Math.floor(P*gt),e.height=Math.floor(G*gt),J===!0&&(e.style.width=P+"px",e.style.height=G+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(ot*gt,vt*gt).floor()},this.setDrawingBufferSize=function(P,G,J){ot=P,vt=G,gt=J,e.width=Math.floor(P*J),e.height=Math.floor(G*J),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(v===1009){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(nt)},this.getViewport=function(P){return P.copy(Lt)},this.setViewport=function(P,G,J,q){P.isVector4?Lt.set(P.x,P.y,P.z,P.w):Lt.set(P,G,J,q),Mt.viewport(nt.copy(Lt).multiplyScalar(xe()).round())},this.getScissor=function(P){return P.copy(Wt)},this.setScissor=function(P,G,J,q){P.isVector4?Wt.set(P.x,P.y,P.z,P.w):Wt.set(P,G,J,q),Mt.scissor(lt.copy(Wt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(P){Mt.setScissorTest(jt=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,J=!0){let q=0;if(P){let Y=!1;if($!==null){const wt=$.texture.format;Y=m.has(wt)}if(Y){const wt=$.texture.type,Bt=g.has(wt),Tt=Ot.getClearColor(),It=Ot.getClearAlpha(),Xt=Tt.r,Kt=Tt.g,me=Tt.b;Bt?(M[0]=Xt,M[1]=Kt,M[2]=me,M[3]=It,B.clearBufferuiv(B.COLOR,0,M)):(T[0]=Xt,T[1]=Kt,T[2]=me,T[3]=It,B.clearBufferiv(B.COLOR,0,T))}else q|=B.COLOR_BUFFER_BIT}G&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),w!==null&&w.dispose(),Ot.dispose(),Et.dispose(),tt.dispose(),Jt.dispose(),Yt.dispose(),I.dispose(),ht.dispose(),X.dispose(),At.dispose(),Ct.dispose(),it.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",xl),ft.removeEventListener("sessionend",vl),wi.stop()};function oe(P){P.preventDefault(),fa("WebGLRenderer: Context Lost."),C=!0}function Vt(){fa("WebGLRenderer: Context Restored."),C=!1;const P=De.autoReset,G=bt.enabled,J=bt.autoUpdate,q=bt.needsUpdate,Y=bt.type;Zt(),De.autoReset=P,bt.enabled=G,bt.autoUpdate=J,bt.needsUpdate=q,bt.type=Y}function Pt(P){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){const G=P.target;G.removeEventListener("dispose",ce),He(G)}function He(P){En(P),Yt.remove(P)}function En(P){const G=Yt.get(P).programs;G!==void 0&&(G.forEach(function(J){it.releaseProgram(J)}),(P.isShaderMaterial||P.isNodeMaterial)&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,J,q,Y,wt){G===null&&(G=ee);const Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=Su(P,G,J,q,Y);Mt.setMaterial(q,Bt);let It=J.index,Xt=1;if(q.wireframe===!0){if(It=X.getWireframeAttribute(J),It===void 0)return;Xt=2}const Kt=J.drawRange,me=J.attributes.position;let kt=Kt.start*Xt,pe=(Kt.start+Kt.count)*Xt;wt!==null&&(kt=Math.max(kt,wt.start*Xt),pe=Math.min(pe,(wt.start+wt.count)*Xt)),It!==null?(kt=Math.max(kt,0),pe=Math.min(pe,It.count)):me!=null&&(kt=Math.max(kt,0),pe=Math.min(pe,me.count));const Be=pe-kt;if(Be<0||Be===1/0)return;At.setup(Y,q,Tt,J,It);let Ce,Re=j;if(It!==null&&(Ce=R.get(It),Re=ut,Re.setIndex(Ce)),Y.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*xe()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(Y.isLine){let sn=q.linewidth;sn===void 0&&(sn=1),Mt.setLineWidth(sn*xe()),Y.isLineSegments?Re.setMode(B.LINES):Y.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else Y.isPoints?Re.setMode(B.POINTS):Y.isSprite&&Re.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const sn=Y._multiDrawStarts,Gt=Y._multiDrawCounts,un=Y._multiDrawCount,we=It?R.get(It).bytesPerElement:1,Ti=Yt.get(q).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)Ti.setValue(B,"_gl_DrawID",rn),Re.render(sn[rn]/we,Gt[rn])}else if(Y.isInstancedMesh)Re.renderInstances(kt,Be,Y.count);else if(J.isInstancedBufferGeometry){const sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,sn);Re.renderInstances(kt,Be,Gt)}else Re.render(kt,Be)};function _l(P,G,J,q){L!==null&&P.isNodeMaterial&&L.setObject(q,P),st===!0&&et.setState(P,J,!1),P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Ds(P,G,q),P.side=0,P.needsUpdate=!0,Ds(P,G,q),P.side=2):Ds(P,G,q)}this.compile=function(P,G,J=null){J===null&&(J=P),L!==null&&L.renderStart(P,G,J),b=tt.get(J),b.init(G),S.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),P!==J&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,st=et.init(this.clippingPlanes,Rt),st===!0&&et.setGlobalState(this.clippingPlanes,G),L!==null&&bt.render(b.state.shadowsArray,J,G);const q=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const wt=Y.material;if(wt)if(Array.isArray(wt))for(let Bt=0;Bt<wt.length;Bt++){const Tt=wt[Bt];_l(Tt,J,G,Y),q.add(Tt)}else _l(wt,J,G,Y),q.add(wt)}),b=S.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(P,G,J=null){const q=this.compile(P,G,J);return new Promise(Y=>{function wt(){if(q.forEach(function(Bt){const It=Yt.get(Bt).currentProgram;(It===void 0||It.isReady())&&q.delete(Bt)}),q.size===0){Y(P);return}setTimeout(wt,10)}se.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ba=null;function vu(P){Ba&&Ba(P)}function xl(){wi.stop()}function vl(){wi.start()}const wi=new Rh;wi.setAnimationLoop(vu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(P){Ba=P,ft.setAnimationLoop(P),P===null?wi.stop():wi.start()},ft.addEventListener("sessionstart",xl),ft.addEventListener("sessionend",vl),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(P,G);const J=ft.enabled===!0&&ft.isPresenting===!0,q=w!==null&&($===null||J)&&w.begin(E,$);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(G),G=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,G,$),b=tt.get(P,S.length),b.init(G),b.state.textureUnits=Jt.getTextureUnits(),S.push(b),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ct.setFromArrayCamera(G):Q.setFromProjectionMatrix(rt,2e3,G.reversedDepth),Rt=this.localClippingEnabled,st=et.init(this.clippingPlanes,Rt),y=Et.get(P,u.length),y.init(),u.push(y),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){const Bt=E.xr.getDepthSensingMesh();Bt!==null&&Ga(Bt,G,-1/0,E.sortObjects)}Ga(P,G,0,E.sortObjects),y.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&y.sort(Ft,le),de=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,de&&Ot.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),st===!0&&et.beginShadows();const Y=b.state.shadowsArray;if(bt.render(Y,P,G),st===!0&&et.endShadows(),(q&&w.hasRenderPass())===!1){const Bt=y.opaque,Tt=y.transmissive;if(b.setupLights(),G.isArrayCamera){const It=G.cameras;if(Tt.length>0)for(let Xt=0,Kt=It.length;Xt<Kt;Xt++){const me=It[Xt];Sl(Bt,Tt,P,me)}de&&Ot.render(P);for(let Xt=0,Kt=It.length;Xt<Kt;Xt++){const me=It[Xt];Ml(y,P,me,me.viewport)}}else Tt.length>0&&Sl(Bt,Tt,P,G),de&&Ot.render(P),Ml(y,P,G)}$!==null&&V===0&&(Jt.updateMultisampleRenderTarget($),Jt.updateRenderTargetMipmap($)),q&&w.end(E),P.isScene===!0&&P.onAfterRender(E,P,G),At.resetDefaultState(),D=-1,H=null,S.pop(),S.length>0?(b=S[S.length-1],Jt.setTextureUnits(b.state.textureUnits),st===!0&&et.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,u.pop(),u.length>0?y=u[u.length-1]:y=null,L!==null&&L.renderEnd()};function Ga(P,G,J,q){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){const Bt=G.isArrayCamera?ct:Q;if(!P.frustumCulled||P.intersectsFrustum(Bt)){q&&zt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(rt);const Tt=ht.update(P),It=P.material;It.visible&&y.push(P,Tt,It,J,zt.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){const Bt=G.isArrayCamera?ct:Q;if(!P.frustumCulled||P.intersectsFrustum(Bt)){const Tt=ht.update(P),It=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),zt.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),zt.copy(Tt.boundingSphere.center)),zt.applyMatrix4(P.matrixWorld).applyMatrix4(rt)),Array.isArray(It)){const Xt=Tt.groups;for(let Kt=0,me=Xt.length;Kt<me;Kt++){const kt=Xt[Kt],pe=It[kt.materialIndex];pe&&pe.visible&&y.push(P,Tt,pe,J,zt.z,kt,G)}}else It.visible&&y.push(P,Tt,It,J,zt.z,null,G)}}}const wt=P.children;for(let Bt=0,Tt=wt.length;Bt<Tt;Bt++)Ga(wt[Bt],G,J,q)}function Ml(P,G,J,q){const{opaque:Y,transmissive:wt,transparent:Bt}=P;b.setupLightsView(J),st===!0&&et.setGlobalState(E.clippingPlanes,J),q&&Mt.viewport(nt.copy(q)),Y.length>0&&vr(Y,G,J),wt.length>0&&vr(wt,G,J),Bt.length>0&&vr(Bt,G,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Sl(P,G,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){const kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new bn(1,1,{generateMipmaps:!0,type:kt?1016:1009,minFilter:1008,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}const wt=b.state.transmissionRenderTarget[q.id],Bt=q.viewport||nt;wt.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);const Tt=E.getRenderTarget(),It=E.getActiveCubeFace(),Xt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(K),_t=E.getClearAlpha(),_t<1&&E.setClearColor(16777215,.5),E.clear(),de&&Ot.render(J);const Kt=E.toneMapping;E.toneMapping=0;const me=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),st===!0&&et.setGlobalState(E.clippingPlanes,q),vr(P,J,q),Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt),se.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let pe=0,Be=G.length;pe<Be;pe++){const Ce=G[pe],{object:Re,geometry:sn,material:Gt,group:un}=Ce;if(Gt.side===2&&Re.layers.test(q.layers)){const we=Gt.side;Gt.side=1,Gt.needsUpdate=!0,yl(Re,J,q,sn,Gt,un),Gt.side=we,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt))}E.setRenderTarget(Tt,It,Xt),E.setClearColor(K,_t),me!==void 0&&(q.viewport=me),E.toneMapping=Kt}function vr(P,G,J){const q=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,wt=P.length;Y<wt;Y++){const Bt=P[Y],{object:Tt,geometry:It,group:Xt}=Bt;let Kt=Bt.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),Tt.layers.test(J.layers)&&yl(Tt,G,J,It,Kt,Xt)}}function yl(P,G,J,q,Y,wt){L!==null&&Y.isNodeMaterial&&L.setObject(P,Y),P.onBeforeRender(E,G,J,q,Y,wt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(E,G,J,q,P,wt),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,E.renderBufferDirect(J,G,q,Y,P,wt),Y.side=0,Y.needsUpdate=!0,E.renderBufferDirect(J,G,q,Y,P,wt),Y.side=2):E.renderBufferDirect(J,G,q,Y,P,wt),P.onAfterRender(E,G,J,q,Y,wt)}function bl(P){let G=0;for(const J of P)J.texture!==null&&G++;return G}function Ds(P,G,J){G.isScene!==!0&&(G=ee);const q=Yt.get(P),Y=b.state.lights,wt=b.state.shadowsArray,Bt=Y.state.version,Tt=it.getParameters(P,Y.state,wt,G,J,b.state.lightProbeGridArray),It=it.getProgramCacheKey(Tt);let Xt=q.programs;q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;const Kt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;q.envMap=I.get(P.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",ce),Xt=new Map,q.programs=Xt,q.programVariants=new Map);let me=Xt.get(It);if(me!==void 0){if(q.currentProgram===me&&q.lightsStateVersion===Bt)return wl(P,Tt),me}else Tt.uniforms=it.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,J,Tt),P.onBeforeCompile(Tt,E),me=it.acquireProgram(Tt,It),Xt.set(It,me),q.uniforms=Tt.uniforms;const kt=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=et.uniform),wl(P,Tt),q.needsLights=bu(P),q.lightsStateVersion=Bt,q.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.sunLights.value=Y.state.sun,kt.sunLightShadows.value=Y.state.sunShadow,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,kt.sunShadowCascade.value=Y.state.sunShadowCascade,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=bl(b.state.lightProbeGridArray),q.currentProgram=me,q.uniformsList=null,me}function Mu(P,G,J,q,Y){const wt=Yt.get(P),Bt=wt.currentProgram.id+","+q+","+Y;let Tt=wt.programVariants.get(Bt);return Tt===void 0?(Tt=Ds(P,G,J),wt.programVariants.set(Bt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=q,wt.toneMapping=Y),Tt}function El(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=aa.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function wl(P,G){const J=Yt.get(P);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Su(P,G,J,q,Y){G.isScene!==!0&&(G=ee),Jt.resetTextureUnits();const wt=G.fog,Bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Tt=$===null?E.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_e.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xt=I.get(q.envMap||Bt,It),Kt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,me=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,Be=!!J.morphAttributes.color;let Ce=0;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ce=E.toneMapping);const Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,sn=Re!==void 0?Re.length:0,Gt=Yt.get(q),un=b.state.lights;if(st===!0&&(Rt===!0||P!==H)){const Ie=P===H&&q.id===D;et.setState(q,P,Ie)}let we=!1,Ti=!1;q.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==un.state.version||Y.isBatchedMesh&&Gt.batching===!1||!Y.isBatchedMesh&&Gt.batching===!0||Y.isBatchedMesh&&Gt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Gt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Gt.instancing===!1||!Y.isInstancedMesh&&Gt.instancing===!0||Y.isSkinnedMesh&&Gt.skinning===!1||!Y.isSkinnedMesh&&Gt.skinning===!0||Y.isInstancedMesh&&Gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Gt.instancingMorph===!1&&Y.morphTexture!==null||Gt.envMap!==Xt||q.fog===!0&&Gt.fog!==wt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==et.numPlanes||Gt.numIntersection!==et.numIntersection)||Gt.vertexAlphas!==Kt||Gt.vertexTangents!==me||Gt.morphTargets!==kt||Gt.morphNormals!==pe||Gt.morphColors!==Be||Gt.morphTargetsCount!==sn||Gt.numLightProbeGrids!==bl(b.state.lightProbeGridArray)?we=!0:(Gt.outputColorSpace!==Tt||Gt.toneMapping!==Ce)&&(Ti=!0):(we=!0,Gt.__version=q.version);let rn=Gt.currentProgram;(we===!0||Ti===!0)&&(rn=Ti===!0?Mu(q,G,Y,Tt,Ce):Ds(q,G,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,rn,Gt));let Mr=!1,ui=!1,Ai=!1;const Me=rn.getUniforms(),Ke=Gt.uniforms;if(Mt.useProgram(rn.program)&&(Mr=!0,ui=!0,Ai=!0),q.id!==D&&(D=q.id,ui=!0),Mr||H!==P){Mt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",P.projectionMatrix),Me.setValue(B,"viewMatrix",P.matrixWorldInverse);const Xe=Me.map.cameraPosition;Xe!==void 0&&Xe.setValue(B,qt.setFromMatrixPosition(P.matrixWorld)),ye.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Me.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),H!==P&&(H=P,ui=!0,Ai=!0)}if(Gt.needsLights&&(un.state.sunShadowMap.length>0&&Me.setValue(B,"sunShadowMap",un.state.sunShadowMap,Jt),un.state.directionalShadowMap.length>0&&Me.setValue(B,"directionalShadowMap",un.state.directionalShadowMap,Jt),un.state.spotShadowMap.length>0&&Me.setValue(B,"spotShadowMap",un.state.spotShadowMap,Jt),un.state.pointShadowMap.length>0&&Me.setValue(B,"pointShadowMap",un.state.pointShadowMap,Jt)),Y.isSkinnedMesh){Me.setOptional(B,Y,"bindMatrix"),Me.setOptional(B,Y,"bindMatrixInverse");const Ie=Y.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Me.setValue(B,"boneTexture",Ie.boneTexture,Jt))}Y.isBatchedMesh&&(Me.setOptional(B,Y,"batchingTexture"),Me.setValue(B,"batchingTexture",Y._matricesTexture,Jt),Me.setOptional(B,Y,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",Y._indirectTexture,Jt),Me.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",Y._colorsTexture,Jt));const wn=J.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&z.update(Y,J,rn),(ui||Gt.receiveShadow!==Y.receiveShadow)&&(Gt.receiveShadow=Y.receiveShadow,Me.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Ke.envMapIntensity.value=G.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=ig()),ui){if(Me.setValue(B,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&yu(Ke,Ai),wt&&q.fog===!0&&St.refreshFogUniforms(Ke,wt),St.refreshMaterialUniforms(Ke,q,gt,vt,b.state.transmissionRenderTarget[P.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const Ie=x;let Xe=0;for(const Ln of b.state.lightProbeGridArray)Ln.texture!==null&&(Ie.textures[Xe]=Ln.texture,Ie.min[Xe]=Ln.boundingBox.min,Ie.max[Xe]=Ln.boundingBox.max,Ie.resolution[Xe]=Ln.resolution,Ie.intensity[Xe]=Ln.intensity,Xe++);for(const Ln in Ie)Ie[Ln].length=Xe;Ke.probesSH.value=Ie.textures,Ke.probesMin.value=Ie.min,Ke.probesMax.value=Ie.max,Ke.probesResolution.value=Ie.resolution,Ke.probesIntensity.value=Ie.intensity}aa.upload(B,El(Gt),Ke,Jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(aa.upload(B,El(Gt),Ke,Jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Me.setValue(B,"center",Y.center),Me.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Me.setValue(B,"normalMatrix",Y.normalMatrix),Me.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Ie=q.uniformsGroups;for(let Xe=0,Ln=Ie.length;Xe<Ln;Xe++){const Al=Ie[Xe];Ct.update(Al,rn),Ct.bind(Al,rn)}}return rn}function yu(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function bu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(P,G,J){const q=Yt.get(P);q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(P.texture).__webglTexture=G,Yt.get(P.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const J=Yt.get(P);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,J=0){$=P,W=G,V=J;let q=null,Y=!1,wt=!1;if(P){const Tt=Yt.get(P);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),nt.copy(P.viewport),lt.copy(P.scissor),yt=P.scissorTest,Mt.viewport(nt),Mt.scissor(lt),Mt.setScissorTest(yt),D=-1;return}else if(Tt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(Tt.__hasExternalTextures)Jt.rebindTextures(P,Yt.get(P.texture).__webglTexture,Yt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Kt=P.depthTexture;if(Tt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}const It=P.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);const Xt=Yt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[G])?q=Xt[G][J]:q=Xt[G],Y=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?q=Yt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[J]:q=Xt,nt.copy(P.viewport),lt.copy(P.scissor),yt=P.scissorTest}else nt.copy(Lt).multiplyScalar(gt).round(),lt.copy(Wt).multiplyScalar(gt).round(),yt=jt;if(J!==0&&(q=N),Mt.bindFramebuffer(B.FRAMEBUFFER,q)&&Mt.drawBuffers(P,q),Mt.viewport(nt),Mt.scissor(lt),Mt.setScissorTest(yt),Y){const Tt=Yt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,J)}else if(wt){const Tt=G;for(let It=0;It<P.textures.length;It++){const Xt=Yt.get(P.textures[It]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+It,Xt.__webglTexture,J,Tt)}}else if(P!==null&&J!==0){const Tt=Yt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,J)}D=-1};function Tl(P){const G=Yt.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=ye.textureFormatReadable(P.format),G.__typeReadable=ye.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,J,q,Y,wt,Bt,Tt=0){if(!(P&&P.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It){const Xt=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,It);try{const Kt=P.textures[Tt],me=Kt.format,kt=Kt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);const pe=Tl(Kt);if(pe.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-q&&J>=0&&J<=P.height-Y&&B.readPixels(G,J,q,Y,xt.convert(me),xt.convert(kt),wt)}finally{Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,G,J,q,Y,wt,Bt,Tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It)if(G>=0&&G<=P.width-q&&J>=0&&J<=P.height-Y){const Xt=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,It);const Kt=P.textures[Tt],me=Kt.format,kt=Kt.type;P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);const pe=Tl(Kt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.bufferData(B.PIXEL_PACK_BUFFER,wt.byteLength,B.STREAM_READ),B.readPixels(G,J,q,Y,xt.convert(me),xt.convert(kt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Xt);const Ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ru(B,Ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,wt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Be),B.deleteSync(Ce),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(P.image.width*q),wt=Math.floor(P.image.height*q),Bt=G!==null?G.x:0,Tt=G!==null?G.y:0;Jt.setTexture2D(P,0),Mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Bt,Tt,Y,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(P,G,J=null,q=null,Y=0,wt=0){let Bt,Tt,It,Xt,Kt,me,kt,pe,Be;const Ce=P.isCompressedTexture?P.mipmaps[wt]:P.image;if(J!==null)Bt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,Kt=J.min.y,me=J.isBox3?J.min.z:0;else{const Me=Math.pow(2,-Y);Bt=Math.floor(P.width*Me),Tt=Math.floor(P.height*Me),P.isDataArrayTexture?It=Ce.depth:P.isData3DTexture?It=Math.floor(Ce.depth*Me):It=1,Xt=0,Kt=0,me=0}q!==null?(kt=q.x,pe=q.y,Be=q.z):(kt=0,pe=0,Be=0);const Re=xt.convert(G.format),sn=xt.convert(G.type);let Gt;G.isData3DTexture?(Jt.setTexture3D(G,0),Gt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Jt.setTexture2DArray(G,0),Gt=B.TEXTURE_2D_ARRAY):(Jt.setTexture2D(G,0),Gt=B.TEXTURE_2D),Mt.activeTexture(B.TEXTURE0),Mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),Mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Mt.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const un=Mt.getParameter(B.UNPACK_ROW_LENGTH),we=Mt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ti=Mt.getParameter(B.UNPACK_SKIP_PIXELS),rn=Mt.getParameter(B.UNPACK_SKIP_ROWS),Mr=Mt.getParameter(B.UNPACK_SKIP_IMAGES);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,me);const ui=P.isDataArrayTexture||P.isData3DTexture,Ai=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Me=Yt.get(P),Ke=Yt.get(G),wn=Yt.get(Me.__renderTarget),Ie=Yt.get(Ke.__renderTarget);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,wn.__webglFramebuffer),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<It;Xe++)ui&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(P).__webglTexture,Y,me+Xe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(G).__webglTexture,wt,Be+Xe)),B.blitFramebuffer(Xt,Kt,Xt+Bt,Kt+Tt,kt,pe,kt+Bt,pe+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Yt.has(P)){const Me=Yt.get(P),Ke=Yt.get(G);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,k),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let wn=0;wn<It;wn++)ui?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,Y,me+wn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,Y),Ai?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,wt,Be+wn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ke.__webglTexture,wt),Y!==0?B.blitFramebuffer(Xt,Kt,Xt+Bt,Kt+Tt,kt,pe,kt+Bt,pe+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):Ai?B.copyTexSubImage3D(Gt,wt,kt,pe,Be+wn,Xt,Kt,Bt,Tt):B.copyTexSubImage2D(Gt,wt,kt,pe,Xt,Kt,Bt,Tt);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ai?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Gt,wt,kt,pe,Be,Bt,Tt,It,Re,sn,Ce.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,wt,kt,pe,Be,Ce.width,Ce.height,It,Re,Ce.data):B.texSubImage3D(Gt,wt,kt,pe,Be,Bt,Tt,It,Re,sn,Ce):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,wt,kt,pe,Bt,Tt,Re,sn,Ce.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,wt,kt,pe,Ce.width,Ce.height,Re,Ce.data):B.texSubImage2D(B.TEXTURE_2D,wt,kt,pe,Bt,Tt,Re,sn,Ce);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,un),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ti),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,rn),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Mr),wt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Gt),Mt.unbindTexture()},this.initRenderTarget=function(P){Yt.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),Mt.unbindTexture()},this.resetState=function(){W=0,V=0,$=null,Mt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const ke=11,Mi=ke/2,Ut={Empty:0,Ground:1,Stone:2,Brick:3,Quest:4,Used:5,OneWay:6,Spike:7,Log:8,Gate:9,Ice:10,Fake:11},Ss=i=>i!==Ut.Empty&&i!==Ut.OneWay&&i!==Ut.Spike&&i!==Ut.Fake;class Ei{constructor(t,e){at(this,"grid");at(this,"items",new Map);at(this,"ents",[]);at(this,"z0",-5);at(this,"z1",5);this.w=t,this.h=e,this.grid=new Uint8Array(t*e*ke)}z(t=-5,e=t===-5?5:t){return this.z0=t,this.z1=e,this}set(t,e,n,s){const r=n+5;t>=0&&t<this.w&&e>=0&&e<this.h&&r>=0&&r<ke&&(this.grid[(e*this.w+t)*ke+r]=s)}fill(t,e,n,s,r){for(let a=n;a<s;a++)for(let l=t;l<e;l++)for(let o=this.z0;o<=this.z1;o++)this.set(l,a,o,r);return this}g(t,e,n,s=0){return this.fill(t,e,s,n,Ut.Ground)}ice(t,e,n,s=0){return this.g(t,e,n,s),this.fill(t,e,n-1,n,Ut.Ice)}no(t,e,n=0,s=this.h){return this.fill(t,e,n,s,Ut.Empty)}fake(t,e,n,s){return this.fill(t,e,n,s,Ut.Fake)}wind(t,e,n,s,r,a=0,l=0,o=a?n:ke){return this.e("wind",t,e,{w:n,n:s,ax:r,ay:a,z:l,d:o})}st(t,e,n,s){return this.fill(t,e,n,s,Ut.Stone)}pl(t,e,n){return this.fill(t,e,n-1,n,Ut.Ground)}ow(t,e,n){return this.fill(t,e,n-1,n,Ut.OneWay)}br(t,e,n,s=n+1){return this.fill(t,e,n,s,Ut.Brick)}sp(t,e,n){return this.fill(t,e,n,n+1,Ut.Spike)}log(t,e,n,s){for(let r=n;r<s;r++)for(const a of[0,1])for(const l of[0,1])this.set(t+a,r,e+l,Ut.Log);return this}q(t,e,n="c",s=0){return this.set(t,e,s,Ut.Quest),this.items.set((e*this.w+t)*ke+s+5,n),this}e(t,e,n,s={}){return this.ents.push({k:t,x:e,y:n,...s}),this}coins(t,e,n,s=0,r=s){for(let a=t;a<=e;a++)this.e("coin",a+.5,n+.5,{z:e>t?s+(r-s)*(a-t)/(e-t):s});return this}coinz(t,e,n,s){for(let r=n;r<=s;r++)this.e("coin",t+.5,e+.5,{z:r});return this}ring(t,e,n,s=1.4,r=6){for(let a=0;a<r;a++)this.e("coin",t+Math.cos(a/r*Math.PI*2)*s,e+.5,{z:n+Math.sin(a/r*Math.PI*2)*s});return this}arc(t,e,n,s,r=0,a=r){for(let l=t;l<=e;l++){const o=(l-t)/(e-t),c=o*2-1;this.e("coin",l+.5,n+.5+s*(1-c*c),{z:r+(a-r)*o})}return this}done(t){const e=Array.from({length:this.w},(o,c)=>{for(let h=0;h<this.h;h++)for(let p=0;p<ke;p++)if(this.grid[(h*this.w+c)*ke+p])return h;return 1e9}),n=e.map((o,c)=>{if(!t.auto)return t.killY;let h=1e9;for(let p=Math.max(0,c-7);p<Math.min(this.w,c+8);p++)h=Math.min(h,e[p]);for(const p of this.ents)(p.k==="mplat"||p.k==="fplat")&&Math.abs(p.x-c)<8&&(h=Math.min(h,p.y));return h<1e9?Math.max(t.killY,h-7):t.killY}),{killY:s,auto:r,zr:a=[-5,5],...l}=t;return{...l,zr:a,w:this.w,h:this.h,grid:this.grid,items:this.items,ents:this.ents,kill:n}}}function rg(){const i=new Ei(208,24);return i.z().g(0,22,3).z(-5,-3).g(7,16,5).z(-5,-4).g(10,14,7).coins(5,9,3,3,0).coins(8,14,5,-3).coins(10,13,7,-4.5),i.q(17,6,"c",-1).q(17,6,"b",0).q(17,6,"c",1).e("walker",12,3,{z:2}).e("walker",19.5,3,{z:-1,az:1}),i.z(-1,1).ow(22,25,3).arc(21,25,4,1.2).z(3,4).ow(22,25,4),i.z().g(25,33,3).log(28,-3,3,6).log(29,2,3,5).ring(30,3,-.4).z().g(33,41,5).e("walker",37,5,{z:1}).coinz(38,5,-4,3),i.z(-4,-2).g(43,46,5).coins(43,45,6,-3).z(1,3).g(47,50,5).coins(47,49,6,2),i.z().g(52,67,4).z(1,3).no(57,61).z(0).br(54,60,8).q(56,8).q(58,8).coins(54,59,9).e("cryst",57,12.6).e("walker",55,4,{z:4}).e("walker",64,4,{z:-2,az:1}),i.z(-5,-4).g(60,66,6).coins(61,65,6,-4.5),i.e("mplat",69,4,{ax:6,per:260,z:-1.5}).e("mplat",69.5,5,{ax:4,az:3,ph:.5,per:300,z:1.5}).coins(70,74,6,-1.5),i.z().g(78,110,4).st(86,88,4,13).z(-2,2).st(82,84,7,14).coins(84,85,6).coins(84,85,8).coins(84,85,10).e("cryst",83,15.6),i.e("check",92,4).e("walker",97,4,{z:2}).e("walker",99,4,{z:-3}).e("spring",101.5,4,{z:-3}).z(-4,-2).ow(103,108,12).coins(103,107,12,-3).q(105,15,"f",-3).ring(105,4,2),i.z(-5,-2).g(113,117,5).coins(113,116,6,-3).z(0,3).g(120,124,6).coins(120,123,7,1.5).e("flyer",118.5,7.5,{ay:1.2,z:-1}).e("flyer",126,8.5,{ay:1.2,z:1}),i.z().g(127,148,4).log(132,-4,4,6).log(134,-1,4,7).log(136,2,4,8).coins(136,137,8,3).e("walker",130,4,{z:3,az:1}).e("hopper",141,4,{z:0}).e("check",145,4),i.e("fplat",150.5,5,{z:0}).e("fplat",154.5,6,{z:-2.5}).e("fplat",158.5,5.5,{z:1}).coins(150,158,7,0,0),i.z().g(161,208,4).z(-5,-1).st(167,178,7,8).z(-1).st(167,178,4,7).z(-5,-2).br(167,168,4,7).st(177,178,4,7).coins(169,175,4,-3).e("cryst",175.5,5,{z:-3}).coins(168,176,8,-3),i.e("spiky",172,4,{z:2}).e("walker",181,4,{z:-2}).e("spiky",183,4,{z:1,az:1}),i.z(-3,3).st(188,196,4,5).st(190,196,5,6).st(192,196,6,7).st(194,196,7,8).z(-1,1).fake(193,196,4,6).e("egg",193.6,4).arc(195,199,9,1),i.e("goal",201.5,4),i.done({id:1,world:0,name:"Blumenküste",theme:"meadow",tips:[[0,"Lauf in alle Richtungen! In der Luft nochmal Sprung = Doppelsprung."],[14,"Stoß Sternblöcke von unten an."],[25,"Dash: Knopf drücken oder den Stick zweimal kurz antippen."],[78,"Wandsprung: an die Wand drücken und springen, immer hin und her."],[161,"Mit Dash brichst du durch Ziegel."],[178,"Stachlige Gegner nicht anspringen – weg-dashen!"]],start:[3,3],killY:-1.2,par:80,path:[[24,0],[44,-45],[34,12],[40,30],[44,-50],[22,0]]})}function ag(){const i=new Ei(208,20);return i.z(-5,0).st(0,208,15,20),i.z().g(0,18,3).z(-5,1).st(0,2,3,12).z(-1,1).fake(0,2,3,5).e("egg",.6,3),i.q(8,6,"c",-2).q(8,6,"b",-1).q(8,6,"c",0).e("hopper",14,3,{z:1}).coins(4,10,3,3),i.z().g(18,26,2).sp(20,24,2).z(2,3).st(20,24,2,3).coins(20,23,3,2.5).arc(19,24,4,1.6,-2),i.z().g(26,41,4).e("crusher",30,10.5,{z:-2}).e("crusher",33.5,10.5,{z:1.5}).e("crusher",37,10.5,{z:-2}).coins(29,38,4,3,-3),i.z(-4,-2).ow(43,46,5).coins(43,45,5,-3).z(1,3).ow(46,49,6).coins(46,48,6,2),i.z().g(50,84,3).st(59,61,3,11).z(-3,2).st(55,57,6,13).coins(57,58,5).coins(57,58,7).coins(57,58,9).e("cryst",60,12.6),i.e("check",64,3).z().st(67,68,3,4).e("spiky",70,3,{z:2}).e("walker",76,3,{z:-2}).e("spiky",80,3,{z:0,az:1}).z(-3).br(68,75,7).q(71,7,"f",-3).coins(68,74,8,-3).ring(78,3,3,1.2,5),i.e("mplat",87,3,{ay:4,per:240,z:-2}).e("mplat",91.5,3,{ay:4,per:240,ph:.5,z:1.5}).e("mplat",96,3.5,{ay:3,per:200,z:-2}).e("cryst",91.5,10.8,{z:1.5}),i.z().g(99,116,5).z(-5,-2).st(103,113,9,15).e("hopper",106,5,{z:0}).e("spiky",112,5,{z:-2,az:1}).coins(103,111,5,-3.5).e("icicle",109,7.4,{z:-3.5}),i.e("fplat",118.5,5,{z:0}).e("fplat",122,5.5,{z:2.5}).e("fplat",125.5,5,{z:-.5}).e("flyer",122,8.5,{ay:1.2}).coins(118,126,7),i.z().g(128,156,4).e("check",130,4).e("crusher",135,10.5,{z:-1.5}).e("crusher",138.5,10.5,{z:1.5}).z(-5,0).st(143,153,7,9).z(0).st(143,153,4,7).z(-5,-1).br(143,144,4,7).st(152,153,4,7).e("cryst",150,5,{z:-2.5}).coins(145,149,4,-2.5).coins(144,151,9,-2).e("walker",148,4,{z:3}),i.z().g(156,176,3).e("firebar",164,3,{n:4,per:240}).ring(164,3,0,2.6,8).e("walker",171,3,{z:-2}).e("walker",172,3,{z:2,az:1}),i.e("mplat",178,4,{ax:4,az:-3,per:240,z:1.5}).coins(178,182,6,1,-1).z().g(185,208,4).e("hopper",190,4,{z:2}).coins(186,192,4,-3).e("goal",201.5,4),i.done({id:2,world:0,name:"Kristallhöhle",theme:"cave",tips:[[18,"Über Stacheln: springen oder den Weg vorne nehmen."],[26,"Achtung, Fallsteine! Lauf im Zickzack um sie herum."],[156,"Das Feuerrad dreht sich am Boden – drüberspringen!"]],start:[4,3],killY:0,par:90,path:[[28,0],[34,-38],[32,20],[40,-50],[32,14],[42,-36]]})}function og(){const i=new Ei(228,58),t=()=>i.z(-1,3);return t().g(0,14,3).coins(8,12,3,2,0).z(-1,1).pl(16,20,4).z(1,3).pl(22,26,6).coins(23,25,6,2).e("mplat",29.5,7,{ax:4,per:220,z:1}),t().pl(37,46,8).q(40,11,"f",0).e("walker",43,8,{z:2}).z(-1,3).st(48,50,6,15).e("cryst",49,17.4,{z:1}).coins(47,47,11,1).coins(47,47,13,1),t().pl(52,58,12).e("flyer",59,14.5,{ay:1,z:1}).z(-1,0).pl(60,63,13).z(1,3).pl(64,67,14),t().pl(69,78,15).e("check",71,15,{z:0}).st(73,74,15,16).e("walker",76,15,{z:0,az:1}),i.z(1,3).ow(80,83,17).coins(80,82,17,2).z(-1,1).ow(85,88,19).coins(85,87,19).e("fplat",90.5,20,{z:1}).e("fplat",94.5,20.5,{z:2}),t().pl(97,107,20).e("spiky",101,20,{z:1}).e("spring",105.5,20,{z:1}).e("cryst",105.5,30.8,{z:1}).z(0,2).pl(98,101,28).e("egg",99.2,28,{z:1}),t().pl(108,116,26).e("hopper",112,26,{z:1}).e("mplat",118.5,26,{ay:3.5,per:220,z:1}).z(-1,3).pl(121,129,29).e("firebar",125,29,{n:2,per:210,z:1}).ring(125,29,1,1.5,6),i.z(1,3).ow(131,134,30).z(-1,1).ow(136,139,31).e("flyer",135,34,{ay:1.4,z:1}),t().pl(141,149,31).e("check",143,31,{z:0}).q(146,34,"b",1).coinz(147,31,0,2),i.e("mplat",151.5,32,{ax:4,per:220,z:1}).e("mplat",160,32,{ay:5,az:1.5,per:240,z:.5}),t().pl(163,170,37).e("spiky",166.5,37,{z:2,az:1}),i.z(-1,3).st(172,174,34,46).coins(171,171,40,1).coins(171,171,42,1),t().pl(174,188,41).z(-1,3).st(177,185,44,45).z(3).st(177,185,41,44).z(-1,2).br(177,178,41,44).br(184,185,41,44).e("cryst",181,42.2,{z:1}).coins(179,183,41,0),i.e("fplat",190,42,{z:1}).e("fplat",194,43,{z:2}).z(-1,1).ow(196,199,44).z(1,3).ow(201,204,46).e("flyer",200,48.5,{ay:1,z:1}).coins(201,203,46,2),t().pl(206,228,47).e("walker",211,47,{z:1}).coins(209,215,47,2,0).e("goal",219.5,47,{z:1}),i.done({id:3,world:0,name:"Windturm",theme:"tower",tips:[[0,"Immer im Kreis nach oben – außen geht es tief hinunter!"]],start:[3,3],killY:-4,auto:!0,par:95,zr:[-1.1,4.6],path:[[228,-933]]})}function lg(){const i=new Ei(186,24);return i.z().g(0,17,3).coins(5,8,3,3,0).e("firebar",12,3,{n:4,per:230}).ring(12,3,0,2.6,8),i.z(-4,-1).g(19,24,4).z(1,4).g(22,27,5).e("walker",22,4,{z:-2.5}).coins(23,26,5,2.5),i.z().g(29,46,3).e("crusher",33,9.5,{z:-2.5}).e("crusher",36,9.5,{z:.5}).e("crusher",39,9.5,{z:-2.5}).e("crusher",42,9.5,{z:.5}).coins(32,43,3,3.5,-4),i.e("fplat",48,4,{z:0}).e("fplat",51.5,4.5,{z:-2.5}).e("fplat",55,4,{z:0}).coins(48,55,6,0,-1),i.z().g(58,67,4).st(64,67,4,13).z(-3,2).st(60,62,7,15).coins(62,63,6).coins(62,63,8).coins(62,63,10).e("cryst",61,16.4).z(-1,1).fake(65,67,4,6).e("egg",65.5,4),i.z().g(67,88,3).st(79,80,3,4).e("check",70,3).z(-2).br(72,79,7).q(75,7,"b",-2).e("hopper",76,3,{z:1}).e("spiky",83,3,{z:2}).e("spiky",85,3,{z:-2,az:1}).coins(72,78,8,-2),i.e("mplat",90,4,{ax:4,per:230,z:-2}).e("cryst",92,9.4,{z:-2}).z(-2,2).g(97,102,4).e("firebar",99.5,4,{n:2,per:190}).e("mplat",104.5,4,{ay:2,az:3,per:220,z:-1}),i.z().g(107,125,4).z(-5,-3).st(110,122,4,7).z(3,5).st(110,122,4,5).e("crusher",112,10,{z:0}).e("crusher",115.5,10,{z:0}).e("crusher",119,10,{z:0}).coins(111,121,7,-4).coins(110,120,4,1).e("cryst",120.5,8,{z:-4}),i.z().g(125,186,3).e("check",127,3).q(130,6,"b",-1).q(130,6,"c",0),i.z().fill(159,161,3,16,Ut.Gate).e("boss",150,3).coins(163,167,3,0,0).e("goal",173.5,3),i.done({id:4,world:0,name:"Festung Brocken",theme:"castle",tips:[[131,"Spring über die Druckwelle und Brocken auf den Kopf, wenn er Sterne sieht!"]],start:[3,3],killY:.3,par:110,arena:[134,158],path:[[24,0],[30,-42],[26,0],[34,-42],[18,0],[54,26]]})}function cg(){const i=new Ei(214,26);return i.z().g(0,18,3).z(-5,-3).g(6,13,5).coins(6,12,5,-4).coins(5,10,3,3,0).q(14,6,"c",-1).q(14,6,"b",0).q(14,6,"c",1).e("walker",11,3,{z:2}),i.z().ice(18,30,3).z(-1,1).no(22,25).coins(19,28,3,-3,3).coins(20,27,3,3,-3),i.z().g(33,41,4).e("slider",38,4,{z:1}).z().ice(41,51,4).coinz(46,4,-4,4).z().g(51,54,3).sp(51,54,3).z(-4,-3).st(51,54,3,4),i.z().g(54,59,4).z(-5,1).g(59,63,6).z(-5,-1).g(63,68,8).z(2,5).g(59,68,4).e("cryst",65.5,13,{z:-3}).e("walker",65,8,{z:-3,az:1}).coins(60,66,4,3.5),i.e("mplat",70,8,{ax:4,per:230,z:-2}).coins(69,75,10,-2).e("mplat",70,5,{ax:4,per:230,ph:.5,z:3}),i.z().g(77,95,6).ice(80,90,6).e("slider",87,6,{z:-2}).z(0).br(82,88,10).q(85,10,"f").coins(82,87,11).ring(85,6,2.5,1.3,6).z().st(91,92,6,7).e("check",93.5,6),i.z(-3,1).g(95,100,8).e("fplat",102.3,8.5,{z:0}).z(-1,4).ice(105,114,9).e("flyer",109,11.5,{ay:1.2,z:1}).coins(106,112,9,3,0),i.z(-2,2).pl(115,120,4).e("cryst",115.8,4.8).e("spring",118.5,4).z(-1,1).ow(117,120,10).coins(118,118,11),i.z().g(123,142,10).z().ice(130,142,10).e("check",125,10).z().st(127,128,10,11).e("slider",135,10,{z:2}).e("spiky",139,10,{z:-2,az:1}).coins(130,138,10,-3,3),i.z(-1,1).fake(138,142,7,9).e("egg",138.6,7),i.z().ice(142,150,7).ice(150,159,5).ice(159,169,4).coins(143,148,7,-3,0).coins(151,156,5,0,3).e("walker",156,5,{z:-1}).e("walker",164,4,{z:2,az:1}),i.e("fplat",171.5,5,{z:0}).e("fplat",175.5,6.5,{z:-2.5}).e("fplat",179.5,5,{z:.5}).e("cryst",175.5,12.4,{z:-2.5}).coins(171,179,8,0,-1),i.z().g(182,214,4).e("hopper",187,4,{z:2}).e("slider",195,4,{z:-1}).coins(188,193,4,-3,2).e("goal",205.5,4),i.done({id:5,world:1,name:"Schneehang",theme:"snow",tips:[[14,"Vorsicht, Eis! Du rutschst weiter – früh bremsen."],[33,"Rutscher holen erst Schwung und schlittern dann auf dich zu. Ausweichen!"],[104,"Manchmal lohnt sich ein Blick nach unten …"]],start:[3,3],killY:-1.2,par:85,path:[[30,0],[40,28],[44,-48],[30,14],[44,-40],[26,16]]})}function hg(){const i=new Ei(212,20),t=(...e)=>{for(const[n,s]of e)i.e("icicle",n,12.6,{z:s});return i};return i.z(-5,0).st(0,212,15,20),i.z().g(0,16,3).coins(5,8,3,3,0),t([11,0],[13,-3]).z().ice(16,30,3),t([18,-2],[21,0],[24,-3],[27,-1]).coins(17,28,3,3,-3).z(2,4).no(21,25),i.z(-1,2).g(33,36,4).z().g(36,46,4).q(39,7,"b",-1).q(39,7,"c",0).e("hopper",42,4,{z:1}),i.wind(49.5,-1,6.6,11.5,0,8.5,0,6).coins(49,49,5).coins(49,49,7).coins(49,49,9).e("cryst",49.5,12.8),i.z().g(53,67,9).z(-1,1).fake(53,58,4,6).e("egg",56.8,4).e("check",55.5,9).z().ice(58,67,9).st(58,59,9,10).e("slider",64,9,{z:1}).coins(60,65,9,-3,3),i.z().g(67,82,3).sp(72,74,3).z(3,4).st(72,74,3,4),t([69.5,0],[77,-2],[78.5,0]).e("spiky",79,3,{z:2,az:1}).coins(75,80,3,-3),i.z().ice(82,97,3).z(-5,0).st(83,94,6,7).z(0).st(83,94,3,6).z(-5,-1).br(83,84,3,6).st(93,94,3,6).e("cryst",91,4,{z:-2.5}).coins(85,90,3,-2.5).e("slider",90,3,{z:3}),i.wind(101,-1,5,9,0,8.5,-1).coins(100,100,5,-1).coins(100,100,7,-1).z(0,3).ow(104,107,7).wind(111,-1,6,10,0,8.5,0).coins(110,110,8).e("flyer",105.5,10,{ay:1,z:1}),i.z().g(115,132,8).e("check",117,8).z().st(119,120,8,9),t([122,0],[124.5,-2],[127,0]).e("spiky",129,8,{z:1,az:1}).coins(121,128,8,-3,2),i.e("mplat",134,4,{ay:4,per:240,z:-1}).e("mplat",138,4,{ax:5,az:2,per:240,z:-1}).coins(136,143,6,-1,1),i.z().g(146,159,4).st(154,156,4,12).z(-3,2).st(150,152,7,14).coins(152,153,6).coins(152,153,8).coins(152,153,10).e("cryst",155,13.6),i.z().ice(159,181,4),t([163,-1],[166,-3],[169,0],[177,-2]).e("slider",173,4,{z:1}).coins(161,176,4,3,-3).z(-2,0).no(170,172),i.e("fplat",183.5,5,{z:0}).e("fplat",187.5,5.5,{z:2}).z().g(190,212,4).e("walker",195,4,{z:2,az:1}).coins(192,198,4,-2).e("goal",204.5,4),i.done({id:6,world:1,name:"Eisgrotte",theme:"icecave",tips:[[7,"Wackelt ein Eiszapfen, fällt er gleich herunter."],[43,"Spring in den Aufwind – er trägt dich nach oben."],[51,"Nicht jede Wand ist wirklich eine Wand …"]],start:[3,3],killY:0,par:100,path:[[30,0],[38,-42],[30,16],[42,-48],[34,14],[38,-32]]})}function ug(){const i=new Ei(218,44);return i.z(-4,4).g(0,18,3).coins(6,10,3,-2,2).e("walker",13,3,{z:0,az:1}).wind(22,2,13,13,4).coins(18,26,7),i.z(-3,3).pl(27,36,4).e("hopper",32,4,{z:1}).z(-4,-1).pl(39,45,6).e("walker",43,6,{z:-2.5}).coins(40,43,6,-2.5).z(1,3).ow(47,50,8).coins(47,49,8,2).z(-2,0).ow(52,55,10).e("cryst",53.5,15.6,{z:-1}),i.z(-4,4).pl(58,69,10).e("check",60,10).z(-4,4).ice(62,69,10,9).z(-4,4).st(62,63,10,11).e("slider",66,10,{z:2}).ring(66,10,-2),i.wind(77,9,14,12,-3).z(-3,-1).pl(71,74,11).coins(71,73,11,-2).z(0,2).pl(76,79,12).coins(76,78,12,1).z(-4,4).pl(81,95,12).e("hopper",87,12,{z:-1}).q(90,15,"f",1).q(90,15,"c",2).coinz(92,12,-3,3),i.wind(98.5,9,6,14.5,0,10).coins(98,98,15).coins(98,98,18).coins(98,98,21).e("cryst",98.5,26),i.z(-3,3).pl(102,111,22).e("check",104,22).z(-3,3).st(106,107,22,23).e("spiky",109,22,{z:0,az:1}).e("fplat",113.5,22.5,{z:1}).e("fplat",117,23.5,{z:-1.5}).e("fplat",120.5,22.5,{z:1}).e("flyer",117,26.5,{ay:1}).coins(113,120,25),i.z(-4,4).pl(123,131,22).e("walker",128,22,{z:1}).coins(124,129,22,-3,3).z(-1,2).pl(132,137,16).e("cryst",132.8,16.8).e("spring",135.5,16,{z:0}).z(-1,1).ow(133,137,22).coins(135,135,25),i.z(-4,4).pl(140,152,23).e("check",142,23).z(-4,4).ice(145,152,23,22).z(-4,4).st(144,145,23,24).e("slider",149,23,{z:-1}).wind(157,21,13,13,4).coins(152,161,26),i.z(-3,3).pl(161,168,22).e("hopper",165,22,{z:1}).z(-3,3).st(170,172,19,32).coins(169,169,26).coins(169,169,29),i.z(-3,3).pl(172,174,23).st(174,175,22,29).pl(174,184,30).coins(172,173,27).e("egg",173,23),i.e("flyer",180,32.5,{ay:1,z:1}).z(0,3).ow(187,190,28).coins(187,189,28,1.5).z(-3,0).ow(193,196,26).coins(193,195,26,-1.5).z(-4,4).pl(198,218,24).e("slider",204,24,{z:0}).coins(200,206,24,3,-3).e("goal",210.5,24),i.done({id:7,world:1,name:"Nordlichtgrat",theme:"aurora",tips:[[13,"Rückenwind! Nimm Anlauf und spring weit."],[67,"Gegenwind: kleine Sprünge, ganz ruhig."]],start:[3,3],killY:-4,auto:!0,par:110,path:[[26,0],[44,-46],[36,18],[46,-56],[34,14],[32,-34]]})}function fg(){const i=new Ei(198,24);return i.z().g(0,14,3).coins(5,8,3,-3,0).z().ice(14,29,3).e("firebar",21,3,{n:5,per:250}).ring(21,3,0,3.2,10).e("slider",27,3,{z:-3}),i.z().g(32,48,4).e("crusher",36,10.5,{z:-2}).e("crusher",38.5,10.5,{z:1}).e("crusher",41,10.5,{z:-2}).e("crusher",43.5,10.5,{z:1}).coins(35,45,4,4,-4),i.wind(51.5,-1,6.6,12.5,0,9,0,6).coins(51,51,6).coins(51,51,9).e("cryst",51.5,14.4),i.z().g(55,67,10).e("check",57,10).e("icicle",61,17,{z:-1}).e("icicle",63,17,{z:1}).e("icicle",65,17,{z:-1}).coins(59,65,10,3,-3).e("mplat",69,10,{ax:4,per:230,z:-1}).e("mplat",69,9,{ax:4,per:230,ph:.5,z:2.5}),i.z().g(76,85,8).st(83,85,8,17).z(-3,2).st(79,81,11,19).coins(81,82,10).coins(81,82,12).coins(81,82,14).e("cryst",80,20.4),i.z().g(85,105,6).e("check",88,6).z().st(90,91,6,7).z(-2).br(92,99,10).q(95,10,"b",-2).e("hopper",95,6,{z:1}).z().ice(97,105,6).e("slider",102,6,{z:2}).coins(92,98,11,-2),i.e("fplat",107,6.5,{z:0}).e("fplat",111,7.5,{z:-2.5}).e("fplat",115,6.5,{z:.5}).e("flyer",109,10.5,{ay:1,z:1}).e("cryst",111,13.2,{z:-2.5}),i.z().g(118,127,6).e("check",120,6).q(122,9,"b",-1).q(122,9,"c",0).z(-1,1).fake(123,127,3,5).e("egg",123.7,3),i.z().g(127,198,3).fill(152,154,3,17,Ut.Gate).e("ram",144,3).coins(156,161,3).e("goal",167.5,3),i.done({id:8,world:1,name:"Festung Frosthorn",theme:"icecastle",tips:[[123,"Frosthorn stürmt los? Zur Seite! Rammt er die Wand, spring ihm auf den Kopf."]],start:[3,3],killY:.3,par:120,arena:[127,152],path:[[26,0],[30,-42],[30,10],[30,-44],[22,8],[60,24]]})}const _a=[{name:"Sonneninsel",need:0},{name:"Frostgipfel",need:6}],Je=[rg(),ag(),og(),lg(),cg(),hg(),ug(),fg()],re=1/60,Nt={RUN:8,ACC_G:62,ACC_A:46,FRIC:58,JUMP:18.8,DJUMP:16.5,G_UP:42,G_DOWN:58,COYOTE:6,BUFFER:7,WALL_VX:8.5,WALL_VY:17,WALL_LOCK:9,DASH_V:21,DASH_T:14,DASH_CD:30,SPRING:27,HW:.35,H:1.25,ICE_ACC:.38,ICE_FRIC:.1,WIND_UP:95,BLOW_G:.45},Da=(i,t,e,n,s={})=>({k:i,x:t,y:e,z:n,px:t,py:e,pz:n,vx:0,vy:0,vz:0,ox:t,oy:e,oz:n,ax:0,ay:0,az:0,w:1,d:1,per:120,ph:0,n:0,st:0,t:0,off:!1,...s});function Gh(i,t){const e=i.ents.map(p=>{const f=p.k==="walker"||p.k==="spiky",{k:d,x:_,y:v,z:m=0,...g}=p;return Da(d,_,v,m,{...g,d:p.d??3,vx:f&&!p.az?-1.8:0,vz:f&&p.az?1.8:0})});let[n,s]=i.start,r=0,a=-1,l=0,o=0,c=0,h=!1;return t&&(o=t.coins,c=t.cryst,a=t.cp,h=t.egg,e.forEach((p,f)=>{(p.k==="coin"||p.k==="cryst"||p.k==="egg")&&(p.off=t.ents[f].off),p.k==="check"&&(p.st=t.ents[f].st)}),a>=0&&(n=e[a].x,s=e[a].y,r=e[a].z,l=1)),{def:i,t:0,ents:e,grid:i.grid.slice(),coins:o,cryst:c,cp:a,done:!1,ev:[],hp:3,egg:h,winds:e.filter(p=>p.k==="wind"),p:{x:n,y:s,z:r,px:n,py:s,pz:r,vx:0,vy:0,vz:0,fx:1,fz:0,onG:!0,coy:0,buf:0,wall:0,wcoy:0,wx:0,wz:0,lock:0,cut:!0,dash:0,dashCd:0,airDash:!0,pound:0,dj:0,glide:!1,pow:l,inv:0,stand:-1,dead:0}}}const li=i=>Math.floor(i+Mi);function tr(i,t,e,n){return Oi(i,Math.floor(t),Math.floor(e),li(n))}function Oi(i,t,e,n){const s=i.def.w;return t<0||t>=s?Ut.Stone:e<0||e>=i.def.h||n<0||n>=ke?Ut.Empty:i.grid[(e*s+t)*ke+n]}const ni=(i,t,e,n)=>Ss(tr(i,t,e,n)),ve=(i,t,e,n,s,r)=>{i.ev.push({e:t,x:e,y:n,z:s,i:r})},Ne=1e-4,en=(i,t,e)=>i<t?t:i>e?e:i;function xa(i,t,e,n,s,r){const a=Math.floor(t+s-Ne),l=li(n+s-Ne),o=Math.floor(e+r-Ne);for(let c=Math.floor(e+Ne);c<=o;c++)for(let h=Math.floor(t-s+Ne);h<=a;h++)for(let p=li(n-s+Ne);p<=l;p++)if(Ss(Oi(i,h,c,p)))return!0;return!1}function kh(i,t,e){i.grid=i.grid.slice(),i.grid[t]=e}function dg(i){i.grid=i.grid.map(t=>t===Ut.Gate?Ut.Empty:t)}function el(i,t,e,n){kh(i,(e*i.def.w+t)*ke+n,Ut.Empty),ve(i,"break",t+.5,e+.5,n-5)}const Hh=i=>i==="walker"||i==="spiky"||i==="flyer"||i==="hopper"||i==="slider";function pg(i,t,e,n){const s=(e*i.def.w+t)*ke+n,r=i.grid[s],a=n-5;if(r===Ut.Quest){kh(i,s,Ut.Used);const l=i.def.items.get(s)??"c";ve(i,"bump",t,e,a,s),l==="c"?(i.coins++,ve(i,"coin",t+.5,e+1.6,a)):(i.ents.push(Da(l==="b"?"berry":"feather",t+.5,e+1,a,{vy:l==="b"?5:7})),ve(i,"item",t+.5,e+1,a))}else if(r===Ut.Brick)i.p.pow>0?el(i,t,e,n):ve(i,"bump",t,e,a,s);else return;for(const l of i.ents)!l.off&&Hh(l.k)&&Math.abs(l.x-t-.5)<1&&Math.abs(l.z-a)<1&&Math.abs(l.y-e-1)<.4&&(l.off=!0,ve(i,"kill",l.x,l.y,l.z))}function Vh(i){const t=i.p;t.dead||(t.dead=1,ve(i,"die",t.x,t.y,t.z))}function Bi(i){const t=i.p;t.inv>0||t.dead||(t.pow>0?(t.pow--,t.inv=100,ve(i,"hurt",t.x,t.y,t.z)):Vh(i))}function nl(i,t){const e=i.p;e.vy=t?18:11,e.cut=!0,e.airDash=!0,e.dj=0,e.pound=0,e.dash=0,e.onG=!1,e.stand=-1}function mg(i,t){i.ev.length=0,i.t++;const e=i.p;e.px=e.x,e.py=e.y,e.pz=e.z;for(const f of i.ents)f.px=f.x,f.py=f.y,f.pz=f.z;if(e.dead){e.dead++;return}if(i.done){e.vx*=.8,e.vz*=.8,e.onG||(e.vy-=Nt.G_DOWN*re,Oc(i,e.vy*re));return}vg(i),t.jumpP?e.buf=Nt.BUFFER:e.buf>0&&e.buf--,e.onG?(e.coy=Nt.COYOTE,e.airDash=!0,e.dj=0):e.coy>0&&e.coy--,e.wcoy>0&&e.wcoy--,e.lock>0&&e.lock--,e.inv>0&&e.inv--,e.dashCd>0&&e.dashCd--;const n=e.lock<=0,s=n?t.x:0,r=n?t.z:0,a=Math.hypot(s,r);a>.1&&e.dash<=0&&(e.fx=s/a,e.fz=r/a);let l=0,o=0;for(const f of i.winds)Math.abs(e.x-f.x)<f.w/2&&Math.abs(e.z-f.z)<f.d/2&&e.y>f.y-.5&&e.y<f.y+f.n&&(l+=f.ax,o+=f.ay);const c=e.onG&&e.stand<0&&tr(i,e.x,e.y-.1,e.z)===Ut.Ice;if(t.dashP&&e.dashCd<=0&&e.pound===0&&(e.onG||e.airDash)&&(e.wall&&!e.onG&&(e.fx=-e.wx,e.fz=-e.wz),e.dash=Nt.DASH_T,e.dashCd=Nt.DASH_CD,e.onG||(e.airDash=!1),ve(i,"dash",e.x,e.y,e.z)),t.downP&&!e.onG&&e.pound===0&&(e.pound=1,e.dash=0,e.vx=e.vz=0),e.pound>0)e.pound++,e.vx=e.vz=0,e.vy=e.pound<9?1.5:-27;else if(e.dash>0){e.dash--;const f=e.dash===0?Nt.RUN:Nt.DASH_V;e.vx=e.fx*f,e.vz=e.fz*f,e.vy=0}else{const f=s*Nt.RUN+l*(e.onG?Nt.BLOW_G:1)-e.vx,d=r*Nt.RUN-e.vz,_=Math.hypot(f,d);if((a>.1||e.lock<=0)&&_>0){const v=(a>.1?e.onG?Nt.ACC_G*(c?Nt.ICE_ACC:1):Nt.ACC_A:e.onG?Nt.FRIC*(c?Nt.ICE_FRIC:1):24)*re,m=Math.min(1,v/_);e.vx+=f*m,e.vz+=d*m}e.vy-=(e.vy>0?Nt.G_UP:Nt.G_DOWN)*re,o>0&&e.vy<o&&(e.vy=Math.min(o,e.vy+Nt.WIND_UP*re),e.airDash=!0,e.dj=0)}if(e.buf>0&&e.pound===0){if(e.onG||e.coy>0)e.vy=Nt.JUMP,e.cut=!1,e.buf=0,e.coy=0,e.onG=!1,e.stand=-1,e.dash=0,ve(i,"jump",e.x,e.y,e.z);else if(e.wcoy>0)e.vx=-e.wx*Nt.WALL_VX,e.vz=-e.wz*Nt.WALL_VX,e.vy=Nt.WALL_VY,e.cut=!1,e.fx=-e.wx,e.fz=-e.wz,e.lock=Nt.WALL_LOCK,e.buf=0,e.wcoy=0,e.dash=0,e.airDash=!0,e.dj=0,ve(i,"wjump",e.x+e.wx*.4,e.y,e.z+e.wz*.4);else if(e.dj<(e.pow===2?2:1)&&(e.vy=Nt.DJUMP,e.cut=!1,e.dj++,e.buf=0,e.dash=0,ve(i,"djump",e.x,e.y,e.z),a>.1)){const f=Math.max(Math.hypot(e.vx,e.vz)*.9,Nt.RUN*a*.8);e.vx=e.fx*f,e.vz=e.fz*f}}!e.cut&&e.vy>0&&!t.jump&&!o&&(e.vy*=.5,e.cut=!0),e.glide=e.pow===2&&t.jump&&e.vy<0&&e.pound===0&&!e.onG&&e.wall===0,e.glide&&(e.vy=Math.max(e.vy,-4)),e.pound===0&&(e.vy=Math.max(e.vy,-20)),_g(i,e.vx*re),xg(i,e.vz*re);const h=e.onG,p=e.vy;if(Oc(i,e.vy*re),e.onG&&!h&&ve(i,"land",e.x,e.y,e.z,p),e.wall=0,!e.onG&&e.pound===0){let f=-2,d=0,_=0;for(const[v,m]of gg){const g=e.x+v*(Nt.HW+.06),M=e.z+m*(Nt.HW+.06);if(ni(i,g,e.y+.25,M)&&ni(i,g,e.y+.9,M)){const T=t.x*v+t.z*m;T>f&&(f=T,d=v,_=m)}}f>-2&&(e.wcoy=7,e.wx=d,e.wz=_,f>.35&&e.vy<0&&(e.wall=1,e.vy=Math.max(e.vy,-3.5)))}if((tr(i,e.x-.15,e.y+.1,e.z)===Ut.Spike||tr(i,e.x+.15,e.y+.1,e.z)===Ut.Spike)&&e.inv<=0&&(Bi(i),e.dead||(e.vy=14,e.cut=!0)),e.y<i.def.kill[en(Math.floor(e.x),0,i.def.w-1)]){Vh(i);return}Mg(i,t)}const gg=[[1,0],[-1,0],[0,1],[0,-1]];function _g(i,t){const e=i.p;if(!t)return;e.x+=t;const n=Math.sign(t),s=Math.floor(e.x+n*(Nt.HW-Ne));let r=!1;for(let a=Math.floor(e.y+Ne);a<=Math.floor(e.y+Nt.H-Ne);a++)for(let l=li(e.z-Nt.HW+Ne);l<=li(e.z+Nt.HW-Ne);l++)Wh(i,s,a,l)&&(r=!0);r&&(e.x=n>0?s-Nt.HW:s+1+Nt.HW,e.vx=0,e.dash=0)}function xg(i,t){const e=i.p,[n,s]=i.def.zr;if(!t)return;e.z+=t;const r=Math.sign(t),a=li(e.z+r*(Nt.HW-Ne));let l=!1;for(let o=Math.floor(e.y+Ne);o<=Math.floor(e.y+Nt.H-Ne);o++)for(let c=Math.floor(e.x-Nt.HW+Ne);c<=Math.floor(e.x+Nt.HW-Ne);c++)Wh(i,c,o,a)&&(l=!0);l&&(e.z=r>0?a-Mi-Nt.HW:a+1-Mi+Nt.HW,e.vz=0,Math.abs(e.fz)>.7&&(e.dash=0)),e.z<n?(e.z=n,e.vz=0):e.z>s&&(e.z=s,e.vz=0)}function Wh(i,t,e,n){const s=Oi(i,t,e,n);return Ss(s)?s===Ut.Brick&&i.p.dash>0?(el(i,t,e,n),!1):!0:!1}function Oc(i,t){const e=i.p,n=e.y;e.y+=t,e.onG=!1;const s=Math.floor(e.x-Nt.HW+Ne),r=Math.floor(e.x+Nt.HW-Ne),a=li(e.z-Nt.HW+Ne),l=li(e.z+Nt.HW-Ne);if(t>0){const c=Math.floor(e.y+Nt.H-Ne);let h=-1,p=-1;for(let f=s;f<=r;f++)for(let d=a;d<=l;d++)Ss(Oi(i,f,c,d))&&(h=f,p=d);if(p>=0){const f=Math.floor(e.x),d=li(e.z);if(Ss(Oi(i,f,c,d)))h=f,p=d;else{const _=en(e.x,f+Nt.HW,f+1-Nt.HW),v=en(e.z,d-Mi+Nt.HW,d-Mi+1-Nt.HW);if(!xa(i,_,e.y,e.z,Nt.HW,Nt.H)){e.x=_;return}if(!xa(i,e.x,e.y,v,Nt.HW,Nt.H)){e.z=v;return}}e.y=c-Nt.H,e.vy=0,e.cut=!0,pg(i,h,c,p)}return}const o=Math.floor(e.y);for(let c=Math.floor(n+Ne)-1;c>=o;c--){let h=!1,p=!1;for(let f=s;f<=r;f++)for(let d=a;d<=l;d++){const _=Oi(i,f,c,d);(Ss(_)||_===Ut.OneWay)&&(h=!0,_===Ut.Brick&&(p=!0))}if(!(!h||e.y>c+1)){if(e.pound>0&&p){for(let f=s;f<=r;f++)for(let d=a;d<=l;d++)Oi(i,f,c,d)===Ut.Brick&&el(i,f,c,d);continue}e.y=c+1,Bc(i,-1);return}}for(let c=0;c<i.ents.length;c++){const h=i.ents[c];if(!(h.off||h.k!=="mplat"&&h.k!=="fplat"||h.k==="fplat"&&h.st===2)&&Math.abs(e.x-h.x)<h.w/2+Nt.HW*.8&&Math.abs(e.z-h.z)<h.d/2+Nt.HW*.8&&n>=Math.min(h.y,h.py)-.12&&e.y<=h.y+Ne){e.y=h.y,Bc(i,c);return}}e.stand=-1}function Bc(i,t){const e=i.p;if(e.pound>0){ve(i,"pound",e.x,e.y,e.z);for(const n of i.ents)!n.off&&Hh(n.k)&&Math.hypot(n.x-e.x,n.z-e.z)<2.4&&Math.abs(n.y-e.y)<1&&(n.off=!0,ve(i,"kill",n.x,n.y,n.z));e.pound=0}e.onG=!0,e.vy=0,e.stand=t}function vg(i){const t=i.p;for(let e=0;e<i.ents.length;e++){const n=i.ents[e];if(n.k==="mplat"){const s=.5-.5*Math.cos(Math.PI*2*(i.t/n.per+n.ph));if(n.x=n.ox+n.ax*s,n.y=n.oy+n.ay*s,n.z=n.oz+n.az*s,t.stand===e){t.y=n.y;const r=t.x+n.x-n.px,a=t.z+n.z-n.pz;xa(i,r,t.y+.02,a,Nt.HW,Nt.H)||(t.x=r,t.z=a)}}else n.k==="fplat"&&(n.st===0&&t.stand===e&&(n.st=1,n.t=0),n.st===1&&++n.t>34&&(n.st=2,n.t=0,n.vy=0,t.stand===e&&(t.stand=-1)),n.st===2&&(n.vy-=40*re,n.y+=n.vy*re,++n.t>170&&(n.st=0,n.t=0,n.y=n.py=n.oy)))}}function Jn(i,t,e,n){for(let s=Math.floor(e-Ne);s>=0;s--)if(ni(i,t,s,n))return s+1;return-5}function Gc(i,t,e){return ni(i,t.x,t.y-.1,t.z)?(t.vy=0,!1):(t.vy-=e*re,t.y=Math.max(Jn(i,t.x,t.y,t.z),t.y+t.vy*re),t.y<-4?(t.off=!0,!0):!1)}function Mg(i,t){const e=i.p,n=t.jump,[s,r]=i.def.zr,a=(l,o,c,h)=>e.y<l.y+h&&e.y+Nt.H>l.y+c&&Math.hypot(e.x-l.x,e.z-l.z)<o+Nt.HW;for(let l=0;l<i.ents.length;l++){const o=i.ents[l];if(!(o.off||Math.abs(o.x-e.x)>26)){switch(o.k){case"coin":a(o,.45,-.4,.45)&&(o.off=!0,i.coins++,ve(i,"coin",o.x,o.y,o.z));break;case"cryst":if(a(o,.65,-.6,.6)){o.off=!0;let c=0;for(let h=0;h<l;h++)i.ents[h].k==="cryst"&&c++;i.cryst|=1<<c,ve(i,"cryst",o.x,o.y,o.z,c)}break;case"egg":a(o,.5,0,1)&&(o.off=!0,i.egg=!0,ve(i,"egg",o.x,o.y,o.z));break;case"slider":{const c=e.x-o.x,h=e.z-o.z,p=Math.hypot(c,h)||1;if(o.st===0)o.t>0?o.t--:p<8.5&&Math.abs(e.y-o.y)<2.5&&(o.st=1,o.t=0);else if(o.st===1)o.vx=c/p*.01,o.vz=h/p*.01,++o.t>32&&(o.st=2,o.t=0,o.vx*=750,o.vz*=750,ve(i,"slide",o.x,o.y,o.z));else{ni(i,o.x+Math.sign(o.vx)*.55,o.y+.3,o.z)?o.vx=-o.vx:o.x+=o.vx*re;const f=o.z+o.vz*re;f<s||f>r||ni(i,o.x,o.y+.3,o.z+Math.sign(o.vz)*.55)?o.vz=-o.vz:o.z=f,++o.t>90&&(o.vx*=.95,o.vz*=.95,Math.hypot(o.vx,o.vz)<.6&&(o.st=0,o.t=45))}Gc(i,o,45)||ta(i,o,.5,.75,!1,n);break}case"icicle":{if(o.st===0)Math.hypot(e.x-o.x,e.z-o.z)<1.9&&e.y<o.y&&(o.st=1,o.t=0);else if(o.st===1)++o.t>20&&(o.st=2,o.vy=0);else{o.vy-=52*re,o.y+=o.vy*re;const c=Jn(i,o.x,o.py+.05,o.z);(o.y<=c||o.y<-4)&&(o.off=!0,ve(i,"ice",o.x,Math.max(c,o.y),o.z))}a(o,.24,.1,1.3)&&(Bi(i),o.st===2&&(o.off=!0,ve(i,"ice",o.x,o.y,o.z)));break}case"walker":case"spiky":{if(Gc(i,o,45))break;if(o.vy===0){const c=Math.sign(o.vx),h=Math.sign(o.vz),p=o.x+c*.5,f=o.z+h*.5;ni(i,p,o.y+.4,f)||!ni(i,p,o.y-.3,f)||f<s-.4||f>r+.4?(o.vx=-o.vx,o.vz=-o.vz):(o.x+=o.vx*re,o.z+=o.vz*re)}ta(i,o,.45,.85,o.k==="spiky",n);break}case"flyer":{const c=i.t/150*Math.PI*2;o.y=o.oy+Math.sin(c)*o.ay,o.vx=-Math.sin(c*.5),o.vz=Math.cos(c*.5),o.x=o.ox+o.vz*1.6,o.z=o.oz-o.vx*1.6,ta(i,o,.45,.8,!1,n);break}case"hopper":{if(o.st===0){if(++o.t>48){o.st=1,o.vy=14;const c=(h,p,f)=>en((en(p,h-2.5,h+2.5)-f)*1.6,-3,3);o.vx=c(o.ox,e.x,o.x),o.vz=c(o.oz,en(e.z,s,r),o.z)}}else{o.vy-=36*re;const c=o.x+o.vx*re,h=o.z+o.vz*re;xa(i,c,o.y+.05,h,.42,.8)||(o.x=c,o.z=h);const p=Jn(i,o.x,Math.max(o.y,o.py),o.z);if(o.y+=o.vy*re,o.vy<0&&o.y<=p&&(o.y=p,o.st=0,o.t=0),o.y<-4){o.off=!0;break}}ta(i,o,.45,.9,!1,n);break}case"crusher":{if(o.st===0)Math.abs(e.x-o.x)<2.4&&Math.abs(e.z-o.z)<2.4&&e.y<o.y&&(o.st=1,o.t=0);else if(o.st===1)++o.t>20&&(o.st=2,o.vy=0);else if(o.st===2){o.vy-=70*re,o.y+=o.vy*re;const c=Math.max(Jn(i,o.x-.5,o.py,o.z),Jn(i,o.x+.5,o.py,o.z));o.y<=c&&(o.y=c,o.st=3,o.t=0,ve(i,"crush",o.x,o.y,o.z))}else o.st===3?++o.t>50&&(o.st=4):(o.y+=3.2*re,o.y>=o.oy&&(o.y=o.oy,o.st=0));Math.abs(e.x-o.x)<.8+Nt.HW&&Math.abs(e.z-o.z)<.8+Nt.HW&&e.y<o.y+1.9&&e.y+Nt.H>o.y+.1&&Bi(i);break}case"firebar":{if(o.ph=i.t/o.per*Math.PI*2,e.y>o.y+.85||e.y+Nt.H<o.y+.3)break;for(let c=1;c<=o.n;c++)if(Math.hypot(o.x+Math.cos(o.ph)*c*.75-e.x,o.z+Math.sin(o.ph)*c*.75-e.z)<.22+Nt.HW){Bi(i);break}break}case"spring":o.t>0&&o.t--,a(o,.4,0,.7)&&e.vy<=0&&e.py>o.y+.25&&(nl(i,!0),e.vy=Nt.SPRING,o.t=18,ve(i,"spring",o.x,o.y,o.z));break;case"check":!o.st&&Math.abs(e.x-o.x)<.9&&e.y<o.y+5&&e.y>o.y-1&&(o.st=1,i.cp=l,e.pow===0&&(e.pow=1),ve(i,"check",o.x,o.y,o.z));break;case"berry":case"feather":{if(o.t++,o.k==="berry"){o.vy-=36*re;const c=Jn(i,o.x,Math.max(o.y,o.py),o.z);if(o.y+=o.vy*re,o.y<=c&&(o.y=c,o.vy=0),o.t>14){o.vz||(o.vz=2.2);const h=o.z+o.vz*re;h>r||h<s||ni(i,o.x,o.y+.4,o.z+Math.sign(o.vz)*.42)||Jn(i,o.x,o.y+.1,h+Math.sign(o.vz)*.3)<o.oy-6?o.vz=-o.vz:o.z=h}o.y<-4&&(o.off=!0)}else{o.vy=Math.max(-1.5,o.vy-18*re);const c=Jn(i,o.x,Math.max(o.y,o.py),o.z);o.y=Math.max(c+.1,o.y+o.vy*re),o.t>20&&o.y>c+.2&&(o.z+=.03)}o.t>10&&a(o,.55,0,.9)&&(o.off=!0,e.pow=o.k==="feather"?2:Math.max(e.pow,1),ve(i,"power",o.x,o.y,o.z,e.pow));break}case"goal":Math.abs(e.x-o.x)<1&&e.y<o.y+8&&(i.done=!0,e.dash=0,e.pound=0,e.inv=0,ve(i,"goal",o.x,o.y,o.z));break;case"shock":{if(o.t++,o.w+=o.vx*re,o.w>13){o.off=!0;break}Math.abs(Math.hypot(e.x-o.x,e.z-o.z)-o.w)<.2+Nt.HW*.8&&e.y<o.y+.55&&Bi(i);break}case"boss":Sg(i,o,n);break;case"ram":yg(i,o,n);break}if(e.dead)return}}}function ta(i,t,e,n,s,r){const a=i.p,l=Math.hypot(a.x-t.x,a.z-t.z);if(!(a.y>t.y+n||a.y+Nt.H<t.y+.05)){if(a.dash>0||a.pound>8){l<e+Nt.HW+.15&&(t.off=!0,ve(i,"kill",t.x,t.y,t.z));return}if(!s&&a.vy<.5&&a.py>t.y+n*.4&&!a.onG){l<e+Nt.HW+.22&&(t.off=!0,ve(i,"stomp",t.x,t.y,t.z),nl(i,r));return}l<e+Nt.HW-.08&&Bi(i)}}function Xh(i,t){const[e,n]=i.def.arena;return t.st===0?(i.p.x>e+3&&(t.st=1,t.t=0,t.vx=-.01),!0):t.st===9?(t.t++,t.t===70&&(t.off=!0,dg(i),ve(i,"gate",n,t.y,0)),!0):(t.t++,!1)}function qh(i,t){return t.vy-=42*re,t.y+=t.vy*re,t.x+=t.vx*re,t.z+=t.vz*re,t.y>t.oy?!1:(t.y=t.oy,ve(i,"bossLand",t.x,t.y,t.z),i.ents.push(Da("shock",t.x,t.oy,t.z,{w:1.2,vx:6.5+(3-i.hp)})),!0)}const gs=3.8;function Sg(i,t,e){if(Xh(i,t))return;const n=i.p,[s,r]=i.def.arena,a=3-i.hp,l=n.x-t.x,o=n.z-t.z,c=Math.hypot(l,o)||1;if(t.st===1){const h=2.4+a*.8;t.vx=l/c*h,t.vz=o/c*h,t.x+=t.vx*re,t.z+=t.vz*re,t.t>80-a*14&&(t.st=2,t.t=0)}else t.st===2?t.t>30-a*5&&(t.st=3,t.t=0,t.vy=21,t.vx=en(l,-9,9),t.vz=en(o,-5,5)):t.st===3?qh(i,t)&&(t.st=4,t.t=0):t.st===4?t.t>100-a*12&&(t.st=1,t.t=0):t.st===5&&t.t>50&&(t.st=1,t.t=0);t.x=en(t.x,s+1.4,r-1.4),t.z=en(t.z,-gs,gs),Yh(i,t,e)}function Yh(i,t,e){const n=i.p,s=Math.hypot(n.x-t.x,n.z-t.z);t.st===5||s>1.25+Nt.HW||n.y>t.y+2.5||n.y+Nt.H<t.y||(t.st===4&&n.vy<.5&&n.py>t.y+1.4?(i.hp--,nl(i,e),n.vx=(n.x-t.x||-1)/(s||1)*7,n.vz=(n.z-t.z)/(s||1)*7,n.inv=Math.max(n.inv,50),i.hp<=0?(t.st=9,t.t=0,ve(i,"bossDie",t.x,t.y,t.z)):(t.st=5,t.t=0,ve(i,"bossHit",t.x,t.y,t.z))):t.st!==4&&Bi(i))}function yg(i,t,e){if(Xh(i,t))return;const n=i.p,[s,r]=i.def.arena,a=3-i.hp,l=n.x-t.x,o=n.z-t.z,c=Math.hypot(l,o)||1,h=s+1.4,p=r-1.4;if(t.st===1){if(t.t<24&&(t.vx=l/c*.01,t.vz=o/c*.01),t.t>58-a*9)if(t.n++,t.t=0,a>0&&t.n%2===0)t.st=3,t.vy=20,t.vx=en(l,-9,9),t.vz=en(o,-5,5);else{const f=(11+a*1.5)*100;t.st=2,t.vx*=f,t.vz*=f,ve(i,"charge",t.x,t.y,t.z)}}else if(t.st===2){if(t.x+=t.vx*re,t.z+=t.vz*re,t.x<=h||t.x>=p||t.z<=-gs||t.z>=gs){t.st=4,t.t=0,ve(i,"bossLand",t.x,t.y,t.z);const f=en(n.x,s+5,r-5),d=en(n.z,-3.5,1);for(let _=-a;_<=a;_++)i.ents.push(Da("icicle",f+_*3,t.oy+9.5+Math.abs(_),en(d+(_&1?1.5:0),-4,2),{st:1}))}}else t.st===3?qh(i,t)&&(t.st=6,t.t=0):t.st===6?t.t>30&&(t.st=1,t.t=0):t.st===4?t.t>105-a*12&&(t.st=1,t.t=0):t.st===5&&t.t>50&&(t.st=1,t.t=0);t.x=en(t.x,h,p),t.z=en(t.z,-gs,gs),Yh(i,t,e)}const bg=i=>i==="boss"||i==="ram",ea=.25,na=60;class Eg{constructor(t){at(this,"xs",[]);at(this,"zs",[]);at(this,"as",[]);const e=[[na,0],...t,[na+60,0]];let n=-na,s=0,r=0;for(const[a,l]of e){const o=Math.round(a/ea),c=l*Math.PI/180/o;for(let h=0;h<o;h++){this.xs.push(n),this.zs.push(s),this.as.push(r);const p=r+c/2;n+=Math.cos(p)*ea,s+=Math.sin(p)*ea,r+=c}}}at(t,e=0){const n=Math.max(0,Math.min(this.xs.length-1.001,(t+na)/ea)),s=Math.floor(n),r=n-s,a=o=>o[s]+(o[s+1]-o[s])*r,l=a(this.as);return{x:a(this.xs)-Math.sin(l)*e,z:a(this.zs)+Math.cos(l)*e,a:l}}}const Vs=new O;function Mn(i,t,e,n,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;Vs.copy(t),Vs[n]=0,Vs.normalize();const c=.5*a/(a+l),h=1-Vs.angleTo(i)/o;return Math.sign(Vs[e])===1?h*c:l/(a+l)+c+c*(1-h)}class pr extends Xi{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const o=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=p.length/6,v=new O,m=.5/a;for(let g=0,M=0;g<p.length;g+=3,M+=2)switch(o.fromArray(p,g),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[g+0]=h.x*Math.sign(o.x)+c.x*r,p[g+1]=h.y*Math.sign(o.y)+c.y*r,p[g+2]=h.z*Math.sign(o.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/_)){case 0:v.set(1,0,0),d[M+0]=Mn(v,c,"z","y",r,n),d[M+1]=1-Mn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[M+0]=1-Mn(v,c,"z","y",r,n),d[M+1]=1-Mn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[M+0]=1-Mn(v,c,"x","z",r,t),d[M+1]=Mn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[M+0]=1-Mn(v,c,"x","z",r,t),d[M+1]=1-Mn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[M+0]=1-Mn(v,c,"x","y",r,t),d[M+1]=1-Mn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[M+0]=Mn(v,c,"x","y",r,t),d[M+1]=1-Mn(v,c,"y","x",r,e);break}}static fromJSON(t){return new pr(t.width,t.height,t.depth,t.segments,t.radius)}}function wg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new ze;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){const p=i[h];let f=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(p.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,_,h),c+=_}}if(e){let h=0;const p=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)p.push(d.getX(_)+h);h+=i[f].attributes.position.count}o.setIndex(p)}for(const h in r){const p=kc(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,p)}for(const h in a){const p=a[h][0].length;if(p!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let f=0;f<p;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const _=kc(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(_)}}}return o}function kc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const p=h.isInterleavedBufferAttribute?1015:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),l=new Pn(a,e,n);let o=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const p=o/e;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<e;_++){const v=h.getComponent(f,_);l.setComponent(f+p,_,v)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}const Tg=new Float64Array(1);new Int32Array(Tg.buffer);const Zh="wc3d_save_v1",Qt={done:0,cryst:{},best:{},coins:0,music:!0,sfx:!0,egg:{},own:[],fit:"std",hat:"cap",tickled:!1};try{Object.assign(Qt,JSON.parse(localStorage.getItem(Zh)||"{}"))}catch{}function xr(){try{localStorage.setItem(Zh,JSON.stringify(Qt))}catch{}}const Kh=(i=0)=>[0,1,2].filter(t=>i&1<<t).length,Lo=[{id:"std",name:"Klassik",price:0,coat:1680800,belt:946032,pants:2899558,cap:16739125,scarf:16765503,pack:11035695},{id:"wald",name:"Waldläufer",price:80,coat:5217861,belt:5913122,pants:7031342,cap:3108410,scarf:15253626,pack:8014374},{id:"lava",name:"Lavakluft",price:120,coat:3812149,belt:16742954,pants:2760488,cap:14694948,scarf:16751150,pack:6105634},{id:"zucker",name:"Zuckerwatte",price:160,coat:16747216,belt:16777215,pants:10320874,cap:9430015,scarf:16777215,pack:16762858},{id:"frost",name:"Polarforscher",price:220,coat:3108832,belt:16777215,pants:2307422,cap:15333119,scarf:16734810,pack:9418984},{id:"nacht",name:"Nachtkletterer",price:300,coat:2762064,belt:8254975,pants:1644083,cap:5914576,scarf:8254975,pack:4011632},{id:"retro",name:"Retro-Grün",price:0,egg:4,coat:8364828,belt:3103274,pants:3103274,cap:11127098,scarf:14084234,pack:4681770},{id:"gold",name:"Goldkiko",price:0,star:24,coat:16761370,belt:16773280,pants:14256656,cap:16767050,scarf:16777215,pack:15245330}],Ag=[{id:"cap",name:"Zipfelmütze",price:0},{id:"party",name:"Partyhut",price:60},{id:"katze",name:"Katzenohren",price:100},{id:"prop",name:"Propellerkappe",price:180},{id:"horn",name:"Eishörner",price:260},{id:"krone",name:"Krone",price:0,egg:8}],Ls=()=>Je.reduce((i,t)=>i+Kh(Qt.cryst[t.id]),0),Ia=()=>Je.filter(i=>Qt.egg[i.id]).length,Rg=i=>i.egg?Ia()>=i.egg:i.star?Ls()>=i.star:!i.price||Qt.own.includes(i.id),Fi=i=>i>=0&&i<Je.length&&i<=Qt.done&&Ls()>=_a[Je[i].world].need,Jh=(i,t)=>i?i<=t*36?3:i<=t*60?2:1:0,$e={t:{value:0},hero:{value:new O(0,-99,0)},see:{value:new Le(0,0,0,0)},seeY:{value:1e9},noise:{value:null}};function il(){if($e.noise.value)return $e.noise.value;const i=256,t=new Uint8Array(i*i*4),e=(o,c,h)=>{let p=o*374761393+c*668265263+h*982451653|0;return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},n=(o,c,h,p)=>{const f=o/i*h,d=c/i*h,_=Math.floor(f),v=Math.floor(d),m=f-_,g=d-v,M=m*m*(3-2*m),T=g*g*(3-2*g),x=(y,b)=>e(y%h,b%h,p);return(x(_,v)*(1-M)+x(_+1,v)*M)*(1-T)+(x(_,v+1)*(1-M)+x(_+1,v+1)*M)*T},s=(o,c,h,p)=>n(o,c,h,p)*.5+n(o,c,h*2,p+1)*.28+n(o,c,h*4,p+2)*.15+n(o,c,h*8,p+3)*.07,r=10,a=Array.from({length:r*r},(o,c)=>[e(c,1,77),e(c,2,78)]);for(let o=0;o<i;o++)for(let c=0;c<i;c++){const h=c/i*r,p=o/i*r,f=Math.floor(h),d=Math.floor(p);let _=9,v=9;for(let g=-1;g<=1;g++)for(let M=-1;M<=1;M++){const T=a[(d+g+r)%r*r+(f+M+r)%r],x=Math.hypot(f+M+T[0]-h,d+g+T[1]-p);x<_?(v=_,_=x):x<v&&(v=x)}const m=(o*i+c)*4;t[m]=s(c,o,4,1)*255,t[m+1]=s(c,o,5,9)*255,t[m+2]=(n(c,o,64,5)*.6+n(c,o,128,6)*.4)*255,t[m+3]=Math.min(1,(v-_)*1.5)*255}const l=new Wo(t,i,i,1023);return l.wrapS=l.wrapT=1e3,l.magFilter=1006,l.minFilter=1008,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,$e.noise.value=l}const Cg="varying float vWY;",Pg=`uniform vec4 uSee; uniform float uSeeY; varying float vWY;
void seeThrough(float depth){ if(uSee.z>0. && depth<uSee.w-1.1 && vWY>uSeeY+.45){ float d=distance(gl_FragCoord.xy,uSee.xy)/uSee.z; float b=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(d<.72+b*.3) discard; } }`;function $h(i){i.uniforms.uSee=$e.see,i.uniforms.uSeeY=$e.seeY,i.vertexShader=Cg+`
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
 vWY=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
#else
 vWY=(modelMatrix*vec4(transformed,1.)).y;
#endif`),i.fragmentShader=Pg+`
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 seeThrough(vViewPosition.z);`)}function Na(i,t=.35,e=!1){return i.onBeforeCompile=n=>{e&&$h(n),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=(diffuseColor.rgb*.6+.25)*rm*${t.toFixed(2)}*(.55+.45*normal.y);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rim"+t+e,i}const mt={plain:0,grass:1,earth:2,stone:3,ice:4,wood:5,paver:6,leaf:7,sand:8,lip:9,snow:10,rock:11};function va(i,t=!0){const e=new Ca({vertexColors:!0}),n={value:new Ht(i.lip)},s={value:new Ht(i.moss)};return e.onBeforeCompile=r=>{t&&$h(r),Object.assign(r.uniforms,{uN:{value:il()},uLip:n,uMoss:s,uMA:{value:i.mossAmt},uT:$e.t}),r.vertexShader=`attribute vec3 aU; attribute float aM; varying vec3 vU; varying float vM;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vU=aU; vM=aM;`),r.fragmentShader=`uniform sampler2D uN; uniform vec3 uLip,uMoss; uniform float uMA,uT; varying vec3 vU; varying float vM; float gH=0.; float gGlow=0.;
      vec3 surface(vec3 c){
        int m=int(vM+.5); vec2 u=vU.xy; if(m==0) return c;
        vec4 a=texture2D(uN,u*.045), b=texture2D(uN,u*.21); float f=texture2D(uN,u*.9).b;
        if(m==1){ float p=smoothstep(.36,.64,a.r); c*=mix(.82,1.12,p); c=mix(c,c*vec3(1.22,1.1,.62),smoothstep(.5,.72,a.g)*.55); float bl=texture2D(uN,u*vec2(.95,.42)).b; c*=.80+.4*bl; gH=bl*.05; }
        else if(m==10){ c*=mix(vec3(.84,.91,1.),vec3(1.05),smoothstep(.34,.62,a.r)); c*=.95+.1*f; gH=b.r*.22+f*.02; c+=step(.93,texture2D(uN,u*1.7).b)*.35; }
        else if(m==2||m==9){
          float jag=.30+.16*sin(u.x*9.)*sin(u.x*4.3+1.)+.26*(texture2D(uN,vec2(u.x*.33,.3)).b-.5);
          if(m==9){ if(vU.z>jag+.1) discard; c*=.82+.36*f; c*=1.12-vU.z*.75; gH=f*.04; return c; }
          float st=sin((u.y+a.r*2.6)*4.2); c*=.93+.08*st; c*=.84+.3*b.r;
          float cell=texture2D(uN,u*.13+a.rg*.05).a, mask=smoothstep(.52,.6,texture2D(uN,u*.06+.37).g); float peb=smoothstep(.22,.42,cell)*mask;
          c=mix(c*mix(1.,.72,mask*(1.-smoothstep(.1,.3,cell))),mix(c,vec3(dot(c,vec3(.4)))*1.55+.03,.55),peb*.8); gH=peb*.10+b.r*.08+f*.02;
          c*=mix(.55,1.,smoothstep(jag,jag+.55,vU.z)); if(vU.z<jag) c=uLip*(.75+.3*f);
        }
        else if(m==3||m==6){
          vec2 q=u; if(m==3) q.x+=.5*mod(floor(u.y),2.); vec2 g=fract(q), e=min(g,1.-g); float ed=min(e.x,e.y)+(b.b-.5)*.03; vec2 id=floor(q);
          float h=fract(sin(dot(id,vec2(12.98,78.2)))*43758.5); c*=.84+.28*h; c*=.86+.28*b.r; float mo=smoothstep(.02,.075,ed); c*=mix(.42,1.,mo);
          float cr=1.-smoothstep(.0,.05,texture2D(uN,u*.09+h).a); c*=1.-.3*cr*step(.55,h); gH=smoothstep(.02,.13,ed)*.09+b.r*.05-cr*.03*step(.55,h);
          c=mix(c,uMoss*(.7+.5*f),uMA*smoothstep(.55,.7,a.g+(1.-min(1.,vU.z))*.18)*(.4+.6*(1.-mo*.6)));
        }
        else if(m==4){ float w=texture2D(uN,u*.12+a.rg*.12).a; float cr=1.-smoothstep(.0,.07,w); c*=.86+.3*a.r; c+=cr*vec3(.22,.28,.3); float sh=smoothstep(.75,1.,sin((u.x+u.y*.6)*1.3+a.g*7.)); c+=sh*.12; gGlow=.03+cr*.08; gH=-cr*.02; }
        else if(m==5){ float g=fract(u.x*2.); float ln=smoothstep(.0,.07,min(g,1.-g)); float gr=texture2D(uN,vec2(u.x*.9,u.y*.12)).b; c*=mix(.45,1.,ln)*(.78+.36*gr)*(.9+.2*fract(sin(floor(u.x*2.)*91.7)*437.)); gH=ln*.05+gr*.02; }
        else if(m==7){ c*=.70+.62*texture2D(uN,u*.35).r; c*=.80+.4*f; gH=f*.14+b.r*.1; }
        else if(m==8){ c*=.88+.2*b.r; c*=.95+.1*f; gH=b.r*.12; }
        else if(m==11){ float w=texture2D(uN,u*.05+a.rg*.03).a; float cr=1.-smoothstep(.0,.14,w); c*=.72+.5*a.r; c*=.85+.3*b.r; c*=1.-.45*cr; gH=b.r*.25-cr*.12+a.r*.3; }
        return c;
      }
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=surface(diffuseColor.rgb);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition); vec3 r1=cross(py,normal), r2=cross(normal,px); float det=dot(px,r1); vec3 gr=sign(det)*(dFdx(gH)*r1+dFdy(gH)*r2); vec3 nn=abs(det)*normal-gr*clamp(14./vViewPosition.z,.25,1.); if(dot(nn,nn)>1e-12) normal=normalize(nn); }`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*gGlow;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"terrain"+t,e}function Qh(i,t){const e=n=>({value:new Ht(n)});return new pn({uniforms:{uN:{value:il()},t:$e.t,deep:e(i.deep),light:e(i.light),foam:e(i.foam),sky:e(i.sky),glow:{value:i.glow??0},calm:{value:i.calm??0},fogC:{value:t.color},fr:{value:new dt(t.near*1.5,t.far*1.35)}},vertexShader:"varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`uniform sampler2D uN; uniform float t,glow,calm; uniform vec3 deep,light,foam,sky,fogC; uniform vec2 fr; varying vec3 w;
      void main(){ vec2 u=w.xz*.022; vec3 v=cameraPosition-w; float d=length(v); v/=d;
        vec4 a=texture2D(uN,u+vec2(t*.0035,t*.002)), b=texture2D(uN,u*2.3-vec2(t*.005,-t*.003)); vec2 wr=(a.rg-.5)*.09;
        float cell=texture2D(uN,u*1.9+wr+vec2(t*.004,0.)).a, c2=texture2D(uN,u*3.7-wr*1.4+vec2(0.,t*.006)).a;
        vec3 n=normalize(vec3((a.r-.5)*.9+(b.g-.5)*.7,2.2,(a.g-.5)*.9+(b.r-.5)*.7)); float fz=pow(1.-max(0.,dot(v,n)),3.);
        vec3 c=mix(deep,light,smoothstep(.32,.72,a.r*.6+b.g*.4)); c=mix(c,sky,fz*.65*(1.-glow));
        float fa=smoothstep(60.,14.,d), ln=(1.-smoothstep(.03,.10,cell))*smoothstep(.38,.62,b.r)+(1.-smoothstep(.02,.08,c2))*.35*smoothstep(.5,.7,a.g);
        c=mix(c,foam*(1.+glow*1.4),clamp(ln,0.,1.)*(.3+.6*fa)*(1.-calm));
        float sp=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.45,.55,-.6)))),90.); c+=sp*1.6*(1.-glow)*(1.-calm); c*=1.+glow*.5*a.g;
        gl_FragColor=vec4(mix(c,fogC,smoothstep(fr.x,fr.y,d)),1.); }`})}function sl(i,t=0,e=0,n=16777215){const s=r=>({value:new Ht(r)});return new pn({side:1,depthWrite:!1,fog:!1,uniforms:{a:s(i[0]),b:s(i[1]),c:s(i[2]),cc:s(n),uN:{value:il()},t:$e.t,k:{value:t},s:{value:e}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,cc; uniform sampler2D uN; uniform float t,k,s; varying vec3 p; void main(){ vec3 d=normalize(p); float h=d.y; vec3 q=h>.18?mix(b,a,smoothstep(.18,.75,h)):mix(c,b,smoothstep(-.1,.18,h));
      vec3 sd=normalize(vec3(-.45,.42,-.8)); float m=max(0.,dot(d,sd)); q+=s*(vec3(1.,.86,.6)*(pow(m,900.)*4.+pow(m,40.)*.28)+vec3(1.,.8,.55)*pow(m,6.)*.12);
      if(k>0.&&h>-.02){ vec2 w=d.xz/(h+.32); float n=texture2D(uN,w*.09+vec2(t*.0012,0.)).r*.62+texture2D(uN,w*.23+vec2(t*.002,.4)).g*.38, n2=texture2D(uN,w*.09+vec2(t*.0012+.012,.018)).r*.62+texture2D(uN,w*.23+vec2(t*.002+.012,.418)).g*.38; float e=smoothstep(.50,.66,n)*smoothstep(-.02,.14,h)*k; q=mix(q,cc*(.86+clamp((n-n2)*3.5,-.16,.3)),e*.92); }
      gl_FragColor=vec4(q,1.); }`})}function jh(){const i=new Ca({vertexColors:!0,side:2});return i.onBeforeCompile=t=>{t.uniforms.uT=$e.t,t.uniforms.uHero=$e.hero,t.vertexShader=`uniform float uT; uniform vec3 uHero;
`+t.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec3 transformed=vec3(position); { vec3 o=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float b=position.y*position.y; vec2 w=vec2(sin(uT*1.9+o.x*.6+o.z*.4)+.5*sin(uT*4.3+o.x*1.7),cos(uT*1.6+o.z*.7))*.16; vec2 d=o.xz-uHero.xz; float l=length(d); float k=smoothstep(1.1,.2,l)*step(abs(o.y-uHero.y),.8); vec2 q=w+d/max(l,.05)*k*1.1; transformed.xz+=(transpose(mat3(instanceMatrix))*vec3(q.x,0.,q.y)).xz*b*2.2; transformed.y-=k*b*.7; }"),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},i.customProgramCacheKey=()=>"sway",i}function tu(i,t=.1,e=.35){const n=[],s=[];for(let a=0;a<i;a++){const l=a*2.4,o=.12+a%3*.07,c=Math.cos(l)*o,h=Math.sin(l)*o,p=c+Math.cos(l)*e*(.5+a%2*.5),f=h+Math.sin(l)*e*.7,d=.7+a*37%10*.03,_=Math.cos(l+1.2)*t,v=Math.sin(l+1.2)*t;n.push(c-_,0,h-v,c+_,0,h+v,p,d,f),s.push(.5,.5,.5,.5,.5,.5,1.15,1.15,1.05)}const r=new ze;return r.setAttribute("position",new fe(n,3)),r.setAttribute("normal",new fe(n.map((a,l)=>l%3===1?1:0),3)),r.setAttribute("color",new fe(s,3)),r}function eu(){const i=[],t=[],e=(r,a,l,o)=>{i.push(...r,...a,...l);for(let c=0;c<3;c++)t.push(...o)},n=[.35,.75,.3];e([-.025,0,0],[.025,0,0],[0,.82,0],n),e([0,.3,0],[.05,.3,.03],[.22,.5,.05],n);for(let r=0;r<6;r++){const a=r*1.047,l=a+.52,o=a-.52;e([0,.84,0],[Math.cos(o)*.13,.88,Math.sin(o)*.13],[Math.cos(a)*.27,.9,Math.sin(a)*.27],[1.1,1.1,1.1]),e([0,.84,0],[Math.cos(a)*.27,.9,Math.sin(a)*.27],[Math.cos(l)*.13,.88,Math.sin(l)*.13],[.95,.95,.95])}for(let r=0;r<5;r++){const a=r*1.257,l=a+1.257;e([0,.96,0],[Math.cos(a)*.075,.91,Math.sin(a)*.075],[Math.cos(l)*.075,.91,Math.sin(l)*.075],[1.3,1,.15])}const s=new ze;return s.setAttribute("position",new fe(i,3)),s.setAttribute("normal",new fe(i.map((r,a)=>a%3===1?1:0),3)),s.setAttribute("color",new fe(t,3)),s}function nu(i,t,e){const n=new wa,s=new On(10,24,16);n.add(new Te(s,sl(t,.5,1)));const r=new Te(new _r(9.5,24).rotateX(-Math.PI/2),new je({color:e}));r.position.y=-1.5;const a=new Te(new On(1.6),new je({color:new Ht(9,8.4,7.4)}));a.position.set(-3,6.5,4),n.add(r,a);const l=new dr(i),o=l.fromScene(n,.03);return l.dispose(),s.dispose(),o}const xs=class xs{constructor(t){at(this,"rt");at(this,"b",[]);at(this,"cam",new Qo(-1,1,1,-1,0,1));at(this,"q");at(this,"sc",new wa);at(this,"w",0);at(this,"h",0);at(this,"level",2);at(this,"down",new pn({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},px:{value:new dt},th:{value:1}},vertexShader:xs.V,fragmentShader:"uniform sampler2D m; uniform vec2 px; uniform float th; varying vec2 u; vec3 s(vec2 o){ return min(texture2D(m,u+o*px).rgb,vec3(6.)); } void main(){ vec3 c=(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.25; if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.92,1.7,l); } gl_FragColor=vec4(c,1.); }"}));at(this,"blur",new pn({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},d:{value:new dt}},vertexShader:xs.V,fragmentShader:"uniform sampler2D m; uniform vec2 d; varying vec2 u; void main(){ vec3 c=texture2D(m,u).rgb*.227; c+=(texture2D(m,u+d*1.385).rgb+texture2D(m,u-d*1.385).rgb)*.316; c+=(texture2D(m,u+d*3.23).rgb+texture2D(m,u-d*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }"}));at(this,"mix",new pn({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},b1:{value:null},b2:{value:null},k:{value:1}},vertexShader:xs.V,fragmentShader:`uniform sampler2D m,b1,b2; uniform float k; varying vec2 u; vec3 tone(vec3 c){ float p=max(c.r,max(c.g,c.b)); const float s=.76; if(p<s) return c; float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.15*(p-n)+1.); return mix(c,vec3(n),g); }
      void main(){ vec3 c=texture2D(m,u).rgb; if(k>0.) c+=(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.65)*k; c=tone(c); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(.86,1.05,smoothstep(.0,.3,l))); vec2 v=u-.5; c*=1.-dot(v,v)*.34; c=clamp(c,0.,1.); gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)),1.); }`}));this.gl=t,this.q=new Te(new hi(2,2),this.mix),this.q.frustumCulled=!1,this.sc.add(this.q)}set(t){if(t===this.level)return;this.level=t;const{w:e,h:n}=this;this.w=0,e&&this.size(e,n)}size(t,e){var a;if(t===this.w&&e===this.h)return;this.w=t,this.h=e,(a=this.rt)==null||a.dispose(),this.b.forEach(l=>l.dispose());const n=this.gl.extensions,s=n.has("EXT_color_buffer_float")||n.has("EXT_color_buffer_half_float")?1016:1009,r={type:s,depthBuffer:!1};this.rt=new bn(t,e,{type:s,samples:this.level>0?4:2}),this.b=[4,4,12,12].map(l=>new bn(Math.max(1,Math.round(t/l)),Math.max(1,Math.round(e/l)),r))}pass(t,e){this.q.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e){const n=this.gl;n.setRenderTarget(this.rt),n.render(t,e);const[s,r,a,l]=this.b,o=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;const c=(d,_=1)=>new dt(_/d.width,_/d.height),h=this.down.uniforms,p=this.blur.uniforms,f=this.mix.uniforms;if(this.level>0){h.m.value=this.rt.texture,h.px.value=c(this.rt),h.th.value=1,this.pass(this.down,s);const d=(_,v)=>{p.m.value=_.texture,p.d.value.set(1/_.width,0),this.pass(this.blur,v),p.m.value=v.texture,p.d.value.set(0,1/_.height),this.pass(this.blur,_)};d(s,r),h.m.value=s.texture,h.px.value=c(s),h.th.value=0,this.pass(this.down,a),d(a,l),d(a,l),f.b1.value=s.texture,f.b2.value=a.texture}f.k.value=this.level>0?.75:0,f.m.value=this.rt.texture,this.pass(this.mix,null),n.shadowMap.autoUpdate=o}};at(xs,"V","varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }");let Do=xs;const pt=i=>{const t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},qe=class qe{constructor(t){at(this,"pos",[]);at(this,"nor",[]);at(this,"col",[]);at(this,"uv",[]);at(this,"mid",[]);at(this,"idx",[]);this.path=t}get empty(){return!this.idx.length}add(t,e,n,s,r,a={}){const l=a.r??[0,0,0],o=typeof a.s=="number"?[a.s,a.s,a.s]:a.s??[1,1,1],c=qe.m.compose(qe.p.set(n,s,r),qe.q.setFromEuler(qe.e.set(l[0],l[1],l[2])),qe.s.set(o[0],o[1],o[2])),h=qe.n.getNormalMatrix(c),p=t.attributes.position,f=t.attributes.normal,d=this.pos.length/3,_=qe.c.set(e).multiplyScalar(a.shade??1),v=qe.v,m=a.m??mt.plain,g=a.g??.74,M=Math.max(.01,o[1]),T=_.r,x=_.g,y=_.b,b=t===A.box||t===A.rbox||t===A.soft,u=t.attributes.uv,S=!!u&&(t.type==="CylinderGeometry"||t.type==="ConeGeometry");for(let w=0;w<p.count;w++){if(v.fromBufferAttribute(p,w),a.n){const W=1+(pt(Math.round(v.x*50)*3.1+Math.round(v.y*50)*7.7+Math.round(v.z*50)*13.3+n)-.5)*a.n;v.multiplyScalar(W)}v.applyMatrix4(c);const E=v.x,C=v.y,L=v.z,N=g+(1-g)*Math.max(0,Math.min(1,(C-s)/M*.5+.5));v.fromBufferAttribute(f,w).applyMatrix3(h).normalize();const k=b?Math.abs(v.x)>.7?L:E:S&&Math.abs(v.y)<.7?u.getX(w)*6.283*o[0]:E+L*.25,U=b||S?Math.abs(v.y)>.7?L:C:C-L*.7;this.vert(E,C,L,v.x,v.y,v.z,T*N,x*N,y*N,k,U,9,m)}if(t.index)for(let w=0;w<t.index.count;w++)this.idx.push(d+t.index.getX(w));else for(let w=0;w<p.count;w++)this.idx.push(d+w)}vert(t,e,n,s,r,a,l,o,c,h,p,f,d){if(this.path){const _=this.path.at(t,n),v=Math.cos(_.a),m=Math.sin(_.a);this.pos.push(_.x,e,_.z),this.nor.push(s*v-a*m,r,s*m+a*v)}else this.pos.push(t,e,n),this.nor.push(s,r,a);this.col.push(l,o,c),this.uv.push(h,p,f),this.mid.push(d)}quad(t,e,n,s=1,r=0,a,l=!1){const o=this.pos.length/3,c=qe.c.set(n),h=c.r,p=c.g,f=c.b;t.forEach((d,_)=>{const v=typeof s=="number"?s:s[_],m=a==null?void 0:a[_];this.vert(d[0],d[1],d[2],e[0],e[1],e[2],h*v,p*v,f*v,m?m[0]:d[0],m?m[1]:d[2],m?m[2]:0,r)}),l?this.idx.push(o+1,o+2,o+3,o+1,o+3,o):this.idx.push(o,o+1,o+2,o,o+2,o+3)}mesh(t,e=!0,n=!0){const s=new ze,r=(l,o)=>new fe(l,o);s.setAttribute("position",r(this.pos,3)),s.setAttribute("normal",r(this.nor,3)),s.setAttribute("color",r(this.col,3)),s.setAttribute("aU",r(this.uv,3)),s.setAttribute("aM",r(this.mid,1)),s.setIndex(this.idx);const a=new Te(s,t);return a.castShadow=e,a.receiveShadow=n,a.userData.own=!0,a}};at(qe,"c",new Ht),at(qe,"v",new O),at(qe,"m",new Ee),at(qe,"n",new te),at(qe,"q",new yi),at(qe,"e",new Hn),at(qe,"p",new O),at(qe,"s",new O);let Pe=qe;const Io=(i,t=20)=>new Ra(i.map(([e,n])=>new dt(e,n)),t),A={box:new Xi(1,1,1),rbox:new pr(1,1,1,2,.12),soft:new pr(1,1,1,3,.3),ball:new On(1,16,12),hi:new On(1,28,20),tiny:new On(1,8,6),low:new ms(1,1),mid:new ms(1,2),blob:new ms(1,3),rock:new ms(1,0),cone:new ma(1,1,10),cyl:new Gn(1,1,1,18),pole:new Gn(1,1,1,8),octa:new Jo(1,0),tor:new Ms(1,.22,10,28),thin:new Ms(1,.1,8,28),arc:new Ms(1,.16,8,14,Math.PI),pyr:new ma(1,1,4),caps:new Ta(1,1,5,12),crys:new Gn(0,1,1,6).translate(0,.5,0),drop:Io([[0,1],[.12,.86],[.34,.55],[.52,.15],[.56,-.15],[.48,-.42],[.28,-.6],[0,-.66]]),shroom:Io([[0,.55],[.4,.5],[.78,.28],[1,-.04],[.94,-.14],[.6,-.08],[0,-.05]]),leaf:new On(1,10,6).scale(1,.12,.5)};for(const i of[A.blob,A.mid,A.low]){const t=i.attributes.position,e=i.attributes.normal;for(let n=0;n<t.count;n++){const s=new O().fromBufferAttribute(t,n).normalize();e.setXYZ(n,s.x,s.y,s.z)}}va({lip:4108351,moss:6265402,mossAmt:0},!1);const er=new Ca({vertexColors:!0,emissive:16777215,emissiveIntensity:.3}),$n=new je({vertexColors:!0}),Hc=new Map;function Z(i,t=0,e=0,n=.58){const s=[i,t,e,n].join();let r=Hc.get(s);return r||(r=Na(new Rs({color:i,roughness:n,metalness:e,emissive:t?i:0,emissiveIntensity:t})),Hc.set(s,r)),r}const Bn=(i=.12)=>Z(16758808,i,.75,.28),ys=(i,t=.25)=>Z(i,t,.1,.12);function F(i,t,e,n,s,r,a=1,l){const o=new Te(t,e);return o.position.set(n,s,r),typeof a=="number"?o.scale.setScalar(a):o.scale.set(...a),l&&o.rotation.set(...l),o.castShadow=!0,i.add(o),o}const ae=(i,t,e,n)=>{const s=new ie;return s.position.set(t,e,n),i.add(s),s};function Ue(i){const t=e=>{for(const s of[...e.children])s.isMesh||t(s);const n=new Map;for(const s of e.children){const r=s;if(r.isMesh&&!r.children.length&&!r.userData.keep&&!r.isInstancedMesh){const a=n.get(r.material)??[];a.push(r),n.set(r.material,a)}}for(const[s,r]of n)if(r.length>1){const a=r.map(o=>{o.updateMatrix();const c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(const h of Object.keys(c.attributes))h!=="position"&&h!=="normal"&&c.deleteAttribute(h);return c.applyMatrix4(o.matrix)}),l=new Te(wg(a),s);l.castShadow=r.some(o=>o.castShadow),l.receiveShadow=r[0].receiveShadow;for(const o of r)e.remove(o);e.add(l)}};return t(i),i}const Fa=(i,t,e,n,s,r=!1,a=3810328)=>{for(const l of[-1,1])F(i,A.ball,Z(16777215,.1,0,.25),l*n,t,e,[s,s*1.25,s*.55]),F(i,A.ball,Z(a,0,0,.2),l*n*.9,t-s*.06,e+s*.36,[s*.58,s*.78,s*.28]),F(i,A.ball,Z(789010,0,0,.15),l*n*.88,t-s*.06,e+s*.52,[s*.34,s*.5,s*.16]),F(i,A.tiny,Z(16777215,.8),l*n*.88+s*.16,t+s*.22,e+s*.62,s*.15),r&&F(i,A.caps,Z(2759214),l*n,t+s*1.05,e+s*.42,[s*.18,s*.75,s*.2],[0,0,Math.PI/2+l*.42])},hs=(i=.72)=>Na(new Rs({roughness:i}),.45);class iu{constructor(){at(this,"root",new ie);at(this,"tilt",ae(this.root,0,.62,0));at(this,"b",ae(this.tilt,0,-.62,0));at(this,"legL",ae(this.b,-.12,.37,0));at(this,"legR",ae(this.b,.12,.37,0));at(this,"armL",ae(this.b,-.24,.7,0));at(this,"armR",ae(this.b,.24,.7,0));at(this,"head",ae(this.b,0,.8,0));at(this,"tail",ae(this.b,-.1,.8,-.15));at(this,"tail2",ae(this.tail,0,-.03,-.3));at(this,"wings",ae(this.b,0,.68,-.32));at(this,"lids",[]);at(this,"tip");at(this,"prop");at(this,"hats",{});at(this,"own",{coat:hs(),belt:hs(.5),pants:hs(),cap:hs(.85),scarf:hs(.85),pack:hs()});at(this,"ph",0);at(this,"yaw",.9);at(this,"sq",1);at(this,"sc",1);at(this,"blink",0);at(this,"spin",0);const t=this.own,e=t.coat,n=Z(16762778,.06,0,.6),s=Z(8013096,0,0,.5),r=Z(3482396),a=t.cap,l=Z(7027231,0,0,.7),o=Z(16774106,0,0,.8),c=Z(16773590,.05,0,.95),h=Bn();F(this.b,new Ra([[0,0],[.21,0],[.255,.06],[.25,.2],[.225,.34],[.17,.44],[.09,.48],[0,.48]].map(([d,_])=>new dt(d,_)),22),e,0,.33,0,[1,1,.86]),F(this.b,A.tor,e,0,.36,0,[.232,.2,.2],[Math.PI/2,0,0]),F(this.b,A.tor,t.belt,0,.43,0,[.225,.195,.22],[Math.PI/2,0,0]),F(this.b,A.rbox,h,0,.43,.235,[.11,.09,.04]),F(this.b,A.rbox,c,0,.6,.205,[.03,.26,.02],[-.12,0,0]);for(const d of[-1,1])F(this.b,A.rbox,t.belt,d*.13,.52,.2,[.1,.08,.03],[-.1,d*.5,0]),F(this.b,A.caps,t.pack,d*.15,.66,.16,[.026,.085,.02],[-.3,0,d*.12]);F(this.b,A.soft,t.pack,0,.56,-.28,[.38,.4,.25]),F(this.b,A.soft,t.belt,0,.69,-.3,[.36,.16,.27]),F(this.b,A.rbox,h,0,.61,-.435,[.07,.07,.03]);for(const d of[-1,1])F(this.b,A.soft,t.pack,d*.21,.5,-.27,[.1,.2,.17]);F(this.b,A.cyl,Z(15320186,0,0,.9),0,.82,-.28,[.085,.42,.085],[0,0,Math.PI/2]);for(const d of[-1,1])F(this.b,A.tor,t.belt,d*.12,.82,-.28,[.088,.088,.1],[0,Math.PI/2,0]),F(this.b,A.thin,Z(12159573),d*.21,.82,-.28,[.05,.05,.1],[0,Math.PI/2,0]);F(this.b,A.caps,Z(10117687),.23,.6,-.35,[.018,.15,.018],[0,0,-.12]),F(this.b,A.cone,Z(13621478,0,.8,.3),.3,.8,-.35,[.03,.2,.03],[0,0,-1.4]);for(const d of[this.legL,this.legR]){F(d,A.caps,t.pants,0,-.1,0,[.095,.14,.095]),F(d,A.tor,c,0,-.2,0,[.085,.085,.12],[Math.PI/2,0,0]),F(d,A.caps,s,0,-.26,.05,[.095,.1,.085],[Math.PI/2,0,0]),F(d,A.cyl,s,0,-.23,0,[.088,.1,.088]),F(d,A.soft,r,0,-.335,.05,[.2,.055,.32]);for(const _ of[0,1])F(d,A.caps,c,0,-.2-_*.03,.1+_*.03,[.01,.07,.01],[0,0,Math.PI/2])}for(const[d,_]of[this.armL,this.armR].entries()){const v=d?1:-1;F(_,A.ball,e,0,0,0,.095),F(_,A.caps,e,0,-.12,0,[.072,.13,.072]),F(_,A.tor,o,0,-.22,0,[.066,.066,.12],[Math.PI/2,0,0]),F(_,A.ball,o,0,-.3,0,[.085,.1,.09]),F(_,A.ball,o,-v*.055,-.27,.06,[.032,.055,.035])}F(this.head,A.hi,n,0,.25,0,[.32,.3,.3]),F(this.head,A.hi,n,0,.17,.07,[.25,.19,.23]),F(this.head,A.ball,Z(16757124,.08,0,.5),0,.215,.31,[.052,.046,.045]);for(const[d,_,v,m]of[[-.2,.37,.19,.1],[-.09,.4,.25,.09],[.05,.4,.25,.085],[.18,.37,.2,.095],[.29,.27,.02,.1],[-.29,.27,.02,.1],[0,.3,-.24,.2],[-.17,.22,-.21,.15],[.17,.22,-.21,.15]])F(this.head,A.ball,l,d,_,v,[m,m*1.1,m*.8]);for(const d of[-1,1]){F(this.head,A.ball,Z(16777215,.12,0,.2),d*.118,.27,.243,[.066,.088,.05]),F(this.head,A.ball,Z(3047352,.1,0,.15),d*.112,.262,.272,[.046,.064,.032]),F(this.head,A.ball,Z(1183e3,0,0,.1),d*.11,.262,.288,[.028,.044,.022]),F(this.head,A.tiny,Z(16777215,.9),d*.11+.017,.287,.303,.014),F(this.head,A.tiny,Z(16777215,.6),d*.11-.014,.243,.305,.007);const _=F(this.head,A.ball,n,d*.118,.27,.247,[.07,.092,.054]);_.userData.keep=!0,this.lids.push(_),F(this.head,A.caps,l,d*.125,.372,.268,[.013,.06,.012],[0,0,Math.PI/2-d*.18]),F(this.head,A.ball,Z(16748408,.1),d*.205,.17,.215,[.05,.032,.02]),F(this.head,A.ball,n,d*.315,.23,0,[.05,.078,.055]),F(this.head,A.ball,Z(15771004),d*.335,.23,.015,[.028,.048,.035])}F(this.head,A.arc,Z(8007466),0,.155,.282,[.062,.045,.06],[-.25,0,Math.PI]);const p=d=>this.hats[d]=ae(this.head,0,0,0);let f=p("cap");for(let d=0;d<18;d++){const _=d/18*Math.PI*2;F(f,A.caps,c,Math.cos(_)*.285,.4,Math.sin(_)*.275-.01,[.048,.055,.05])}F(f,A.hi,a,0,.43,-.01,[.292,.25,.282]);for(let d=0;d<3;d++)F(f,A.thin,a,0,.47+d*.06,-.01,[.285-d*.035,.275-d*.035,.14],[Math.PI/2,0,0]);this.tip=ae(f,0,.6,-.03),F(this.tip,A.hi,a,0,0,0,[.17,.14,.17]),F(this.tip,A.hi,a,0,.1,-.05,[.115,.12,.115]),F(this.tip,A.hi,a,0,.18,-.13,[.075,.08,.095]);for(let d=0;d<9;d++){const _=new O(pt(d)-.5,pt(d+20)-.5,pt(d+40)-.5).normalize();F(this.tip,A.ball,c,_.x*.05,.2+_.y*.05,-.25+_.z*.05,.062)}f=p("party"),F(f,A.cone,Z(16736200),0,.72,-.02,[.19,.5,.19]);for(let d=0;d<3;d++)F(f,A.tor,d%2?c:Z(16769357),0,.54+d*.13,-.02,[.17-d*.045,.17-d*.045,.12],[Math.PI/2,0,0]);for(let d=0;d<6;d++)F(f,A.octa,Z(16769357,.6),Math.cos(d)*.05,1+Math.sin(d*2)*.04,-.02+Math.sin(d)*.05,.05);f=p("katze"),F(f,A.arc,Z(2761779),0,.28,0,[.33,.34,.2]);for(const d of[-1,1])F(f,A.cone,Z(2761779),d*.2,.65,0,[.12,.24,.07],[0,0,-d*.25]),F(f,A.cone,Z(16752576,.1),d*.198,.63,.04,[.07,.16,.05],[0,0,-d*.25]);f=p("prop"),F(f,A.hi,a,0,.41,0,[.3,.24,.29]);for(let d=0;d<6;d++)F(f,A.thin,d%2?c:h,0,.4,0,[.303,.25,.1],[0,d*.52,0]);F(f,A.cyl,c,0,.39,.22,[.2,.03,.2]),F(f,A.cyl,h,0,.69,0,[.02,.16,.02]),this.prop=ae(f,0,.78,0);for(const d of[-1,1])F(this.prop,A.rbox,Z(d>0?4172287:16769357),d*.17,0,0,[.32,.025,.09],[d*.3,0,0]);f=p("horn"),F(f,A.tor,Z(13232383,0,.5,.3),0,.4,0,[.27,.27,.3],[Math.PI/2,0,0]),F(f,A.hi,Z(8369894,0,.6,.3),0,.41,0,[.29,.22,.28]),F(f,A.thin,Z(13232383,0,.5,.3),0,.4,0,[.295,.235,.3],[0,Math.PI/2,0]);for(const d of[-1,1])F(f,A.cone,ys(15334399),d*.34,.52,0,[.08,.3,.08],[0,0,-d*1]),F(f,A.cone,ys(15334399),d*.46,.7,0,[.055,.28,.055],[0,0,-d*.1]);f=p("krone"),F(f,A.cyl,Bn(.2),0,.53,0,[.24,.12,.24]),F(f,A.tor,Z(12726090),0,.47,0,[.23,.23,.2],[Math.PI/2,0,0]);for(let d=0;d<6;d++){const _=d*1.047;F(f,A.pyr,Bn(.2),Math.cos(_)*.2,.65,Math.sin(_)*.2,[.075,.2,.075]),F(f,A.ball,Bn(.3),Math.cos(_)*.2,.76,Math.sin(_)*.2,.03),F(f,A.ball,ys([16727390,4172287,5163850][d%3],.5),Math.cos(_)*.245,.53,Math.sin(_)*.245,.04)}this.dress("std","cap"),F(this.b,A.tor,t.scarf,0,.79,0,[.185,.175,.3],[Math.PI/2,0,0]),F(this.b,A.tor,t.scarf,0,.83,.01,[.165,.155,.22],[Math.PI/2-.1,0,0]),F(this.b,A.ball,t.scarf,-.1,.79,-.17,[.07,.075,.06]),F(this.tail,A.soft,t.scarf,0,-.02,-.16,[.13,.045,.34]),F(this.tail2,A.soft,t.scarf,0,0,-.14,[.12,.04,.3]);for(let d=0;d<4;d++)F(this.tail2,A.caps,c,-.045+d*.03,0,-.3,[.01,.05,.01],[Math.PI/2,0,0]);for(const d of[-1,1]){const _=ae(this.wings,d*.08,0,0);for(let v=0;v<4;v++)F(_,A.ball,Z(16055295,.25),d*(.2+v*.04),.12-v*.1,-.03-v*.01,[.29-v*.045,.062,.035],[0,0,d*(.55-v*.28)]),F(_,A.ball,Z(10477823,.3),d*(.3+v*.03),.15-v*.11,-.02-v*.01,[.14-v*.02,.04,.03],[0,0,d*(.55-v*.28)])}Ue(this.root)}dress(t,e){const n=Lo.find(r=>r.id===t)??Lo[0];for(const r of["coat","belt","pants","cap","scarf","pack"])this.own[r].color.set(n[r]);const s=this.hats[e]?e:"cap";for(const r in this.hats)this.hats[r].visible=r===s}squash(t){this.sq=t}flip(){this.spin=Math.PI*2}update(t,e,n){const s=x=>1-Math.exp(-x*e),r=Math.hypot(t.vx,t.vz),a=Math.min(1,r/8);let l=t.dir,o=0,c=0,h=0,p=.15,f=-.15,d=.16,_=0;if(this.ph+=r*e*2.1,t.win)l=0,p=f=0,d=2.6+Math.sin(n*9)*.25,_=Math.abs(Math.sin(n*6))*.18;else if(t.dead)l=0,d=2.4,c=.4,h=-.4;else if(t.wall)p=f=-2.4,c=-.9,h=-.2;else if(t.dash>0)o=1.2,p=f=-2.9,c=.3,h=.1;else if(t.pound)o=t.pound<9?t.pound*.78:0,c=h=-1.5,p=f=-.8;else if(!t.onG)t.glide?(d=1.5+Math.sin(n*14)*.12,o=.35,c=.35,h=.15):t.vy>0?(p=-2.7,f=.7,c=-1,h=.5,o=.08):(d=1.3,c=.45,h=-.55,p=f=-.5);else if(a>.05){const x=Math.sin(this.ph);c=x*1.05*a,h=-c,p=-x*1.1*a,f=-p,o=.18*a,_=Math.abs(Math.cos(this.ph))*.07*a}else _=Math.sin(n*2.4)*.012,p=f=Math.sin(n*2.4)*.05;const v=s(22),m=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=m*s(17),this.spin=t.onG||t.wall||t.dash>0||t.dead?0:Math.max(0,this.spin-e*17),this.tilt.rotation.order="YXZ",this.tilt.rotation.y=this.yaw;const g=t.pound&&t.pound<9?o:Xu.lerp(this.b.userData.t??0,o,v);this.b.userData.t=g>1.5?0:g,this.tilt.rotation.x=g-this.spin,this.tilt.rotation.z=a>.3&&t.onG?-m*.22:0,this.legL.rotation.x+=(c-this.legL.rotation.x)*v,this.legR.rotation.x+=(h-this.legR.rotation.x)*v,this.armL.rotation.x+=(p-this.armL.rotation.x)*v,this.armR.rotation.x+=(f-this.armR.rotation.x)*v,this.armL.rotation.z+=(-d-this.armL.rotation.z)*v,this.armR.rotation.z+=(d-this.armR.rotation.z)*v,this.head.rotation.x=-g*.6+(t.vy>3?-.15:0),this.head.rotation.y=Math.max(-.5,Math.min(.5,m*.4));const M=Math.min(1,Math.hypot(r,t.vy)/10);this.tail.rotation.x=.95-M*.85-Math.max(-.6,Math.min(.6,t.vy*.05))+Math.sin(n*(6+M*14))*.1,this.tail2.rotation.x=Math.sin(n*(6+M*14)-1)*.22+(1-M)*.25,this.tip.rotation.x=-.15-M*.25+Math.max(-.5,Math.min(.5,t.vy*.03))+Math.sin(n*3+this.ph)*.06,this.tip.rotation.z=Math.sin(this.ph)*.12*a,this.wings.visible=t.pow===2;const T=t.glide?Math.sin(n*26)*.5:Math.sin(n*4)*.12;this.wings.children[0].rotation.z=-T,this.wings.children[1].rotation.z=T,this.prop.rotation.y+=e*(3+M*30),this.blink-=e,this.blink<-.12&&(this.blink=1.5+Math.random()*3);for(const x of this.lids)x.visible=this.blink<0;this.sq+=(1-this.sq)*s(13),this.sc+=((t.pow?1.2:1.02)-this.sc)*s(9),this.b.position.y=-.62+_,this.root.scale.set(this.sc/Math.sqrt(this.sq),this.sc*this.sq,this.sc/Math.sqrt(this.sq)),this.root.visible=!(t.inv>0&&Math.floor(n*18)%2===0)}}const su=(i,t,e=.1,n=.2)=>[-1,1].map(s=>{const r=ae(i,s*n,e,.06);return F(r,A.caps,Z(t,0,0,.45),0,0,0,[.12,.12,.1],[Math.PI/2,0,0]),F(r,A.soft,Z(2759718),0,-.08,0,[.25,.05,.36]),r}),qi=(i,t,e)=>{if(Math.abs(t.vx)+Math.abs(t.vz)<1e-4)return i;const n=Math.atan2(t.vx,t.vz);return i+Math.atan2(Math.sin(n-i),Math.cos(n-i))*Math.min(1,e)};function Lg(){const i=new ie,t=ae(i,0,0,0),e=Z(11879887,0,0,.42);F(t,A.drop,e,0,.5,0,[.84,.62,.8],[Math.PI,0,0]),F(t,A.hi,e,0,.6,0,[.45,.34,.42]),F(t,A.hi,Z(16179450,.05),0,.33,.06,[.38,.26,.36]);for(let a=0;a<3;a++)F(t,A.thin,Z(9056163),0,.74+a*.06,0,[.36-a*.09,.34-a*.09,.16],[Math.PI/2,0,0]);F(t,A.cone,Z(16179450),0,.1,-.1,[.05,.22,.05],[2.4,0,0]);const n=ae(t,0,.9,0);for(let a=0;a<6;a++){const l=a*1.047;F(n,A.leaf,Z(a%2?4173380:7658840,.04),Math.cos(l)*.13,.17,Math.sin(l)*.13,[.24,.3,.22],[0,-l,.95])}Fa(t,.56,.36,.155,.11,!0,8003359),F(t,A.arc,Z(4002888),0,.33,.425,[.1,.07,.1]);for(const a of[-1,1])F(t,A.cone,Z(16777215),a*.06,.36,.45,[.022,.05,.02],[Math.PI,0,0]);const s=su(i,8009104);let r=0;return Ue(i),{root:i,tick(a,l,o){r=qi(r,l,o*9),i.rotation.y=r;const c=Math.sin(a*11);t.rotation.z=c*.1,t.position.y=Math.abs(c)*.05,n.rotation.z=-c*.25,s[0].position.z=.06+c*.17,s[1].position.z=.06-c*.17,s[0].position.y=.1+Math.max(0,Math.cos(a*11))*.08,s[1].position.y=.1+Math.max(0,-Math.cos(a*11))*.08}}}function Dg(){const i=new ie,t=ae(i,0,.44,0);F(t,A.hi,Z(3362975,0,0,.4),0,0,0,[.42,.38,.4]),F(t,A.hi,Z(14673663),0,-.08,.07,[.36,.27,.35]);for(let s=0;s<30;s++){const r=1-s/29*1.2,a=Math.sqrt(Math.max(0,1-r*r)),l=s*2.4,o=new O(Math.cos(l)*a,r,Math.sin(l)*a);if(o.z>.5&&o.y<.5)continue;const c=new O(o.x*.4,o.y*.36,o.z*.38),h=new yi().setFromUnitVectors(new O(0,1,0),o.clone().normalize());F(t,A.cone,Z(16731983,.1,0,.3),c.x*1.2,c.y*1.2,c.z*1.2,[.085,.26,.085]).quaternion.copy(h),F(t,A.cone,Z(16771544,.15),c.x*1.48,c.y*1.48,c.z*1.48,[.04,.12,.04]).quaternion.copy(h)}Fa(t,.06,.36,.14,.1,!0,12089872),F(t,A.arc,Z(1780316),0,-.13,.4,[.08,.05,.08]);const e=su(i,2241390);let n=0;return Ue(i),{root:i,tick(s,r,a){n=qi(n,r,a*9),i.rotation.y=n;const l=Math.sin(s*9);t.rotation.z=l*.07,t.scale.setScalar(1+Math.sin(s*3)*.03),e[0].position.z=.06+l*.14,e[1].position.z=.06-l*.14}}}function Ig(){const i=new ie,t=ae(i,0,.42,0),e=Z(16760878,.05,0,.6),n=Z(3351866,0,0,.6);F(t,A.hi,e,0,0,0,[.42,.38,.46]),F(t,A.hi,n,0,0,-.13,[.428,.388,.13]),F(t,A.hi,n,0,0,-.36,[.27,.25,.1]),F(t,A.cone,Z(16773590),0,0,-.54,[.06,.2,.06],[-Math.PI/2,0,0]);for(let l=0;l<14;l++){const o=l*.449;F(t,A.ball,Z(16773316),Math.cos(o)*.3,Math.sin(o)*.27,.16,.11)}F(t,A.hi,e,0,.02,.26,[.32,.3,.24]),Fa(t,.08,.42,.13,.1,!0),F(t,A.arc,Z(5910288),0,-.1,.485,[.06,.04,.06]);for(const l of[-1,1]){F(t,A.caps,n,l*.12,.36,.3,[.014,.14,.014],[.5,0,-l*.4]),F(t,A.ball,n,l*.17,.46,.36,.04);for(let o=0;o<2;o++)F(t,A.caps,n,l*.14,-.36,.08-o*.2,[.022,.09,.022],[.3,0,l*.3])}const s=new Rs({color:15268095,transparent:!0,opacity:.62,roughness:.1,side:2,emissive:10475775,emissiveIntensity:.25}),r=[-1,1].map(l=>{const o=ae(t,l*.18,.3,-.05);return F(o,A.leaf,s,l*.32,.06,0,[.36,.25,.44],[0,l*.3,0]).castShadow=!1,F(o,A.leaf,s,l*.22,.04,-.2,[.24,.2,.32],[0,l*.8,0]).castShadow=!1,o});let a=0;return Ue(i),{root:i,tick(l,o,c){a=qi(a,o,c*6),i.rotation.y=a;const h=Math.sin(l*45)*.6;r[0].rotation.z=-h-.3,r[1].rotation.z=h+.3,t.rotation.z=Math.sin(l*3)*.1}}}function Ng(){const i=new ie,t=ae(i,0,0,0),e=Z(3983448,0,0,.3),n=Z(2330949,0,0,.35);F(t,A.hi,e,0,.38,0,[.46,.38,.42]),F(t,A.hi,Z(14875060,.05,0,.5),0,.29,.09,[.37,.28,.36]);for(let a=0;a<7;a++){const l=a*2.4,o=.15+a%3*.1;F(t,A.ball,n,Math.cos(l)*o,.7-o*.35,-.08+Math.sin(l)*o-.06,[.07,.035,.07])}for(const a of[-1,1]){F(t,A.ball,e,a*.2,.73,.1,.16),F(t,A.ball,Z(16777215,.1,0,.2),a*.2,.76,.17,.125),F(t,A.ball,Z(15245850,.2,0,.2),a*.195,.77,.245,[.075,.085,.05]),F(t,A.ball,Z(1183e3,0,0,.1),a*.19,.77,.275,[.05,.028,.03]),F(t,A.tiny,Z(16777215,.9),a*.19+.03,.8,.29,.018),F(t,A.hi,n,a*.4,.17,-.04,[.15,.15,.26]),F(t,A.ball,e,a*.36,.05,.22,[.14,.05,.2]);for(let l=-1;l<=1;l++)F(t,A.ball,e,a*.36+l*.07,.04,.4,[.045,.04,.07]);F(t,A.ball,Z(16752518,.1),a*.28,.43,.3,[.06,.04,.03])}F(t,A.arc,Z(1529130),0,.47,.375,[.22,.09,.14],[.15,0,Math.PI]);let s=1,r=0;return Ue(i),{root:i,tick(a,l,o){const c=l.st===1?1.18:l.t>36?.68:1+Math.sin(a*5)*.03;s+=(c-s)*Math.min(1,o*14),t.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s)),l.st===1&&(r=qi(r,l,o*9)),i.rotation.y=r}}}function Fg(){const i=new ie,t=ae(i,0,.36,0),e=Z(5934795,0,0,.3),n=Z(15398143,.05,0,.45);F(t,A.hi,e,0,0,-.08,[.37,.34,.57]),F(t,A.hi,n,0,-.09,.03,[.32,.28,.5]);for(let o=0;o<6;o++)F(t,A.ball,Z(4157352),(pt(o)-.5)*.36,.27-Math.abs(pt(o)-.5)*.12,-.35+o*.08,[.05,.02,.05]);const s=ae(t,0,.2,.36);F(s,A.hi,e,0,0,0,.29);for(const o of[-1,1])F(s,A.ball,n,o*.065,-.07,.23,[.1,.085,.09]);F(s,A.ball,Z(1709606,0,0,.15),0,0,.31,[.06,.045,.045]),Fa(s,.09,.2,.125,.08,!0);for(const o of[-1,1])for(let c=0;c<3;c++)F(s,A.caps,Z(16777215),o*.2,-.06-c*.03,.24,[.006,.12,.006],[0,0,Math.PI/2+o*(c-1)*.2]);F(t,A.tor,Z(14693962,0,0,.9),0,.1,.24,[.26,.26,.32],[.5,0,0]),F(t,A.soft,Z(14693962,0,0,.9),.2,.16,.02,[.11,.05,.36],[.2,.5,0]);const r=[-1,1].map(o=>{const c=ae(t,o*.28,-.16,.12);return F(c,A.ball,e,o*.14,-.04,0,[.2,.045,.12],[0,o*.4,o*-.3]),c});for(const o of[-1,1])F(t,A.ball,e,o*.13,-.04,-.68,[.12,.045,.2],[0,-o*.5,0]);let a=0,l=0;return Ue(i),{root:i,tick(o,c,h){const p=Math.min(1,h*10);a=qi(a,c,h*10),i.rotation.y=a,l+=((c.st===1?-.55:c.st===2?.06:-.12)-l)*p,t.rotation.x=l,s.rotation.x=-l*.8,t.position.y=.36+(c.st===1?.12+Math.abs(Math.sin(o*16))*.06:0),t.rotation.z=c.st===2?Math.sin(o*22)*.05:Math.sin(o*2.5)*.03,r.forEach((f,d)=>{f.rotation.z=(d?1:-1)*(c.st===1?Math.abs(Math.sin(o*16))*.7:c.st===2?-.5:.1)})}}}function Ug(i=!1){const t=new ie,e=ae(t,0,0,0),n=Z(i?8369375:8423341,0,0,i?.3:.8),s=Z(i?12576507:10989524,0,0,i?.25:.7),r=Z(i?5079733:5659776,0,0,.8);F(e,A.rbox,n,0,1,0,[1.62,1.62,1.62]);for(const l of[-1,1])for(const o of[0,1])for(const c of[-1,1])F(e,A.rbox,s,l*.68,.34+o*1.34,c*.68,[.42,.42,.42]);for(const l of[-1,1])for(const o of[-1,1])F(e,A.cyl,r,l*.82,1,o*.55,[.05,.04,.05],[0,0,Math.PI/2]);for(let l=-1;l<=1;l++)for(let o=-1;o<=1;o++)F(e,A.cone,Z(i?15137535:14936315,.05,.3,.3),l*.48,.1,o*.48,[.16,.34,.16],[Math.PI,0,0]);F(e,A.rbox,r,0,1.42,.84,[1.1,.2,.1]),F(e,A.rbox,r,0,1.86,0,[.7,.16,.7]),F(e,A.thin,Z(10133688,0,.8,.4),0,2.02,0,[.2,.2,.4]);const a=new je({color:16765503});for(const l of[-1,1])F(e,A.rbox,r,l*.34,1.13,.81,[.44,.32,.08]),F(e,A.box,a,l*.34,1.13,.86,[.32,.15,.05],[0,0,l*.35]);F(e,A.rbox,r,0,.7,.81,[1,.32,.08]);for(let l=0;l<5;l++)F(e,A.cone,Z(16052706),-.36+l*.18,.72,.86,[.07,.17,.04],[l%2?0:Math.PI,0,0]);return Ue(t),{root:t,tick(l,o){e.position.x=o.st===1?Math.sin(l*70)*.06:0,o.st===1||o.st===2?a.color.setRGB(3,.5,.3):o.st===0?a.color.setRGB(1.5,1,.2):a.color.set(7171968)}}}function zg(){const i=new ie,t=ae(i,0,0,0),e=ys(11135231,.3);F(t,A.cone,e,0,.8,0,[.28,1.6,.28],[Math.PI,0,0]);for(const[n,s,r]of[[.17,.1,1],[-.16,.08,.8],[.02,-.18,.9]])F(t,A.cone,ys(14875391,.3),n,1.6-r/2,s,[.13,r,.13],[Math.PI,0,0]);return F(t,A.rock,Z(15005439),0,1.62,0,[.42,.18,.42]),Ue(i),{root:i,tick(n,s){t.position.x=s.st===1?Math.sin(n*75)*.07:0}}}const ru=(i,t,e)=>{const n=ae(i,0,t,0);for(let s=0;s<5;s++)F(n,No,Z(16767050,1.1),Math.cos(s*1.257)*e,0,Math.sin(s*1.257)*e,.36,[0,-s*1.257,0]);return n};function Og(){const i=new ie,t=ae(i,0,0,0),e=Z(9795688,0,0,.9),n=Z(7362897,0,0,.9),s=Z(7313982,0,0,.95),r=new je({color:16742954}),a=(v,m,g,M,T,x,y)=>F(v,A.rock,m,g,M,T,x,[pt(y)*3,pt(y+5)*3,pt(y+9)*3]);F(t,A.low,r,0,1.22,0,[1.08,.95,.86]);for(let v=0;v<26;v++){const m=1-(v+.5)/26*2,g=Math.sqrt(1-m*m),M=v*2.4;a(t,v%3?e:n,Math.cos(M)*g*1,1.25+m*.88,Math.sin(M)*g*.8,[.42,.38,.38],v)}for(let v=0;v<6;v++)F(t,A.ball,s,Math.cos(v*1.1)*.75,1.95+pt(v)*.12,Math.sin(v*1.1)*.55,[.34,.12,.28]);const l=ae(t,0,2.1,.15);F(l,A.low,n,0,.1,0,[.8,.58,.7]);for(let v=0;v<9;v++)a(l,v%2?e:n,Math.cos(v*.7)*.62,.1+Math.sin(v*2)*.3,Math.sin(v*.7)*.5-.08,[.3,.28,.28],v+40);const o=[-1,1].map(v=>{F(l,A.ball,Z(2824730),v*.32,.12,.6,[.23,.18,.1]);const m=F(l,A.ball,r,v*.32,.12,.67,[.15,.12,.07]);return m.userData.keep=!0,m});for(const v of[-1,1])F(l,A.rbox,n,v*.33,.34,.64,[.5,.17,.24],[0,0,v*.4]);F(l,A.rbox,Z(2824730),0,-.22,.62,[.62,.18,.12]);for(let v=0;v<5;v++)F(l,A.pyr,Z(15852232),-.22+v*.11,-.2,.68,[.06,.13,.05],[v%2?0:Math.PI,0,0]);const c=ae(l,0,.45,0);for(let v=0;v<9;v++){const m=(v%3-1)*.42,g=(Math.floor(v/3)-1)*.36;F(c,A.cone,Z(16769986,.1,0,.4),m,.28,g,[.14,.72,.14],[g*.5,0,-m*.5])}const h=[-1,1].map(v=>{const m=ae(t,v*1.2,1.65,0);for(let g=0;g<4;g++)a(m,g%2?e:n,v*.1,-.1-g*.24,.1,[.34,.3,.34],g+60);F(m,A.low,r,v*.15,-1.05,.2,.4);for(let g=0;g<7;g++)a(m,e,v*.15+Math.cos(g*.9)*.28,-1.05+(g%3-1)*.24,.2+Math.sin(g*.9)*.28,[.27,.26,.27],g+70);return m}),p=[-1,1].map(v=>{const m=ae(t,v*.55,.28,0);return F(m,A.rbox,n,0,0,0,[.7,.6,.85]),F(m,A.rbox,e,0,-.16,.12,[.78,.26,.95]),m}),f=ru(l,.95,.9);let d=0,_=1;return Ue(i),{root:i,tick(v,m,g){const M=Math.min(1,g*10),T=m.st===4;(m.st===1||m.st===2)&&(d=qi(d,m,M*.6)),i.rotation.y=d,c.scale.y+=((T||m.st===5||m.st===9?.02:1)-c.scale.y)*M,c.visible=c.scale.y>.06,f.visible=T,f.rotation.y=v*5;const x=m.st===2?.74:m.st===3?1.12:T?.9:m.st===5?.7:m.st===9?Math.max(.05,1-m.t/70):1;_+=(x-_)*M;const y=1/Math.sqrt(Math.max(.3,_));t.scale.set(y,_,y);const b=m.st===1?Math.sin(v*8):0;t.rotation.z=b*.06+(T?Math.sin(v*4)*.06:0),p[0].position.y=.28+Math.max(0,b)*.25,p[1].position.y=.28+Math.max(0,-b)*.25,h.forEach((S,w)=>{S.rotation.x+=((m.st===3?-2.6:T?.25:b*(w?.5:-.5))-S.rotation.x)*M}),l.rotation.z=T?Math.sin(v*5)*.2:0;const u=1.6+Math.sin(v*5)*.4;m.st===5||m.st===9?r.color.setRGB(3,3,3):T?r.color.set(8014394):m.st===2?r.color.setRGB(4,.5,.2):r.color.setRGB(u*1.3,u*.42,u*.08);for(const S of o)S.scale.y=T?.03:.12}}}function Bg(){const i=new ie,t=ae(i,0,0,0),e=Z(15923199,.04,0,.95),n=Z(13623282,0,0,.95),s=Z(4679839,0,0,.6),r=ys(9430783,.7),a=Z(14204300,0,0,.5),l=Z(11111004,0,0,.6);F(t,A.hi,n,0,1.22,-.25,[.88,.82,1.18]);for(let g=0;g<46;g++){const M=1-(g+.5)/46*1.75,T=Math.sqrt(Math.max(0,1-M*M)),x=g*2.4;F(t,A.ball,g%3?e:n,Math.cos(x)*T*.84,1.24+M*.78,-.25+Math.sin(x)*T*1.12,.29+pt(g)*.07)}F(t,A.ball,e,0,1.4,-1.5,.22);const o=[[-.5,.5],[.5,.5],[-.5,-.95],[.5,-.95]].map(([g,M])=>{const T=ae(t,g,.8,M);return F(T,A.caps,s,0,-.3,0,[.17,.5,.17]),F(T,A.ball,e,0,-.05,0,.28),F(T,A.rbox,Z(2504284,0,0,.3),0,-.7,.04,[.42,.22,.48]),F(T,A.box,Z(1055280),0,-.68,.29,[.03,.2,.02]),T}),c=ae(t,0,1.7,.95);F(c,A.hi,s,0,0,.15,[.5,.54,.6]),F(c,A.hi,Z(8824794,0,0,.5),0,-.22,.55,[.34,.28,.34]);for(const g of[-1,1])F(c,A.ball,Z(1713216),g*.12,-.18,.87,[.05,.07,.03]),F(c,A.leaf,s,g*.62,.12,0,[.3,.5,.3],[0,0,-g*.5]);F(c,A.arc,Z(1713216),0,-.36,.84,[.13,.06,.1]);for(let g=0;g<9;g++)F(c,A.ball,e,Math.cos(g*.7)*.3,.45+Math.sin(g*2)*.06,-.02+Math.sin(g*.7)*.25,.2);const h=new je({color:10483455}),p=[-1,1].map(g=>{F(c,A.ball,Z(1450042),g*.27,.13,.59,[.17,.15,.1]);const M=F(c,A.ball,h,g*.28,.14,.66,[.11,.09,.06]);return M.userData.keep=!0,M});for(const g of[-1,1])F(c,A.rbox,s,g*.28,.31,.62,[.4,.13,.18],[0,0,g*.4]);for(const g of[-1,1])for(let M=0;M<17;M++){const T=-.6+M*.3,x=.56-M*.021;F(c,M>13?A.cone:A.ball,M>12?r:M%2?l:a,g*(.6+M*.025),.3-Math.sin(T)*x,.25-Math.cos(T)*x,M>13?[.11,.2,.11]:(.27-M*.011)*(M%2?.93:1))}const f=ae(t,0,2,-.2);for(let g=0;g<7;g++)F(f,A.crys,r,(g%2-.5)*.55,-.05,.75-g*.32,[.15,.85+g%3*.15,.15],[-.15,g,(g%2-.5)*-.6]);const d=ru(c,.95,.85);let _=0,v=1,m=0;return Ue(i),{root:i,tick(g,M,T){const x=Math.min(1,T*10),y=M.st===4;M.st!==9&&M.st!==4&&(_=qi(_,M,x)),i.rotation.y=_,f.scale.y+=((y||M.st===5||M.st===9?.02:1)-f.scale.y)*x,f.visible=f.scale.y>.06,d.visible=y,d.rotation.y=g*5;const b=M.st===1&&M.t>25?.86:M.st===3?1.1:y?.9:M.st===5?.7:M.st===6?.8:M.st===9?Math.max(.05,1-M.t/70):1;v+=(b-v)*x;const u=1/Math.sqrt(Math.max(.3,v));t.scale.set(u,v,u),m+=((M.st===1?.35:M.st===2?.75:y?.5:0)-m)*x,c.rotation.x=m,c.rotation.z=y?Math.sin(g*5)*.2:0,t.rotation.z=y?Math.sin(g*4)*.05:0,o.forEach((S,w)=>{S.rotation.x=M.st===2?Math.sin(g*24+(w%3?0:3.1))*.8:M.st===1&&w===1?Math.max(0,Math.sin(g*13))*-.9:M.st===3?w<2?-.8:.8:0}),M.st===2||M.st===1&&M.t>25?h.color.setRGB(4,.6,.4):h.color.setRGB(.8,2,2.2);for(const S of p)S.scale.y=y?.025:.09}}}const Gg=(()=>{let i;return()=>{if(!i){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,255,255,.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),i=new qo(t)}return i}})();function Si(i,t,e,n=.6,s=0){const r=new pf(new ah({map:Gg(),color:t,transparent:!0,opacity:n,depthWrite:!1,blending:2}));return r.scale.setScalar(e),r.position.y=s,i.add(r),r}let _o=null;const kg=()=>{if(_o)return _o;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.62,"rgba(255,255,255,.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),_o=new qo(i)};function Hg(){const i=new Te(new hi(1,1).rotateX(-Math.PI/2),new je({map:kg(),color:397340,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return i.renderOrder=3,i}const rl=i=>{let t=null;return()=>(t||(t=new ie,i(t),Ue(t)),t.clone())},Vg=rl(i=>{const t=Z(16759578,.16,.7,.25);F(i,new Ms(.29,.055,8,24),t,0,0,0),F(i,A.cyl,t,0,0,0,[.28,.07,.28],[Math.PI/2,0,0]),F(i,A.octa,Z(16773280,.45,.5,.25),0,0,0,[.12,.18,.075]),i.traverse(e=>{e.castShadow=!1})}),Wg=(i,t)=>{const e=new xh;for(let n=0;n<10;n++){const s=Math.PI/2+n*Math.PI/5,r=n%2?t:i;n?e.lineTo(Math.cos(s)*r,Math.sin(s)*r):e.moveTo(Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),e},No=new Ko(Wg(.5,.28),{depth:.1,bevelThickness:.1,bevelSize:.09,bevelSegments:4}).translate(0,0,-.05);function Xg(){const i=new ie;F(i,No,Z(16761375,.45,.4,.22),0,0,0);for(const t of[-1,1])F(i,No,Z(16774064,.9),0,0,t*.08,[.5,.5,.8]);Si(i,16767338,3,.55);for(let t=0;t<3;t++)Si(i,16777215,.3,.9).position.set(Math.cos(t*2.1)*.8,Math.sin(t*2.1)*.7,.2);return i}function qg(){const i=new Pe,t={R:16739125,S:16764835,K:2300460,Y:16765503,T:1680800,B:7028522};["...RR...","..RRRR..",".RRRRRR.","..SKSK..","..SSSS..",".YYYYYY.",".TTTTTT.","S.TTTT.S","..BBBB..","..B..B.."].forEach((n,s)=>[...n].forEach((r,a)=>{t[r]&&i.add(A.box,t[r],(a-3.5)*.11,(9.5-s)*.11,0,{s:[.11,.11,.16],g:1})}));const e=new ie;return e.add(i.mesh(er)),Si(e,11140986,2.6,.5,.55),e}function Yg(i,t){const e=new ie,n=new je({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),s=Math.min(18,Math.round(6+i*t/9));for(let r=0;r<s;r++){const a=F(e,A.box,n,0,0,0);a.castShadow=!1}return e}const Zg=rl(i=>{const t=Z(16723797,.15,0,.22);for(const e of[-1,1])F(i,A.hi,t,e*.15,.42,0,.25);F(i,A.cone,t,0,.2,0,[.33,.42,.25],[Math.PI,0,0]);for(let e=0;e<10;e++)F(i,A.tiny,Z(16769946,.3),Math.cos(e*2.4)*.24,.24+e%4*.09,.2+Math.sin(e)*.03,[.022,.032,.015]);for(let e=0;e<5;e++)F(i,A.leaf,Z(5163850),Math.cos(e*1.257)*.11,.66,Math.sin(e*1.257)*.11,[.17,.25,.16],[0,-e*1.257,-.25]);F(i,A.caps,Z(3840570),0,.74,0,[.02,.1,.02]),Si(i,16746649,1.7,.4,.4)}),Kg=rl(i=>{for(let t=0;t<9;t++)for(const e of[-1,1])F(i,A.leaf,Z(t%3===2?9428223:16777215,.3),.02*t+e*.1,.14+t*.085,0,[.17-Math.abs(t-3)*.014,.3,.11],[0,0,e*.75]);F(i,A.caps,Z(16765503,.2),.06,.42,.02,[.02,.85,.02],[0,0,-.2]),Si(i,10479871,1.8,.5,.5)});function Jg(){const i=new ie;F(i,A.rbox,Z(4870003,0,.5,.4),0,.08,0,[.95,.16,.95]);for(const n of[-1,1])for(const s of[-1,1])F(i,A.ball,Bn(),n*.36,.17,s*.36,.05);const t=ae(i,0,.16,0);for(let n=0;n<4;n++)F(t,A.thin,Z(15265023,0,.8,.25),0,.04+n*.1,0,[.28,.28,.45],[Math.PI/2+.08,0,0]);const e=ae(i,0,.58,0);return F(e,A.rbox,Z(16728152,.08,0,.35),0,0,0,[1.05,.18,1.05]),F(e,A.cyl,Z(16777215),0,.09,0,[.32,.03,.32]),F(e,A.octa,Z(16728152),0,.1,0,[.17,.04,.17]),i.userData={c:t,top:e},Ue(i)}function $g(){const i=new ie;F(i,A.pole,Z(16049864),0,1.3,0,[.065,2.6,.065]);for(let r=0;r<4;r++)F(i,A.thin,Z(16739125),0,.5+r*.55,0,[.07,.07,.3],[Math.PI/2,0,0]);F(i,A.ball,Bn(.3),0,2.68,0,.15),F(i,A.cyl,Z(11121092,0,0,.8),0,.07,0,[.42,.14,.42]);for(let r=0;r<7;r++)F(i,A.rock,Z(r%2?9410734:12173779,0,0,.9),Math.cos(r*.9)*.36,.1,Math.sin(r*.9)*.36,[.16,.13,.15],[r,r,0]);Ue(i);const t=ae(i,.06,1,0),e=Na(new Rs({color:10134456,side:2,roughness:.8})),n=new hi(1.2,.8,10,1).translate(.6,0,0),s=new Te(n,e);return s.castShadow=!0,t.add(s),i.userData={f:t,m:e,geo:n},i}function Qg(){const i=new ie,t=Z(11562036,0,0,.7),e=Z(9064228,0,0,.7),n=Z(12831192,0,0,.85);for(const a of[-1,1])for(const l of[-1])F(i,A.rbox,e,a*1.25,2.75,-.35,[.16,.16,1.5],[-.75,0,0]),F(i,A.rbox,t,a*1.25,1.7,l*.9,[.26,3.3,.26]),F(i,A.rbox,n,a*1.25,.16,l*.9,[.6,.32,.6]),F(i,A.rbox,e,a*.95,2.95,l*.9,[.8,.16,.16],[0,0,a*-.75]);for(const a of[-1,1])F(i,A.rbox,e,0,3.3,a*.9,[3.2,.26,.3]);for(const a of[-1,1])F(i,A.rbox,e,a*1.25,3.3,0,[.3,.26,2.2]);for(const a of[-1,1])for(let l=0;l<5;l++)for(let o=0;o<6;o++)F(i,A.rbox,Z((o+l)%3?14832703:13188912,0,0,.6),a*(1.72-l*.37),3.46+l*.24,-1.15+o*.46,[.46,.1,.5],[0,0,-a*.58]);F(i,A.cyl,Z(16765503,.1),0,4.68,0,[.1,2.9,.1],[Math.PI/2,0,0]);for(let a=0;a<10;a++)F(i,A.pyr,Z([16736200,16769357,4179711,8314970][a%4],.15),-1.1+a*.245,3.03-Math.sin(a/9*Math.PI)*.28,1.02,[.12,.24,.02],[Math.PI,0,0]);Ue(i);const s=ae(i,0,3.1,0),r=Bn(.2);return F(s,Io([[0,0],[.16,-.02],[.3,-.14],[.36,-.4],[.42,-.66],[.6,-.86],[.62,-.93],[.54,-.93],[0,-.8]],28),r,0,-.05,0),F(s,A.thin,Z(14916114,.1,.7,.3),0,-.62,0,[.42,.42,.4],[Math.PI/2,0,0]),F(s,A.ball,Z(8014354,0,.5,.4),0,-1.02,0,.15),Ue(s),Si(i,16769162,4.5,.3,2.3),i.userData={bell:s},i}function Vc(i,t,e){const n=new ie;if(e){const s=Math.round(i/.5);for(let r=0;r<s;r++)F(n,A.rbox,Z(r%2?14719573:13205568,0,0,.7),(r-(s-1)/2)*i/s,-.13,0,[i/s-.05,.24,t-.1-r%2*.12]);for(const r of[-1,1]){F(n,A.rbox,Z(9065520),0,-.3,r*t*.3,[i,.12,.22]);for(const a of[-1,1])F(n,A.cyl,Z(7172744,0,.7,.4),a*i*.42,-.02,r*t*.3,[.06,.06,.06])}}else{F(n,A.rbox,Z(5079274,.03,0,.35),0,-.2,0,[i,.4,t]),F(n,A.rbox,Z(16186367,0,0,.5),0,-.045,0,[i-.3,.12,t-.3]);for(const s of[-1,1])for(const r of[-1,1])F(n,A.ball,Bn(),s*(i/2-.12),-.05,r*(t/2-.12),.09);for(const s of[-1,1])F(n,A.pyr,Z(10473727,.2),s*.5,.02,0,[.2,.02,.2]);F(n,A.octa,Z(10479871,1.2),0,-.62,0,[.3,.4,.3]),F(n,A.thin,Bn(),0,-.45,0,[.36,.36,.4],[Math.PI/2,0,0]),Si(n,10479871,2,.5,-.65)}return n.traverse(s=>{s.receiveShadow=!0}),Ue(n)}function jg(){const i=new ie;for(let t=0;t<40;t++){const e=t/40*Math.PI*2,n=ae(i,Math.cos(e),0,Math.sin(e));F(n,A.rock,Z(t%2?16757084:10122598,t%2?.6:0),0,.14+t%3*.07,0,.26-t%2*.05,[t,t*2,0])}return i}function t_(i){const t=new ie,e=Z(7166566,0,.5,.5);F(t,A.cyl,e,0,.18,0,[.5,.36,.5]),F(t,A.cyl,Z(4864838,0,.5,.5),0,.42,0,[.36,.16,.36]);for(let a=0;a<8;a++)F(t,A.ball,Bn(),Math.cos(a*.785)*.5,.28,Math.sin(a*.785)*.5,.05);F(t,A.octa,new je({color:new Ht(3,1,.2)}),0,.72,0,[.18,.3,.18]),Ue(t);const n=ae(t,0,.5,0),s=new je({color:new Ht(2.6,.8,.12)}),r=new je({color:new Ht(3.2,2.2,.9)});for(let a=1;a<=i;a++){const l=ae(n,a*.75,0,0);F(l,A.ball,s,0,0,0,.23).castShadow=!1,F(l,A.ball,r,0,.05,.03,.15).castShadow=!1;for(let o=0;o<3;o++)F(l,A.cone,s,(o-1)*.1,.22,0,[.08,.24,.08],[0,0,(1-o)*.4]).castShadow=!1;Ue(l),Si(l,16738842,1.2,.5)}return t.userData={arm:n},t}const ia=i=>{const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.scale(4,4),i(e);const n=new qo(t);return n.colorSpace=xn,n.anisotropy=4,n},e_=new pr(1,1,1,3,.09);let xo=null;function au(i){if(!xo){const t=(c,h,p,f)=>{c.beginPath();for(let d=0;d<10;d++){const _=-Math.PI/2+d*Math.PI/5,v=d%2?f*.52:f;c.lineTo(h+Math.cos(_)*v,p+Math.sin(_)*v)}c.closePath(),c.lineJoin="round",c.lineWidth=3,c.stroke(),c.fill()},e=(c,h,p)=>{for(const[f,d]of[[8,8],[56,8],[8,56],[56,56]])c.fillStyle=h,c.beginPath(),c.arc(f+.6,d+.8,3,0,7),c.fill(),c.fillStyle=p,c.beginPath(),c.arc(f,d,2.6,0,7),c.fill()},n=(c,h,p)=>{const f=c.createLinearGradient(0,0,0,64);return f.addColorStop(0,h),f.addColorStop(1,p),f},s=ia(c=>{c.fillStyle="#d9860f",c.fillRect(0,0,64,64),c.fillStyle=n(c,"#ffe27a","#ffb51c"),c.fillRect(4,4,56,56),c.strokeStyle="rgba(190,105,0,.55)",c.lineWidth=1.4,c.strokeRect(12.5,12.5,39,39),e(c,"#b8690a","#fff0b0"),c.fillStyle=c.strokeStyle="#c4740a",t(c,33,35.5,16),c.fillStyle=c.strokeStyle="#ffffff",t(c,32,33,16)}),r=ia(c=>{c.fillStyle="#6f594a",c.fillRect(0,0,64,64),c.fillStyle=n(c,"#b59a85","#8d7462"),c.fillRect(4,4,56,56),c.strokeStyle="rgba(70,50,40,.5)",c.lineWidth=1.4,c.strokeRect(12.5,12.5,39,39),e(c,"#5b4638","#cbb39f")}),a=ia(c=>{c.fillStyle="#6e2f20",c.fillRect(0,0,64,64);for(let h=0;h<4;h++)for(let p=-1;p<3;p++){const f=p*32+(h%2?16:0)+1.5,d=h*16+1.5,_=pt(h*7+(p+2)%2*3);c.fillStyle=_>.6?"#e98a5b":_>.3?"#d9714a":"#c4603c",c.beginPath(),c.roundRect(f,d,29,13,2.5),c.fill(),c.fillStyle="rgba(255,255,255,.25)",c.fillRect(f+2,d+1,25,2),c.fillStyle="rgba(60,10,0,.22)",c.fillRect(f+2,d+10.5,25,2);for(let v=0;v<5;v++)c.fillStyle="rgba(90,30,15,.3)",c.fillRect(f+3+pt(v+h*9+p)*22,d+4+pt(v*3+h)*5,1.4,1.2)}}),l=ia(c=>{c.fillStyle="#2b2636",c.fillRect(0,0,64,64);for(const h of[4,24,44]){const p=c.createLinearGradient(h,0,h+14,0);p.addColorStop(0,"#6f6a8c"),p.addColorStop(.35,"#d2cee8"),p.addColorStop(1,"#5d5872"),c.fillStyle=p,c.fillRect(h,0,14,64)}c.fillStyle="#4c4762",c.fillRect(0,26,64,12),c.fillStyle="#8b86a5",c.fillRect(0,26,64,2);for(const h of[11,31,51])c.fillStyle="#ffc94a",c.beginPath(),c.arc(h,32,3,0,7),c.fill()}),o=(c,h=0,p=.7,f=0)=>Na(new Rs({map:c,roughness:p,metalness:f,emissive:h?16777215:0,emissiveMap:h?c:null,emissiveIntensity:h}),.3,!0);xo={q:o(s,.3,.35,.2),u:o(r),b:o(a,0,.85),g:o(l,0,.35,.6)}}return xo[i]}function n_(i){const t=new Te(e_,au(i));return t.castShadow=t.receiveShadow=!0,t}function ii(i,t,e,n,s,r,a=!1){i.add(A.cyl,8212272,t,e+s*.6,n,{s:[s*.15,s*1.4,s*.15],m:mt.wood,g:.6});for(let o=0;o<4;o++)i.add(A.cone,8212272,t+Math.cos(o*1.57+r)*s*.15,e+s*.1,n+Math.sin(o*1.57+r)*s*.15,{s:[s*.12,s*.4,s*.12],g:.5});if(r>.5)for(let o=0;o<5;o++){const c=s*(1.02-o*.19),h=e+s*(.95+o*.48),p=o%2?2920277:3515231;i.add(A.cone,a?3836544:p,t,h,n,{s:[c,s*.78,c],m:mt.leaf,g:.42,r:[0,o,0]});for(let f=0;f<6;f++){const d=f*1.047+o;i.add(A.cone,a?15660799:p,t+Math.cos(d)*c*.72,h-s*.2,n+Math.sin(d)*c*.72,{s:[c*.3,s*.34,c*.3],m:a?mt.snow:mt.leaf,g:.6,r:[Math.sin(d)*.5,0,-Math.cos(d)*.5]})}a&&i.add(A.cone,15660799,t,h+s*.17,n,{s:[c*.62,s*.5,c*.62],m:mt.snow,g:.85})}else{const o=a?[15398399,13821688,12573168]:[5489738,6805076,4040771];for(const[c,h,p,f,d]of[[0,1.95,0,.82,0],[.55,1.6,.25,.56,1],[-.58,1.68,.1,.58,2],[.1,1.55,.55,.5,0],[-.15,1.6,-.5,.52,2],[.25,2.4,.05,.5,1],[-.35,2.25,.3,.42,1]])i.add(A.mid,o[d],t+s*c,e+s*h,n+s*p,{s:s*f,m:a?mt.snow:mt.leaf,g:.5,n:.16});if(!a&&r<.22)for(let c=0;c<7;c++)i.add(A.ball,16730685,t+Math.cos(c*2.4)*s*.7,e+s*(1.6+pt(c)*.8),n+s*.35+Math.sin(c*2.4)*s*.35,{s:s*.085,g:.7})}}function mr(i,t,e,n,s,r,a=!1){for(let l=0;l<4;l++)i.add(A.low,r,t+(l-1.5)*s*.45,e+s*(.22+l%2*.14),n+l%2*s*.22,{s:s*(.42-Math.abs(l-1.5)*.06),m:a?mt.snow:mt.leaf,g:.5})}function nr(i,t,e,n,s,r,a=16777215){i.add(A.cyl,16773336,t,e+s*.3,n,{s:[s*.16,s*.6,s*.16],g:.7}),i.add(A.shroom,r,t,e+s*.58,n,{s:[s*.52,s*.62,s*.52],g:.8});for(let l=0;l<6;l++){const o=l*2.4,c=.15+l%3*.11;i.add(A.ball,a,t+Math.cos(o)*c*s,e+s*(.93-c*.55),n+Math.sin(o)*c*s,{s:[s*.07,s*.035,s*.07],g:1})}}function xi(i,t,e,n,s,r,a=!1){for(let l=0;l<6;l++){const o=l*2.4,c=l?.28:0,h=s*(l?.55+pt(t+l)*.5:1.35);i.add(A.crys,r,t+Math.cos(o)*c*s,e,n+Math.sin(o)*c*s,{s:[s*.17,h*(a?-1:1),s*.17],r:[Math.sin(o)*.45,l,-Math.cos(o)*.45],shade:.55+l%3*.22,g:.45})}}function Ui(i,t,e,n,s,r,a=3){for(let l=0;l<a;l++)i.add(A.low,r,t+(l-1)*s*.7,e+s*.2*(l%2+1),n+l%2*s*.4,{s:[s*(.75-l*.12),s*(.6-l*.1),s*.6],n:.5,m:mt.rock,g:.55,r:[0,l*2+t,0]})}function i_(i,t,e,n,s,r,a,l){i.add(A.rbox,a?10119749:16773334,e,n+r*.7,s,{s:[r*1.7,r*1.5,r*1.4],m:a?mt.wood:mt.sand,g:.75});for(const o of[-1,1])i.add(A.rbox,a?15923455:l,e+o*r*.52,n+r*1.72,s,{s:[r*1.35,r*.16,r*1.8],r:[0,0,-o*.75],m:a?mt.snow:mt.wood,g:.8}),i.add(A.rbox,8212272,e+o*r*.8,n+r*.7,s+r*.7,{s:[r*.14,r*1.5,r*.14],g:.8});i.add(A.rbox,a?10119749:16773334,e,n+r*1.55,s,{s:[r*1.05,r*.9,r*1.38],r:[0,0,.785],m:mt.sand,g:.8}),i.add(A.rbox,9065520,e-r*.3,n+r*.45,s+r*.72,{s:[r*.45,r*.85,r*.08],m:mt.wood,g:.9}),i.add(A.cyl,10133940,e+r*.55,n+r*2,s-r*.2,{s:[r*.16,r*.9,r*.16],m:mt.stone});for(const[o,c]of[[.4,.85],[0,1.65]])i.add(A.rbox,8212272,e+r*o,n+r*c,s+r*.71,{s:[r*.46,r*.46,r*.07],g:1}),t.add(A.box,a?16762726:10476799,e+r*o,n+r*c,s+r*.75,{s:[r*.34,r*.34,r*.04],shade:a?1.6:.9,g:.9}),i.add(A.box,8212272,e+r*o,n+r*c,s+r*.78,{s:[r*.05,r*.36,r*.03]})}function oa(i,t,e,n,s,r=16777215){for(let a=0;a<9;a++){const l=a*2.4,o=a?.55+a%3*.28:0;i.add(A.low,r,t+Math.cos(l)*o*s*1.5,e+a%4*s*.1,n+Math.sin(l)*o*s*.6,{s:[s*(.8-o*.3),s*(.55-o*.18),s*(.6-o*.2)],g:.82})}}function s_(i,t,e,n,s,r,a,l,o){const c=r-5,h=pt(n*91+s*7+r*31),p=n+.5,f=!!e.frost,d=e.base;if(l===Ut.Stone||d==="castle"){h>.93&&a&&Ui(i,p,s,c,.22,e.stone[1],3);return}if(a===1){const _=c-.75;d==="meadow"||d==="tower"?h>.8?ii(i,p,s-.15,_-.2,.75+o*.5,pt(n*3+1),f):h>.42?mr(i,p,s-.05,_+.1,.8+o*.5,f?15135487:h>.6?4568648:6278992,f):h>.34&&Ui(i,p,s,_,.5,e.stone[0]):d==="cave"?h>.82?xi(t,p,s,_,.8+o*.6,e.glow[Math.floor(o*4)%e.glow.length]):h>.62&&!f?nr(i,p,s,_+.1,1+o*.8,[9067775,16739024,3526848][Math.floor(o*3)],15268863):h>.4&&Ui(i,p,s,_,.6+o*.3,e.stone[0]):h>.8?xi(t,p,s,_,.7+o*.5,e.glow[Math.floor(o*3)%3]):h>.5&&Ui(i,p,s,_,.6,f?15134975:e.stone[0]);return}if(a===2&&h>.66){d==="cave"&&!f?nr(i,p,s,c+.28,.34+o*.15,o>.5?16739024:3526848,15268863):h>.85?Ui(i,p,s,c+.25,.2+o*.1,e.stone[0]):f?xi(t,p,s,c+.3,.28,11070719):mr(i,p,s-.06,c+.4,.42,5621836);return}h>.985&&d==="meadow"&&!f&&nr(i,p+.2,s,c+.2,.34,16730685)}function r_(i,t,e,n,s,r,a,l,o){const c=e.base,h=e.bg,p=e.glow??[],f=!!e.frost,d=-Mi,_=(m,g,M=!1)=>{m.empty||i.add(m.mesh(g,M,g!==$n&&g!==er))},v=(m,g,M,T)=>{const x=new ie,y=Z(f?13623538:16773334,0,0,.9),b=Z(14241855),u=Z(9065520),S=Z(16777215,.05,0,.9);F(x,new Gn(.75,1.15,3.4,14),y,0,1.7,0),F(x,A.cone,b,0,3.95,0,[1.05,1.2,1.05]),F(x,A.rbox,u,0,.55,1,[.6,1.1,.2]),F(x,A.rbox,Z(9426175,.3),0,2.2,.85,[.4,.5,.12]);const w=new ie;w.position.set(0,3.2,1.05);for(let C=0;C<4;C++){const L=new ie;L.rotation.z=C*Math.PI/2,F(L,A.rbox,u,0,1.15,0,[.1,2.3,.08]),F(L,A.rbox,S,.28,1.35,0,[.5,1.7,.04]);for(let N=0;N<4;N++)F(L,A.box,u,.28,.65+N*.45,.03,[.5,.04,.03]);Ue(L),w.add(L)}F(w,A.ball,b,0,0,.06,.2),Ue(w),x.add(w),x.scale.setScalar(T);const E=new ie;E.add(x),i.add(E),o(E,m,g,M),l.push((C,L)=>{w.rotation.z-=L*.7})};if(c==="meadow"){for(let m=-30;m<n+40;m+=30){const g=new Pe(t),M=new Pe(t),T=new Pe(t);for(let x=m;x<m+30;x+=6){const y=pt(x+5),b=pt(x*3+1),u=d-5.5-y*4,S=3+b*2.6,w=S*(.5+y*.45);g.add(A.blob,b>.5?h[0]:h[1],x,-1.8,u,{s:[S*1.45,w,S],m:f?mt.snow:mt.grass,g:.5,n:.1}),g.add(A.cyl,h[2],x,-1.5,u,{s:[S*1.62,.5,S*1.22],m:mt.sand,g:.8});const E=-1.8+w;y>.72?i_(g,M,x+.4,E-.35,u+.4,.85,f,b>.5?14832703:4884184):ii(g,x+.3,E-.3,u+.2,.9+y*.8,b,f),ii(g,x-S*.75,E-w*.4,u+.9,.75+b*.5,y,f),y<.6&&ii(g,x+S*.8,E-w*.45,u+1,.7+y*.6,1-b,f);for(let N=0;N<3;N++)mr(g,x-S+N*S*.9,E-w*.62,u+S*.72,.8,f?15398143:5029706,f);b>.5&&Ui(g,x+S*1.35,-1.5,u+1.6,.9,e.stone[0],4);const C=d-17-b*7,L=6+y*5;g.add(A.blob,f?13623537:10013082,x+3,-2.4,C,{s:[L*1.5,L*(.65+b*.5),L*.8],m:f?mt.snow:mt.grass,g:.6,n:.12});for(let N=0;N<4;N++)ii(g,x+3+(N-1.5)*L*.5,-2.4+L*(.65+b*.5)*(.8-Math.abs(N-1.5)*.2),C+1.2,1+pt(x+N)*.5,pt(x*N+2),f);y>.3&&oa(T,x,10+b*8,d-13-y*8,1.5+b*1.5)}if(_(g,r),_(M,$n),!T.empty){const x=T.mesh(er,!1,!1);i.add(x);const y=pt(m)*6;l.push(b=>{x.position.y=Math.sin(b*.25+y)*.35})}}for(let m=26;m<n;m+=58)v(m,1.2,d-8.5,1.25);if(!f)for(let m=0;m<4;m++){const g=new ie,M=new ie;F(M,A.soft,Z(11559471),0,0,0,[2.2,.6,.9]),F(M,A.pole,Z(8212272),0,1.3,0,[.05,2.4,.05]),F(M,A.pyr,Z(m%2?16777215:16747100,.05),.1,1.5,0,[.95,2,.06]),Ue(M),g.add(M),i.add(g);const T=20+m*55;l.push(x=>{o(g,T+Math.sin(x*.06+m)*9,-1.15+Math.sin(x*1.3+m)*.08,d-13.5),M.rotation.z=Math.sin(x*1.1+m)*.06})}for(let m=0;m<7;m++){const g=new ie,M=[-1,1].map(x=>{const y=new ie;return F(y,A.leaf,Z(16777215,.1),x*.3,0,0,[.34,.3,.24]).castShadow=!1,g.add(y),y});F(g,A.ball,Z(16185078,.1),0,0,0,[.1,.09,.24]),i.add(g);const T=m*n/6;l.push(x=>{const y=x*.3+m*2;o(g,T+Math.cos(y)*8,10+m%3*1.6+Math.sin(y*2)*.6,d-5+Math.sin(y)*3),g.rotation.y-=y+Math.PI*.5;const b=Math.sin(x*9+m)*.5;M[0].rotation.z=-b,M[1].rotation.z=b})}}else if(c==="cave"){for(let m=-16;m<n+20;m+=24){const g=new Pe(t),M=new Pe(t);for(let T=m;T<m+24;T+=3)for(let x=-3;x<19;x+=3){const y=pt(T*7+x*31);g.add(A.low,y>.5?h[0]:h[1],T+y*2,x+y,d-4.6-y*2.6,{s:[2.5,2.4,2.2],n:.55,r:[y*6,y*3,0],m:mt.rock,g:.6})}for(let T=m;T<m+24;T+=4){const x=pt(T+9),y=pt(T*5),b=p[Math.floor(y*4)];x>.45?xi(M,T,y*1.5-.5,d-2.3-y,1.5+y*1.3,b):xi(M,T,13.5,d-2.2,1+y,b,!0),g.add(A.cone,h[2],T+2,y*2-1,d-2.8,{s:[.9,4+x*4,.9],m:mt.rock,g:.45,r:[0,x*5,0]}),g.add(A.cone,h[2],T+1,14-x,d-2.4,{s:[.8,3+y*4,.8],r:[Math.PI,x*4,0],m:mt.rock,g:.6}),f||nr(g,T+1.4,-.4+x*2,d-1.9,1.3+y*1.5,[9067775,16739024,3526848][Math.floor(x*3)],15793663)}_(g,r),_(M,$n)}for(let m=14;m<n;m+=37){const g=new pn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:new Ht(p[0])}},vertexShader:"varying vec2 u; void main(){ u=uv; vec3 q=position; q.z+=sin(uv.x*3.14)*.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }",fragmentShader:"uniform float t; uniform vec3 c; varying vec2 u; void main(){ float s=sin(u.x*38.+sin(u.y*5.+t)*.8)*.5+.5; float l=fract(u.y*2.2+t*.9+sin(u.x*21.)*.35); float e=smoothstep(0.,.14,u.x)*smoothstep(1.,.86,u.x); gl_FragColor=vec4(c*(.5+s*.4+smoothstep(.75,1.,l)*.8),e*(.5+.3*s)); }"}),M=new ie,T=new Te(new hi(3,16,12,1),g);T.position.y=7,M.add(T),i.add(M),o(M,m,0,d-2.6),l.push(x=>{g.uniforms.t.value=x})}}else if(c==="tower"){const m=t.at(0,-14),g=14-1.6,M=new Pe,T=new Pe,x=88,y=-10,b=90;for(let E=0;E<x;E++)for(let C=y;C<y+b;C+=6){const L=E/x*Math.PI*2,N=(E+1)/x*Math.PI*2,k=(V,$)=>[m.x+Math.cos(V)*g,$,m.z+Math.sin(V)*g],U=E/x*Math.PI*2*g/1.05,W=(E+1)/x*Math.PI*2*g/1.05;M.quad([k(N,C),k(L,C),k(L,C+6),k(N,C+6)],[Math.cos((L+N)/2),0,Math.sin((L+N)/2)],(E+C/6)%2?14266516:13805451,1,mt.stone,[[W,C,2],[U,C,2],[U,C+6,2],[W,C+6,2]])}for(let E=0;E<60;E++){const C=E*2.399,L=E*1.3-6,N=m.x+Math.cos(C)*g,k=m.z+Math.sin(C)*g,U=[0,-C,0];M.add(A.rbox,9068370,N,L,k,{s:[.4,2.3,1.5],r:U}),M.add(A.rbox,15322548,N+Math.cos(C)*.1,L-1.2,k+Math.sin(C)*.1,{s:[.6,.25,1.8],r:U}),T.add(A.box,E%3?16764794:5917306,N+Math.cos(C)*.2,L,k+Math.sin(C)*.2,{s:[.08,1.8,1],r:U,shade:E%3?1.35:.8,g:.8});for(const W of[0,1])M.add(A.box,8016198,N+Math.cos(C)*.24,L,k+Math.sin(C)*.24,{s:W?[.08,.1,1]:[.08,1.8,.1],r:U});if(E%2)for(let W=0;W<9;W++){const V=C+.13+Math.sin(W)*.03;M.add(A.low,W%2?5221960:7129175,m.x+Math.cos(V)*(g+.08),L+2-W*.42,m.z+Math.sin(V)*(g+.08),{s:[.28,.3,.3],m:mt.leaf,g:.6})}}for(let E=-4;E<80;E+=12)M.add(new Gn(1,1,1,64),15520442,m.x,E,m.z,{s:[g+.3,.6,g+.3],m:mt.sand}),M.add(new Gn(1,1,1,64),13212286,m.x,E-.45,m.z,{s:[g+.16,.35,g+.16],m:mt.sand});_(M,r),_(T,$n);const u=new Pe;for(let E=0;E<60;E++){const C=E*2.4,L=30+pt(E)*50;oa(u,m.x+Math.cos(C)*L,E<36?-8+pt(E*3)*3:4+pt(E*7)*50,m.z+Math.sin(C)*L,3+pt(E*5)*4,E%2?16771550:16766668)}_(u,er);const S=new Pe,w=new Pe;for(let E=0;E<9;E++){const C=E*.7+.4,L=58+E%3*9,N=m.x+Math.cos(C)*L,k=m.z+Math.sin(C)*L,U=26+pt(E)*30;S.add(A.cyl,12883356,N,U/2-12,k,{s:[3.4,U,3.4],m:mt.sand,g:.5}),S.add(A.cyl,14727344,N,U-12.4,k,{s:[4,1.2,4]}),S.add(A.cone,13918287,N,U-8.6,k,{s:[4.5,7,4.5],m:mt.wood});for(let W=0;W<6;W++)w.add(A.box,16767370,N+Math.cos(W)*3.35,U-17-W*3,k+Math.sin(W)*3.35,{s:[.9,1.5,.9],shade:1.2})}_(S,r),_(w,$n)}else if(c==="peak"){for(let x=-30;x<n+40;x+=30){const y=new Pe(t),b=new Pe(t);for(let u=x;u<x+30;u+=5){const S=pt(u+3),w=pt(u*5+2),E=a(u)-2+S*7,C=d-4-w*7,L=2+S*2,N=E+14;y.add(A.cone,w>.5?h[0]:h[1],u,E-N/2,C,{s:[L*1.6,N,L*1.4],r:[0,S*6,0],m:mt.rock,g:.35}),y.add(A.cone,h[2],u,E-N*.13,C,{s:[L*.5,N*.28,L*.45],r:[0,S*6,0],m:mt.snow,g:.8}),y.add(A.cone,S>.5?h[0]:h[1],u+L,E-N*.62,C+1,{s:[L*.9,N*.75,L*.9],m:mt.rock,g:.35}),w>.6&&xi(b,u+1,E-N*.5,C+L,1.6,p[Math.floor(S*3)]),S<.4&&ii(y,u+2.4,a(u)-1.5,d-2.4,1.1,.8,!0)}_(y,r),_(b,$n)}let m=0,g=0;for(let x=0;x<=10;x++){const y=t.at(n*x/10);m+=y.x/11,g+=y.z/11}const M=new Pe;for(let x=0;x<34;x++){const y=x*.1848,b=130+pt(x)*28,u=m+Math.cos(y)*b,S=g+Math.sin(y)*b,w=45+pt(x*3)*45;M.add(A.cone,x%2?h[0]:h[1],u,w/2-12,S,{s:[w*.55,w,w*.55],r:[0,x,0],m:mt.rock,g:.4}),M.add(A.cone,h[2],u,w*.84-12,S,{s:[w*.18,w*.32,w*.18],r:[0,x,0],g:.8})}_(M,r);const T=new Pe;for(let x=0;x<60;x++){const y=t.at(x/60*n,x%3?d-3-pt(x)*12:Mi+5+pt(x)*6);oa(T,y.x,-7+pt(x*3)*3,y.z,3+pt(x*5)*3,x%2?7179464:5929142)}_(T,r)}else for(let m=-20;m<n+30;m+=20){const g=new Pe(t),M=new Pe(t),T=d-2.4;for(let y=m;y<m+20;y+=2)for(let b=-2;b<18;b+=2)y-m>=8&&y-m<12&&b>=6&&b<12||g.quad([[y,b,T],[y+2,b,T],[y+2,b+2,T],[y,b+2,T]],[0,0,1],pt(y+b*3)>.5?h[0]:h[1],[.55,.55,.8,.8].map(u=>u+b*.015),mt.stone,[[y,b,3],[y+2,b,3],[y+2,b+2,3],[y,b+2,3]]);for(const[y,b,u,S]of[[m+7.7,.6,9,7],[m+12.3,.6,9,7],[m+10,5,5.8,.6],[m+10,5,12.3,.7]])g.add(A.rbox,h[4],y,u,T+.1,{s:[b,S,.8],m:mt.sand});for(let y=0;y<3;y++)g.add(A.rbox,h[2],m+9+y,9,T,{s:[.12,6.4,.12]});for(const y of[m+2,m+17.5]){g.add(A.cyl,h[3],y,7,T+.9,{s:[.95,18,.95],m:mt.stone,g:.7});for(const b of[.6,12.6])g.add(A.rbox,h[4],y,b,T+.9,{s:[2.5,1,2.4],m:mt.sand});g.add(A.rbox,h[2],y,5.6,T+2.05,{s:[.18,.9,.5]}),g.add(A.cone,h[2],y,6.1,T+2.35,{s:[.36,.5,.36],r:[Math.PI,0,0]}),M.add(A.octa,p[0],y,6.75,T+2.35,{s:[.3,.62,.3],shade:2.4,g:.7}),M.add(A.octa,p[1],y,6.65,T+2.5,{s:[.15,.36,.15],shade:2.6,g:1})}const x=m+5;g.add(A.cyl,12159546,x,12.4,T+.5,{s:[.1,3.2,.1],r:[0,0,Math.PI/2]}),g.add(A.box,h[5],x,10.2,T+.5,{s:[2.4,4.2,.1],m:mt.leaf,g:.6});for(const y of[-1,1])g.add(A.pyr,h[5],x+y*.6,7.7,T+.5,{s:[.85,1,.07],r:[Math.PI,0,0],g:.8}),g.add(A.box,15249978,x+y*1.1,10.2,T+.56,{s:[.1,4.2,.03]});M.add(A.octa,16765503,x,10.6,T+.6,{s:[.55,.85,.06],shade:1.1}),g.add(A.octa,h[5],x,10.6,T+.65,{s:[.3,.48,.05]});for(let y=0;y<9;y++)g.add(A.thin,h[2],m+14.8+y%2*.02,15-y*.42,T+1,{s:[.18,.26,.5],r:[0,y%2?Math.PI/2:0,0]});g.add(A.rbox,h[4],m+10,16.6,T+.4,{s:[20,.8,1.6],m:mt.sand});for(let y=0;y<7;y++)g.add(A.rbox,h[3],m+1.4+y*2.86,17.6,T+.3,{s:[1.5,1.5,1.3],m:mt.sand});for(let y=0;y<6;y++)Ui(g,m+y*3.4,-.6,d-.9,.8,h[3]);if(f)for(let y=0;y<10;y++){const b=m+y*2+.7;g.add(A.cone,13627647,b,15.6-pt(b)*.4,T+1.1,{s:[.2,1+pt(b*3)*1.4,.2],r:[Math.PI,0,0],m:mt.ice})}_(g,r),_(M,$n)}}const a_={meadow:{base:"meadow",bg:[8832113,7320940,15785131],sky:[3117032,10345727,15399679],fog:12577535,near:24,far:105,sun:16773327,sunI:2.6,amb:13496063,gnd:8365658,ambI:1.25,dirt:[13867618,13143122],top:6733128,lip:4108351,stone:[13225951,11779024],ow:14721882,sea:2471128},cave:{base:"cave",bg:[4604576,3815052,4867996],glow:[6287615,13073919,16743126,8257464],sky:[854566,1840720,2892912],fog:1906768,near:20,far:60,sun:12568831,sunI:1.5,amb:9411839,gnd:3811952,ambI:1.5,dirt:[5659819,4870040],top:3526836,lip:2072212,stone:[7304388,6383282],ow:10128639,sea:11812095},tower:{base:"tower",bg:[],sky:[4931486,16093052,16767392],fog:16230796,near:30,far:110,sun:16768174,sunI:2.6,amb:16765647,gnd:9267880,ambI:1.35,dirt:[12158056,11039835],top:10212947,lip:7320127,stone:[14271408,13086363],ow:15250015,sea:16770778},castle:{base:"castle",bg:[4404813,3878725,2432046,5588575,7167096,11740734],glow:[16756794,16773280,16752942,16734740],sky:[1313308,4855078,11747359],fog:4856356,near:24,far:75,sun:16763296,sunI:1.9,amb:13208224,gnd:16734751,ambI:1.25,dirt:[6969970,6114918],top:10259107,lip:8022660,stone:[8614800,7628159],ow:11565642,sea:16734740},snow:{base:"meadow",bg:[15135227,13887222,11131118],frost:!0,snow:260,sky:[4163286,10473714,15988991],fog:13625079,near:30,far:105,sun:16773852,sunI:2.1,amb:13624575,gnd:9415113,ambI:1.25,dirt:[9081784,8160941],top:14872314,lip:12178412,stone:[12109536,10859988],ow:13208917,sea:2852541},icecave:{base:"cave",bg:[3108264,2579862,4163264],glow:[10483455,8239359,15794175,12165887],frost:!0,snow:70,sky:[399407,997987,1924495],fog:1130600,near:20,far:62,sun:13627135,sunI:1.5,amb:10474751,gnd:2576510,ambI:1.45,dirt:[4880557,4221339],top:12904184,lip:8830946,stone:[7185360,6263744],ow:14129758,sea:2085096},aurora:{base:"peak",bg:[4016768,3424367,14674687],glow:[6160304,5822463,11566591],frost:!0,snow:160,sky:[461348,1320794,4021402],fog:2244732,near:32,far:120,sun:15134463,sunI:2.3,amb:12177663,gnd:6124720,ambI:1.7,dirt:[6187680,5463956],top:14412027,lip:10928102,stone:[8754374,7767480],ow:13208917,sea:3100042},icecastle:{base:"castle",bg:[3430540,2969214,1518152,5603509,7972566,4405432],glow:[6283519,15138303,12578815,8377599],frost:!0,snow:90,sky:[528423,1192028,3111080],fog:1324640,near:24,far:78,sun:14282751,sunI:1.8,amb:10865909,gnd:3831984,ambI:1.35,dirt:[5533599,4875154],top:13230838,lip:9287388,stone:[8035790,6983103],ow:12618328,sea:1553624}},Wc={side:7324654,top:9429247},o_={meadow:[.95,1,16777215],cave:[0,0,0],tower:[.9,1,16769746],castle:[.6,0,6957610],snow:[.85,.8,16777215],icecave:[0,0,0],aurora:[.25,0,5929152],icecastle:[.5,0,5933752]},vo=260,Mo=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];class l_{constructor(t,e,n){at(this,"scene",new wa);at(this,"path");at(this,"hero",new iu);at(this,"sky");at(this,"sun");at(this,"sea",null);at(this,"acts",new Map);at(this,"blocks",new Map);at(this,"bumps",new Map);at(this,"known");at(this,"last");at(this,"pm");at(this,"parts",[]);at(this,"pi",0);at(this,"cs",0);at(this,"cy",0);at(this,"cz",0);at(this,"lead",0);at(this,"shake",0);at(this,"pal");at(this,"lamp",null);at(this,"moving",[]);at(this,"snow",null);at(this,"fx",new ie);at(this,"auroraM",null);at(this,"terr");at(this,"env");at(this,"blob",Hg());at(this,"ghosts",[]);at(this,"rings",[]);at(this,"dist",0);this.st=t,this.low=e;const s=t.def;this.pal=a_[s.theme],this.path=new Eg(s.path);const r=this.pal,a=this.scene,[l,o,c]=o_[s.theme],h=new Ea(r.fog,r.near,r.far);a.fog=h,this.sky=new Te(new On(170,32,20),sl(r.sky,l,o,c)),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,a.add(this.sky,new Eh(r.amb,r.gnd,r.ambI*.8)),this.env=nu(n,r.sky,r.gnd),a.environment=this.env.texture,a.environmentIntensity=.55,this.terr=va({lip:r.top,moss:r.frost?15792383:r.base==="castle"?5521487:7319103,mossAmt:r.base==="castle"&&!r.frost?.35:.9}),this.sun=new Ah(r.sun,r.sunI*1.12),this.sun.castShadow=!0;const p=this.sun.shadow;p.mapSize.setScalar(e?1536:2048),p.camera.left=p.camera.bottom=-20,p.camera.right=p.camera.top=20,p.camera.near=1,p.camera.far=80,p.bias=-6e-4,p.normalBias=.04,p.radius=2.2,a.add(this.sun,this.sun.target),(r.base==="cave"||r.base==="castle")&&(this.lamp=new sd(s.theme==="castle"?16756848:12576511,r.frost?9:s.theme==="castle"?11:20,17,1.6),a.add(this.lamp)),this.terrain();const f=r.base==="tower"?-8:r.base==="peak"?-9:r.base==="meadow"?-1.4:r.base==="cave"?-.4:-.1,d=r.base==="tower"||r.base==="peak",_=s.theme==="castle"?1:s.theme==="cave"?.5:0,v=new Ht(r.sea),m=(x,y=0)=>v.clone().multiplyScalar(x).lerp(new Ht(16777215),y).getHex();this.sea=new Te(new _r(168,64).rotateX(-Math.PI/2),Qh({deep:m(d?.9:.5),light:d?m(1,.1):_?m(1.2):m(1,.12),foam:_===1?16767066:m(1,.85),sky:r.sky[1],glow:_,calm:d?1:0},h)),this.sea.position.y=f,a.add(this.sea);const g=x=>{x=Math.max(0,Math.min(s.w-1,Math.round(x)));for(let y=0;y<12;y++)for(const b of[x-y,x+y])if(b>=0&&b<s.w){for(let u=0;u<s.h;u++)for(let S=0;S<ke;S++)if(s.grid[(u*s.w+b)*ke+S])return u}return 3};r_(a,this.path,r,s.w,s.h,this.terr,g,this.moving,(x,y,b,u)=>this.place(x,y,b,u)),this.weather(e),a.add(this.hero.root,this.fx,this.blob),this.known=t.grid.slice(),this.last=t.grid;for(let x=0;x<this.known.length;x++)this.syncBlock(x);for(const x of t.ents)this.addEnt(x);this.pm=new wo(A.low,new je,vo),this.pm.frustumCulled=!1;const M=new Ee().makeScale(0,0,0);for(let x=0;x<vo;x++)this.pm.setMatrixAt(x,M),this.pm.setColorAt(x,new Ht(1,1,1)),this.parts.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,l:0,m:1,s:0,g:0});a.add(this.pm);const T=new Ta(.3,.55,4,10).translate(0,.6,0);for(let x=0;x<6;x++){const y=new Te(T,new je({color:new Ht(2,1.3,.35),transparent:!0,opacity:0,depthWrite:!1}));y.visible=!1,a.add(y),this.ghosts.push({o:y,l:0})}for(let x=0;x<3;x++){const y=new Te(A.thin,new je({color:new Ht(1.6,2,2.4),transparent:!0,opacity:0,depthWrite:!1}));y.rotation.x=Math.PI/2,y.visible=!1,a.add(y),this.rings.push({o:y,l:0})}this.cs=t.p.x+2,this.cy=t.p.y}place(t,e,n,s=0){const r=this.path.at(e,s);t.position.set(r.x,n,r.z),t.rotation.y=-r.a}terrain(){const{def:t}=this.st,e=this.pal,n=e.base,s=t.w,r=t.h,a=t.grid,l=!!e.frost,o=n==="tower",c=(x,y,b)=>y<0?o||n==="peak"?Ut.Empty:Ut.Ground:x<0||x>=s||y>=r||b<0||b>=ke?Ut.Empty:a[(y*s+x)*ke+b],h=x=>x===Ut.Ground||x===Ut.Stone||x===Ut.Ice||x===Ut.Fake,p=(x,y)=>h(y)&&(y!==Ut.Fake||x===Ut.Fake),f=(x,y,b)=>h(c(x,y,b))?1:0,d=[1,.8,.64,.5],_=[[0,0],[1,0],[1,1],[0,1]],v=n==="castle"?mt.paver:l?mt.snow:mt.grass,m=jh(),g=tu(this.low?5:7),M=eu(),T=16;for(let x=0;x<s;x+=T){const y=new Pe(this.path),b=new Pe(this.path),u=[],S=[];for(let C=x;C<Math.min(s,x+T);C++)for(let L=0;L<ke;L++){const N=L-Mi;let k=0;for(let U=r-1;U>=0;U--){const W=c(C,U,L),V=c(C,U+1,L),$=pt(C*13+U*57+L*131);if(!h(W)){k=0,this.special(y,W,C,U,L,N,$,c);continue}k=p(W,V)?k+1:0;let D=W;if(W===Ut.Fake){let ot=U;for(;c(C,ot,L)===Ut.Fake;)ot++;D=c(C,ot,L)===Ut.Stone?Ut.Stone:Ut.Ground,k===0&&(k=1)}const H=D===Ut.Ground,nt=D===Ut.Ice,lt=U===0&&!o&&n!=="peak"?U-8:U,yt=nt?Wc.side:H?e.dirt[0]:e.stone[0],K=nt?mt.ice:H?mt.earth:n==="cave"&&U>=14?mt.rock:mt.stone;if(!p(W,V)){const ot=_.map(([ct,st])=>{const Rt=ct?1:-1,rt=st?1:-1,qt=f(C+Rt,U+1,L),zt=f(C,U+1,L+rt),ee=f(C+Rt,U+1,L+rt);return d[qt&&zt?3:qt+zt+ee]}),vt=H&&V!==Ut.Fake,gt=vt?.09:0,Ft=Mo.map(([ct,,st])=>!h(c(C+ct,U,L+st))),le=C-(Ft[1]?gt:0),Lt=C+1+(Ft[0]?gt:0),Wt=N-(Ft[3]?gt:0),jt=N+1+(Ft[2]?gt:0),Q=U+1;if(y.quad([[le,Q,jt],[Lt,Q,jt],[Lt,Q,Wt],[le,Q,Wt]],[0,1,0],nt?Wc.top:H?e.top:V===Ut.Fake?e.dirt[1]:e.stone[0],[ot[3],ot[2],ot[1],ot[0]],nt?mt.ice:H?v:mt.paver,[[le,jt,0],[Lt,jt,0],[Lt,Wt,0],[le,Wt,0]],ot[3]+ot[1]<ot[2]+ot[0]),vt&&n!=="castle"&&Mo.forEach(([ct,,st],Rt)=>{if(!Ft[Rt])return;const rt=.62,qt=[ct*.8,.6,st*.8],zt=st?le:Wt,ee=st?Lt:jt,de=ct>0?Lt:le,xe=st>0?jt:Wt,B=(Mt,De)=>st?[Mt,De,xe]:[de,De,Mt],Oe=st<0||ct>0,[se,ye]=Oe?[ee,zt]:[zt,ee];y.quad([B(se,Q-rt),B(ye,Q-rt),B(ye,Q),B(se,Q)],qt,e.top,[.8,.8,1,1],mt.lip,[[se,0,rt],[ye,0,rt],[ye,0,0],[se,0,0]])}),V===Ut.Empty){const ct=!h(c(C,U,L-1))&&c(C,U+1,L-1)===Ut.Empty&&U>0?1:L===ke-1||!h(c(C,U,L+1))?2:0;if(nt||s_(y,b,e,C,Q,L,o&&ct===1?0:ct,W,$),H&&!l&&n!=="castle"){const st=pt(Math.floor(C/3)*7+Math.floor(L/3)*29),Rt=Math.round((st>.55?5:st>.25?2.4:1)*(this.low?.8:1.3)+(ct?2:0));for(let rt=0;rt<Rt;rt++)u.push([C+pt($*99+rt),Q,N+pt($*55+rt*3),.28+pt($*7+rt)*.26,pt($*31+rt)]);if(n!=="cave"&&pt($*777)>(st>.5?.72:.93))for(let rt=0;rt<1+$*3;rt++)S.push([C+.2+pt($*91+rt)*.6,Q,N+.2+pt($*73+rt)*.6,.4+pt($+rt)*.22,pt(Math.floor(C/4)*3+L)])}else if(H&&l&&$>.86)for(let st=0;st<2;st++)u.push([C+pt($*99+st),Q,N+pt($*55+st*3),.3,2])}}Mo.forEach(([ot,,vt])=>{if(p(W,c(C+ot,U,L+vt))||vt<0&&L===0&&n!=="tower"&&!1)return;const gt=vt?C:N,Ft=(ct,st)=>vt?[gt+ct,st,vt>0?N+1:N]:[ot>0?C+1:C,st,gt+ct],le=vt<0||ot>0,Lt=le?[1,0]:[0,1],Wt=[[Lt[0],0],[Lt[1],0],[Lt[1],1],[Lt[0],1]].map(([ct,st])=>{const Rt=ct?1:-1,rt=st?1:-1,qt=vt?f(C+Rt,U,L+vt):f(C+ot,U,L+Rt),zt=f(C+ot,U+rt,L+vt),ee=vt?f(C+Rt,U+rt,L+vt):f(C+ot,U+rt,L+Rt);return d[qt&&zt?3:qt+zt+ee]}),jt=H&&!nt?C+U+L&1?e.dirt[0]:e.dirt[1]:yt,Q=(ct,st)=>[gt+ct,st,k+(U+1-st)];y.quad([Ft(Lt[0],lt),Ft(Lt[1],lt),Ft(Lt[1],U+1),Ft(Lt[0],U+1)],[ot,0,vt],jt,Wt,K,[Q(Lt[0],lt),Q(Lt[1],lt),Q(Lt[1],U+1),Q(Lt[0],U+1)],Wt[0]+Wt[2]<Wt[1]+Wt[3])}),!p(W,c(C,U-1,L))&&U>0&&(y.quad([[C,U,N],[C+1,U,N],[C+1,U,N+1],[C,U,N+1]],[0,-1,0],yt,.55,K),H&&n==="peak"&&(C+L)%2&&y.add(A.low,e.dirt[1],C+.5,U-$*.9,N+.5,{s:[.9,.5+$*1.2,.9],n:.5,m:mt.rock,g:.5}),H&&o&&L===5&&C%3===0&&y.add(A.rbox,8014388,C+.5,U-.7,-.9,{s:[.3,2.4,.3],r:[-.75,0,0],m:mt.wood}),D===Ut.Stone&&U>=14&&$>.5&&y.add(A.cone,e.stone[1],C+.5,U-.35,N+.5,{s:[.3,.5+$*1.1,.3],r:[Math.PI,0,0],m:l?mt.ice:mt.rock,g:1.2}))}}y.empty||this.scene.add(y.mesh(this.terr)),b.empty||this.scene.add(b.mesh($n,!1,!1));const w=(C,L,N)=>{if(!L.length)return;const k=new wo(C,m,L.length),U=new nn,W=new Ht;L.forEach(([V,$,D,H,nt],lt)=>{const yt=this.path.at(V,D);U.position.set(yt.x,$-.02,yt.z),U.rotation.set(0,nt*6.28,0),U.scale.set(H*1.25,H,H*1.25),U.updateMatrix(),k.setMatrixAt(lt,U.matrix),k.setColorAt(lt,W.set(N(nt)))}),k.receiveShadow=!0,k.computeBoundingSphere(),this.scene.add(k)},E=new Ht(e.top);w(g,u,C=>C>1?13229296:E.clone().offsetHSL((C-.5)*.05,.02,(C-.45)*.1).getHex()),w(M,S,C=>[16777215,16769357,16744368,16734797,11767039,8374527][Math.floor(C*6)])}}special(t,e,n,s,r,a,l,o){const c=this.pal,h=n+.5,p=a+.5;if(e===Ut.OneWay){if(t.add(A.rbox,c.ow,h,s+.86,p,{s:[.96,.26,1],shade:.92+l*.16,m:mt.wood,g:.8}),o(n,s,r+1)!==Ut.OneWay||o(n,s,r-1)!==Ut.OneWay){const f=o(n,s,r+1)!==Ut.OneWay?1:-1;t.add(A.cyl,9067066,h,s+.66,p+f*.34,{s:[.09,1.04,.09],r:[0,0,Math.PI/2],m:mt.wood});for(const d of[-.3,.3])t.add(A.ball,10133684,h+d,s+1,p+f*.34,{s:[.05,.03,.05]});c.frost&&t.add(A.low,15923455,h,s+1,p+f*.3,{s:[.4,.09,.2],m:mt.snow})}}else if(e===Ut.Spike){t.add(A.rbox,5659768,h,s+.06,p,{s:[1,.12,1]});for(const f of[.25,.75])for(const d of[.25,.75])t.add(A.cone,c.frost?13497087:14278638,n+f,s+.45,a+d,{s:[.17,.8,.17],g:.5}),t.add(A.cone,c.frost?16777215:16738906,n+f,s+.77,a+d,{s:[.045,.2,.045],g:.9})}else if(e===Ut.Log&&o(n-1,s,r)!==Ut.Log&&o(n,s,r-1)!==Ut.Log){const f=n+1,d=a+1;t.add(A.cyl,10117687,f,s+.5,d,{s:[.97,1,.97],shade:.95+l*.1,m:mt.wood,g:.9});for(let _=0;_<12;_++)t.add(A.caps,_%2?8211754:9066032,f+Math.cos(_*.524)*.95,s+.5,d+Math.sin(_*.524)*.95,{s:[.1,.31,.1],g:.8});if(o(n,s-1,r)!==Ut.Log)for(let _=0;_<5;_++)t.add(A.cone,8211754,f+Math.cos(_*1.257)*1,s+.15,d+Math.sin(_*1.257)*1,{s:[.3,.7,.3],g:.5});if(o(n,s+1,r)!==Ut.Log){t.add(A.cyl,12089928,f,s+.88,d,{s:[1.08,.22,1.08],m:mt.wood});for(let _=0;_<4;_++)t.add(A.cyl,_%2?13871212:15781783,f,s+.97+_*.006,d,{s:[.9-_*.22,.06,.9-_*.22]});for(let _=0;_<4;_++)t.add(A.low,c.top,f+Math.cos(_*1.7)*.9,s+.92,d+Math.sin(_*1.7)*.9,{s:[.32,.16,.3],m:c.frost?mt.snow:mt.leaf});t.add(A.shroom,16747082,f+1,s+.3,d+.4,{s:[.25,.3,.25]})}}}weather(t){const e=this.pal;{const h=e.snow?0:1,p=Math.round((e.snow??70)*(t?.7:1)),f=new Float32Array(p*3);for(let v=0;v<f.length;v++)f[v]=pt(v*1.7);const d=new ze;d.setAttribute("position",new Pn(f,3)),this.snow=new pn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:new O},k:{value:1},f:{value:h},col:{value:new Ht(e.snow?16777215:e.base==="castle"?16747066:e.base==="cave"?10483455:16774064).multiplyScalar(e.snow?1:1.8)}},vertexShader:"uniform float t,k,f; uniform vec3 c; varying float tw; void main(){ tw=f>0.?.25+.75*pow(.5+.5*sin(t*2.+position.x*60.),2.):.85; vec3 B=vec3(46.,30.,26.); vec3 q=position*B+mix(vec3(sin(t*.7+position.z*30.)*1.2-t*1.1,-t*(1.3+position.x*1.6),0.),vec3(sin(t*.4+position.z*30.)*2.,sin(t*.5+position.x*40.)*1.2+t*.15,cos(t*.35+position.y*30.)*1.5),f); q=mod(q-c,B)-B*.5+c; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=k*(.09+position.y*.1)*(1.-f*.35)/-m.z; }",fragmentShader:"uniform vec3 col; varying float tw; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*tw); }"});const _=new nc(d,this.snow);_.frustumCulled=!1,this.scene.add(_)}if(e.base!=="peak")return;const n=[];for(let h=0;h<420;h++){const p=pt(h)*6.283,f=Math.asin(.05+pt(h*3)*.95);n.push(Math.cos(p)*Math.cos(f)*162,Math.sin(f)*162,Math.sin(p)*Math.cos(f)*162)}const s=new ze;s.setAttribute("position",new fe(n,3));const r=new nc(s,new ch({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8,depthWrite:!1}));r.renderOrder=-9,r.frustumCulled=!1;const a=new Gn(150,150,1,120,1,!0),l=h=>({value:new Ht(h)}),o=e.glow;this.auroraM=new pn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},a:l(o[0]),b:l(o[1]),d:l(o[2])},vertexShader:"uniform float t; varying vec2 u; void main(){ u=uv; vec3 q=position; float w=uv.x*6.2832; q.y=2.+sin(w*3.+t*.12)*7.+sin(w*7.-t*.2)*3.+uv.y*52.; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }",fragmentShader:"uniform float t; uniform vec3 a,b,d; varying vec2 u; void main(){ float w=u.x*6.2832; float r=.55+.45*sin(w*40.+sin(w*9.+t*.5)*3.+t*.6); float m=.5+.5*sin(w*4.+t*.15); float f=smoothstep(0.,.1,u.y)*pow(1.-u.y,1.6); vec3 c=mix(mix(a,b,m),d,smoothstep(.3,1.,u.y)); gl_FragColor=vec4(c,f*(.35+.4*r)*(.35+.65*m)); }"});const c=new Te(a,this.auroraM);c.renderOrder=-8,c.frustumCulled=!1,this.fx.add(r,c)}syncBlock(t){const e=this.st.grid[t],n=e===Ut.Quest?"q":e===Ut.Used?"u":e===Ut.Brick?"b":e===Ut.Gate?"g":null;let s=this.blocks.get(t);if(!n){s&&(this.scene.remove(s),this.blocks.delete(t));return}if(s)s.material=au(n);else{s=n_(n);const r=this.st.def.w,a=t%ke,l=(t-a)/ke;this.place(s,l%r+.5,Math.floor(l/r)+.5,a-5),this.blocks.set(t,s),this.scene.add(s)}}sync(){const t=this.st.grid;if(t!==this.last){this.last=t;for(let e=0;e<t.length;e++)t[e]!==this.known[e]&&(this.known[e]=t[e],this.syncBlock(e))}}addEnt(t){let e,n;const s=!!this.pal.frost;switch(t.k){case"coin":e=Vg();break;case"cryst":e=Xg();break;case"egg":e=qg();break;case"wind":e=Yg(t.w,t.n);break;case"berry":e=Zg();break;case"feather":e=Kg();break;case"spring":e=Jg();break;case"check":e=$g(),e.position.z=-1.6;break;case"goal":e=Qg();break;case"mplat":e=Vc(t.w,t.d,!1);break;case"fplat":e=Vc(t.w,t.d,!0);break;case"shock":e=jg();break;case"firebar":e=t_(t.n);break;default:n={walker:Lg,spiky:Dg,flyer:Ig,hopper:Ng,crusher:()=>Ug(s),boss:Og,slider:Fg,icicle:zg,ram:Bg}[t.k](),e=n.root}const r=new ie;r.add(e),this.scene.add(r),this.acts.set(t,{o:r,a:n})}reset(t){for(const e of this.acts.values())this.scene.remove(e.o);this.acts.clear(),this.st=t;for(const e of t.ents)this.addEnt(e);this.sync(),this.cs=t.p.x+2,this.cy=t.p.y,this.cz=t.p.z*.5,this.lead=0,this.hero.root.position.set(0,-99,0)}burst(t,e,n,s,r,a={}){const l=new Ht,o=this.path.at(t,e);for(let c=0;c<s;c++){const h=this.parts[this.pi],p=Math.random()*6.28,f=(a.v??4)*(.4+Math.random()*.7);h.x=o.x+(Math.random()-.5)*.4,h.y=n,h.z=o.z+(Math.random()-.5)*.4,h.vx=Math.cos(p)*f,h.vz=Math.sin(p)*f,h.vy=(a.up??3)*(.3+Math.random()),h.g=a.g??14,h.s=(a.size??.16)*(.6+Math.random()*.7),h.l=h.m=(a.life??.6)*(.7+Math.random()*.6),this.pm.setColorAt(this.pi,l.set(r[c%r.length]).multiplyScalar(1.15)),this.pi=(this.pi+1)%vo}this.pm.instanceColor&&(this.pm.instanceColor.needsUpdate=!0)}ringFx(t,e,n){const s=this.rings.reduce((a,l)=>a.l<l.l?a:l),r=this.path.at(t,n);s.l=1,s.o.position.set(r.x,e+.1,r.z)}event(t){const e=this.burst.bind(this),n=[16777215,15656146];switch(t.e){case"jump":this.hero.squash(1.3),e(t.x,t.z,t.y+.1,5,n,{v:2,up:1,g:2,size:.13,life:.35});break;case"djump":this.hero.squash(1.3),this.hero.flip(),this.ringFx(t.x,t.y,t.z),e(t.x,t.z,t.y,9,[16777215,10479871],{v:3,up:.5,g:1});break;case"wjump":this.hero.squash(1.25),e(t.x,t.z,t.y+.5,7,n,{v:2.5,up:2});break;case"dash":e(t.x,t.z,t.y+.6,9,[16777215,16765503,16739125],{v:3,up:1,g:1,life:.4});break;case"land":(t.i??0)<-6&&(this.hero.squash(.72),e(t.x,t.z,t.y+.08,6,n,{v:2.8,up:.8,g:2,size:.13,life:.35}));break;case"pound":this.hero.squash(.55),this.shake=.28,e(t.x,t.z,t.y+.1,16,n,{v:6,up:2});break;case"coin":e(t.x,t.z,t.y,6,[16769357,16777215],{v:2,up:3,size:.1,life:.4});break;case"cryst":e(t.x,t.z,t.y,26,[16765503,16777215,16757279],{v:5,up:5,g:8,life:.9});break;case"egg":e(t.x,t.z,t.y+.5,34,[11140986,16739125,1680800,16765503],{v:5,up:6,g:9,size:.2,life:1.2});break;case"ice":e(t.x,t.z,t.y+.2,10,[12578815,16777215],{v:4,up:4,g:22,life:.5});break;case"slide":case"charge":e(t.x,t.z,t.y+.1,10,[16777215,13627135],{v:4,up:2});break;case"bump":this.bumps.set(t.i,1);break;case"break":e(t.x,t.z,t.y,12,[14711375,12079663,15769722],{v:5,up:6,size:.22,g:26,life:.7}),this.shake=Math.max(this.shake,.1);break;case"item":e(t.x,t.z,t.y,10,[16769357,16777215],{v:2,up:3});break;case"power":e(t.x,t.z,t.y+.5,22,t.i===2?[16777215,10479871]:[16727390,16757696,16777215],{v:4,up:4,g:5,life:.8});break;case"stomp":case"kill":e(t.x,t.z,t.y+.4,14,[16777215,16765503,13073919],{v:5,up:4}),this.shake=Math.max(this.shake,.1);break;case"hurt":e(t.x,t.z,t.y+.6,12,[16727390,16777215],{v:5,up:4}),this.shake=.25;break;case"die":e(t.x,t.z,t.y+.6,18,[16739125,16777215,1680800],{v:6,up:6}),this.shake=.3;break;case"spring":e(t.x,t.z,t.y+.6,8,[16731501,16777215],{v:3,up:5}),this.hero.squash(1.5);break;case"check":e(t.x,t.z,t.y+2,24,[16765503,16739125,1680800,16777215],{v:4,up:6,life:1});break;case"goal":e(t.x,t.z,t.y+3,60,[16765503,16739125,1680800,16777215,16736200],{v:6,up:9,life:1.6});break;case"crush":this.shake=Math.max(this.shake,.22),e(t.x,t.z,t.y+.1,14,[12172758,16777215],{v:6,up:2});break;case"bossLand":this.shake=.5,e(t.x,t.z,t.y+.1,26,[16757084,10122598,16777215],{v:8,up:4});break;case"bossHit":this.shake=.35,e(t.x,t.z,t.y+2.6,24,[16769357,16777215,16742954],{v:6,up:6});break;case"bossDie":this.shake=.7,e(t.x,t.z,t.y+1.5,70,[16742954,16769357,9072483,16777215],{v:8,up:9,life:1.3});break;case"gate":this.shake=.3,e(t.x+2,t.z,t.y+3,30,[12170450,16777215],{v:5,up:5});break}}update(t,e,n,s,r,a){const l=this.st,o=l.p,c=(D,H)=>D+(H-D)*e,h=Math.atan2(o.fx,o.fz);let p=c(o.px,o.x),f=c(o.py,o.y),d=c(o.pz,o.z);if($e.t.value=n,o.dead&&(f+=Math.sin(Math.min(1,o.dead/50)*Math.PI)*2.2-(o.dead>25?((o.dead-25)/12)**2:0)),this.place(this.hero.root,p,f,d),this.hero.update({vx:o.vx,vy:o.vy,vz:o.vz,onG:o.onG,wall:o.wall,dash:o.dash,pound:o.pound,glide:o.glide,dir:o.wall?Math.atan2(o.wx,o.wz):h,pow:o.pow,dead:o.dead,win:l.done&&o.onG,inv:o.inv},t,n),o.dash>0&&t>0){const D=this.ghosts.reduce((H,nt)=>H.l<nt.l?H:nt);D.l<.72&&(D.l=1,D.o.position.copy(this.hero.root.position),D.o.position.y+=.05),this.burst(p-o.fx*.4,d-o.fz*.4,f+.6,2,[16765503,16777215,16747066],{v:1,up:.8,g:0,size:.2,life:.35})}for(const D of this.ghosts)D.l=Math.max(0,D.l-t*3.6),D.o.visible=D.l>.02,D.o.material.opacity=D.l*.42,D.o.scale.setScalar(.75+D.l*.4);for(const D of this.rings){D.l=Math.max(0,D.l-t*3),D.o.visible=D.l>.02,D.o.material.opacity=D.l*.9;const H=.3+(1-D.l)*1.3;D.o.scale.set(H,H,.4)}o.wall&&Math.random()<.4&&this.burst(p+o.wx*.3,d+o.wz*.3,f+1,1,[16777215],{v:.5,up:1,g:2,size:.1,life:.35}),o.glide&&Math.random()<.3&&this.burst(p,d,f+.8,1,[16777215,10479871],{v:1,up:0,g:2,size:.1}),o.onG&&Math.hypot(o.vx,o.vz)>6&&Math.random()<.16&&this.burst(p,d,f+.08,1,[16777215,15656146],{v:.8,up:1.2,g:3,size:.12,life:.4});let _=Math.max(...[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]].map(([D,H])=>Jn(l,o.x+D,o.y+.05,o.z+H)));for(let D=Math.floor(o.y);D>_;D--)if(tr(l,o.x,D-.5,o.z)===Ut.OneWay){_=D;break}for(const D of l.ents)(D.k==="mplat"||D.k==="fplat")&&!D.off&&D.y<=o.y+.1&&D.y>_&&Math.abs(D.x-o.x)<D.w/2&&Math.abs(D.z-o.z)<D.d/2&&(_=D.y);this.blob.visible=_>-2&&!o.dead;{const D=this.path.at(p,d),H=Math.max(0,f-_);this.blob.position.set(D.x,_+.03,D.z),this.blob.scale.setScalar(.95+Math.min(.4,H*.06)),this.blob.material.opacity=o.onG?.3:Math.max(.4,.6-H*.02)}this.sync();for(const[D,H]of this.bumps){const nt=this.blocks.get(D),lt=H-t*5;nt&&(nt.position.y=Math.floor(Math.floor(D/ke)/l.def.w)+.5+Math.sin(Math.max(0,lt)*Math.PI)*.35),lt<=0?this.bumps.delete(D):this.bumps.set(D,lt)}const v=r?20:27;for(const D of l.ents){let H=this.acts.get(D);H||(this.addEnt(D),H=this.acts.get(D));const nt=c(D.px,D.x),lt=H.o;if(lt.visible=!D.off&&Math.abs(nt-this.cs)<v&&!(D.k==="fplat"&&D.st===2&&D.t>60),!lt.visible)continue;this.place(lt,nt,c(D.py,D.y),c(D.pz,D.z));const yt=lt.children[0],K=yt.userData;if(H.a)H.a.tick(n,D,t);else switch(D.k){case"coin":yt.rotation.y=n*3.4+D.x*.4;break;case"cryst":yt.rotation.y=n*1.6,yt.position.y=Math.sin(n*2.2)*.12;break;case"egg":yt.rotation.y=Math.sin(n*1.3)*.6,yt.position.y=Math.abs(Math.sin(n*3))*.12;break;case"berry":yt.rotation.y=n*2;break;case"feather":yt.rotation.z=Math.sin(n*4)*.35;break;case"wind":yt.children.forEach((_t,ot)=>{const vt=D.ay>0,gt=pt(ot*3+1),Ft=vt?D.ay*.9:D.ax*2.4,le=vt?D.n:D.w,Lt=((gt*le+n*Ft*(.8+gt*.4))%le+le)%le/le,Wt=Math.sin(Lt*Math.PI),jt=.8+gt*1.2;vt?(_t.position.set((pt(ot*5)-.5)*(D.w-.8),Lt*D.n,(pt(ot*9)-.5)*(D.d-.8)),_t.scale.set(.07*Wt+.001,jt,.07)):(_t.position.set((Lt-.5)*D.w,.8+pt(ot*5)*(D.n-1),(pt(ot*9)-.5)*(D.d-2)),_t.scale.set(jt*1.3,.06*Wt+.001,.06))});break;case"fplat":yt.position.x=D.st===1?Math.sin(n*60)*.05:0;break;case"spring":{const _t=D.t>0?Math.sin(D.t/18*Math.PI)*.7:0;K.top.position.y=.58+_t,K.c.scale.y=1+_t*2;break}case"firebar":K.arm.rotation.y=-D.ph;break;case"shock":yt.scale.set(D.w,1,D.w),yt.position.y=Math.sin(n*40)*.04;break;case"goal":K.bell.rotation.x=l.done?Math.sin(n*9)*.55:Math.sin(n*1.4)*.05;break;case"check":{const _t=D.st?2.1:.8;K.f.position.y+=(_t-K.f.position.y)*Math.min(1,t*5),K.m.color.set(D.st?16739125:10134456);const ot=K.geo.attributes.position;for(let vt=0;vt<ot.count;vt++)ot.setZ(vt,Math.sin(n*6-ot.getX(vt)*4)*.12*ot.getX(vt));ot.needsUpdate=!0,K.geo.computeVertexNormals();break}}}for(const D of this.moving)D(n,t);const m=new Ee;this.parts.forEach((D,H)=>{if(D.l<=0){D.s&&(D.s=0,this.pm.setMatrixAt(H,m.makeScale(0,0,0)));return}D.l-=t,D.vy-=D.g*t,D.x+=D.vx*t,D.y+=D.vy*t,D.z+=D.vz*t;const nt=D.s*Math.max(0,Math.min(1,D.l/D.m*1.6));m.makeScale(nt,nt,nt).setPosition(D.x,D.y,D.z),this.pm.setMatrixAt(H,m)}),this.pm.instanceMatrix.needsUpdate=!0;const g=D=>1-Math.exp(-D*t);if(!o.dead){this.lead+=((l.done?0:o.fx*(r?1.1:2.4)*Math.min(1,.2+Math.abs(o.vx)/8))-this.lead)*g(2),this.cs+=(p+this.lead-this.cs)*g(7),this.cz+=(d*.55-this.cz)*g(5);const D=f-this.cy;this.cy+=D*g(o.onG||o.wall?5:Math.abs(D)>2.6?6:1.2)}const M=l.def.arena&&o.x>l.def.arena[0]+2&&o.x<l.def.arena[1]+1,T=r?4:8,x=Math.max(T,this.cs),y=Math.tan(s.fov*Math.PI/360)*2,b=l.done?12:Math.min(26,Math.max(M?20:17,(M?11.5:9.8)/(y*s.aspect)));this.dist=this.dist?this.dist+(b-this.dist)*g(2.5):b;const u=(this.path.at(x-3).a+this.path.at(x+3).a+this.path.at(x).a)/3,S=this.path.at(x,this.cz),w=-Math.sin(u),E=Math.cos(u),C=this.dist*y,L=l.done?.22:this.pal.base==="cave"?.4:.47,N=this.cy+1.1+(r?-C*.1:C*.07),k=this.shake*this.shake*1.5;this.shake=Math.max(0,this.shake-t*.9);const U=(Math.random()-.5)*k*3,W=(Math.random()-.5)*k*3,V=this.dist*Math.cos(L),$=this.dist*Math.sin(L);s.position.set(S.x+w*V+Math.cos(u)*U,N+$+W,S.z+E*V+Math.sin(u)*U),s.lookAt(S.x+Math.cos(u)*U,N+W,S.z+Math.sin(u)*U),s.updateMatrixWorld();{const D=this.hero.root.position.clone();$e.hero.value.copy(D),$e.seeY.value=D.y,D.y+=.7;const H=D.clone().applyMatrix4(s.matrixWorldInverse).z*-1,nt=D.project(s);$e.see.value.set((nt.x+1)/2*a[0],(nt.y+1)/2*a[1],a[1]/(y*H)*1.9,H)}if(this.fx.position.copy(s.position),this.auroraM&&(this.auroraM.uniforms.t.value=n),this.snow){const D=this.snow.uniforms;D.t.value=n,D.c.value.set(S.x+w*3,N,S.z+E*3),D.k.value=a[1]/y}if(this.sky.position.copy(s.position),this.sea&&(this.sea.position.x=S.x,this.sea.position.z=S.z),this.sun.target.position.set(S.x,this.cy+1,S.z),this.sun.position.set(S.x+w*9-Math.cos(u)*11,this.cy+32,S.z+E*9-Math.sin(u)*11),this.lamp){const D=this.path.at(p,d+2);this.lamp.position.set(D.x,f+3,D.z)}this.pal.base==="castle"&&Math.random()<.25&&this.burst(x+(Math.random()-.5)*24,-7,0,1,this.pal.glow.slice(2),{v:.5,up:5,g:-1,size:.1,life:2.2})}dispose(){var t,e,n;$e.see.value.z=0,this.scene.traverse(s=>{const r=s;r.isMesh&&r.geometry.dispose(),r.isInstancedMesh&&r.dispose()}),this.terr.dispose(),this.env.dispose(),(t=this.snow)==null||t.dispose(),(e=this.auroraM)==null||e.dispose(),(n=this.sun.shadow.map)==null||n.dispose()}}const Fn=[[-7.5,1,2.2],[-2.4,1,-.4],[2.8,1,1.9],[7.6,1.5,-.6],[18,1,2.2],[23,1,-.4],[28,1.3,1.9],[33,1.8,-.6]],c_=[0,25.5],Xc=[[-7,1.2,4.2,3.6,1,6541900,13207368,!1],[-2,.2,3.6,3.4,.99,5884266,12157016,!1],[3,.8,3.8,3.5,.995,8835154,13604192,!1],[8,-.8,3.6,3.2,1.49,9075314,8020594,!1],[18,1.2,4,3.6,1,15792127,9084100,!0],[23,.2,3.6,3.4,.99,14872828,8230342,!0],[28,.8,3.8,3.5,1.295,15332351,9084100,!0],[33.2,-.8,3.6,3.2,1.79,13032178,6981304,!0]];class h_{constructor(t){at(this,"scene",new wa);at(this,"hero",new iu);at(this,"at");at(this,"pos");at(this,"curve");at(this,"pads",[]);at(this,"fogs",[]);at(this,"sky",new Te(new On(170,32,20),sl([3117032,10345727,15399679],.95,1)));at(this,"cx");at(this,"dir",.4);at(this,"clouds");at(this,"ring");at(this,"sun");at(this,"zoom",0);at(this,"hop",0);at(this,"holder",new ie);at(this,"anim",[]);for(this.at=Math.min(Fn.length-1,Qt.done);this.at>0&&!Fi(this.at);)this.at--;this.pos=this.at,this.cx=Fn[this.at][0];const e=this.scene,n=new Ea(12577535,40,110);e.fog=n,this.sky.renderOrder=-10,this.sky.frustumCulled=!1,e.add(this.sky,new Eh(13496063,8365658,1.3)),e.environment=nu(t,[3117032,10345727,15399679],7319130).texture,e.environmentIntensity=.55;const s=new Ah(16773327,2.9);s.position.set(-9,20,12),s.castShadow=!0,s.shadow.mapSize.setScalar(2048);const r=s.shadow.camera;r.left=-16,r.right=16,r.top=13,r.bottom=-13,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,s.shadow.radius=2,e.add(s,s.target),this.sun=s,e.add(new Te(new _r(165,64).rotateX(-Math.PI/2),Qh({deep:1212600,light:3523804,foam:15400191,sky:10345727},n)));const a=new je({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),l=new je({color:8384740,transparent:!0,opacity:.42,depthWrite:!1}),o=[va({lip:5226309,moss:7319103,mossAmt:.8},!1),va({lip:15398143,moss:15792383,mossAmt:.8},!1)],c=[new Pe,new Pe],h=new Pe,p=[],f=[],d=(u,S)=>Xc.find(w=>Math.hypot((u-w[0])/w[2],(S-w[1])/w[3])<.86);this.curve=new dh(Fn.map(u=>new O(...u)),!1,"catmullrom",.6);const _=Array.from({length:151},(u,S)=>this.curve.getPoint(S/150)),v=(u,S,w)=>!_.some(E=>Math.hypot(E.x-u,E.z-S)<w)&&!(w>.5&&Fn.some(E=>Math.abs(E[0]-u)<1.3&&S>E[2]));Xc.forEach(([u,S,w,E,C,L,N,k],U)=>{const W=c[k?1:0],V=44,$=H=>{const nt=H/V*Math.PI*2;return 1+.05*Math.sin(nt*3+U*2)+.035*Math.sin(nt*7+U)+.02*Math.sin(nt*13+U*5)},D=(H,nt,lt)=>{const yt=H/V*Math.PI*2,K=$(H%V)*nt;return[u+Math.cos(yt)*w*K,lt,S+Math.sin(yt)*E*K]};for(let H=0;H<V;H++){const nt=(H+.5)/V*Math.PI*2,lt=[Math.cos(nt)*.9,.35,Math.sin(nt)*.9],yt=H*.55,K=yt+.55,_t=vt=>[vt[0]*1.4,vt[2]*1.4,0],ot=[D(H+1,1.02,C),D(H,1.02,C),[u,C,S],[u,C,S]];W.quad(ot,[0,1,0],L,1,k?mt.snow:U===3?mt.paver:mt.grass,ot.map(_t)),W.quad([D(H+1,1.03,C-.42),D(H,1.03,C-.42),D(H,1.02,C),D(H+1,1.02,C)],lt,L,[.8,.8,1,1],mt.lip,[[K,0,.6],[yt,0,.6],[yt,0,0],[K,0,0]]),W.quad([D(H+1,1.06,-.2),D(H,1.06,-.2),D(H,1,C),D(H+1,1,C)],lt,N,[.6,.6,1,1],mt.earth,[[K*1.6,0,2],[yt*1.6,0,2],[yt*1.6,C*1.6,0],[K*1.6,C*1.6,0]]),W.quad([D(H+1,1.24,-.12),D(H,1.24,-.12),D(H,1.03,.26),D(H+1,1.03,.26)],[lt[0]*.4,.9,lt[2]*.4],k?14478328:16114349,1,k?mt.snow:mt.sand)}for(const[H,nt,lt,yt,K]of[[l,1.05,1.55,.012,0],[a,1.21,1.27,.03,1]]){const _t=new Pe;for(let gt=0;gt<V;gt++)_t.quad([D(gt,nt,yt),D(gt+1,nt,yt),D(gt+1,lt,yt),D(gt,lt,yt)],[0,1,0],16777215);const ot=_t.mesh(H,!1,!1),vt=new ie;ot.position.set(-u,0,-S),vt.position.set(u,0,S),vt.add(ot),vt.renderOrder=1,e.add(vt),K&&this.anim.push(gt=>{const Ft=1+Math.sin(gt*1.1+U)*.018;vt.scale.set(Ft,1,Ft)})}for(let H=0;H<7;H++){const nt=H*2.4+U,lt=1.12+pt(H+U*9)*.2,yt=u+Math.cos(nt)*w*lt,K=S+Math.sin(nt)*E*lt;W.add(A.low,k?14215416:11121348,yt,.02,K,{s:[.28+pt(H)*.25,.25+pt(H*3)*.3,.3],n:.5,m:mt.rock,g:.6})}if(!k&&U<3)for(let H=0;H<230;H++){const nt=pt(H+U*77)*6.28,lt=Math.sqrt(pt(H*3+U))*.98,yt=u+Math.cos(nt)*w*lt,K=S+Math.sin(nt)*E*lt;v(yt,K,.38)&&(H%9?p:f).push([yt,C,K,.16+pt(H*7)*.14,pt(H*13)])}}),_.forEach((u,S)=>{const w=this.curve.getTangent(S/150),E=c[u.x>13?1:0];if(!d(u.x,u.z)&&u.x>11.2&&u.x<14.6){if(E.add(A.rbox,S%2?12089928:10840636,u.x,u.y-.04,u.z,{s:[.24,.1,1.1],r:[0,-Math.atan2(w.z,w.x),0],m:mt.wood}),S%3===0)for(const L of[-1,1])E.add(A.cyl,8212272,u.x-w.z*L*.55,u.y+.12,u.z+w.x*L*.55,{s:[.06,.7,.06],m:mt.wood});return}Fn.some(L=>Math.hypot(L[0]-u.x,L[2]-u.z)<.75)||S%2&&E.add(A.low,u.x>14?7316440:16773321,u.x,u.y,u.z,{s:[.19,.07,.17],n:.2,r:[0,S,0],m:mt.sand})});const[m,g]=c;for(let u=0;u<60;u++){const S=u*2.4,w=1.2+pt(u)*2.4,E=-7+Math.cos(S)*w,C=1.1+Math.sin(S)*w*.85;!v(E,C,.75)||Math.hypot(E+8.6,C+.6)<1.1||C>2.6&&u%2||(u%3<2?ii(m,E,1,C,.4+pt(u*3)*.16,pt(u*7)):mr(m,E,1,C,.4,5029706))}const M=(u,S,w,E)=>{m.add(A.rbox,16773334,u,1+w*.45,S,{s:[w*1.2,w*.95,w],m:mt.sand}),m.add(A.pyr,E,u,1+w*1.25,S,{s:[w*1.05,w*.8,w*.95],r:[0,.785,0],m:mt.wood}),m.add(A.rbox,9065520,u,1+w*.3,S+w*.5,{s:[w*.28,w*.55,w*.06]});for(const C of[-1,1])h.add(A.box,10476799,u+C*w*.37,1+w*.5,S+w*.51,{s:[w*.2,w*.2,w*.04]});m.add(A.cyl,10133940,u+w*.35,1+w*1.45,S-w*.15,{s:[w*.1,w*.5,w*.1]})};M(-8.8,-.7,.9,14832703),M(-7.5,-1.3,.7,4884184),M(-9.9,.2,.62,15769648);for(const[u,S,w]of[[-2.6,-2,1.5],[-1.2,-2.3,1.2],[-3.9,-1.7,1],[-.1,-1.7,.8]])for(let E=0;E<4;E++)m.add(A.low,E%2?7041216:5725350,u+(pt(E+w)-.5)*w,.8+(pt(E*3+w)-.3)*w*.7,S+(pt(E*5+w)-.5)*w*.7,{s:[w*.85,w*1.1,w*.8],n:.5,m:mt.rock,g:.5});m.add(A.ball,789024,-2.5,1.25,-.98,{s:[.6,.8,.22]});for(let u=0;u<7;u++)xi(h,-4.4+u*.68,1+(u===3?1.6:0),-.95-pt(u)*.5+(u===3?-.4:0),.4+pt(u*5)*.25,[6287615,13073919,16743126][u%3]);for(let u=0;u<12;u++){const S=-4.2+pt(u)*4.4,w=.4+pt(u*3)*2.6;v(S,w,.7)&&nr(m,S,.99,w,.3+pt(u*7)*.25,[9067775,16739024,3526848][u%3],15793663)}for(let u=0;u<5;u++){m.add(A.cyl,u%2?15058088:13870988,3,1.5+u*1.05,-.6,{s:[1.05-u*.1,1.05,1.05-u*.1],m:mt.stone}),m.add(A.cyl,11107176,3,1+u*1.05,-.6,{s:[1.15-u*.1,.14,1.15-u*.1],m:mt.sand});for(let S=0;S<3;S++){const w=1.57+(S-1)*.9+u*.3,E=1.03-u*.1;h.add(A.box,16764794,3+Math.cos(w)*E,1.6+u*1.05,-.6+Math.sin(w)*E,{s:[.05,.42,.2],r:[0,-w,0],shade:1.3})}}m.add(A.cone,13918287,3,6.9,-.6,{s:[1,1.7,1],m:mt.wood});for(let u=0;u<26;u++)m.add(A.rbox,12089928,3+Math.cos(u*.43)*(1.25-u*.015),1.2+u*.18,-.6+Math.sin(u*.43)*(1.25-u*.015),{s:[.42,.09,.4],r:[0,-u*.43,0],m:mt.wood});for(let u=0;u<26;u++){const S=u*2.4,w=1.8+pt(u)*1.5,E=3+Math.cos(S)*w,C=.8+Math.sin(S)*w*.9;v(E,C,.7)&&C<2.7&&(u%2?mr(m,E,.99,C,.42,7129175):ii(m,E,.99,C,.4,.1+pt(u)*.3))}{const u=new ie,S=new hi(.9,.4,8,1).translate(.45,0,0),w=new Te(S,new Ca({color:16765503,side:2}));F(u,A.pole,Z(16049864),0,0,0,[.03,1,.03]),w.position.y=.3,u.add(w),u.position.set(3,8.1,-.6),e.add(u),this.anim.push(E=>{const C=S.attributes.position;for(let L=0;L<C.count;L++)C.setZ(L,Math.sin(E*7-C.getX(L)*6)*.1*C.getX(L));C.needsUpdate=!0})}const T=(u,S,w,E,C,L,N,k,U)=>{u.add(A.rbox,E,S,w+.9,-2.1,{s:[2.6,2,1.7],m:mt.stone}),u.add(A.rbox,C,S,w+2.3,-2.4,{s:[1.3,1.6,1.1],m:mt.stone}),u.add(A.cone,L,S,w+3.7,-2.4,{s:[.95,1.3,.95],m:mt.wood});for(const W of[-1,1])u.add(A.cyl,C,S+W*1.4,w+1.4,-2,{s:[.55,3,.55],m:mt.stone}),u.add(A.cyl,U,S+W*1.4,w+2.85,-2,{s:[.66,.22,.66]}),u.add(A.cone,L,S+W*1.4,w+3.6,-2,{s:[.75,1.4,.75],m:mt.wood}),h.add(A.box,k,S+W*.75,w+1.3,-1.23,{s:[.22,.4,.05],shade:1.4}),h.add(A.box,k,S+W*1.4,w+2,-1.45,{s:[.18,.4,.05],shade:1.4}),u.add(A.box,L,S+W*.42,w+2.35,-1.83,{s:[.3,.8,.04]});for(let W=-2;W<=2;W++)u.add(A.rbox,U,S+W*.5,w+2.05,-1.4,{s:[.32,.4,.32]});u.add(A.rbox,U,S,w+.55,-1.24,{s:[1,1.4,.14]}),h.add(A.box,N,S,w+.45,-1.15,{s:[.7,1.1,.05],shade:1.5});for(let W=0;W<4;W++)u.add(A.box,2826800,S-.27+W*.18,w+.45,-1.11,{s:[.04,1.1,.03]})};T(m,8,1.5,7628159,8614800,11740734,16742954,16756794,10128040),T(g,33,1.8,6983103,8035790,4405432,6283519,10483455,11850480);for(let u=0;u<9;u++){const S=u*2.4,w=8+Math.cos(S)*2.6,E=-.6+Math.sin(S)*2.2;v(w,E,.7)&&E>-1.2&&m.add(A.low,5917274,w,1.6,E,{s:[.35,.3,.3],n:.5,m:mt.rock}),h.add(A.low,16742954,8+Math.cos(S)*3.9,.06,-.8+Math.sin(S)*3.5,{s:[.35,.06,.25],shade:1.4})}for(let u=0;u<46;u++){const S=u*2.4,w=1.3+pt(u*2)*2.4,E=18+Math.cos(S)*w,C=1+Math.sin(S)*w*.85;!v(E,C,.75)||C>2.4&&u%2||(u%3?ii(g,E,1,C,.38+pt(u*3)*.2,.8,!0):g.add(A.blob,16054783,E,.95,C,{s:[.45,.24,.38],m:mt.snow,n:.1}))}g.add(A.ball,16777215,16,1.25,3.2,{s:.36,m:mt.snow}),g.add(A.ball,16777215,16,1.72,3.2,{s:.26,m:mt.snow}),g.add(A.cone,16747050,16.04,1.72,3.5,{s:[.05,.24,.05],r:[Math.PI/2,0,0]});for(const u of[-1,1])g.add(A.ball,2300460,16+u*.09,1.8,3.42,{s:.035}),g.add(A.pole,8212272,16+u*.45,1.4,3.2,{s:[.02,.5,.02],r:[0,0,-u*1]});g.add(A.cyl,2761779,16,2.05,3.2,{s:[.17,.26,.17]}),g.add(A.cyl,2761779,16,1.94,3.2,{s:[.27,.04,.27]}),g.add(A.tor,14693962,16,1.53,3.2,{s:[.2,.2,.22],r:[Math.PI/2,0,0]});for(const[u,S,w]of[[22.8,-2,1.5],[24.3,-2.2,1.2],[21.5,-1.7,1]])for(let E=0;E<4;E++)g.add(A.low,E%2?9224428:7316438,u+(pt(E+w)-.5)*w,.8+(pt(E*3+w)-.3)*w*.7,S+(pt(E*5+w)-.5)*w*.7,{s:[w*.85,w*1.1,w*.8],n:.5,m:mt.rock,g:.5});g.add(A.ball,663352,22.9,1.25,-.98,{s:[.6,.8,.22]});for(let u=0;u<7;u++)xi(h,21+u*.68,1+(u===3?1.6:0),-.95-pt(u)*.5+(u===3?-.4:0),.4+pt(u*5)*.25,[10483455,8239359,14220287][u%3]);for(const[u,S,w]of[[28,-1,5.5],[26.6,-1.4,3.6],[29.4,-1.5,4.2],[30.2,-.9,2.6]])g.add(A.cone,7043248,u,1+w/2,S,{s:[w*.32,w,w*.3],r:[0,u,0],m:mt.rock,g:.45}),g.add(A.cone,15923455,u,1+w*.82,S,{s:[w*.125,w*.37,w*.118],r:[0,u,0],m:mt.snow,g:.85});for(let u=0;u<34;u++)h.add(A.box,[6160304,5822463,11566591][Math.floor(u/11.4)],25.2+u*.16,7+Math.sin(u*.35)*.4,-2+Math.cos(u*.28)*.5,{s:[.12,1.2+Math.sin(u*.9)*.35,.03],shade:1.1,g:.1});for(let u=0;u<9;u++)g.add(A.low,15135999,14+u*2.6+pt(u),.05,u%2?6+pt(u)*2:-6-pt(u)*3,{s:[.9,.4,.7],n:.4,r:[0,u,0],m:mt.ice});for(let u=0;u<12;u++)m.add(A.low,12174036,-13+u*2.4+pt(u),.1,u%2?5.6+pt(u)*2:-6-pt(u)*3,{s:[.6,.5,.5],n:.5,r:[0,u,0],m:mt.rock});for(let u=0;u<9;u++){const S=-34+u*11,w=-26-pt(u)*14,E=3+pt(u*3)*4;c[S>12?1:0].add(A.blob,S>12?15003899:6273128,S,-.4,w,{s:[E*1.6,E*.7,E],n:.2,m:S>12?mt.snow:mt.leaf,g:.5})}e.add(m.mesh(o[0]),g.mesh(o[1]),h.mesh($n,!1,!1));const x=jh(),y=(u,S,w)=>{const E=new wo(u,x,S.length),C=new nn,L=new Ht;S.forEach(([N,k,U,W,V],$)=>{C.position.set(N,k-.02,U),C.rotation.set(0,V*6.28,0),C.scale.setScalar(W),C.updateMatrix(),E.setMatrixAt($,C.matrix),E.setColorAt($,L.set(w(V)))}),E.receiveShadow=!0,e.add(E)};y(tu(6),p,u=>u>.5?7329872:5621064),y(eu(),f.map(u=>[u[0],u[1],u[2],u[3]*1.5,u[4]]),u=>[16777215,16769357,16744368,16734797][Math.floor(u*4)]);for(let u=0;u<3;u++){const S=new ie;F(S,A.soft,Z(11559471),0,0,0,[1.3,.4,.55]),F(S,A.pole,Z(8212272),0,.8,0,[.03,1.5,.03]),F(S,A.pyr,Z(u%2?16777215:16747100,.05),.05,.95,0,[.6,1.3,.04]),Ue(S),e.add(S),this.anim.push(w=>{const E=w*.05+u*2;S.position.set(-2+u*15+Math.cos(E)*5,.12+Math.sin(w*1.4+u)*.04,u%2?-9:7.5+Math.sin(E)),S.rotation.set(0,u,Math.sin(w*1.2+u)*.07)})}for(let u=0;u<6;u++){const S=new ie,w=[-1,1].map(E=>{const C=new ie;return F(C,A.leaf,Z(16777215,.1),E*.2,0,0,[.23,.2,.16]),S.add(C),C});F(S,A.ball,Z(16185078,.1),0,0,0,[.07,.06,.17]),e.add(S),this.anim.push(E=>{const C=E*.35+u*1.7,L=4+u*.6;S.position.set(-8+u*8+Math.cos(C)*L,5+u%3*.8+Math.sin(C*2)*.3,Math.sin(C)*L*.7-1),S.rotation.y=-C;const N=Math.sin(E*9+u)*.5;w[0].rotation.z=-N,w[1].rotation.z=N})}const b=new Pe;for(let u=0;u<20;u++)oa(b,-40+u*5.6,5+pt(u)*9,-24-pt(u*3)*16,1.8+pt(u*7)*1.8);this.clouds=b.mesh(er,!1,!1),e.add(this.clouds),Fn.forEach((u,S)=>{const w=new ie;w.position.set(u[0],u[1],u[2]),F(w,A.cyl,Z(16777215,0,0,.5),0,.02,0,[.64,.14,.64]);for(let L=0;L<10;L++)F(w,A.ball,Z(16765503,.1,.6,.3),Math.cos(L*.628)*.57,.1,Math.sin(L*.628)*.57,.035);Ue(w),w.traverse(L=>{L.receiveShadow=!0}),e.add(w);const E=new Te(A.cyl,new Rs({roughness:.3}));E.position.set(u[0],u[1]+.1,u[2]),E.scale.set(.5,.1,.5),E.receiveShadow=!0,e.add(E),this.pads.push(E);const C=new ie;if(C.position.set(u[0],u[1],u[2]),S)for(let L=0;L<9;L++)F(C,A.low,Z(13227754,.06,0,.95),Math.cos(L*2.4)*(.5+L*.16),.9+L%3*.75,Math.sin(L*2.4)*(.4+L*.1)-.9,[1.05,.75,.8]);e.add(C),this.fogs.push(C)}),this.ring=new Te(A.tor,new je({color:16777215,transparent:!0,opacity:.8})),this.ring.rotation.x=Math.PI/2,e.add(this.ring),this.holder.scale.setScalar(1.15),this.holder.add(this.hero.root),e.add(this.holder),this.refresh(!0)}refresh(t=!1){Fn.forEach((e,n)=>{this.pads[n].material.color.set(n<Qt.done?3130733:Fi(n)?16739125:10134456),this.fogs[n].userData.open=Fi(n),t&&(this.fogs[n].visible=!Fi(n))}),this.hero.dress(Qt.fit,Qt.hat)}tickle(){this.hop=1,this.hero.squash(.6)}get moving(){return Math.abs(this.pos-this.at)>.01}go(t){return!Fi(t)||t===this.at?!1:(this.at=t,!0)}pick(t,e,n,s,r){let a=-1,l=80;return Fn.forEach((o,c)=>{const h=new O(o[0],o[1]+.5,o[2]).project(n),p=Math.hypot((h.x+1)/2*s-t,(1-h.y)/2*r-e);p<l&&(l=p,a=c)}),a}update(t,e,n,s){const r=s==="title",a=s==="shop";this.hop=Math.max(0,this.hop-t*2.4),$e.t.value=e,$e.see.value.z=0;const l=this.at-this.pos,o=Math.sign(l)*Math.min(Math.abs(l),t*1.5);this.pos+=o;const c=this.pos/(Fn.length-1),h=this.curve.getPoint(c),p=Math.abs(o)>1e-4;if(p){const x=this.curve.getTangent(c).multiplyScalar(Math.sign(o));this.dir=Math.atan2(x.x,x.z)}this.holder.position.set(h.x,h.y+.14+Math.sin(this.hop*Math.PI)*.7,h.z),$e.hero.value.copy(this.holder.position),this.hero.update({vx:p?6:0,vy:0,vz:0,onG:!this.hop,wall:0,dash:0,pound:0,glide:!1,dir:p?this.dir:a?Math.sin(e*.8)*.7:.3,pow:0,dead:0,win:!1,inv:0},t,e);for(const x of this.anim)x(e,t);this.fogs.forEach(x=>{x.userData.open&&x.visible&&(x.scale.multiplyScalar(1-t*1.6),x.position.y+=t*1.5,x.scale.x<.1&&(x.visible=!1)),x.children.forEach((y,b)=>{y.position.x+=Math.sin(e*.8+b)*.0015})});const f=Fn[this.at],d=1+e*.8%1*.7;this.ring.position.set(f[0],f[1]+.15,f[2]),this.ring.scale.set(.55*d,.55*d,.2),this.ring.material.opacity=.9-e*.8%1*.9,this.clouds.position.x=Math.sin(e*.03)*8;const _=n.aspect<1,v=Math.tan(n.fov*Math.PI/360)*2,m=_?Math.min(24,9/(v*n.aspect)):Math.min(26,Math.max(17,28/(v*n.aspect))),g=c_[Je[this.at].world],M=r?g+Math.sin(e*.12)*4:_?h.x:g+(h.x-g)*.3;this.cx+=(M-this.cx)*(1-Math.exp(-3*t));const T=_?r?2.5:-.3:r?2.6:.6;if(n.position.set(this.cx,T+m*.52,m*.86),n.lookAt(this.cx,T,0),this.sun.position.x=this.cx-9,this.sun.target.position.x=this.cx,this.zoom+=((a?1:0)-this.zoom)*(1-Math.exp(-6*t)),this.zoom>.002){const x=this.zoom*this.zoom*(3-2*this.zoom),y=_?7.4:5.4,b=_?0:n.aspect*.92,u=_?-.45:.85,S=n.position.clone(),w=n.quaternion.clone();n.position.set(h.x+b,h.y+u+1.1,h.z+y),n.lookAt(h.x+b,h.y+u+.1,h.z),n.position.lerpVectors(S,n.position.clone(),x),n.quaternion.slerpQuaternions(w,n.quaternion.clone(),x)}this.sky.position.copy(n.position)}}const Sn=new Set;let Gi=!1,vi=!1,ki=!1,ir=0,sr=0,us=null,Ws=0,Xs=0,qc=0,So=-1e9,Fo=!1,Ks=!1,sa=[!1,!1,!1];const rr={jump:!1,dash:!1,stomp:!1},ai={x:0,ok:!1,esc:!1};let ou=matchMedia("(pointer: coarse)").matches;const lu=["Space","KeyK"],u_=["ShiftLeft","ShiftRight","KeyJ","KeyX"],f_=["KeyC","KeyE","KeyL"];addEventListener("keydown",i=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat&&(Sn.add(i.code),lu.includes(i.code)&&(Gi=!0),u_.includes(i.code)&&(vi=!0),f_.includes(i.code)&&(ki=!0),(i.code==="ArrowLeft"||i.code==="KeyA")&&(ai.x=-1),(i.code==="ArrowRight"||i.code==="KeyD")&&(ai.x=1),(i.code==="Space"||i.code==="Enter")&&(ai.ok=!0),(i.code==="Escape"||i.code==="KeyP")&&(ai.esc=!0))});addEventListener("keyup",i=>Sn.delete(i.code));function d_(){Gi=vi=ki=!1}function cu(){Sn.clear(),Gi=vi=ki=!1,rr.jump=rr.dash=rr.stomp=!1,ir=sr=0,Ks=Fo=!1,us=null,ai.x=0,ai.ok=ai.esc=!1,la(0,0,!1)}addEventListener("blur",cu);let Qn,hu;function la(i,t,e){Qn&&(Qn.classList.toggle("on",e),hu.style.transform=`translate(${i}px,${t}px)`)}function p_(i){const t=i.querySelector("#zone");Qn=i.querySelector("#stick"),hu=i.querySelector("#nub");const e={passive:!1};t.addEventListener("touchstart",s=>{if(s.preventDefault(),ou=!0,us!==null)return;const r=s.changedTouches[0],a=performance.now();us=r.identifier,Ws=r.clientX,Xs=r.clientY,ir=sr=0,Ks=Fo&&a-So<260,qc=a,Qn.style.left=Ws+"px",Qn.style.top=Xs+"px",la(0,0,!0)},e),t.addEventListener("touchmove",s=>{s.preventDefault();for(const r of Array.from(s.changedTouches))if(r.identifier===us){let a=r.clientX-Ws,l=r.clientY-Xs;const o=46,c=Math.hypot(a,l);if(c>o){const p=1-o/c;Ws+=a*p,Xs+=l*p,a-=a*p,l-=l*p,Qn.style.left=Ws+"px",Qn.style.top=Xs+"px"}const h=c<9?0:Math.min(1,.35+(c-9)/22)/c*(c>o?c/o:1);ir=a*h,sr=l*h,Ks&&c>14&&(Ks=!1,vi=!0),la(a,l,!0)}},e);const n=s=>{s.preventDefault();for(const r of Array.from(s.changedTouches))r.identifier===us&&(us=null,ir=sr=0,Ks=!1,So=performance.now(),Fo=So-qc<230,la(0,0,!1),Qn.style.left=Qn.style.top="")};t.addEventListener("touchend",n,e),t.addEventListener("touchcancel",n,e);for(const s of["jump","dash","stomp"]){const r=i.querySelector("#b-"+s),a=l=>o=>{o.preventDefault(),rr[s]=l,r.classList.toggle("on",l),l&&(s==="jump"?Gi=!0:s==="dash"?vi=!0:ki=!0)};r.addEventListener("touchstart",a(!0),e),r.addEventListener("touchend",a(!1),e),r.addEventListener("touchcancel",a(!1),e),r.addEventListener("mousedown",a(!0)),r.addEventListener("mouseup",a(!1)),r.addEventListener("mouseleave",a(!1))}}function m_(){var a,l,o,c,h,p,f,d,_,v;let i=ir,t=sr,e=rr.jump||lu.some(m=>Sn.has(m));(Sn.has("ArrowLeft")||Sn.has("KeyA"))&&(i=-1),(Sn.has("ArrowRight")||Sn.has("KeyD"))&&(i=1),(Sn.has("ArrowUp")||Sn.has("KeyW"))&&(t=-1),(Sn.has("ArrowDown")||Sn.has("KeyS"))&&(t=1);const n=(a=navigator.getGamepads)==null?void 0:a.call(navigator).find(m=>m==null?void 0:m.connected);if(n){const m=n.axes[0]??0,g=n.axes[1]??0;Math.hypot(m,g)>.25&&(i=m,t=g),(l=n.buttons[12])!=null&&l.pressed&&(t=-1),(o=n.buttons[13])!=null&&o.pressed&&(t=1),(c=n.buttons[14])!=null&&c.pressed&&(i=-1),(h=n.buttons[15])!=null&&h.pressed&&(i=1);const M=[!!((p=n.buttons[0])!=null&&p.pressed),!!((f=n.buttons[2])!=null&&f.pressed||(d=n.buttons[5])!=null&&d.pressed),!!((_=n.buttons[1])!=null&&_.pressed||(v=n.buttons[4])!=null&&v.pressed)];M[0]&&(e=!0),M[0]&&!sa[0]&&(Gi=!0,ai.ok=!0),M[1]&&!sa[1]&&(vi=!0),M[2]&&!sa[2]&&(ki=!0),sa=M}const s=Math.hypot(i,t);s>1&&(i/=s,t/=s);const r={x:i,z:t,jump:e,jumpP:Gi,dashP:vi,downP:ki};return Gi=vi=ki=!1,r}let be=null,gr,jn,Uo;function Ua(){if(be)be.state!=="running"&&be.resume().catch(()=>{});else try{be=new AudioContext;const i=be.createDynamicsCompressor();i.connect(be.destination),gr=be.createGain(),gr.connect(i),jn=be.createGain(),jn.connect(i),Uo=be.createBuffer(1,be.sampleRate/2,be.sampleRate);const t=Uo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;uu(),setInterval(x_,90)}catch{be=null}}function uu(){be&&(gr.gain.value=Qt.sfx?.9:0,jn.gain.value=Qt.music?.5:0)}function g_(i){be&&(i?be.suspend():be.resume()).catch(()=>{})}function Ge(i,t,e,n,s={}){if(!be)return;const r=s.at??be.currentTime,a=be.createOscillator(),l=be.createGain();a.type=e,a.frequency.setValueAtTime(i,r),s.to&&a.frequency.exponentialRampToValueAtTime(s.to,r+t),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+(s.atk??.006)),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(l),l.connect(s.bus??gr),a.start(r),a.stop(r+t+.03)}function tn(i,t,e,n=e,s,r){if(!be)return;const a=s??be.currentTime,l=be.createBufferSource(),o=be.createBiquadFilter(),c=be.createGain();l.buffer=Uo,l.loop=!0,o.type="bandpass",o.frequency.setValueAtTime(e,a),o.frequency.exponentialRampToValueAtTime(n,a+i),c.gain.setValueAtTime(t,a),c.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(o),o.connect(c),c.connect(r??gr),l.start(a),l.stop(a+i+.03)}const mn=(i,t,e,n,s)=>{be&&i.forEach((r,a)=>Ge(r,e,n,s,{at:be.currentTime+a*t}))};let yo=0,Yc=0;const hn={jump:()=>Ge(290,.17,"triangle",.22,{to:620}),djump:()=>{Ge(420,.2,"triangle",.2,{to:950}),tn(.2,.06,900,2600)},wjump:()=>{Ge(240,.18,"triangle",.22,{to:700}),tn(.08,.16,1700)},dash:()=>tn(.24,.3,500,3200),land:()=>tn(.07,.1,300),pound:()=>{Ge(130,.25,"sine",.5,{to:45}),tn(.16,.25,260)},coin:()=>{const i=performance.now();yo=i-Yc<600?Math.min(8,yo+1):0,Yc=i;const t=988*2**([0,2,4,5,7,9,11,12,14][yo]/12);mn([t,t*1.335],.05,.16,"sine",.16)},cryst:()=>mn([659,831,988,1319,1661],.07,.4,"triangle",.2),bump:()=>Ge(180,.1,"square",.1,{to:110}),break:()=>{tn(.18,.3,900,300),Ge(160,.12,"square",.1,{to:70})},item:()=>mn([392,494,587,784],.05,.12,"triangle",.18),power:()=>mn([392,523,659,784,1047],.06,.22,"square",.07),stomp:()=>{Ge(380,.14,"square",.12,{to:130}),tn(.06,.15,700)},kill:()=>{Ge(520,.16,"square",.1,{to:120}),tn(.1,.16,1200)},hurt:()=>mn([440,330,247],.07,.14,"square",.1),die:()=>mn([523,494,440,349,262],.11,.22,"triangle",.24),spring:()=>Ge(200,.35,"sine",.35,{to:1e3}),check:()=>mn([523,659,784],.09,.3,"triangle",.2),goal:()=>mn([523,659,784,1047,988,1047,1319],.13,.5,"triangle",.22),crush:()=>{Ge(90,.3,"sine",.55,{to:35}),tn(.2,.3,200)},bossLand:()=>{Ge(75,.5,"sine",.7,{to:28}),tn(.3,.35,160)},bossHit:()=>{Ge(300,.4,"sawtooth",.16,{to:70}),tn(.2,.25,800)},bossDie:()=>mn([392,370,349,262,196,131],.13,.4,"sawtooth",.13),gate:()=>{tn(.6,.3,200),mn([523,784,1047],.1,.4,"triangle",.2)},egg:()=>mn([523,523,784,659,1047,1568],.08,.18,"square",.08),ice:()=>{tn(.16,.22,4200,1800),mn([2093,1661,1319],.03,.1,"triangle",.07)},slide:()=>tn(.4,.14,1400,3600),charge:()=>{Ge(110,.5,"sawtooth",.16,{to:210}),tn(.5,.2,300,900)},buy:()=>mn([784,988,1175,1568],.06,.2,"triangle",.2),no:()=>Ge(190,.16,"square",.08,{to:130}),ui:()=>Ge(660,.07,"triangle",.15),step:()=>Ge(520,.05,"triangle",.1),enter:()=>mn([392,523,784],.07,.2,"triangle",.2)},__={map:{bpm:104,root:60,ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],mel:"7-9-c--.g-e-c-9.a-9-7-5.7--9b-d.",lead:"triangle",bass:"triangle",swing:.12,drums:.5,arp:!0},meadow:{bpm:148,root:62,ch:[[0,4,7],[5,9,12],[9,12,16],[7,11,14],[0,4,7],[2,5,9],[5,9,12],[7,11,14]],mel:"c.c7e-c.g-e.c-9.c.9.e-g.b-9-7-..7.9.c-e.d-c.9-5.9.c.h-g.e-d.b...",lead:"square",bass:"triangle",swing:.16,drums:1,arp:!0},cave:{bpm:112,root:57,ch:[[0,3,7],[0,3,8],[5,8,12],[7,10,14]],mel:"c...f-e.c...8-7.8.c.h-f.e---b-..",lead:"sine",bass:"sine",swing:0,drums:.4,arp:!0},tower:{bpm:138,root:64,ch:[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],mel:"c-f-j-h.f-c-8-c.a-f-7-a.e-h-e-a.",lead:"triangle",bass:"sawtooth",swing:0,drums:.9,arp:!0},castle:{bpm:126,root:50,ch:[[0,3,7],[1,5,8],[0,3,7],[6,10,13]],mel:"c.cfd.c.d.dhg.d.c.cjh.f.i-h-e-b.",lead:"sawtooth",bass:"sawtooth",swing:0,drums:1,arp:!1},snow:{bpm:140,root:65,ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],mel:"g.e.c-e.g.a-g.e.f.f.a-c.b.g-d.g.",lead:"triangle",bass:"triangle",swing:.2,drums:.8,arp:!0},icecave:{bpm:104,root:59,ch:[[0,3,7],[8,12,15],[5,8,12],[3,7,10]],mel:"j---f.c.k---j-c.h---f.8.f---a-7.",lead:"sine",bass:"sine",swing:0,drums:.35,arp:!0},aurora:{bpm:126,root:57,ch:[[0,7,12],[5,9,12],[9,12,16],[7,11,14]],mel:"c--g--j-h--c--9-e--l--j-i-j-g-b-",lead:"triangle",bass:"triangle",swing:0,drums:.7,arp:!0},icecastle:{bpm:134,root:52,ch:[[0,3,7],[0,3,8],[5,8,12],[7,11,14]],mel:"c.c.f.c.k-j.f.c.h.h.k-h.j-i.j-b.",lead:"square",bass:"sawtooth",swing:0,drums:1,arp:!0}};let ar=null,Ii=0,fs=0;function al(i){const t=i?__[i]:null;t!==ar&&(ar=t,Ii=0,fs=0)}const bo=i=>440*2**((i-69)/12);function x_(){if(!be||!ar||be.state!=="running")return;fs<be.currentTime&&(fs=be.currentTime+.06);const i=30/ar.bpm;for(;fs<be.currentTime+.28;){const t=ar,e=Ii%t.mel.length,n=Math.floor(Ii/8)%t.ch.length,s=t.ch[n],r=Ii%8,a=fs+(Ii%2?i*t.swing:0),l=t.mel[e];if(l!=="."&&l!=="-"){let o=1;for(;t.mel[(e+o)%t.mel.length]==="-";)o++;Ge(bo(t.root+parseInt(l,36)),i*o*1.05,t.lead,t.lead==="square"||t.lead==="sawtooth"?.06:.15,{at:a,bus:jn,atk:.015})}r%2===0&&Ge(bo(t.root-24+(r%4===2?s[2]:s[0])),i*1.6,t.bass,t.bass==="sawtooth"?.09:.22,{at:a,bus:jn}),t.arp&&Ge(bo(t.root+s[Ii%3]),i*.8,"triangle",.05,{at:a,bus:jn}),r%4===0&&Ge(120,.12,"sine",.3*t.drums,{at:a,to:42,bus:jn}),r%4===2&&tn(.09,.12*t.drums,1800,1200,a,jn),tn(.03,.04*t.drums,7e3,7e3,a,jn),fs+=i,Ii++}}var v_={id:"68ba8ec",stamp:"22.12.2026, 18:06"};function M_(i){if(!location.protocol.startsWith("http"))return;"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});let t=0;const e=async()=>{if(!(document.hidden||Date.now()-t<6e4)){t=Date.now();try{const n=await fetch("./version.json",{cache:"no-store"});n.ok&&(await n.json()).id!==v_.id&&i()}catch{}}};document.addEventListener("visibilitychange",e),e()}var Zc={id:"68ba8ec",stamp:"22.12.2026, 18:06"};const ne=i=>document.querySelector(i),ol=matchMedia("(pointer: coarse)").matches,kn=new sg({canvas:ne("#gl"),antialias:!1,powerPreference:"high-performance"});kn.shadowMap.enabled=!0;kn.shadowMap.type=1;kn.toneMapping=0;const si=new yn(40,1,.5,400);let ds=Math.min(devicePixelRatio,2);const zi=new Do(kn),or=new dt;zi.level=ol?1:2;function ll(){kn.setPixelRatio(ds),kn.setSize(innerWidth,innerHeight,!1),kn.getDrawingBufferSize(or),zi.size(or.x,or.y),si.aspect=innerWidth/innerHeight,si.updateProjectionMatrix()}addEventListener("resize",ll);ll();const Qe=new h_(kn);let We="title",ln=null,ge=null,Un=0,ti=0,Ni=0,Ma=performance.now(),Eo=0,_s=0,bs=!1,Sa=0,qs=0;const fu=i=>{const t=i/60;return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`},zo=i=>`${fu(i)},${Math.floor(i/6)%10}`,cl=(i,t)=>document.querySelectorAll(i+" .gem").forEach((e,n)=>e.classList.toggle("on",!!(t&1<<n))),_i=(i,t=4.5)=>{ne("#tip").textContent=i,ne("#tip").classList.add("show"),Sa=t};function Wn(i){We=i,document.body.dataset.s=i,cu();for(const t of["title","map","shop","pause","win"])ne("#"+t).classList.toggle("show",t===i);ne("#hud").classList.toggle("show",i==="play"),ne("#touch").classList.toggle("show",i==="play"&&(ol||ou)),i!=="play"&&(ne("#tip").classList.remove("show"),Sa=0),(i==="map"||i==="title")&&al("map"),i==="map"&&Oa(),i==="shop"&&du(),document.querySelectorAll(".chip[data-t]").forEach(t=>t.classList.toggle("off",!Qt[t.dataset.t]))}function za(i){bs||(bs=!0,ne("#iris").style.setProperty("--o","1"),setTimeout(()=>{i(),Ma=performance.now(),Ni=0,requestAnimationFrame(()=>requestAnimationFrame(()=>{ne("#iris").style.setProperty("--o","0"),bs=!1}))},280))}function Oa(){const i=Je[Qe.at],t=Je.filter(e=>e.world===i.world&&e.id<=i.id).length;ne("#c-no").textContent=`Welt ${i.world+1} · Level ${t}`,ne("#c-egg").classList.toggle("on",!!Qt.egg[i.id]),ne("#c-medal").dataset.m=String(Jh(Qt.best[i.id],i.par)),ne("#c-name").textContent=i.name,cl(".card",Qt.cryst[i.id]??0),ne("#c-best").textContent=Qt.best[i.id]?"Bestzeit "+zo(Qt.best[i.id]):"Noch nicht geschafft",ne("#m-coins").textContent=String(Qt.coins),ne("#m-gems").textContent=`${Ls()}/${Je.length*3}`,ne("#m-eggs").textContent=`${Ia()}/${Je.length}`,ne("#prev").disabled=Qe.at===0,ne("#next").disabled=Qe.at>=Je.length-1}const hl=i=>{const t=Qe.at+i;Qe.go(t)?(hn.step(),Oa()):t<Je.length&&t>=0&&(hn.no(),_i(ul(t),3))};function ul(i){const t=_a[Je[i].world],e=t.need-Ls();return i<=Qt.done&&e>0?`Noch ${e} ${e===1?"Stern":"Sterne"} bis zur Welt „${t.name}“`:"Schaff zuerst das Level davor."}const ra=i=>"#"+i.toString(16).padStart(6,"0");function du(){ne("#s-coins").textContent=String(Qt.coins);const i=(t,e,n)=>{ne(t).replaceChildren(...e.map(s=>{const r=document.createElement("button"),a=Rg(s),l=Qt[n]===s.id;if(r.className="item"+(l?" on":"")+(a?"":" locked"),n==="fit"){const h=s,p=document.createElement("i");p.className="sw",p.style.background=`linear-gradient(${ra(h.cap)} 0 34%,${ra(h.scarf)} 34% 48%,${ra(h.coat)} 48% 78%,${ra(h.pants)} 78%)`,r.append(p)}const o=document.createElement("b"),c=document.createElement("small");return o.textContent=s.name,c.textContent=l?"Angezogen":a?"Anziehen":s.egg?`${Ia()}/${s.egg} Pixel-Kikos`:s.star?`${Ls()}/${s.star} Sterne`:`${s.price} Münzen`,r.append(o,c),r.onclick=()=>{if(a)hn.ui();else{if(!s.price||Qt.coins<s.price){hn.no(),_i(s.egg?`Finde ${s.egg} versteckte Pixel-Kikos.`:s.star?`Sammle ${s.star} Sterne.`:`Dir fehlen noch ${s.price-Qt.coins} Münzen.`,2.5);return}Qt.coins-=s.price,Qt.own.push(s.id),hn.buy()}Qt[n]=s.id,xr(),Qe.hero.dress(Qt.fit,Qt.hat),Qe.tickle(),du()},r}))};i("#s-fits",Lo,"fit"),i("#s-hats",Ag,"hat")}let S_=0;function y_(){Qe.tickle(),hn.jump(),++S_===10&&!Qt.tickled&&(Qt.tickled=!0,Qt.coins+=50,xr(),hn.egg(),_i("Hihi, aufhören! Hier, 50 Münzen.",3),Oa())}function pu(i){hn.enter(),za(()=>mu(i))}function mu(i){ln==null||ln.dispose(),Un=i,ti=0,_s=0,ge=Gh(Je[i]),ln=new l_(ge,ol,kn),ln.hero.dress(Qt.fit,Qt.hat),Wn("play"),al(Je[i].theme),gu(),Oo=0,kn.compile(ln.scene,si)}function b_(){za(()=>{ln==null||ln.dispose(),ln=null,ge=null,Qe.refresh(),Wn("map")})}let Kc=-1,Jc=-1,$c="",Qc=-1;function gu(){if(!ge)return;ge.coins!==Kc&&(ne("#h-coins").textContent=String(Kc=ge.coins)),ge.cryst!==Jc&&cl("#hud",Jc=ge.cryst);const i=fu(ti);i!==$c&&(ne("#h-time").textContent=$c=i);const t=ge.ents.find(n=>bg(n.k)),e=t&&!t.off&&t.st>0?ge.hp:-1;e!==Qc&&(Qc=e,ne("#boss").classList.toggle("show",e>=0),ne("#boss").querySelectorAll("i").forEach((n,s)=>n.classList.toggle("off",s>=e)))}function E_(){const i=Je[Un],t=Qt.best[i.id],e=Qt.done<=Un,n=Ls();Qt.cryst[i.id]=(Qt.cryst[i.id]??0)|ge.cryst,Qt.coins+=ge.coins,(!t||ti<t)&&(Qt.best[i.id]=ti),e&&(Qt.done=Un+1),xr(),cl("#win",ge.cryst),ne("#w-time").textContent=zo(ti),ne("#w-best").textContent=zo(Qt.best[i.id]),ne("#w-coins").textContent=String(ge.coins),ne("#w-egg").classList.toggle("on",!!Qt.egg[i.id]);const s=Jh(ti,i.par);ne("#w-medal").dataset.m=String(s),ne("#w-mname").textContent=["","Bronze","Silber","Gold"][s];const r=Je[Un+1],a=r&&Fi(Un+1)&&(e||n<_a[r.world].need);ne("#w-note").textContent=e&&!r?"Frosthorn ist besiegt – alle Welten geschafft!":a&&r.world!==i.world?`Neue Welt: ${_a[r.world].name}!`:e&&r&&!Fi(Un+1)?ul(Un+1):e?"Neues Level freigeschaltet!":t&&ti<t?"Neue Bestzeit!":ti<i.par*60&&Kh(ge.cryst)===3?"Alle Kristalle und richtig schnell!":"",Wn("win")}function w_(){if(!ge||!ln)return;if(_s>0&&!ge.done){_s--;return}const i=m_();mg(ge,i),!ge.done&&!ge.p.dead&&ti++;for(const e of ge.ev)ln.event(e),(hn[e.e]??(()=>{}))(),(e.e==="stomp"||e.e==="kill")&&(_s=3),(e.e==="bossHit"||e.e==="bossDie")&&(_s=7),e.e==="power"&&_i(e.i===2?"Windfeder: jetzt sogar dreimal springen, Sprung halten zum Gleiten":"Herzbeere: Du hältst einen Treffer mehr aus"),e.e==="check"&&_i("Checkpoint!",1.6),e.e==="egg"&&(Qt.egg[ge.def.id]=!0,xr(),_i(`Geheimnis entdeckt: Pixel-Kiko aus der 2D-Zeit! (${Ia()}/${Je.length})`,4)),e.e==="goal"&&al(null),e.e==="die"&&navigator.vibrate&&navigator.vibrate(60);ge.ev.length=0;const t=ge.def.tips[Oo];t&&ge.p.x>=t[0]&&(Oo++,ge.p.x<t[0]+25&&_i(t[1])),ge.p.dead>66&&!bs&&za(()=>{ge=Gh(Je[Un],ge),ln.reset(ge),d_()}),ge.done&&++jc>110&&(jc=0,E_())}let jc=0,Oo=0;function _u(i){requestAnimationFrame(_u);const t=(i-Ma)/1e3,e=Math.min(.1,Math.max(0,t));Ma=i,Eo+=e,We==="play"&&t<.2&&(qs=t>.022?qs+1:Math.max(0,qs-1),qs>100&&(ds>1||zi.level)&&(ds>1.5?ds-=.35:zi.level?zi.set(0):ds=Math.max(1,ds-.25),qs=0,ll())),Sa>0&&We!=="pause"&&(Sa-=e)<=0&&ne("#tip").classList.remove("show");const n=ai;if(We==="title"?n.ok&&(n.ok=!1,xu()):We==="map"&&!bs?(n.x&&hl(n.x),n.ok&&!Qe.moving&&pu(Qe.at)):We==="play"?n.esc&&fl():We==="pause"?n.esc&&Bo("resume"):We==="win"&&n.ok&&!bs?Bo("map"):We==="shop"&&n.esc&&Wn("map"),n.x=0,n.ok=n.esc=!1,ln&&ge&&We!=="map"&&We!=="title"&&We!=="shop"){if(We==="play"){Ni+=e;let s=0;for(;Ni>=re&&s++<5;)w_(),Ni-=re;Ni>re&&(Ni=0),gu()}ln.update(We==="pause"?0:e,_s>0?1:Ni/re,Eo,si,si.aspect<.9,[or.x,or.y]),zi.render(ln.scene,si)}else Qe.update(e,Eo,si,We==="title"||We==="shop"?We:"map"),zi.render(Qe.scene,si)}function xu(){Ua(),hn.enter(),Wn("map")}function fl(){We==="play"&&!(ge!=null&&ge.done)&&Wn("pause")}function Bo(i){hn.ui(),i==="resume"?(Wn("play"),Ma=performance.now()):i==="restart"?za(()=>mu(Un)):b_()}p_(document.body);addEventListener("pointerdown",()=>Ua());addEventListener("touchend",()=>Ua());addEventListener("keydown",()=>Ua());document.addEventListener("touchmove",i=>{var t,e;(e=(t=i.target).closest)!=null&&e.call(t,".panel")||i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("touchstart",()=>{We==="play"&&ne("#touch").classList.add("show")},{passive:!0});ne("#startbtn").onclick=xu;ne("#playbtn").onclick=()=>pu(Qe.at);ne("#prev").onclick=()=>hl(-1);ne("#next").onclick=()=>hl(1);ne("#pausebtn").onclick=fl;ne("#gl").addEventListener("click",i=>{if(We!=="map")return;const t=Qe.pick(i.clientX,i.clientY,si,innerWidth,innerHeight);t<0||(t===Qe.at?Qe.moving||y_():Qe.go(t)?(hn.step(),Oa()):(hn.no(),_i(ul(t),3)))});ne("#shopbtn").onclick=()=>{hn.ui(),Wn("shop")};ne("#shopback").onclick=()=>{hn.ui(),Wn("map")};document.querySelectorAll("[data-a]").forEach(i=>{i.onclick=()=>Bo(i.dataset.a)});document.querySelectorAll(".chip[data-t]").forEach(i=>{i.onclick=()=>{const t=i.dataset.t;Qt[t]=!Qt[t],xr(),uu(),document.querySelectorAll(`.chip[data-t=${t}]`).forEach(e=>e.classList.toggle("off",!Qt[t])),hn.ui()}});document.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>i.blur()));document.addEventListener("visibilitychange",()=>{document.hidden&&fl(),g_(document.hidden)});ne("#ver").textContent=`Version ${Zc.id} · ${Zc.stamp}`;M_(()=>{ne("#update").classList.add("show")});ne("#update").onclick=()=>location.reload();Wn("title");requestAnimationFrame(_u);
