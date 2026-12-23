(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t,n)=>Math.min(n,Math.max(t,e)),t=(e,t,n)=>e+(t-e)*n,n=t=>(t=e(t,0,1),t*t*(3-2*t)),r=(e,t,r)=>n((r-e)/(t-e)),i=e=>e*Math.PI/180,a=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r);function o(e,t,n,r){return e+(((t-e+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*(1-Math.exp(-n*r))}function s(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.pick=e=>e[Math.floor(n()*e.length)],n.weighted=e=>{let t=0;for(let n of e)t+=n[1];let r=n()*t;for(let t of e)if(r-=t[1],r<=0)return t[0];return e[e.length-1][0]},n}function c(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a],c=o[1],l=s[1];c>t!=l>t&&e<(s[0]-o[0])*(t-c)/(l-c)+o[0]&&(r=!r)}return r}function l(e){let t=(Math.floor(e)%1440+1440)%1440,n=Math.floor(t/60),r=t%60;return{time:`${(n+11)%12+1}:${String(r).padStart(2,`0`)}`,suffix:n<12?`am`:`pm`}}var u=(e,t=0)=>e*60+t,d=u(7,0),f=u(19,0),p=u(8,0),m=u(17,30),h=u(16,45),g=3,_=u(7,25),v={exam:[[`Visit`,[17,29],1]],exercise:[[`VO₂ max test`,[24,34],5],[`Body composition`,[10,15],4]],diagnostic:[[`IV therapy`,[38,56],1]]},y={exam:[7,14],exercise:[12,38],diagnostic:[10,28]},b=class{constructor(e,t=20261206){this.seed=t,this.defs=e.rooms.filter(e=>e.use),this.reset(0)}reset(e=0){this.day=e,this.clock=d;let t=s(this.seed+e*7919);this.rooms=this.defs.map(e=>({id:e.id,name:e.name,kind:e.kind,visits:[]}));let n=new Map(this.rooms.map(e=>[e.id,0])),r=(e,r,i,a)=>{let o=e[0];for(let t of e)n.get(t.id)<n.get(o.id)&&(o=t);let s=Math.max(r,n.get(o.id)),[c,l]=t.weighted(v[i].map(e=>[e,e[2]])),u=s+t.range(l[0],l[1]);return o.visits.push({room:o.id,label:c,from:s,until:u,t:s,who:a}),n.set(o.id,u+g),u},i=this.rooms.filter(e=>e.kind===`exam`),a=[[2,u(12,0)],[15,u(12,30)],[31,u(13,5)]].map(([e,n])=>({rooms:i,kind:`exam`,t:p+e+t.range(0,4),lunch:n,ate:!1}));for(let e of this.rooms)e.kind!==`exam`&&v[e.kind]&&a.push({rooms:[e],kind:e.kind,t:p+t.range(10,45),lunch:u(12,15)+t.range(0,40),ate:!1});for(;;){let e=null;for(let t of a)t.t<=h&&(!e||t.t<e.t)&&(e=t);if(!e)break;let n=r(e.rooms,e.t,e.kind,a.indexOf(e));e.t=n+t.range(y[e.kind][0],y[e.kind][1]),!e.ate&&e.t>=e.lunch&&(e.ate=!0,e.t+=t.range(34,46))}this.lines=a.map(e=>({kind:e.kind}));for(let e of this.rooms)e.visits.sort((e,t)=>e.from-t.from);this.schedule=this.rooms.flatMap(e=>e.visits).sort((e,t)=>e.from-t.from),this.lastEnd=Math.max(m,...this.schedule.map(e=>e.until))}seek(e){this.clock=e}step(e){this.clock+=e}get staffIn(){return this.clock>=_&&this.clock<this.lastEnd+18}visitNow(e){for(let t of e.visits){if(t.from>this.clock)break;if(this.clock<t.until)return t}return null}inUse(e){let t=this.rooms.find(t=>t.id===e);return!!(t&&this.visitNow(t))}roomStatus(e){let t=this.visitNow(e);if(t)return{on:!0,text:t.label,left:t.until-this.clock,frac:(this.clock-t.from)/(t.until-t.from)};for(let t of e.visits)if(this.clock>=t.until&&this.clock<t.until+g)return{on:!1,text:`Turnover`,left:null,frac:0};return{on:!1,text:`Free`,left:null,frac:0}}counts(){let e=0,t=0,n=null;for(let t of this.rooms)this.visitNow(t)&&e++;for(let e of this.schedule)e.until<=this.clock?t++:e.from>this.clock&&n==null&&(n=e.from-this.clock);return{used:e,total:this.rooms.length,seen:t,booked:this.schedule.length,next:n}}},x=`attached`,S=1e3,C=1001,w=1002,T=1003,E=1004,D=1005,O=1006,k=1007,A=1008,j=1009,M=1010,N=1011,P=1012,F=1013,ee=1014,I=1015,L=1016,te=1017,R=1018,ne=1020,re=35902,ie=35899,z=1021,ae=1022,oe=1023,se=1026,ce=1027,le=1028,ue=1029,de=1030,fe=1031,pe=1033,me=33776,he=33777,ge=33778,_e=33779,ve=35840,ye=35841,be=35842,xe=35843,B=36196,Se=37492,Ce=37496,we=37488,Te=37489,Ee=37490,V=37491,De=37808,H=37809,Oe=37810,ke=37811,Ae=37812,U=37813,je=37814,W=37815,Me=37816,Ne=37817,Pe=37818,Fe=37819,Ie=37820,Le=37821,Re=36492,ze=36494,Be=36495,Ve=36283,He=36284,Ue=36285,We=36286,G=2300,Ge=2301,Ke=2302,qe=2303,Je=2400,Ye=2401,Xe=2402,Ze=2500,Qe=3200,$e=`srgb`,et=`srgb-linear`,tt=`linear`,nt=`srgb`,rt=7680,it=35044,at=2e3;function ot(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function st(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lt(){let e=ct(`canvas`);return e.style.display=`block`,e}var ut={};function dt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ft(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pt(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mt(...e){let t=e.join(` `);t in ut||(ut[t]=!0,K(...e))}function ht(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yt=1234567,bt=Math.PI/180,xt=180/Math.PI;function St(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vt[e&255]+vt[e>>8&255]+vt[e>>16&255]+vt[e>>24&255]+`-`+vt[t&255]+vt[t>>8&255]+`-`+vt[t>>16&15|64]+vt[t>>24&255]+`-`+vt[n&63|128]+vt[n>>8&255]+`-`+vt[n>>16&255]+vt[n>>24&255]+vt[r&255]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]).toLowerCase()}function Ct(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Et(e,t,n){return e===t?0:(n-e)/(t-e)}function Dt(e,t,n){return(1-n)*e+n*t}function Ot(e,t,n,r){return Dt(e,t,1-Math.exp(-n*r))}function kt(e,t=1){return t-Math.abs(wt(e,t*2)-t)}function At(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function jt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Nt(e,t){return e+Math.random()*(t-e)}function Pt(e){return e*(.5-Math.random())}function Ft(e){e!==void 0&&(yt=e);let t=yt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function It(e){return e*bt}function Lt(e){return e*xt}function Rt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function zt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Vt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ht(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ut(e,t){if(t.constructor===Float32Array)return e;let n=Ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Wt(e,t){if(t.constructor===Float32Array)return e;let n=Ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Gt={DEG2RAD:bt,RAD2DEG:xt,generateUUID:St,clamp:Ct,euclideanModulo:wt,mapLinear:Tt,inverseLerp:Et,lerp:Dt,damp:Ot,pingpong:kt,smoothstep:At,smootherstep:jt,randInt:Mt,randFloat:Nt,randFloatSpread:Pt,seededRandom:Ft,degToRad:It,radToDeg:Lt,isPowerOfTwo:Rt,ceilPowerOfTwo:zt,floorPowerOfTwo:Bt,setQuaternionFromProperEuler:Vt,normalize:Wt,denormalize:Ut},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qt.copy(this).projectOnVector(e),this.sub(qt)}reflect(e){return this.sub(qt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qt=new J,Jt=new Kt,Yt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Xt.makeScale(e,t)),this}rotate(e){return mt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Xt.makeRotation(-e)),this}translate(e,t){return mt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Xt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xt=new Yt,Zt=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qt=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $t(){let e={enabled:!0,workingColorSpace:et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Y(e.r),e.g=Y(e.g),e.b=Y(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tn(e.r),e.g=tn(e.g),e.b=tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[et]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:Zt,fromXYZ:Qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Zt,fromXYZ:Qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),e}var en=$t();function Y(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nn,rn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nn===void 0&&(nn=ct(`canvas`)),nn.width=e.width,nn.height=e.height;let t=nn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Y(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Y(t[e]/255)*255):t[e]=Y(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},an=0,on=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sn(r[t].image)):e.push(sn(r[t]))}else e=sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var cn=0,ln=new J,un=class e extends _t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=C,i=C,a=O,o=A,s=oe,c=j,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=St(),this.name=``,this.source=new on(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ln).x}get height(){return this.source.getSize(ln).y}get depth(){return this.source.getSize(ln).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case S:e.x-=Math.floor(e.x);break;case C:e.x=e.x<0?0:1;break;case w:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case S:e.y-=Math.floor(e.y);break;case C:e.y=e.y<0?0:1;break;case w:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=300,un.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fn=class extends _t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:O,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new un({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:O,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new on(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pn=class extends fn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T,this.minFilter=T,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},X=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gn.setFromMatrixColumn(e,0).length(),i=1/gn.setFromMatrixColumn(e,1).length(),a=1/gn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vn,e,yn)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bn.crossVectors(n,Sn),bn.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bn.crossVectors(n,Sn)),bn.normalize(),xn.crossVectors(Sn,bn),r[0]=bn.x,r[4]=xn.x,r[8]=Sn.x,r[1]=bn.y,r[5]=xn.y,r[9]=Sn.y,r[2]=bn.z,r[6]=xn.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gn.set(r[0],r[1],r[2]).length(),o=gn.set(r[4],r[5],r[6]).length(),s=gn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_n.copy(this);let c=1/a,l=1/o,u=1/s;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=l,_n.elements[5]*=l,_n.elements[6]*=l,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gn=new J,_n=new X,vn=new J(0,0,0),yn=new J(1,1,1),bn=new J,xn=new J,Sn=new J,Cn=new X,wn=new Kt,Tn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wn.setFromEuler(this),this.setFromQuaternion(wn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER=`XYZ`;var En=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Dn=0,On=new J,kn=new Kt,An=new X,jn=new J,Mn=new J,Nn=new J,Pn=new Kt,Fn=new J(1,0,0),In=new J(0,1,0),Ln=new J(0,0,1),Rn={type:`added`},zn={type:`removed`},Bn={type:`childadded`,child:null},Vn={type:`childremoved`,child:null},Hn=class e extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dn++}),this.uuid=St(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new Tn,r=new Kt,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new X},normalMatrix:{value:new Yt}}),this.matrix=new X,this.matrixWorld=new X,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new En,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kn.setFromAxisAngle(e,t),this.quaternion.multiply(kn),this}rotateOnWorldAxis(e,t){return kn.setFromAxisAngle(e,t),this.quaternion.premultiply(kn),this}rotateX(e){return this.rotateOnAxis(Fn,e)}rotateY(e){return this.rotateOnAxis(In,e)}rotateZ(e){return this.rotateOnAxis(Ln,e)}translateOnAxis(e,t){return On.copy(e).applyQuaternion(this.quaternion),this.position.add(On.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fn,e)}translateY(e){return this.translateOnAxis(In,e)}translateZ(e){return this.translateOnAxis(Ln,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jn.copy(e):jn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Mn,jn,this.up):An.lookAt(jn,Mn,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),kn.setFromRotationMatrix(An),this.quaternion.premultiply(kn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(pt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null):pt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,e,Nn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,Pn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Hn.DEFAULT_UP=new J(0,1,0),Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends Hn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wn={type:`move`},Gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},qn={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function Yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,en.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=en.workingColorSpace){return this.r=e,this.g=t,this.b=n,en.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=en.workingColorSpace){if(e=wt(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Yn(i,r,e+1/3),this.g=Yn(i,r,e),this.b=Yn(i,r,e-1/3)}return en.colorSpaceToWorking(this,r),this}setStyle(e,t=$e){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Kn[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Y(e.r),this.g=Y(e.g),this.b=Y(e.b),this}copyLinearToSRGB(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return en.workingToColorSpace(Xn.copy(this),e),Math.round(Ct(Xn.r*255,0,255))*65536+Math.round(Ct(Xn.g*255,0,255))*256+Math.round(Ct(Xn.b*255,0,255))}getHexString(e=$e){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=en.workingColorSpace){en.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,r=Xn.g,i=Xn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=en.workingColorSpace){return en.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=$e){en.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,r=Xn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Jn);let n=Dt(qn.h,Jn.h,t),r=Dt(qn.s,Jn.s,t),i=Dt(qn.l,Jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Z;Z.NAMES=Kn;var Zn=class extends Hn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new J,$n=new J,er=new J,tr=new J,nr=new J,rr=new J,ir=new J,ar=new J,or=new J,sr=new J,cr=new dn,lr=new dn,ur=new dn,dr=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Qn.subVectors(r,t),$n.subVectors(n,t),er.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot($n),s=Qn.dot(er),c=$n.dot($n),l=$n.dot(er),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)!==null&&tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tr.x),s.addScaledVector(a,tr.y),s.addScaledVector(o,tr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cr.setScalar(0),lr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,n),ur.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cr,i.x),a.addScaledVector(lr,i.y),a.addScaledVector(ur,i.z),a}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),$n.subVectors(e,t),Qn.cross($n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Qn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nr.subVectors(r,n),rr.subVectors(i,n),ar.subVectors(e,n);let s=nr.dot(ar),c=rr.dot(ar);if(s<=0&&c<=0)return t.copy(n);or.subVectors(e,r);let l=nr.dot(or),u=rr.dot(or);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nr,a);sr.subVectors(e,i);let f=nr.dot(sr),p=rr.dot(sr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ir.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ir,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mr):mr.fromBufferAttribute(r,t),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Cr.subVectors(this.max,Sr),gr.subVectors(e.a,Sr),_r.subVectors(e.b,Sr),vr.subVectors(e.c,Sr),yr.subVectors(_r,gr),br.subVectors(vr,_r),xr.subVectors(gr,vr);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-xr.z,xr.y,yr.z,0,-yr.x,br.z,0,-br.x,xr.z,0,-xr.x,-yr.y,yr.x,0,-br.y,br.x,0,-xr.y,xr.x,0];return!Er(t,gr,_r,vr,Cr)||(t=[1,0,0,0,1,0,0,0,1],!Er(t,gr,_r,vr,Cr))?!1:(wr.crossVectors(yr,br),t=[wr.x,wr.y,wr.z],Er(t,gr,_r,vr,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new J,new J,new J,new J,new J,new J,new J,new J],mr=new J,hr=new fr,gr=new J,_r=new J,vr=new J,yr=new J,br=new J,xr=new J,Sr=new J,Cr=new J,wr=new J,Tr=new J;function Er(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tr.fromArray(e,a);let o=i.x*Math.abs(Tr.x)+i.y*Math.abs(Tr.y)+i.z*Math.abs(Tr.z),s=t.dot(Tr),c=n.dot(Tr),l=r.dot(Tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Dr=new J,Or=new q,kr=0,Ar=class extends _t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=it,this.updateRanges=[],this.gpuType=I,this.version=0,this._normalizationScale=e===void 0?void 0:Ht(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix4(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyNormalMatrix(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.transformDirection(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wt(e,this.array):Math.round(e*t)}},jr=class extends Ar{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Mr=class extends Ar{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Nr=class extends Ar{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pr=new fr,Fr=new J,Ir=new J,Lr=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Pr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Fr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Ir)),this.expandByPoint(Fr.copy(e.center).sub(Ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rr=0,zr=new X,Br=new Hn,Vr=new J,Hr=new fr,Ur=new fr,Wr=new J,Gr=class e extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=St(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ot(e)?Mr:jr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Yt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zr.makeRotationFromQuaternion(e),this.applyMatrix4(zr),this}rotateX(e){return zr.makeRotationX(e),this.applyMatrix4(zr),this}rotateY(e){return zr.makeRotationY(e),this.applyMatrix4(zr),this}rotateZ(e){return zr.makeRotationZ(e),this.applyMatrix4(zr),this}translate(e,t,n){return zr.makeTranslation(e,t,n),this.applyMatrix4(zr),this}scale(e,t,n){return zr.makeScale(e,t,n),this.applyMatrix4(zr),this}lookAt(e){return Br.lookAt(e),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Nr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Hr.setFromBufferAttribute(n),this.morphTargetsRelative?(Wr.addVectors(this.boundingBox.min,Hr.min),this.boundingBox.expandByPoint(Wr),Wr.addVectors(this.boundingBox.max,Hr.max),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(Hr.min),this.boundingBox.expandByPoint(Hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(Hr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ur.setFromBufferAttribute(n),this.morphTargetsRelative?(Wr.addVectors(Hr.min,Ur.min),Hr.expandByPoint(Wr),Wr.addVectors(Hr.max,Ur.max),Hr.expandByPoint(Wr)):(Hr.expandByPoint(Ur.min),Hr.expandByPoint(Ur.max))}Hr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Wr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Wr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Wr.fromBufferAttribute(a,t),o&&(Vr.fromBufferAttribute(e,t),Wr.add(Vr)),r=Math.max(r,n.distanceToSquared(Wr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ar(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ar(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wr.fromBufferAttribute(e,t),Wr.normalize(),e.setXYZ(t,Wr.x,Wr.y,Wr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ar(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=it,this.updateRanges=[],this.version=0,this.uuid=St()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=St()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Jr=new J,Yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ht(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix4(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyNormalMatrix(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.transformDirection(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ar(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wt(e,this.data.array):Math.round(e*t)}},Xr=new J,Zr=new J,Qr=new Yt,$r=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xr.subVectors(n,t).cross(Zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qr.getNormalMatrix(e),r=this.coplanarPoint(Xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ei=0,ti=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=St(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rt,this.stencilZFail=rt,this.stencilZPass=rt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new $r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ni=new J,ri=new J,ii=new J,ai=new J,oi=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,L=E-F*D,te=O-P*A,R=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*R-re*te,z=I*re-L*ne,ae=te*L-R*I;if(r){if(ie<0||z<0||ae<0)return null}else if((ie<0||z<0||ae<0)&&(ie>0||z>0||ae>0))return null;let oe=ie+z+ae;if(oe===0)return null;let se=ee*(ie*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new X,li=new oi,ui=new Lr,di=new J,fi=new J,pi=new J,mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=class extends Hn{constructor(e=new Gr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=xi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=xi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=xi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=xi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function xi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=bi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new J;dr.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=dr.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=dr.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=dr.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};dr.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var Si=new dn,Ci=new dn,wi=new dn,Ti=new dn,Ei=new X,Di=new J,Oi=new Lr,ki=new X,Ai=new oi,ji=class extends yi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=x,this.bindMatrix=new X,this.bindMatrixInverse=new X,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Di),this.boundingBox.expandByPoint(Di)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Di),this.boundingSphere.expandByPoint(Di)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oi.copy(this.boundingSphere),Oi.applyMatrix4(r),e.ray.intersectsSphere(Oi)!==!1&&(ki.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(ki),(this.boundingBox===null||Ai.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ai)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():K(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ci.fromBufferAttribute(r.attributes.skinIndex,e),wi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Si.copy(t),t.set(0,0,0,0)):(Si.set(t.x,t.y,t.z,1),t.set(0,0,0)),Si.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=wi.getComponent(e);if(r!==0){let i=Ci.getComponent(e);Ei.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ti.copy(Si).applyMatrix4(Ei),r)}}return t.isVector4&&(t.w=Si.w),t.applyMatrix4(this.bindMatrixInverse)}},Mi=class extends Hn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ni=class extends un{constructor(e=null,t=1,n=1,r,i,a,o,s,c=T,l=T,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pi=new X,Fi=new X,Ii=class e{constructor(e=[],t=[]){this.uuid=St(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){K(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new X)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new X;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Fi;Pi.multiplyMatrices(i,t[r]),Pi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ni(t,e,e,oe,I);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(K(`Skeleton: No bone found with UUID:`,r),i=new Mi),this.bones.push(i),this.boneInverses.push(new X().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Li=class extends Ar{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ri=new X,zi=new X,Bi=[],Vi=new fr,Hi=new X,Ui=new yi,Wi=new Lr,Gi=class extends yi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Hi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),Vi.copy(e.boundingBox).applyMatrix4(Ri),this.boundingBox.union(Vi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),Wi.copy(e.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(Wi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ui.geometry=this.geometry,Ui.material=this.material,Ui.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(n),e.ray.intersectsSphere(Wi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ri),zi.multiplyMatrices(n,Ri),Ui.matrixWorld=zi,Ui.raycast(e,Bi);for(let e=0,n=Bi.length;e<n;e++){let n=Bi[e];n.instanceId=i,n.object=this,t.push(n)}Bi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(r*this.count),r,this.count,le,I));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new Lr,qi=new q(.5,.5),Ji=new J,Yi=class{constructor(e=new $r,t=new $r,n=new $r,r=new $r,i=new $r,a=new $r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=at,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476+qi.distanceTo(e.center),Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ji.x=r.normal.x>0?e.max.x:e.min.x,Ji.y=r.normal.y>0?e.max.y:e.min.y,Ji.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ji)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xi=new X,Zi=class e{constructor(){this.coordinateSystem=at,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Xi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Yi),n[e].setFromProjectionMatrix(Xi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Qi=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$i=new J,ea=new J,ta=new X,na=new oi,ra=new Lr,ia=new J,aa=new J,oa=class extends Hn{constructor(e=new Gr,t=new Qi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)$i.fromBufferAttribute(t,e-1),ea.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=$i.distanceTo(ea);e.setAttribute(`lineDistance`,new Nr(n,1))}else K(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),ra.radius+=i,e.ray.intersectsSphere(ra)===!1)return;ta.copy(r).invert(),na.copy(e.ray).applyMatrix4(ta);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=sa(this,e,na,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=sa(this,e,na,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=sa(this,e,na,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=sa(this,e,na,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sa(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if($i.fromBufferAttribute(s,i),ea.fromBufferAttribute(s,a),n.distanceSqToSegment($i,ea,ia,aa)>r)return;ia.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ia);if(!(c<t.near||c>t.far))return{distance:c,point:aa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ca=new J,la=new J,ua=class extends oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ca.fromBufferAttribute(t,e),la.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ca.distanceTo(la);e.setAttribute(`lineDistance`,new Nr(n,1))}else K(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},da=class extends oa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},fa=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa=new X,ma=new oi,ha=new Lr,ga=new J,_a=class extends Hn{constructor(e=new Gr,t=new fa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=i,e.ray.intersectsSphere(ha)===!1)return;pa.copy(r).invert(),ma.copy(e.ray).applyMatrix4(pa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ga.fromBufferAttribute(l,n),va(ga,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ga.fromBufferAttribute(l,a),va(ga,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function va(e,t,n,r,i,a,o){let s=ma.distanceSqToPoint(e);if(s<n){let n=new J;ma.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ya=class extends un{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends un{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xa=class extends un{constructor(e,t,n=ee,r,i,a,o=T,s=T,c,l=se,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new on(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends xa{constructor(e,t=ee,n=301,r,i,a=T,o=T,s,c=se){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wa=class e extends Gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Nr(c,3)),this.setAttribute(`normal`,new Nr(l,3)),this.setAttribute(`uv`,new Nr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class e extends Gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Nr(u,3)),this.setAttribute(`normal`,new Nr(d,3)),this.setAttribute(`uv`,new Nr(f,2));function _(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Ea(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Da(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Pa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ka(a,o,n,s,c,l,0),o}function Da(e,t,n,r,i){let a;if(i===io(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=to(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=to(i/r|0,e[i],e[i+1],a);return a&&qa(a,a.next)&&(no(a),a=a.next),a}function Oa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qa(n,n.next)||Ka(n.prev,n,n.next)===0)){if(no(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ka(e,t,n,r,i,a,o){if(!e)return;!o&&a&&za(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ja(e,r,i,a):Aa(e))t.push(c.i,e.i,l.i),no(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ma(Oa(e),t),ka(e,t,n,r,i,a,2)):o===2&&Na(e,t,n,r,i,a):ka(Oa(e),t,n,r,i,a,1);break}}}function Aa(e){let t=e.prev,n=e,r=e.next;if(Ka(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wa(i,s,a,c,o,l,m.x,m.y)&&Ka(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ja(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ka(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Va(p,m,t,n,r),v=Va(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ma(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qa(r,i)&&Ja(r,n,n.next,i)&&Qa(r,i)&&Qa(i,r)&&(t.push(r.i,n.i,i.i),no(n),no(n.next),n=e=i),n=n.next}while(n!==e);return Oa(n)}function Na(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ga(o,e)){let s=eo(o,e);o=Oa(o,o.next),s=Oa(s,s.next),ka(o,t,n,r,i,a,0),ka(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Pa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Da(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ha(o))}i.sort(Fa);for(let e=0;e<i.length;e++)n=Ia(i[e],n);return n}function Fa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ia(e,t){let n=La(e,t);if(!n)return t;let r=eo(n,e);return Oa(r,r.next),Oa(n,n.next)}function La(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qa(e,n))return n;do{if(qa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ua(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ra(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ra(e,t){return Ka(e.prev,e,t.prev)<0&&Ka(t.next,e,e.next)<0}function za(e,t,n,r){let i=e;do i.z===0&&(i.z=Va(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ba(i)}function Ba(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Va(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ha(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ua(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ua(e,t,n,r,i,a,o,s)}function Ga(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Za(e,t)&&(Qa(e,t)&&Qa(t,e)&&$a(e,t)&&(Ka(e.prev,e,t.prev)||Ka(e,t.prev,t))||qa(e,t)&&Ka(e.prev,e,e.next)>0&&Ka(t.prev,t,t.next)>0)}function Ka(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qa(e,t){return e.x===t.x&&e.y===t.y}function Ja(e,t,n,r){let i=Xa(Ka(e,t,n)),a=Xa(Ka(e,t,r)),o=Xa(Ka(n,r,e)),s=Xa(Ka(n,r,t));return!!(i!==a&&o!==s||i===0&&Ya(e,n,t)||a===0&&Ya(e,r,t)||o===0&&Ya(n,e,r)||s===0&&Ya(n,t,r))}function Ya(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xa(e){return e>0?1:e<0?-1:0}function Za(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ja(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qa(e,t){return Ka(e.prev,e,e.next)<0?Ka(e,t,e.next)>=0&&Ka(e,e.prev,t)>=0:Ka(e,t,e.prev)<0||Ka(e,e.next,t)<0}function $a(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function eo(e,t){let n=ro(e.i,e.x,e.y),r=ro(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function to(e,t,n,r){let i=ro(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function no(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ro(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function io(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ao=class{static triangulate(e,t,n=2){return Ea(e,t,n)}},oo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];so(e),co(n,e);let a=e.length;t.forEach(so);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,co(n,t[e]);let o=ao.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function so(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function co(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lo=class e extends Gr{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Nr(a,3)),this.setAttribute(`uv`,new Nr(o,2)),this.setAttribute(`normal`,new Nr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},uo=class e extends Gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Nr(p,3)),this.setAttribute(`normal`,new Nr(m,3)),this.setAttribute(`uv`,new Nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class e extends Gr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Nr(p,3)),this.setAttribute(`normal`,new Nr(m,3)),this.setAttribute(`uv`,new Nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},po=class e extends Gr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Nr(c,3)),this.setAttribute(`normal`,new Nr(l,3)),this.setAttribute(`uv`,new Nr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function mo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(go(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(go(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ho(e){let t={};for(let n=0;n<e.length;n++){let r=mo(e[n]);for(let e in r)t[e]=r[e]}return t}function go(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _o(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:en.workingColorSpace}var yo={clone:mo,merge:ho},bo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,So=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bo,this.fragmentShader=xo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=_o(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Yt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new X().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends So{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wo=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},To=class extends wo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Eo=class extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Do=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ao(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function jo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Mo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function No(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Po=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fo=class extends Po{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Je,endingEnd:Je}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ye:i=e,o=2*t-n;break;case Xe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ye:a=e,s=2*n-t;break;case Xe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Io=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Lo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Po{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Vo(n,t,g,y,r);i[p]=zo(x,o,_,b,m)}return i}};function zo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Bo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Vo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=zo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Bo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ho=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ao(e.settings)&&(n.settings={inTangents:ko(e.settings.inTangents,Array),outTangents:ko(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case G:t=this.InterpolantFactoryMethodDiscrete;break;case Ge:t=this.InterpolantFactoryMethodLinear;break;case Ke:t=this.InterpolantFactoryMethodSmooth;break;case qe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return G;case this.InterpolantFactoryMethodLinear:return Ge;case this.InterpolantFactoryMethodSmooth:return Ke;case this.InterpolantFactoryMethodBezier:return qe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ao(this.settings)&&(Uo(this.settings.inTangents,e),Uo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ao(this.settings)&&(Wo(this.settings.inTangents,e),Wo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&st(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ke,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ao(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Uo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Wo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ho.prototype.ValueTypeName=``,Ho.prototype.TimeBufferType=Float32Array,Ho.prototype.ValueBufferType=Float32Array,Ho.prototype.DefaultInterpolation=Ge;var Go=class extends Ho{constructor(e,t,n){super(e,t,n)}};Go.prototype.ValueTypeName=`bool`,Go.prototype.ValueBufferType=Array,Go.prototype.DefaultInterpolation=G,Go.prototype.InterpolantFactoryMethodLinear=void 0,Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName=`color`;var qo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName=`number`;var Jo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Yo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName=`quaternion`,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ho{constructor(e,t,n){super(e,t,n)}};Xo.prototype.ValueTypeName=`string`,Xo.prototype.ValueBufferType=Array,Xo.prototype.DefaultInterpolation=G,Xo.prototype.InterpolantFactoryMethodLinear=void 0,Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName=`vector`;var Qo=class{constructor(e=``,t=-1,n=[],r=Ze){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=St(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(es(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ho.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=jo(o);o=Mo(o,1,c),s=Mo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new qo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $o(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return qo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Zo;case`color`:return Ko;case`quaternion`:return Yo;case`bool`:case`boolean`:return Go;case`string`:return Xo}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function es(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=$o(e.type);if(e.times===void 0){let t=[],n=[];No(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ao(e.settings)&&(n.settings={inTangents:ko(e.settings.inTangents,Float32Array),outTangents:ko(e.settings.outTangents,Float32Array)}),n}var ts={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ns(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ns(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ns(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},is=class{constructor(e){this.manager=e===void 0?rs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var as={},os=class extends Error{constructor(e,t){super(e),this.response=t}},ss=class extends is{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ts.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:r});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&K(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=as[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new os(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ts.add(`file:${e}`,t);let n=as[e];delete as[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=as[e];if(n===void 0)throw this.manager.itemError(e),t;delete as[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cs=new WeakMap,ls=class extends is{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ts.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cs.get(a);e===void 0&&(e=[],cs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ct(`img`);function s(){l(),t&&t(this);let n=cs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ts.remove(`image:${e}`);let n=cs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},us=class extends is{constructor(e){super(e)}load(e,t,n,r){let i=new un,a=new ls(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ds=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fs=new X,ps=new J,ms=new J,hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=j,this.map=null,this.mapPass=null,this.matrix=new X,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ps.setFromMatrixPosition(e.matrixWorld),t.position.copy(ps),ms.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ms),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gs=new J,_s=new Kt,vs=new J,ys=class extends Hn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new X,this.projectionMatrix=new X,this.projectionMatrixInverse=new X,this.coordinateSystem=at,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gs,_s,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gs,_s,vs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gs,_s,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gs,_s,vs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new J,xs=new q,Ss=new q,Cs=class extends ys{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xt*2*Math.atan(Math.tan(bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,xs,Ss),t.subVectors(Ss,xs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=class extends hs{constructor(){super(new Cs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ts=class extends ds{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ws}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Es=class extends hs{constructor(){super(new Cs(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends ds{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Es}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Os=class extends ys{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=class extends hs{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new ks}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},js=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ms=new WeakMap,Ns=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&K(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&K(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ts.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ms.has(a)===!0?(r&&r(Ms.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ts.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ms.set(s,t),ts.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ps=-90,Fs=1,Is=class extends Hn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cs(Ps,Fs,e,t);r.layers=this.layers,this.add(r);let i=new Cs(Ps,Fs,e,t);i.layers=this.layers,this.add(i);let a=new Cs(Ps,Fs,e,t);a.layers=this.layers,this.add(a);let o=new Cs(Ps,Fs,e,t);o.layers=this.layers,this.add(o);let s=new Cs(Ps,Fs,e,t);s.layers=this.layers,this.add(s);let c=new Cs(Ps,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ls=class extends Cs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rs=`\\[\\]\\.:\\/`,zs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Bs=`[^\\[\\]\\.:\\/]`,Vs=`[^`+Rs.replace(`\\.`,``)+`]`,Hs=`((?:WC+[\\/:])*)`.replace(`WC`,Bs),Us=`(WCOD+)?`.replace(`WCOD`,Vs),Ws=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Bs),Gs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Bs),Ks=RegExp(`^`+Hs+Us+Ws+Gs+`$`),qs=[`material`,`materials`,`bones`,`map`],Js=class{constructor(e,t,n){let r=n||Ys.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ys=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(zs,``)}static parseTrackName(e){let t=Ks.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);qs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ys.Composite=Js,Ys.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ys.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ys.prototype.GetterByBindingType=[Ys.prototype._getValue_direct,Ys.prototype._getValue_array,Ys.prototype._getValue_arrayElement,Ys.prototype._getValue_toArray],Ys.prototype.SetterByBindingTypeAndVersioning=[[Ys.prototype._setValue_direct,Ys.prototype._setValue_direct_setNeedsUpdate,Ys.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ys.prototype._setValue_array,Ys.prototype._setValue_array_setNeedsUpdate,Ys.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ys.prototype._setValue_arrayElement,Ys.prototype._setValue_arrayElement_setNeedsUpdate,Ys.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ys.prototype._setValue_fromArray,Ys.prototype._setValue_fromArray_setNeedsUpdate,Ys.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Xs(e,t,n,r){let i=Zs(r);switch(n){case z:return e*t;case le:case ue:return e*t/i.components*i.byteLength;case de:case fe:return e*t*2/i.components*i.byteLength;case ae:return e*t*3/i.components*i.byteLength;case oe:case pe:return e*t*4/i.components*i.byteLength;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:case xe:return Math.max(e,16)*Math.max(t,8)/4;case ve:case be:return Math.max(e,8)*Math.max(t,8)/2;case B:case Se:case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ce:case Ee:case V:case De:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case H:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case U:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case W:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ie:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Le:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Re:case ze:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zs(e){switch(e){case j:case M:return{byteLength:1,components:1};case P:case N:case L:return{byteLength:2,components:1};case te:case R:return{byteLength:2,components:4};case ee:case F:case I:return{byteLength:4,components:1};case re:case ie:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Qs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function $s(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ec={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`},Q={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},tc={basic:{uniforms:ho([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:ec.meshbasic_vert,fragmentShader:ec.meshbasic_frag},lambert:{uniforms:ho([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:ec.meshlambert_vert,fragmentShader:ec.meshlambert_frag},phong:{uniforms:ho([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ec.meshphong_vert,fragmentShader:ec.meshphong_frag},standard:{uniforms:ho([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ec.meshphysical_vert,fragmentShader:ec.meshphysical_frag},toon:{uniforms:ho([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Z(0)}}]),vertexShader:ec.meshtoon_vert,fragmentShader:ec.meshtoon_frag},matcap:{uniforms:ho([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:ec.meshmatcap_vert,fragmentShader:ec.meshmatcap_frag},points:{uniforms:ho([Q.points,Q.fog]),vertexShader:ec.points_vert,fragmentShader:ec.points_frag},dashed:{uniforms:ho([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ec.linedashed_vert,fragmentShader:ec.linedashed_frag},depth:{uniforms:ho([Q.common,Q.displacementmap]),vertexShader:ec.depth_vert,fragmentShader:ec.depth_frag},normal:{uniforms:ho([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:ec.meshnormal_vert,fragmentShader:ec.meshnormal_frag},sprite:{uniforms:ho([Q.sprite,Q.fog]),vertexShader:ec.sprite_vert,fragmentShader:ec.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ec.background_vert,fragmentShader:ec.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ec.backgroundCube_vert,fragmentShader:ec.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ec.cube_vert,fragmentShader:ec.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ec.equirect_vert,fragmentShader:ec.equirect_frag},distance:{uniforms:ho([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ec.distance_vert,fragmentShader:ec.distance_frag},shadow:{uniforms:ho([Q.lights,Q.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:ec.shadow_vert,fragmentShader:ec.shadow_frag}};tc.physical={uniforms:ho([tc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ec.meshphysical_vert,fragmentShader:ec.meshphysical_frag};var nc={r:0,b:0,g:0},rc=new X,ic=new Yt;ic.set(-1,0,0,0,1,0,0,0,1);function ac(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new yi(new wa(1,1,1),new So({name:`BackgroundCubeMaterial`,uniforms:mo(tc.backgroundCube.uniforms),vertexShader:tc.backgroundCube.vertexShader,fragmentShader:tc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ic),l.material.toneMapped=en.getTransfer(i.colorSpace)!==nt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yi(new uo(2,2),new So({name:`BackgroundMaterial`,uniforms:mo(tc.background.uniforms),vertexShader:tc.background.vertexShader,fragmentShader:tc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=en.getTransfer(i.colorSpace)!==nt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(nc,vo(e)),n.buffers.color.setClear(nc.r,nc.g,nc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function oc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function sc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function lc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new $r,s=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var uc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ya(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wa(5,5,5),i=new So({name:`CubemapFromEquirect`,uniforms:mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=O),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dc=256,fc=3,pc=20,mc=256,hc=16,gc=3,_c=new J,vc=new Z,yc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new yi(new wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_c}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vc));let h=new Is(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dc,Bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bc(e,!1,!1),n=Math.log2(e)-fc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sc(),this._integrationMaterial=Cc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bc(e,t,n){return new uc(e,{minFilter:A,generateMipmaps:t,type:L,colorSpace:et,depthBuffer:n})}function xc(e,t,n){return new So({name:e,uniforms:t,vertexShader:ec.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sc(){return xc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mc}u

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
	`)}function Cc(){return xc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hc}},`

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
	`)}function wc(){return xc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pc}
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
	`)}function Tc(){return xc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ec(){return xc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new uc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new yc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new yc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Oc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function kc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Mr:jr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ac(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function jc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Mc(e,t,n){let r=new WeakMap,i=new dn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mn(h,p,m,u);g.type=I,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Nc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Pc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fc(e,t,n,r,i,a){let o=new pn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Gr;u.setAttribute(`position`,new Nr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Nr([0,2,0,0,2,0],2));let d=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yi(u,d),p=new Os(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pn(t,n,{type:L,depthBuffer:!1,stencilBuffer:!1}),c=new pn(t,n,{type:L,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xa(t,n),a===!0&&(l.format=ce,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},en.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Pc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ic=new un,Lc=new xa(1,1),Rc=new Sa(1),zc=new mn,Bc=new hn,Vc=new ya,Hc=[],Uc=[],Wc=new Float32Array(16),Gc=new Float32Array(9),Kc=new Float32Array(4);function qc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hc[i];if(a===void 0&&(a=new Float32Array(i),Hc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Jc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Yc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xc(e,t){let n=Uc[t];n===void 0&&(n=new Int32Array(t),Uc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2fv(this.addr,t),Yc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jc(n,t))return;e.uniform3fv(this.addr,t),Yc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4fv(this.addr,t),Yc(n,t)}}function tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Kc.set(r),e.uniformMatrix2fv(this.addr,!1,Kc),Yc(n,r)}}function nl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Gc.set(r),e.uniformMatrix3fv(this.addr,!1,Gc),Yc(n,r)}}function rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yc(n,t)}else{if(Jc(n,r))return;Wc.set(r),e.uniformMatrix4fv(this.addr,!1,Wc),Yc(n,r)}}function il(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2iv(this.addr,t),Yc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jc(n,t))return;e.uniform3iv(this.addr,t),Yc(n,t)}}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4iv(this.addr,t),Yc(n,t)}}function cl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jc(n,t))return;e.uniform2uiv(this.addr,t),Yc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jc(n,t))return;e.uniform3uiv(this.addr,t),Yc(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jc(n,t))return;e.uniform4uiv(this.addr,t),Yc(n,t)}}function fl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fl(Lc):Ic,n.setTexture2D(t||a,i)}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bc,i)}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fl(Rc):Vc,n.setTextureCube(t||a,i)}function gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zc,i)}function _l(e){switch(e){case 5126:return Zc;case 35664:return Qc;case 35665:return $c;case 35666:return el;case 35674:return tl;case 35675:return nl;case 35676:return rl;case 5124:case 35670:return il;case 35667:case 35671:return al;case 35668:case 35672:return ol;case 35669:case 35673:return sl;case 5125:return cl;case 36294:return ll;case 36295:return ul;case 36296:return dl;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return ml;case 35680:case 36300:case 36308:case 36293:return hl;case 36289:case 36303:case 36311:case 36292:return gl}}function vl(e,t){e.uniform1fv(this.addr,t)}function yl(e,t){let n=qc(t,this.size,2);e.uniform2fv(this.addr,n)}function bl(e,t){let n=qc(t,this.size,3);e.uniform3fv(this.addr,n)}function xl(e,t){let n=qc(t,this.size,4);e.uniform4fv(this.addr,n)}function Sl(e,t){let n=qc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cl(e,t){let n=qc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wl(e,t){let n=qc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tl(e,t){e.uniform1iv(this.addr,t)}function El(e,t){e.uniform2iv(this.addr,t)}function Dl(e,t){e.uniform3iv(this.addr,t)}function Ol(e,t){e.uniform4iv(this.addr,t)}function kl(e,t){e.uniform1uiv(this.addr,t)}function Al(e,t){e.uniform2uiv(this.addr,t)}function jl(e,t){e.uniform3uiv(this.addr,t)}function Ml(e,t){e.uniform4uiv(this.addr,t)}function Nl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fl(Lc):Ic;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bc,a[e])}function Fl(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fl(Rc):Vc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Il(e,t,n){let r=this.cache,i=t.length,a=Xc(n,i);Jc(r,a)||(e.uniform1iv(this.addr,a),Yc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zc,a[e])}function Ll(e){switch(e){case 5126:return vl;case 35664:return yl;case 35665:return bl;case 35666:return xl;case 35674:return Sl;case 35675:return Cl;case 35676:return wl;case 5124:case 35670:return Tl;case 35667:case 35671:return El;case 35668:case 35672:return Dl;case 35669:case 35673:return Ol;case 5125:return kl;case 36294:return Al;case 36295:return jl;case 36296:return Ml;case 35678:case 36198:case 36298:case 36306:case 35682:return Nl;case 35679:case 36299:case 36307:return Pl;case 35680:case 36300:case 36308:case 36293:return Fl;case 36289:case 36303:case 36311:case 36292:return Il}}var Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_l(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ll(t.type)}},Bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Hl(e,t){e.seq.push(t),e.map[t.id]=t}function Ul(e,t,n){let r=e.name,i=r.length;for(Vl.lastIndex=0;;){let a=Vl.exec(r),o=Vl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hl(n,l===void 0?new Rl(s,e,t):new zl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bl(s),Hl(n,e)),n=e}}}var Wl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ul(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Kl=37297,ql=0;function Jl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yl=new Yt;function Xl(e){en._getMatrix(Yl,en.workingColorSpace,e);let t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(e)){case tt:return[t,`LinearTransferOETF`];case nt:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Jl(e.getShaderSource(t),r)}return i}function Ql(e,t){let n=Xl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $l={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function eu(e,t){let n=$l[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var tu=new J;function nu(){return en.getLuminanceCoefficients(tu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tu.x.toFixed(4)}, ${tu.y.toFixed(4)}, ${tu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ru(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ou).join(`
`)}function iu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function au(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ou(e){return e!==``}function su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lu=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(e){return e.replace(lu,du)}function du(e,t){let n=ec[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uu(n)}var fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(fu,mu)}function mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _u(e){return gu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vu={302:`ENVMAP_MODE_REFRACTION`};function yu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bu[e.combine]||`ENVMAP_BLENDING_NONE`}function Su(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_u(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yu(n),d=xu(n),f=ru(n),p=iu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`),g.length>0&&(g+=`
`)):(h=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ou).join(`
`),g=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ec.tonemapping_pars_fragment,n.toneMapping===0?``:eu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ec.colorspace_pars_fragment,Ql(`linearToOutputTexel`,n.outputColorSpace),nu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ou).join(`
`)),o=uu(o),o=su(o,n),o=cu(o,n),s=uu(s),s=su(s,n),s=cu(s,n),o=pu(o),s=pu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gl(i,i.VERTEX_SHADER,v),x=Gl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zl(i,b,`vertex`),n=Zl(i,x,`fragment`);pt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Wl(i,m),w=au(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Kl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ql++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cu=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=Cu++,this.code=e,this.usedTimes=0}};function Eu(e){return e===1030||e===37490||e===36285}function Du(e,t,n,r,i,a){let o=new En,s=new wu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=tc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,I=ee&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,B=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,V=!!i.gradientMap,De=!!i.alphaMap,H=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let U=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:en.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:I,envMapMaxLod:I?U.length-1:null,envMapSize:I?U[0].width:null,aoMap:L,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&Eu(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:B,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:V,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:H,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&en.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&en.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=tc[t];n=yo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Su(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ou(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ku(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Au(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ju(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ku),r.length>1&&r.sort(t||Au),i.length>1&&i.sort(t||Au)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Mu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ju,e.set(t,[i])):n>=r.length?(i=new ju,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Z};break;case`SpotLight`:n={position:new J,direction:new J,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fu=0;function Iu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Lu(e){let t=new Nu,n=Pu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new X,o=new X;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Iu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ru(e){let t=new Lu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ru(e),t.set(n,[a])):r>=i.length?(a=new Ru(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vu=`uniform sampler2D shadow_pass;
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
}`,Hu=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Uu=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Wu=new X,Gu=new J,Ku=new J;function qu(e,t,n){let r=new Yi,i=new q,a=new q,o=new dn,s=new Do,c=new Oo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new So({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:Bu,fragmentShader:Vu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Gr;m.setAttribute(`position`,new Ar(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pn(i.x,i.y,{format:de,type:L,minFilter:O,magFilter:O,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xa(i.x,i.y,I),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T}else l.isPointLight?(d.map=new uc(i.x),d.map.depthTexture=new Sa(i.x,ee)):(d.map=new pn(i.x,i.y),d.map.depthTexture=new xa(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=se,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=O,d.map.depthTexture.magFilter=O):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Gu),Ku.copy(e.position),Ku.add(Hu[t]),e.up.copy(Uu[t]),e.lookAt(Ku),e.updateMatrixWorld(),n.makeTranslation(-Gu.x,-Gu.y,-Gu.z),Wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Wu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pn(i.x,i.y,{format:de,type:L}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ju(e,t){function n(){let t=!1,n=new dn,r=null,i=new dn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,I={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),R=new dn().fromArray(L),ne=new dn().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),z(e.CULL_FACE),de(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?ae(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?ae(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function _e(t){t?z(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function ye(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=I[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function V(){try{e.texStorage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function H(){try{e.texImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function U(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function W(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:B,texImage2D:De,texImage3D:H,pixelStorei:ke,getParameter:Oe,updateUBOMapping:je,uniformBlockBinding:W,texStorage2D:Ee,texStorage3D:V,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Ae,viewport:U,reset:Me}}function Yu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ct(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tt:en.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ee(e){L(e.target)}function I(e){te(e.target)}function L(e){e.removeEventListener(`dispose`,ee),F(e),R(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function te(e){e.removeEventListener(`dispose`,I),F(e),re(e)}function R(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&Ce(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[S]:e.REPEAT,[C]:e.CLAMP_TO_EDGE,[w]:e.MIRRORED_REPEAT},le={[T]:e.NEAREST,[E]:e.NEAREST_MIPMAP_NEAREST,[D]:e.NEAREST_MIPMAP_LINEAR,[O]:e.LINEAR,[k]:e.LINEAR_MIPMAP_NEAREST,[A]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=z(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=en.getPrimaries(en.workingColorSpace),r=o.colorSpace===``?null:en.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,C=N(o,t);if(o.isDepthTexture)m=M(o.format===ce,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),S&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=Xs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=Xs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<C;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Te(t);n.texStorage2D(e.TEXTURE_2D,C,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=en.getPrimaries(en.workingColorSpace),r=o.colorSpace===``?null:en.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=j(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,w=l.dataReady,T=N(o,h);de(e.TEXTURE_CUBE_MAP,o);let E;if(o.isDepthTexture){if(x=M(o.format===ce,o.type),C){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,S&&C){E.length>0&&T++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,B(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=B(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function B(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(en.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,I),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=B(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):L(t))}m.clear(),d.clear()}}function Xu(e,t){function n(n,r=``){let i,a=en.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qu=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new So({vertexShader:Zu,fragmentShader:Qu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yi(new uo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends _t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new $u,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new Cs;T.viewport=new dn;let E=new Cs;E.viewport=new dn;let D=[T,E],O=new Ls,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Gn,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ce:se,a=_.stencil?ne:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:oe,type:j,depthTexture:new xa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:oe,type:j,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),I(e,O,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let L=null;function te(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Cs,o.layers.enable(n),o.viewport=new dn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ca,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new Qs;R.setAnimationLoop(te),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},td=new X,nd=new Yt;nd.set(-1,0,0,0,1,0,0,0,1);function rd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,vo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(td.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function id(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ad=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),od=null;function sd(){return od===null&&(od=new Ni(ad,16,16,de,L),od.name=`DFG_LUT`,od.minFilter=O,od.magFilter=O,od.wrapS=C,od.wrapT=C,od.generateMipmaps=!1,od.needsUpdate=!0),od}var cd=class{constructor(e={}){let{canvas:t=lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=j}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pe,fe,ue]),g=new Set([j,ee,P,ne,te,R]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,M=null;this._outputColorSpace=$e;let N=0,F=0,I=null,re=-1,ie=null,z=new dn,ae=new dn,oe=null,se=new Z(0),ce=0,le=t.width,de=t.height,me=1,he=null,ge=null,_e=new dn(0,0,le,de),ve=new dn(0,0,le,de),ye=!1,be=new Yi,xe=new Zi,B=!1,Se=!1,Ce=new X,we=new J,Te=new dn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function De(){return I===null?me:1}let H=n;function Oe(e,n){return t.getContext(e,n)}let ke,Ae,U,je,W,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,G,Ge,Ke,qe,Je;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ze,!1),t.addEventListener(`webglcontextrestored`,Qe,!1),t.addEventListener(`webglcontextcreationerror`,et,!1),H===null){let t=`webgl2`;if(H=Oe(t,e),H===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ye()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ze,!1),t.removeEventListener(`webglcontextrestored`,Qe,!1),t.removeEventListener(`webglcontextcreationerror`,et,!1),pt(`WebGLRenderer: `+e.message),e}function Ye(){ke=new Oc(H),ke.init(),Ke=new Xu(H,ke),Ae=new cc(H,ke,e,Ke),U=new Ju(H,ke),Ae.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),M=H.createFramebuffer(),je=new jc(H),W=new Ou,Me=new Yu(H,ke,U,W,Ae,Ke,je),Ne=new Dc(T),Pe=new $s(H),qe=new oc(H,Pe),Fe=new kc(H,Pe,je,qe),Ie=new Nc(H,Fe,Pe,qe,je),We=new Mc(H,Ae,Me),Ve=new lc(W),Le=new Du(T,Ne,ke,Ae,qe,Ve),Re=new rd(T,W),ze=new Mu,Be=new zu(ke),Ue=new ac(T,Ne,U,Ie,p,s),He=new qu(T,Ie,Ae),Je=new id(H,je,Ae,U),G=new sc(H,ke,je),Ge=new Ac(H,ke,je),je.programs=Le.programs,T.capabilities=Ae,T.extensions=ke,T.properties=W,T.renderLists=ze,T.shadowMap=He,T.state=U,T.info=je}m!==1009&&(w=new Fc(m,t.width,t.height,o,r,i));let Xe=new ed(T,H);this.xr=Xe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(le,de,!1))},this.getSize=function(e){return e.set(le,de)},this.setSize=function(e,n,r=!0){Xe.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,de=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*me,de*me).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,de=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)pt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),U.viewport(z.copy(_e).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),U.scissor(ae.copy(ve).multiplyScalar(De()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){U.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ze,!1),t.removeEventListener(`webglcontextrestored`,Qe,!1),t.removeEventListener(`webglcontextcreationerror`,et,!1),Ue.dispose(),ze.dispose(),Be.dispose(),Me.dispose(),W.dispose(),Ne.dispose(),Ie.dispose(),Fe.dispose(),qe.dispose(),Je.dispose(),Le.dispose(),Xe.dispose(),Xe.removeEventListener(`sessionstart`,ct),Xe.removeEventListener(`sessionend`,ut),ft.stop()};function Ze(e){e.preventDefault(),dt(`WebGLRenderer: Context Lost.`),E=!0}function Qe(){dt(`WebGLRenderer: Context Restored.`),E=!1;let e=je.autoReset,t=He.enabled,n=He.autoUpdate,r=He.needsUpdate,i=He.type;Ye(),je.autoReset=e,He.enabled=t,He.autoUpdate=n,He.needsUpdate=r,He.type=i}function et(e){pt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function tt(e){let t=e.target;t.removeEventListener(`dispose`,tt),nt(t)}function nt(e){rt(e),W.remove(e)}function rt(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Le.releaseProgram(e)}),e.isShaderMaterial&&Le.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Fe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;qe.setup(i,r,s,n,c);let h,g=G;if(c!==null&&(h=Pe.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*De()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*De()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Pe.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),B===!0&&Ve.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Be.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,B=Ve.init(this.clippingPlanes,Se),B===!0&&Ve.setGlobalState(this.clippingPlanes,t),D!==null&&He.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];it(o,n,t,e),r.add(o)}else it(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ot=null;function st(e){ot&&ot(e)}function ct(){ft.stop()}function ut(){ft.start()}let ft=new Qs;ft.setAnimationLoop(st),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ot=e,Xe.setAnimationLoop(e),e===null?ft.stop():ft.start()},Xe.addEventListener(`sessionstart`,ct),Xe.addEventListener(`sessionend`,ut),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Xe.enabled===!0&&Xe.isPresenting===!0,r=w!==null&&(I===null||n)&&w.begin(T,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(t),t=Xe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,I),x=Be.get(e,C.length),x.init(t),x.state.textureUnits=Me.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(Ce,at,t.reversedDepth),Se=this.localClippingEnabled,B=Ve.init(this.clippingPlanes,Se),b=ze.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(he,ge),V=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,V&&Ue.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),B===!0&&Ve.beginShadows();let i=x.state.shadowsArray;if(He.render(i,e,t),B===!0&&Ve.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);V&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(b,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),V&&Ue.render(e),gt(b,e,t)}I!==null&&F===0&&(Me.updateMultisampleRenderTarget(I),Me.updateRenderTargetMipmap(I)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),qe.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],Me.setTextureUnits(x.state.textureUnits),B===!0&&Ve.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Ie.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ie.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),B===!0&&Ve.setGlobalState(T.clippingPlanes,n),r&&U.viewport(z.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pn(1,1,{generateMipmaps:!0,type:e?L:j,minFilter:A,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:en.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),ce=T.getClearAlpha(),ce<1&&T.setClearColor(0xffffff,.5),T.clear(),V&&Ue.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),B===!0&&Ve.setGlobalState(T.clippingPlanes,r),vt(e,n,r),Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Ee);let r=W.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Le.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Le.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ne.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Le.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Le.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ve.uniform),wt(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Ee),Me.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?T.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:en.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ne.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),b=x.state.lights;if(B===!0&&(Se===!0||e!==ie)){let t=e===ie&&r.id===re;Ve.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ve.numPlanes||v.numIntersection!==Ve.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?St(r,t,i,s,h):xt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==re&&(re=r.id,O=!0),E||ie!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,we.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,Me),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,Me),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,Me),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,Me)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,Me))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,Me),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,Me),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,Me));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&We.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=sd()),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Et(j,k),a&&r.fog===!0&&Re.refreshFogUniforms(j,a),Re.refreshMaterialUniforms(j,r,me,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Wl.upload(H,Ct(v),j,Me)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wl.upload(H,Ct(v),j,Me),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Je.update(n,w),Je.bind(n,w)}}return w}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,N=t,F=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,U.viewport(z),U.scissor(ae),U.setScissorTest(oe),re=-1;return}if(o.__webglFramebuffer===void 0)Me.setupRenderTarget(e);else if(o.__hasExternalTextures)Me.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Me.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Me.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else z.copy(_e).multiplyScalar(me).floor(),ae.copy(ve).multiplyScalar(me).floor(),oe=ye;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(z),U.scissor(ae),U.setScissorTest(oe),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}re=-1};function Ot(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,Ke.convert(c),Ke.convert(l),a)}finally{let e=I===null?null:W.get(I).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,Ke.convert(l),Ke.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=I===null?null:W.get(I).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ht(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Me.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ke.convert(t.format),_=Ke.convert(t.type),v;t.isData3DTexture?(Me.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Me.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(Me.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,k),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&Me.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Me.setTextureCube(e,0):e.isData3DTexture?Me.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Me.setTexture2DArray(e,0):Me.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){N=0,F=0,I=null,U.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return at}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=en._getDrawingBufferColorSpace(e),t.unpackColorSpace=en._getUnpackColorSpace()}};function ld(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Gr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ud(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ud(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ud(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ar(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function dd(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function fd(e){let t=new Map,n=new Map,r=e.clone();return pd(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function pd(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)pd(e.children[r],t.children[r],n)}var md=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new Nd(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new kd(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new Fd(e,_d.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Fd(e,_d.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Id(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=js.extractUrlBase(e);a=js.resolveURL(t,this.path)}else a=js.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ss(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ld){try{a[_d.KHR_BINARY_GLTF]=new Bd(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_d.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new pf(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _d.KHR_MATERIALS_UNLIT:a[t]=new yd;break;case _d.KHR_DRACO_MESH_COMPRESSION:a[t]=new Vd(i,this.dracoLoader);break;case _d.KHR_TEXTURE_TRANSFORM:a[t]=new Hd;break;case _d.KHR_MESH_QUANTIZATION:a[t]=new Ud;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function hd(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function gd(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var _d={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},vd=class{constructor(e){this.parser=e,this.name=_d.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Z(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],et);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new As(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ds(s),o.distance=c;break;case`spot`:o=new Ts(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),af(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},yd=class{constructor(){this.name=_d.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,n){let r=[];e.color=new Z(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],et),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,$e))}return Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new q(e,e)}return Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_SHEEN}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Z(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],et)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,$e)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_VOLUME}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Z().setRGB(i[0],i[1],i[2],et),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_IOR}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Z().setRGB(i[0],i[1],i[2],et),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,$e)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=_d.EXT_MATERIALS_BUMP}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gd(this.parser,e,this.name)===null?null:To}extendMaterialParams(e,t){let n=gd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=_d.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Nd=class{constructor(e){this.parser=e,this.name=_d.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Pd=class{constructor(e){this.parser=e,this.name=_d.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Fd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Id=class{constructor(e){this.name=_d.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==qd.TRIANGLES&&e.mode!==qd.TRIANGLE_STRIP&&e.mode!==qd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new X,n=new J,a=new Kt,s=new J(1,1,1),c=new Gi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Li(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Gr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Li(t.array,t.itemSize,t.normalized))}Hn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ld=`glTF`,Rd=12,zd={JSON:0x4e4f534a,BIN:5130562},Bd=class{constructor(e){this.name=_d.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rd),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ld)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Rd,i=new DataView(e,Rd),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===zd.JSON){let r=new Uint8Array(e,Rd+a,t);this.content=n.decode(r)}else if(r===zd.BIN){let n=Rd+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Vd=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_d.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Qd[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Qd[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Jd[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,et,n)})})}},Hd=class{constructor(){this.name=_d.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ud=class{constructor(){this.name=_d.KHR_MESH_QUANTIZATION}},Wd=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Gd=new Kt,Kd=class extends Wd{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Gd.fromArray(i).normalize().toArray(i),i}},qd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yd={9728:T,9729:O,9984:E,9985:k,9986:D,9987:A},Xd={33071:C,33648:w,10497:S},Zd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qd={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},$d={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ef={CUBICSPLINE:void 0,LINEAR:Ge,STEP:G},tf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function nf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new wo({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function rf(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function af(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function of(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function sf(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function cf(e){let t,n=e.extensions&&e.extensions[_d.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+lf(n.attributes):e.indices+`:`+lf(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+lf(e.targets[n]);return t}function lf(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function uf(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function df(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ff=new X,pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new us(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ns(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ss(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return rf(i,a,r),af(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_d.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(js.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Zd[r.type],t=Jd[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ar(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Zd[r.type],o=Jd[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Kr(f,u/s),t.cache.add(n,c)),p=new Yr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ar(f,a,d);if(r.sparse!==void 0){let t=Zd.SCALAR,n=Jd[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ar(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Yd[n.magFilter]||1006,t.minFilter=Yd[n.minFilter]||1008,t.wrapS=Xd[n.wrapS]||1e3,t.wrapT=Xd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new un(e);t.needsUpdate=!0,n(t)}),t.load(js.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),af(e,a),e.userData.mimeType=a.mimeType||df(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_d.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_d.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_d.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new fa,ti.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Qi,ti.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return wo}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_d.KHR_MATERIALS_UNLIT]){let e=r[_d.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Z(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],et),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,$e)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||tf.OPAQUE;if(l===tf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===tf.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==si&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new q(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==si&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==si){let e=i.emissiveFactor;o.emissive=new Z().setRGB(e[0],e[1],e[2],et)}return i.emissiveTexture!==void 0&&a!==si&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,$e)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),af(n,i),t.associations.set(n,{materials:e}),i.extensions&&rf(r,n,i),n})}createUniqueName(e){let t=Ys.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_d.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return hf(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=cf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_d.KHR_DRACO_MESH_COMPRESSION]?i(o):hf(new Gr,o,t),o.mode===qd.TRIANGLE_STRIP?e=e.then(e=>dd(e,1)):o.mode===qd.TRIANGLE_FAN&&(e=e.then(e=>dd(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?nf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===qd.TRIANGLES||u.mode===qd.TRIANGLE_STRIP||u.mode===qd.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ji(l,f):new yi(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===qd.LINES)d=new ua(l,f);else if(u.mode===qd.LINE_STRIP)d=new oa(l,f);else if(u.mode===qd.LINE_LOOP)d=new da(l,f);else if(u.mode===qd.POINTS)d=new _a(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&sf(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),af(d,i),u.extensions&&rf(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&rf(r,c[0],i),c[0];let l=new Un;i.extensions&&rf(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Cs(Gt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Os(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),af(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new X;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Ii(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Qo(i,void 0,l);return af(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ff)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Mi:t.length>1?new Un:t.length===1?t[0]:new Hn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),af(o,i),i.extensions&&rf(n,o,i),i.matrix!==void 0){let e=new X;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Un;n.name&&(i.name=r.createUniqueName(n.name)),af(i,n),n.extensions&&rf(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(fd(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ti||e instanceof un)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}$d[i.path]===$d.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch($d[i.path]){case $d.weights:l=qo;break;case $d.rotation:l=Yo;break;case $d.translation:case $d.scale:l=Zo;break;default:l=n.itemSize===1?qo:Zo}let u=r.interpolation===void 0?Ge:ef[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+$d[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=uf(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Yo?Kd:Wd)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mf(e,t,n){let r=t.attributes,i=new fr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=uf(Jd[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=uf(Jd[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Lr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function hf(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Qd[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return en.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${en.workingColorSpace}" not supported.`),af(e,t),mf(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:of(e,t.targets,n)})}var gf=new WeakMap,_f=new URL(new URL(`draco_decoder-C32yEggz.wasm`,import.meta.url).href,``+import.meta.url).toString(),vf=new URL(new URL(`draco_wasm_wrapper-DxJM36Ib.js`,import.meta.url).href,``+import.meta.url).toString(),yf=new URL(new URL(`draco_decoder-fzg4nYZr.js`,import.meta.url).href,``+import.meta.url).toString();new URL(new URL(`draco_wasm_wrapper-fZCQGLGb.js`,import.meta.url).href,``+import.meta.url).toString(),new URL(new URL(`draco_decoder-Z1_iN-Ht.wasm`,import.meta.url).href,``+import.meta.url).toString();var bf=class extends is{constructor(e){super(e),this.decoderPaths={js:vf,wasm:_f,dep_js:yf},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=js.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=js.resolveURL(`draco_decoder.wasm`,e),t.dep_js=js.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new ss(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,$e,n).catch(n)}decodeDracoFile(e,t,n,r,i=et,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(gf.has(e)){let t=gf.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),gf.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Gr;e.index&&t.setIndex(new Ar(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;c=a===o?new Ar(i,a):new Yr(new Kr(i,o),a,0),r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new Z;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),en.colorSpaceToWorking(n,$e),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new ss(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=xf.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function xf(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,a){let o=a.attributeIDs,s=a.attributeTypes,c,l,u=t.GetEncodedGeometryType(n);if(u===e.TRIANGULAR_MESH)c=new e.Mesh,l=t.DecodeArrayToMesh(n,n.byteLength,c);else if(u===e.POINT_CLOUD)c=new e.PointCloud,l=t.DecodeArrayToPointCloud(n,n.byteLength,c);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!l.ok()||c.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+l.error_msg());let d={index:null,attributes:[]};for(let n in o){let r=self[s[n]],l,u;if(a.useUniqueIDs)u=o[n],l=t.GetAttributeByUniqueId(c,u);else{if(u=t.GetAttributeId(c,e[o[n]]),u===-1)continue;l=t.GetAttribute(c,u)}let f=i(e,t,c,n,r,l);n===`color`&&(f.vertexColorSpace=a.vertexColorSpace),d.attributes.push(f)}return u===e.TRIANGULAR_MESH&&(d.index=r(e,t,c)),e.destroy(c),d}function r(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}function i(e,t,n,r,i,o){let s=n.num_points(),c=o.num_components(),l=a(e,i),u=c*i.BYTES_PER_ELEMENT,d=Math.ceil(u/4)*4,f=d/i.BYTES_PER_ELEMENT,p=s*u,m=s*d,h=e._malloc(p);t.GetAttributeDataArrayForAllPoints(n,o,l,p,h);let g=new i(e.HEAPF32.buffer,h,p/i.BYTES_PER_ELEMENT),_;if(u===d)_=g.slice();else{_=new i(m/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<s;t++){for(let n=0;n<c;n++)_[e+n]=g[t*c+n];e+=f}}return e._free(h),{name:r,count:s,itemSize:c,array:_,stride:f}}function a(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}}var Sf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Cf=new Os(-1,1,1,-1,0,1),wf=new class extends Gr{constructor(){super(),this.setAttribute(`position`,new Nr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Nr([0,2,0,0,2,0],2))}},Tf=class{constructor(e){this._mesh=new yi(wf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ef={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Df={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Of=class e extends Sf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new Z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(i,a,{type:L,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pn(i,a,{type:L,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pn(i,a,{type:L,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Df;this.highPassUniforms=yo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new So({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yo.clone(Ef.uniforms),this.blendMaterial=new So({uniforms:this.copyUniforms,vertexShader:Ef.vertexShader,fragmentShader:Ef.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Z,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new Tf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new So({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new So({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Of.BlurDirectionX=new q(1,0),Of.BlurDirectionY=new q(0,1);var kf=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Af=`
vec2 octEncode(vec3 n) {
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return e * 0.5 + 0.5;
}
vec3 octDecode(vec2 f) {
  f = f * 2.0 - 1.0;
  vec3 n = vec3(f.x, f.y, 1.0 - abs(f.x) - abs(f.y));
  float t = clamp(-n.z, 0.0, 1.0);
  n.x += n.x >= 0.0 ? -t : t; n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}
`,jf=`
// How the picture was taken. uLens: with a lens, the two numbers that turn a depth back into metres, and one over the
// distance at which the picture spans uView (0 without a lens); without one, depth is metres already but for a scale.
uniform vec4 uLens;
float metres(float d) { return uLens.w > 0.0 ? uLens.x / (uLens.y - d) : d * uLens.x + uLens.y; }
float spanAt(float z) { return uLens.w > 0.0 ? z * uLens.w : 1.0; }        // how much more of the scene a pixel covers at that depth than at the point looked at
`,Mf=`
precision highp float;
uniform sampler2D tG; uniform sampler2D tDepth;
uniform vec2 uView; uniform float uRadius; uniform float uTurn;
varying vec2 vUv;
${Af}${jf}
vec3 posAt(vec2 uv) { float z = metres(texture2D(tDepth, uv).x); return vec3((uv - 0.5) * uView * spanAt(z), -z); }
void main() {
  vec3 n = octDecode(texture2D(tG, vUv).rg);
  vec3 p = posAt(vUv);
  vec2 px = floor(gl_FragCoord.xy);
  float ang = (mod(px.x, 4.0) * 4.0 + mod(px.y, 4.0)) * 0.3927 + mod(px.x + px.y, 2.0) * 1.7 + uTurn * 2.39996;     // repeats every 4 px; the blur below removes it
  float occ = 0.0; vec2 wide = uView * spanAt(-p.z);
  for (int i = 0; i < 10; i++) {
    float fi = float(i) + 0.5;
    float a = ang + fi * 2.39996;
    vec2 off = vec2(cos(a), sin(a)) * sqrt(fi / 10.0) * uRadius;
    vec2 q = vUv + off / wide;
    if (q != clamp(q, 0.0, 1.0)) continue;      // past the edge of the picture there is nothing to be shaded by
    vec3 v = posAt(q) - p;
    // only what stands within reach counts: something on the near side of the room, drawn over a wall far behind it,
    // used to leave a smudge of shade round itself on that wall
    float l2 = dot(v, v);
    occ += max(dot(n, v) - 0.012, 0.0) / (l2 + 0.012) * smoothstep(1.0, 0.36, l2 / (uRadius * uRadius));
  }
  gl_FragColor = vec4(vec3(clamp(1.0 - occ * 0.115, 0.0, 1.0)), 1.0);
}
`,Nf=`
precision highp float;
uniform sampler2D tAO; uniform sampler2D tDepth; uniform vec2 uTexel;
varying vec2 vUv;
${jf}
void main() {
  float d0 = metres(texture2D(tDepth, vUv).x), a = 0.0, ws = 0.0;
  for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
    vec2 uv = vUv + (vec2(float(i), float(j)) - 1.5) * uTexel;
    float w = 1.0 / (1.0 + 90.0 * abs(metres(texture2D(tDepth, uv).x) - d0));
    a += texture2D(tAO, uv).r * w; ws += w;
  }
  gl_FragColor = vec4(vec3(a / ws), 1.0);
}
`,Pf=`
precision highp float;
uniform sampler2D tG; uniform sampler2D tDepth;
uniform vec2 uTexel; uniform vec2 uView; uniform float uPixel1; uniform float uReach; uniform float uFigure; uniform float uFigHead; uniform float uTurn;
varying vec2 vUv;
${Af}${jf}
float depthAt(vec2 uv) { return metres(texture2D(tDepth, uv).x); }
float isFigure(float a) { float id = mod(floor(a * 255.0 + 0.5), 64.0); return max(1.0 - step(0.5, abs(id - uFigure)), 1.0 - step(0.5, abs(id - uFigHead))); }
void main() {
  vec2 uv = vUv;
  // at the rim of the picture half the samples would fall outside it, and be answered with the rim itself
  vec2 rim = uTexel * 5.0;
  if (uv != clamp(uv, rim, 1.0 - rim)) { gl_FragColor = vec4(0.0); return; }
  float px2 = uReach;
  vec2 r2 = uTexel * px2;
  vec4 g0 = texture2D(tG, uv);
  vec3 n0 = octDecode(g0.rg);
  float d0 = depthAt(uv), span = spanAt(d0), uPixel = uPixel1 * span;
  vec2 ray = (uv - 0.5) * uView * uLens.w;                       // the way this pixel looks (straight ahead, without a lens)
  float dE = depthAt(uv + vec2(r2.x, 0.0)), dW = depthAt(uv - vec2(r2.x, 0.0)), dN = depthAt(uv + vec2(0.0, r2.y)), dS = depthAt(uv - vec2(0.0, r2.y));
  float lapX = dE + dW - 2.0 * d0, lapY = dN + dS - 2.0 * d0;
  vec4 gA = texture2D(tG, uv + vec2(r2.x, 0.0)), gB = texture2D(tG, uv - vec2(r2.x, 0.0));
  vec4 gC = texture2D(tG, uv + vec2(0.0, r2.y)), gD = texture2D(tG, uv - vec2(0.0, r2.y));
  vec3 nA = octDecode(gA.rg), nB = octDecode(gB.rg), nC = octDecode(gC.rg), nD = octDecode(gD.rg);
  // A figure is drawn as a character in a game is: one dark line round it and round each of its parts, and no light
  // along its edges. (That light is right on a desk top or a door frame. On something small and round all over it
  // came out as a pale ring round every arm and head, and a figure ringed in light looks as if it were made of glass.)
  float figHere = isFigure(g0.a);
  float figNear = max(figHere, max(max(isFigure(gA.a), isFigure(gB.a)), max(isFigure(gC.a), isFigure(gD.a))));
  // A fold is where two faces meet. Across one, depth is two straight runs that meet at the fold, so its second
  // difference over these samples is (the change of slope) x (how far inside the samples the fold lies). Divided by the
  // change of slope, which the two normals give, that is a tent: 1 with the fold on this pixel, 0 with it px2 away.
  float reach = px2 * uPixel;
  #define TO(n) max(n.z - dot(n.xy, ray), 0.08)
  float sX = abs(nA.x / TO(nA) - nB.x / TO(nB)), sY = abs(nC.y / TO(nC) - nD.y / TO(nD));
  float tX = clamp(abs(lapX) / max(sX * reach, 1e-5), 0.0, 1.0) * smoothstep(0.04, 0.12, sX);
  float tY = clamp(abs(lapY) / max(sY * reach, 1e-5), 0.0, 1.0) * smoothstep(0.04, 0.12, sY);
  float tent = max(tX, tY);
  // An outline goes at a step in depth. A fold bends the depth too, by as much as its two slopes differ and no more, so
  // that much is taken off first; and twice what the bend grows by one pixel further out, which covers what the
  // eight-bit normals miss of it and leaves a true step whole.
  float r3 = px2 + 1.0;
  float lapX3 = depthAt(uv + vec2(uTexel.x * r3, 0.0)) + depthAt(uv - vec2(uTexel.x * r3, 0.0)) - 2.0 * d0;
  float lapY3 = depthAt(uv + vec2(0.0, uTexel.y * r3)) + depthAt(uv - vec2(0.0, uTexel.y * r3)) - 2.0 * d0;
  float bendX = max(sX * reach, 2.0 * abs(lapX3 - lapX) * step(0.0, lapX * lapX3)), bendY = max(sY * reach, 2.0 * abs(lapY3 - lapY) * step(0.0, lapY * lapY3));
  float stX = max(abs(lapX) - bendX, 0.0) * (lapX < 0.0 ? 1.0 : 0.45), stY = max(abs(lapY) - bendY, 0.0) * (lapY < 0.0 ? 1.0 : 0.45);
  float eDepth = smoothstep(2.2, 6.0, max(stX, stY) / uPixel);
  // the far side of the step carries the line; the near side only a breath of it, or a thin rail would be all line
  eDepth *= max(lapX * step(abs(lapY), abs(lapX)), lapY * step(abs(lapX), abs(lapY))) > 0.0 ? mix(0.35, 1.0, figHere) : 1.0;
  float eNorm = smoothstep(0.93, 0.62, min(dot(nA, nB), dot(nC, nD))) * tent;
  // a fold that stands proud catches the light along its length; one that turns inward keeps a line of shade
  float tolc = 0.02 + 6.0 * uPixel;
  float kx = step(abs(dE - d0), tolc) * step(abs(dW - d0), tolc);
  float ky = step(abs(dN - d0), tolc) * step(abs(dS - d0), tolc);
  float curv = (nA.x - nB.x) * kx + (nC.y - nD.y) * ky;
  float proud = smoothstep(0.22, 0.85, curv);
  float ridge = proud * tent * (1.0 - figHere), valley = smoothstep(0.22, 0.85, -curv) * tent;
  float fold = max(eNorm * 0.55 * (1.0 - proud), valley * 0.6);

  // the tuck: eight samples close in, no nearer than two pixels and no farther than 9 cm
  float R = max(0.075, 3.0 * uPixel), occ = 0.0;
  vec2 pc = floor(gl_FragCoord.xy);
  float ang = (mod(pc.x, 2.0) * 2.0 + mod(pc.y, 2.0)) * 0.3927 + uTurn * 0.7236;
  for (int i = 0; i < 8; i++) {
    float a = ang + float(i) * 2.39996;
    vec2 off = vec2(cos(a), sin(a)) * R * (0.42 + 0.58 * fract(float(i) * 0.618 + 0.3));
    vec3 v = vec3(off, d0 - depthAt(uv + off / (uView * span)));
    float l2 = dot(v, v);
    occ += max(dot(n0, v) - 0.006, 0.0) / sqrt(l2 + 1e-6) * smoothstep(9.0, 2.0, l2 / (R * R));
  }
  gl_FragColor = vec4(min(eDepth * (1.0 + 0.7 * figNear) / 1.7, 1.0), ridge * (1.0 - eDepth), clamp(occ / 8.0 * 1.5, 0.0, 1.0), min(fold * (1.0 + 0.7 * figNear) / 1.7, 1.0));
}
`,Ff=`
precision highp float;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tDepth;
uniform vec2 uView; uniform float uHigh;
uniform mat3 uViewToWorld; uniform float uRefl[64]; uniform float uTurn;
varying vec2 vUv;
${Af}${jf}
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
vec2 uvOf(vec3 p) { return 0.5 + p.xy / (uView * spanAt(-p.z)); }
void main() {
  vec4 g = texture2D(tG, vUv);
  float v = floor(g.a * 255.0 + 0.5);
  float cut = step(127.5, v); v -= cut * 128.0;
  float leaf = step(63.5, v); v -= leaf * 64.0;
  float k = uRefl[int(v)] * (1.0 - cut) * (1.0 - leaf);
  vec3 n = octDecode(g.rg);
  if (k < 0.001 || (uViewToWorld * n).y < 0.9) { gl_FragColor = vec4(0.0); return; }
  float z0 = metres(texture2D(tDepth, vUv).x);
  vec3 p0 = vec3((vUv - 0.5) * uView * spanAt(z0), -z0);
  vec3 up = vec3(uViewToWorld[0].y, uViewToWorld[1].y, uViewToWorld[2].y);          // straight up, as the camera has it
  vec3 dir = reflect(uLens.w > 0.0 ? normalize(p0) : vec3(0.0, 0.0, -1.0), up);
  // Where each ray starts is stepped in an order that repeats every 4 x 4 pixels of this buffer. The picture reads the
  // buffer through a window of exactly that size, which then holds each of the sixteen steps once, so the stepping
  // cancels. (Stepped at random it left a fine mesh over every reflection.)
  float jitter = fract(bayer2(0.5 * gl_FragCoord.xy) * 0.25 + bayer2(gl_FragCoord.xy) + uTurn * 0.618034) + 0.03;
  float tMax = uHigh / max(dot(dir, up), 0.25);                   // nothing stands higher than that
  float lo = 0.0, hi = -1.0, behind = 0.0, was = 0.0;
  for (int i = 0; i < 24; i++) {
    float f = (float(i) + jitter) / 24.0, t = tMax * f * mix(f, 1.0, 0.35) + 0.004;
    vec3 q = p0 + dir * t; vec2 uv = uvOf(q);
    if (uv != clamp(uv, 0.0, 1.0)) break;
    float diff = -q.z - metres(texture2D(tDepth, uv).x);          // above zero: the ray has gone behind what is drawn there
    if (diff > 0.0) { hi = t; behind = diff; break; }
    lo = t;
  }
  if (hi < 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.25); return; }
  // The step that went behind something overshot by up to a step's length, a different amount for each pixel, and what
  // the ray is taken to have met was then read from a different place for each: a pale top here, a dark side there, as
  // a mesh over the reflection. Halving the last step five times finds where it went in, the same for every pixel.
  for (int i = 0; i < 5; i++) {
    float m = 0.5 * (lo + hi);
    vec3 q = p0 + dir * m;
    float diff = -q.z - metres(texture2D(tDepth, uvOf(q)).x);
    if (diff > 0.0) { hi = m; behind = diff; } else lo = m;
  }
  // still well behind it at the point of going in: the ray passed behind something that stands in front, and met nothing
  if (behind > 0.32) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.25); return; }
  vec3 c = texture2D(tColor, uvOf(p0 + dir * hi)).rgb;
  float rise = hi * dot(dir, up), fade = 1.0 - smoothstep(0.0, uHigh * 0.42, rise); fade *= fade;          // a honed finish only holds what is close to it
  gl_FragColor = vec4(min(c, vec3(4.0)), 0.25 + 0.75 * fade);
}
`,If=`
precision highp float;
uniform sampler2D tG; uniform sampler2D tDepth;
uniform vec2 uGTexel; uniform float uPixelG;
varying vec2 vUv;
${Af}${jf}
float depthAt(vec2 uv) { return metres(texture2D(tDepth, uv).x); }
vec3 flags(float a) {                                            // material id, leaf, cut face
  float v = floor(a * 255.0 + 0.5);
  float cut = step(127.5, v); v -= cut * 128.0;
  float leaf = step(63.5, v);
  return vec3(v - leaf * 64.0, leaf, cut);
}
void main() {
  vec2 dx = vec2(uGTexel.x, 0.0), dy = vec2(0.0, uGTexel.y);
  vec4 g0 = texture2D(tG, vUv), gE = texture2D(tG, vUv + dx), gN = texture2D(tG, vUv + dy);
  float d0 = depthAt(vUv), dE = depthAt(vUv + dx), dW = depthAt(vUv - dx), dN = depthAt(vUv + dy), dS = depthAt(vUv - dy);
  vec3 f0 = flags(g0.a), fE = flags(gE.a), fN = flags(gN.a);

  // a step in depth is inked on its nearer side only, which keeps the line one sample wide
  float lap = max(dE + dW - 2.0 * d0, dN + dS - 2.0 * d0);
  float profile = smoothstep(0.17, 0.28, lap);
  float stepped = smoothstep(1.6, 3.0, lap / uPixelG);

  // a fold, or a change of material, where the surface itself carries on
  float tol = 0.03 + 4.0 * uPixelG;
  float cE = step(abs(dE - d0), tol), cN = step(abs(dN - d0), tol);
  vec3 n0 = octDecode(g0.rg);
  float fold = max(cE * smoothstep(0.93, 0.74, dot(n0, octDecode(gE.rg))), cN * smoothstep(0.93, 0.74, dot(n0, octDecode(gN.rg))));
  float seam = max(cE * step(0.5, abs(fE.x - f0.x) + abs(fE.z - f0.z)), cN * step(0.5, abs(fN.x - f0.x) + abs(fN.z - f0.z)));

  // foliage is drawn as a mass with a few leaves picked out, not leaf by leaf
  float edge = mix(max(stepped, fold), smoothstep(0.07, 0.16, lap) * 0.75, f0.y);
  // (from far off a needle is no wider than the pen, and a tree inked needle by needle is a blot: there the pen all but
  // lets go of it, and the wash and the shading carry the shape)
  float light = mix(1.0, mix(0.95, 0.20, smoothstep(0.0028, 0.0085, uPixelG)), f0.y);
  gl_FragColor = vec4(profile * light, edge * light, max(seam * (1.0 - f0.y), g0.b), f0.z);
}
`,Lf=`
precision highp float;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tDepth; uniform sampler2D tAO; uniform sampler2D tEdge; uniform sampler2D tInk; uniform sampler2D tRefl;
uniform sampler2D tBloom; uniform float uBloom;
uniform float uRefl[64]; uniform float uReflOn; uniform vec2 uReflTexel; uniform float uFigure;
uniform vec2 uTexel; uniform vec2 uOrigin; uniform vec2 uGTexel; uniform float uSS;
uniform float uSketch; uniform float uNight; uniform float uDpr;
uniform float uAO; uniform float uEdge; uniform vec4 uTune; uniform vec4 uTone; uniform float uTime; uniform float uSharp; uniform float uExposure;
uniform mat3 uViewToWorld;
uniform vec3 uPaper; uniform vec3 uInk; uniform vec3 uWash; uniform vec3 uPaperN; uniform vec3 uInkN; uniform vec3 uWashN;
varying vec2 vUv;
${Af}${jf}
float hash(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 neutral(vec3 c) {
  float x = min(c.r, min(c.g, c.b));
  c -= x < 0.08 ? x - 6.25 * x * x : 0.04;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < 0.76) return c;
  float d = 0.24, np = 1.0 - d * d / (peak + d - 0.76);
  c *= np / peak;
  return mix(c, vec3(np), 1.0 - 1.0 / (0.15 * (peak - np) + 1.0));
}
vec3 oetf(vec3 c) { c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
float depthAt(vec2 uv) { return metres(texture2D(tDepth, uv).x); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// One family of ruled pen strokes. 'c' runs across them; period and half-width are in css px.
float strokes(float c, float period, float hw) {
  float d = abs(fract(c / period + 0.5) - 0.5) * period;        // distance to the nearest stroke
  return clamp((hw - d) * uDpr + 0.5, 0.0, 1.0);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 pp = (frag - uOrigin) / uDpr;                             // css px, travelling with the model

  // where the drawing has reached: it sweeps across like a wash being laid down
  float s = vUv.x * 0.82 + (1.0 - vUv.y) * 0.18 + (vnoise(frag / uDpr * 0.012) - 0.5) * 0.14;
  float front = uSketch * 1.34 - 0.17;
  float sk = 1.0 - smoothstep(front - 0.034, front + 0.003, s);     // the model shows right up to the front, then soaks away behind it

  // Each look is only worked out while some of it shows: most of the time that is one of the two, and the other
  // (a dozen samples and more of each buffer, for every pixel) is skipped.
  bool showModel = uSketch < 0.999, showDrawing = uSketch > 0.001;
  vec2 uv = vUv;
  vec4 g0 = texture2D(tG, uv);
  vec3 n0 = octDecode(g0.rg);
  float gid = floor(g0.a * 255.0 + 0.5);
  vec3 model = vec3(0.0);
  if (showModel) {
  // ---- the lines found by the edge pass, each read through a soft window three pixels wide
  vec4 e = (texture2D(tEdge, vUv + uTexel * vec2(0.5, 0.5)) + texture2D(tEdge, vUv + uTexel * vec2(-0.5, 0.5))
          + texture2D(tEdge, vUv + uTexel * vec2(0.5, -0.5)) + texture2D(tEdge, vUv + uTexel * vec2(-0.5, -0.5))) * 0.25;
  // the wide contact shadow is half the picture's size: of the four samples round this pixel, those that lie on the
  // same surface count (see the pass that smooths it)
  float d0 = depthAt(uv);
  vec2 hp = vUv / uReflTexel - 0.5, hf = fract(hp), hb = (floor(hp) + 0.5) * uReflTexel;
  float ao = 0.0, aw = 1e-4;
  for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) {
    vec2 q = hb + vec2(float(i), float(j)) * uReflTexel;
    float w = (i == 0 ? 1.0 - hf.x : hf.x) * (j == 0 ? 1.0 - hf.y : hf.y) / (0.02 + abs(depthAt(q) - d0));
    ao += texture2D(tAO, q).r * w; aw += w;
  }
  ao = mix(1.0, ao / aw, uAO * uTune.z);
  float tuck = e.b * uAO * uTune.w;

  // ---- the lit model
  vec3 col = texture2D(tColor, vUv).rgb;
  // a touch of sharpening, so grain and weave hold at any zoom
  vec3 around = (texture2D(tColor, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tColor, vUv - vec2(uTexel.x, 0.0)).rgb
               + texture2D(tColor, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tColor, vUv - vec2(0.0, uTexel.y)).rgb) * 0.25;
  // (An outline is already as sharp as its smoothing allows: sharpened as well it rings, and along a diagonal the
  // ringing comes out as a row of dots. So the more this pixel already differs from those around it, the less it gets.)
  vec3 dif = col - around;
  float stark = max(abs(dif.r), max(abs(dif.g), abs(dif.b))) / (lum(around) + 0.04);
  col = max(col + dif * uSharp * (1.0 - smoothstep(0.05, 0.22, stark)), col * 0.5);
  // the glow of the lamps after dark, and of pale surfaces in full sun by day
  if (uBloom > 0.5) col += texture2D(tBloom, vUv).rgb;
  // polished floors and tops carry a soft picture of what stands on them
  float kRefl = gid > 63.5 ? 0.0 : uRefl[int(gid)] * uReflOn * step(0.9, (uViewToWorld * n0).y);
  if (kRefl > 0.001) {
    vec3 acc = vec3(0.0); float hits = 0.0, valid = 0.0;
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
      vec4 r = texture2D(tRefl, vUv + (vec2(float(i), float(j)) - 1.5) * uReflTexel);      // one texel apart: see the stepping in the reflection pass
      float ok = step(0.2, r.a), hit = clamp((r.a - 0.25) / 0.75, 0.0, 1.0) * ok;
      acc += r.rgb * hit; hits += hit; valid += ok;
    }
    if (hits > 0.001) col = mix(col, acc / hits, kRefl * hits / max(valid, 1.0));
  }
  col *= uExposure;      // the eye's own adjustment as the sun gets low: see the exposure column of DAYLIGHT in world.js
  col *= mix(vec3(0.32, 0.29, 0.275), vec3(1.0), ao);
  col *= mix(vec3(1.0), vec3(0.34, 0.315, 0.30), tuck * mix(0.85, 0.6, uNight));
  model = neutral(col);
  float line = max(e.r, e.a) * 1.7 * uEdge;
  model *= 1.0 - min(line * mix(0.46, 0.26, uNight), 0.74) * uTune.x;
  model *= 1.0 + e.g * uEdge * mix(0.34, 0.14, uNight) * uTune.y;
  // grade: shade leans a little cool and light a little warm, as outdoors; then contrast and colour, corners held back
  float L = lum(model);
  model *= mix(mix(vec3(0.925, 0.985, 1.06), vec3(1.006, 1.0, 0.99), smoothstep(0.10, 0.72, L)), vec3(1.0), uNight);
  model = mix(vec3(L), model, uTone.x);
  model = mix(model, model * model * (3.0 - 2.0 * model), uTone.y);
  vec2 q = vUv - 0.5;
  model *= 1.0 - dot(q, q) * 0.22;
  }

  // ---- the drawing
  vec3 sketch = vec3(0.0);
  if (showDrawing) {
  // Ink is gathered from the pen pass over each line's own width, so a profile comes out heavier than a fold and a
  // fold heavier than a joint, and every line is smooth however fine it is.
  float perCss = uDpr * uSS;                                      // buffer samples to a css px
  float wP = max(uSS, 1.25 * perCss), wE = max(uSS, 0.72 * perCss), wD = max(uSS, 0.50 * perCss);
  float sp = max((wP - 1.0) * 0.5, 0.5);                          // spacing of the taps, in samples
  float aE = clamp((wE - 1.0) / (2.0 * sp), 0.0, 1.0), aD = clamp((wD - 1.0) / (2.0 * sp), 0.0, 1.0);
  vec4 acc = vec4(0.0); float sumE = 0.0, sumD = 0.0;
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
    vec4 k = texture2D(tInk, vUv + vec2(float(i), float(j)) * sp * uGTexel);
    float wEi = (i == 0 ? 1.0 : aE) * (j == 0 ? 1.0 : aE), wDi = (i == 0 ? 1.0 : aD) * (j == 0 ? 1.0 : aD);
    acc += vec4(k.r, k.g * wEi, k.b * wDi, k.a * wDi); sumE += wEi; sumD += wDi;
  }
  float press = 0.90 + 0.10 * vnoise(pp * 0.16);                  // the pen bears down a little more here and there
  float lineP = clamp(acc.r / 9.0 * wP, 0.0, 1.0);
  float lineE = clamp(acc.g / sumE * wE, 0.0, 1.0) * 0.86 * press;
  float lineD = clamp(acc.b / sumD * wD, 0.0, 1.0) * 0.46 * press;
  float cutFace = acc.a / sumD;
  float ink = 1.0 - (1.0 - lineP) * (1.0 - lineE) * (1.0 - lineD);

  // tone is ruled in, never smudged: one set of strokes for shade, a second across it for the deepest shade
  vec3 lit = neutral(texture2D(tColor, vUv).rgb * mix(1.0, texture2D(tAO, vUv).r, 0.3 * uAO));
  float tone = min(sqrt(clamp(lum(lit), 0.0, 1.0)) / 0.79, 1.0);  // how light the surface reads; a sunlit floor is 1
  tone = mix(tone, 1.0, step(62.5, mod(gid, 64.0)));              // the ground outside is left as bare paper
  vec3 nw = uViewToWorld * n0;
  float dir = abs(nw.y) > 0.6 ? -0.785 : (abs(nw.x) > abs(nw.z) ? 0.14 : -0.14);     // floors at 45 degrees, walls close to upright
  float c1 = pp.x * cos(dir) + pp.y * sin(dir);
  float c2 = pp.x * cos(dir + 1.05) + pp.y * sin(dir + 1.05);
  // every stroke is the same width; shade only changes how hard the pen is pressed
  float h1 = strokes(c1, 3.6, 0.23) * smoothstep(0.80, 0.58, tone);
  float h2 = strokes(c2, 4.2, 0.23) * smoothstep(0.44, 0.28, tone);
  // The figures keep the colour of their coats in the drawing, as a light wash inside the pen line, so who is who
  // still reads (heads and hair go in under another id and stay paper).
  // (The colour is taken from the lit picture, which is drawn either way.)
  float fig = 1.0 - step(0.5, abs(mod(gid, 64.0) - uFigure));
  vec3 hue = texture2D(tColor, vUv).rgb; hue /= max(max(hue.r, max(hue.g, hue.b)), 1e-4);
  float hatching = max(h1, h2) * (1.0 - cutFace) * (1.0 - 0.72 * fig);
  float grain = vnoise(frag / uDpr * 0.9) * 0.6 + vnoise(frag / uDpr * 0.17) * 0.4;
  float leafy = step(63.5, mod(floor(g0.a * 255.0 + 0.5), 128.0));

  vec3 day = uPaper * (1.0 - 0.045 * grain);
  day = mix(day, uWash, max(smoothstep(0.74, 0.30, tone) * 0.22, leafy * mix(0.38, 0.92, smoothstep(0.74, 0.26, tone))));
  day *= mix(vec3(1.0), mix(vec3(1.0), hue, 0.72), fig);
  day = mix(day, uInk, hatching * 0.50);
  // the cut faces of the walls: a flat mid green inside the pen line. Solid ink here weighed the whole page down.
  day = mix(day, mix(uWash, uInk, 0.38), cutFace * 0.9);
  day = mix(day, uInk, clamp(ink, 0.0, 1.0) * 0.96);

  // after dark the page turns over: dark paper, pale line, and the lit rooms glow
  vec3 nite = uPaperN * (1.0 + 0.10 * grain);
  nite = mix(nite, uWashN, max(smoothstep(0.10, 0.62, tone) * 0.85, leafy * 0.35));
  nite = mix(nite, uInkN, strokes(c1, 3.6, 0.22) * smoothstep(0.40, 0.86, tone) * 0.26 * (1.0 - cutFace));
  nite = mix(nite, hue * 0.34 + uPaperN, fig * 0.8);
  nite = mix(nite, uWashN * 1.35, cutFace * 0.9);
  nite = mix(nite, uInkN, clamp(ink, 0.0, 1.0) * 0.86);

  sketch = mix(day, nite, uNight);
  }
  // the wet edge of the wash as it travels: pigment pools in a fine line at the front and thins out behind it
  float away = (s - front) / max(length(vec2(dFdx(s), dFdy(s))), 1e-6) / uDpr;      // css px ahead of the front (behind is negative)
  float live = step(0.004, uSketch) * step(uSketch, 0.996);
  float pool = (1.0 - smoothstep(0.7, 2.1, abs(away))) * 0.5;
  float bleed = smoothstep(-26.0, 0.0, away) * step(away, 0.0) * 0.13;
  vec3 outc = mix(model, sketch, sk);
  outc = mix(outc, mix(uInk, uInkN, uNight), (pool + bleed) * live);
  outc += (hash(frag + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(oetf(outc), 1.0);
}
`,Rf=`
precision highp float;
uniform sampler2D tNow; uniform sampler2D tHist; uniform sampler2D tDepth; uniform sampler2D tG;
uniform vec2 uTexel; uniform mat4 uBack; uniform float uFresh; uniform float uMoving; uniform float uMost; uniform vec2 uJit;
uniform float uFigure; uniform float uFigHead; uniform vec4 uWho[24]; uniform float uWhoN; uniform float uTall; uniform float uWide;
varying vec2 vUv;
vec3 ycc(vec3 c) { return vec3(dot(c, vec3(0.25, 0.5, 0.25)), dot(c, vec3(0.5, 0.0, -0.5)), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
float figureAt(vec2 uv) { float id = mod(floor(texture2D(tG, uv).a * 255.0 + 0.5), 64.0); return max(1.0 - step(0.5, abs(id - uFigure)), 1.0 - step(0.5, abs(id - uFigHead))); }
// the old picture read through a sharp (Catmull-Rom) window, in five taps, so that turning does not soften it
vec4 oldAt(vec2 uv) {
  vec2 p = uv / uTexel, c = floor(p - 0.5) + 0.5, f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2, t0 = (c - 1.0) * uTexel, t3 = (c + 2.0) * uTexel, t12 = (c + w2 / w12) * uTexel;
  vec4 a = texture2D(tHist, vec2(t12.x, t0.y)) * (w12.x * w0.y) + texture2D(tHist, vec2(t0.x, t12.y)) * (w0.x * w12.y) + texture2D(tHist, t12) * (w12.x * w12.y)
         + texture2D(tHist, vec2(t3.x, t12.y)) * (w3.x * w12.y) + texture2D(tHist, vec2(t12.x, t3.y)) * (w12.x * w3.y);
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return max(a / w, 0.0);
}
void main() {
  vec3 now = texture2D(tNow, vUv).rgb;
  if (uFresh > 0.5) { gl_FragColor = vec4(now, 1.0 / 64.0); return; }
  // what stands round this pixel in the new frame: the middle of it and how far it spreads
  vec3 c0 = ycc(now), m1 = c0, m2 = c0 * c0, lo = c0, hi = c0;
  // each neighbour's point lies a little off its own middle, by this frame's jitter: weighed by how near it falls to the
  // middle of this pixel, the nine of them make one frame smooth by itself, for wherever there is no older picture to lean on
  float sw = exp(-2.3 * dot(uJit, uJit)); vec3 soft = c0 * sw;
  float dNear = texture2D(tDepth, vUv).x, fig = figureAt(vUv); vec2 at = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    vec2 o = vec2(float(x), float(y));
    vec3 c = ycc(texture2D(tNow, vUv + o * uTexel).rgb);
    m1 += c; m2 += c * c; lo = min(lo, c); hi = max(hi, c);
    float w = exp(-2.3 * dot(o - uJit, o - uJit)); soft += c * w; sw += w;
    float d = texture2D(tDepth, vUv + o * uTexel).x;
    if (d < dNear) { dNear = d; at = o; }                     // an edge moves with the nearer of the two things it parts
    if (x == 0 || y == 0) fig = max(fig, figureAt(vUv + o * uTexel));
  }
  m1 /= 9.0; m2 = sqrt(max(m2 / 9.0 - m1 * m1, 0.0)); soft /= sw;
  vec2 was = vUv;
  if (uMoving > 0.5) {
    vec4 q = uBack * vec4((vUv + at * uTexel) * 2.0 - 1.0, dNear * 2.0 - 1.0, 1.0);
    was = q.xy / q.w * 0.5 + 0.5 - at * uTexel;
  }
  float walked = 0.0;
  if (fig > 0.5 && uWhoN > 0.5) {
    float best = 1e3; vec2 by = vec2(0.0);
    for (int i = 0; i < 24; i++) {
      if (float(i) >= uWhoN) break;
      vec2 d = vUv - uWho[i].xy;
      float far = length(vec2(d.x * uWide, max(max(-d.y, d.y - uTall), 0.0)));
      if (far < best) { best = far; by = uWho[i].zw; }
    }
    was += by; walked = step(0.05, length(by / uTexel));
  }
  if (was != clamp(was, 0.0, 1.0)) { gl_FragColor = vec4(now, 1.0 / 64.0); return; }
  vec4 h = max(uMoving, walked) > 0.5 ? oldAt(was) : texture2D(tHist, vUv);
  float left = step(h.a, 0.0) * (1.0 - fig);                    // a figure stood here and has gone
  if (uMoving < 0.5 && walked < 0.5) h.a = abs(h.a); else h.a = abs(texture2D(tHist, was).a);
  vec3 old = ycc(h.rgb);
  // held to the spread of the new frame round here. Standing still that spread is given more room, since a joint or a
  // leaf finer than a pixel is in some frames and not in others
  float room = mix(mix(2.6, 1.35, uMoving), 1.2, max(fig, left));
  vec3 e = m2 * room + mix(0.012, 0.004, max(uMoving, max(fig, left)));
  vec3 a = max(m1 - e, min(lo, m1) - e * 0.25), b = min(m1 + e, max(hi, m1) + e * 0.25);
  vec3 kept = clamp(old, a, b);
  float off = length((old - kept) / (e + 0.02));
  // With the view at rest, a line this frame happened to miss looks just like a line that has gone. So only a change too
  // great to be that is taken at once; a smaller one is let in over the next dozen frames (a line comes back before then).
  float pull = max(max(uMoving, left), max(fig, smoothstep(0.30, 0.62, length(old - kept) / (max(old.x, kept.x) + 0.05))));
  kept = mix(old, kept, mix(0.10, 1.0, pull));
  float n = h.a * 64.0;
  n = mix(n, min(n, 3.0), clamp(off * 0.8, 0.0, 1.0) * mix(0.12, mix(1.0, 0.45, fig), pull));          // it had to be pulled in: something changed here, so start counting again
  n = min(n + 1.0, mix(uMost, mix(24.0, 9.0, max(walked, uMoving)), fig));
  float k = 1.0 / n;
  vec3 fresh = mix(c0, soft, max(fig, 1.0 - smoothstep(2.0, 5.0, n)));
  gl_FragColor = vec4(rgb(mix(kept, fresh, k)), n / 64.0 * (fig > 0.5 ? -1.0 : 1.0));
}
`,zf=`
precision highp float;
uniform sampler2D tPic; uniform vec2 uTexel; uniform float uSharpen; uniform float uTime;
varying vec2 vUv;
float hash(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
void main() {
  vec3 c = texture2D(tPic, vUv).rgb;
  vec3 n = texture2D(tPic, vUv + vec2(0.0, uTexel.y)).rgb, s = texture2D(tPic, vUv - vec2(0.0, uTexel.y)).rgb;
  vec3 e = texture2D(tPic, vUv + vec2(uTexel.x, 0.0)).rgb, w = texture2D(tPic, vUv - vec2(uTexel.x, 0.0)).rgb;
  vec3 lo = min(c, min(min(n, s), min(e, w))), hi = max(c, max(max(n, s), max(e, w)));
  // never past the darkest or the lightest of its neighbours, so an edge does not ring
  vec3 v = clamp(c + (c * 4.0 - n - s - e - w) * 0.25 * uSharpen, lo, hi);
  gl_FragColor = vec4(v + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 1.0);
}
`,Bf=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},Vf=Array.from({length:32},(e,t)=>[Bf(t+1,2)-.5,Bf(t+1,3)-.5]),Hf=e=>Math.min(1,Math.max(0,e)),Uf=e=>e.extensions.has(`EXT_color_buffer_float`);function Wf(e,t,n,{low:r=!1,packed:i=!1,aa:a=0,settling:o=!0}={}){let s=i?{type:ie,format:ae}:{type:L},c=new yi(new uo(2,2),null);c.frustumCulled=!1;let l=new Zn;l.add(c);let u=new Os(-1,1,1,-1,0,1),d=(t,n)=>{c.material=t,e.setRenderTarget(n),e.render(l,u)},f=new pn(4,4,{...s,samples:4}),p=new pn(4,4,{minFilter:T,magFilter:T,depthTexture:new xa(4,4)});p.depthTexture.minFilter=p.depthTexture.magFilter=T;let m=new pn(4,4,{depthBuffer:!1,format:le}),h=new pn(4,4,{depthBuffer:!1,format:le}),g=new pn(4,4,{depthBuffer:!1}),_=new pn(4,4,{depthBuffer:!1}),v=new pn(4,4,{depthBuffer:!1,type:L}),y=!r&&o,b=new pn(4,4,{depthBuffer:!1}),x=[0,1].map(()=>new pn(4,4,{depthBuffer:!1,type:L})),S={value:0},C={value:new dn(1,0,0,0)},w={value:Array(64).fill(0)},E=new So({vertexShader:kf,fragmentShader:Mf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tG:{value:p.texture},tDepth:{value:p.depthTexture},uView:{value:new q(1,1)},uLens:C,uRadius:{value:.3},uTurn:S}}),D=new So({vertexShader:kf,fragmentShader:Nf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tAO:{value:m.texture},tDepth:{value:p.depthTexture},uTexel:{value:new q},uLens:C}}),O=new So({vertexShader:kf,fragmentShader:Pf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tG:{value:p.texture},tDepth:{value:p.depthTexture},uTexel:{value:new q},uView:{value:new q(1,1)},uLens:C,uPixel1:{value:.02},uReach:{value:1},uFigure:{value:-1},uFigHead:{value:-1},uTurn:S}}),k=new So({vertexShader:kf,fragmentShader:Ff,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:f.texture},tG:{value:p.texture},tDepth:{value:p.depthTexture},uView:{value:new q(1,1)},uLens:C,uHigh:{value:1.2},uViewToWorld:{value:new Yt},uRefl:w,uTurn:S}}),A=new So({vertexShader:kf,fragmentShader:If,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tG:{value:p.texture},tDepth:{value:p.depthTexture},uGTexel:{value:new q},uLens:C,uPixelG:{value:.01}}}),j=e=>new Z(e),M=new So({vertexShader:kf,fragmentShader:Lf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:f.texture},tG:{value:p.texture},tDepth:{value:p.depthTexture},tAO:{value:h.texture},tEdge:{value:g.texture},tInk:{value:_.texture},tRefl:{value:v.texture},uRefl:w,uReflOn:{value:0},uReflTexel:{value:new q},uFigure:{value:-1},uSharp:{value:0},tBloom:{value:null},uBloom:{value:0},uExposure:{value:1},uTexel:{value:new q},uOrigin:{value:new q},uGTexel:{value:new q},uSS:{value:1},uTune:{value:new dn(.18,.35,.55,.55)},uTone:{value:new dn(1.04,.12,0,0)},uSketch:{value:0},uNight:{value:0},uDpr:{value:1},uLens:C,uAO:{value:+!r},uEdge:{value:1},uTime:{value:0},uViewToWorld:{value:new Yt},uPaper:{value:j(`#F3ECDF`)},uInk:{value:j(`#1C3B23`)},uWash:{value:j(`#A8C29B`)},uPaperN:{value:j(`#14201A`)},uInkN:{value:j(`#C3D8B8`)},uWashN:{value:j(`#3E6247`)}}}),N=new So({vertexShader:kf,fragmentShader:Rf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tNow:{value:b.texture},tHist:{value:null},tDepth:{value:p.depthTexture},tG:{value:p.texture},uTexel:{value:new q},uBack:{value:new X},uFresh:{value:1},uMoving:{value:0},uMost:{value:32},uJit:{value:new q},uFigure:{value:-1},uFigHead:{value:-1},uWho:{value:Array.from({length:24},()=>new dn)},uWhoN:{value:0},uTall:{value:.1},uWide:{value:1.6}}}),P=new Map,F=0,ee=new So({vertexShader:kf,fragmentShader:zf,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tPic:{value:null},uTexel:{value:new q},uSharpen:{value:.3},uTime:{value:0}}}),I=r?null:new Of(new q(256,256),0,.7,.92);if(I)for(let e of[I.renderTargetBright,...I.renderTargetsHorizontal,...I.renderTargetsVertical])e.depthBuffer=!1,i&&(e.texture.type=s.type,e.texture.format=s.format);let te=(e,t)=>{let n=I;n.highPassUniforms.tDiffuse.value=f.texture,n.highPassUniforms.luminosityThreshold.value=t,d(n.materialHighPassFilter,n.renderTargetBright);let r=n.renderTargetBright;for(let e=0;e<n.nMips;e++){let t=n.separableBlurMaterials[e];t.uniforms.colorTexture.value=r.texture,t.uniforms.direction.value=Of.BlurDirectionX,d(t,n.renderTargetsHorizontal[e]),t.uniforms.colorTexture.value=n.renderTargetsHorizontal[e].texture,t.uniforms.direction.value=Of.BlurDirectionY,d(t,n.renderTargetsVertical[e]),r=n.renderTargetsVertical[e]}return n.compositeMaterial.uniforms.bloomStrength.value=e,n.compositeMaterial.uniforms.bloomRadius.value=n.radius,n.compositeMaterial.uniforms.bloomTintColors.value=n.bloomTintColors,d(n.compositeMaterial,n.renderTargetsHorizontal[0]),n.renderTargetsHorizontal[0].texture},R=new X,ne=new J,re=4,z=4,oe=1,se=0,ce=1,ue=0,de=0,fe=!0,pe=0,me=new X,he=new X,ge=new X,_e=e=>{let t=e&&!r?Math.min(2,Math.max(1,3/oe)):1;ce=Math.max(1,Math.min(t,Math.sqrt(12e6/(re*z))));let n=Math.round(re*ce),i=Math.round(z*ce);e?(_.width!==n||_.height!==i)&&_.setSize(n,i):_.width!==2&&_.setSize(2,2),(p.width!==n||p.height!==i)&&(p.setSize(n,i),A.uniforms.uGTexel.value.set(1/n,1/i),M.uniforms.uGTexel.value.set(1/n,1/i))},ve=!1,ye=[S];return{bloom:I,noisy:ye,tune:M.uniforms.uTune.value,tone:M.uniforms.uTone.value,sharp:M.uniforms.uSharp,show:ee.uniforms.uSharpen,gList:[],hidden:[],lines:null,view:{w:1,h:1,dist:90,near:1,far:300,flat:!0},high:0,targets(){return{rtNow:b,rtPast:x,rtColor:f,rtG:p,rtEdge:g,rtInk:_,rtAO0:m,rtAO:h,rtRefl:v,bloom:I?[I.renderTargetBright,...I.renderTargetsHorizontal,...I.renderTargetsVertical]:[]}},setReflect(e){for(let t=0;t<64;t++)w.value[t]=e[t]||0},setFigure(e,t=-1){N.uniforms.uFigure.value=e,N.uniforms.uFigHead.value=t,M.uniforms.uFigure.value=O.uniforms.uFigure.value=e,O.uniforms.uFigHead.value=t},setSize(e,t,n){oe=n,re=Math.max(2,Math.round(e*oe)),z=Math.max(2,Math.round(t*oe));let i=a||(r?2:y?0:4);f.samples!==i&&(f.samples=i,f.dispose()),f.setSize(re,z),_e(ve);let o=Math.max(2,re>>1),s=Math.max(2,z>>1);if(m.setSize(o,s),h.setSize(o,s),v.setSize(o,s),D.uniforms.uTexel.value.set(1/o,1/s),I&&I.setSize(re,z),r?g.setSize(2,2):g.setSize(re,z),y){b.setSize(re,z);for(let e of x)e.setSize(re,z);fe=!0}N.uniforms.uTexel.value.set(1/re,1/z),ee.uniforms.uTexel.value.set(1/re,1/z),O.uniforms.uTexel.value.set(1/re,1/z),O.uniforms.uReach.value=oe<2.5?1:2;let c=M.uniforms;c.uTexel.value.set(1/re,1/z),c.uReflTexel.value.set(1/o,1/s),c.uDpr.value=oe},render(i,{sketch:a=0,night:o=0,bloomStrength:s=0,bloomThreshold:c=.92,exposure:l=1}={}){se+=i;let u=M.uniforms,S=!r||a>.001;if(y){ge.copy(n.projectionMatrix),me.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let e=Vf[ue=(ue+1)%Vf.length],t=n.projectionMatrix.elements;this.view.flat?(t[12]+=2*e[0]/re,t[13]+=2*e[1]/z):(t[8]-=2*e[0]/re,t[9]-=2*e[1]/z);for(let e of ye)e.value=ue}e.setRenderTarget(f),e.render(t,n);let w=I&&s>.01&&a<.999;w&&(u.tBloom.value=te(s*(1-a),c)),u.uBloom.value=+!!w;let T=this.view,j=T.w,L=T.h,ie=T.far-T.near;T.flat?C.value.set(ie,T.near,0,0):C.value.set(T.near*T.far/ie,T.far/ie,0,1/T.dist);let ae=a>.001;if(ae!==ve&&(ve=ae,_e(ve)),S){for(let e of this.hidden)e._was=e.visible,e.visible=!1;for(let e of this.gList)e.mesh.material=e.g;this.lines&&(this.lines.visible=ae,this.lines.material.uniforms.uBias.value=.07/ie),e.setRenderTarget(p),e.render(t,n),this.lines&&(this.lines.visible=!1);for(let e of this.gList)e.mesh.material=e.lit;for(let e of this.hidden)e.visible=e._was}if(y&&n.projectionMatrix.copy(ge),ae&&(A.uniforms.uPixelG.value=j/p.width,d(A,_)),R.copy(n.matrixWorld),!r&&(E.uniforms.uView.value.set(j,L),d(E,m),d(D,h),a<.999)){let e=O.uniforms;e.uView.value.set(j,L),e.uPixel1.value=j/re,d(O,g)}let oe=Hf(R.elements[9]),le=Math.sqrt(1-oe*oe),be=2*oe*le,xe=r||a>.999?0:Hf((be-.2)/.25);if(xe>0){let e=k.uniforms;e.uView.value.set(j,L),e.uHigh.value=1.2+2*this.high,e.uViewToWorld.value.setFromMatrix4(R),d(k,v)}if(u.uReflOn.value=xe,ne.set(0,0,0).project(n),u.uOrigin.value.set((ne.x*.5+.5)*re,(ne.y*.5+.5)*z),u.uSketch.value=a,u.uNight.value=o,u.uExposure.value=l,u.uTime.value=se%97,u.uSS.value=ce,u.uEdge.value=+!r,u.uViewToWorld.value.setFromMatrix4(R),!y){d(M,null);return}d(M,b);let B=N.uniforms,Se=me.elements,Ce=he.elements,we=0;for(let e=0;e<16;e++)we=Math.max(we,Math.abs(Se[e]-Ce[e]));let Te=!fe&&we>1e-6;pe=Te?0:pe+1,Te&&B.uBack.value.copy(me).invert().premultiply(he);let Ee=0;if(F++,this.who)for(let e=0;e<this.who.n&&Ee<24;e++){let t=this.who.id[e],n=this.who.at[e*3],r=this.who.at[e*3+1],i=this.who.at[e*3+2],a=P.get(t);a||P.set(t,a=[n,r,i,-1]),ne.set(n,r,i).applyMatrix4(me);let o=ne.x*.5+.5,s=ne.y*.5+.5;a[3]!==F-1&&(a[0]=n,a[1]=r,a[2]=i),ne.set(n,r,i).applyMatrix4(he);let c=ne.x,l=ne.y;ne.set(a[0],a[1],a[2]).applyMatrix4(he),o>-.1&&o<1.1&&s>-.3&&s<1.1&&B.uWho.value[Ee++].set(o,s,(ne.x-c)*.5,(ne.y-l)*.5),a[0]=n,a[1]=r,a[2]=i,a[3]=F}B.uWhoN.value=Ee,B.uTall.value=(T.flat?1.15:1.5)*le/L,B.uWide.value=j/L,B.uJit.value.set(Vf[ue][0],Vf[ue][1]),ee.uniforms.uSharpen.value+=((Te?.62:.3)-ee.uniforms.uSharpen.value)*(Te?.22:.1),B.uMoving.value=+!!Te,B.uFresh.value=+!!fe,B.uMost.value=Te?10:48,B.tHist.value=x[de].texture,d(N,x[1-de]),de=1-de,fe=!1,he.copy(me),ee.uniforms.tPic.value=x[de].texture,d(ee,null)},get still(){return pe}}}var Gf=`
vec4 panels(float c) {
  const float P = 0.70, A = 0.42, w0 = 0.008;
  float w = max(w0, fwidth(c));
  float t = c / P, u = fract(t) * P;
  float wide = 1.0 - step(A, u);
  float s = u < A * 0.5 ? u : (u < (A + P) * 0.5 ? u - A : u - P);        // to the nearest joint, signed
  float f = fwidth(c) * 0.75, d = abs(s);
  float k = clamp(((P - A) / max(f, 1e-5) - 2.5) / 4.0, 0.0, 1.0);
  float line = 1.0 - smoothstep(w * 0.5 - f, w * 0.5 + f, d);
  float lean = clamp(s / (w * 0.5 + f), -1.0, 1.0) * (1.0 - smoothstep(w * 0.6, w * 1.7 + f, d));
  return vec4(mix(w0 / (P * 0.5), line, k), lean * k, floor(t) * 2.0 + 1.0 - wide, wide);
}
// where the panels start counting from on a wall that runs north-south (true) or east-west: a joint in the reception's corner
float panelRun(bool ns, float c) { return c - (ns ? 0.108 : 0.17); }
`,Kf=Gf+`
float jointInk; vec3 sTilt; float sGloss; float sSheen; float sGlaze;
uniform float uOriginal;                 // 1 for the look this viewer had before its rooms could be closed, which is kept
#ifdef SKIN
uniform sampler2D uSkin;                 // the finish as the photographs show it (tools/skins.py)
#endif
#ifdef SKIN2
uniform sampler2D uSkin2;                // and how it leans, where it is not flat
#endif
#ifdef LEAVES
varying vec4 vLit; varying vec2 vLeaf;   // a leaf's own light (sky, lamps, bounce) and number; across it, and from stalk to tip
#endif
float hash21(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
vec2 hash22(vec2 p) { float n = hash21(p); return vec2(n, hash21(p + n * 61.7 + 17.31)); }
float cloud2(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { return 0.5 * cloud2(p) + 0.3 * cloud2(p * 2.03 + 11.7) + 0.2 * cloud2(p * 4.01 + 3.1); }
// How well a feature 'size' wide (in the units of c) resolves on screen: 0 when it has gone sub-pixel, 1 when it is clear.
float cellFade(float size, float c) { return clamp((size / max(fwidth(c), 1e-5) - 1.3) / 1.9, 0.0, 1.0); }
float cellFade2(float size, vec2 c) { return clamp((size / max(max(fwidth(c.x), fwidth(c.y)), 1e-5) - 1.3) / 1.9, 0.0, 1.0); }
// A joint finer than the screen can show is drawn a pixel wide and a little fainter, as a draughtsman would draw it,
// instead of being averaged away. (Most joints in the building are 4 to 10 mm, and with the whole of it in view a pixel
// is 13 mm: every tile, panel and board used to melt into one flat tone.) Returns the width to draw, and how strongly.
vec2 seen(float c, float w) { float p = fwidth(c) * 0.95, v = max(w, p); return vec2(v, 0.45 + 0.55 * sqrt(w / v)); }
// Joint lines at every multiple of 'period': antialiased, and faded to their average once they go sub-pixel.
float joints(float c, float period, float w0) {
  vec2 sw = seen(c, w0); float w = sw.x;
  float f = fwidth(c) * 0.75;
  float d = abs(fract(c / period + 0.5) - 0.5) * period;
  float line = 1.0 - smoothstep(w * 0.5 - f, w * 0.5 + f, d);
  return mix(w0 / period, line * sw.y, clamp((period / max(fwidth(c), 1e-5) - 2.6) / 2.4, 0.0, 1.0));
}
// The same joint as a groove: x is the line, y the lean of its two eased edges (-1 on one side, +1 on the other).
vec2 groove(float c, float period, float w0) {
  vec2 sw = seen(c, w0); float w = sw.x;
  float f = fwidth(c) * 0.75;
  float s = (fract(c / period + 0.5) - 0.5) * period;
  float d = abs(s);
  float k = clamp((period / max(fwidth(c), 1e-5) - 2.6) / 2.4, 0.0, 1.0);
  float line = 1.0 - smoothstep(w * 0.5 - f, w * 0.5 + f, d);
  float lean = clamp(s / (w * 0.5 + f), -1.0, 1.0) * (1.0 - smoothstep(w * 0.6, w * 1.7 + f, d));
  return vec2(mix(w0 / period, line * sw.y, k), lean * k * sw.y);
}
// Scattered cells: x = distance to the nearest seed (in cells), y = a number that belongs to that cell, zw = the way to that seed.
vec4 voro(vec2 p) {
  vec2 i = floor(p), f = fract(p), to = vec2(0.0);
  float d1 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 v = g + hash22(i + g) - f;
    float d = dot(v, v);
    if (d < d1) { d1 = d; id = hash21(i + g + 3.7); to = v; }
  }
  return vec4(sqrt(d1), id, to);
}
// The seams between scattered cells, which is how a slab cracks: x = how far from the nearest seam (0 on it, in cells),
// y = a number that belongs to that one seam, so some can be left whole.
vec2 seams(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id1 = 0.0, id2 = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 v = g + hash22(i + g) - f;
    float d = dot(v, v), id = hash21(i + g + 3.7);
    if (d < d1) { d2 = d1; id2 = id1; d1 = d; id1 = id; } else if (d < d2) { d2 = d; id2 = id; }
  }
  return vec2(sqrt(d2) - sqrt(d1), fract((id1 + id2) * 7.31));
}
// A hairline crack 'w' metres wide along some of the seams of cells 'cell' metres across; it wanders a little as it goes.
float cracks(vec2 c, float cell, float w, float share) {
  vec2 q = c / cell + (vec2(cloud2(c * 1.9 + 3.0), cloud2(c * 1.9 + 41.0)) - 0.5) * 0.22;
  vec2 sm = seams(q);
  float px = max(fwidth(c.x), fwidth(c.y)) / cell;
  float line = 1.0 - smoothstep(w / cell, w / cell + px * 1.5, sm.x);
  // a crack too fine for the screen thins out instead of flickering
  return line * step(1.0 - share, sm.y) * clamp(w / cell / max(px, 1e-5) * 1.6, 0.25, 1.0) * (0.6 + 0.4 * cloud2(c * 6.0));
}
// A stone chip: a five- or six-sided piece, no two the same shape. Returns how far 'v' is from its middle, 1 at the edge.
float chipEdge(vec2 v, float id, float size) {
  float a = id * 39.3, c = cos(a), s = sin(a);
  v = vec2(c * v.x - s * v.y, s * v.x + c * v.y) / size;
  v.x *= 0.72 + 0.56 * fract(id * 17.1);
  return max(max(abs(v.x), abs(v.y) * (0.8 + 0.5 * fract(id * 5.9))), max(abs(v.x + v.y), abs(v.x - v.y * 0.6)) * 0.78);
}
// Oak veneer. 'across' runs over the grain, 'along' with it; 'board' tells one leaf of veneer from the next.
// Returns the tone of the wood in x and how open the grain is in y.
#ifdef SKIN
vec2 oakGrain(float across, float along, float board) {
  // a leaf of the real veneer, off the clinic's doors: each board is cut from another part of it, and some turned over
  vec2 o = hash22(vec2(board, 5.0)); float turn = hash21(vec2(board, 8.0)) < 0.5 ? -1.0 : 1.0;
  vec2 uv = vec2(turn * across / 0.80 + o.x * 7.0, along / 1.75 + o.y * 3.0);
  float g = dot(texture2D(uSkin, uv).rgb, vec3(0.30, 0.45, 0.25)) * 2.0 - 1.0;
  // its broad figure is there from across the room; its lines come up as they grow wide enough to see
  float line = clamp(-g * 2.2 - 0.12, 0.0, 1.0);
  return vec2((hash21(vec2(board, 9.0)) - 0.5) * 0.11 + g * 0.80, line * 0.7);
}
#else
vec2 oakGrain(float across, float along, float board) {
  float warp = cloud2(vec2(across * 2.3 + board * 7.0, along * 0.55));
  // figure: streaks a few fingers wide that wander as they climb
  float fig = fbm(vec2((across + warp * 0.05) * 15.0 + board * 13.0, along * 0.85)) - 0.5;
  // the growth lines themselves, a little under a centimetre apart and closer where the figure tightens
  float gc = (across + warp * 0.03) * 135.0 + fig * 2.4 + board * 31.0;
  float ring = smoothstep(0.50, 1.0, abs(fract(gc) - 0.5) * 2.0) * cellFade(1.0, gc);
  // bands of darker, closer grain two or three fingers wide: what you see of the figure from across a room
  float bc = (across + warp * 0.10) * 27.0 + board * 17.0;
  float band = (cloud2(vec2(bc, along * 0.7 + board)) - 0.5) * cellFade(1.0, bc);
  float tone = (hash21(vec2(board, 9.0)) - 0.5) * 0.17 + fig * 0.16 + band * 0.20 - ring * 0.18;      // rift-cut: the straight lines lead, the figure only wanders under them
#ifdef FINE
  tone += (hash21(vec2(floor(across * 900.0), floor(along * 14.0))) - 0.5) * 0.06 * cellFade(1.0 / 900.0, across);     // pores
#endif
  return vec2(tone, ring);
}
#endif
`,qf=`
  jointInk = 0.0; sTilt = vec3(0.0); sGloss = 1.0; sSheen = 0.0; sGlaze = 0.0;
  bool sFlat = abs(vWn.y) > 0.5;
  bool sX = abs(vWn.x) > abs(vWn.z);
  float sH = sX ? vWp.z : vWp.x;
  vec3 sHax = sX ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
`,Jf=`
    {
      vec2 tc = (sFlat ? vWp.xz : (sX ? vWp.zy : vWp.xy)) * 42.0;
      vec2 ic = floor(tc);
      vec2 o = fract(tc) - 0.5 - (vec2(hash21(ic + 1.3), hash21(ic + 4.1)) - 0.5) * 0.5;
      jointInk = step(0.86, hash21(ic)) * (1.0 - smoothstep(0.10, 0.22, length(o))) * 0.8 * clamp((1.0 / max(fwidth(tc.x), 1e-5) - 3.0) / 3.0, 0.0, 1.0);
    }`,Yf={FLOOR:`
    if (vWn.y > 0.5) {
      vec2 p = vWp.xz;
      float row = floor(p.y / 0.6);
      float sx = p.x + mod(row, 2.0) * 0.6;
      vec2 ga = groove(sx, 1.2, 0.004), gb = groove(p.y, 0.6, 0.004);
      float j = max(ga.x, gb.x); jointInk = j;
#ifdef LIT
      vec2 tid = vec2(floor(sx / 1.2), row);
      vec2 tp = p + hash22(tid) * 9.0;
      float tone = (hash21(tid) - 0.5) * 0.045 * cellFade(0.6, p.x);
      // the photographs show it plain: a pale stone with soft clouds in it, a faint drag along the length of each tile,
      // and a grout so near its own colour that it is only seen where the light rakes it
      float clouding = (fbm(tp * 1.7) - 0.5) * 0.10 + (fbm(tp * vec2(5.0, 9.0) + 4.0) - 0.5) * 0.055 + (cloud2(tp * 60.0) - 0.5) * 0.030 * cellFade(0.0167, p.x);
      float drag = (fbm(vec2(tp.x * 1.3, tp.y * 16.0)) - 0.5) * 0.045;
      diffuseColor.rgb *= (1.0 + tone + clouding + drag) * (1.0 - 0.17 * j);
      sTilt -= (vec3(1.0, 0.0, 0.0) * ga.y + vec3(0.0, 0.0, 1.0) * gb.y) * 0.16;
      // no two tiles lie quite level, which a low sun and a reflection both find
      sTilt += vec3(hash21(tid + 2.0) - 0.5, 0.0, hash21(tid + 6.0) - 0.5) * 0.012;
      sGloss = 1.0 - j;
#endif
    }`,TILE_FLOOR:`
    if (vWn.y > 0.5) {
      vec2 p = vWp.xz;
      vec2 ga = groove(p.x, 0.6, 0.004), gb = groove(p.y, 0.6, 0.004);
      float j = max(ga.x, gb.x); jointInk = j;
#ifdef LIT
      vec2 tid = floor(p / 0.6);
      vec2 tp = p + hash22(tid) * 7.0;
      float tone = (hash21(tid) - 0.5) * 0.06 * cellFade(0.6, p.x);
      float clouding = (fbm(tp * 2.1) - 0.5) * 0.13 + (fbm(tp * vec2(6.0, 11.0) + 4.0) - 0.5) * 0.07 + (cloud2(tp * 64.0) - 0.5) * 0.045 * cellFade(0.0156, p.x);
      // a faint drag along each tile, as the photographs show it, and no veins
      float streak = (fbm(vec2(tp.x * 1.4, tp.y * 17.0)) - 0.5) * 0.06;
      // the photographs show it laid with a pale grout, a hair wide and lighter than the tile
      diffuseColor.rgb *= 1.0 + tone + clouding + streak;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.58, 0.53), 0.40 * j);
      sTilt -= (vec3(1.0, 0.0, 0.0) * ga.y + vec3(0.0, 0.0, 1.0) * gb.y) * 0.16;
      sTilt += vec3(hash21(tid + 2.0) - 0.5, 0.0, hash21(tid + 6.0) - 0.5) * 0.012;
      sGloss = 1.0 - j;
#endif
    }`,PLANK:`
    if (vWn.y > 0.5) {
      vec2 p = vWp.xz;
      float r = floor(p.y / 0.14);
      float sx = p.x + hash21(vec2(r, 3.0)) * 1.6;
      vec2 ga = groove(p.y, 0.14, 0.004), gb = groove(sx, 1.6, 0.004);
      float j = max(ga.x, gb.x); jointInk = j;
#ifdef LIT
      float bid = r * 3.0 + floor(sx / 1.6);
      vec2 og = oakGrain(p.y, p.x, bid);
      // a knot or two in most boards, with the grain closing round it
      vec2 kp = vec2((fract(sx / 1.6) - 0.15 - 0.7 * hash21(vec2(bid, 21.0))) * 1.6, (fract(p.y / 0.14) - 0.3 - 0.4 * hash21(vec2(bid, 23.0))) * 0.14);
      float kd = length(kp * vec2(0.55, 1.0));
      float knot = smoothstep(0.016, 0.007, kd) * 0.5 + smoothstep(0.045, 0.012, kd) * 0.16;
      diffuseColor.rgb *= (1.0 + og.x * 1.35 + (hash21(vec2(bid, 31.0)) - 0.5) * 0.12) * (1.0 - 0.42 * j) * (1.0 - knot * step(0.35, hash21(vec2(bid, 27.0))));
      sTilt -= (vec3(0.0, 0.0, 1.0) * ga.y + vec3(1.0, 0.0, 0.0) * gb.y) * 0.5;
      sGloss = (1.0 - j) * (1.0 - 0.5 * og.y);
#endif
    } else {
#ifdef LIT
      diffuseColor.rgb *= 1.0 + oakGrain(sH, vWp.y * 0.2, 2.0).x;
#endif
    }`,KITKAT:`
    if (!sFlat && uOriginal > 0.5) {
      float tw = 0.0235, th = 0.146;
      // at uneven intervals one plain strip of deep green runs from floor to ceiling, a little wider than a stick
      float sc = floor(sH / 0.62), so = (fract(sH / 0.62) - 0.5) * 0.62 - (hash21(vec2(sc, 3.0)) - 0.5) * 0.34;
      float fs = fwidth(sH), half_ = max(0.019, fs * 0.7);
      float stripe = 1.0 - smoothstep(half_ - fs * 0.6, half_ + fs * 0.6, abs(so));
      vec2 ga = groove(sH, tw, 0.0026) * (1.0 - stripe), gb = groove(vWp.y, th, 0.0030);
      float j = max(ga.x, gb.x); jointInk = max(j, stripe * 0.35);
#ifdef LIT
      vec2 tid = vec2(floor(sH / tw), floor(vWp.y / th));
      float r = hash21(tid), r2 = hash21(tid + 11.3);
      float k = smoothstep(1.2, 2.4, tw / max(fs, 1e-5));
      // the glaze as the photographs show it: sage, olive and a blue-green, pooled darker and thinner from stick to stick
      vec3 sage = vec3(0.245, 0.290, 0.205), olive = vec3(0.215, 0.215, 0.098), teal = vec3(0.112, 0.178, 0.112), pale = vec3(0.400, 0.430, 0.330);
      float w1 = fbm(vec2(sH * 3.1, vWp.y * 1.6) + 7.0), w2 = fbm(vec2(sH * 2.3 + 20.0, vWp.y * 2.4));
      float a = clamp(w1 * 0.9 + (r - 0.5) * 0.95 * mix(0.30, 1.0, k), 0.0, 1.0), b = clamp(w2 * 0.8 + (r2 - 0.5) * 0.95 * mix(0.30, 1.0, k), 0.0, 1.0);
      vec3 glaze = mix(mix(sage, olive, smoothstep(0.38, 0.72, a)), teal, smoothstep(0.52, 0.86, b));
      glaze = mix(glaze, pale, smoothstep(0.80, 0.97, r * 0.7 + r2 * 0.3) * k * 0.8);
      float fx = (fract(sH / tw) - 0.5) * 2.0, fy = (fract(vWp.y / th) - 0.5) * 2.0;
      // it runs down as it is fired: thin and pale at the top edge and along the arrises, pooled towards the foot
      float pool = fbm(vec2(sH * 90.0, vWp.y * 14.0 + r * 9.0)) - 0.5;
      glaze *= 1.0 + (pool * 0.55 + fy * 0.10) * k;
      glaze = mix(glaze, pale * 1.05, (smoothstep(0.62, 0.98, abs(fx)) * 0.38 + smoothstep(0.86, 1.0, fy) * 0.35) * k);
      vec3 tile = mix(glaze, vec3(0.030, 0.066, 0.047) * (1.0 + (r2 - 0.5) * 0.3), stripe * 0.94);
      // what the glaze throws back: a bright line down the shoulder of a stick, gathered where the wall faces a light
      float lamp_ = smoothstep(0.40, 0.74, fbm(vec2(sH * 1.5 + 3.0, vWp.y * 0.9)));
      float shine = smoothstep(0.30, 0.02, abs(fx + 0.34 + (r2 - 0.5) * 0.5)) * smoothstep(1.0, 0.80, abs(fy)) * step(0.22, r) * (0.25 + 0.75 * lamp_) * (0.35 + 0.65 * cloud2(vec2(sH * 50.0, vWp.y * 12.0)));
      tile += vec3(0.34, 0.335, 0.27) * shine * k;
      tile *= 1.0 + 0.10 * lamp_ * (1.0 - k);
      diffuseColor.rgb = mix(tile, vec3(0.47, 0.48, 0.40), ga.x * 0.34 + gb.x * 0.42);                  // a pale grout, which shows most in the level joints
      sTilt += (sHax * (fx * abs(fx) * 0.42 + (r - 0.5) * 0.22) * (1.0 - stripe) + vec3(0.0, 1.0, 0.0) * (fy * fy * fy * 0.12 + (r2 - 0.5) * 0.14)) * k;
      sGloss = (1.0 - j) * (0.55 + 0.45 * k);
#endif
    } else if (!sFlat) {
      // As it is laid (sheet A2.11, and the photographs): ribs 17 mm wide in courses a foot high, broken from floor to
      // ceiling by strips of plain dark green, each strip two to four tiles across. Glazed, so what it mostly shows is the room.
      float rw = 0.0168, ch = 0.2975, at = sX ? -vWp.z : vWp.x + 0.9;
      float fs = fwidth(sH), fb = max(fs * 0.7, 0.0008);
      float lo = 0.0, band = 0.0, run = 0.0;
      #define STRIP(a, b) { float in_ = smoothstep(a - fb, a + fb, at) * (1.0 - smoothstep(b - fb, b + fb, at)); if (in_ > 0.0) lo = a; band = max(band, in_); run += step(b, at); }
      STRIP(0.35, 0.54) STRIP(1.14, 1.44) STRIP(1.98, 2.09) STRIP(2.81, 2.96) STRIP(3.41, 3.66) STRIP(4.26, 4.38)
      bool dark = band > 0.5;
      float tw = dark ? 0.0825 : rw, x = dark ? at - lo : at, y = vWp.y + hash21(vec2(run, dark ? 5.0 : 9.0)) * ch;
      vec2 ga = groove(x, tw, dark ? 0.0030 : 0.0016), gb = groove(y, ch, 0.0036);
      float edge = band * (1.0 - band) * 4.0;
      float j = max(max(ga.x * (dark ? 1.0 : 0.55), gb.x), edge * 0.8); jointInk = max(j, band * 0.35);
#ifdef LIT
      vec2 tid = vec2(floor(x / tw) + run * 57.0, floor(y / ch));
      float r = hash21(tid), r2 = hash21(tid + 11.3), r3 = hash21(tid + 23.9), k = smoothstep(1.4, 3.0, rw / max(fs, 1e-5));
      float fx = (fract(x / tw) - 0.5) * 2.0, fy = (fract(y / ch) - 0.5) * 2.0;
      // sage, straw and a pale celadon, drifting across the wall and jumping a little from rib to rib
      float drift = fbm(vec2(at * 1.1, y * 0.55) + 7.0), drift2 = fbm(vec2(at * 2.6 + 20.0, y * 1.3));
      float a = clamp((drift - 0.5) * 1.5 + 0.5 + (r - 0.5) * mix(0.28, 0.85, k), 0.0, 1.0);
      vec3 rib = mix(vec3(0.200, 0.268, 0.168), vec3(0.392, 0.342, 0.232), smoothstep(0.18, 0.86, a));
      rib = mix(rib, vec3(0.385, 0.425, 0.312), smoothstep(0.60, 0.95, drift2 * 0.55 + r2 * 0.45) * 0.55);
      // the glaze runs as it is fired: thin and pale over the crown of each rib and along its top, pooled deep in the valley and at the foot
      float flow = fbm(vec2(at * 70.0, y * 7.0 + r * 9.0)) - 0.5;
      rib *= 1.0 + (flow * 0.42 + (1.0 - fx * fx) * 0.22 - 0.16 + fy * 0.07) * k;
      rib = mix(rib, rib * vec3(0.30, 0.36, 0.27), smoothstep(0.58, 1.0, abs(fx)) * 0.85 * k);
      vec3 strip = mix(vec3(0.030, 0.092, 0.056), vec3(0.054, 0.146, 0.090), r) * (1.0 + (fbm(vec2(at * 20.0, y * 5.0)) - 0.5) * 0.5 + fy * 0.10);
      diffuseColor.rgb = mix(rib, strip, band);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.50, 0.41), max(gb.x * 0.62, max(dark ? ga.x * 0.5 : 0.0, edge * 0.5)));
      // each rib is domed and sits a hair out of true, which is what breaks a reflection up
      float wave = fbm(vec2(at * 9.0 + r * 5.0, y * 5.5)) - 0.5, wave2 = fbm(vec2(at * 13.0 + 31.0, y * 3.2 + r2 * 7.0)) - 0.5;
      vec3 lean = dark ? sHax * (fx * fx * fx * 0.10 + (r - 0.5) * 0.06 + wave * 0.22) + vec3(0.0, 1.0, 0.0) * (fy * fy * fy * 0.05 + (r2 - 0.5) * 0.08 + wave2 * 0.26)
                       : sHax * (fx * 0.62 + (r - 0.5) * 0.10) + vec3(0.0, 1.0, 0.0) * (fy * fy * fy * 0.05 + (r2 - 0.5) * 0.09 + flow * 0.10);
      sTilt += lean * (dark ? 1.0 : k);
      sGloss = (1.0 - j) * 0.5;
      sGlaze = (1.0 - max(gb.x, edge)) * (dark ? 1.0 : 0.85);
#endif
    }`,BRICK:`
    {
      float bl = 0.225, bh = 0.075, jw = 0.011;
      float row = floor((sFlat ? 1.02 : vWp.y) / bh);
      float u = (sFlat ? vWp.z : sH) + mod(row, 2.0) * bl * 0.5;
      vec2 ga = groove(u, bl, jw), gb = sFlat ? vec2(0.0) : groove(vWp.y, bh, jw);
      float close_ = sFlat ? 1.0 : smoothstep(4.0, 11.0, bh / max(fwidth(vWp.y), 1e-5));      // from across the street the joints are a tone, not lines
      float j = max(ga.x * mix(0.50, 1.0, close_), gb.x);
      jointInk = max(ga.x, gb.x) * 0.55;
#ifdef LIT
      vec2 bid = vec2(floor(u / bl), row);
      float r = hash21(bid), r2 = hash21(bid + 5.7);
      float k = sFlat ? 1.0 : cellFade(bh, vWp.y);
      vec3 clay = vec3(1.0 + (r - 0.5) * 0.26);
      clay *= mix(vec3(1.0), r2 > 0.84 ? vec3(0.80, 0.78, 0.82) : (r2 < 0.14 ? vec3(1.14, 1.10, 1.02) : vec3(1.0)), mix(0.45, 1.0, close_));
      clay *= 1.0 + (fbm(vec2(u, vWp.y) * 46.0) - 0.5) * 0.22;
      vec3 brick = diffuseColor.rgb * mix(vec3(1.0), clay, k);
      brick = mix(vec3(dot(brick, vec3(0.2126, 0.7152, 0.0722))), brick, 0.70);         // a fired clay, not a painted orange
      if (sFlat) brick = mix(brick, vec3(0.74, 0.60, 0.51), 0.34);                        // a fresh cut: paler than the weathered face
      float sand = 0.86 + 0.28 * cloud2(vec2(u, vWp.y) * 90.0);
      vec3 mortar = sFlat ? vec3(0.66, 0.63, 0.58) : mix(vec3(0.56, 0.52, 0.46), vec3(0.375, 0.350, 0.312), close_) * sand;      // (far off a joint is all face and no shade)
      diffuseColor.rgb = mix(brick, mortar, mix(0.17, j * mix(0.96, 0.90, close_), k));
      if (!sFlat) diffuseColor.rgb *= 1.0 - 0.34 * k * close_ * smoothstep(0.1, 0.7, gb.y) * (1.0 - j * 0.3);            // the shade a course throws into the joint under it
      if (!sFlat) sTilt -= (sHax * ga.y + vec3(0.0, 1.0, 0.0) * gb.y) * 0.55 * k;
      if (!sFlat) sTilt += (sHax * (r - 0.5) + vec3(0.0, 1.0, 0.0) * (r2 - 0.5)) * 0.10 * k;
      sGloss = 0.0;
#endif
    }`,BLOCK:`
    if (!sFlat) {
      float row = floor(vWp.y / 0.2);
      float u = sH + mod(row, 2.0) * 0.2;
      vec2 ga = groove(u, 0.4, 0.009), gb = groove(vWp.y, 0.2, 0.009);
      float j = max(ga.x, gb.x);
      jointInk = j * 0.6;
#ifdef LIT
      vec2 bid = vec2(floor(u / 0.4), row), c = vec2(u, vWp.y);
      float tone = (hash21(bid) - 0.5) * 0.11 + (hash21(bid + 4.4) > 0.86 ? -0.07 : 0.0);
      float mottled = (fbm(c * 6.0 + hash22(bid) * 9.0) - 0.5) * 0.12 + (cloud2(c * 34.0) - 0.5) * 0.11 * cellFade2(1.0 / 34.0, c);
      // rain runs down from the top, and splashes up from the ground
      float run = smoothstep(0.55, 0.85, fbm(vec2(sH * 2.6, vWp.y * 0.35 + 7.0))) * 0.08;
      float splash = (1.0 - smoothstep(-0.07, 0.24 + 0.12 * cloud2(vec2(sH * 3.0, 2.0)), vWp.y)) * 0.15;
      diffuseColor.rgb *= (1.0 + tone * 1.05 + mottled * 0.9 - run * 0.7 - splash * 0.9) * (1.0 - 0.24 * j);
      sTilt -= (sHax * ga.y + vec3(0.0, 1.0, 0.0) * gb.y) * 0.17;
#endif
    }`,OAK:`
    {
      float board = 0.60;
      vec2 gj = sFlat ? vec2(0.0) : groove(sH, board, 0.0042);
      jointInk = gj.x;
#ifdef LIT
      float along = sFlat ? vWp.x : vWp.y;
      float across = sFlat ? vWp.z : sH;
      vec2 og = oakGrain(across, along, sFlat ? 0.0 : floor(sH / board));
      diffuseColor.rgb *= (1.0 + og.x) * (1.0 - 0.50 * gj.x);
      sTilt -= sHax * gj.y * 0.6;
      sGloss = (1.0 - gj.x) * (1.0 - 0.5 * og.y);
#endif
    }`,BATTEN:`
    {
      vec4 pn = sFlat ? vec4(0.0) : panels(panelRun(sX, sH));
      jointInk = pn.x;
#ifdef LIT
      float along = sFlat ? vWp.x : vWp.y;
      float across = sFlat ? vWp.z : sH;
      vec2 og = oakGrain(across, along, pn.z);
      float proud = sFlat ? 0.0 : (pn.w - 0.5) * 0.07 * cellFade(0.28, sH);
      diffuseColor.rgb *= (1.0 + og.x * 0.72 + proud) * (1.0 - 0.58 * pn.x) * vec3(1.05, 1.0, 0.92);
      sTilt -= sHax * pn.y * 0.8;
      sGloss = (1.0 - pn.x) * (1.0 - 0.5 * og.y);
#endif
    }`,OAK_MILL:`
    {
#ifdef LIT
      float along = sFlat ? vWp.x : vWp.y;
      float across = sFlat ? vWp.z : sH;
      // a new leaf of veneer every half metre, so a long run of doors does not repeat
      vec2 og = oakGrain(across, along, floor((sFlat ? vWp.z : sH) / 0.5) + (sFlat ? 40.0 : 0.0));
      diffuseColor.rgb *= 1.0 + og.x;
      sGloss = 1.0 - 0.5 * og.y;
#endif
    }`,DOOR:`
    {
#ifdef LIT
      vec2 og = oakGrain(vLp.x, vLp.y, vLp.w);
      diffuseColor.rgb *= 1.0 + og.x;
      sGloss = 1.0 - 0.5 * og.y;
#endif
    }`,SLAB:`
    if (!sFlat) {
      vec2 gj = groove(sH + 0.17, 0.9, 0.0045);
      float j = gj.x; jointInk = j;
#ifdef LIT
      float sid = floor((sH + 0.17) / 0.9);
      vec2 c = vec2(sH, vWp.y) + hash22(vec2(sid, 2.0)) * 5.0;
      float slab = (hash21(vec2(sid, 5.0)) - 0.5) * 0.09;
      float clouding = (fbm(c * 2.6) - 0.5) * 0.20 + (cloud2(c * 13.0 + 7.0) - 0.5) * 0.10;
      float vein = smoothstep(0.05, 0.0, abs(fbm(c * vec2(1.4, 2.6) + 3.0) - 0.5)) * 0.018 + smoothstep(0.03, 0.0, abs(fbm(c * vec2(3.4, 2.0) + 13.0) - 0.5)) * 0.012;
      float grit = (hash21(floor(c * 420.0)) - 0.5) * 0.05 * cellFade(1.0 / 420.0, sH);
      diffuseColor.rgb *= (1.0 + slab + clouding + vein + grit) * (1.0 - 0.42 * j);
      sTilt -= sHax * gj.y * 0.6;
      sGloss = 1.0 - j;
#endif
    }`,SLATE:`
    if (!sFlat) {
      vec2 gj = groove(sH + 0.17, 0.9, 0.0045);
      vec2 gk = groove(vWp.y - 0.12, 1.86, 0.0045); float j = max(gj.x, gk.x); jointInk = j;
#ifdef LIT
      float sid = floor((sH + 0.17) / 0.9);
      vec2 c = vec2(sH, vWp.y) + hash22(vec2(sid, 2.0)) * 5.0;
      float slab = (hash21(vec2(sid, 5.0)) - 0.5) * 0.09;
      float clouding = (fbm(c * 2.6) - 0.5) * 0.20 + (cloud2(c * 13.0 + 7.0) - 0.5) * 0.10;
      float vein = smoothstep(0.05, 0.0, abs(fbm(c * vec2(1.4, 2.6) + 3.0) - 0.5)) * 0.018 + smoothstep(0.03, 0.0, abs(fbm(c * vec2(3.4, 2.0) + 13.0) - 0.5)) * 0.012;
      float grit = (hash21(floor(c * 420.0)) - 0.5) * 0.05 * cellFade(1.0 / 420.0, sH);
      diffuseColor.rgb *= (1.0 + slab + clouding + vein + grit) * (1.0 - 0.42 * j);
      sTilt -= sHax * gj.y * 0.6;
      sGloss = 1.0 - j;
#endif
    }`,NEEDLE:`
    {
#ifdef LIT
#ifdef LEAVES
      float n = vLit.a, up = vLeaf.y;
      diffuseColor.rgb *= mix(vec3(0.40, 0.50, 0.40), vec3(1.62, 1.50, 1.36), smoothstep(0.10, 0.85, up)) * (0.72 + 0.56 * n);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.50, 1.18, 0.74), smoothstep(0.45, 1.0, up) * smoothstep(0.35, 0.95, fract(n * 7.3)) * 0.85);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.24, 0.12), step(0.982, fract(n * 13.7)) * 0.7);
      sGloss = 0.6 + 0.9 * up;
#endif
#endif
    }`,DRIFT:`
    {
#ifdef LIT
#ifdef LEAVES
      float bark = vLit.a, len = vLeaf.y, u = vLeaf.x * 6.2831853;
      vec2 g = vec2(u * 2.2 + len * 5.0, len * 9.0);
      float fine_ = fbm(vec2(g.x * 5.0, g.y * 0.9)), wide = fbm(vec2(g.x * 1.1 + 9.0, g.y * 0.35)), knots = fbm(vWp.xz * 9.0 + vWp.y * 7.0);
      float check = smoothstep(0.060, 0.0, abs(fbm(vec2(g.x * 1.7 + 3.0, g.y * 0.22)) - 0.5)) * smoothstep(0.40, 0.62, wide);
      vec3 bare_ = diffuseColor.rgb * mix(vec3(0.92, 0.90, 0.88), vec3(1.42, 1.38, 1.32), smoothstep(0.25, 0.75, fine_)) * (0.80 + 0.36 * wide);
      bare_ = mix(bare_, bare_ * vec3(0.84, 0.72, 0.58), smoothstep(0.56, 0.80, knots) * 0.6);
      bare_ *= 1.0 - 0.62 * check;
      float plate = fbm(vec2(u * 2.6 + 4.0, len * 26.0)), rough_ = fbm(vec2(u * 8.0, len * 80.0));
      vec3 skin_ = mix(vec3(0.072, 0.052, 0.038), vec3(0.27, 0.212, 0.158), smoothstep(0.36, 0.66, plate * 0.65 + rough_ * 0.35));
      diffuseColor.rgb = mix(bare_, skin_, smoothstep(0.25, 0.75, bark + (plate - 0.5) * 0.9));
      sGloss = 1.0 - bark;
#endif
#endif
    }`,PAVE:`
    if (vWn.y > 0.5) {
      vec2 p = vWp.xz;
      vec2 ga = groove(p.x + 0.4, 1.15, 0.012), gb = groove(p.y, 1.5, 0.012);
      float j = max(ga.x, gb.x); jointInk = j;
#ifdef LIT
      float tone = (hash21(floor(vec2(p.x + 0.4, p.y) / vec2(1.15, 1.5))) - 0.5) * 0.05 * cellFade(1.15, p.x);
      float grit = (fbm(p * 3.0) - 0.5) * 0.07 + (hash21(floor(p * 160.0)) - 0.5) * 0.07 * cellFade(1.0 / 160.0, p.x);
      diffuseColor.rgb *= (1.0 + tone + grit) * (1.0 - 0.2 * j);
      sTilt -= (vec3(1.0, 0.0, 0.0) * ga.y + vec3(0.0, 0.0, 1.0) * gb.y) * 0.5;
#endif
    }`,VELVET:`
    {
#ifdef LIT
      sSheen = 3.0;
      diffuseColor.rgb = vec3(0.062, 0.060, 0.030);
      vec3 q = vWp * 9.0;
      float nap = fbm(vec2(q.x + q.y * 0.7, q.z - q.y * 0.4)) - 0.5, nap2 = fbm(vec2(q.x - q.y * 2.0, q.z + q.y * 1.6) * 2.7 + 5.0) - 0.5;
      diffuseColor.rgb *= 1.0 + nap * 0.55 + nap2 * 0.25;
      sTilt += vec3(nap, nap2 * 0.4, -nap) * 0.30;
      vec2 c = (sFlat ? vWp.xz : (sX ? vWp.zy : vWp.xy)) * 700.0;
      diffuseColor.rgb *= 1.0 + (hash21(floor(c)) - 0.5) * 0.16 * cellFade2(1.0, c);
#endif
    }`,FABRIC:`
    {
#ifdef LIT
      sSheen = 1.0;
      vec2 c = sFlat ? vWp.xz : (sX ? vWp.zy : vWp.xy);
      float k = cellFade2(0.0032, c);
      float mottle = fbm(c * 46.0) - 0.5;
      diffuseColor.rgb *= 1.0 + mottle * 0.085 * cellFade2(0.02, c) + (fbm(c * 7.0) - 0.5) * 0.05;
#ifdef FINE
      if (k > 0.0) {
        vec2 q = c / 0.0016;
        float warp = sin(q.x * 3.1416 + (cloud2(c * 90.0) - 0.5) * 2.4), weft = sin(q.y * 3.1416 + (cloud2(c * 90.0 + 7.0) - 0.5) * 2.4);
        diffuseColor.rgb *= 1.0 + (warp * weft * 0.075 + (cloud2(c * vec2(620.0, 210.0)) - 0.5) * 0.13 + (cloud2(c * vec2(190.0, 640.0) + 3.0) - 0.5) * 0.13) * k;
      }
#endif
#endif
    }`,MAT:`
    if (vWn.y > 0.5) {
#ifdef LIT
      float rib = 0.5 + 0.5 * sin(vWp.z * 6.2832 / 0.050);
      vec2 c = vWp.xz / 0.025;
      float nub = 1.0 - smoothstep(0.20, 0.36, length(fract(c) - 0.5));
      diffuseColor.rgb *= 0.82 + rib * 0.55 * cellFade(0.050, vWp.z) + nub * 0.30 * cellFade(1.0, c.x) + (fbm(vWp.xz * 2.4) - 0.5) * 0.18;
#endif
    }`,CONCRETE:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      float m = (fbm(c * 0.9 + 2.0) - 0.5) * 0.13 + (fbm(c * 5.5 + 4.0) - 0.5) * 0.08;
      // where water has stood, the slab has gone a shade darker
      m -= smoothstep(0.62, 0.82, fbm(c * 0.45 + 17.0)) * 0.045;
      if (sFlat) {
        m -= cracks(c, 5.2, 0.005, 0.22) * 0.16;
        m += (cloud2(c * 38.0) - 0.5) * 0.12 * cellFade2(1.0 / 38.0, c) + (hash21(floor(c * 62.0)) - 0.5) * 0.09 * cellFade2(1.0 / 62.0, c);      // sand and salt
        float kp = cellFade2(1.0 / 34.0, c);
        if (kp > 0.0) { vec4 v = voro(c * 34.0); m -= smoothstep(0.20, 0.06, v.x) * step(0.80, v.y) * 0.16 * kp; }      // pits
      }
#ifdef FINE
      m += (hash21(vec2(floor(c.y * 300.0), floor(c.x * 5.0))) - 0.5) * 0.06 * cellFade(1.0 / 300.0, c.y);    // broom marks
      m += (hash21(floor(c * 380.0)) - 0.5) * 0.06 * cellFade2(1.0 / 380.0, c);
#endif
      diffuseColor.rgb *= 1.0 + m;
#endif
    }`,ASPHALT:`
    {
#ifdef LIT
      vec2 c = vWp.xz;
      float m = (fbm(c * 0.55 + 9.0) - 0.5) * 0.12 + (fbm(c * 3.2) - 0.5) * 0.08;
      // the binder has weathered off the top of the stone in patches: paler and greyer there
      float bare = smoothstep(0.46, 0.74, fbm(c * 1.3 + 23.0));
      // the stone in it: a coarse one the eye can pick out from above, and a finer one close up
      float stone = 0.0;
      vec2 c0 = c * 36.0;
      float k0 = cellFade2(1.0, c0);
      if (k0 > 0.0) { vec4 v = voro(c0); stone += smoothstep(0.50, 0.24, v.x) * (v.y - 0.45) * 0.40 * k0; }
      vec2 c1 = c * 78.0 + 5.0;
      float k1 = cellFade2(1.0, c1);
      if (k1 > 0.0) { vec4 v = voro(c1); stone += smoothstep(0.42, 0.20, v.x) * (v.y - 0.42) * 0.42 * k1; }
#ifdef FINE
      vec2 c2 = c * 160.0;
      float k2 = cellFade2(1.0, c2);
      if (k2 > 0.0) { vec4 v = voro(c2); stone += smoothstep(0.38, 0.16, v.x) * (v.y - 0.4) * 0.34 * k2; }
#endif
      diffuseColor.rgb *= 0.96 + m * 0.55 + bare * 0.035 + stone * (0.75 + 0.45 * bare);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.333))) * vec3(1.01, 1.0, 0.97), 0.45);
      sGloss = 1.0;
#endif
    }`,LINE:`
    {
#ifdef LIT
      vec2 c = vWp.xz;
      float thin = smoothstep(0.42, 0.66, fbm(c * 6.0 + 2.0)) * 0.60 + smoothstep(0.52, 0.84, cloud2(c * 41.0)) * 0.34;
      vec4 v = voro(c * 26.0);
      float chip = smoothstep(0.30, 0.12, v.x) * step(0.66, v.y) * cellFade2(1.0 / 26.0, c);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.29, 0.27), clamp(thin * 0.30 + chip * 0.35, 0.0, 0.7));
      diffuseColor.rgb *= 1.0 + (fbm(c * 2.2 + 8.0) - 0.5) * 0.14;
#endif
    }`,PLASTER:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      float m = (fbm(c * 1.1 + 6.0) - 0.5) * 0.15 + (fbm(c * vec2(4.2, 7.5) + 13.0) - 0.5) * 0.07;
#ifdef FINE
      m += (hash21(floor(c * 560.0)) - 0.5) * 0.045 * cellFade2(1.0 / 560.0, c);
#endif
      diffuseColor.rgb *= 1.0 + m;
#endif
    }`,BARK:`
    {
#ifdef LIT
      float a = abs(vWn.y) > 0.999 ? 0.0 : atan(vWn.z, vWn.x);                        // (the end grain of a cut stem has no 'around')
      float ridge = fbm(vec2(a * 2.4 + vWp.y * 1.1, vWp.y * 7.0));
      float plate = smoothstep(0.38, 0.62, fbm(vec2(a * 3.6 + 2.0, vWp.y * 24.0)));
      diffuseColor.rgb *= 0.74 + 0.40 * ridge + 0.16 * plate;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.0, 0.90), smoothstep(0.55, 0.8, ridge) * 0.5);      // a little green where it is damp
#endif
    }`,SOIL:`
    {
#ifdef LIT
      vec2 c = (sFlat ? vWp.xz : vec2(sH, vWp.y)) * 60.0;
      float k = cellFade2(1.0, c);
      vec4 v = voro(c);
      diffuseColor.rgb *= 0.88 + (fbm(c * 0.14) - 0.5) * 0.36 + ((0.5 - v.x) * 0.55 + (v.y - 0.5) * 0.3) * k;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.70, 0.64), step(0.93, v.y) * smoothstep(0.34, 0.20, v.x) * k);
#endif
    }`,GRAVEL:`
    {
#ifdef LIT
      vec2 c = (sFlat ? vWp.xz : vec2(sH, vWp.y)) / 0.016;
      float k = cellFade2(1.0, c);
      vec4 v = voro(c);
      vec3 hue = fract(v.y * 9.7) < 0.3 ? vec3(1.08, 1.0, 0.86) : (fract(v.y * 9.7) > 0.8 ? vec3(0.80, 0.84, 0.90) : vec3(1.0));
      diffuseColor.rgb *= mix(vec3(1.0), hue * (1.0 + (v.y - 0.5) * 0.40 - smoothstep(0.26, 0.60, v.x) * 0.45), k) * (1.0 + (cloud2(c * 0.2) - 0.5) * 0.12);
      sGloss = 1.0 + (1.0 - smoothstep(0.1, 0.3, v.x)) * k;
#endif
    }`,KRAFT:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      float along = sFlat ? vWp.x : vWp.y, across = sFlat ? vWp.z : sH;
      float flute = (0.5 + 0.5 * sin(across * 6.2832 / 0.0072)) * cellFade(0.0072, across);
      float fibre = (cloud2(c * 120.0) - 0.5) * cellFade2(1.0 / 120.0, c);
      diffuseColor.rgb *= 1.0 + fibre * 0.07 + (flute - 0.5) * 0.05 + (fbm(c * 3.0) - 0.5) * 0.05;
#endif
    }`,PAPER:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      diffuseColor.rgb *= 1.0 + (fbm(c * 14.0) - 0.5) * 0.05;
#endif
    }`,PLINTH:`
    if (!sFlat) {
#ifdef LIT
      vec2 c = vec2(sH, vWp.y);
      float m = (fbm(c * vec2(0.8, 1.6) + 3.0) - 0.5) * 0.05 + (cloud2(c * 46.0) - 0.5) * 0.035 * cellFade2(1.0 / 46.0, c);
      vec4 v = voro(c * 24.0);
      m -= smoothstep(0.13, 0.05, v.x) * step(0.90, v.y) * 0.16 * cellFade2(1.0 / 24.0, c);          // a pinhole here and there, where the air came out
      diffuseColor.rgb = vec3(0.450, 0.418, 0.368) * (1.0 + m * 1.6) * (0.86 + 0.14 * smoothstep(-0.62, -0.20, vWp.y));
#endif
    }`,BELT:`
    if (vWn.y > 0.5) {
#ifdef LIT
      float c = dot(vWp.xz, uBelt.xy) + uBelt.z;
      float rib = 0.5 + 0.5 * sin(c * 314.0);
      diffuseColor.rgb *= 1.0 + (rib - 0.5) * 0.5 * cellFade(0.02, c);
      float seam = 1.0 - smoothstep(0.010, 0.030, abs(fract(c / 1.1) - 0.5) * 1.1);
      diffuseColor.rgb *= 1.0 + seam * 1.3;
#endif
    }`,SCREEN:`
    {
#ifdef LIT
      vec2 sp = (sFlat ? vWp.xz : vec2(sH, vWp.y)) / vec2(0.030, 0.019);
      float row = floor(sp.y), inRow = fract(sp.y);
      float word = floor(sp.x + hash21(vec2(row, 7.0)) * 5.0);
      float gap = hash21(vec2(word, row));
      float fade = cellFade(1.0, sp.y) * cellFade(1.0, sp.x);
      float type = smoothstep(0.20, 0.34, inRow) * (1.0 - smoothstep(0.66, 0.80, inRow)) * step(0.22, hash21(vec2(row, 3.0))) * step(0.24, gap);
      type = mix(0.27, type, fade);
      vec3 ink = mix(vec3(0.26, 0.36, 0.38), vec3(0.14, 0.50, 0.32), step(0.90, gap) * fade);
      vec3 pic = mix(vec3(0.88, 0.94, 0.95), ink, type * 0.82);
      float breath = 0.5 + 0.5 * sin(dot(vWp, vec3(3.1, 4.7, 2.3)) * 1.7 + uTime * 0.5);
      if (vWp.y > 1.29) {
        // a screen hung on a wall (the fitness room's) is not a page: it plays a landscape, hills behind hills under a
        // pale sky, with the light moving slowly over them
        vec2 q = vec2(sH * 1.5, (vWp.y - 1.30) / 0.72);
        float t = uTime * 0.012;
        vec3 land = mix(vec3(0.50, 0.68, 0.70), vec3(0.88, 0.90, 0.80), smoothstep(1.0, 0.42, q.y + 0.06 * cloud2(vec2(q.x * 1.6 + t * 3.0, q.y * 5.0))));
        for (int n = 0; n < 4; n++) {
          float fn_ = float(n);
          float ridge = 0.66 - fn_ * 0.155 + (fbm(vec2(q.x * (1.3 + fn_ * 0.7) + fn_ * 7.3 + t * (1.0 + fn_), fn_)) - 0.5) * (0.42 - fn_ * 0.05);
          float edge = fwidth(q.y) * 1.2;
          vec3 hill = mix(vec3(0.42, 0.62, 0.62), vec3(0.055, 0.17, 0.115), fn_ / 3.0);
          hill *= 0.84 + 0.36 * cloud2(vec2(q.x * 9.0 + fn_ * 3.0, q.y * 14.0)) * cellFade(0.1, q.y);
          land = mix(land, hill * (1.0 + 0.35 * smoothstep(0.10, 0.0, ridge - q.y)), smoothstep(ridge + edge, ridge - edge, q.y));
        }
        totalEmissiveRadiance = vec3(max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b))) * land * (0.94 + 0.06 * breath);
      } else {
        totalEmissiveRadiance = vec3(max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b))) * pic * (0.90 + 0.10 * breath);
      }
#endif
    }`,LEAF:`
    {
#ifdef LIT
#ifdef LEAVES
      float n = vLit.a, up = vLeaf.y, side_ = abs(vLeaf.x - 0.5) * 2.0;
      if (uKind > 1.5) {
        diffuseColor.rgb *= mix(vec3(0.62, 0.42, 0.52), vec3(2.05, 1.16, 1.22), smoothstep(0.05, 0.95, up)) * (0.78 + 0.44 * n);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.33, 0.17), step(0.965, n) * 0.6);                          // the odd one has browned
      } else {
        float w = max(fwidth(vLeaf.x), 1e-4), near_ = clamp(0.10 / w - 0.4, 0.0, 1.0);
        float rib = (1.0 - smoothstep(0.03, 0.03 + w * 2.0 + 0.03, side_)) * near_;
        float vc = (up * 7.0 - side_ * 1.3), vein = (1.0 - smoothstep(0.05, 0.16 + fwidth(vc), abs(fract(vc) - 0.5))) * clamp(0.25 / max(fwidth(vc), 1e-4) - 0.6, 0.0, 1.0);
        diffuseColor.rgb *= (0.66 + 0.44 * smoothstep(0.0, 0.7, up)) * (0.72 + 0.56 * n);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, 1.10, 0.62), smoothstep(0.55, 1.0, fract(n * 7.3)) * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (uKind > 0.5 ? vec3(1.7, 1.15, 1.35) : vec3(1.42, 1.34, 1.10)) + 0.012, rib * 0.55 + vein * 0.22);
        if (uKind > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.115, 0.052), smoothstep(0.62, 0.95, fract(n * 3.7)) * 0.55);      // the plum ones are green under it
        sGloss = 0.7 + 0.6 * (1.0 - side_);
      }
#else
      float v = hash21(floor(vWp.xz * 11.0) + floor(vWp.y * 9.0) * 3.7);
      diffuseColor.rgb *= 0.80 + 0.42 * v;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.08, 0.72), v * v * 0.5);
#endif
#endif
    }`,TERRAZZO:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : (sX ? vWp.zy : vWp.xy);
#ifdef SKIN
      vec3 stone0 = diffuseColor.rgb;
      vec3 t = texture2D(uSkin, c / 0.300 + vec2(0.13, 0.41)).rgb * 2.0;
      vec3 t2 = texture2D(uSkin, c.yx / 0.77 + vec2(0.61, 0.27)).rgb * 2.0;
      float l = dot(t, vec3(0.3333));
      diffuseColor.rgb *= pow(max(t, vec3(0.05)), vec3(1.55)) * (0.86 + 0.14 * t2);
      if (uOriginal < 0.5) {
        // the counter as the photographs show it: a cool grey ground, chips from a grain of rice to a walnut, some nearly white
        vec3 b1 = texture2D(uSkin, c / 0.520 + vec2(0.27, 0.09)).rgb * 2.0; float bl = dot(b1, vec3(0.3333)), fl = dot(t2, vec3(0.3333));
        vec3 grey = vec3(dot(stone0, vec3(0.2126, 0.7152, 0.0722)));
        diffuseColor.rgb = mix(grey, stone0, 0.50) * vec3(0.985, 1.0, 1.02) * pow(max(b1, vec3(0.05)), vec3(1.65)) * (0.90 + 0.16 * (l - 1.0)) * (0.80 + 0.20 * fl);
        l = bl;
      }
      sGloss = 1.0 + (l - 1.0) * 0.8;
#endif
#endif
${Jf}
    }`,TERRAZZO_PALE:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : (sX ? vWp.zy : vWp.xy);
#ifdef SKIN
      vec3 t = texture2D(uSkin, c / 0.430 + vec2(0.13, 0.41)).rgb * 2.0;
      vec3 t2 = texture2D(uSkin, c.yx / 1.37 + vec2(0.61, 0.27)).rgb * 2.0;
      if (uOriginal < 0.5) {
        // the front desk as it was photographed: a cool grey ground packed with stone, most of it small, some a thumb across and nearly white, a few dark
        vec3 b1 = texture2D(uSkin, c / 0.760 + vec2(0.27, 0.09)).rgb * 2.0; float bl = dot(b1, vec3(0.3333)), sl = dot(t, vec3(0.3333));
        diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))), diffuseColor.rgb, 0.55) * vec3(0.94, 0.935, 0.93);
        diffuseColor.rgb *= pow(max(bl, 0.05), 1.12) * mix(vec3(1.0), b1 / max(bl, 0.05), 0.6) * (0.80 + 0.20 * pow(max(sl, 0.05), 1.2));
      } else
      diffuseColor.rgb *= pow(max(t, vec3(0.05)), vec3(0.78)) * (0.90 + 0.10 * t2) * vec3(1.055, 1.035, 1.0);
      sGloss = 0.6 + 0.5 * dot(t, vec3(0.3333));
#endif
#endif
${Jf}
    }`,GRANITE:`
    {
#ifdef LIT
#ifdef SKIN
      vec2 r = vec2(vWp.x - 2.21, - vWp.z - 2.62);              // from the middle of the stone, on plan (plan.py: the boulder at 2.21, 2.62)
      float v = vWp.y / 0.72;
      vec2 uv = vec2(atan(r.y, r.x) / 6.2831853, v);
      // (the bearing jumps where it comes round to where it began, so how fast it changes is worked out from the point instead)
      vec2 rx = dFdx(r), ry = dFdy(r); float q2 = max(dot(r, r), 1e-4) * 6.2831853;
      vec2 gx = vec2((r.x * rx.y - r.y * rx.x) / q2, dFdx(v)), gy = vec2((r.x * ry.y - r.y * ry.x) / q2, dFdy(v));
      if (vWn.y > 0.80 && v > 0.5) {
        // honed: the same stone cut through, its folds gone and only its grain left, feldspar, quartz and a pepper of dark
        // mica, clouded a little warmer here and cooler there, under a soft polish
        float k1 = cellFade2(1.0 / 95.0, vWp.xz), k2 = cellFade2(1.0 / 230.0, vWp.xz);
        vec4 g1 = voro(vWp.xz * 95.0), g2 = voro(vWp.xz * 230.0 + 9.0);
        float cloudy = fbm(vWp.xz * 3.4 + 5.0) - 0.5;
        vec3 base_ = vec3(0.440, 0.398, 0.340) * (1.0 + cloudy * 0.52) + vec3(-0.012, 0.0, 0.016) * smoothstep(-0.1, 0.25, fbm(vWp.xz * 2.1 + 20.0) - 0.5);
        base_ *= 1.0 + (g1.y - 0.5) * 0.22 * k1 + (g2.y - 0.5) * 0.18 * k2;
        float mica = fbm(vWp.xz * 9.0 + 31.0);                       // the dark grains gather in drifts, and none is a round dot
        base_ = mix(base_, vec3(0.205, 0.188, 0.165), step(0.80, g1.y) * smoothstep(0.46, 0.16, g1.x + (cloud2(vWp.xz * 260.0) - 0.5) * 0.5) * (0.20 + 0.55 * mica) * k1);
        base_ = mix(base_, vec3(0.190, 0.175, 0.155), step(0.70, g2.y) * smoothstep(0.48, 0.20, g2.x) * (0.15 + 0.60 * mica) * k2);
        if (uOriginal < 0.5) {
          // seen from across the room it is not one tone: stains and paler bands go through it, and the saw has left it a little rough
          vec2 q = vWp.xz + (vec2(fbm(vWp.xz * 4.0), fbm(vWp.xz * 4.0 + 17.0)) - 0.5) * 0.30;
          float m1 = fbm(q * 5.5 + 3.0), m2 = fbm(q * 17.0 + 11.0), m3 = fbm(vWp.xz * 62.0 + 5.0), seam = smoothstep(0.045, 0.0, abs(fbm(q * vec2(3.2, 6.4) + 40.0) - 0.5));
          base_ *= (0.80 + 0.42 * smoothstep(0.30, 0.70, m1)) * (0.84 + 0.32 * m2) * (0.80 + 0.40 * m3);
          base_ = mix(base_, base_ * vec3(0.84, 0.88, 0.95), smoothstep(0.48, 0.66, m2 * 0.5 + m1 * 0.5) * 0.7);
          base_ *= 1.0 - 0.16 * seam;
          sTilt += vec3(m3 - 0.5, 0.0, m2 - 0.5) * 0.30;
        }
        diffuseColor.rgb = base_;
        sGloss = 2.2;
      } else {
        vec3 rock = textureGrad(uSkin, uv, gx, gy).rgb;
#ifdef SKIN2
        vec3 l = textureGrad(uSkin2, uv, gx, gy).rgb;
        vec2 lean = (l.rg - 0.5) * 3.2;
        vec3 round_ = normalize(vec3(-r.y, 0.0, -r.x) + 1e-5);
        sTilt -= (round_ * lean.x + vec3(0.0, 1.0, 0.0) * lean.y) * 0.85;
        rock *= mix(0.62, 1.10, smoothstep(0.10, 0.75, l.b));                    // no light gets down into a crack
#endif
        diffuseColor.rgb = mix(vec3(0.300, 0.266, 0.222), rock, 0.84) * vec3(1.05, 1.0, 0.925);
        sGloss = 0.8;
      }
#endif
#endif
${Jf}
    }`,STEEL:`
    {
#ifdef LIT
      float a = sFlat ? vWp.x : vWp.y, b = sFlat ? vWp.z : sH;
      float hair = (hash21(vec2(floor(b * 1300.0), floor(a * 3.0))) - 0.5) * cellFade(1.0 / 1300.0, b);
      diffuseColor.rgb *= 1.0 + hair * 0.10 + (cloud2(vec2(b * 36.0, a * 1.8)) - 0.5) * 0.09;
      // A steel door is seen by what it shows of the room: the bright ceiling in its upper part, the floor below, and
      // a soft line between them a little under eye height. (Lit like paint, it read as cream enamel.)
      if (!sFlat) {
        float up = smoothstep(0.55, 1.75, vWp.y);
        diffuseColor.rgb *= mix(vec3(0.80, 0.82, 0.84), vec3(1.10, 1.10, 1.09), up) * (1.0 - 0.10 * exp(-pow((vWp.y - 1.05) / 0.06, 2.0)));
      }
#endif
    }`,PAINT:`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      diffuseColor.rgb *= 1.0 + (fbm(c * 1.6) - 0.5) * 0.035;
#endif
    }`},Xf=(...e)=>e.map((t,n)=>n<e.length-1?`\n    if (uKind < ${n}.5) ${t}\n    else `:t).join(``);Yf.CONCRETE=Xf(Yf.CONCRETE,Yf.PLASTER,Yf.PLINTH),Yf.FABRIC=Xf(Yf.FABRIC,Yf.VELVET),Yf.ASPHALT=Xf(Yf.ASPHALT,Yf.LINE),Yf.MINOR=Xf(Yf.BARK,Yf.SOIL,Yf.GRAVEL,Yf.KRAFT,Yf.PAPER,`
    {
#ifdef LIT
      vec2 c = vWp.xz;
      float fold = fbm(c * 24.0 + vec2(cloud2(c * 9.0), cloud2(c * 9.0 + 7.0)) * 2.0);
      diffuseColor.rgb *= 0.86 + fold * 0.30 + (cloud2(c * 120.0) - 0.5) * 0.14 * cellFade2(1.0 / 120.0, c);
#endif
    }`,`
    {
#ifdef LIT
      vec2 c = sFlat ? vWp.xz : vec2(sH, vWp.y);
      diffuseColor.rgb *= 1.0 + (fbm(c * 5.0) - 0.5) * 0.12 + (cloud2(c * 70.0) - 0.5) * 0.20 * cellFade2(1.0 / 70.0, c);
#endif
    }`),Yf.SCREEN=Xf(Yf.SCREEN,`
    {
#ifdef LIT
      vec2 q = vec2(9.0);
      for (int i = 0; i < 6; i++) {
        vec2 o = vWp.xz - uTvA[i].xz;
        vec2 d = vec2(dot(o, uTvB[i].xy), vWp.y - uTvA[i].y);
        vec2 h = vec2(uTvA[i].w, uTvB[i].z);
        // (two exam rooms' screens hang back to back on one wall: the distance off the face tells them apart)
        if (h.x > 0.0 && abs(d.x) <= h.x * 1.03 && abs(d.y) <= h.y * 1.05 && abs(dot(o, vec2(-uTvB[i].y, uTvB[i].x))) < 0.05) q = d / h;
      }
      vec3 pic = vec3(0.0);
      if (q.x < 8.0) {
#ifdef SKIN
        // the picture off the clinic's own screens, drawing in and out as slowly as a breath
        vec2 pv = (q * (0.955 + 0.030 * sin(uTime * 0.05)) + vec2(0.012, 0.010) * vec2(sin(uTime * 0.037), cos(uTime * 0.043))) * 0.5 + 0.5;
        pic = texture2D(uSkin, pv).rgb;
        float behind = (1.0 - smoothstep(0.24, 0.70, abs(q.x))) * (1.0 - smoothstep(0.10, 0.46, abs(q.y)));      // where the logo is
        pic = mix(vec3(dot(pic, vec3(0.2126, 0.7152, 0.0722))), pic, 0.72) * vec3(1.06, 1.0, 0.92) * (1.0 - 0.45 * behind) * 0.86;
#endif
        float small = smoothstep(0.008, 0.022, fwidth(q.x));       // from far off it is set half as large again, or it is no more than a smear
        vec2 uv = q / (vec2(0.874, 0.466) * (1.0 + 0.55 * small)) + 0.5;                    // the logo: 40% of the screen's width (its picture has a margin, and is 520 by 159)
        float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        pic = mix(pic, vec3(1.0), min(texture2D(uLogo, clamp(uv, 0.0, 1.0), -0.7 * small).a * (1.0 + 0.35 * small), 1.0) * inside * 0.97);
      }
      // switched off, a screen is its own dark glass
      diffuseColor.rgb = mix(diffuseColor.rgb, pic * 0.30, uScreensOn);
      totalEmissiveRadiance *= pic * uScreensOn;
      sGloss = mix(1.4, 0.6, uScreensOn);
#endif
    }`);for(let e of[`PLINTH`,`VELVET`,`LINE`,`BARK`,`SOIL`,`GRAVEL`,`KRAFT`,`PAPER`])delete Yf[e];var Zf={site_plain:1,base_side:2,up_olive:1,foliage_plum:1,pine:2,line_yellow:1,line_blue:1,soil:1,gravel:2,carton:3,paper:4,sec_wool:5,sec_block:6,sec_gap:6,sec_board:6,screen_tv:1},Qf={floor_light:`FLOOR`,floor_dark:`TILE_FLOOR`,floor_wood:`PLANK`,wall_tile:`KITKAT`,wall_oak:`OAK`,wall_oak_pale:`BATTEN`,oak:`OAK_MILL`,oak_dark:`OAK_MILL`,oak_pale:`OAK_MILL`,cap_oak:`OAK_MILL`,stone:`TERRAZZO`,stone_pale:`TERRAZZO_PALE`,boulder:`GRANITE`,wall_stone:`SLAB`,wall_slate:`SLAB`,counter_dark:`PAINT`,pave:`PAVE`,up_olive:`FABRIC`,up_grey:`FABRIC`,up_cream:`FABRIC`,mat_dark:`MAT`,screen:`SCREEN`,screen_tv:`SCREEN`,foliage:`LEAF`,foliage_dark:`LEAF`,foliage_light:`LEAF`,pine:`LEAF`,foliage_plum:`LEAF`,needle:`NEEDLE`,driftwood:`DRIFT`,slate_green:`SLATE`,steel:`STEEL`,metal:`STEEL`,wall_paint:`PLASTER`,wall_ext:`BLOCK`,cap:`PLASTER`,sec_wool:`MINOR`,sec_block:`MINOR`,sec_gap:`MINOR`,sec_board:`MINOR`,brick:`BRICK`,belt:`BELT`,up_charcoal:`FABRIC`,site_walk:`CONCRETE`,site_kerb:`CONCRETE`,site_conc:`CONCRETE`,site_plain:`CONCRETE`,asphalt:`ASPHALT`,asphalt_seal:`ASPHALT`,base_side:`CONCRETE`,line_yellow:`ASPHALT`,line_blue:`ASPHALT`,trunk:`MINOR`,soil:`MINOR`,gravel:`MINOR`,carton:`MINOR`,paper:`MINOR`},$f=new Set([`SCREEN`,`LEAF`,`NEEDLE`,`DRIFT`,`FABRIC`,`MAT`,`OAK_MILL`,`STEEL`,`PAINT`,`BELT`,`CONCRETE`,`ASPHALT`,`PLASTER`,`MINOR`,`DOOR`]),ep={oak:`DOOR`,oak_dark:`DOOR`},tp={sec_stud:[.45,24],steel:[.5,38],metal:[.5,40],brass:[.7,46],door_ext:[.22,24],metal_dark:[.4,26],bronze:[.8,30],frame:[.4,30],ceramic:[.5,60],screen:[.55,90],screen_tv:[.5,90],sign:[.75,26],equip_white:[.18,26],equip_tan:[.14,22],equip_dark:[.24,30],wall_tile:[.85,60],counter_dark:[.18,34],stone:[.16,26],stone_pale:[.2,30],rubber:[.06,10],accent:[.2,30],sage:[.3,44],wall_stone:[.1,18],wall_slate:[.1,18],oak:[.11,16],oak_pale:[.1,16],oak_dark:[.11,16],wall_oak:[.1,16],wall_oak_pale:[.09,16],floor_wood:[.14,20],floor_light:[.07,22],floor_dark:[.06,20],boulder:[.05,12],figure:[.085,10],bollard:[.35,30],line_yellow:[.08,14],line_blue:[.08,14],belt:[.1,12],fluid:[.5,50],carton:[.03,8],asphalt:[.035,16],asphalt_seal:[.06,18],gravel:[.1,22],foliage:[.12,14],foliage_dark:[.12,14],foliage_light:[.12,14],foliage_plum:[.1,14],pine:[.05,10],needle:[.1,12],driftwood:[.08,14],slate_green:[.1,18]},np={steel:.8,metal:.88,brass:.92,bronze:.85,sec_stud:.45,frame:.3},rp=new Set([`foliage`,`foliage_dark`,`foliage_light`,`foliage_plum`,`pine`,`needle`]),ip={floor_light:.19,floor_dark:.17,floor_wood:.12,stone:.14,stone_pale:.12,counter_dark:.14,ceramic:.2},ap={floor_light:[.865,.865,.885],floor_dark:[1.02,.94,.85],wall_paint:[.95,.955,.98],wall_ext:[1.04,1.02,.99],cap:[1,1,1.02],site_walk:[1,.99,.98],site_conc:[.86,.86,.87],site_kerb:[.92,.92,.93],steel:[1.1,1.03,.93],metal_dark:[.98,.9,.8],site_plain:[1.02,1,.98],stone_pale:[.95,.965,1],slate_green:[1.46,1.35,1.45]},op=/^(site_|asphalt|line_|base_side|wall_ext|brick)/,sp={OAK:[`oak`],BATTEN:[`oak`],OAK_MILL:[`oak`],DOOR:[`oak`],PLANK:[`oak`],TERRAZZO:[`terrazzo`],TERRAZZO_PALE:[`terrazzo`],SCREEN:[`canopy`],GRANITE:[`stone`,`stone_lean`]},cp=2,lp=3,up=6,dp={N:[`front`,`exam1`,`exam2`,`exam3`,`exam4`,`charting`,`manager`],S:[`front`,`treatment`,`exercise`,`diagnostic`,`lounge`,`wc2`,`storage`],E:[`manager`,`corridor`,`storage`],W:[]},fp={N:[0,1],S:[0,-1],E:[1,0],W:[-1,0]},pp={inBox:{value:Array.from({length:6},()=>new dn(1,0,1,0))},inK:{value:new q(0,0)},inLamp:{value:new Z(1,1,1)},inDay:{value:new Z(0,0,0)},inSun:{value:new Z(0,0,0)},prLamp:{value:new Z(1,1,1)},prDay:{value:new Z(0,0,0)},prSun:{value:new Z(0,0,0)},winA:{value:Array.from({length:up},()=>new dn(0,0,0,0))},winB:{value:Array.from({length:up},()=>new dn(0,0,1,9))},sunDir:{value:new J(0,1,0)},sunIn:{value:1},probe:{value:new dn(0,0,1,1)},floorLit:{value:new Z(.4,.33,.26)},skyLit:{value:new Z(1,1,1)},sunLit:{value:new Z(0,0,0)},inTone:{value:new q(1,0)},prLampMap:{value:null},prDayMap:{value:null},prSunMap:{value:null}};function mp(e,t,n){let r=e.uniforms,i=pp;Object.assign(r,{uInBox:i.inBox,uInK:i.inK,uWinA:i.winA,uWinB:i.winB,uSunDir:i.sunDir,uSunIn:i.sunIn,uFloorLit:i.floorLit,uSkyLit:i.skyLit,uSunLit:i.sunLit,uInTone:i.inTone}),t===`probe`?Object.assign(r,{uRmLamp:i.prLampMap,uRmDay:i.prDayMap,uRmSun:i.prSunMap,uInLamp:i.prLamp,uInDay:i.prDay,uInSun:i.prSun,uProbe:i.probe}):Object.assign(r,{uRmLamp:{value:n.lamp},uRmDay:{value:n.day},uRmSun:{value:n.sun},uInLamp:i.inLamp,uInDay:i.inDay,uInSun:i.inSun})}var hp=`
#ifdef ROOMS
uniform vec4 uInBox[6]; uniform vec2 uInK; uniform vec4 uWinA[${up}]; uniform vec4 uWinB[${up}];
uniform vec3 uSunDir; uniform float uSunIn; uniform vec3 uFloorLit; uniform vec3 uSkyLit; uniform vec3 uSunLit; uniform vec2 uInTone;
uniform sampler2D uRmLamp; uniform sampler2D uRmDay; uniform sampler2D uRmSun;
uniform vec3 uInLamp; uniform vec3 uInDay; uniform vec3 uInSun;
#ifdef ROOM_PROBE
uniform vec4 uProbe;
#endif
// how far a point is inside a room that has its ceiling on: 0 out in the open model, 1 in the room
float roomAt(vec3 p) {
  float k = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 b = uInBox[i];
    if (p.x < b.x || p.x > b.y || p.z < b.z || p.z > b.w) continue;
    int s = i / ${lp};
    float w = i - s * ${lp} == 2 ? 1.0 - smoothstep(b.x + 1.75, b.y, p.x) : 1.0;
    k = max(k, w * (s == 0 ? uInK.x : uInK.y));
  }
  return k;
}
// how much of the sun reaches a point of a closed room: what comes straight through its windows, less their bars
float sunThrough(vec3 p) {
  float g = 0.0;
  if (abs(uSunDir.x) < 0.02) return g;
  for (int i = 0; i < ${up}; i++) {
    vec4 a = uWinA[i], b = uWinB[i];
    if (a.w <= 0.0) continue;
    float t = (a.x - p.x) / uSunDir.x;
    if (t <= 0.02) continue;
    vec3 q = p + uSunDir * t, o = p + uSunDir * (t + a.w / abs(uSunDir.x));       // where it crosses the glass, and the outer face of the wall
    float w = max(t * 0.0110, 0.005);
    float l = smoothstep(-w, w, q.z - a.y) * smoothstep(-w, w, a.z - q.z) * smoothstep(-w, w, q.y - b.x) * smoothstep(-w, w, b.y - q.y)
            * smoothstep(-w, w, o.z - a.y) * smoothstep(-w, w, a.z - o.z) * smoothstep(-w, w, b.y - o.y);
    if (l <= 0.0) continue;
    float pane = (a.z - a.y) / b.z, d = abs(fract((q.z - a.y) / pane + 0.5) - 0.5) * pane;
    l *= smoothstep(0.024 - w, 0.024 + w, d) * smoothstep(0.025 - w, 0.025 + w, abs(q.y - b.w));
    g = max(g, l);
  }
  return g;
}
// what a mirror at p sees along r: the floor, with the sun where it lies on it; the shop front, sky in its windows and shade between; or the ceiling
vec3 glazeSees(vec3 p, vec3 r) {
  float tf = r.y < -0.001 ? -p.y / r.y : 1e4, tw = r.x < -0.001 ? -p.x / r.x : 1e4;
  if (r.y > 0.0 && (3.57 - p.y) / r.y < tw) return uFloorLit * 0.7;
  if (tf < tw) { vec3 q = p + r * tf; return uFloorLit * (q.z > -4.6 ? 0.55 : 1.0) + uSunLit * sunThrough(q + vec3(0.0, 0.01, 0.0)); }
  vec3 q = p + r * tw; float w = 0.16 + tw * 0.050, g = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 a = uWinA[i], b = uWinB[i];
    if (a.w <= 0.0) continue;
    g = max(g, smoothstep(-w, w, q.z - a.y) * smoothstep(-w, w, a.z - q.z) * smoothstep(-w, w, q.y - b.x) * smoothstep(-w, w, b.y - q.y));
  }
  return mix(uFloorLit * 0.5, uSkyLit * vec3(1.0, 0.94, 0.84), g * g * (3.0 - 2.0 * g));
}
#endif
`;function gp({plan:t,info:n,model:i,scene:a,doors:o,material:s,glass:c,add:l,hide:u,roomAt:d}){let{W:f,D:p,cut:m}=t.meta,h=new Map,g={waiting:`front`,reception:`front`},_=e=>e?g[e.id]||e.id:null;for(let e of t.rooms){let t=_(e);h.has(t)||h.set(t,{id:t,sides:{},boxes:[],windows:[],leaves:[],slot:-1});let n=h.get(t),r=e.poly.map(e=>e[0]),i=e.poly.map(e=>e[1]),a=.012;e.kind===`corridor`?n.boxes.push([5.058000000000001,f+a,-5.827999999999999,-4.585000000000001],[19.775,f+a,-4.609,-.915]):n.boxes.push([Math.min(...r)-a,Math.max(...r)+a,-Math.max(...i)-a,-Math.min(...i)+a])}h.get(`front`).boxes.push([5.07,9.4,-5.816-.012,-4.597+.012]);let v=e=>n.high.includes(e)?n.ceil.hi:n.ceil.lo;for(let e of t.glass){let t=e.x0<1,n=(e.y0+e.y1)/2,r=d(t?.5:f-.5,n);h.get(_(r))?.windows.push({a:[t?0:f,-e.y1,-e.y0,.28],b:[.14,Math.min((t&&e.y1,3.5),v(_(r))-.05),e.mull||1,t?e.y1<3?2.445:2.165:9]})}for(let e of t.doors)e.kind===`glass`&&h.get(`front`).windows.push({a:[0,-(e.hinge[1]+e.w),-e.hinge[1],.28],b:[.1,2.1,1,9]});let y=[];i.traverse(e=>{/^tall/.test(e.name)&&!y.some(t=>t===e.parent)&&y.push(e)});for(let e of y){let[n,r,i]=e.name.split(`_`),d=n===`tallleaf`,f=d?e.name.slice(9):r;if(e.visible=!1,e.traverse(e=>{if(!e.isMesh)return;let t=e.material.name,n=t===`glass`;e.material=n?c:s(e.material,d),!n&&!d&&(e.material.polygonOffset=!0,e.material.polygonOffsetFactor=-1,e.material.polygonOffsetUnits=-4),e.castShadow=!1,e.receiveShadow=!n,e.renderOrder=n?5:0,n?u(e):l(e,e.material,t)}),d){let n=o.find(e=>e.def.id===f),r=t.doors.find(e=>e.id===f);if(!n)continue;e.position.set(0,0,0),e.rotation.set(0,0,0),n.node.add(e);let[i,a]=r.hinge,s=r.kind===`glass`?[[`front`,`W`]]:r.id===`MGR_EXT`?[[`corridor`,`E`],[`manager`,`E`]]:a>5.5?[[r.room,`S`],[`corridor`,`N`]]:i>19&&r.closed%180?[[r.room,`E`],[`corridor`,`W`]]:r.id===`D16`?[[`storage`,`N`],[`corridor`,`S`]]:[[r.room,`N`],[`corridor`,`S`]];for(let[t,n]of s)h.get(t)?.leaves.push({node:e,side:n});e.userData.k=0}else{a.add(e);let t=h.get(f);if(!t)continue;(t.sides[i]||(t.sides[i]={nodes:[],k:0,up:!1})).nodes.push(e)}}let b=Array.from({length:cp},()=>({group:null,k:0,goal:0})),x=null,S=(e,t)=>{let n=t<=0?0:1-(1-t)**3;e.visible=n>.002,e.scale.y=Math.max(n,.002),e.position.y=m*(1-e.scale.y)-.004};return{groups:h,slots:b,get subject(){return x},moving:!1,get level(){return Math.max(b[0].k,b[1].k)},groupOf:_,stand:S,update(t,n,i,a,o=!1,s=!1){let c=_(t);if(c!==x){x=c;let e=b.find(e=>e.group===c&&c);for(let e of b)e.goal=0;if(c){if(!e){e=b.reduce((e,t)=>e.k<=t.k?e:t),e.group=c,e.k=0;let t=b.indexOf(e);this.dress(t,h.get(c))}e.goal=1}}let l=!1;b.forEach((t,n)=>{let i=t.k;t.k=o?t.goal:e(t.k+Math.sign(t.goal-t.k)*a/.9,Math.min(t.k,t.goal),Math.max(t.k,t.goal)),i!==t.k&&(l=!0),n?pp.inK.value.y=r(0,1,t.k):pp.inK.value.x=r(0,1,t.k)});for(let t of h.values()){let r=b.find(e=>e.group===t.id&&e.goal>0);for(let c in t.sides){let u=t.sides[c],[d,f]=fp[c],p=d*n+f*i;u.up=(!!r||s&&!!dp[c].includes(t.id))&&p<(u.up?-.02:-.1);let m=+!!u.up,h=o?m:e(u.k+Math.sign(m-u.k)*a/(m?.95:.5),Math.min(u.k,m),Math.max(u.k,m));if(h!==u.k||o){h!==u.k&&(l=!0),u.k=h;for(let e of u.nodes)S(e,h)}}}let u=new Map;for(let e of h.values())for(let t of e.leaves)u.set(t.node,Math.max(u.get(t.node)||0,e.sides[t.side]?.k||0));for(let[e,t]of u)(e.userData.k!==t||o)&&(e.userData.k=t,S(e,t));return this.moving=l,l},dress(e,t){for(let n=0;n<lp;n++){let r=t.id===`front`,i=n===2&&!r?null:t.boxes[n];pp.inBox.value[e*lp+n].set(...i||[1,0,1,0])}let n=up/cp;for(let r=0;r<n;r++){let i=t.windows[r];i?(pp.winA.value[e*n+r].set(...i.a),pp.winB.value[e*n+r].set(...i.b)):pp.winA.value[e*n+r].set(0,0,0,0)}}}}var _p=(e,t,n=0)=>new J(e,n,-t),vp=8,$={original:{value:0},sky:{value:new Z(1,1,1)},lamp:{value:new Z(0,0,0)},roomBox:{value:Array.from({length:vp},()=>new dn(1,0,1,0))},roomLamp:{value:Array(vp).fill(0)},time:{value:0},screensOn:{value:1},glossLight:{value:new Z(1,1,1)},figLight:{value:new q(.05,.16)},bounceA:{value:null},bounceB:{value:null},bounceMix:{value:0},bounceTint:{value:new Z(0,0,0)},cloud:{value:0},belt:{value:new J(1,0,0)},intro:{value:1},hung:{value:new dn(1,1,-1,-1)},leafIn:{value:new q(1,1)},site:{value:new dn(-1e3,-1e3,1e3,1e3)},spill:{value:Array.from({length:6},()=>new dn(0,0,0,0))},spillGain:{value:0},pool:{value:new q(.66,.8)},open:{value:new q(0,0)},tvA:{value:Array.from({length:6},()=>new dn)},tvB:{value:Array.from({length:6},()=>new dn)},logo:{value:null},skins:Object.fromEntries([...new Set(Object.values(sp).flat())].map(e=>[e,{value:null}])),leaf:{value:new dn(1,1,1,1)},leafLamp:{value:new q(1,3.2)},turn:{value:0},sunDisc:{value:.03}},yp=`
uniform sampler2D lampMap;
#ifdef SPLIT
  // The baked light of the building comes as two pictures a map: how bright (one channel, the full size of the atlas)
  // and what colour (half the size each way). The brightness is as its file holds it, sRGB-coded, because a texture
  // of one channel cannot be marked for the card to decode; lightOf() decodes it.
  uniform sampler2D skyHue; uniform sampler2D lampHue;
  float lightOf(float c) { return c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4); }
#endif
uniform vec3 uSkyTint;
uniform vec3 uLampTint;
uniform vec4 uRoomBox[8];
uniform float uRoomLamp[8];
uniform vec3 uGlossLight;
uniform vec2 uFigLight;
uniform vec2 uGloss;
uniform float uLeaf;
uniform float uKind;
uniform vec4 uTvA[6];
uniform float uScreensOn;
uniform vec4 uTvB[6];
uniform sampler2D uLogo;
uniform float uTime;
uniform sampler2D uBounceA;
uniform sampler2D uBounceB;
uniform float uBounceMix;
uniform vec3 uBounceTint;
uniform float uCloud;
uniform vec3 uBelt;
uniform float uTurn;
uniform float uSunDisc;
varying vec3 vWp;
varying vec3 vWn;
// Lamp light is baked once for the whole floor; a room in use turns its share up, a free one turns it down.
uniform vec2 uPool;                // light away from any lamp, and how much more there is right under one
float roomLamp() {
  float k = 1.0;
  for (int i = 0; i < 8; i++) {
    vec4 b = uRoomBox[i];
    k += uRoomLamp[i] * step(b.x, vWp.x) * step(vWp.x, b.y) * step(b.z, vWp.z) * step(vWp.z, b.w);
  }
  return max(k, 0.0);
}
// The lamp light is baked as one even glow. In the rooms it comes from downlights in the ceiling, so here it is gathered
// into a pool under each: widest on the floor, tighter on a desk top, and a scallop on any wall a light stands near.
// (The grid is assumed, two lights across an exam room and one row down the corridor. It is not off a ceiling plan.)
float lampPools() {
  if (vWn.y > 0.9 && abs(vWp.y - 1.02) < 0.03) return 0.96;          // the cut tops of the walls are not surfaces in the room
  vec2 d = (fract((vWp.xz - vec2(5.84, -5.21)) / vec2(1.435, 1.5) + 0.5) - 0.5) * vec2(1.435, 1.5);
  float reach = max(2.6 - vWp.y, 0.3) * 0.52;
  float pool = 1.0 - smoothstep(0.16, 1.0, length(d) / reach);
  return uPool.x + uPool.y * pool * pool * (3.0 - 2.0 * pool);
}
`,bp=`
  if (uLeaf > 0.5) {
    float sw = smoothstep(0.1, 1.6, position.y);
    transformed.x += sin(uTime * 1.15 + position.x * 2.3 + position.z * 1.9) * (0.004 + 0.007 * sw);
    transformed.z += cos(uTime * 0.9 + position.x * 1.7 - position.z * 2.1) * (0.003 + 0.006 * sw);
  }
`,xp=`
uniform float uIntro;
uniform float uLag;
uniform vec4 uHung;
varying float vY0;
// how far along a part at plan position x is: below 0 it has not started, 1 and over it stands
float introAt(float x) { return (uIntro - clamp((x + 5.2) / 29.0, 0.0, 1.0) * 0.56 - uLag) / 0.34; }
float introRise(float k) { float q = clamp(k, 0.0, 1.0) - 1.0; return 1.0 + 2.3 * q * q * q + 1.3 * q * q; }
`,Sp=`
  vY0 = transformed.y;
  if (uIntro < 1.0 && transformed.y > 0.03) transformed.y = 0.03 + (transformed.y - 0.03) * introRise(introAt((modelMatrix * vec4(transformed, 1.0)).x));
`,Cp=`
  if (uIntro < 1.0 && vY0 > 0.03 && introAt(vWp.x) < 0.02) discard;
  if (vWp.y > 1.2 && vWp.x > uHung.x && vWp.x < uHung.z && vWp.z > uHung.y && vWp.z < uHung.w) discard;
`,wp=new Set([`needle`,`driftwood`]),Tp=e=>rp.has(e)||e===`trunk`||e===`driftwood`||e===`soil`?.1:/^(wall_|brick|cap|frame|glass|slab|door_ext|toekick)/.test(e)?0:.055,Ep={fine:!0,packed:!1,soft:!1},Dp={halfW:17,halfH:13,near:5,far:120,size:4096,lift:.035},Op=`
varying vec3 vViewPosition;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  // thin cloud drifts over through the day and takes a little off the sun where its shade falls
  float drift = fbm( vWp.xz * 0.06 + vec2( uTime * 0.021, uTime * 0.012 ) );
  vec3 irradiance = dotNL * directLight.color * ( 1.0 - uCloud * smoothstep( 0.40, 0.66, drift ) );
  #ifdef ROOMS
  // in a closed room the sun is only where the windows let it in
  if ( sRoom > 0.0 ) irradiance *= mix( 1.0, sunThrough( vWp ) * uSunIn, sRoom );
  #endif
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  // a leaf with the sun behind it is lit through: brighter and yellower than the same leaf seen from its sunny side
  if ( uLeaf > 0.5 ) {
    float through = saturate( dot( - geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += through * directLight.color * ( 1.0 - uCloud * smoothstep( 0.40, 0.66, drift ) ) * BRDF_Lambert( material.diffuseColor * vec3( 1.34, 1.14, 0.55 ) ) * 0.50;
  }
  float nh = saturate( dot( geometryNormal, normalize( directLight.direction + geometryViewDir ) ) );
  float tight = uGloss.y * 2.6;
  reflectedLight.directSpecular += irradiance * pow( nh, tight ) * ( 0.35 + tight * 0.012 ) * uGloss.x * sGloss;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,kp=/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/,Ap=ec.shadowmap_pars_fragment.replace(kp,`
  #ifdef GROUND
  // Out on the page there is only the outline of the whole model to cast, so it is laid down as one soft edge: drawn
  // sharp, every gap in the wall top came out as a notch.
  if ( sFar <= 0.001 ) shadow = 1.0;
  else {
    float lit = 0.0;
    for ( int i = 0; i < 24; i ++ ) lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 24, phi ) * 26.0 * texelSize, shadowCoord.z ) );
    shadow = lit / 24.0;
  }
  #elif defined( FINE )
  {
    float sdl = dot( normalize( vNormal ), directionalLights[ 0 ].direction );
    float open = smoothstep( 0.30, 0.50, sdl );                       // 1 on a face the sun meets squarely, 0 on one it skims or misses
    #ifdef FIGURE
      open = 0.0;
    #endif
    float wide = shadowRadius, stand = - shadowBias;                  // the old filter: its width in texels, its flat stand-off
    int taps = 14;
    if ( open > 0.0 ) {
      float slope = sqrt( max( 1.0 - sdl * sdl, 0.0 ) ) / max( sdl, 0.3 );
      float dz = 1.0 / SUN_RANGE;                                     // a metre, in the map's depths
      #define STAND( r ) ( ( ( ( r ) + 1.0 ) * SUN_TEXEL * slope + 0.004 ) * dz )
      float zU = shadowCoord.z - shadowBias, jit = interleavedGradientNoise( gl_FragCoord.yx + 23.0 );
      float tB = max( ( 0.07 + 0.12 * jit ) * dz, STAND( 3.0 ) ), tC = max( ( 0.32 + 0.40 * jit ) * dz, STAND( 3.0 ) );
      float fB = 0.0, fC = 0.0;
      for ( int i = 0; i < 5; i ++ ) {
        vec2 p = shadowCoord.xy + vogelDiskSample( i, 5, phi + 2.1 ) * 3.0 * texelSize;
        fB += 1.0 - texture( shadowMap, vec3( p, zU - tB ) ); fC += 1.0 - texture( shadowMap, vec3( p, zU - tC ) );
      }
      float w = 1.0 + ( 0.18 * fB + 0.22 * fC ) * shadowRadius / 2.6;                          // one texel wide against the caster, three well clear of it
      wide = mix( wide, w, open ); stand = mix( stand, STAND( w ), open );
      if ( open >= 1.0 && fB + fC < 0.001 ) taps = 5;                  // nothing but what stands right on it: one texel wide, and five taps cover that
    }
    float lit = 0.0;
    for ( int i = 0; i < 14; i ++ ) {
      if ( i >= taps ) break;
      lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, taps, phi ) * wide * texelSize, shadowCoord.z - shadowBias - stand ) );
    }
    shadow = lit / float( taps );
  }
  #else
  float lit = 0.0;
  for ( int i = 0; i < SUN_TAPS; i ++ ) lit += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, SUN_TAPS, phi ) * radius, shadowCoord.z ) );
  shadow = lit / float( SUN_TAPS );
  #endif`).replaceAll(`return mix( 1.0, shadow, shadowIntensity );`,`return mix( 1.0, shadow, shadowIntensity * sBuilt * sFar );`),jp=`
	float interleavedGradientNoise( vec2 position ) { return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) ); }
	vec2 vogelDiskSample( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ), a = float( i ) * 2.399963229728653 + phi; return vec2( cos( a ), sin( a ) ) * r; }
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		if ( shadowCoord.x < 0.0 || shadowCoord.x > 1.0 || shadowCoord.y < 0.0 || shadowCoord.y > 1.0 || shadowCoord.z > 1.0 ) return 1.0;
		vec2 toMap = 1.0 / ( shadowMapSize * SUN_TEXEL );                      // a metre, across the map
		float phi = interleavedGradientNoise( gl_FragCoord.xy + 5.588238 * uTurn ) * PI2;
		#ifdef GROUND
		// Out on the page there is only the outline of the whole model to cast, so it is laid down as one soft edge: drawn
		// sharp, every gap in the wall top came out as a notch.
		if ( sFar > 0.001 ) {
			float lit = 0.0;
			for ( int i = 0; i < 12; i ++ ) lit += step( shadowCoord.z - 0.0012, texture2D( shadowMap, shadowCoord.xy + vogelDiskSample( i, 12, phi ) * 0.24 * toMap ).r );
			shadow = lit / 12.0;
		}
		#else
		float sdl = dot( normalize( vNormal ), directionalLights[ 0 ].direction );
		if ( sdl <= 0.0 && uLeaf < 0.5 ) return 1.0;                           // it faces away: the sun does not reach it anyway
		sdl = max( abs( sdl ), 0.10 );
		float slope = sqrt( max( 1.0 - sdl * sdl, 0.0 ) ) / sdl, dz = 1.0 / SUN_RANGE;
		// how far a sample 'r' metres off to the side has to stand clear, so that a surface does not shade itself
		#define CLEAR( r ) ( ( ( r ) + SUN_TEXEL ) * slope + 0.004 ) * dz
		float reach = max( uSunDisc * 1.35, 2.0 * SUN_TEXEL ), sum = 0.0, n = 0.0;
		for ( int i = 0; i < 8; i ++ ) {
			vec2 o = vogelDiskSample( i, 8, phi ) * reach;
			float d = texture2D( shadowMap, shadowCoord.xy + o * toMap ).r;
			if ( d < shadowCoord.z - CLEAR( length( o ) ) ) { sum += d; n += 1.0; }
		}
		if ( n > 0.5 ) {
			float gap = ( shadowCoord.z - sum / n ) * SUN_RANGE, wide = clamp( gap * uSunDisc, 0.9 * SUN_TEXEL, reach ), lit = 0.0;
			for ( int i = 0; i < 12; i ++ ) {
				vec2 o = vogelDiskSample( i, 12, phi + 1.7 ) * wide;
				lit += step( shadowCoord.z - CLEAR( length( o ) ), texture2D( shadowMap, shadowCoord.xy + o * toMap ).r );
			}
			shadow = lit / 12.0;
		}
		#endif
		return mix( 1.0, shadow, shadowIntensity * sBuilt * sFar );
	}
`,Mp=(()=>{let e=ec.shadowmap_pars_fragment,t=e.lastIndexOf(`float getShadow(`),n=e.search(/#endif\s*#if NUM_SUN_LIGHT_SHADOWS > 0\s*float getSunShadow/);return t<0||n<t?(console.warn(`soft sun: three has changed its shadow code; using its own`),null):e.slice(0,t)+jp+`
`+e.slice(n)})();kp.test(ec.shadowmap_pars_fragment)||console.warn(`shadow filter: three has changed its shadow code; using its own`);var Np=`
  {
    float px_ = max(fwidth(vWp.x), fwidth(vWp.z)), far_ = smoothstep(0.007, 0.022, px_);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.70, 0.645, 0.565), far_ * 0.90);
    sEven = far_ * 0.88;
  }
`,Pp=e=>{let t=ec,n=e=>e.replace(`varying vec2 vLightMapUv;`,`centroid varying vec2 vLightMapUv;`),r=e=>e.replace(`varying vec3 vNormal;`,`centroid varying vec3 vNormal;`);e.vertexShader=e.vertexShader.replace(`#include <uv_pars_vertex>`,n(t.uv_pars_vertex)).replace(`#include <normal_pars_vertex>`,r(t.normal_pars_vertex)),e.fragmentShader=e.fragmentShader.replace(`#include <uv_pars_fragment>`,n(t.uv_pars_fragment)).replace(`#include <normal_pars_fragment>`,r(t.normal_pars_fragment))};function Fp(e,{lightMap:t,lampMap:n,skyHue:r=null,lampHue:i=null,pattern:a=null,name:o=``,bounce:s=!1,figure:c=!1,spill:l=!1,leaves:u=!1,rooms:d=null,roomMaps:f=null}={}){let p=rp.has(o),m=u&&wp.has(o),h=new Eo({color:e,lightMap:t,side:p?2:0});h.name=o,Ep.soft&&!p&&(h.shadowSide=0);let g=tp[o]||[0,1],_=np[o]||0,v=Ep.fine,y=!!(r&&i),b=a===`DOOR`,x=o.startsWith(`sec_`),S=sp[a]||[];return h.onBeforeCompile=e=>{e.uniforms.lampMap={value:n},y&&(e.uniforms.skyHue={value:r},e.uniforms.lampHue={value:i}),e.uniforms.uSkyTint=$.sky,e.uniforms.uLampTint=$.lamp,e.uniforms.uRoomBox=$.roomBox,e.uniforms.uRoomLamp=$.roomLamp,e.uniforms.uPool=$.pool,e.uniforms.uGlossLight=$.glossLight,c&&(e.uniforms.uFigLight=$.figLight),e.uniforms.uGloss={value:new q(g[0],g[1])},e.uniforms.uLeaf={value:+!!p},e.uniforms.uKind={value:Zf[o]||0},S.forEach((t,n)=>{e.uniforms[n?`uSkin2`:`uSkin`]=$.skins[t]}),u&&(e.uniforms.uLeafLight=$.leaf,e.uniforms.uLeafLamp=$.leafLamp,e.uniforms.uBounceTint=$.bounceTint),e.uniforms.uTvA=$.tvA,e.uniforms.uTvB=$.tvB,e.uniforms.uLogo=$.logo,e.uniforms.uScreensOn=$.screensOn,e.uniforms.uTime=$.time,e.uniforms.uCloud=$.cloud,e.uniforms.uIntro=$.intro,e.uniforms.uLag={value:Tp(o)},e.uniforms.uOpen=$.open,e.uniforms.uSite=$.site,e.uniforms.uHung=$.hung,e.uniforms.uBelt=$.belt,e.uniforms.uTurn=$.turn,e.uniforms.uSunDisc=$.sunDisc,e.uniforms.uOriginal=$.original,d&&mp(e,d,f),m&&(e.uniforms.uLeafIn=$.leafIn),_&&(e.uniforms.uBare={value:_}),l&&(e.uniforms.uSpill=$.spill,e.uniforms.uSpillGain=$.spillGain),s&&(e.uniforms.uBounceK={value:op.test(o)?.42:1},e.uniforms.uBounceA=$.bounceA,e.uniforms.uBounceB=$.bounceB,e.uniforms.uBounceMix=$.bounceMix,e.uniforms.uBounceTint=$.bounceTint),Pp(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uLeaf;
uniform float uTime;
varying vec3 vWp;
varying vec3 vWn;
`+(b?`varying vec4 vLp;
`:``)+(u?`attribute vec4 aLit;
varying vec4 vLit;
varying vec2 vLeaf;
`:``)+(m?`attribute vec2 aIn;
varying vec2 vIn;
`:``)+xp).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(u?`vLit = aLit; vLeaf = vec2(uv.x, 1.0 - uv.y);
`:``)+(m?`vIn = vec2(aIn.x, 1.0 - aIn.y);
`:``)+(b?`vLp = vec4(position, floor(modelMatrix[3].x * 7.0));
`:``)+bp+Sp+`
        #ifdef USE_INSTANCING
          vWp = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
        #else
          vWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal);
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
#define LIT
#define SUN_TAPS 6
#define SUN_RANGE `+(Dp.far-Dp.near).toFixed(1)+`
#define SUN_TEXEL `+(2*Dp.halfW/Dp.size).toFixed(5)+`
`+(v?`#define FINE
`:``)+(s?`#define BOUNCE
uniform float uBounceK;
`:``)+(c?`#define FIGURE
`:``)+(y?`#define SPLIT
`:``)+(S.length?`#define SKIN
`:``)+(S.length>1?`#define SKIN2
`:``)+(u?`#define LEAVES
uniform vec4 uLeafLight;
uniform vec2 uLeafLamp;
`:``)+(m?`#define LEAF_IN
uniform vec2 uLeafIn;
varying vec2 vIn;
`:``)+(_?`#define BARE
uniform float uBare;
`:``)+(l?`#define SPILL
uniform vec4 uSpill[6];
uniform float uSpillGain;
`:``)+(o===`ground`?`#define GROUND
`:``)+(b?`varying vec4 vLp;
`:``)+yp+(d?`#define ROOMS
#define ROOM_`+d.toUpperCase()+`
`:``)+hp+`float sRoom = 0.0;
`+xp+`uniform vec2 uOpen;
uniform vec4 uSite;
float sBuilt = 1.0;
float sFar = 1.0;
float sNear = 0.0;
float sEven = 0.0;
`+Kf).replace(`#include <lights_lambert_pars_fragment>`,Op).replace(`#include <shadowmap_pars_fragment>`,Ep.soft?Mp:Ap).replace(`#include <dithering_fragment>`,Ep.packed?`gl_FragColor.rgb *= 1.0 + ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) * vec3( 0.0156, 0.0156, 0.0312 );`:``).replace(`#include <color_fragment>`,Cp+`if (uIntro < 1.0) sBuilt = smoothstep(0.0, 1.0, introAt(vWp.x));
#ifdef GROUND
{ vec2 off = max(max(uSite.xy - vWp.xz, vWp.xz - uSite.zw), vec2(0.0)); sFar = 1.0 - smoothstep(0.30, 2.6, length(off)); sNear = length(off); }
#endif
#include <color_fragment>
#ifdef GROUND
diffuseColor.rgb *= 1.0 - 0.36 * exp(-sNear / 0.045) - 0.13 * exp(-sNear / 0.50);
#endif
`+qf+(d===`tall`?`sRoom = 1.0;
`:d?`sRoom = roomAt(vWp + normalize(vWn) * 0.04);
`:``)+(a?Yf[a]:``)+(x?Np:``)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>`+(u?`
normal = normalize(vNormal);`:``)).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal + (viewMatrix * vec4(sTilt, 0.0)).xyz);`).replace(`#include <aomap_fragment>`,x?`#include <aomap_fragment>
        #if NUM_DIR_LIGHTS > 0
        if (sEven > 0.0) reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, saturate(dot(normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), directionalLights[0].direction)) * directionalLights[0].color * BRDF_Lambert(diffuseColor.rgb), sEven);
        #endif`:`#include <aomap_fragment>`).replace(`#include <envmap_fragment>`,`#include <envmap_fragment>
        {
          // (a bevel narrower than a pixel shows its shine on some pixels and not the next, which is a dotted line: it is held back there)
          float held = 1.0 - smoothstep(0.25, 0.75, length(fwidth(normal)));
          float gs = pow(max(dot(normal, normalize(vec3(-0.42, 0.68, 1.6))), 0.0), uGloss.y) + 0.22 * pow(1.0 - clamp(normal.z, 0.0, 1.0), 3.0);
          #ifdef BARE
            // the room as a polished thing sees it: a pale ceiling with the light coming from one side, a dark line where
            // the walls meet the floor, and the floor. It is as bright as the light that falls here.
            vec3 mr = reflect(-normalize((vec4(geometryViewDir, 0.0) * viewMatrix).xyz), normalize((vec4(normal, 0.0) * viewMatrix).xyz));
            float room = mix(0.36, 0.88, smoothstep(-0.95, -0.15, mr.y)) - 0.52 * exp(-pow((mr.y - 0.10) / 0.17, 2.0)) + 0.62 * smoothstep(0.22, 0.70, mr.y)
              + 1.5 * smoothstep(0.80, 0.985, dot(mr, normalize(vec3(-0.62, 0.52, 0.58)))) + 0.20 * dot(normalize(mr.xz + 1e-4), vec2(-0.72, 0.69));
            outgoingLight = mix(outgoingLight, (reflectedLight.directDiffuse * 0.75 + reflectedLight.indirectDiffuse * 1.15) * max(room, 0.06) * vec3(1.26, 1.22, 1.16), uBare);
          #endif
          outgoingLight += (reflectedLight.directSpecular + uGlossLight * gs * uGloss.x * sGloss) * held;
          outgoingLight += (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * pow(1.0 - clamp(normal.z, 0.0, 1.0), 2.2) * 0.55 * sSheen;
          #ifdef ROOMS
          // GLAZE: what a glazed tile mirrors. The ray that leaves it is followed to the floor, or to the shop front, where
          // it meets the sky through a window or the dim side of the wall.
          if (sGlaze * sRoom > 0.0) {
            vec3 gv = normalize((vec4(geometryViewDir, 0.0) * viewMatrix).xyz), gn = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
            vec3 gr = reflect(-gv, gn);
            float fr = 0.045 + 0.955 * pow(1.0 - clamp(dot(gv, gn), 0.0, 1.0), 5.0);
            outgoingLight += glazeSees(vWp, gr) * fr * sGlaze * sRoom;
          }
          #endif
        }`).replace(`#include <lights_fragment_maps>`,ec.lights_fragment_maps.replace(`vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;`,`#ifdef SPLIT
            vec3 skyTexel = lightOf(lightMapTexel.r) * texture2D(skyHue, vLightMapUv).rgb;
            vec3 lampTexel = lightOf(texture2D(lampMap, vLightMapUv).r) * texture2D(lampHue, vLightMapUv).rgb;
          #else
            vec3 skyTexel = lightMapTexel.rgb, lampTexel = texture2D(lampMap, vLightMapUv).rgb;
          #endif
          #ifdef LEAVES
            // a leaf carries what the bake found at its own corners (bake.py), as roots; the lamps' share is brought down as the maps' was
            skyTexel = vec3(vLit.r * vLit.r * uLeafLight.x);
            float leafLamp = vLit.g * vLit.g * uLeafLight.y;
            lampTexel = vec3(leafLamp / (1.0 + leafLamp * uLeafLamp.x / uLeafLamp.y));
          #endif
          // floor that nothing stands on yet is lit as open floor: no shade from walls that have still to go up
          if (sBuilt < 1.0 && vY0 > -0.03) { skyTexel = mix(max(skyTexel, vec3(uOpen.x)), skyTexel, sBuilt); lampTexel = mix(max(lampTexel, vec3(uOpen.y)), lampTexel, sBuilt); }
          // lamp light off oak, off a red coat, off a tan wall: baked true it left every white room peach
          lampTexel = mix(vec3(dot(lampTexel, vec3(0.2126, 0.7152, 0.0722))), lampTexel, 0.45);
          vec3 lightMapIrradiance = skyTexel * uSkyTint + lampTexel * uLampTint * roomLamp() * lampPools();
          #ifdef BOUNCE
            // the bounce carries the colour of what it came off, and at twice its true strength the oak's orange ran into
            // every white and floor; so it keeps a little over half its colour
            vec3 bnc = mix(texture2D(uBounceA, vLightMapUv).rgb, texture2D(uBounceB, vLightMapUv).rgb, uBounceMix);
            bnc = mix(vec3(dot(bnc, vec3(0.2126, 0.7152, 0.0722))), bnc, 0.42);
            lightMapIrradiance += bnc * uBounceTint * uBounceK * sBuilt;
          #endif
          #ifdef LEAVES
            lightMapIrradiance += vLit.b * vLit.b * uLeafLight.z * vec3(1.02, 1.0, 0.94) * uBounceTint * sBuilt;
          #endif
          #ifndef FIGURE
            // A wall turned from the sun in a lit room is never as dim as the bake leaves the back of a small one: the
            // ceiling and the floor fill it. So a face that stands upright is given at least that much light (and one
            // that already has more is left alone).
            lightMapIrradiance = max(lightMapIrradiance, uSkyTint * 0.15 * (1.0 - abs(normalize(vWn).y)) * sBuilt);
          #endif
          if (sEven > 0.0) lightMapIrradiance = mix(lightMapIrradiance, uSkyTint * uOpen.x * 1.05 + uLampTint * uOpen.y * 0.7, sEven);       // (the cut tops, from far off: see SECTION_FAR)
          #ifdef ROOMS
          if (sRoom > 0.0) {
            // the same surface with the ceiling on: the room's lamps, the day through its windows, the sun off its floor
            #ifdef ROOM_PROBE
              // (what moves has no light baked on it: it reads the light at chest height, a little way out from the face it is on)
              vec2 rmUv = (vWp.xz + normalize(vWn).xz * 0.30 - uProbe.xy) / uProbe.zw;
            #else
              vec2 rmUv = vLightMapUv;
            #endif
            vec3 inside = texture2D(uRmLamp, rmUv).rgb * uInLamp + texture2D(uRmDay, rmUv).rgb * uInDay + texture2D(uRmSun, rmUv).rgb * uInSun;
            #ifdef LEAF_IN
              // (this one was baked where it stands, so its own top is lit by the lamps over it and its underside is not)
              inside = uInLamp * 1.25 * vIn.x * vIn.x * uLeafIn.x + uInDay * vIn.y * vIn.y * uLeafIn.y + texture2D(uRmSun, rmUv).rgb * uInSun * (0.3 + vIn.y);
            #elif defined(LEAVES)
              inside *= 0.45 + 0.75 * smoothstep(0.0, 0.62, vLit.r);          // a leaf in the thick of its plant is in the shade of the rest
            #endif
            // An eye in the room opens to it: the corners come up and the pools under the lamps are held back, by the same
            // rule a photographer's film has. (Straight from the bake a lit wall is five times as bright as the one beside it.)
            float inL = dot(inside, vec3(0.2126, 0.7152, 0.0722));
            inside = mix(vec3(inL), inside, 0.60);                    // light that has been round a small cream room comes back butter yellow, and an eye that is in there does not see it so
            inside *= uInTone.x * pow(max(inL, 0.002), uInTone.y);
            // (what a raised wall or a cupboard stands on is black in the bake, and bare to the eye whenever that is not up)
            lightMapIrradiance = mix(lightMapIrradiance, max(inside, lightMapIrradiance * 0.24), sRoom);
          }
          #endif
          #ifdef FIGURE
            // A figure has no baked light of its own. It is lit as a small painted figure is: the sky from above, and one
            // key light from the viewer's left that leaves a clean line between its lit side and its shaded one. What
            // turns away from both is not left flat: the floor throws a little warm light back up under a chin and a
            // sleeve. Its edges are left alone (a light on them from behind made a solid figure look like glass).
            vec3 fn = normalize(vWn);
            float fRim = pow(1.0 - clamp(normal.z, 0.0, 1.0), 2.6) * smoothstep(-0.1, 0.7, dot(normal, vec3(0.78, 0.62, 0.0)));
            float fKey = smoothstep(-0.10, 0.22, dot(fn, normalize(vec3(-0.5, 0.45, 0.6))));
            lightMapIrradiance *= 0.67 + 0.24 * clamp(fn.y * 0.5 + 0.5, 0.0, 1.0) + 0.29 * fKey
              + uFigLight.x * fRim + uFigLight.y * max(-fn.y, 0.0) * vec3(1.0, 0.9, 0.76);
          #endif
          #ifdef SPILL
            // After dark the lit rooms throw their light out through the glass onto the ground in front of it: a patch
            // that widens as it goes out and is gone in a few metres.
            if (uSpillGain > 0.0 && vWn.y > 0.5) {
              float thrown = 0.0;
              for (int i = 0; i < 6; i++) {
                vec4 w = uSpill[i];
                float away = (vWp.x - w.x) * w.w;
                if (away <= 0.0) continue;
                float wide = 0.10 + away * 0.45;
                thrown += smoothstep(w.y - wide, w.y + 0.08, vWp.z) * (1.0 - smoothstep(w.z - 0.08, w.z + wide, vWp.z)) * exp(-away * 0.62) * smoothstep(0.02, 0.3, away);
              }
              lightMapIrradiance += uLampTint * thrown * uSpillGain * sBuilt;
            }
          #endif
          lightMapIrradiance *= PI;`))},h.customProgramCacheKey=()=>`lit:`+(d?d+`:`:``)+(a||`plain`)+(v?`:fine`:``)+(s?`:bounce`:``)+(c?`:figure`:``)+(y?`:split`:``)+(l?`:spill`:``)+(o.startsWith(`sec_`)?`:sec`:``)+(u?`:leaves`:``)+(m?`:inner`:``)+(_?`:bare`:``),h}function Ip(e,t,n=1e9){let r=Qf[e],i=rp.has(e);return new So({side:i?2:0,toneMapped:!1,uniforms:{uId:{value:(t%64+(i?64:0))/255},uLeaf:{value:+!!i},uCut:{value:n},uDeep:{value:e.startsWith(`sec_`)?.09:.006},uTime:$.time,uIntro:$.intro,uLag:{value:Tp(e)},uHung:$.hung,uOriginal:$.original},vertexShader:`
      uniform float uLeaf; uniform float uTime;
      varying vec3 vWp; varying vec3 vWn; varying vec3 vVn;
      ${xp}
      void main() {
        vec3 transformed = position;
        ${bp}
        ${Sp}
        #ifdef USE_INSTANCING
          mat4 toWorld = modelMatrix * instanceMatrix;
        #else
          mat4 toWorld = modelMatrix;
        #endif
        vec4 wp = toWorld * vec4(transformed, 1.0);
        vWp = wp.xyz; vWn = normalize(mat3(toWorld) * normal); vVn = mat3(viewMatrix) * vWn;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform float uId; uniform float uLeaf; uniform float uCut; uniform float uDeep; uniform float uTime;
      varying vec3 vWp; varying vec3 vWn; varying vec3 vVn;
      ${xp}
      ${Kf}
      ${Af}
      void main() {
        ${Cp}
        vec4 diffuseColor = vec4(1.0); vec3 totalEmissiveRadiance = vec3(0.0);
        ${qf}
        ${r&&!$f.has(r)?Yf[r]:``}
        vec3 n = normalize(vVn) * (gl_FrontFacing ? 1.0 : -1.0);
        float cut = step(abs(vWp.y - uCut), uDeep) * step(0.9, vWn.y) * (1.0 - uLeaf);
        gl_FragColor = vec4(octEncode(n), jointInk, uId + cut * (128.0 / 255.0));
      }`})}function Lp(e){let t=[],n=[],r=(e,r,i,a,o,s=1)=>{t.push(e,o,-r,i,o,-a),n.push(s,s)},{cut:a}=e.meta,o=.09,s=.004,c=(t,n,r)=>e.walls.some(e=>e!==r&&t>e[0]-s&&t<e[2]+s&&n>e[1]-s&&n<e[3]+s);for(let t of e.walls){let[e,n,i,s]=t;for(let[l,u,d,f]of[[e,n,i,n],[i,n,i,s],[i,s,e,s],[e,s,e,n]]){if(c((l+d)/2,(u+f)/2,t))continue;let e=Math.hypot(d-l,f-u),n=(d-l)/e,i=(f-u)/e,s=c(l-n*o,u-i*o,null)?0:o,p=c(d+n*o,f+i*o,null)?0:o;for(let e of[a,.006])r(l-n*s,u-i*s,d+n*p,f+i*p,e)}}for(let t of e.doors){let[e,n]=t.hinge,a=e=>i(t.closed+t.swing*86*(e/16));for(let i=0;i<16;i++)r(e+t.w*Math.cos(a(i)),n+t.w*Math.sin(a(i)),e+t.w*Math.cos(a(i+1)),n+t.w*Math.sin(a(i+1)),.008,.9)}for(let t of e.glass)for(let e of[a,.006])r(t.x0,t.y0,t.x1,t.y0,e),r(t.x1,t.y0,t.x1,t.y1,e),r(t.x1,t.y1,t.x0,t.y1,e),r(t.x0,t.y1,t.x0,t.y0,e);let l=new Gr;l.setAttribute(`position`,new Nr(t,3)),l.setAttribute(`aInk`,new Nr(n,1));let u=new ua(l,new So({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uBias:{value:5e-4},uIntro:$.intro,uLag:{value:0}},vertexShader:`
      attribute float aInk; uniform float uBias; varying float vInk;
      ${xp}
      void main() {
        vInk = aInk;
        vec3 transformed = position;
        ${Sp}
        gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0); gl_Position.z -= uBias * gl_Position.w;
      }`,fragmentShader:`varying float vInk; void main() { gl_FragColor = vec4(0.0, 0.0, vInk, 0.0); }`}));return u.visible=!1,u.frustumCulled=!1,u.renderOrder=9,u}function Rp(e){let t=new Ni(new Uint8Array([e*255,e*255,e*255,255]),1,1);return t.needsUpdate=!0,t}async function zp(e,t){let n=e=>e.byteLength>12&&new DataView(e).getUint32(0,!0)===0x46546c67,r=await fetch(e+t+`.glb`).catch(()=>null);if(r&&r.ok){let e=await r.arrayBuffer();if(n(e))return e}let i=await fetch(e+t+`.glb.json`).then(e=>e.json()),a=atob(i.glb),o=new Uint8Array(a.length);for(let e=0;e<a.length;e++)o[e]=a.charCodeAt(e);return o.buffer}function Bp(){try{return new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0]))instanceof WebAssembly.Module}catch{return!1}}async function Vp(e,t=`clinic`){let n=await zp(e,t);for(let t of Bp()?[`wasm`,`js`]:[`js`]){let r=new bf;t===`js`&&(r.decoderConfig={type:t});let i;try{let a=new md().setDRACOLoader(r).parseAsync(n.slice(0),e);if(t===`js`)return await a;let o=new Promise((e,t)=>{i=setTimeout(()=>t(Error(`the decoder did not answer`)),9e3)});return await Promise.race([a,o])}catch(e){if(t===`js`)throw e;console.warn(`Mesh decoder: trying the script build.`,e)}finally{clearTimeout(i),r.dispose()}}}var Hp=[[u(0,0),[.02,.032,.03],[1,.6,.4],0,-10,1],[u(6,50),[.024,.036,.04],[1,.6,.4],0,-4,1],[u(7,25),[.31,.31,.37],[1,.66,.52],1,4,1.2],[u(8,10),[.73,.73,.75],[1,.82,.64],2.1,15,1.12],[u(10,0),[.84,.86,.88],[1,.95,.87],2.7,34,1],[u(12,30),[.86,.88,.9],[1,.975,.935],2.9,46,1],[u(15,0),[.84,.85,.86],[1,.89,.74],2.6,30,1.03],[u(16,20),[.72,.745,.79],[1,.79,.59],2.3,14,1.2],[u(17,0),[.41,.475,.54],[1,.76,.56],.95,5,1.32],[u(17,30),[.108,.176,.25],[1,.45,.28],0,-3,1.1],[u(18,15),[.034,.062,.08],[1,.6,.4],0,-8,1.06],[u(24,0),[.02,.039,.045],[1,.6,.4],0,-10,1.04]],Up=u(7,15),Wp=u(17,20),Gp={i:.34,azim:-64,elev:26,color:[.54,.75,.86]},Kp={lamp:.62,day:1.5,bounce:1.6,sun:1.2,sky:5,gain:1.17,lift:.22},qp=1.32,Jp=.62,Yp=.1,Xp=2.8,Zp=[.82,.5];function Qp(n,i={sky:[0,0,0],sun:[0,0,0],sunI:0,elev:0,azim:0,night:0,exposure:1}){n=(n%1440+1440)%1440;let a=0;for(;a<Hp.length-2&&n>Hp[a+1][0];)a++;let o=Hp[a],s=Hp[a+1],c=r(o[0],s[0],n),l=(e,n,r)=>(e[0]=t(n[0],r[0],c),e[1]=t(n[1],r[1],c),e[2]=t(n[2],r[2],c),e),u=t(o[3],s[3],c)*qp,d=l(i.sky,o[1],s[1]),f=e(u/2,0,1),p=t(1,Jp,f),m=Yp*f;return d[0]*=p*(1-m),d[1]*=p*(1-m*.35),d[2]*=p*(1+m*.6),l(i.sun,o[2],s[2]),i.sunI=u,i.elev=t(o[4],s[4],c),i.exposure=t(o[5],s[5],c),i.azim=t(-18,-162,e((n-Up)/(Wp-Up),0,1)),i.night=1-r(.12,.62,o[1][1]*(1-c)+s[1][1]*c),i}var $p=Math.PI/4,em={x:0,v:0},tm=40;function nm(e,t,n,r,i){let a=2/r,o=a*i,s=1/(1+o+.48*o*o+.235*o*o*o),c=e-t,l=(n+a*c)*i;return em.x=t+(c+l)*s,em.v=(n-a*l)*s,em}var rm=new Float32Array(288),im=0,am=(e,t,n)=>{im<96&&(rm[im*3]=e,rm[im*3+1]=t,rm[im*3+2]=n,im++)},om=(e,t,n,r,i,a)=>{am(e,t,i),am(e,t,a),am(e,r,i),am(e,r,a),am(n,t,i),am(n,t,a),am(n,r,i),am(n,r,a)},sm=i(20),cm=i(72),lm=i(11),um=i(25),dm=i(.35),fm=9.5,pm=e=>Math.exp(t(Math.log(lm),Math.log(um),r(0,1,Math.log(Math.max(e,1))/Math.log(2.6)))),mm=0,hm=1,gm=2,_m=3,vm={az:i(222),el:i(25)},ym=class{constructor(e,t,n,r){this.camera=e,this.dom=t,this.plan=n,this.embed=r.embed,this.az=this.gAz=i(225),this.el=this.gEl=i(38),this.ppm=this.gPpm=30,this.fit=30,this.target=new J,this.gTarget=new J,this.view={w:1,h:1,dist:90,near:1,far:300,flat:!0},this.w=1,this.h=1,this.pad={t:.1,r:.04,b:.14,l:.04},this.focusPad={t:.16,r:.1,b:.2,l:.1},this.frontPad={t:.05,r:.03,b:.05,l:.03},this.padAt=null,this.hold=mm,this.focusRoom=null,this.moved=0,this.userMoved=!1,this.notes=null,this.held=!1,this.off={z:0,x:0,y:0},this.input={x:0,y:0,turn:0,tilt:0,zoom:0},this.vel={x:0,y:0,turn:0,tilt:0,zoom:0},this.moving=!0,this.keys=!1,this.stamp=0,this.seen=new Float64Array(8),this.flat=0,this.gFlat=0,this.dist=90,this.axes={dir:new J,right:new J,up:new J},this.fitWhole={ppm:1,target:new J},this.fitRoom={ppm:1,target:new J},this.fitOut={ppm:1,target:new J,fit:1},this.bind()}site(e=this.gAz){let{W:n,D:a,tall:o=2.1}=this.plan.meta,s=.4,c=this.notes,l=r(-.2,.2,Math.cos(e)),u=r(-.2,.2,Math.sin(e)),d=c?Math.max(s,c.short):s,f=c?Math.max(s,c.long):s,p=c?Math.max(s,c.far):s;im=0,om(-t(d,s,l),-t(f,p,u),n+t(s,d,l),a+t(p,f,u),0,1.3),this.gFlat||(am(0,a,3.62),am(5.07,a,3.62),am(n,a,2.95),am(n,0,2.95),am(0,0,2.95));let m=this.plan.meta.site;m?om(m[0],m[1],m[2],m[3],m[4],-.07):(am(-2.74,-1.38,-.2),am(-2.74,a+1.38,-.2));let h=this.plan.doors;for(let e=0;e<h.length;e++){let t=h[e];if(!t.tall)continue;let r=t.hinge[0],a=t.hinge[1],s=i(t.closed),c=i(t.closed+t.swing*86);am(r,a,o+.1),am(r+t.w*Math.cos(s),a+t.w*Math.sin(s),o+.1),am(r+t.w*Math.cos(c),a+t.w*Math.sin(c),t.auto===!1?0:o+.1),r>n&&(am(r+1.64,a-.38,-.2),am(r+1.64,a+t.w+.38,-.2))}}padFor(e=this.gAz){return this.padAt?this.padAt(e):this.pad}reframe(){this.held=!1}ground(e,t,n=0){let r=this.dom.getBoundingClientRect(),i=(e-r.left)/r.width*2-1,a=-((t-r.top)/r.height)*2+1,o=new J(i,a,-1).unproject(this.camera),s=new J(i,a,.5).unproject(this.camera).sub(o).normalize(),c=(n-o.y)/Math.min(s.y,-.02);return[o.x+s.x*c,-(o.z+s.z*c)]}distFor(e,n){if(this.flat>.999)return 90;let r=Math.exp(t(Math.log(pm(e/n)),Math.log(dm),this.flat)),a=Math.min(this.w,this.h)/2/e,o=this.h/2/e;return Math.max(a/Math.tan(r/2),o/Math.tan(i(15)),fm)}basis(e=this.gAz,t=this.gEl){let{dir:n,right:r,up:i}=this.axes;return n.set(Math.cos(e)*Math.cos(t),Math.sin(t),-Math.sin(e)*Math.cos(t)),r.set(0,1,0).cross(n).normalize(),i.copy(n).cross(r).normalize(),this.axes}frame(e,t,n,r,i,a=0){let{dir:o,right:s,up:c}=this.basis(e,t),l=this.w*(1-n.l-n.r),u=this.h*(1-n.t-n.b),d=(n.l-n.r)*this.w/2,f=(n.b-n.t)*this.h/2,p=0,m=0,h=0;for(let e=0;e<(this.flat>.999?1:7);e++){let e=h?this.distFor(h,a||h):1e6,t=h||1,n=1/0,i=-1/0,g=1/0,_=-1/0;for(let r=0;r<im;r++){let a=rm[r*3]-p,l=rm[r*3+2],u=-rm[r*3+1]-m,d=e/Math.max(e-(a*o.x+l*o.y+u*o.z),e*.05)*t,f=(a*s.x+l*s.y+u*s.z)*d,h=(a*c.x+l*c.y+u*c.z)*d;f<n&&(n=f),f>i&&(i=f),h<g&&(g=h),h>_&&(_=h)}let v=Math.min(l/(i-n),u/(_-g)),y=Math.min(t*v,r),b=y/t,x=((n+i)/2*b-d)/y,S=((g+_)/2*b-f)/y,C=-(s.y*x+c.y*S)/o.y;p+=s.x*x+c.x*S+o.x*C,m+=s.z*x+c.z*S+o.z*C,h=y}return i.ppm=h,i.target.set(p,0,m),i}fitAt(e=this.gAz,t=this.gEl){let n=this.fitOut;this.site(e);let r=this.frame(e,t,this.padFor(e),1/0,this.fitWhole);if(n.fit=r.ppm,this.hold===mm||this.hold===gm)return n.ppm=r.ppm,n.target.copy(r.target),n;if(this.hold===_m){im=0,om(0,0,5.2,this.plan.meta.D,0,.9),am(0,this.plan.meta.D,3.45),am(5.2,this.plan.meta.D,3.45),am(4.32,0,3.3);let i=this.frame(e,t,this.frontPad,r.ppm*5,this.fitRoom,r.ppm);return n.ppm=i.ppm,n.target.copy(i.target),n}let i=this.focusRoom.poly,a=this.gFlat?.9:.35,o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e=0;e<i.length;e++){let t=i[e];t[0]<o&&(o=t[0]),t[0]>s&&(s=t[0]),t[1]<c&&(c=t[1]),t[1]>l&&(l=t[1])}im=0,om(o-a,c-a,s+a,l+a,0,this.gFlat?1.4:2.5);let u=this.frame(e,t,this.focusPad,r.ppm*4.2,this.fitRoom,r.ppm);return n.ppm=u.ppm,n.target.copy(u.target),n}home(e=!1){if(this.hold===_m&&!e){this.fit=this.fitAt().fit,this.reframe();return}let n=this.w/this.h;this.homeAz=i(t(189,225,r(.7,1.25,n))),(!this.userMoved||e)&&(this.gAz=this.unwrap(this.homeAz),this.gEl=i(t(48,38,r(.7,1.25,n))),this.holdOn(mm)),e&&(this.az=this.gAz,this.el=this.gEl,this.vAz=this.vEl=0,this.off.z=this.off.x=this.off.y=0,this.held=!0),this.fit=this.fitAt().fit}intro(){this.az=this.gAz-.3,this.el=this.gEl+.08,this.vAz=this.vEl=0,this.off.z=Math.log(.84),this.held=!0}unwrap(e){return this.az+((e-this.az+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}reset(){this.userMoved=!1,this.holdOn(mm),this.home(),this.reframe()}turn(e){let t=this.gAz/$p,n=e<0?Math.floor(t+1e-4)+1:Math.ceil(t-1e-4)-1;Math.abs(n-t)<.3&&(n-=e),this.gAz=n*$p,this.userMoved=!0,this.settle=0}rest(e){let t=Math.round(e/$p)*$p;if(this.homeAz!==void 0){let n=e+Math.atan2(Math.sin(this.homeAz-e),Math.cos(this.homeAz-e));Math.abs(n-e)<Math.abs(t-e)&&(t=n)}return Math.abs(t-e)<i(7)?t:e}coast(){let e=this.vel.turn;this.vel.turn=0,this.gAz=this.rest(this.gAz+e*i(85)/12)}front(e=!1){if(this.gAz=this.unwrap(vm.az),this.gEl=vm.el,this.userMoved=!1,this.holdOn(_m),this.reframe(),e){this.az=this.gAz,this.el=this.gEl,this.vAz=this.vEl=0;let e=this.fitAt();this.ppm=e.ppm,this.target.copy(e.target),this.off.z=this.off.x=this.off.y=0,this.held=!0}}get atFront(){return this.hold===_m}focus(e){e&&(!this.gFlat&&(e.id===`waiting`||e.id===`reception`)?this.front():(this.holdOn(hm,e),this.userMoved=!0,this.reframe(),this.gFlat||(this.gEl=Math.min(this.gEl,i(31)))))}holdOn(e,t=null){this.hold=e,this.focusRoom=e===hm?t:null}release(){this.holdOn(gm)}resize(e,t){this.w=e,this.h=t,this.home(!this.sized),this.sized=!0}bind(){let n=this.dom,r=new Map,i=null,a=0,o=0,s=0,c=0,l=null,u=[0,0],d=0,f=0,p=()=>[...r.values()],m=()=>{let[e,t]=p();return Math.hypot(e.x-t.x,e.y-t.y)},h=()=>{let[e,t]=p();return{x:(e.x+t.x)/2,y:(e.y+t.y)/2}},g=()=>{let[e,t]=p();return Math.atan2(t.y-e.y,t.x-e.x)};n.addEventListener(`pointerdown`,e=>{r.set(e.pointerId,{x:e.clientX,y:e.clientY}),c=e.button+(e.shiftKey?2:0),this.moved=0,this.dragging=!0,this.settle=0,l=null,u=[0,0],d=0,f=performance.now(),r.size===1&&(i={x:e.clientX,y:e.clientY},e.pointerType===`mouse`&&n.setPointerCapture(e.pointerId)),r.size===2&&(a=m(),o=g(),s=0,i=h())}),n.addEventListener(`pointermove`,n=>{if(r.has(n.pointerId)){if(r.set(n.pointerId,{x:n.clientX,y:n.clientY}),r.size===1){let r=n.clientX-i.x,a=n.clientY-i.y;if(i={x:n.clientX,y:n.clientY},this.moved+=Math.abs(r)+Math.abs(a),this.moved<4)return;if(this.userMoved=!0,c>=2){this.pan(r,a);return}if(u[0]+=Math.abs(r),u[1]+=Math.abs(a),!l&&u[0]+u[1]>10&&(l=u[1]>u[0]*1.7&&!(this.embed&&n.pointerType!==`mouse`)?`tilt`:`turn`),l===`tilt`)this.gEl=e(this.gEl+a*.0034,sm,cm);else{let n=-r*.005,i=performance.now(),a=Math.max(i-f,4);this.gAz+=n,f=i,d=t(d,n/a,e(a/70,.15,1))}}else if(r.size===2){let e=m(),t=h(),n=g();this.zoomAt(t.x,t.y,e/(a||e)),this.pan(t.x-i.x,t.y-i.y);let r=Math.atan2(Math.sin(n-o),Math.cos(n-o));s+=r,Math.abs(s)>.17&&!this.embed&&this.turnAbout(t.x,t.y,r),a=e,o=n,i=t,this.moved+=10,this.userMoved=!0}}});let _=t=>{let n=r.size;if(r.delete(t.pointerId),r.size===1&&(i={...p()[0]}),!r.size&&(this.dragging=!1,n===1&&c<2&&l===`turn`)){let t=performance.now()-f<90?e(d*150,-.5,.5):0;this.gAz=this.rest(this.gAz+t)}};n.addEventListener(`pointerup`,_),n.addEventListener(`pointercancel`,_),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`wheel`,e=>{(!this.embed||e.ctrlKey||e.metaKey)&&(e.preventDefault(),this.zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016))),this.userMoved=!0,this.settle=0)},{passive:!1})}pan(e,t){let{right:n,dir:r}=this.basis(),i=new J(-r.x,0,-r.z).normalize();this.gTarget.addScaledVector(n,-e/this.gPpm).addScaledVector(i,t/this.gPpm/Math.sin(this.gEl)),this.clampTarget(),this.release()}zoomAt(t,n,r){let i=this.ground(t,n),a=e(this.gPpm*r,this.fit*.75,this.fit*7),o=1-this.gPpm/a;this.gTarget.x+=(i[0]-this.gTarget.x)*o,this.gTarget.z+=(-i[1]-this.gTarget.z)*o,this.gPpm=a,this.clampTarget(),this.release()}turnAbout(e,t,n){let[r,i]=this.ground(e,t),a=this.gTarget.x-r,o=-this.gTarget.z-i,s=Math.cos(n),c=Math.sin(n);this.gTarget.set(r+a*s-o*c,0,-(i+a*c+o*s)),this.gAz+=n,this.clampTarget()}clampTarget(){let{W:t,D:n}=this.plan.meta,r=1.2;this.gTarget.x=e(this.gTarget.x,-1.2,t+r),this.gTarget.z=e(this.gTarget.z,-n-r,r)}drive(t){let n=this.input,r=this.vel,o=!1;for(let e in r)r[e]=a(r[e],n[e],n[e]?9:12,t),!n[e]&&Math.abs(r[e])<.004&&(r[e]=0),r[e]&&(o=!0);if(this.keys=o,o){if(this.settle=0,r.x||r.y){let n=e(Math.min(this.w,this.h)*.52,220,540)*t;this.pan(r.x*n,r.y*n),this.userMoved=!0}if(r.turn&&(this.gAz+=r.turn*i(85)*t,this.userMoved=!0),r.tilt&&(this.gEl=e(this.gEl+r.tilt*i(34)*t,sm,cm),this.userMoved=!0),r.zoom){let e=this.dom.getBoundingClientRect();this.zoomAt(e.left+e.width/2,e.top+e.height/2,Math.exp(r.zoom*1.5*t)),this.userMoved=!0}}}update(e,t=0){this.flat=Math.abs(this.gFlat-this.flat)<.002?this.gFlat:a(this.flat,this.gFlat,3.4,e),this.settle=Math.max(0,(this.settle||0)-e),this.drive(e);let n=this.settle>0?2.2:6.5,r=this.settle>0?.8:this.dragging?.045:.2;this.spin&&!this.still&&(this.gAz+=this.spin*e);let i=this.embed&&!this.spin&&!this.userMoved&&!this.still?Math.sin(t*.14)*.09:0,o=nm(this.az,this.gAz+i,this.vAz||0,r,e);this.az=o.x,this.vAz=o.v,o=nm(this.el,this.gEl,this.vEl||0,r,e),this.el=o.x,this.vEl=o.v;let s=this.fitAt(this.az,this.el);if(this.fit=s.fit,this.hold!==gm){let t=this.off;this.held||=(t.z=Math.log(this.ppm/s.ppm),t.x=this.target.x-s.target.x,t.y=this.target.z-s.target.z,!0);let r=Math.exp(-n*e);t.z*=r,t.x*=r,t.y*=r,this.ppm=s.ppm*Math.exp(t.z),this.target.set(s.target.x+t.x,0,s.target.z+t.y);let i=this.fitAt();this.gPpm=i.ppm,this.gTarget.copy(i.target)}else{this.held=!1;let t=this.dragging?18:9;this.ppm=a(this.ppm,this.gPpm,t,e),this.target.x=a(this.target.x,this.gTarget.x,t,e),this.target.z=a(this.target.z,this.gTarget.z,t,e)}let{dir:c}=this.basis(this.az,this.el),l=this.camera,u=this.dist=this.distFor(this.ppm,this.fit),d=this.w/2/this.ppm,f=this.h/2/this.ppm;l.position.copy(this.target).addScaledVector(c,u),l.up.set(0,1,0),l.lookAt(this.target);let p=this.view;if(p.w=d*2,p.h=f*2,p.dist=u,p.flat=this.flat>.999,l.isOrthographicCamera=p.flat,l.isPerspectiveCamera=!p.flat,p.flat)p.near=1,p.far=300,l.projectionMatrix.makeOrthographic(-d,d,f,-f,p.near,p.far);else{p.near=Math.max(u*.14,u-60),p.far=u+420;let e=p.near/u;l.projectionMatrix.makePerspective(-d*e,d*e,f*e,-f*e,p.near,p.far)}l.near=p.near,l.far=p.far,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.updateMatrixWorld();let m=this.off,h=.5/this.ppm,g=i!==0||!!this.spin;this.moving=this.dragging||this.keys||this.settle>0||this.flat!==this.gFlat||Math.abs(this.vEl)>.002||Math.abs(this.el-this.gEl)>2e-4||!g&&(Math.abs(this.vAz)>.002||Math.abs(this.az-this.gAz)>2e-4)||(this.held?Math.abs(m.z)>4e-4||Math.abs(m.x)+Math.abs(m.y)>h:Math.abs(this.ppm-this.gPpm)>this.ppm*4e-4||Math.abs(this.target.x-this.gTarget.x)+Math.abs(this.target.z-this.gTarget.z)>h);let _=this.seen,v=.01/this.ppm;(Math.abs(_[0]-this.az)*tm>v||Math.abs(_[1]-this.el)*tm>v||Math.abs(_[2]-this.ppm)/this.ppm*tm>v||Math.abs(_[3]-this.target.x)>v||Math.abs(_[4]-this.target.z)>v||_[5]!==this.w||_[6]!==this.h||_[7]!==this.flat)&&(_[0]=this.az,_[1]=this.el,_[2]=this.ppm,_[3]=this.target.x,_[4]=this.target.z,_[5]=this.w,_[6]=this.h,_[7]=this.flat,this.stamp++)}};async function bm(n,o,s={}){let l=s.quality===`low`,d=(s.px>0?s.px:6)*1e6;Ep.fine=!l,Ep.soft=!l&&!!Mp&&s.settle!==0;let f=new cd({canvas:n,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});f.debug.checkShaderErrors=!1,Ep.packed=Uf(f),f.outputColorSpace=$e,f.shadowMap.enabled=!0,f.shadowMap.type=+!Ep.soft,f.shadowMap.autoUpdate=!1;let p=new Zn,m=new ys,h=new ym(m,n,o,s),{W:g,D:_}=o.meta,v=new us,y=s.keep?null:e=>{e.onUpdate=null,e.source.data=null},b=e=>v.loadAsync(`./model/`+e).then(e=>(e.flipY=!1,e.colorSpace=$e,e.generateMipmaps=!1,e.minFilter=O,e.magFilter=O,e.onUpdate=y,e)),x=e=>v.loadAsync(`./model/`+e).then(e=>(e.flipY=!1,e.format=le,e.colorSpace=``,e.generateMipmaps=!1,e.minFilter=O,e.magFilter=O,e.onUpdate=y,e)),w=await fetch(`./model/lightmaps.json`).then(e=>e.json()),E=w.bounce&&w.bounce.files.length>1?w.bounce:null,D=l&&w.sky.small||w.sky,k=l&&w.lamp.small||w.lamp,j=(e,t)=>s.hue===`full`||!t.small?e.hue:t.small.hue,M=Object.keys($.skins).map(e=>v.loadAsync(`./skins/`+e+`.webp`).then(t=>{t.colorSpace=e.endsWith(`_lean`)?``:$e,t.wrapS=S,t.wrapT=e===`oak`||e===`terrazzo`?S:C,t.generateMipmaps=!0,t.minFilter=A,t.magFilter=O,t.anisotropy=l?2:8,t.onUpdate=y,$.skins[e].value=t})),N=await fetch(`./model/closed.json`).then(e=>e.json()),F=N.light,ee=[`lamp`,`day`,`sun`].flatMap(e=>[l?F[e].baseSmall:F[e].base,l?F[e].tallSmall:F[e].tall,F[e].probe]).map(b),[I,L,te]=[Vp(`./model/`,`tall`),Vp(`./model/`,`pine`),Promise.all(ee)],[R,ne,re,ie,z,ae,oe,...ce]=await Promise.all([Vp(`./model/`),x(D.light),x(k.light),b(j(D,w.sky)),b(j(k,w.lamp)),b(w.ground.sky),b(w.ground.lamp),...E?(l&&E.small||E.files).map(b):[],...M]);E&&($.bounceA.value=ce[0],$.bounceB.value=ce[1]);let ue=await I,de=await te,fe=await L;N.pine&&$.leafIn.value.set(N.pine.lamp/F.lamp.probeScale,N.pine.day/F.day.probeScale);let pe={lamp:de[0],day:de[3],sun:de[6]},me={lamp:de[1],day:de[4],sun:de[7]};[pp.prLampMap.value,pp.prDayMap.value,pp.prSunMap.value]=[de[2],de[5],de[8]];{let[e,t,n,r]=N.probe.rect;pp.probe.value.set(e,-r,n-e,r-t)}w.leaf&&($.leaf.value.set(w.leaf.sky/w.sky.scale,w.leaf.lamp/w.leaf.mid/w.lamp.scale,E?w.leaf.bounce/E.scale:0,1),$.leafLamp.value.set(w.lamp.scale,w.leaf.knee));{let e=o.furniture.filter(e=>e.t===`walltv`&&e.brand).slice(0,6);e.forEach((e,t)=>{let n=i(e.rot),r=Math.cos(n),a=-Math.sin(n);$.tvA.value[t].set(e.x+.03*Math.cos(n),e.z+e.h/2,-(e.y+.03*Math.sin(n)),(e.pw||e.w)/2),$.tvB.value[t].set(a,-r,(e.ph||e.h)/2,0)}),$.logo.value=new Ni(new Uint8Array(4),1,1),$.logo.value.needsUpdate=!0,e.length&&v.loadAsync(`./brand/logo-light.png`).then(e=>{e.colorSpace=``,e.anisotropy=4,$.logo.value=e},()=>{})}let he=Rp(.62/w.sky.scale),ge=Rp(.86/w.lamp.scale),_e=new Map,ve=new si({color:0xcfe3dd,transparent:!0,opacity:.2,depthWrite:!1,side:2,forceSinglePass:!0}),ye={value:1};ve.onBeforeCompile=e=>{e.uniforms.uSheen=ye,e.uniforms.uOriginal=$.original,e.uniforms.uIntro=$.intro,e.uniforms.uLag={value:0},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp;
varying vec3 vWn;
`+xp).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Sp+`
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp;
varying vec3 vWn;
uniform float uSheen; uniform float uOriginal;
`+xp).replace(`#include <color_fragment>`,Cp+`#include <color_fragment>
        {
          vec3 wn = uOriginal > 0.5 ? normalize(vWn) : normalize(cross(dFdx(vWp), dFdy(vWp)));       // the way the face really looks: its smoothed normal bends towards the cut edges, and read as one of them there
          if (abs(wn.y) > 0.5) {
            diffuseColor.rgb = vec3(0.70, 0.80, 0.755);                 // float glass is green on its edge, but only just
            diffuseColor.a = mix(0.42, 0.28, 1.0 - uSheen);
          } else {
            float facing = abs(normalize(mat3(viewMatrix) * wn).z);                    // 1 looked straight through, 0 edge-on
            float g = fract((vWp.y * 1.25 + (vWp.x - vWp.z) * 0.6) / 1.9 + 0.37 * floor((vWp.x - vWp.z) / 1.45));      // (no two panes hang quite alike)
            float f = 0.03;
            float broad = smoothstep(0.08, 0.15 + f, g) * (1.0 - smoothstep(0.32, 0.40 + f, g));
            float thin = smoothstep(0.455, 0.46 + f, g) * (1.0 - smoothstep(0.495, 0.50 + f, g))
                       + smoothstep(0.535, 0.538 + f, g) * (1.0 - smoothstep(0.55, 0.553 + f, g)) * 0.8;
            float sky = 0.03 + 0.13 * smoothstep(0.05, 1.0, vWp.y) + 0.40 * pow(clamp(1.0 - facing, 0.0, 1.0), 2.5);
            float refl = clamp((sky + broad * 0.10 + thin * 0.13) * uSheen, 0.0, 1.0);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.98, 1.0), refl);
            diffuseColor.a = clamp(diffuseColor.a * 0.26 + refl * 0.27, 0.0, 0.8);
          }
        }`)};let be=new si({color:0xffffff,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),xe={uCutAt:{value:o.meta.cut},uShow:{value:1},uNight:{value:0},uToEye:{value:new J(0,1,0)}},B=o.furniture.find(e=>e.t===`nook`),Se=B?(()=>{let e=B.rot*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=Math.abs(t)>.5,i=(r?B.d:B.w)/2+.03,a=(r?B.w:B.d)/2+.03;return{fx:t,fz:-n,box:new dn(B.x-i,-B.y-a,B.x+i,-B.y+a)}})():null,Ce={oak:[.47,.34,.21],stone:[.46,.43,.37],paint:[.7,.62,.5]};be.onBeforeCompile=e=>{mp(e,`probe`),Object.assign(e.uniforms,xe,{uIntro:$.intro,uLag:{value:0}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 gA;
attribute vec4 gB;
attribute vec4 gC;
varying vec4 vA;
varying vec4 vB;
varying vec4 vC;
varying vec3 vWp;
varying vec3 vWn;
`+xp).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Sp+`
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz; vWn = normalize(mat3(modelMatrix) * normal); vA = gA; vB = gB; vC = gC;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vA;
varying vec4 vB;
varying vec4 vC;
varying vec3 vWp;
varying vec3 vWn;
uniform float uCutAt;
uniform float uShow;
uniform float uNight;
uniform vec3 uToEye;
#define ROOMS
`+hp+Gf+xp).replace(`#include <color_fragment>`,Cp+`#include <color_fragment>
        {
          // vA: metres along from one end, the whole length, how far each end takes to come in
          // vB: how solid it gets, the height it is gone by, 1 if it is only drawn from its own side, the height its wall changes at (0: it does not)
          // vC: the wall's colour, and what the wall is (0 oak panels, 1 stone slabs, 2 paint)
          bool ns = abs(vWn.x) > abs(vWn.z);                                         // a wall that runs north-south shows its face east or west
          float run = ns ? vWp.z : vWp.x;                                            // along the wall, as the finish below measures it
          vec3 col = vC.rgb;
          float joint = 0.0;
          if (vC.a < 0.5) joint = panels(panelRun(ns, run)).x;
          else {
            float upper = vB.w > 0.0 ? smoothstep(-0.004, 0.004, vWp.y - vB.w) : (vC.a > 1.5 ? 1.0 : 0.0);
            float off = abs(fract((run + 0.17) / 0.9 + 0.5) - 0.5) * 0.9;            // the slabs' joints, as SLAB rules them
            joint = (1.0 - upper) * (1.0 - smoothstep(0.003, 0.003 + max(fwidth(run) * 1.2, 0.002), off));
            col = mix(col, vec3(${Ce.paint.join(`, `)}), upper);
            if (vB.w > 0.0) joint = max(joint, 1.0 - smoothstep(0.004, 0.009, abs(vWp.y - vB.w)));      // the trim along the top of the stone
          }
          float up = (vWp.y - uCutAt) / max(vB.y - uCutAt, 0.01);
          float fade = (1.0 - smoothstep(0.60, 1.0, up)) * smoothstep(0.0, 0.012, up);
          float ends = smoothstep(0.0, max(vA.z, 0.001), vA.x) * smoothstep(0.0, max(vA.w, 0.001), vA.y - vA.x);
          float side = mix(1.0, smoothstep(0.02, 0.22, dot(vWn, uToEye)), vB.z);
          // (after dark these stand above the lamps, so they go nearly as dark as the sky behind them. Lit, they glowed round the screens like a halo)
          diffuseColor.rgb = col * (1.0 - joint * 0.30) * (0.93 + 0.07 * up) * mix(vec3(1.0), vC.a < 0.5 ? vec3(0.20, 0.215, 0.225) : vec3(0.13, 0.15, 0.16), sqrt(uNight));
          diffuseColor.a = clamp(vB.x * uShow * fade * ends * side * mix(1.0, 0.45, uNight) * (1.0 - roomAt(vWp + normalize(vWn) * 0.04)), 0.0, 1.0);
        }`)},be.customProgramCacheKey=()=>`ghost`;let we=null;if(o.ghost&&o.ghost.length){let e=[],t=[],n=[],r=[],a=[],s=[];o.ghost.forEach((c,l)=>{let u=Math.hypot(c.x1-c.x0,c.y1-c.y0),d=i(c.face??0),f=Math.cos(d),p=-Math.sin(d),m=c.wall||`oak`,h=Ce[m]||Ce.oak,g=m===`oak`?0:m===`stone`?1:2,_=f*.002,v=p*.002;for(let[i,s,l,d]of[[c.x0,c.y0,o.meta.cut,0],[c.x1,c.y1,o.meta.cut,u],[c.x1,c.y1,c.z1,u],[c.x0,c.y0,c.z1,0]])e.push(i+_,l,-s+v),t.push(f,0,p),n.push(d,u,c.soft0??0,c.soft??.3),r.push(c.k??.6,c.z1,+!!c.one,c.split||0),a.push(h[0],h[1],h[2],g);s.push(l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3)});let c=new Gr;c.setAttribute(`position`,new Nr(e,3)),c.setAttribute(`normal`,new Nr(t,3)),c.setAttribute(`gA`,new Nr(n,4)),c.setAttribute(`gB`,new Nr(r,4)),c.setAttribute(`gC`,new Nr(a,4)),c.setIndex(s),we=new yi(c,be),we.name=`ghost_walls`,we.renderOrder=4,we.castShadow=!1,we.receiveShadow=!1,we.frustumCulled=!1}let Te=[],Ee=e=>e.startsWith(`site_`)||e.startsWith(`asphalt`)||e.startsWith(`line_`)||e===`base_side`;{let e=o.glass.map(e=>[(e.x0+e.x1)/2,e.y0,e.y1]);for(let t of o.doors)if(t.kind===`glass`&&(t.hinge[0]<.2||t.hinge[0]>o.meta.W-.2)){let n=t.hinge[1]+t.w*Math.sin(i(t.closed));e.push([t.hinge[0],Math.min(t.hinge[1],n),Math.max(t.hinge[1],n)])}e.slice(0,6).forEach(([e,t,n],r)=>$.spill.value[r].set(e,-n,-t,e<o.meta.W/2?-1:1))}let V=/^(cap|sec_|site_|asphalt|line_|base_side|wall_ext|brick|bollard|gravel|soil)/,De=(e,t,n=!1,r=!1)=>{let i=e.name+(t?`:dyn`:``)+(n?`:leaves`:``)+(r?`:tall`:``);if(_e.has(i))return _e.get(i);let a;if(e.name===`glass`)a=ve;else{let i=e.color.clone(),o=ap[e.name];o&&i.setRGB(i.r*o[0],i.g*o[1],i.b*o[2]);let s=V.test(e.name)?null:r?`tall`:t?`probe`:`maps`,c=t||r;a=Fp(i,{name:e.name,leaves:n,lightMap:c?r&&s?me.day:he:ne,lampMap:c?ge:re,rooms:s,roomMaps:r?me:pe,skyHue:c?null:ie,lampHue:c?null:z,pattern:t&&!n?ep[e.name]||null:Qf[e.name],bounce:!!E&&!c,spill:!c&&Ee(e.name)&&!!Qf[e.name]}),e.name===`screen`&&(a.emissive=new Z(.5,.82,.76),a.emissiveIntensity=.5,Te.push(a)),e.name===`screen_tv`&&(a.emissive=new Z(1.9,1.9,1.9),a.emissiveIntensity=.5,Te.push(a))}return _e.set(i,a),a},H=[],Oe=R.scene,ke=new Map,Ae=[],U=[],je={cap_tall:`cap`,slate_green:`wall_slate`,needle:`pine`,driftwood:`trunk`,track:`metal_dark`,lamp_face:`metal_dark`},W=e=>{let t=Ee(e)?`site`:e.startsWith(`sec_`)?`sec_block`:je[e]||e;if(!ke.has(t)){let n=t===`site`?63:ke.size+ +!ke.has(`site`);t!==`site`&&n>62&&console.warn(`geometry buffer: more finishes than ids; some will share one`),ke.set(t,Object.assign(Ip(t===`site`?`site_plain`:t,n,e.startsWith(`figure`)?1e9:o.meta.cut),{gid:n%64}))}return ke.get(t)};Oe.traverse(e=>{if(!e.isMesh)return;let t=!1;for(let n=e;n;n=n.parent)n.name&&n.name.startsWith(`door_`)&&(t=!0);let n=e.material,r=!t&&rp.has(n.name)&&e.geometry.getAttribute(`color`);r&&(e.geometry.setAttribute(`aLit`,r),e.geometry.deleteAttribute(`color`),e.userData.leaves=!0),e.material=De(n,t||!!r,!!r);let i=e.material===ve;if(e.castShadow=!i,e.receiveShadow=!i,n.name===`belt`){e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.getSize(new J);t.x>=t.z?$.belt.value.set(1,0,0):$.belt.value.set(0,1,0)}i?(e.renderOrder=5,U.push(e)):Ae.push({mesh:e,lit:e.material,g:W(n.name)})});for(let e of o.doors){let t=Oe.getObjectByName(`door_`+e.id);t&&(t.position.copy(_p(e.hinge[0],e.hinge[1])),t.rotation.set(0,i(e.closed),0),H.push({def:e,node:t,open:0}))}let Me=Oe.getObjectByName(`door_fridge`),Ne=0;p.add(Oe),we&&(p.add(we),U.push(we));let Pe=[];{let e=(e,t,n,r,a)=>{let s=i(e.rot),l=Math.round(Math.cos(s)),u=Math.round(Math.sin(s)),d=t/2+.03,f=o.rooms.find(t=>c(e.x+l*.3,e.y+u*.3,t.poly)),p=l?[e.x-l*.03,e.x+l*a]:[e.x-d,e.x+d],m=u?[e.y-u*.03,e.y+u*a]:[e.y-d,e.y+d];return{room:f,side:l>0?`W`:l<0?`E`:u>0?`S`:`N`,box:[Math.min(...p),Math.max(...p),n,r,-Math.max(...m),-Math.min(...m)]}},t=o.furniture.find(e=>e.t===`boulder`).tree,n=[];n.push({id:`pine`,only:/^(pine|trunk)$/,box:[t[0]-1,t[0]+1,.66,3,-t[1]-1,-t[1]+1]});for(let t of o.furniture)t.t===`walltv`?n.push({id:`hung`,...e(t,t.w,t.z-.04,t.z+t.h+.04,.16)}):t.t===`sign`?n.push({id:`hung`,...e(t,t.w,t.z-.32,t.z+.32,.14)}):t.t===`nook`&&n.push({id:`hung`,room:o.rooms.find(e=>c(t.x-.3,t.y,e.poly)),side:`E`,box:[t.x-t.d/2-.02,t.x+t.d/2+.03,t.z-.02,t.z+t.h+.02,-t.y-t.w/2-.03,-t.y+t.w/2+.03]});for(let e of[...Ae]){let t=e.mesh,r=t.geometry,i=!1;for(let e=t;e;e=e.parent)e.name&&e.name.startsWith(`door_`)&&(i=!0);if(i||!r.index||!Oe.getObjectById(t.id))continue;let a=r.attributes.position.array,o=r.index.array,s=[],c=n.map(()=>[]),l=n.length;for(let t=0;t<o.length;t+=3){let r=o[t]*3,i=o[t+1]*3,u=o[t+2]*3,d=(a[r+1]+a[i+1]+a[u+1])/3,f=s;if(d>.66){let t=(a[r]+a[i]+a[u])/3,o=(a[r+2]+a[i+2]+a[u+2])/3;for(let r=0;r<l;r++){let i=n[r],a=i.box;if(t>a[0]&&t<a[1]&&d>a[2]&&d<a[3]&&o>a[4]&&o<a[5]&&(!i.only||i.only.test(e.lit.name))){f=c[r];break}}}f.push(o[t],o[t+1],o[t+2])}if(s.length===o.length)continue;let u=r.index.array.constructor;c.forEach((i,a)=>{if(!i.length)return;let o=new Gr;for(let e in r.attributes)o.setAttribute(e,r.attributes[e]);o.setIndex(new Ar(new u(i),1)),o.computeBoundingBox(),o.computeBoundingSphere();let s=new yi(o,t.material);s.castShadow=t.castShadow,s.receiveShadow=t.receiveShadow,s.renderOrder=t.renderOrder,s.userData={...t.userData},s.name=`lifted`,(n[a].group||(n[a].group=new Un)).add(s),Ae.push({mesh:s,lit:e.lit,g:e.g})}),r.setIndex(new Ar(new u(s),1)),r.computeBoundingBox(),r.computeBoundingSphere(),s.length||(t.visible=!1)}for(let e of n)e.group&&(e.group.name=`lifted_`+e.id,Oe.add(e.group),Pe.push(e))}let Fe=fe.scene;Fe.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,n=e.material;t.setAttribute(`aLit`,t.getAttribute(`color`)),t.deleteAttribute(`color`),t.setAttribute(`aIn`,t.getAttribute(`uv1`)),t.deleteAttribute(`uv1`),e.userData.leaves=!0,e.material=De(n,!0,!0),e.castShadow=!0,e.receiveShadow=!0,Ae.push({mesh:e,lit:e.material,g:W(n.name)})}),p.add(Fe);let Ie=gp({plan:o,info:N,model:ue.scene,scene:p,doors:H,glass:ve,material:(e,t)=>De(e,t,!1,!t),add:(e,t,n)=>Ae.push({mesh:e,lit:t,g:W(n)}),hide:e=>U.push(e),roomAt:(e,t)=>o.rooms.find(n=>c(e,t,n.poly))||null}),Le=e=>N.high.includes(e)?N.ceil.hi:N.ceil.lo,[Re,ze,Be,Ve]=w.ground.rect;{let e=o.meta.site||[-5.2,-1.4,g+2.4,_+1.4];$.site.value.set(e[0],-e[3],e[2],-e[1])}let He=new Gr,Ue=[],We=[];for(let[e,t]of[[-400,-400],[400,-400],[400,400],[-400,400]])Ue.push(e,w.ground.z,-t),We.push((e-Re)/(Be-Re),1-(t-ze)/(Ve-ze));He.setAttribute(`position`,new Nr(Ue,3)),He.setAttribute(`uv`,new Nr(We,2)),He.setAttribute(`normal`,new Nr([0,1,0,0,1,0,0,1,0,0,1,0],3)),He.setIndex([0,1,2,0,2,3]);let G=Fp(new Z(`#EFE8DC`),{lightMap:ae,lampMap:oe,name:`ground`});G.customProgramCacheKey=()=>`lit:ground`;let Ge=G.onBeforeCompile,Ke={value:new Z};G.onBeforeCompile=e=>{Ge(e),e.uniforms.uLampTint=Ke};let qe=new yi(He,G);qe.receiveShadow=!0,p.add(qe),Ae.push({mesh:qe,lit:G,g:Ip(`ground`,0)});let Je=new As(0xffffff,2.5);Je.castShadow=!0;let Ye=l?2048:Dp.size;Je.shadow.mapSize.set(Ye,Ye);let Xe=Je.shadow.camera;Xe.left=-Dp.halfW,Xe.right=Dp.halfW,Xe.top=Dp.halfH,Xe.bottom=-Dp.halfH,Xe.near=Dp.near,Xe.far=Dp.far;{let e=new pn(Ye,Ye,{format:le,generateMipmaps:!1});e.depthTexture=new xa(Ye,Ye,P),e.depthTexture.format=se,Ep.soft||(e.depthTexture.compareFunction=515),e.depthTexture.minFilter=e.depthTexture.magFilter=Ep.soft?T:O,e.depthTexture.name=`sun.shadowMap`,Je.shadow.map=e,Xe.updateProjectionMatrix()}let Ze=!1,Qe=()=>{let e=f.properties.get(Je.shadow.map).__webglFramebuffer;if(!e)return;Ze=!0;let t=f.getContext(),n=f.properties.get(Je.shadow.map.texture).__webglTexture;n&&t.drawBuffers&&!Array.isArray(e)&&(f.state.bindFramebuffer(t.FRAMEBUFFER,e),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,null,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE?t.deleteTexture(n):(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.drawBuffers([t.COLOR_ATTACHMENT0]),t.readBuffer(t.COLOR_ATTACHMENT0)))};Je.shadow.bias=Ep.soft?0:-9e-4,Je.shadow.normalBias=Ep.soft?.006:Dp.lift,Je.shadow.radius=l?1.8:2.6,Je.target.position.copy(_p(g/2,_/2)),p.add(Je,Je.target);let et=o.rooms.map(e=>{let t=e.poly.map(e=>new q(e[0],e[1])),n=oo.triangulateShape(t,[]),r=[];for(let t of e.poly)r.push(t[0],.03,-t[1]);let i=new Gr;i.setAttribute(`position`,new Nr(r,3)),i.setIndex(n.flat());let a=new yi(i,new si({color:2903589,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return a.renderOrder=2,a.visible=!1,p.add(a),U.push(a),{...e,fill:a,glow:0,goal:0}}),tt=et.filter(e=>e.use).slice(0,vp).map((e,t)=>{let n=e.poly.map(e=>e[0]),r=e.poly.map(e=>e[1]),i=.03;return $.roomBox.value[t].set(Math.min(...n)-i,Math.max(...n)+i,-Math.max(...r)-i,-Math.min(...r)+i),{id:e.id,slot:t,level:0}}),nt=Wf(f,p,m,{low:l,packed:Ep.packed,aa:s.aa,settling:s.settle!==0});nt.gList=Ae,nt.hidden=U,nt.noisy.push($.turn);let rt=Array(64).fill(0);for(let[e,t]of ke)rt[t.gid]=Math.max(rt[t.gid],ip[e]||0);nt.setReflect(rt),nt.view=h.view,nt.setFigure(W(`figure`).gid,W(`figure_head`).gid),nt.lines=Lp(o),p.add(nt.lines),$.open.value.set(Zp[0]/w.sky.scale,Zp[1]/w.lamp.scale),n.addEventListener(`webglcontextlost`,e=>e.preventDefault()),n.addEventListener(`webglcontextrestored`,()=>location.reload());let it=NaN,at=NaN,ot=NaN,st=new J,ct=Qp(u(10)),lt=null,ut=null,dt={renderer:f,scene:p,camera:m,rig:h,rooms:et,doors:H,low:l,info:w,post:nt,model:Oe,closed:Ie,meta:o.meta,original:!1,env:ct,lampLevel:1,shadowDirty:!0,bloomStrength:0,bloomThreshold:.92,sketch:+!!s.sketch,sketchGoal:+!!s.sketch,sketchTime:1.25,intro:1,introTime:2.3,watch:s.adapt&&!l?{skip:60,t:0,n:0,cuts:0}:null,rise(e=2.6){this.intro=0,this.introTime=e,$.intro.value=0},holdIntro(e){this.intro=1,$.intro.value=e},addFigures(e,t,n=!1,r=`figure`){e.hasAttribute(`color`)||e.setAttribute(`color`,new Ar(new Float32Array(e.attributes.position.count*3).fill(1),3));let i=lt||=Object.assign(Fp(new Z(1,1,1),{name:`figure`,lightMap:he,lampMap:ge,figure:!0,rooms:`probe`}),{vertexColors:!0}),a=new Gi(e,i,t);return a.instanceColor=new Li(new Float32Array(t*3).fill(1),3),a.plain=!n,a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,a.customDepthMaterial=ut||=new Do,p.add(a),Ae.push({mesh:a,lit:i,g:W(r)}),a},addOverlay(e){return p.add(e),U.push(e),e},freeCopies(){let e=function(){this.array=null},t=t=>{if(!t.isMesh||t.isInstancedMesh||!t.geometry.attributes.position.array)return;let n=t.geometry;n.boundingSphere||n.computeBoundingSphere(),n.boundingBox||n.computeBoundingBox();for(let t in n.attributes)n.attributes[t].onUpload(e);n.index&&n.index.onUpload(e)};Oe.traverse(t),Fe.traverse(t);for(let e of Ie.groups.values())for(let n in e.sides)for(let r of e.sides[n].nodes)r.traverse(t)},setSketch(e,t=!1){this.sketchGoal=+!!e,t&&(this.sketch=this.sketchGoal)},resize(){let t=n.clientWidth,r=n.clientHeight;if(!t||!r)return;let i=e(Math.sqrt(d/(t*r)),.5,Math.min(window.devicePixelRatio||1,l?1.75:2));f.setPixelRatio(i),f.setSize(t,r,!1),nt.setSize(t,r,i),h.resize(t,r)},roomUnder(e,t){let n=Ie.subject;if(n&&Ie.level>.5)for(let r=Le(n)-.05;r>.1;r-=.3){let[i,a]=h.ground(e,t,r),o=this.roomAt(i,a,!0);if(o&&Ie.groupOf(o)===n)return o}return this.roomAt(...h.ground(e,t),!0)},roomAt(e,t,n=!1){return et.find(r=>(n||r.kind!==`corridor`)&&c(e,t,r.poly))||null},setTime(n,a){if(n===at&&a===ot)return;at=n,ot=a;let o=Qp(n,ct);this.lampLevel=a,this.exposure=o.exposure,$.sky.value.setRGB(o.sky[0],o.sky[1],o.sky[2]).multiplyScalar(w.sky.scale);let s=a*t(.14,.98,o.night)+.04*o.night;$.pool.value.set(t(.66,.68,o.night),t(.8,.9,o.night)),$.lamp.value.setRGB(1,t(.955,.9,o.night),t(.9,.78,o.night)).multiplyScalar(s*w.lamp.scale),Ke.value.copy($.lamp.value).multiplyScalar(w.ground.lampScale/w.lamp.scale*o.night*.3);let c=Gp.i*r(.85,1,o.night)*e(1-o.sunI/.1,0,1),u=c>o.sunI,d=i(u?Gp.azim:o.azim),f=i(u?Gp.elev:Math.max(o.elev,9));if(Je.position.copy(Je.target.position).addScaledVector(st.set(Math.cos(d)*Math.cos(f),Math.sin(f),-Math.sin(d)*Math.cos(f)),50),u?(Je.color.setRGB(Gp.color[0],Gp.color[1],Gp.color[2]),Je.intensity=c):(Je.color.setRGB(o.sun[0],o.sun[1],o.sun[2]),Je.intensity=o.sunI),E){let t=E.keys,n=0;for(;n<t.length-2&&o.azim<t[n+1][0];)n++;$.bounceA.value=ce[n],$.bounceB.value=ce[n+1],$.bounceMix.value=e((o.azim-t[n][0])/(t[n+1][0]-t[n][0]),0,1),$.bounceTint.value.setRGB(o.sun[0],o.sun[1],o.sun[2]).multiplyScalar(o.sunI/Math.PI*E.scale*Xp)}{let n=pp,r=1/this.exposure,i=F.lamp,s=F.day,c=F.sun,l=a*Kp.lamp*r*t(1,.94,o.night),p=e(-Math.cos(d)/.766,0,1.2)*+!u,m=o.sunI/Math.PI*Kp.bounce*p*r;n.inLamp.value.setRGB(1,.968,.915).multiplyScalar(l*i.scale),n.prLamp.value.copy(n.inLamp.value).multiplyScalar(i.probeScale/i.scale);let h=(e=>{let n=(e[0]+e[1]+e[2])/3;return[t(n*1.03,e[0],.3),t(n,e[1],.3),t(n*.96,e[2],.3)]})(o.sky);n.inDay.value.setRGB(...h).multiplyScalar(Kp.day*r*s.scale),n.prDay.value.copy(n.inDay.value).multiplyScalar(s.probeScale/s.scale),n.inSun.value.setRGB(o.sun[0],o.sun[1],o.sun[2]).multiplyScalar(m*c.scale),n.prSun.value.copy(n.inSun.value).multiplyScalar(c.probeScale/c.scale),n.sunIn.value=u?.5:Kp.sun*r,n.sunDir.value.set(Math.cos(d)*Math.cos(f),Math.sin(f),-Math.sin(d)*Math.cos(f)),n.floorLit.value.setRGB(.62,.5,.38).multiplyScalar(l*.9+o.sky[1]*Kp.day*.2*r),n.skyLit.value.setRGB(...h).multiplyScalar(Kp.sky*r),n.sunLit.value.setRGB(o.sun[0],o.sun[1],o.sun[2]).multiplyScalar(u?0:o.sunI*r*.55),n.inTone.value.set(Kp.gain,-Kp.lift)}$.cloud.value=.2*(1-o.night),$.spillGain.value=.42*o.night,Je.shadow.radius=u?5:t(5.5,l?1.8:2.6,r(4,18,o.elev)),$.sunDisc.value=u?.05:t(.055,.03,r(4,22,o.elev)),Je.visible=Je.intensity>.01,Je.castShadow=Je.visible,$.screensOn.value=r(.3,.9,a);for(let e of Te)e.emissiveIntensity=a*t(.35,1,o.night)*$.screensOn.value;ve.opacity=t(.2,.1,o.night),ye.value=t(1,.1,o.night),ve.color.setRGB(t(.62,.3,o.night),t(.78,.42,o.night),t(.74,.44,o.night)),xe.uNight.value=o.night;let p=e(o.sunI/3.4,0,1)*(1-o.night);this.bloomStrength=.12*o.night*(.4+.6*a)+.05*p,this.bloomThreshold=t(1.25,1.9,p),$.glossLight.value.setRGB(o.sky[0],o.sky[1],o.sky[2]).multiplyScalar(.62).addScalar(.3*s);let m=Je.visible?u?-2:Math.round(o.azim*40)*8192+Math.round(Math.max(o.elev,9)*40):-1;m!==it&&(it=m,this.shadowDirty=!0)},updateDoors(e,t,n=!1){for(let r of H){let o=+!!e(r.def);Math.abs(o-r.open)>.001&&(r.open=n?o:a(r.open,o,o?3.2:4.5,t),r.node.rotation.y=i(r.def.closed+r.def.swing*86*r.open),this.shadowDirty=!0)}},setCooler(e){!Me||Math.abs(e-Ne)<.002||(Ne=e,Me.rotation.y=i(90*e),this.shadowDirty=!0)},updateRooms(e,n,r=!1,i=e(`exercise`)){let o=this.env.night,s=t(1.35,.22,o),c=t(0,-.3,o);this.beltSpeed=r?+!!i:a(this.beltSpeed||0,+!!i,1.2,n),$.belt.value.z=($.belt.value.z+this.beltSpeed*1.4*n)%110;for(let i of tt){let o=+!!e(i.id);i.level=r?o:a(i.level,o,2.4,n),$.roomLamp.value[i.slot]=t(c,s,i.level)}},highlight(e,n){for(let r of et)r.goal=+(r===e),Math.abs(r.goal-r.glow)<.002?(r.glow=r.goal,r.goal||(r.fill.visible=!1)):(r.glow=a(r.glow,r.goal,12,n),r.fill.visible=!0,r.fill.material.opacity=r.glow*t(.13,.3,this.env.night),r.fill.material.color.set(this.env.night>.5?0xa9c3a2:2903589))},project(e,t,n=0){let r=_p(e,t,n).project(m);return[(r.x*.5+.5)*h.w,(-r.y*.5+.5)*h.h]},get changing(){return this.intro<1||Ie.moving||this.sketch!==this.sketchGoal},render(t,r=!1){this.t=(this.t||0)+t,this.frames=(this.frames||0)+1,h.gFlat=this.original||this.sketchGoal?1:0,$.original.value=+!!this.original,h.update(t,this.t);{let e=h.ppm/h.fit,n=Ie.subject,r=null;h.gFlat||this.intro<1?r=null:h.atFront?r=et.find(e=>e.id===`reception`):h.focusRoom?r=h.focusRoom:e>(n?1.7:2)&&(r=this.roomAt(h.target.x+Math.cos(h.az)*-.4,-h.target.z-Math.sin(h.az)*.4,!0)||n&&et.find(e=>Ie.groupOf(e)===n)),Ie.update(r,Math.cos(h.az),Math.sin(h.az),t,this.snapRooms,!h.gFlat&&this.intro>=1&&!r),this.snapRooms=!1,nt.high=Ie.level;let i=!!h.gFlat;(i===Fe.visible||Ie.moving)&&(this.shadowDirty=!0);for(let e of Pe)e.id===`pine`?e.group.visible=i:i?(e.group.visible=!0,e.group.scale.y=1,e.group.position.y=0):Ie.stand(e.group,Ie.groups.get(Ie.groupOf(e.room))?.sides[e.side]?.k||0);Fe.visible=!i,we&&(we.visible=i)}if(xe.uToEye.value.copy(h.camera.position).sub(h.target).normalize(),Se){let e=xe.uToEye.value;e.x*Se.fx+e.z*Se.fz>.02?$.hung.value.set(1,1,-1,-1):$.hung.value.copy(Se.box)}if($.time.value=this.t%600,this.watch&&!r&&!document.hidden){let e=this.watch;if(e.skip>0?e.skip--:(e.t+=t,e.n++),e.n>=120){let t=e.t/e.n>.036&&e.cuts<2;t&&(d=Math.min(d,n.width*n.height)*.62,this.resize()),this.watch=t?{skip:20,t:0,n:0,cuts:e.cuts+1}:null}}this.intro<1&&(this.intro=Math.min(1,this.intro+Math.min(t,.042)/this.introTime),$.intro.value=this.intro),Ze||Qe(),this.shadowDirty&&=(f.shadowMap.needsUpdate=!0,!1),this.sketch!==this.sketchGoal&&(this.sketch=e(this.sketch+Math.sign(this.sketchGoal-this.sketch)*t/this.sketchTime,0,1));let i=this.sketch;nt.render(t,{sketch:i*i*(3-2*i),night:this.env.night,bloomStrength:this.bloomStrength,bloomThreshold:this.bloomThreshold,exposure:this.exposure})}};return dt.resize(),dt}var xm={pause:`<svg viewBox="0 0 18 18"><path d="M6.2 4v10M11.8 4v10"/></svg>`,play:`<svg viewBox="0 0 18 18"><path d="M6.4 3.9v10.2l8-5.1z"/></svg>`,left:`<svg viewBox="0 0 18 18"><path d="M3.6 6.3A6.6 4.7 0 0 1 14.7 6.65" opacity=".32"/><path d="M15 7A6.6 4.7 0 1 1 2.6 7.9"/><path d="M0.9 10.2 2.6 7.6l2.6 1.5"/></svg>`,right:`<svg viewBox="0 0 18 18"><path d="M14.4 6.3A6.6 4.7 0 0 0 3.3 6.65" opacity=".32"/><path d="M3 7A6.6 4.7 0 1 0 15.4 7.9"/><path d="M17.1 10.2 15.4 7.6l-2.6 1.5"/></svg>`,reset:`<svg viewBox="0 0 18 18"><path d="M3.2 6.5V3.2h3.3M14.8 6.5V3.2h-3.3M3.2 11.5v3.3h3.3M14.8 11.5v3.3h-3.3"/></svg>`,rooms:`<svg viewBox="0 0 18 18"><path d="M3.5 5h11M3.5 9h11M3.5 13h11"/></svg>`,keys:`<svg viewBox="0 0 18 18"><rect x="1.9" y="4.4" width="14.2" height="9.2" rx="2.2"/><path d="M5 7.6h.01M7.7 7.6h.01M10.3 7.6h.01M13 7.6h.01M5 10.4h.01M7.5 10.4h3M13 10.4h.01"/></svg>`,arrow:`<svg viewBox="0 0 12 12"><path d="M6 9.4V2.8M3.1 5.6 6 2.7l2.9 2.9"/></svg>`},Sm=e=>document.getElementById(e),Cm=[1,4,12];function wm(t,n,r){let i={time:Sm(`time`),ampm:Sm(`ampm`),note:Sm(`note`),rooms:Sm(`rooms`),inuse:Sm(`inuse`),stats:Sm(`stats`),play:Sm(`play`),timeline:Sm(`timeline`),fill:Sm(`fill`),head:Sm(`head`),hours:Sm(`hours`),arrivals:Sm(`arrivals`),open:Sm(`open`),speeds:Sm(`speeds`),views:Sm(`views`),people:Sm(`people`),cast:Sm(`cast`),events:Sm(`events`)};Sm(`turn-left`).innerHTML=xm.left,Sm(`turn-right`).innerHTML=xm.right,Sm(`reset`).innerHTML=xm.reset,Sm(`rooms-toggle`).innerHTML=xm.rooms,Sm(`turn-left`).onclick=()=>r.rotate(-1),Sm(`turn-right`).onclick=()=>r.rotate(1),Sm(`reset`).onclick=()=>r.reset(),Sm(`rooms-toggle`).onclick=()=>{t.dataset.rooms=t.dataset.rooms===`1`?`0`:`1`,t.dataset.rooms===`1`&&y(!1)};let a=Sm(`pad`),o=a.parentNode,s=[...a.querySelectorAll(`[data-move]`)],c={ArrowUp:0,ArrowRight:90,ArrowDown:180,ArrowLeft:270};for(let e of s){let t=e.dataset.move;e.innerHTML=xm.arrow,e.firstChild.style.transform=`rotate(${c[t]}deg)`;let n=0,i=0,a=()=>{clearTimeout(i),n=performance.now(),r.move(t,!0)},o=()=>{clearTimeout(i);let e=220-(performance.now()-n);e>0?i=setTimeout(()=>r.move(t,!1),e):r.move(t,!1)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.setPointerCapture?.(t.pointerId),a()});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`,`blur`])e.addEventListener(t,o);e.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||a()}),e.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&o()}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}let u=matchMedia(`(max-width: 860px)`),m=Sm(`keys-toggle`),h=Sm(`keys`);m.innerHTML=xm.keys;let g=matchMedia(`(hover: none), (pointer: coarse)`).matches,_=(...e)=>e.map(e=>`<kbd>${e}</kbd>`).join(``),v=g?[[`Turn and tilt`,`Drag`],[`Move`,`Two fingers, or the arrows`],[`Zoom`,`Pinch`],[`Look closer`,`Tap a room`],[`Whole floor`,xm.reset],[`Rooms`,xm.rooms],[`People`,i.people.querySelector(`svg`).outerHTML],[`Events`,i.events.querySelector(`svg`).outerHTML]]:[[`Move`,_(`←`,`↑`,`↓`,`→`)],[`Turn and tilt`,`Drag, or ${_(`Shift`)} + arrows`],[`Next view round`,_(`Q`,`E`)],[`Zoom`,`Scroll, or ${_(`+`,`−`)}`],[`Look closer`,`Click a room`],[`Whole floor`,_(`Esc`)],[`Play or pause`,_(`Space`)],[`Original look`,_(`O`)],[`Sketch`,_(`S`)],[`People`,_(`P`)],[`Events`,_(`N`)],[`This list`,_(`?`)]];Sm(`keys-kind`).textContent=g?`Touch`:`Keys and mouse`,Sm(`keys-list`).innerHTML=v.map(([e,t])=>`<li><span>${e}</span><span>${t}</span></li>`).join(``);let y=e=>{t.dataset.keys=e?`1`:`0`,m.setAttribute(`aria-expanded`,String(e)),h.setAttribute(`aria-hidden`,String(!e)),e&&(t.dataset.rooms=`0`)};m.onclick=()=>y(t.dataset.keys!==`1`),addEventListener(`pointerdown`,e=>{t.dataset.keys!==`1`||h.contains(e.target)||m.contains(e.target)||a.contains(e.target)||y(!1)},!0);let b=document.createElement(`div`);b.className=`moves`,h.append(b);let x=()=>{u.matches?b.append(Sm(`turn-left`),a,Sm(`turn-right`)):a.parentNode!==o&&(o.prepend(a),Sm(`reset`).before(Sm(`turn-left`),Sm(`turn-right`)))};u.addEventListener(`change`,x),x(),i.play.onclick=()=>r.play();for(let e of Cm){let t=document.createElement(`button`);t.textContent=e+`×`,t.dataset.s=e,t.setAttribute(`aria-label`,`${e} times speed`),t.onclick=()=>r.speed(e),i.speeds.append(t)}let S=[...i.views.querySelectorAll(`[data-view]`)];for(let e of S)e.onclick=()=>r.view(e.dataset.view);i.people.onclick=()=>r.people(),i.events.onclick=()=>r.events();let C=(r.roles||[]).map(e=>{let t=document.createElement(`span`);return t.innerHTML=`<i></i><b></b>`,t.querySelector(`i`).style.background=e.color,i.cast.append(t),{...e,b:t.querySelector(`b`),last:-1}}),w=n.rooms.map((e,t)=>{let n=document.createElement(`li`);return n.innerHTML=`<i class="bar"></i><span class="name"><i class="dot"></i></span><span class="state"></span>`,n.querySelector(`.name`).append(e.name),n.onmouseenter=()=>r.roomHover(e.id),n.onmouseleave=()=>r.roomHover(null),n.onclick=()=>r.roomClick(e.id),i.rooms.append(n),{id:e.id,index:t,li:n,bar:n.querySelector(`.bar`),state:n.querySelector(`.state`),last:``}}),T=[[`Rooms in use`,`used`],[`Visits done`,`seen`],[`Next visit`,`next`]].map(([e,t])=>{let n=document.createElement(`div`);return n.innerHTML=`<dd></dd><dt></dt>`,n.querySelector(`dt`).textContent=e,i.stats.append(n),{key:t,dd:n.querySelector(`dd`),last:null}}),E=f-d,D=t=>e((t-d)/E,0,1)*100;for(let e=7;e<=19;e+=2){let t=document.createElement(`span`);t.textContent=(e+11)%12+1+(e===7?` am`:e===19?` pm`:``),t.style.left=D(e*60)+`%`,i.hours.append(t)}let O=()=>{i.open.style.left=D(p)+`%`,i.open.style.width=D(n.lastEnd)-D(p)+`%`};O();function k(){let t=Array(48).fill(0);for(let r of n.schedule)t[e(Math.floor((r.t-d)/E*48),0,47)]++;let r=Math.max(1,...t);i.arrivals.setAttribute(`viewBox`,`0 0 480 20`),i.arrivals.innerHTML=t.map((e,t)=>e?`<rect x="${t*10+4}" y="${20-e/r*17}" width="2" height="${e/r*17}" rx="1"/>`:``).join(``)}k();let A=!1,j=0,M=t=>{let n=i.timeline.getBoundingClientRect();return d+e((t.clientX-n.left)/n.width,0,1)*E},N=Object.assign(document.createElement(`div`),{className:`seek`});N.setAttribute(`aria-hidden`,`true`),N.dataset.on=`0`,i.timeline.appendChild(N);let P=``,F=!1,ee=e=>{let t=M(e),n=l(Math.round(t)),r=`${n.time} ${n.suffix}`;r!==P&&(P=r,N.textContent=r),N.style.left=D(t)+`%`,N.dataset.on!==`1`&&(N.dataset.on=`1`)},I=()=>{!A&&!F&&N.dataset.on!==`0`&&(N.dataset.on=`0`)};i.timeline.addEventListener(`pointerenter`,e=>{F=e.pointerType===`mouse`,F&&ee(e)}),i.timeline.addEventListener(`pointerleave`,()=>{F=!1,I()}),i.timeline.addEventListener(`pointerdown`,e=>{A=!0,i.timeline.setPointerCapture(e.pointerId),r.seek(M(e),!1),ee(e)}),i.timeline.addEventListener(`pointermove`,e=>{(A||F)&&ee(e),A&&performance.now()-j>32&&(j=performance.now(),r.seek(M(e),!1))});let L=e=>{A&&(A=!1,r.seek(M(e),!0),I())};i.timeline.addEventListener(`pointerup`,L),i.timeline.addEventListener(`pointercancel`,L),i.timeline.addEventListener(`keydown`,t=>{(t.key===`ArrowLeft`||t.key===`ArrowRight`)&&(t.preventDefault(),t.stopPropagation(),r.seek(e(r.now()+(t.key===`ArrowLeft`?-15:15),d,f-1),!0))});let te=-1,R=0,ne=``,re=n.day,ie=-1,z=null,ae=null,oe=-1;return{update(r,a){let o=Math.floor(r);if(o!==te){te=o;let e=l(r);i.time.textContent=e.time,i.ampm.textContent=e.suffix,i.timeline.setAttribute(`aria-valuetext`,e.time+` `+e.suffix)}let s=r>=d&&r<f,c=s?D(r):r>=f?100:0;(Math.abs(c-ie)>.02||c!==ie&&(c===0||c===100))&&(ie=c,i.fill.style.width=c+`%`,i.head.style.left=c+`%`);let u=a.night>.5?`night`:`day`;u!==ne&&(ne=u,t.dataset.theme=u,document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,u===`night`?`#1c241f`:`#efe8dc`));let m=performance.now();if(m-R<220)return;R=m,n.day!==re&&(re=n.day,k(),O()),a.playing!==z&&(z=a.playing,i.play.innerHTML=a.playing?xm.pause:xm.play,i.play.setAttribute(`aria-label`,a.playing?`Pause`:`Play`)),a.speed!==ae&&(ae=a.speed,[...i.speeds.children].forEach((e,t)=>{let n=Number(e.dataset.s)===a.speed;e.setAttribute(`aria-pressed`,String(n)),n&&i.speeds.style.setProperty(`--at`,t)}));let h=n.counts(),g=s?r<p?`A simulated day. The first visit is at 8.`:h.seen===h.booked?`A simulated day. The last visit has finished.`:`A simulated day. Not live clinic data.`:`Closed for the night. The next simulated day starts at 7.`;i.note.textContent!==g&&(i.note.textContent=g);let _=h.total-h.used;_!==oe&&(oe=_,i.inuse.textContent=`${_} free`);let v={used:`${h.used}<small>of ${h.total}</small>`,seen:`${h.seen}<small>of ${h.booked}</small>`,next:h.next==null||!s?`–`:`${Math.max(1,Math.round(h.next))}<small>min</small>`};for(let e of T)e.last!==v[e.key]&&(e.last=v[e.key],e.dd.innerHTML=v[e.key]);for(let t of w){let r=n.roomStatus(n.rooms[t.index]),i=r.text+(r.left==null?``:` · ${Math.max(1,Math.round(r.left))} min`);i!==t.last&&(t.last=i,t.state.textContent=i,t.li.dataset.on=r.on?`1`:`0`);let o=r.on?Math.round(e(r.frac,0,1)*500)/500:0;o!==t.frac&&(t.frac=o,t.bar.style.transform=`scaleX(${o})`);let s=a.hotRoom===t.id?`1`:`0`;s!==t.hot&&(t.hot=s,t.li.dataset.hot=s)}},keys(e=t.dataset.keys!==`1`){y(e)},held(e){for(let t of s){let n=e.has(t.dataset.move)?`1`:`0`;t.dataset.on!==n&&(t.dataset.on=n)}},view(e){t.dataset.view=e,S.forEach((t,n)=>{let r=t.dataset.view===e;t.setAttribute(`aria-pressed`,String(r)),r&&t.parentNode.style.setProperty(`--at`,n)})},bump(e){let t=T.find(t=>t.key===e);if(!t)return;let n=t.dd.parentNode;n.dataset.bump=`0`,n.offsetWidth,n.dataset.bump=`1`},events(e){i.events.setAttribute(`aria-pressed`,String(e))},people(e,t){let n=e?`1`:`0`;i.cast.dataset.on!==n&&(i.cast.dataset.on=n,i.people.setAttribute(`aria-pressed`,String(e))),e&&t&&C.forEach((e,n)=>{e.last!==t[n]&&(e.last=t[n],e.b.textContent=`${t[n]} ${t[n]===1?e.one:e.many}`)})}}}var Tm=e=>({src:`rooms/${e}.webp`,kind:`Photograph`}),Em=e=>({src:`rooms/${e}.webp`,kind:`Model view`}),Dm={image:Tm(`exam`),lines:[`Exam table and vitals stand`,`Charting desk with a hand sink`,`A chair for a guest`]},Om={waiting:{image:Tm(`waiting`),lines:[`Green tile on every wall`,`A pine set in a stone boulder`,`Oak bench under the windows`,`Four tub chairs`]},reception:{image:Tm(`reception`),lines:[`Terrazzo front desk`,`Oak wall with two screens`,`Coffee counter and drinks fridge`]},corridor:{image:Tm(`corridor`),lines:[`Runs the length of the clinic`,`Oak doors and panelling`,`Wall lights between the doors`]},exam1:Dm,exam2:Dm,exam3:Dm,exam4:Dm,charting:{image:Em(`charting`),lines:[`Storage shelving for now`,`Drawn as the charting room`]},manager:{image:Em(`manager`),lines:[`A desk for one`,`At the quiet end of the corridor`]},treatment:{image:Em(`treatment`),lines:[`An office for now`,`Desk with two guest chairs`,`Drawn as the treatment room`]},exercise:{image:Em(`exercise`),lines:[`Treadmill`,`Air bike facing the wall screen`,`InBody body composition scale`,`Cabinet with a sink`]},diagnostic:{image:Em(`diagnostic`),lines:[`IV chair and pole`,`Desk along the far wall`,`Two half-height fridges`,`Cabinet with a sink`]},lounge:{image:Tm(`lounge`),lines:[`Kitchen run with a full fridge`,`Corner sofa on a raised oak step`,`Wall screen`]},wc1:{image:Em(`wc1`),lines:[`Toilet and vanity`]},wc2:{image:Em(`wc2`),lines:[`Toilet and vanity`]},storage:{image:Em(`storage`),lines:[`Shelving for supplies`]}},km=e=>Math.round(e*10.7639),Am=`./`,jm=e=>document.getElementById(e),Mm=20;function Nm(t,n,r,i=null){let o={card:jm(`card`),img:jm(`card-img`),kicker:jm(`card-kicker`),name:jm(`card-name`),state:jm(`card-state`),within:jm(`card-within`),list:jm(`card-list`),leader:jm(`leader`),line:jm(`leader-line`),halo:jm(`leader-halo`),ring:jm(`leader-ring`),dot:jm(`leader-dot`)},s=matchMedia(`(max-width: 860px)`),c=null,l=!1,u=0,d=null,f=0,p=0,m=258,h=300,g=!0,_=``,v=``,y=[];(window.requestIdleCallback||(e=>setTimeout(e,900)))(()=>{for(let e of new Set(Object.values(Om).map(e=>e.image.src))){let t=new Image;t.decoding=`async`,t.src=Am+e}}),o.img.addEventListener(`load`,()=>{o.img.dataset.ready=`1`});function b(){let e=e=>{let n=t.querySelector(e);if(!n)return null;let r=n.getBoundingClientRect();return r.width&&r.height?r:null};y=s.matches?[]:[e(`.clock`),t.dataset.close===`1`&&t.dataset.view===`model`&&t.dataset.rooms!==`1`?null:e(`.ledger`),e(`.views`)].filter(Boolean)}addEventListener(`resize`,b),b();function x(e){let t=Om[e.id]||{image:null,lines:[]};o.name.textContent=e.name,o.kicker.textContent=[`${km(e.area)} sq ft`,t.image&&t.image.kind].filter(Boolean).join(` · `),o.list.replaceChildren(...t.lines.map(e=>Object.assign(document.createElement(`li`),{textContent:e})));let n=t.image?Am+t.image.src:``;o.img.getAttribute(`src`)!==n&&(o.img.dataset.ready=`0`,o.img.setAttribute(`src`,n),o.img.alt=t.image?`${e.name}, ${t.image.kind.toLowerCase()}`:``),_=null,v=null,S(e),m=o.card.offsetWidth,h=o.card.offsetHeight}function S(e){let t=r.rooms.find(t=>t.id===e.id),n=``;if(t){let e=r.roomStatus(t);n=`<i></i>${e.on?`${e.text} · ${Math.max(1,Math.round(e.left))} min left`:e.text===`Free`?`Free now`:e.text}`,o.state.dataset.on=e.on?`1`:`0`}let a=``,s=i&&i.on?i.inside(e.poly):null;if(s){let e=i.roles.map((e,t)=>s[t]?`${s[t]} ${s[t]===1?e.one:e.many}`:``).filter(Boolean);e.length&&(a=(e.length>1?e.slice(0,-1).join(`, `)+` and `+e[e.length-1]:e[0])+` here now`)}let c=n!==_||a!==v;n!==_&&(_=n,o.state.innerHTML=n),a!==v&&(v=a,o.within.textContent=a),c&&(h=o.card.offsetHeight)}let C=(e,t,n,r,i)=>Math.max(0,Math.min(e+n,i.right)-Math.max(e,i.left))*Math.max(0,Math.min(t+r,i.bottom)-Math.max(t,i.top));function w(e){e=e.slice().sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let t=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),n=e=>{let n=[];for(let r of e){for(;n.length>1&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}return n.pop(),n};return n(e).concat(n(e.reverse()))}let T=(e,t,n)=>{let r=0;for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=(o[0]-a[0])*(n-a[1])-(o[1]-a[1])*(t-a[0]);if(s!==0){if(r&&Math.sign(s)!==r)return!1;r=Math.sign(s)}}return!0};function E(r,i){let a=t.clientWidth,o=t.clientHeight,{W:s,D:c}=n.meta,l=1/0,u=-1/0,f=1/0,p=-1/0;for(let e of r.poly)for(let t of[0,1.02]){let[r,i]=n.project(e[0],e[1],t);l=Math.min(l,r),u=Math.max(u,r),f=Math.min(f,i),p=Math.max(p,i)}let g={left:l-10,right:u+10,top:f-10,bottom:p+10},_=[];for(let[e,t]of[[0,0],[s,0],[s,c],[0,c]])for(let r of[0,1.02])_.push(n.project(e,t,r));let v=w(_),b={x:16,y:92},x={x:Math.max(16,a-16-m),y:Math.max(92,o-122-h)},[S,E]=i,D=null;for(let t=b.y;;t+=44){let n=Math.min(t,x.y);for(let t=b.x;;t+=44){let r=Math.min(t,x.x),i=0;for(let e=0;e<4;e++)for(let t=0;t<5;t++)T(v,r+m*(e+.5)/4,n+h*(t+.5)/5)&&i++;let a=e(S,r,r+m),o=e(E,n,n+h),s=Math.hypot(S-a,E-o),c=i*105+C(r,n,m,h,g)*.5+s*15+Math.max(0,46-s)*400;for(let e of y)c+=C(r,n,m,h,e)*1.2+(C(r-12,n-12,m+24,h+24,e)>0?900:0);if(d&&Math.abs(r-d.x)<1&&Math.abs(n-d.y)<1&&(c-=700),(!D||c<D.cost)&&(D={x:r,y:n,cost:c}),t>=x.x)break}if(t>=x.y)break}return d=D,D}function D(t,n,r,i){let a,s,c,l;if(t<r)a=r,s=e(n-34,i+22,i+h-22),c=a-Mm,l=s;else if(t>r+m)a=r+m,s=e(n-34,i+22,i+h-22),c=a+Mm,l=s;else if(n<i)a=e(t+30,r+22,r+m-22),s=i,c=a,l=s-Mm;else if(n>i+h)a=e(t+30,r+22,r+m-22),s=i+h,c=a,l=s+Mm;else{o.line.setAttribute(`d`,``),o.halo.setAttribute(`d`,``);return}a===r&&c<t&&(c=t),a===r+m&&c>t&&(c=t),s===i&&l<n&&(l=n),s===i+h&&l>n&&(l=n);let u=`M${t.toFixed(1)} ${n.toFixed(1)}L${c.toFixed(1)} ${l.toFixed(1)}L${a.toFixed(1)} ${s.toFixed(1)}`;o.line.setAttribute(`d`,u),o.halo.setAttribute(`d`,u)}return{get room(){return l?c:null},relayout:b,update(e,t,r){e&&(u=r);let i=e||(r-u<130?c:null);if(!i){l&&(l=!1,o.card.dataset.on=`0`,o.leader.dataset.on=`0`,d=null);return}if(i!==c||!l){let e=i!==c;c=i,e&&(x(c),d=null),(!l||e)&&(o.leader.dataset.on=`0`,o.leader.getBoundingClientRect(),g=!l),l=!0,o.card.dataset.on=`1`,o.leader.dataset.on=`1`,s.matches||b()}else Math.floor(r/400)!==Math.floor((r-t*1e3)/400)&&S(c);let _=n.project(c.label[0],c.label[1],.06);if(o.dot.setAttribute(`cx`,_[0].toFixed(1)),o.dot.setAttribute(`cy`,_[1].toFixed(1)),o.ring.setAttribute(`cx`,_[0].toFixed(1)),o.ring.setAttribute(`cy`,_[1].toFixed(1)),s.matches){let e=o.card.getBoundingClientRect();m=e.width,h=e.height,D(_[0],_[1],e.left,e.top);return}let v=E(c,_);g?(f=v.x,p=v.y,g=!1):(f=a(f,v.x,13,t),p=a(p,v.y,13,t)),o.card.style.transform=`translate3d(${f.toFixed(1)}px, ${p.toFixed(1)}px, 0)`,D(_[0],_[1],f,p)}}}var Pm=`http://www.w3.org/2000/svg`,Fm=(e,t={},n)=>{let r=document.createElementNS(Pm,e);for(let e in t)r.setAttribute(e,t[e]);return n&&n.appendChild(r),r},Im=e=>+e.toFixed(3),Lm=e=>Math.round(e*1e3).toLocaleString(`en-CA`),Rm=.56,zm=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Bm=e=>Math.round(255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)),Vm=e=>[1,3,5].map(t=>zm(parseInt(e.slice(t,t+2),16)/255)),Hm=Vm(`#F3ECDF`),Um=Vm(`#14201A`),Wm=Vm(`#1C3B23`),Gm=Vm(`#C3D8B8`),Km=(e,t,n)=>`rgb(${Bm(e[0]+(t[0]-e[0])*n)} ${Bm(e[1]+(t[1]-e[1])*n)} ${Bm(e[2]+(t[2]-e[2])*n)})`,qm={S:{b:[1,0],n:[0,-1],left:()=>[0,0],along:e=>e[0],long:!0},N:{b:[-1,0],n:[0,1],left:(e,t)=>[e,t],along:(e,t)=>t-e[0],long:!0},W:{b:[0,-1],n:[-1,0],left:(e,t)=>[0,t],along:(e,t,n)=>n-e[1],long:!1},E:{b:[0,1],n:[1,0],left:e=>[e,0],along:e=>e[1],long:!1}};function Jm(t,n,i){let{W:a,D:o,T:s,ext:c,cut:l}=i.meta,u=Fm(`svg`,{class:`notes`,"aria-hidden":`true`});t.insertBefore(u,t.querySelector(`.veil`));let d=Fm(`g`,{class:`sheet`},u),f=Fm(`g`,{class:`sheet`},u),p=Fm(`g`,{class:`ways`},u),m=Fm(`g`,{class:`ways`},u),h=i.meta.tall||2.1,g={},_={};for(let e in qm){let t=qm[e],[n,r]=t.left(a,o),i=t.long?a:o;g[e]=Fm(`g`,{class:`side`,"data-on":`0`,transform:`matrix(${t.b[0]} ${t.b[1]} ${t.n[0]} ${t.n[1]} ${n} ${r})`},d),t.long&&(_[e]=Fm(`g`,{class:`side`,"data-on":`0`,transform:`matrix(${-t.b[0]} ${-t.b[1]} ${-t.n[0]} ${-t.n[1]} ${n+t.b[0]*i} ${r+t.b[1]*i})`},f))}let v={S:[],N:[],W:[],E:[]},y={S:[],N:[]};for(let e of[`S`,`N`]){let t=i.rooms.map(e=>({name:e.name,x0:Math.min(...e.poly.map(e=>e[0])),x1:Math.max(...e.poly.map(e=>e[0])),y0:Math.min(...e.poly.map(e=>e[1])),y1:Math.max(...e.poly.map(e=>e[1]))})).filter(t=>e===`S`?t.y0<.01:t.y1>o-.01).sort((e,t)=>e.x0-t.x0);t.forEach((n,r)=>{let i=r?(t[r-1].x1+n.x0)/2:0,c=r+1<t.length?(n.x1+t[r+1].x0)/2:a;r&&n.x0-t[r-1].x1<s*2&&v[e].push([i,0]),y[e].push({name:n.name,a:qm[e].along([i,0],a,o),b:qm[e].along([c,0],a,o)})})}for(let e of i.doors){let t=e.hinge[0]<0?`W`:e.hinge[0]>a?`E`:null;t&&v[t].push([0,e.hinge[1]],[0,e.hinge[1]+e.w*Math.sin(e.closed*Math.PI/180)])}let b=i.doors.filter(e=>e.label).map(e=>{let t=e.hinge[0]<0?`W`:e.hinge[0]>a?`E`:e.hinge[1]<0?`S`:`N`,n=qm[t],[r,i]=n.left(a,o),s=n.long?a:o,l=e.closed*Math.PI/180;return{id:t,label:e.label,L:s,s:n,lx:r,ly:i,poly:null,under:!1,mid:n.along([e.hinge[0]+e.w/2*Math.cos(l),e.hinge[1]+e.w/2*Math.sin(l)],a,o),by:(n.b[1]||n.b[0])*(e.hinge[0]<0?.46:.78),out:e.auto===!1?c+.12:c/2+e.w+.14,at:e.hinge[0]<0||e.hinge[0]>a?[e.hinge[0],e.hinge[1]+e.w/2]:[e.hinge[0]+e.w/2,e.hinge[1]],nearIs:`matrix(${n.b[0]} ${n.b[1]} ${n.n[0]} ${n.n[1]} ${r} ${i})`,farIs:`matrix(${-n.b[0]} ${-n.b[1]} ${-n.n[0]} ${-n.n[1]} ${r+n.b[0]*s} ${i+n.b[1]*s})`,near:Fm(`g`,{class:`side`,"data-on":`0`},p),far:Fm(`g`,{class:`side beyond`,"data-on":`0`},m)}}),x=0,S={},C=``,w=0,T=!1,E=.4,D=``,O=-1,k=null,A=-1,j=null,M=-1,N=-1,P=30,F=1,ee={long:2,short:1.6,far:.9},I={};function L(e,t,n,r,i,a={}){let o=Fm(`text`,{transform:`translate(${Im(n)} ${Im(r)}) scale(${Im(i/10)})`,...a},e);return o.style.strokeWidth=`calc(${Im(E/i*10)} * var(--hz, 1))`,o.textContent=t,o}function te(t,n){let r=[t];if(t.length*Rm*w>n-.16&&t.includes(` `)){let e=[...t].map((e,t)=>e===` `?t:-1).filter(e=>e>0),n=e.reduce((e,n)=>Math.abs(n-t.length/2)<Math.abs(e-t.length/2)?n:e,e[0]);r=[t.slice(0,n),t.slice(n+1)]}let i=Math.max(...r.map(e=>e.length))*Rm*w;return{lines:r,h:w*e((n-.2)/i,.8,1)}}function R(t){let n=qm[t],r=g[t],i=n.long?a:o,s=w*1.16;r.replaceChildren();let l=(y[t]||[]).map(e=>({x:(e.a+e.b)/2,...te(e.name,Math.abs(e.b-e.a))})),u=Math.max(0,...l.map(e=>e.lines.length)),d=c+.26;for(let e of l)e.lines.forEach((t,n)=>L(r,t,e.x,d+w*.74+n*s,e.h,{"text-anchor":`middle`}));let f=v[t].map(t=>e(n.along(t,a,o),0,i)),p=[0,...f.filter(e=>e>.05&&e<i-.05&&f.filter(t=>Math.abs(t-e)<.02).length===1).sort((e,t)=>e-t),i],m=!T&&p.length>2,h=Math.max(d+(u?u*s+.08:.04),S[t]||0)+w*.95,_=m?h+w*.95+.22:h,b=c+.13,x=.13,C=`M-0.13 ${Im(_)}H${Im(i+x)}`,E=``,D=(e,t)=>{E+=`M${Im(e-.075)} ${Im(t+.075)}L${Im(e+.075)} ${Im(t-.075)}`};for(let e of[0,i])C+=`M${Im(e)} ${Im(b)}V${Im(_+x)}`,D(e,_);return L(r,Lm(i),i/2,_-.075,w,{"text-anchor":`middle`,class:`figure`}),m&&(C+=`M-0.13 ${Im(h)}H${Im(i+x)}`,p.forEach((e,n)=>{D(e,h),n&&n<p.length-1&&(C+=`M${Im(e)} ${Im(S[t]?S[t]-.1:b)}V${Im(h+x)}`),n&&L(r,Lm(e-p[n-1]),(e+p[n-1])/2,h-.075,w,{"text-anchor":`middle`,class:`figure`})})),Fm(`path`,{class:`hair`,d:C},r),Fm(`path`,{class:`tick`,d:E},r),I[t]=n.long&&!T?ie(r,_+x+.42):null,_+x+.06}function ne(){let e={};for(let t of b){t.near.replaceChildren(),t.far.replaceChildren();let n=x*.6,r=t.label.length*Rm*x/2,i=Math.min(Math.max(t.mid+t.by,Math.min(r,t.mid)),Math.max(t.L-r,t.mid));Fm(`path`,{class:`solid`,d:`M${Im(t.mid)} ${Im(t.out)}l${Im(n*.62)} ${Im(n)}h${Im(-n*1.24)}z`},t.near),L(t.near,t.label,i,t.out+n+x*1.04,x,{"text-anchor":`middle`}),L(t.far,t.label,t.L-i,-(c+.06),x,{"text-anchor":`middle`});let a=t.label.length*Rm*x/2+.28,o=t.out-.28,s=t.out+n+x*1.04+.3,l=(e,n)=>[t.lx+t.s.b[0]*e+t.s.n[0]*n,t.ly+t.s.b[1]*e+t.s.n[1]*n],u=Math.min(t.mid-.3,i-a),d=Math.max(t.mid+.3,i+a);t.poly=[l(u,o),l(d,o),l(d,s),l(u,s)],e[t.id]=Math.max(e[t.id]||0,t.out+n+x*1.04+.3+x*.34)}return e}function re(e){let t=_[e],n=w*1.16;t.replaceChildren();let r=1;for(let i of y[e]){let{lines:e,h:o}=te(i.name,Math.abs(i.b-i.a));r=Math.max(r,e.length),e.forEach((r,s)=>L(t,r,a-(i.a+i.b)/2,-(c+.17)-(e.length-1-s)*n,o,{"text-anchor":`middle`}))}return c+.17+r*n}function ie(e,t){let n=Fm(`g`,{class:`block`},e),r=w*2.05,i=w*.9,a=t+r*.7;L(n,`Ground floor`,-.03,a,r,{class:`title`}),a+=i*1.75,L(n,`Walls cut ${l.toFixed(1)} m above the floor`,0,a,i,{class:`quiet`}),a+=i*1.32,L(n,`Dimensions in millimetres`,0,a,i,{class:`quiet`}),a+=i*1.2;let o=.085;Fm(`path`,{class:`hair`,d:`M0 ${Im(a)}h5v${o}h-5z`},n),Fm(`path`,{class:`solid`,d:`M0 ${Im(a)}h1v${o}h-1zM2 ${Im(a)}h3v${o}h-3z`},n);for(let e of[0,1,2,5])L(n,String(e),e,a+o+i*.98,i,{"text-anchor":`middle`,class:`quiet figure`});return L(n,`m`,5+i*.5,a+o+i*.98,i,{class:`quiet`}),n}return{get reach(){return ee},layout(t,n){let r=e(10.6/(.8*t),.26,.46);P=t,Math.abs(r-w)<.004&&n===T||(w=r,T=n,E=3/(.8*t),x=e(13.5/(.8*t),.34,.78),S=ne(),ee={long:Math.max(R(`S`),R(`N`)),short:Math.max(R(`W`),R(`E`)),far:Math.max(re(`S`),re(`N`))},k=null,M=-1)},giveWay(e){for(let t of b){let n=!!(e&&t.poly&&e(t.poly));n!==t.under&&(t.under=n,t.near.dataset.under=n?`1`:`0`)}},update(t,i=0){if(Math.abs(i-A)>.004||(i===0||i===1)!=(A===0||A===1)){A=i,u.style.setProperty(`--halo`,Km(Hm,Um,i));let e=i>.78;e!==j&&(j=e,u.style.color=Km(Wm,Gm,+!!e))}let o=r(.6,1,t);if(o!==O){O=o;for(let e of[d,f])e.style.opacity=o.toFixed(3),e.style.visibility=o?`visible`:`hidden`;u.style.setProperty(`--k`,o.toFixed(3))}let s=n.rig.stamp;if(s===M&&o===N)return;M=s,N=o;let c=Math.round(e(P/n.rig.ppm,.25,1)*50)/50;c!==F&&(F=c,u.style.setProperty(`--hz`,String(c)));let p=n.project(0,0,0),m=n.project(1,0,0),v=n.project(0,1,0),y=n.project(0,0,l),x=n.project(0,0,h+.1),S=`${Im(m[0]-p[0])} ${Im(m[1]-p[1])} ${Im(v[0]-p[0])} ${Im(v[1]-p[1])}`,w=`${S} ${Im(p[0])} ${Im(p[1])} ${Im(x[1])}`;if(w!==C){C=w;for(let e of b)for(let[t,r,i]of[[e.near,e.nearIs,0],[e.far,e.farIs,h+.1]]){let[a,o]=e.at,s=n.project(a-.5,o,i),c=n.project(a+.5,o,i),l=n.project(a,o-.5,i),u=n.project(a,o+.5,i),d=[c[0]-s[0],c[1]-s[1],u[0]-l[0],u[1]-l[1]],f=n.project(a,o,i);t.setAttribute(`transform`,`matrix(${d.map(e=>e.toFixed(3)).join(` `)} ${Im(f[0]-d[0]*a-d[2]*o)} ${Im(f[1]-d[1]*a-d[3]*o)}) ${r}`)}}let T=n.rig.az,E=Math.sin(T)>0?`N`:`S`,ee=Math.cos(T)>0?`E`:`W`;if(D!==E+ee){D=E+ee;for(let e in g)g[e].dataset.on=e===E||e===ee?`1`:`0`;for(let e in _)_[e].dataset.on=e===E?`0`:`1`;for(let e of b){let t=e.id===E||e.id===ee;e.near.dataset.on=t?`1`:`0`,e.far.dataset.on=t?`0`:`1`}}if(!o)return;d.setAttribute(`transform`,`matrix(${S} ${Im(p[0])} ${Im(p[1])})`),f.setAttribute(`transform`,`matrix(${S} ${Im(y[0])} ${Im(y[1])})`);let L=I[E];if(L&&k!==D){k=D;let e=E===`S`&&ee===`W`||E===`N`&&ee===`E`;L.setAttribute(`transform`,`translate(${Im(a*(e?.4:.14))} 0)`)}}}}var Ym=.1,Xm=.26,Zm=.34,Qm=.2,$m=.35,eh=.25;function th(e,t){let{W:n,D:r}=t.meta,i=t.meta.site||[-5.2,-1.4,n+2.4,r+1.4],a=i[0],o=i[1],s=Math.ceil((i[2]-i[0])/Ym),c=Math.ceil((i[3]-i[1])/Ym),l=s*c,u=new Uint8Array(l),d=new Float32Array(l).fill(-9),f=new Float32Array(l),p=e=>Math.floor((e-a)/Ym),m=e=>Math.floor((e-o)/Ym),h=(e,t)=>e>=0&&t>=0&&e<s&&t<c;e.updateMatrixWorld(!0);let g=new Float32Array(12288),_=t=>e.traverse(e=>{if(!e.isMesh)return;for(let t=e;t;t=t.parent)if(t.name&&t.name.startsWith(`door_`))return;let n=e.geometry.attributes.position,r=e.geometry.index,i=e.matrixWorld.elements;g.length<n.count*3&&(g=new Float32Array(n.count*3));for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),a=n.getZ(e);g[e*3]=i[0]*t+i[4]*r+i[8]*a+i[12],g[e*3+1]=-(i[2]*t+i[6]*r+i[10]*a+i[14]),g[e*3+2]=i[1]*t+i[5]*r+i[9]*a+i[13]}let a=r?r.count:n.count;for(let e=0;e<a;e+=3){let n=(r?r.getX(e):e)*3,i=(r?r.getX(e+1):e+1)*3,a=(r?r.getX(e+2):e+2)*3;t(g[n],g[n+1],g[n+2],g[i],g[i+1],g[i+2],g[a],g[a+1],g[a+2])}}),v=(e,t)=>e<=$m&&e-t<.02;_((e,t,n,r,i,a,o,s,c)=>{let l=Math.max(n,a,c);v(l,Math.min(n,a,c))&&x(e,t,r,i,o,s,l,!0)});for(let e=0;e<6;e++)for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*s+t;if(d[n]>-8)continue;let r=-9;t>0&&d[n-1]>-8&&(r=Math.max(r,d[n-1])),t<s-1&&d[n+1]>-8&&(r=Math.max(r,d[n+1])),e>0&&d[n-s]>-8&&(r=Math.max(r,d[n-s])),e<c-1&&d[n+s]>-8&&(r=Math.max(r,d[n+s])),r>-8&&(d[n]=r-1e-4)}for(let e=0;e<l;e++)d[e]<-8&&(d[e]=a+e%s*Ym>0&&a+e%s*Ym<n?0:-.07);_((e,t,n,r,i,a,o,s,c)=>{let l=Math.max(n,a,c),u=Math.min(n,a,c);v(l,u)||u>=1.3||(b(e,t,r,i,l),b(r,i,o,s,l),b(o,s,e,t,l),x(e,t,r,i,o,s,l,!1))});function y(e,t,n){let r=p(e),i=m(t);if(!h(r,i))return;let a=i*s+r;n>f[a]&&(f[a]=n),n>d[a]+Qm&&(u[a]=1)}function b(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/.045));for(let a=0;a<=o;a++)y(e+(n-e)*a/o,t+(r-t)*a/o,i)}function x(e,t,n,r,i,l,h,g){let _=(n-e)*(l-t)-(i-e)*(r-t);if(Math.abs(_)<1e-5)return;let v=Math.max(0,p(Math.min(e,n,i))),y=Math.min(s-1,p(Math.max(e,n,i))),b=Math.max(0,m(Math.min(t,r,l))),x=Math.min(c-1,m(Math.max(t,r,l)));for(let c=b;c<=x;c++){let p=o+(c+.5)*Ym;for(let o=v;o<=y;o++){let m=a+(o+.5)*Ym,v=((n-e)*(p-t)-(m-e)*(r-t))/_,y=((m-e)*(l-t)-(i-e)*(p-t))/_;if(v<-.02||y<-.02||v+y>1.02)continue;let b=c*s+o;g?h>d[b]&&(d[b]=h):(h>f[b]&&(f[b]=h),h>d[b]+Qm&&(u[b]=1))}}}for(let e of t.doors){let t=(e.closed+e.swing*86)*Math.PI/180;b(e.hinge[0],e.hinge[1],e.hinge[0]+e.w*Math.cos(t),e.hinge[1]+e.w*Math.sin(t),2)}for(let e of t.furniture){if(e.t!==`ivpole`)continue;let t=.14;for(let n=m(e.y-t);n<=m(e.y+t);n++)for(let r=p(e.x-t);r<=p(e.x+t);r++)h(r,n)&&Math.hypot(a+(r+.5)*Ym-e.x,o+(n+.5)*Ym-e.y)<=t&&(u[n*s+r]=1)}let S=[[1,0,Ym],[-1,0,Ym],[0,1,Ym],[0,-1,Ym],[1,1,Ym*Math.SQRT2],[1,-1,Ym*Math.SQRT2],[-1,1,Ym*Math.SQRT2],[-1,-1,Ym*Math.SQRT2]],C=(e,t)=>Math.abs(d[t]-d[e])<=Qm;function w(e,t){let n=new Uint8Array(l),r=new Int32Array(l),i=0;for(e>=0&&(n[e]=1,r[i++]=e);i;){let e=r[--i],a=e%s,o=(e-a)/s;for(let c=0;c<8;c++){let l=S[c][0],u=S[c][1],d=a+l,f=o+u;if(!h(d,f))continue;let p=f*s+d;!n[p]&&t(p)&&C(e,p)&&(!l||!u||t(e+l)&&t(e+u*s))&&(n[p]=1,r[i++]=p)}}return n}let T=e=>{let[r,i]=t.meta.corridor||[4.6,5.8],a=p(n/2),o=m((r+i)/2);for(let t=0;t<40;t++)for(let n=o-t;n<=o+t;n++)for(let r=a-t;r<=a+t;r++)if(h(r,n)&&e(n*s+r))return n*s+r;return-1};{let e=e=>!u[e],t=w(T(e),e);for(let e=0;e<l;e++)t[e]||(u[e]=1)}let E=new Float32Array(l),D=Ym,O=Ym*Math.SQRT2;for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*s+t,r=u[n]?0:Math.min(1e3,(Math.min(t,e,s-1-t,c-1-e)+.5)*Ym);r>0&&(t>0&&(r=Math.min(r,E[n-1]+D)),e>0&&(r=Math.min(r,E[n-s]+D),t>0&&(r=Math.min(r,E[n-s-1]+O)),t<s-1&&(r=Math.min(r,E[n-s+1]+O)))),E[n]=r}for(let e=c-1;e>=0;e--)for(let t=s-1;t>=0;t--){let n=e*s+t,r=E[n];t<s-1&&(r=Math.min(r,E[n+1]+D)),e<c-1&&(r=Math.min(r,E[n+s]+D),t<s-1&&(r=Math.min(r,E[n+s+1]+O)),t>0&&(r=Math.min(r,E[n+s-1]+O))),E[n]=r}let k=e=>E[e]>=Xm,A=(e,t)=>{let n=p(e),r=m(t);return h(n,r)?E[r*s+n]:0},j=(e,t)=>{let n=p(e),r=m(t);return h(n,r)?d[r*s+n]:-.07},M=w(T(k),k),N=e=>M[e]===1,P=new Float32Array(l),F=new Int32Array(l),ee=new Uint32Array(l),I=new Uint32Array(l),L=l*2,te=new Int32Array(L),R=new Float32Array(L),ne=0,re=0,ie=(e,t)=>{if(re>=L)return;let n=re++;for(;n>0;){let e=n-1>>1;if(R[e]<=t)break;te[n]=te[e],R[n]=R[e],n=e}te[n]=e,R[n]=t},z=()=>{let e=te[0];if(--re>0){let e=te[re],t=R[re],n=0;for(;;){let e=n*2+1;if(e>=re||(e+1<re&&R[e+1]<R[e]&&e++,R[e]>=t))break;te[n]=te[e],R[n]=R[e],n=e}te[n]=e,R[n]=t}return e};function ae(e,t,n){let r=p(e),i=m(t),c=-1,l=1e9;for(let u=0;u<26&&c<0;u++)for(let d=i-u;d<=i+u;d++)for(let f=r-u;f<=r+u;f++){if(Math.max(Math.abs(f-r),Math.abs(d-i))!==u||!h(f,d))continue;let p=d*s+f;if(!N(p)||n&&!n(a+(f+.5)*Ym,o+(d+.5)*Ym))continue;let m=Math.hypot(a+(f+.5)*Ym-e,o+(d+.5)*Ym-t);m<l&&(l=m,c=p)}return c<0?null:[a+(c%s+.5)*Ym,o+(Math.floor(c/s)+.5)*Ym]}function oe(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/.05)),s=j(e,t);for(let a=0;a<=o;a++){let c=e+(n-e)*a/o,l=t+(r-t)*a/o,u=j(c,l);if(A(c,l)<i||Math.abs(u-s)>Qm)return!1;s=u}return!0}function se(e,t,n,r){let i=m(t)*s+p(e),c=m(r)*s+p(n),l=c%s,u=Math.floor(c/s);if(!N(i)||!N(c))return null;ne++,re=0,P[i]=0,F[i]=-1,ee[i]=ne,ie(i,0);let d=!1;for(;re;){let e=z();if(e===c){d=!0;break}if(I[e]===ne)continue;I[e]=ne;let t=e%s,n=(e-t)/s,r=P[e];for(let i=0;i<8;i++){let a=S[i][0],o=S[i][1],c=S[i][2],d=t+a,f=n+o;if(!h(d,f))continue;let p=f*s+d;if(I[p]===ne||!N(p)||!C(e,p)||a&&o&&(!N(e+a)||!N(e+o*s)))continue;let m=r+c*(1+1.8*Math.max(0,(.55-E[p])/.29));if(ee[p]===ne&&P[p]<=m)continue;P[p]=m,F[p]=e,ee[p]=ne;let g=Math.abs(d-l),_=Math.abs(f-u);ie(p,m+(Math.max(g,_)+.4142*Math.min(g,_))*Ym)}}if(!d)return null;let f=[];for(let e=c;e!==-1;e=F[e])f.push(a+(e%s+.5)*Ym,o+(Math.floor(e/s)+.5)*Ym);let g=[];for(let e=f.length-2;e>=0;e-=2)g.push(f[e],f[e+1]);g[0]=e,g[1]=t,g[g.length-2]=n,g[g.length-1]=r;let _=[g[0],g[1]];for(let e=0;e<g.length-2;){let t=e+2;for(;t+2<g.length&&oe(g[e],g[e+1],g[t+2],g[t+3],Zm);)t+=2;_.push(g[t],g[t+1]),e=t}return _}let ce=e=>u[e]?7:k(e)?1:2.5+16*Math.max(0,Xm-E[e]);function le(e,t,n){let r=p(e),i=m(t);if(!h(r,i))return null;let c=i*s+r;if(N(c))return[e,t];ne++,re=0,P[c]=0,F[c]=-1,ee[c]=ne,ie(c,0);let l=-1;for(;re;){let e=z();if(I[e]===ne)continue;if(I[e]=ne,N(e)){l=e;break}if(P[e]>40)break;let t=e%s,r=(e-t)/s;for(let i=0;i<8;i++){let c=t+S[i][0],l=r+S[i][1];if(!h(c,l))continue;let u=l*s+c;if(I[u]===ne||n&&!n(a+(c+.5)*Ym,o+(l+.5)*Ym))continue;let d=P[e]+S[i][2]*ce(u);ee[u]===ne&&P[u]<=d||(P[u]=d,F[u]=e,ee[u]=ne,ie(u,d))}}if(l<0)return null;let u=[];for(let e=l;e!==-1;e=F[e])u.push(e);let d=e=>a+(e%s+.5)*Ym,f=e=>o+(Math.floor(e/s)+.5)*Ym,g=t=>t===u.length-1?e:d(u[t]),_=e=>e===u.length-1?t:f(u[e]),v=(e,t,r,i)=>{let a=Math.hypot(r-e,i-t),o=Math.max(1,Math.ceil(a/.04)),c=0;for(let l=0;l<o;l++){let u=(l+.5)/o,d=e+(r-e)*u,f=t+(i-t)*u,g=p(d),_=m(f);if(!h(g,_)||n&&!n(d,f))return 1e9;c+=a/o*ce(_*s+g)}return c},y=[g(0),_(0)];for(let e=0;e<u.length-1;){let t=e+1;for(;t+1<u.length&&v(g(e),_(e),g(t+1),_(t+1))<=(P[u[e]]-P[u[t+1]])*1.04+.04;)t++;y.push(g(t),_(t)),e=t}return y}function ue(e){if(e.length<=4)return e;let t=[e[0],e[1]];for(let n=2;n<e.length-2;n+=2){let r=e[n-2],i=e[n-1],a=e[n],o=e[n+1],s=e[n+2],c=e[n+3],l=Math.hypot(r-a,i-o),u=Math.hypot(s-a,c-o),d=Math.min(.5,l/2,u/2);for(let e=0;e<4&&d>=.06;e++){let e=a+((r-a)/l+(s-a)/u)*d*.25,t=o+((i-o)/l+(c-o)/u)*d*.25;if(A(e,t)>=Math.min(.32,A(a,o)))break;d*=.55}if(d<.06){t.push(a,o);continue}let f=a+(r-a)*d/l,p=o+(i-o)*d/l,m=a+(s-a)*d/u,h=o+(c-o)*d/u;for(let e=0;e<=4;e++){let n=e/4,r=1-n;t.push(r*r*f+2*r*n*a+n*n*m,r*r*p+2*r*n*o+n*n*h)}}return t.push(e[e.length-2],e[e.length-1]),t}let de=new Map,fe=[];function pe(e,t){let n=e.id*4096+t.id,r=de.get(n);if(r)return r;let i=de.get(t.id*4096+e.id),a;if(i){a=[];for(let e=i.pts.length-2;e>=0;e-=2)a.push(i.pts[e],i.pts[e+1])}else{let n=se(e.ax,e.ay,t.ax,t.ay);n||(n=[e.ax,e.ay,t.ax,t.ay],fe.push([e.id,t.id]));let r=[],i=e.hop>0?2:0,o=t.hop>0?2:0;for(let t=e.way.length-2-i;t>=2;t-=2)r.push(e.way[t],e.way[t+1]);for(let e=0;e<n.length;e++)r.push(n[e]);for(let e=2;e<t.way.length-o;e++)r.push(t.way[e]);a=ue(r)}let o=new Float32Array(a),s=new Float32Array(a.length/2);for(let e=1;e<s.length;e++)s[e]=s[e-1]+Math.hypot(o[e*2]-o[e*2-2],o[e*2+1]-o[e*2-1]);return r={pts:o,cum:s,len:s[s.length-1],side:null},r.side=me(r),de.set(n,r),r}function me(e){let t=Math.max(2,Math.ceil(e.len/eh)+1),n=new Float32Array(t),r=new Float32Array(t),i=1;for(let r=0;r<t;r++){let t=Math.min(e.len,r*eh);for(;i<e.cum.length-1&&e.cum[i]<t;)i++;let a=Math.min(1,Math.max(0,(t-e.cum[i-1])/(e.cum[i]-e.cum[i-1]||1))),o=e.pts[i*2-2]+(e.pts[i*2]-e.pts[i*2-2])*a,s=e.pts[i*2-1]+(e.pts[i*2+1]-e.pts[i*2-1])*a;n[r]=Math.min(.2,Math.max(0,A(o,s)-.31))}for(let e=0;e<t;e++){let i=n[e];for(let r=Math.max(0,e-2);r<=Math.min(t-1,e+2);r++)i=Math.min(i,n[r]+Math.abs(r-e)*.035);r[e]=i}return r}function he(e,t){let n=Math.min(e.side.length-1.001,Math.max(0,t/eh)),r=Math.floor(n);return e.side[r]+(e.side[r+1]-e.side[r])*(n-r)}return{route:pe,nearestOpen:ae,roomAt:A,wayIn:le,sideAt:he,stands(e,t){let n=p(e),r=m(t);return h(n,r)&&N(r*s+n)},floorAt:j,highAt(e,t){let n=p(e),r=m(t);return h(n,r)?f[r*s+n]:0},picture(e=4){let t=document.createElement(`canvas`);t.width=s*e,t.height=c*e;let n=t.getContext(`2d`);for(let t=0;t<c;t++)for(let r=0;r<s;r++){let i=t*s+r;n.fillStyle=u[i]?`#1d2a1c`:k(i)?N(i)?d[i]>.2?`#b9cfe6`:d[i]>.1?`#d5e2f0`:E[i]<.55?`#e9e0cf`:`#f6f1e6`:`#d98a6a`:`#c9b99a`,n.fillRect(r*e,(c-1-t)*e,e,e)}for(let t of de.values()){n.strokeStyle=`rgba(190, 70, 40, 0.5)`,n.lineWidth=1,n.beginPath();for(let r=0;r<t.pts.length;r+=2)n[r?`lineTo`:`moveTo`]((t.pts[r]-a)/Ym*e,(c-(t.pts[r+1]-o)/Ym)*e);n.stroke()}return t},routes:de,missed:fe}}var nh=2.6,rh=40,ih=3,ah=.75,oh=.52,sh=1.115,ch=.93,lh=.178,uh=.775,dh=.36,fh=.074,ph=.16,mh=.155,hh=.062,gh=.052,_h=.1,vh=.045,yh=.066,bh=.69,xh=.158,Sh=.13,Ch=.122,wh=.044,Th=.04,Eh=.043,Dh=.036,Oh=[[0,.802],[.05,.797],[.094,.78],[.126,.748],[.142,.703],[.146,.62],[.143,.52],[.141,.46],[.137,.432],[.124,.417],[.082,.412],[0,.412]],kh=.72,Ah=.4,jh=13,Mh=.26,Nh={tubchair:.451,taskchair:.538,stool:.556,bench:.46,sofa:.427,table:.717,recliner:.494},Ph=.298,Fh=.295,Ih=0,Lh=1,Rh=2,zh=.066,Bh=.3,Vh=[2,1.85],Hh=.22,Uh=[1.9,.5],Wh=.1,Gh=.047,Kh=[{id:`clinician`,one:`clinician`,many:`clinicians`,color:`#2E6347`},{id:`admin`,one:`admin`,many:`admin`,color:`#3B5682`},{id:`patient`,one:`patient`,many:`patients`,color:`#DC7450`}],qh=Object.fromEntries(Kh.map((e,t)=>[e.id,t])),Jh=[`#EFCDB4`,`#E4BC9C`,`#D1A27C`,`#B88864`,`#93603E`,`#6B452F`],Yh=[`#2A2420`,`#4B3527`,`#73492C`,`#B98F47`,`#8C8F93`,`#D7D9DC`,`#93482B`],Xh=[.18,.33,.44,.57,.71,.8,.9,1.01],Zh=[`#C5523B`,`#3F6C8F`,`#E0B64A`,`#5E8C6A`,`#8B5A86`,`#E8E2D4`],Qh=[[`#28543D`,`#2A5A41`],[`#2B3140`,`#3A3F4B`,`#4A4438`],[`#3D4A5E`,`#5A5F6B`,`#8A7A62`,`#2F2F33`,`#6B4F3A`,`#46566B`]],$h=[[`#EFEAE0`,`#E4DED2`,`#D9E0DC`],[`#2A2623`,`#3B2E25`],[`#2A2623`,`#EFEAE0`,`#7A4B32`,`#44546A`,`#B9B2A6`]],eg={stand:[0,0,.03,.16,.16,0,0],walk:[0,.06,0,.42,.14,.07,0],run:[.08,.2,0,1.25,.28,.14,0],talk:[0,0,.05,.22,.16,0,0],use:[0,0,.82,.55,.06,.05,.16],hold:[0,0,.5,.42,.16,0,.06],sit:[0,0,.16,.86,.12,-.03,.04],work:[0,0,.72,.8,.06,.05,.16],recline:[0,0,.28,.55,.26,-.4,-.1]},tg=[[1.5,1.42],[1.56,.08],[1.2,.3]],ng=1,rg=2,ig=3,ag=4,og=5,sg=6,cg=7,lg=8,ug=9,dg=10,fg=11,pg={"Making a coffee":ng,"Making tea":rg,"Warming up lunch":ig,"Washing up":ag,"Checking the stock":og,"Picking up a box":ug,"Putting the box down":ug,"Getting a drink from the fridge":dg,"Taking a drink from the fridge":fg,"Listening to the chest":sg,"Giving an injection":cg,"Starting the IV":lg,"Taking the IV out":lg},mg=1,hg=2,gg=3,_g=4,vg={cooler:[`The last lime soda. Bold.`,`Hydration: handled`,`Sparkling, obviously`,`Read every label. Took the first one.`,`Door shut properly. Noted.`,`Cold drink acquired`],coffee:[`Coffee first`,`One flat white, coming up`,`The machine approves`,`Oat or dairy: a big decision`],fridge:[`Somebody labelled their yogurt`,`The good oat milk is back`,`Whose soup is this?`],tea:[`Kettle on. All is well.`,`Tea: the official break drink`,`Steeped to perfection. Allegedly.`],lunch:[`The microwave queue forms`,`Ninety seconds. Stir. Ninety more.`,`Leftovers, ranked highly`],open:[`Lights on, coffee on`,`The plants have been watered. Once.`],booked:[`Calendar: satisfied`,`Same time next month`,`Booked. The calendar purrs.`]},yg=12,bg=4,xg=40,Sg=12,Cg=16;function wg(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));r[e*3]=r[e*3+1]=r[e*3+2]=i}return e.setAttribute(`color`,new Ar(r,3)),e}var Tg=(e,t)=>new lo((e[0][1]<=e[e.length-1][1]?e:e.slice().reverse()).map(([e,t])=>new q(e,t)),t);function Eg(){let e=Tg(Oh,26);e.scale(kh,1,1),wg(e,(e,t)=>Math.min(1-.3*r(.71,.8,t),.82+.18*r(.416,.47,t)));let t=new fo(lh,28,20);t.scale(1,.95,1),t.translate(0,ch,0),wg(t,(e,t)=>.88+.12*r(.76,.91,t));let n=(e,t,n,r)=>{let i=e.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=t,a[e*3+1]=n,a[e*3+2]=r;return e.setAttribute(`color`,new Ar(a,3)),e},a=(e,t)=>{let r=new Z(t);return n(e,r.r,r.g,r.b)},o=(e,t,n)=>[n*Math.cos(t)*Math.cos(e),ch+n*.95*Math.sin(t),n*Math.cos(t)*Math.sin(e)],s=(e,t,n,r,i,a)=>{let s=new fo(1,12,10);return s.scale(r,i,a),s.rotateZ(t),s.rotateY(-e),s.translate(...o(e,t,n)),s},c=e=>{let t=new fo(1,10,8);return t.scale(.024,.034,.015),t.translate(-.014,.906,e*lh*.975),n(t,.92,.9,.89)},l=e=>n(s(e*i(50),i(-26),lh*.966,.012,.027,.034),1,.74,.7),u=ld([t,c(1),c(-1),l(1),l(-1)]),d=i(26),f=i(-8),p=e=>a(s(e*d,f,lh*.978,.012,.037,.027),`#2B211C`),m=e=>a(s(e*d-i(5.5),f+i(6),.184584,.005,.0105,.009),`#FFFFFF`),h=new po(.027,.0068,5,9,Math.PI*.56);h.rotateZ(Math.PI+Math.PI*.44/2),h.rotateY(Math.PI/2),h.rotateZ(i(-15)),h.translate(...o(0,i(-15),lh*.99));let g=ld([p(1),p(-1),m(1),m(-1),a(h,`#6E3A33`)]),_=e=>a(s(e*d,f-i(2),lh*.982,.007,.0062,.029),`#2B211C`),v=ld([_(1),_(-1),a(h.clone(),`#6E3A33`)]),y=(e,t,n=.025)=>{let r=new fo(lh+n,72,22,0,Math.PI*2,0,i(e));return r.scale(1,.95,1),r.rotateZ(i(t)),r.translate(0,ch,0),r},b=(e,t,n,r,a,o,s=0,c=0)=>{let l=new fo(1,14,10);return l.scale(e,t,n),s&&l.rotateZ(i(s)),c&&l.rotateY(i(c)),l.translate(r,ch+a,o),l},x=(e,t,n,r=.94)=>{let a=i(t),o=i(n),s=lh*r;return b(e,e*.92,e,s*Math.cos(o)*Math.cos(a),s*.95*Math.sin(o),s*Math.cos(o)*Math.sin(a))},S=(e,t=0,n=64)=>{let r=new fo(.195,18,8,Math.PI-i(n),i(n*2),i(16),i(e-16));return r.scale(1,.95,1),t&&r.rotateX(i(t)),r.translate(.015,.934,0),r},C=[y(84,28),S(68,17),b(.062,.04,.085,.085,.152,.03,-18,12)],w=new fo(.209,22,8,i(-126),i(252),i(50),i(78));w.scale(1,.95,1),w.translate(0,ch,0);let T=[y(90,20),w,S(71,0,70)],E=[y(86,26),b(.074,.066,.074,-.05,.204,0)],D=Tg([[0,.03],[.036,.02],[.054,-.03],[.056,-.085],[.044,-.14],[.02,-.185],[0,-.196]],12);D.rotateZ(i(-36)),D.translate(-.152,.9800000000000001,0);let O=[y(88,27),D,b(.03,.03,.05,-.165,.055,0),S(65,-15)],k=[y(90,22,.03),x(.15,0,90,.5)];for(let e of[38,322])k.push(x(.108,e,58,.72));for(let e of[100,180,260])k.push(x(.135,e,22,.72));for(let e of[125,180,235])k.push(x(.115,e,-10,.8));for(let e of[88,272])k.push(x(.1,e,5,.82));let A=[y(86,24),S(68,0,66),b(.064,.06,.064,-.03,.158,.108),b(.064,.06,.064,-.03,.158,-.108)],j=[y(80,25,.012)],M=new po(.19899999999999998*Math.sin(i(76)),.0155,8,28);M.scale(1,1,1.9),M.rotateX(Math.PI/2),M.translate(0,.18904999999999997*Math.cos(i(76))+.012,0),M.rotateZ(i(9)),M.translate(0,ch,0);let N=[y(80,9,.03),M,b(.052,.05,.052,-.028,.212,0)],P=[.05,0,.04,-.045,null,0,null,null],F=[C,T,E,O,k,A,j,N].map((e,t)=>wg(ld(e),(e,n,i)=>{let a=.88+.12*r(.73,1.05,n);return P[t]!==null&&(a*=.93+.07*Math.sin(Math.atan2(i,e-.02)*9+(n-ch)*20),a*=1+.13*Math.exp(-(((n-ch-.112)/.021)**2))*r(.1,.15,Math.hypot(e,i)),n>1.02&&e>-.07&&e<.2&&(a*=1-.2*Math.exp(-(((i-P[t])/.013)**2)))),a})),ee=Ah,I=[];for(let e=0;e<=5;e++){let t=e/5*Math.PI/2;I.push([Math.sin(t),ee*Math.cos(t)])}for(let e=0;e<=5;e++){let t=e/5*Math.PI/2;I.push([Math.cos(t),-1-ee*Math.sin(t)])}let L=wg(Tg(I,16),(e,t)=>.84+.16*r(.1,-.45,t)),te=e=>{for(let t=1;t<Oh.length;t++)if(e>=Oh[t][1]){let[n,r]=Oh[t-1],[i,a]=Oh[t];return i+(n-i)*((e-a)/(r-a||1))}return 0},R=(e,t,n=.004)=>[kh*Math.sqrt(Math.max(te(e)**2-t*t,0))+n,e,t],ne=new J(0,1,0),re=new Kt,ie=new J,z=(e,t,n)=>e.slice(1).map((r,i)=>{let o=e[i];ie.set(r[0]-o[0],r[1]-o[1],r[2]-o[2]);let s=new Ta(t,t,ie.length()+t,6);return s.applyQuaternion(re.setFromUnitVectors(ne,ie.normalize())),s.translate((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),a(s,n)}),ae=(e,t,n,r,i)=>a(new wa(t,n,r).translate(e[0],e[1],e[2]),i),oe=(e,t,n)=>a(new fo(t,8,6).translate(e[0],e[1],e[2]),n),se=(e,t)=>[R(.784,e*.06),R(.742,e*.066),R(.7,e*.06),R(t,e*.05)],ce=new Ta(.024,.024,.014,12).rotateZ(Math.PI/2).translate(...R(.618,.05,.011)),le=ld([...z(se(1,.636),.0095,`#30343A`),...z(se(-1,.668),.0095,`#30343A`),a(ce,`#C9CED2`),oe(R(.656,-.039,.008),.0095,`#C9CED2`),oe(R(.656,-.061,.008),.0095,`#C9CED2`)].map(e=>e.toNonIndexed())),ue=e=>z([R(.788,e*.058),R(.745,e*.05),R(.7,e*.034),R(.648,e*.012),R(.612,0)],.006,`#EFE9DC`),de=ld([...ue(1),...ue(-1),ae(R(.578,0,.005),.007,.062,.046,`#F6F4EF`),ae(R(.598,0,.0065),.007,.014,.046,`#2E6347`)].map(e=>e.toNonIndexed())),fe=(e,t)=>{let n=Tg([[te(e+t)+.0026,e+t],[te(e)+.003,e],[te(e-t)+.0026,e-t]],26);return n.scale(kh,1,1),a(n,`#F4EFE4`)};return{body:e,head:u,face:g,shut:v,hair:F,limb:L,kit:[le,de,null,ld([.47,.535,.6,.665,.73].map(e=>fe(e,.0125).toNonIndexed())),ld([...z([.796,.75,.7,.62,.52,.432].map(e=>R(e,0,.002)),.0046,`#3B3A3D`),oe(R(.742,0,.007),.0085,`#C9CED2`)].map(e=>e.toNonIndexed()))]}}function Dg(){let e=(e,t)=>{let n=new Z(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new Ar(i,3)),e};return{cup:ld([e(new Ta(.037,.03,.078,14),`#F3EFE6`),e(new Ta(.031,.031,.004,12).translate(0,.038,0),`#4A3020`)]),box:ld([e(new wa(.2,.165,.25),`#C6A57A`),e(new wa(.203,.004,.05).translate(0,.083,0),`#E6D8BA`),e(new wa(.004,.05,.05).translate(.1,.06,0),`#E6D8BA`),e(new wa(.004,.05,.05).translate(-.1,.06,0),`#E6D8BA`)]),rod:new Ta(1,1,1,8).translate(0,-.5,0),slab:new wa(1,1,1)}}function Og(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`#fff`),n.addColorStop(.45,`#8a8a8a`),n.addColorStop(1,`#000`),t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new ba(e);return r.colorSpace=``,r}function kg(t,n,r){let i=1;for(;i<t.cum.length-1&&t.cum[i]<n;)i++;let a=(i-1)*2,o=i*2,s=t.cum[i]-t.cum[i-1]||1,c=e((n-t.cum[i-1])/s,0,1),l=t.pts[o]-t.pts[a],u=t.pts[o+1]-t.pts[a+1],d=Math.sqrt(l*l+u*u)||1;return r.x=t.pts[a]+l*c,r.y=t.pts[a+1]+u*c,r.hx=l/d,r.hy=u/d,r}var Ag={x:0,y:0,hx:1,hy:0},jg={x:0,y:0,hx:1,hy:0},Mg={x:0,y:0,hx:1,hy:0},Ng=.7;function Pg(t,n,i,a=0,o=0){let s=t.r,c=e((n-t.t0)/(t.t1-t.t0),0,1),l=a?Math.max(0,(c-Ng)/.30000000000000004):o>0?Math.max(0,(c-o)/(1-o)):c;i.w=c;let u=s.len*(l+(r(0,1,l)-l)*.5),d=Math.min(Mh,u,s.len-u);if(kg(s,u,i),i.s=u,d>.02){kg(s,u-d,Ag),kg(s,u+d,jg),i.x=(Ag.x+2*i.x+jg.x)/4,i.y=(Ag.y+2*i.y+jg.y)/4;let e=jg.x-Ag.x,t=jg.y-Ag.y,n=Math.sqrt(e*e+t*t);n>1e-4&&(i.hx=e/n,i.hy=t/n)}return i}function Fg(t,n){let r=1,a=e=>t.rooms.find(t=>t.id===e),o=e=>e.x==null?e.poly?[e.poly.reduce((e,t)=>e+t[0],0)/e.poly.length,e.poly.reduce((e,t)=>e+t[1],0)/e.poly.length]:[(e.x0+e.x1)/2,(e.y0+e.y1)/2]:[e.x,e.y],s=(e,t)=>{let n=a(t);return!!n&&c(...o(e),n.poly)},l=(e,n)=>t.furniture.filter(t=>t.t===e&&s(t,n)),u=e=>{let t=a(e).poly;return[t.reduce((e,t)=>e+t[0],0)/t.length,t.reduce((e,t)=>e+t[1],0)/t.length]},d=(e,t,n,r)=>Math.atan2(r-t,n-e)*180/Math.PI,f=(e,a,{lift:o=0,face:s=null,pose:l=`stand`,away:u=!1,sat:d=l===`sit`||l===`work`||l===`recline`,legs:f=Ih,fwd:m=0,edge:h=null,perch:g=0,reach:_=0}={})=>{let v=t.rooms.find(t=>c(e,a,t.poly)),y=v&&((e,t)=>c(e,t,v.poly)),b=v&&n.wayIn(e,a,y)||n.wayIn(e,a)||[...n.nearestOpen(e,a)||[e,a],e,a],x=n.floorAt(b[0],b[1]),S=Math.max(0,o-Math.max(0,x)),C=0,w=0;if(!u&&(d||S>=.12)){let t=p(e,a,y,s==null?null:i(s));if(t)b=[...t.way,e,a],w=t.over,x=n.floorAt(t.x,t.y),S=Math.max(0,o-Math.max(0,x)),C=Math.hypot(t.x-e,t.y-a);else{b=[b[0],b[1],e,a],C=Math.hypot(b[0]-e,b[1]-a);for(let t=C;t>.2;t-=.04)w=Math.max(w,n.highAt(e+(b[0]-e)*t/C,a+(b[1]-a)*t/C))}}let T=0;if(C>0&&d&&s!=null){let t=i(s),r=Math.cos(t),c=Math.sin(t),l=b[b.length-4],u=b[b.length-3];for(let t of[Wh,Wh*.5]){let i=!0;for(let s=.15;s<.95&&i;s+=.1){let d=t*6.75*s*s*(1-s)+.14;n.highAt(e+(l-e)*s-r*d,a+(u-a)*s-c*d)>o+.5&&(i=!1)}if(i){T=t;break}}}return{id:r++,x:e,y:a,lift:S,face:s==null?null:i(s),pose:l,at:eg[l],sat:d,legs:f,fwd:d?m:0,edge:h,perch:g,reach:_,ax:b[0],ay:b[1],way:b,floor:x,away:u,hop:C,over:w,bow:T}};function p(e,t,r,i){let a=[];for(let o of[.42,.5,.58,.68,.8])for(let s=0;s<24;s++){let c=s/24*Math.PI*2,l=Math.cos(c),u=Math.sin(c),d=e+o*l,f=t+o*u,p=n.roomAt(d,f);if(p<.1||r&&!r(d,f))continue;let m=0,h=0;for(let r=o;r>.2;r-=.04)m=Math.max(m,n.highAt(e+r*l,t+r*u)),r>.24&&(h=Math.max(h,n.highAt(e+r*l-.15*u,t+r*u+.15*l),n.highAt(e+r*l+.15*u,t+r*u-.15*l))),r>.34&&(h=Math.max(h,n.highAt(e+r*l-.23*u,t+r*u+.23*l),n.highAt(e+r*l+.23*u,t+r*u-.23*l)));let g=0,_=0;if(i!=null){let r=Math.cos(i),a=Math.sin(i);for(let e of[.16,.24,.32])n.highAt(d+e*r,f+e*a)>n.floorAt(d,f)+.25&&(_=1);for(let i=o*.8;i>o*.3;i-=.04)g=Math.max(g,n.highAt(e+i*l+.22*r,t+i*u+.22*a))}let v=Math.max(m,g,h-.16);a.push({x:d,y:f,over:v,score:v*3+o*.8+Math.max(0,.22-p)*9+Math.max(0,.3-p)*1.6+_*1.2})}a.sort((e,t)=>e.score-t.score);let o=null;for(let e of a.slice(0,10)){let t=n.wayIn(e.x,e.y,r);if(!t)continue;let i=0,a=!0,s=0;for(let e=0;e+3<t.length&&a;e+=2){let r=t[e+2]-t[e],o=t[e+3]-t[e+1],c=Math.hypot(r,o),l=Math.max(1,Math.ceil(c/.05));for(let i=0;i<=l;i++){let u=n.roomAt(t[e]+r*i/l,t[e+1]+o*i/l);u<.05?a=!1:u<.2&&(s+=c/(l+1))}i+=c}a&&(e.score+=i*.4+s*.8,e.way=t,(!o||e.score<o.score)&&(o=e))}return o}let m=(e,t={})=>f(e.x,e.y,{lift:Nh[e.t]*(e.s||1)+(e.z||0)-Fh,face:e.rot,pose:`sit`,...e.t===`tubchair`?{legs:Lh,fwd:.04,edge:.27*(e.s||1)}:{legs:Ih,fwd:e.high?.02:-.03,edge:.245,reach:t.pose===`work`?zh:0},...t}),h=e=>{let t=[],n=(e.h||Nh.bench)-Fh,r=(t,n)=>{let r=1e9,i=-1e9;return e.poly.forEach((a,o)=>{let s=e.poly[(o+1)%e.poly.length];if((a[t]-n)*(s[t]-n)>0||a[t]===s[t])return;let c=a[1-t]+(n-a[t])/(s[t]-a[t])*(s[1-t]-a[1-t]);r=Math.min(r,c),i=Math.max(i,c)}),[r,i]};for(let i of[0,1]){let a=e.poly.map(e=>e[i]),o=Math.min(...a),s=Math.max(...a),c=Math.floor((s-o)/.8);for(let e=0;e<c;e++){let a=o+(e+.5)/c*(s-o),[l,u]=r(i,a);if(u-l>1.1||u-l<.25)continue;let d=u-l>.72,p=(l+u)/2,m=f(i?p:a,i?a:p,{lift:n,pose:`sit`,edge:(u-l)/2,...d?{legs:Lh}:{perch:zh}});m.face=i?m.ax>m.x?0:Math.PI:m.ay>m.y?Math.PI/2:-Math.PI/2,t.push(m)}}return t},g={rooms:{}},{W:_}=t.meta,v=t.meta.site||[-5.2,-1.4,_+2.4,t.meta.D+1.4];g.front=[4.1,5.4,6.6,7.7,8.6].map(e=>f(v[0]+.5,e,{away:!0})),g.back=f(Math.min(v[2]-.5,_+1.5),6.7,{away:!0});let y=t.furniture.find(e=>e.t===`reception_desk`);if(g.frontDesk=l(`taskchair`,`reception`).sort((e,t)=>e.y-t.y).map(e=>m(e,{pose:`work`})),y){let e=y.poly.map(e=>e[1]),t=Math.min(...e),n=Math.max(...e),r=e=>Math.min(...y.poly.map((t,n)=>{let r=y.poly[(n+1)%y.poly.length];return(t[1]-e)*(r[1]-e)<=0&&t[1]!==r[1]?t[0]+(e-t[1])/(r[1]-t[1])*(r[0]-t[0]):1e9}));g.counter=[.34,.74].map(e=>{let i=t+(n-t)*e;return f(r(i)-.52,i,{face:11,pose:`talk`})}),g.behindDesk=f(Math.max(...y.poly.map(e=>e[0]))+.68,(t+n)/2+.46,{face:190,pose:`talk`})}let b=t.furniture.find(e=>e.t===`coffee`);g.coffee=b?f(b.x-.52,b.y-.7,{face:62,pose:`use`}):g.behindDesk;let x=t.furniture.find(e=>e.t===`counter`&&e.fridge);g.cooler=x?f(x.fridge[0]+.22,x.y0-.44,{face:90,pose:`use`}):null,g.waiting=[...l(`tubchair`,`waiting`).map(e=>m(e)),...t.furniture.filter(e=>e.t===`bench`).flatMap(e=>h(e))];for(let e of t.rooms.filter(e=>e.use)){let[n]=u(e.id),r=g.rooms[e.id]={};if(e.kind===`exam`){let t=l(`examtable`,e.id)[0],i=l(`stool`,e.id)[0],a=l(`taskchair`,e.id)[0],o=t.x<n?1:-1;r.patient=()=>r.onTable,r.onTable=f(t.x+o*.04,t.y,{lift:Nh.table-Fh,face:o>0?0:180,pose:`sit`,perch:zh,edge:.29}),r.beside=()=>r.stool,r.stool=f(i.x,i.y,{lift:Nh.stool-Fh,face:d(i.x,i.y,t.x,t.y),pose:`talk`,sat:!0,perch:zh,edge:.166}),r.chart=m(a,{pose:`work`})}else if(e.kind===`exercise`){let a=l(`treadmill`,e.id)[0],o=l(`bodycomp`,e.id)[0],s=l(`counter`,e.id)[0],u=i(a.rot),p=a.x-.19*Math.cos(u),m=a.y-.19*Math.sin(u);r.belt=f(p,m,{lift:.225,face:a.rot,pose:`run`}),r.scale=f(o.x,o.y-.06,{lift:.085,face:o.rot,pose:`hold`}),r.patient=e=>e.label.startsWith(`VO`)?r.belt:r.scale;let h=p<n?.98:-.98,g=m-.12;r.coach=f(p+h,g,{face:d(p+h,g,p,m),pose:`talk`}),r.reading=f(o.x-.72,o.y-.5,{face:d(o.x-.72,o.y-.5,o.x,o.y),pose:`talk`}),r.beside=e=>e.label.startsWith(`VO`)?r.coach:r.reading,r.chart=s?f(s.x0-.34,(s.y0+s.y1)/2,{face:0,pose:`use`}):r.coach;let _=t.furniture.find(t=>t.t===`walltv`&&c(t.x+.3*Math.cos(i(t.rot)),t.y+.3*Math.sin(i(t.rot)),e.poly));if(_){let e=Math.min(o.y-.95,_.y+.78),t=_.x-.5,n=_.x-1.07;r.review=f(t,e,{face:d(t,e,_.x,_.y+.2),pose:`talk`}),r.explain=f(n,e+.14,{face:d(n,e+.14,_.x,_.y+.35),pose:`talk`}),r.after=e=>e.label.startsWith(`VO`)?null:r.review,r.besideAfter=e=>e.label.startsWith(`VO`)?null:r.explain}}else if(e.kind===`diagnostic`){let t=l(`recliner`,e.id)[0],n=l(`ivpole`,e.id)[0],i=l(`taskchair`,e.id)[0];r.patient=()=>r.recliner,r.recliner=f(t.x,t.y,{lift:Nh.recliner-Fh,face:t.rot,pose:`recline`,legs:Rh,fwd:.13});let a=(n?n.x:t.x)-.42,o=(n?n.y:t.y-.7)-.12;r.bedside=f(a,o,{face:d(a,o,t.x,t.y),pose:`talk`}),r.beside=()=>r.bedside,r.chart=m(i,{pose:`work`})}}let S=t.furniture.find(e=>e.t===`sectional`);if(g.sofa=[],S){let e=(S.z||0)+Nh.sofa-Fh,t=.92;g.sofa.push(f(S.x0+t+.22,S.y0+t-.12,{lift:e-.008,face:90,pose:`sit`,perch:zh,edge:.12}),f(S.x0+.42,S.y0+1.16,{lift:e,face:0,pose:`sit`,legs:Lh,edge:.5}))}g.armchair=l(`tubchair`,`lounge`).map(e=>m(e));let C=t.furniture.find(e=>e.t===`counter`&&s(e,`lounge`));g.kitchen=C?[f(C.x0-.36,C.y0+.5,{face:0,pose:`use`}),f(C.x0-.36,C.y1-.45,{face:0,pose:`use`})]:[];let w=t.furniture.find(e=>e.t===`fridge`&&s(e,`lounge`));g.fridge=w?f(w.x0-.46,w.y0-.14,{face:d(w.x0-.46,w.y0-.14,w.x0+.04,(w.y0+w.y1)/2-.05),pose:`use`}):null,g.cold=w?[w.x0,w.y0,w.x1,w.y1]:null;let T=l(`taskchair`,`treatment`)[0];g.office=[...T?[m(T,{pose:`work`})]:[],...l(`tubchair`,`treatment`).map(e=>m(e))];let E=l(`taskchair`,`manager`)[0];g.manager=E?m(E,{pose:`work`}):g.office[0];let D=a(`charting`);if(g.store=D?f(u(`charting`)[0]+.1,u(`charting`)[1]-.2,{face:90,pose:`use`}):g.coffee,g.stock=[],D){let[t,n]=u(`charting`),r=l(`shelf`,`charting`),i=e=>e.y1-e.y0>e.x1-e.x0,a=(e,t)=>e.slice().sort((e,n)=>t(e)-t(n))[0],s=.47,c=e=>i(e)?[o(e)[0]<t?e.x1+s:e.x0-s,o(e)[1],o(e)[0]<t?180:0]:[o(e)[0],o(e)[1]<n?e.y1+s:e.y0-s,o(e)[1]<n?270:90];for(let n of[a(r.filter(e=>!i(e)),e=>e.x0),a(r.filter(e=>i(e)&&o(e)[0]>t),e=>e.y0)]){if(!n)continue;let[a,s,l]=c(n);if(!i(n)){let s=Math.max(n.x0,...r.filter(e=>i(e)&&o(e)[0]<t).map(e=>e.x1+.5)),c=Math.min(n.x1,...r.filter(e=>i(e)&&o(e)[0]>t).map(e=>e.x0-.5));a=e(a,s,Math.max(s,c))}g.stock.push(f(a,s,{face:l}))}}let O=(e,t,n)=>{let r=i(e.rot||0);return[e.x+t*Math.cos(r)-n*Math.sin(r),e.y+t*Math.sin(r)+n*Math.cos(r)]},k=t.furniture.find(e=>e.t===`kettle`),A=t.furniture.find(e=>e.t===`nook`),j=t.furniture.find(e=>e.t===`ivpole`);g.spots={kettle:k?[...O(k,.14,0),(k.z??.9)+.21]:null,machine:b?[...O(b,.06,0),(b.z??.9)+.14]:null,micro:A?[...O(A,-A.d/2+.34,-.058),A.z+.165,Math.cos(i(A.rot)),Math.sin(i(A.rot))]:null,pump:j?[...O(j,-.07,0),1.04]:null};let[M,N]=t.meta.corridor||[4.6,5.82];return g.hall=[6.05,10,11.5,15.7,17.4].map(e=>f(e,N-.33,{face:270})),g.all=r,g}function Ig(e,t,n){let r=s((e.seed^24301)+e.day*104729),i=(e,t)=>e===t?0:n.route(e,t).len/nh,a=e=>e[Math.floor(r()*e.length)],o=e=>{let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(r()*(e+1)),i=t[e];t[e]=t[n],t[n]=i}return t},c=new Map,l=(e,t,n)=>!(c.get(e.id)||[]).some(([e,r])=>e<n&&r>t),d=(e,t,n)=>(c.has(e.id)||c.set(e.id,[]),c.get(e.id).push([t,n]),e),f=(e,t,n)=>{let i=Math.floor(r()*e.length);for(let r=0;r<e.length;r++){let a=e[(i+r)%e.length],o=typeof n==`function`?n(a):n;if(l(a,t,o))return d(a,t,o)}return null},p=s((e.seed^64094)+e.day*7919),m=s((e.seed^24301)+e.day*7919),h=s((e.seed^45237)+e.day*7919),g=s((e.seed^49181)+e.day*7919),_={},v=e=>{let t=_[e]||(_[e]=[]);if(!t.length){t.push(...vg[e]);for(let e=t.length-1;e>0;e--){let n=Math.floor(g()*(e+1));[t[e],t[n]]=[t[n],t[e]]}}return t.pop()},y={tone:[],kit:[]},b={tone:[0,1,2,3,4,6,1,0,2,5,3,6],kit:[2,3,2,4,2]},x=e=>{let t=y[e];if(!t.length){t.push(...b[e]);for(let e=t.length-1;e>0;e--){let n=Math.floor(h()*(e+1));[t[e],t[n]]=[t[n],t[e]]}}return t.pop()},S=e=>{let t=qh[e],n={role:t,hair:r()<.1?-1:Math.floor(r()*3),tone:Math.floor(r()*Yh.length),tall:r.range(.93,1.06),shade:r.range(-.07,.07),seed:r()*100};if(n.tone=x(`tone`),p()<.07)n.hair=-1;else{let e=p(),r=Xh.findIndex(t=>e<t);n.hair=r===7&&t!==2?0:r}n.wide=p.range(.95,1.07),n.hand=p()<.5?1:-1,n.fidget=p()<.45;let i=new Z(p.pick(Jh)),a=new Z(Kh[t].color).offsetHSL(t===2?p.range(-.012,.014)*2.2:0,0,n.shade),o=t===0||t===2&&p()<.35;return n.cTop=a,n.cSkin=i,n.cFore=o?i:a,n.rFore=o?.034:Th,n.handAt=o?.118:.134,n.cLeg=new Z(p.pick(Qh[t])),n.cShoe=new Z(p.pick($h[t])),n.cHair=new Z(n.hair===7?Zh[Math.floor(n.seed*7.3)%Zh.length]:Yh[n.tone]),n.kit=t<2?t:x(`kit`),n},C=[],w={},T={},E={r:null,t0:0,t1:0},D=(e,t,n)=>{E.r=e,E.t0=t,E.t1=n;for(let e=0;e<C.length;e++){let r=C[e],i=Math.max(t,r.t0),a=Math.min(n,r.t1);if(a-i<.1)continue;let o=0;for(let e=i+.04;e<a;e+=.08){Pg(E,e,w),Pg(r,e,T);let t=w.x-T.x,n=w.y-T.y;if(o=t*t+n*n<.4&&w.hx*T.hx+w.hy*T.hy>.25?o+1:0,o===2)return!0}}return!1},O=[],k=[];function A(e,t){let r=[],i=0,a=null,o=``,s=``,c=0;for(let l=t.next();!l.done;l=t.next(i)){let[t,u,d]=l.value;if(t===`at`)a=u,i=d;else if(t===`say`){if(o=u,s=d??u,l.value[3]&&r.length){let e=r[r.length-1];(e.notes||=[]).push(i,s),(e.acts||=[]).push(i,pg[s]||0)}}else if(t===`go`){if(u===a)continue;let e=n.route(a,u),t=Math.max(.06,e.len/nh),l=d??1.25,f=i;for(let n=0;n<=l+1e-6;n+=.25)if(!D(e,i+n,i+n+t)){f=i+n;break}let p={t0:f,t1:f+t,r:e,from:a,to:u,say:o,then:s,act:pg[s]||0,hold:c};r.push(p),C.push(p),i=p.t1,a=u}else if(t===`hold`){if(c=u,r.length){let e=r[r.length-1];(e.holds||=[]).push(i,u)}}else t===`wait`?i+=u:t===`until`?i=Math.max(i,u):t===`event`&&a?k.push({t:i,text:u,w:d||1,role:qh[e],x:a.x,y:a.y,h:a.lift||0}):t===`think`&&a?k.push({t:i+.3,text:``,think:u,w:3,role:qh[e],x:a.x,y:a.y,h:a.lift||0,who:O.length}):t===`aside`&&a&&k.push({t:i,text:u,aside:!0,w:d||3,role:qh[e],x:a.x,y:a.y,h:a.lift||0,who:O.length})}r.length&&O.push({...S(e),born:r[0].t0,gone:i,first:r[0].from,legs:r,cur:0})}let j=u(7,25),M=(e,n,r)=>{let a=t=>n+i(e,t)+r+1.5;return r<=8&&f(t.kitchen,n,a)||f(t.sofa,n,a)},N=function*(e,n,r,a){let o=a>15,s=o?`Off to lunch`:`Off for a break`,c=o?`At lunch`:`On a break`,f=t.kitchen[0],p=t.kitchen[1],h=n;n&&n===p&&f&&l(f,r-.3,r+i(e,f)+a+1.5)&&(n=d(f,r-.3,r+i(e,f)+a+1.5));let g=t.fridge,_=g?r+i(e,g)+a+1.5:0;if(!o&&g&&n&&(n===f||n===p)&&r>u(13,0)&&l(g,r-.3,_)&&(h===p||!p||l(p,r-.3,_))){d(g,r-.3,_),p&&h!==p&&d(p,r-.3,_);let e=Math.min(2.6,a*.6);yield[`say`,s,`Getting a drink from the fridge`],yield[`go`,g],yield[`wait`,e],yield[`hold`,_g],yield[`say`,s,c,!0],yield[`wait`,a-e],yield[`hold`,0]}else{if(n&&(n===f||n===p)){let e=Math.min(2.4,a*.5);yield[`say`,s,n===f?`Making tea`:`Washing up`],yield[`go`,n],yield[`wait`,e],n===f&&(yield[`hold`,mg]),yield[`say`,s,c,!0],yield[`wait`,a-e]}else if(o&&t.sofa.includes(n)&&p&&l(p,r-.3,r+i(e,p)+4.4)){d(p,r-.3,r+i(e,p)+4.4);let t=i(e,p)+i(p,n)-i(e,n);yield[`say`,s,`Warming up lunch`],yield[`go`,p],yield[`wait`,2.8],yield[`hold`,mg],yield[`say`,`Sitting down to lunch`,c],yield[`go`,n];let o=yield[`wait`,Math.max(4,a-4.4-t)];l(p,o-.2,o+i(n,p)+2.6)&&(d(p,o-.2,o+i(n,p)+2.6),yield[`say`,`Clearing up`,`Washing up`],yield[`go`,p],yield[`hold`,0],yield[`wait`,1.5])}else{let u=t.fridge,f=t.sofa.includes(n)||t.armchair.includes(n),h=u?r+i(e,u)+3.4:0;if(!o&&u&&f&&a>4.2&&m()<.75&&l(u,r-.3,h)&&(!p||l(p,r-.3,h))){d(u,r-.3,h),p&&d(p,r-.3,h);let t=i(e,u)+i(u,n)-i(e,n);yield[`say`,s,`Getting a drink from the fridge`],yield[`go`,u],yield[`wait`,2.6],yield[`hold`,_g],yield[`say`,`Sitting down with a drink`,c],yield[`go`,n],yield[`wait`,Math.max(1,a-2.6-t)]}else yield[`say`,s,c],yield[`go`,n],yield[`wait`,a]}yield[`hold`,0]}};function*P(n){let i=t.frontDesk[n]||t.behindDesk,a=t.front[1+n];yield[`at`,a,j+3+n*8+r.range(0,3)],yield[`say`,`Arriving for the day`,`At the front desk`],yield[`go`,i],n===0&&(yield[`event`,`Front desk open`],yield[`aside`,v(`open`)]);let o=n===0?[[u(10,20),t.coffee,3],[u(12,2),null,27],[u(15,12),t.coffee,3]]:[[u(9,34),t.store,4],[u(12,38),null,27],[u(14,46),t.store,5]];for(let[e,n,s]of o){let o=yield[`until`,e+r.range(-4,4)];if(n===t.coffee)t.counter.length>1&&d(t.counter[t.counter.length-1],o-1.6,o+s+3),d(t.coffee,o-1,o+s+3),t.cooler&&d(t.cooler,o-1,o+s+3),yield[`think`,`coffee`],yield[`say`,`Making a coffee`],yield[`go`,t.coffee],yield[`wait`,s*.55],yield[`hold`,mg],yield[`say`,`Back to the front desk`,`Having a coffee`,!0],yield[`wait`,s*.45];else if(n===t.store&&t.stock.length>1){let n=e<u(12,0),r=t.stock[+!n],i=t.stock[+!!n];yield[`say`,`Off to the storeroom`,`Checking the stock`],yield[`go`,r],yield[`wait`,s*.35],yield[`say`,`Moving boxes`,`Picking up a box`,!0],yield[`wait`,.7],yield[`hold`,hg],yield[`wait`,.6],yield[`say`,`Moving boxes`,`Putting the box down`],yield[`go`,i],yield[`wait`,.7],yield[`hold`,0],yield[`wait`,.5],yield[`say`,`Moving boxes`,`Checking the stock`,!0],yield[`wait`,s*.35],yield[`say`,`Fetching supplies`,`Picking up a box`,!0],yield[`wait`,.7],yield[`hold`,hg],yield[`wait`,.5]}else n?(yield[`say`,`Fetching supplies`],yield[`go`,n],yield[`wait`,s]):yield*N(i,M(i,o,s)||a,o,s);yield[`say`,n===t.store?`Back with supplies`:`Back to the front desk`,`At the front desk`],yield[`go`,i],yield[`hold`,0]}yield[`until`,e.lastEnd+7+n*5],yield[`say`,`Heading home`],yield[`go`,a]}function*F(){yield[`at`,t.back,j+18+r.range(0,4)],yield[`say`,`Arriving for the day`,`In the office`],yield[`go`,t.manager];for(let[e,n,i]of[[u(9,28),t.behindDesk,6],[u(11,14),null,5],[u(13,4),null,26],[u(14,36),null,4.5],[u(15,38),t.behindDesk,5]]){let a=yield[`until`,e+r.range(-5,5)],o=n||M(t.manager,a,i)||(i>8?t.back:null);o&&(n?(yield[`say`,`Over to the front desk`,`Helping at the front desk`],yield[`go`,o],yield[`wait`,i]):yield*N(t.manager,o,a,i),yield[`say`,`Back to the office`,`In the office`],yield[`go`,t.manager])}yield[`until`,e.lastEnd+15],yield[`say`,`Heading home`],yield[`go`,t.back]}function*ee(n,a,o){let s=t.front[n%t.front.length];yield[`at`,s,j+12+n*4+r.range(0,3)];let c=o.pose===`work`?`Charting`:`Between visits`;yield[`say`,`Arriving for the day`,c];let p=o,h=!1,_=yield[`go`,o],y=function*(e,t,n){e===p?yield[`say`,t,n,!0]:(yield[`say`,t,n],p=e,_=yield[`go`,e])},b=function*(e){_=yield[`until`,e]};for(let x=0;x<a.length;x++){let S=a[x],C=a[x+1],w=t.rooms[S.room],T=w.beside(S);if(yield*b(S.from+r.range(.7,2.2)-i(p,T)),yield[`hold`,0],w.bedside)yield*y(T,`On the way to a patient`,`Starting the IV`),yield*b(S.from+4.4),yield*y(T,`Back to the patient`,`With a patient`),S.until-S.from>22&&(yield*b(S.from+6),yield*y(w.chart,`Keeping watch from the desk`)),yield*b(S.until-4.5),yield*y(T,`Back to the patient`,`Taking the IV out`);else if(yield*y(T,`On the way to a patient`,`With a patient`),w.stool){let e=S.until-S.from,t=m()<.85,n=m()<.42,r=S.from+e*(t?.3:.45);(t||n)&&(yield*b(r),yield*y(T,`With a patient`,t?`Listening to the chest`:`Giving an injection`),t&&n&&(yield*b(r+4.2),yield*y(T,`With a patient`,`Giving an injection`)),yield*b(r+(t&&n?6.8:t?4.6:3)),yield*y(T,`With a patient`,`With a patient`))}let E=w.besideAfter&&w.besideAfter(S);if(E&&(yield*b(S.from+4.6),yield*y(E,`Going over the results`)),yield*b(S.until),yield*y(w.chart,`Writing up the visit`),yield*b(S.until+ih-.9+r.range(0,.5)),!C)break;let D=t.rooms[C.room].beside(C),O=C.from-_,k=e.rooms.find(e=>e.id===S.room).visits.find(e=>e!==S&&e.from>S.from&&e.from<C.from+1);if(O>30){let e=t.armchair.includes(o)?o:f(t.sofa,_,C.from+3)||s,n=t.kitchen[0],r=t.kitchen[1],a=!h&&_>u(11,45)&&_<u(14,30);a&&(h=!0,yield[`event`,`Lunch break`,3]);let c=!a&&t.fridge&&m()<.5&&(!r||l(r,_-.3,_+i(p,t.fridge)+4.4)),b=a?r:c?t.fridge:n,x=a?`Off to lunch`:`Off for a break`,S=a?`At lunch`:`On a break`;e!==s&&b&&l(b,_-.3,_+i(p,b)+4.4)?(d(b,_-.3,_+i(p,b)+4.4),c&&r&&d(r,_-.3,_+i(p,b)+4.4),yield[`think`,a?`lunch`:c?`drink`:`tea`],yield*y(b,x,a?`Warming up lunch`:c?`Getting a drink from the fridge`:`Making tea`),_=yield[`wait`,a?2.8:c?2.6:2.4],yield[`hold`,c?_g:mg],g()<.55&&(yield[`aside`,v(a?`lunch`:c?`fridge`:`tea`)]),yield*y(e,a?`Sitting down to lunch`:c?`Sitting down with a drink`:`Sitting down with a tea`,S)):yield*y(e,x,S)}else O>i(p,o)+i(o,D)+2.5?yield*y(o,`Back to the desk`,c):k&&(yield*y(f(t.hall,_,C.from+3)||t.hall[n%t.hall.length],`Stepping out of the room`,`Waiting for the next patient`))}yield[`hold`,0],yield*y(o,`Back to the desk`,c),yield*b(e.lastEnd+3+n*2.5),yield*y(s,`Heading home`)}function*I(e){let n=t.rooms[e.room],s=n.patient(e),c=a(t.front),u=r.range(1.2,2.4),f=r.range(2,9),p=e.from-.5,h=o(t.waiting),_=o(t.counter),y=h[0],b=_[0],x=p-i(y,s),S=x-f-i(b,y);e:for(let e=0;e<=30;e+=.5)for(let t of h){let n=p-i(t,s);for(let r of _){let a=n-f-e-i(r,t);if(l(r,a-u-.5,a+ah+.3)&&l(t,a,n+.9)){y=t,b=r,x=n,S=a;break e}}}d(y,S,x+.9),d(b,S-u-.5,S+ah+.3);let C=e.label===`Visit`?`In a visit`:e.label;yield[`at`,c,S-u-i(c,b)],yield[`say`,`Arriving`,`Checking in`],yield[`go`,b,ah],yield[`until`,S],yield[`event`,`Patient checked in`,2];let w=1.3,T=m()<.5,E=i(b,t.coffee),D=!1;T&&t.coffee!==t.behindDesk&&x-S>E+w+i(t.coffee,y)+2.5&&l(t.coffee,S-.3,S+E+w+ah+.8)&&(d(t.coffee,S-.3,S+E+w+ah+.8),D=!0,yield[`think`,`coffee`],yield[`say`,`Getting a coffee`,`Making a coffee`],yield[`go`,t.coffee,ah],yield[`wait`,w],yield[`hold`,mg],g()<.3&&(yield[`aside`,v(`coffee`)]));let O=t.counter.length>1?t.counter[t.counter.length-1]:null,k=b===O?S+ah+.31:S-.3,A=2.4,j=t.cooler?i(b,t.cooler):0,M=g()<.45;!D&&M&&t.cooler&&x-S>j+A+i(t.cooler,y)+2.5&&l(t.cooler,S-.3,S+j+A+ah+.8)&&l(t.coffee,S-.3,S+j+A+ah+.8)&&(!O||l(O,k,S+j+A+ah+.8))&&(O&&d(O,k,S+j+A+ah+.8),d(t.cooler,S-.3,S+j+A+ah+.8),d(t.coffee,S-.3,S+j+A+ah+.8),yield[`think`,`drink`],yield[`say`,`Getting a drink`,`Taking a drink from the fridge`],yield[`go`,t.cooler,ah],yield[`wait`,A],yield[`hold`,_g],g()<.5&&(yield[`aside`,v(`cooler`)])),yield[`say`,`Taking a seat`,`Waiting to be called`],yield[`go`,y,ah],yield[`until`,x],yield[`hold`,0],yield[`say`,`Called in`,C],yield[`go`,s,.5],yield[`event`,e.label+` started`,3];let N=n.after&&n.after(e);N&&(yield[`until`,e.from+r.range(3.4,4.2)],yield[`say`,`Going over the results`],yield[`go`,N,ah]),n.bedside&&(yield[`until`,e.from+3.6],yield[`hold`,gg],yield[`until`,e.until-2.6],yield[`hold`,0]);let P=yield[`until`,e.until+r.range(.1,.7)];if(yield[`event`,e.label+` completed`],r()<.45){let e=N||s,n=r.range(.9,1.6),o=_.find(t=>{let r=P+i(e,t);return l(t,r-.5,r+n+2*ah+.3)});if(o){let r=P+i(e,o);d(o,r-.5,r+n+2*ah+.3),yield[`say`,`On the way out`,`Booking the next visit`],yield[`go`,o,ah],yield[`wait`,n],yield[`event`,`Next visit booked`,3],g()<.25&&(yield[`aside`,v(`booked`)]),yield[`say`,`Leaving`],yield[`go`,a(t.front),ah];return}}yield[`say`,`Leaving`],yield[`go`,a(t.front)]}let L=e.lines||[],te=(e,n)=>e.kind===`diagnostic`?t.rooms.diagnostic.chart:e.kind===`exercise`?t.armchair[0]||t.sofa[0]:t.office[n%t.office.length];L.forEach((e,t)=>{e.kind!==`diagnostic`&&d(te(e,t),0,1e9)});for(let e=0;e<2;e++)A(`admin`,P(e));A(`admin`,F()),L.forEach((t,n)=>{let r=e.schedule.filter(e=>e.who===n);r.length&&A(`clinician`,ee(n,r,te(t,n)))});for(let t of e.schedule)A(`patient`,I(t));return O.events=k.sort((e,t)=>e.t-t.t),O}function Lg(t,n,s,{on:l=!0}={}){let u=performance.now(),d=th(t.model,n),f=performance.now(),p=Fg(n,d),m=performance.now(),h=n.doors.map(e=>{let t=i(e.closed);return{id:e.id,x:e.hinge[0]+e.w/2*Math.cos(t),y:e.hinge[1]+e.w/2*Math.sin(t)}}),g=new Uint8Array(h.length),_=Eg(),v=t.addFigures(_.body,rh,!0),y=t.addFigures(_.head,rh,!0,`figure_head`),b=t.addFigures(_.face,rh,!1,`figure_head`);b.castShadow=!1;let x=t.addFigures(_.shut,rh,!1,`figure_head`);x.castShadow=!1;let S=_.kit.map(e=>{if(!e)return null;let n=t.addFigures(e,rh);return n.castShadow=!1,n}),C=S.map(()=>0),w=t.addFigures(_.limb,520,!0),T=_.hair.map(e=>t.addFigures(e,rh,!0,`figure_head`)),E={n:0,id:new Int16Array(rh),at:new Float32Array(120)};t.post&&(t.post.who=E);let D=new Gi(new uo(1,1).rotateX(-Math.PI/2),new si({color:1643016,alphaMap:Og(),transparent:!0,opacity:.4,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),rh);D.frustumCulled=!1,D.renderOrder=3,D.count=0,t.addOverlay(D);let O=[v,y,b,x,w,...T,...S.filter(Boolean),D],k=Dg(),A=t.addFigures(k.cup,yg),j=t.addFigures(k.box,bg),M=t.addFigures(k.rod,xg,!0),N=t.addFigures(k.slab,Cg,!0),P=new Gi(new fo(1,10,8),new si({color:0xffffff,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),Sg);P.instanceColor=new Li(new Float32Array(36).fill(1),3),P.frustumCulled=!1,P.renderOrder=4,P.count=0,t.addOverlay(P);let F=[A,j,M,N,P],ee=new Z(`#2A2E33`),I=new Z(`#C8CCD0`),L=new Z(`#F1F3F4`),te=new Z(`#E08A4F`),R=new Z(`#9DBAC4`),ne=new Z(1,1,1),re=new Z(1,.72,.32),ie=new Z(`#D4D4CE`),z=new Z(`#F2F3EF`),ae=new Z(`#F4F8F8`),oe=new Z(`#BFCBCE`),se=new Z(`#8FC3D6`),ce=new Z(`#F4F4F0`),le=[`#D8574B`,`#F0E4C2`,`#6FA6D8`,`#84BF73`,`#5E9E78`,`#E9B44C`].map(e=>new Z(e)),ue=0,de=0,fe=0,pe=0,me=0,he=new X,ge=new Kt,_e=new Tn(0,0,0,`YZX`),ve=new J,ye=new J,be=new X,xe=new X,B=xe.elements,Se={x:0,y:0,hx:1,hy:0,s:0},Ce=[0,0,0],we=T.map(()=>0),Te=[0,0,0],Ee=new Int16Array(rh),V=new Float64Array(14);function De(e,t){let n=V[3],r=V[4],i=V[5],a=V[6],o=V[7],s=V[8],c=Math.sqrt(n*n+r*r)||1e-6;B[0]=-r/c*a,B[1]=n/c*a,B[2]=0,B[4]=-n*o,B[5]=-r*o,B[6]=-i*o,B[8]=-n*i/c*s,B[9]=-r*i/c*s,B[10]=c*s,B[12]=V[0],B[13]=V[1],B[14]=V[2],w.setMatrixAt(e,be.multiplyMatrices(he,xe)),w.setColorAt(e,t)}function H(e,t){if(fe>=xg)return;let n=V[3],r=V[4],i=V[5],a=V[6],o=V[7],s=Math.sqrt(n*n+r*r)||1e-6;B[0]=-r/s*a,B[1]=n/s*a,B[2]=0,B[4]=-n*o,B[5]=-r*o,B[6]=-i*o,B[8]=-n*i/s*a,B[9]=-r*i/s*a,B[10]=s*a,B[12]=V[0],B[13]=V[1],B[14]=V[2],M.setMatrixAt(fe,t?be.multiplyMatrices(he,xe):xe),M.setColorAt(fe++,e)}function Oe(e,t,n,r,i,a,o,s,c){me>=Cg||(B[0]=r*a,B[1]=0,B[2]=i*a,B[4]=0,B[5]=o,B[6]=0,B[8]=-i*s,B[9]=0,B[10]=r*s,B[12]=e,B[13]=t,B[14]=n,N.setMatrixAt(me,xe),N.setColorAt(me++,c))}function ke(e,t,n,r,i,a,o){pe>=Sg||(B[0]=r,B[1]=0,B[2]=0,B[4]=0,B[5]=i,B[6]=0,B[8]=0,B[9]=0,B[10]=a,B[12]=e,B[13]=t,B[14]=n,P.setMatrixAt(pe,xe),P.setColorAt(pe++,o))}function Ae(e,t){B[0]=.098,B[1]=0,B[2]=0,B[4]=0,B[5]=0,B[6]=fh*2,B[8]=0,B[9]=-.083,B[10]=0,B[12]=0,B[13]=.381,B[14]=fh,w.setMatrixAt(e,be.multiplyMatrices(he,xe)),w.setColorAt(e,t.cLeg)}function U(e,t){let n=V[10],r=n-V[11],i=Math.sin(n),a=Math.cos(n),o=Math.sin(r),s=Math.cos(r),c=ph*i,l=dh-ph*a,u=c+mh*o,d=l-mh*s;V[0]=0,V[1]=dh,V[2]=V[9],V[3]=i,V[4]=-a,V[5]=0,V[6]=hh,V[7]=ph,V[8]=hh,De(e,t.cLeg),V[0]=c,V[1]=l,V[3]=o,V[4]=-s,V[6]=gh,V[7]=.135,V[8]=gh,De(e+1,t.cLeg),V[0]=u-s*.014,V[1]=d-o*.014,V[3]=s,V[4]=o,V[6]=vh,V[7]=_h,V[8]=yh,De(e+2,t.cShoe)}function je(e,t){let n=V[9],r=V[10],i=r+V[11],a=V[12],o=n>0?1:-1,s=Math.cos(a),c=Math.sin(r)*s,l=-Math.cos(r)*s,u=o*Math.sin(a),d=c*Sh,f=bh+l*Sh,p=n+u*Sh,m=a-V[13],h=Math.cos(m),g=Math.sin(i)*h,_=-Math.cos(i)*h,v=o*Math.sin(m);V[0]=0,V[1]=bh,V[2]=n,V[3]=c,V[4]=l,V[5]=u,V[6]=wh,V[7]=Sh,V[8]=wh,De(e,t.cTop),V[0]=d,V[1]=f,V[2]=p,V[3]=g,V[4]=_,V[5]=v,V[6]=t.rFore,V[7]=Ch,V[8]=t.rFore,De(e+1,t.cFore);let y=t.handAt;V[0]=d+g*y,V[1]=f+_*y,V[2]=p+v*y,V[6]=Eh,V[7]=Dh,V[8]=Eh*.8,De(e+2,t.cSkin)}let W=0,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,G,Ge,Ke,qe,Je=0,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,K,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt;function Nt(e){e<=W||(W=Math.max(96,e+16),Me=new Uint8Array(W),Ne=new Float32Array(W),Pe=new Float32Array(W),Fe=new Float32Array(W),Ie=new Float32Array(W),Le=new Float32Array(W),Re=new Float32Array(W),ze=Array(W).fill(null),Be=new Float32Array(W),Ve=new Float32Array(W),He=new Float32Array(W),Ue=new Float32Array(W),We=new Float32Array(W),G=new Float32Array(W*16),Ge=new Float32Array(W),Ke=new Float32Array(W),qe=new Int16Array(W),Ye=new Float32Array(W),Xe=new Float32Array(W),Ze=new Float32Array(W),Qe=new Float32Array(W),$e=new Float32Array(W),Tt=new Uint8Array(W),Et=new Uint8Array(W),Dt=new Uint8Array(W),Ot=new Uint8Array(W),kt=new Float32Array(W),At=new Float32Array(W),jt=new Uint8Array(W),Mt=new Float32Array(W),et=new Float32Array(W).fill(9),tt=new Float32Array(W),nt=new Float32Array(W),rt=new Float32Array(W),it=new Float32Array(W),st=new Float32Array(W),ct=new Uint8Array(W),lt=new Uint8Array(W),ut=new Uint8Array(W),dt=new Float32Array(W),ft=new Float32Array(W),K=new Float32Array(W),pt=Array(W).fill(null),ht=new Float32Array(W),gt=new Float32Array(W),_t=new Float32Array(W),mt=Array(W).fill(null),at=new Float32Array(W),ot=new Float32Array(W),vt=new Float32Array(W),yt=new Float32Array(W),bt=new Float32Array(W),Ct=new Float32Array(W),xt=new Float32Array(W),St=new Float32Array(W),wt=new Float32Array(W).fill(1))}let Pt=[],Ft=-1,It=0,Lt=0,Rt=0,zt=NaN,Bt=0,Vt=new Float32Array(n.walls.length*4);n.walls.forEach((e,t)=>Vt.set(e,t*4));function Ht(e,t,n,r){let i=n-e,a=r-t;for(let n=0;n<Vt.length;n+=4){let r=0,o=1;if(Math.abs(i)<1e-9){if(e<Vt[n]||e>Vt[n+2])continue}else{let t=(Vt[n]-e)/i,a=(Vt[n+2]-e)/i;if(r=Math.max(r,Math.min(t,a)),o=Math.min(o,Math.max(t,a)),r>o)continue}if(Math.abs(a)<1e-9){if(t<Vt[n+1]||t>Vt[n+3])continue}else{let e=(Vt[n+1]-t)/a,i=(Vt[n+3]-t)/a;if(r=Math.max(r,Math.min(e,i)),o=Math.min(o,Math.max(e,i)),r>o)continue}return!1}return!0}let Ut=2.7,Wt={sit:82,stand:86,recline:60,use:50,work:46,talk:30,run:0};function Gt(t){let n=Pt.length;if(Je=0,t>0)for(let e=0;e<n;e++)Me[e]===3&&!(Ve[e]<.5)&&(qe[Je++]=e);for(let i=0;i<n;i++){if(Ke[i]=0,Je===0||Me[i]===0||Me[i]===3||Ve[i]<.5||ze[i]==null)continue;let n=Number.isNaN(Le[i])?Be[i]:Le[i];if(Number.isNaN(n))continue;let a=-1,o=Ut*Ut;for(let e=0;e<Je;e++){let t=qe[e],n=Ne[t]-Ne[i],r=Pe[t]-Pe[i],s=n*n+r*r;s<o&&s>.16&&(a=t,o=s)}if(a<0||((Math.imul(i+1,73856093)^Math.imul(a+1,19349663)^Math.imul(Pt[i].cur+1,83492791))>>>0)%100>=(Wt[ze[i].pose]??50))continue;let s=Math.atan2(Pe[a]-Pe[i],Ne[a]-Ne[i])-n;s-=Math.round(s/(2*Math.PI))*2*Math.PI,Math.abs(s)>2.2||!Ht(Ne[i],Pe[i],Ne[a],Pe[a])||(Ge[i]=e(s,-1.25,1.25),Ke[i]=(1-r(Ut*.72,Ut,Math.sqrt(o)))*t)}}function q(){Ft=s.day,Pt=Ig(s,p,d),Nt(Pt.length),Be.fill(NaN),Ve.fill(0),Ue.fill(0),We.fill(0),et.fill(9),vt.fill(0),dt.fill(0)}function qt(t,n,i=!1){let a=Pt.length;for(let o=0;o<a;o++){let a=Pt[o],s=t>=a.born&&t<a.gone;if(!s&&!(n&&n[o]>0)){Me[o]=0;continue}let c=e(t,a.born,a.gone-.001),l=a.legs,u=a.cur;for((u>=l.length||l[u].t0>c)&&(u=0);u+1<l.length&&l[u+1].t0<=c;)u++;a.cur=u;let f=l[u],p=c<f.t0?f.from:c>=f.t1?f.to:null;{let e=f.hold,t=p===f.to?f.act:0;if(f.holds)for(let t=0;t<f.holds.length;t+=2)f.holds[t]<=c&&(e=f.holds[t+1]);if(p===f.to&&f.acts)for(let e=0;e<f.acts.length;e+=2)f.acts[e]<=c&&(t=f.acts[e+1]);Tt[o]=t,Et[o]=e}if(Re[o]=0,p){Ne[o]=p.x,Pe[o]=p.y,Fe[o]=p.lift,Ie[o]=p.floor,ze[o]=p,Le[o]=p.face==null?NaN:p.face,Me[o]=!s||p.away?0:p.sat||p.lift>=.12?1:2;continue}let m=f.r;i?Pg(f,c,Se,0,0):(mt[o]!==f&&(mt[o]=f,dt[o]=0),Pg(f,c,Se,vt[o],dt[o])),ft[o]=Se.w,pt[o]=f,K[o]=Se.s;{let e=d.roomAt(Se.x,Se.y);if(e<.32){kg(m,Se.s,Mg);let t=r(.32,.24,e);Se.x+=(Mg.x-Se.x)*t,Se.y+=(Mg.y-Se.y)*t}}let h=Se.s,g=Math.min(1,h/.9,(m.len-h)/.9),_=d.sideAt(m,h)*g;Ne[o]=Se.x+Se.hy*_,Pe[o]=Se.y-Se.hx*_,Le[o]=Math.atan2(Se.hy,Se.hx),ze[o]=null;let v=f.from.hop?0:1-r(0,.36,h),y=f.to.hop?0:r(m.len-.36,m.len,h);Fe[o]=f.from.lift*v+f.to.lift*y;let b=d.floorAt(Ne[o],Pe[o]);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!e&&!t)continue;let n=d.floorAt(Ne[o]+Se.hx*Bh*e-Se.hy*.13*t,Pe[o]+Se.hy*Bh*e+Se.hx*.13*t);n>b&&(b=n)}Ie[o]=b*(1-v)*(1-y)+f.from.floor*v+f.to.floor*y,Re[o]=g,Me[o]=s?3:0}for(let t=0;t<a;t++){if(Me[t]!==3)continue;let n=Math.cos(Le[t]),i=Math.sin(Le[t]),o=Re[t],s=0;for(let e=0;e<a;e++){if(Me[e]!==2)continue;let a=Ne[e]-Ne[t],o=Pe[e]-Pe[t];if(a>2.4||a<-2.4||o>2.4||o<-2.4)continue;let c=a*n+o*i,l=a*i-o*n,u=oh-Math.abs(l);if(u<=0||c>2.4||c<-2.4)continue;let f=Ne[t]+n*c,p=Pe[t]+i*c,m=(l>=0?-1:1)*u;if(d.roomAt(f+i*m,p-n*m)<.22){let e=(l>=0?1:-1)*(oh+Math.abs(l));m=d.roomAt(f+i*e,p-n*e)>=.22?e:m*.5}s+=m*(1-r(.3,1.1+Math.abs(m)*1.3,Math.abs(c)))}s=e(s,-1.05,1.05)*o;for(let e=0;s!==0&&e<4;e++){let r=Ne[t]+i*s,a=Pe[t]-n*s;if(d.roomAt(r,a)>=.2&&Math.abs(d.floorAt(r,a)-d.floorAt(Ne[t],Pe[t]))<.2)break;s=e===3?0:s*.5}Re[t]=s}}let Jt={figs:{body:v,head:y,limbs:w,hair:T,face:b,shut:x,kit:S,order:Ee,at:e=>ze[e],hopping:e=>et[e]<tt[e]+.1,drawn:e=>[Ye[e],Xe[e],Be[e],Ct[e]*wt[e]],shape:{tunic:Oh,deep:kh,cap:Ah,headY:ch,headR:lh,segs:jh}},on:l,nav:d,at:p,counts:Ce,roles:Kh,get cast(){return Pt},count(){return Ce[0]+Ce[1]+Ce[2]},opens(e){for(let t=0;t<h.length;t++)if(h[t].id===e)return g[t]===1;return!1},set(e){this.on=!!e},get events(){return Pt?Pt.events:null},get cooler(){return Bt},snapshot(e){s.day!==Ft&&q(),qt(e,null,!0);let t=Array(Pt.length);for(let e=0;e<Pt.length;e++){if(Me[e]===0){t[e]=null;continue}let n=Math.cos(Le[e]),r=Math.sin(Le[e]),i=Me[e]===3;t[e]={x:i?Ne[e]+r*Re[e]:Ne[e],y:i?Pe[e]-n*Re[e]:Pe[e],walking:i,standing:Me[e]===2,place:ze[e],aside:Re[e]}}return t},pick(n,r){if(!this.on)return-1;let i=-1,a=1e9,o=e(.3*t.rig.ppm,13,46);for(let e=0;e<Pt.length;e++){if(Ve[e]<.6)continue;let s=He[e]+Fe[e],c=t.project(Ye[e],Xe[e],s+(Ze[e]-s)*.56),l=c[0]-n,u=(c[1]-r)*.72,d=Math.sqrt(l*l+u*u);d<o&&d<a&&(a=d,i=e)}return i},inside(e){Te[0]=Te[1]=Te[2]=0;for(let t=0;t<Pt.length;t++)Ve[t]>=.6&&c(Ye[t],Xe[t],e)&&Te[Pt[t].role]++;return Te},glances(e){s.day!==Ft&&q(),qt(e,null,!0);let t=Ve.slice(0,Pt.length);for(let e=0;e<Pt.length;e++)Ve[e]=Me[e]===0?0:1;Gt(1);let n=Array(Pt.length);for(let e=0;e<Pt.length;e++)n[e]=Ke[e]>0?Ge[e]:null;return Ve.set(t),n},head(e){return e!=null&&Pt[e]&&Ve[e]>=.6?[Ye[e],Xe[e],Ze[e]]:null},describe(e,n){let r=Pt[e];if(!r||Ve[e]<.6)return null;let i=r.legs[Math.min(r.cur,r.legs.length-1)],a=ze[e]==null?i.say:i.then;if(ze[e]!=null&&i.notes)for(let e=0;e<i.notes.length;e+=2)i.notes[e]<=n&&(a=i.notes[e+1]);return{role:r.role,text:a,top:t.project(Ye[e],Xe[e],Ze[e]+.2)}},update(n,i,c,l=!0){s.day!==Ft&&q(),It+=i;let u=this.on&&l;Lt=u?Lt+i:0;let f=0,m=0,_=!1,k=0;Bt=0,ue=de=fe=pe=me=0,we.fill(0),C.fill(0);let Se=0,Te=0;if(Ce[0]=Ce[1]=Ce[2]=0,g.fill(0),!u&&v.count===0)return!1;let De=p.spots.micro,W=t.rig.camera.position,qe=t.rig.target,Je=!!De&&(W.x-qe.x)*De[3]-(W.z-qe.z)*De[4]>.02;qt(n,Ve);let mt=i>0&&!c&&!Number.isNaN(zt)?Math.abs(n-zt)/i:0;zt=n,Gt(1-r(2.5,7,mt));let Nt=1-Math.exp(-10*i),Vt=1-Math.exp(-30*i),Ht=1-Math.exp(-7.5*i),Ut=1-Math.exp(-5*i);for(let t=0;t<Pt.length&&f<rh;t++){let n=Pt[t],s=u&&Me[t]!==0&&Lt>t%12*.045,l=Ve[t];if(Ve[t]=c?+!!s:a(l,+!!s,s?8:13,i),Ve[t]<.012){Ve[t]=0,l>0&&(_=!0);continue}s&&Ce[n.role]++;let w=ze[t]==null;We[t]=c||l===0?Re[t]:a(We[t],Re[t],9,i);let O=Math.cos(Le[t]),M=Math.sin(Le[t]),N=w?Ne[t]+M*We[t]:Ne[t],P=w?Pe[t]-O*We[t]:Pe[t],F=c||l===0,fe=N-Qe[t],pe=P-$e[t],me=F?0:Math.sqrt(fe*fe+pe*pe);if(Qe[t]=N,$e[t]=P,w){me>1e-5&&(_=!0);for(let e=0;e<h.length;e++){let t=h[e].x-N,n=h[e].y-P;t*t+n*n<1.15&&(g[e]=1)}}(Ve[t]<.999||F)&&(_=!0);let W=ze[t],qe=!w&&(W.sat||Fe[t]>=.12)?1:0,Ft=!F&&qe!==ct[t],Rt=w&&d.roomAt(N,P)<.27&&d.roomAt(N-M*.32,P+O*.32)<.12&&d.roomAt(N+M*.32,P-O*.32)<.12?r(.27,.19,d.roomAt(N,P)):0;if(Rt>.05&&!(Ct[t]>.05)){let e=N,n=P,r=O,i=M,a=d.roomAt(N,P),o=pt[t]&&pt[t].r;if(o)for(let s=.1;s<1.25&&!(K[t]+s>o.len);s+=.1){kg(o,K[t]+s,Mg);let c=d.roomAt(Mg.x,Mg.y);c<a-.004&&(a=c,e=Mg.x,n=Mg.y,r=Mg.hx,i=Mg.hy)}let s=0,c=0,l=a+.09;for(let t=-.6;t<.61;t+=.2)d.roomAt(e+r*t-i*l,n+i*t+r*l)<=.001&&s++,d.roomAt(e+r*t+i*l,n+i*t-r*l)<=.001&&c++;wt[t]=s===c?d.roomAt(N-M*.25,P+O*.25)>=d.roomAt(N+M*.25,P-O*.25)?1:-1:s<c?1:-1}Ct[t]=F?Rt:a(Ct[t],Rt,9,i);let zt=Number.isNaN(Le[t])?Be[t]:Le[t]+Ct[t]*wt[t]*(Math.PI/2);if(c||Number.isNaN(Be[t]))Be[t]=Number.isNaN(zt)?0:zt;else if(Ft)yt[t]=Be[t];else if(et[t]<tt[t]){let e=((zt-yt[t]+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,n=(et[t]+i)/tt[t];Be[t]=yt[t]+e*(qe?r(0,.26,n):r(.62,.98,n))}else Be[t]=o(Be[t],zt,w?11:6,i);He[t]=F?Ie[t]:a(He[t],Ie[t],30*Math.max(1,mt),i);let Wt=Ve[t]-1,Gt=1+2.3*Wt*Wt*Wt+1.3*Wt*Wt,q=Gt*n.tall,Kt=w?eg.walk:W.at,J=!w&&W.sat,qt=et[t]<tt[t]?et[t]/tt[t]:1,Jt=!F&&(Ft||et[t]<tt[t]),Yt=xt[t]>.2,Xt=qe===1?W.sat:lt[t]===1,Zt=Jt&&(Ft||!Xt||(qe===1?qt<=.1:bt[t]<=.06)),Qt=Jt&&!Zt&&Yt,$t=Qt?Vh:Jt&&qe===1?Uh:J?tg[W.legs]:Kt,en=!w&&W.pose===`run`,Y=t*16,tn=It+n.seed;for(let e=0;e<7;e++){let t=e<2?$t[e]:Kt[e];e<2&&Zt||(F?G[Y+e]=t:(Math.abs(t-G[Y+e])>.02&&(_=!0),G[Y+e]+=(t-G[Y+e])*(e<2?Qt?Vt:Nt:Ht)))}let nn=0,rn=0,an=0,on=0,sn=0,cn=0;if(J){let e=W.pose,n=r(.55,.8,Math.sin(tn*.37+1.1))-r(.6,.85,Math.sin(tn*.23+4));e===`work`?(nn=r(-.14,.14,Math.sin(tn*.19+.9*Math.sin(tn*.043))),rn=1-nn,on=n*(.3+.5*rn)+.08*Math.sin(tn*.7),sn=n*.3*rn):e===`sit`?(an=Et[t]===mg?0:r(.5,.8,Math.sin(tn*.11+2.3)),on=(n*.75+.1*Math.sin(tn*.6))*(1-.7*an),sn=n*.2*(1-an)):e===`recline`?on=n*.5:(on=n*.3,sn=n*.1);let i=W.edge==null?W.fwd:W.edge-ph*q+(W.perch||W.reach);cn=W.perch?i:W.reach?W.fwd+(i-W.fwd)*nn:W.fwd}else if(w){let n=Le[t]-Be[t];n-=Math.round(n/(2*Math.PI))*2*Math.PI,Number.isNaN(n)||(on=e(n,-.7,.7)*.85)}else{let e=W.pose,t=r(.55,.8,Math.sin(tn*.31+.4))-r(.6,.85,Math.sin(tn*.21+3.1));e===`stand`?(on=t*.65+.08*Math.sin(tn*.6),sn=t*.14):e===`use`?on=t*.4:e===`talk`&&(on=.09*Math.sin(tn*.33+2))}if(Ke[t]>0){let n=Ke[t],r=Ge[t],i=J&&W.pose===`work`?.5:1;on+=(r*.84-on)*n,sn+=(e(r,-.6,.6)*.3*i-sn)*n,an*=1-n}let ln=(w&&(F||mt===0||me>1e-5)||en)&&!(Jt&&(Zt||Yt))?1:0,un=+!!en;F?(G[Y+7]=cn,G[Y+8]=ln,G[Y+9]=un,G[Y+10]=+!!J,G[Y+11]=nn,G[Y+12]=rn,G[Y+13]=an,G[Y+14]=on,G[Y+15]=sn):((Math.abs(cn-G[Y+7])>.004||Math.abs(sn-G[Y+15])>.02||Math.abs(nn-G[Y+11])>.02)&&(_=!0),Jt&&w&&(Zt||Yt)||(G[Y+7]+=(cn-G[Y+7])*Nt),G[Y+8]+=(ln-G[Y+8])*Nt,G[Y+9]+=(un-G[Y+9])*Nt,G[Y+10]+=(+!!J-G[Y+10])*Nt,G[Y+11]+=(nn-G[Y+11])*Ut,G[Y+12]+=(rn-G[Y+12])*Ut,G[Y+13]+=(an-G[Y+13])*Ut,G[Y+14]+=(on-G[Y+14])*Ut,G[Y+15]+=(sn-G[Y+15])*Ut);let dn=G[Y+8],fn=G[Y+9],pn=G[Y+7],mn=G[Y],hn=mn,X=G[Y+1],gn=X,_n=G[Y+2],vn=_n,yn=G[Y+3],bn=yn,xn=G[Y+5],Sn=G[Y+6],Cn=0,wn=0,Tn=0;xn-=.07*Ct[t];let En=G[Y+4]*(1-.35*Ct[t]),Dn=En,On=En;if(en?(Ue[t]+=i*12.5,_=!0):w&&(Ue[t]+=Math.min(me*5.3,i*17)),dn>.004){let e=Ue[t],n=Math.sin(e),r=Math.cos(e),i=1-.72*Ct[t],a=(.56+.3*fn)*dn*i,o=(.8+.45*fn)*dn*i,s=(.5+.3*fn)*dn*i;mn+=a*n,hn-=a*n,X+=o*Math.max(0,r),gn+=o*Math.max(0,-r),_n-=s*n,vn+=s*n,yn+=.16*dn*Math.max(0,-n),bn+=.16*dn*Math.max(0,n),Cn=dn*(.012-(.03+.012*fn)*n*n),wn=n*.035*dn,Tn=.1*n*dn*(1-fn)}if(!w){let e=W.pose;if(e===`talk`){let e=r(.15,.7,Math.sin(tn*.47))*r(-.3,.4,Math.sin(tn*.19+1.3)),t=Math.sin(tn*4.6);n.hand>0?(vn+=e*(.62+.1*t),bn+=e*(.85+.22*t)):(_n+=e*(.62+.1*t),yn+=e*(.85+.22*t)),xn+=.045*Math.max(0,Math.sin(tn*2.4))*r(-.2,.3,Math.sin(tn*.37)),Sn+=.07*e*Math.max(0,Math.sin(tn*2.9))}else e===`use`?(_n+=.08*Math.sin(tn*1.9),vn+=.08*Math.sin(tn*1.9+2.4),yn+=.12*Math.sin(tn*2.6+1),bn+=.12*Math.sin(tn*2.6+3.3)):e===`sit`?Sn+=.05*Math.sin(tn*.53):e===`stand`&&(_n+=.03*Math.sin(tn*1.1),vn-=.03*Math.sin(tn*1.1))}let kn=(1-dn)*(1-G[Y+10]);if(kn>.01&&!en){let e=(2*r(-.3,.3,Math.sin(tn*.23+1.7*Math.sin(tn*.05)))-1)*kn;wn+=.03*e,e>0?(X+=.13*e,mn+=.06*e):(gn-=.13*e,hn-=.06*e)}let An=G[Y+11],jn=G[Y+12],Mn=G[Y+13];if(An+jn+Mn>.002){let e=.18*Mn-.45*jn,t=.5*Mn+.15*jn,n=An*r(.4,.8,Math.sin(tn*.53+2));_n+=e,vn+=e-.1*n,Dn+=.32*n,yn+=t+.1*An*Math.sin(tn*8.7),bn+=t+.1*(An-n)*Math.sin(tn*7.9+2.1)-.3*n,xn+=.09*An-.09*jn+.02*Math.sin(tn*.9),Sn+=.3*Mn-.14*jn}let Nn=w?0:Tt[t],Pn=n.hand>0;(F||Nn!==Ot[t])&&(Nn&&(!F&&Dt[t]!==Nn&&kt[t]>.2&&(kt[t]=.2),Dt[t]=Nn,At[t]=0),Ot[t]=Nn),kt[t]=F?+!!Nn:a(kt[t],+!!Nn,7,i),Nn&&(At[t]+=i);let Fn=kt[t],In=At[t],Ln=Dt[t],Rn=0,zn=0;if(Fn>.004){_=!0;let t=.2,n=.3,i=.1,a=.2,o=.3,s=.1;if(Ln===ng){let e=In%2.4/2.4,c=r(0,.2,e)*(1-r(.5,.72,e));t=1.5+.85*c,n=.5-.36*c,i=.12+.3*c,a=.5,o=.9,s=.06,xn+=.04*c*Fn,Sn+=.06*Fn}else if(Ln===rg){let e=In%3/3,c=r(0,.18,e)*(1-r(.62,.8,e)),l=r(.22,.34,e)*(1-r(.5,.6,e));t=1.1+1.25*c+.12*l,n=.7-.56*c+.3*l,i=.1+.34*c,a=1.5+.5*c,o=.55-.3*c,s=.3+.12*c,xn+=.06*c*Fn,Sn+=.05*Fn}else if(Ln===ig){let c=In%3.6/3.6,l=e(c<.5?(c-.04)/.28:(c-.68)/.28,0,1),u=Math.sin(Math.PI*l),d=r(0,.45,u);t=.3+2.5*d,n=.5-.44*d,i=.1+.56*d,a=.15+2.3*d,o=.4-.3*d,s=.12+.6*d,Cn+=.045*u*Fn,Sn-=(.22+.25*d)*Fn,Rn=r(.34,.4,c)*(1-r(.62,.68,c))*Fn}else if(Ln===dg){let e=In%2.6/2.6,c=r(.3,.44,e)*(1-r(.6,.74,e));zn=r(.05,.24,e)*(1-r(.76,.95,e))*Fn;let l=r(0,.08,e)*(1-r(.9,1,e)),u=.4+1.25*l,d=.5-.3*l,f=.1+.6*zn,p=.4+1.5*c,m=.7-.6*c,h=.02;Pn?(t=p,n=m,i=h,a=u,o=d,s=f):(t=u,n=d,i=f,a=p,o=m,s=h),xn+=(.16*c-.05*l*(1-c))*Fn,Sn+=.1*c*Fn}else if(Ln===fg){let e=In%3/3,c=r(.03,.2,e)*(1-r(.76,.92,e)),l=r(.2,.36,e)*(1-r(.58,.72,e)),u=r(0,.07,e)*(1-r(.2,.28,e))+r(.72,.78,e)*(1-r(.9,.97,e));Bt=Math.max(Bt,c*Fn);let d=.4+1.1*u,f=.5-.3*u,p=.1+.45*u,m=.4+1.25*l,h=.7-.55*l,g=.04;Pn?(t=m,n=h,i=g,a=d,o=f,s=p):(t=d,n=f,i=p,a=m,o=h,s=g);let _=l*Fn;xn+=.22*_,Sn+=.24*_,mn+=.45*_,hn+=.45*_,X+=.85*_,gn+=.85*_,Cn-=.03*_}else if(Ln===ag){let e=Math.sin(In*9);t=2.2+.08*e,n=.3-.12*e,i=.42,a=2.2-.08*e,o=.3+.12*e,s=.42,xn+=.04*Fn,Sn+=.1*Fn}else if(Ln===og){let e=In%3.2/3.2,c=r(.02,.16,e)*(1-r(.36,.5,e)),l=r(.52,.66,e)*(1-r(.84,.98,e));t=.5+1.6*c+.5*l,n=.7-.55*c-.3*l,i=.1,a=.45,o=1.15,s=.04,Sn+=(.08-.34*c+.3*l)*Fn,xn+=.1*l*Fn}else if(Ln===ug){let e=Math.sin(Math.PI*(In%1.3/1.3))**2;t=a=.75+.45*e,n=o=.8-.45*e,i=s=.02,xn+=.26*e*Fn,Sn+=.2*e*Fn;let r=e*Fn;mn+=.5*r,hn+=.5*r,X+=.9*r,gn+=.9*r,Cn-=.032*r}else if(Ln===sg){let e=Math.floor(In/1.4),c=1-r(0,.22,In/1.4%1);t=1.52+.12*Math.sin(e*2.1)-.3*c,n=.16+.34*c,i=.02+.05*Math.cos(e*1.7),a=.1,o=.3,s=.1,xn+=(J?.26:.12)*Fn,Sn+=.2*Fn}else if(Ln===cg){let e=In%2.8/2.8,c=r(.05,.3,e)*(1-r(.7,.9,e)),l=r(.36,.5,e)*(1-r(.6,.68,e));t=.8+.9*c,n=.9-.74*c-.08*l,i=.02,a=.6+.85*c,o=.75-.5*c,s=0,xn+=(J?.14+.12*c:.1*c)*Fn,Sn+=.22*Fn}else if(Ln===lg){let e=In%3.4/3.4,c=r(.02,.16,e)*(1-r(.36,.5,e)),l=r(.52,.66,e)*(1-r(.88,1,e));t=.4+2*c+.7*l,n=.5-.4*c-.2*l,i=.1+.25*c,a=.3+.75*l,o=.5-.15*l,s=.06,Sn+=(.25*l-.3*c)*Fn,xn+=.2*l*Fn,Cn+=.02*c*Fn}Pn?(vn+=(t-vn)*Fn,bn+=(n-bn)*Fn,Dn+=(i-Dn)*Fn,_n+=(a-_n)*Fn,yn+=(o-yn)*Fn,On+=(s-On)*Fn):(_n+=(t-_n)*Fn,yn+=(n-yn)*Fn,On+=(i-On)*Fn,vn+=(a-vn)*Fn,bn+=(o-bn)*Fn,Dn+=(s-Dn)*Fn)}let Bn=Et[t]===gg?0:Et[t];Bn&&(jt[t]=Bn),Mt[t]=F?+!!Bn:a(Mt[t],+!!Bn,10,i);let Vn=Mt[t],Hn=0;if(Vn>.004){if(Vn<.996&&(_=!0),jt[t]===mg||jt[t]===_g){Hn=w||Jt?0:r(.5,.86,Math.sin(tn*1.7+1)),Hn>.01&&Hn<.99&&(_=!0);let e=(J?.46:.3)+.66*Hn,t=1.2+.6*Hn;Pn?(vn+=(e-vn)*Vn,bn+=(t-bn)*Vn,Dn+=(.05-Dn)*Vn):(_n+=(e-_n)*Vn,yn+=(t-yn)*Vn,On+=(.05-On)*Vn),Sn+=.1*Hn*Vn}else _n+=(.72-_n)*Vn,vn+=(.72-vn)*Vn,yn+=(.92-yn)*Vn,bn+=(.92-bn)*Vn,On+=(0-On)*Vn,Dn+=(0-Dn)*Vn}let Un=J?Jt?null:W.edge:w&&Zt&&St[t]>0?St[t]:null;if(Un!=null){let e=pn+ph*q*Math.sin(mn)-Un,t=Math.hypot(e,hh*q),i=t<=Gh*q?1.6:Math.atan2(e,hh*q)+Math.acos(Gh*q/t),a=Math.min(1.42,Math.max(.07,i)-(Math.PI/2-mn));if(X>a&&(X=a),gn>a&&(gn=a),a>1.3&&n.fidget&&J&&W.pose===`sit`){let e=.22*r(.35,.8,Math.sin(tn*.31))*Math.sin(tn*2.6);e>0?X-=e:gn+=e}}let Wn=1+.011*Math.sin(tn*1.7),Gn=Math.cos(Be[t]),Kn=Math.sin(Be[t]),qn=dh*q*G[Y+10],Jn=pn-qn*Math.sin(xn),Yn=N+Gn*Jn,Z=P+Kn*Jn,Xn=He[t]+Fe[t]+Cn*q+qn*(1-Math.cos(xn))+Ph*(1-q)*G[Y+10];if(qe){let e=W.face;ht[t]=W.bow/Wh,e!=null&&(gt[t]=Math.cos(e),_t[t]=Math.sin(e)),lt[t]=+!!W.sat,ut[t]=+(W.legs===Ih),ot[t]=W.over,vt[t]=+(W.hop>0),St[t]=W.sat&&W.edge!=null?W.edge:0}else F?(vt[t]=0,dt[t]=0):vt[t]>0&&qe===ct[t]&&et[t]>=tt[t]&&(vt[t]=0,dt[t]=Math.min(Ng,ft[t]),_=!0);if(F)ct[t]=qe,et[t]=9;else if(qe!==ct[t]){ct[t]=qe,nt[t]=Ye[t]-Yn,rt[t]=Xe[t]-Z,it[t]=st[t]-Xn;let e=Math.sqrt(nt[t]*nt[t]+rt[t]*rt[t]),n=Math.max(Xn,st[t])-.08*Math.abs(it[t]);at[t]=Math.min(.8,Math.max(.12*q,(.06+.26*Math.abs(it[t]))*q,ot[t]+.07-Hh*q-n)),tt[t]=.36+.24*Math.min(1,e)+.12*Math.min(1,Math.abs(it[t])*2)+.35*Math.max(0,at[t]-.16),et[t]=e>.02||Math.abs(it[t])>.02?0:9,bt[t]=0,xt[t]=1}let Zn=Yn,Qn=Z,$n=Xn,er=0,tr=0;if(et[t]<tt[t]+.18){et[t]+=i,_=!0;let e=Math.min(1,et[t]/tt[t]),n=Math.min(1,Math.max(0,(e-(ct[t]?.2:.05))/.75));tr=1-n*n*(3-2*n),er=Math.sin(Math.PI*e),xt[t]=tr,Zn+=nt[t]*tr,Qn+=rt[t]*tr;{let e=ct[t]?tr:1-tr,n=Wh*q*6.75*e*e*(1-e)*ht[t];Zn-=gt[t]*n,Qn-=_t[t]*n}let a=it[t]<0?r(0,.36,e):r(.64,1,e);bt[t]=at[t]*r(0,.32,e)*(1-r(.68,1,e)),$n+=it[t]*(1-a)+bt[t],Wn*=e<1?1+.022*er:1-.018*Math.sin(Math.PI*(et[t]-tt[t])/.18),_n+=.12*er,vn+=.12*er}st[t]=$n,Ye[t]=Zn,Xe[t]=Qn,Ze[t]=$n+sh*q*Wn*(xn<-.2?.92:1),_e.set(wn,Be[t]+G[Y+15]+Tn,-xn),ge.setFromEuler(_e),ve.set(Zn,$n,-Qn),ye.set(q*n.wide,q*Wn,q*n.wide),he.compose(ve,ge,ye),v.setMatrixAt(f,he),v.setColorAt(f,n.cTop),Ee[f]=t,E.id[f]=t,E.at[f*3]=Zn,E.at[f*3+1]=$n,E.at[f*3+2]=-Qn,S[n.kit]&&S[n.kit].setMatrixAt(C[n.kit]++,he),ye.set(q,q*Wn,q),he.compose(ve,ge,ye);let nr=f*jh;Ae(nr,n);let rr=xn*G[Y+10]*ut[t];V[9]=-.074,V[10]=mn+rr,V[11]=X,U(nr+1,n),V[9]=fh,V[10]=hn+rr,V[11]=gn,U(nr+4,n);let ir=.07+.5*r(.5,1.5,yn)*r(.3,1,_n+yn),ar=.07+.5*r(.5,1.5,bn)*r(.3,1,vn+bn);V[9]=-.158*n.wide,V[10]=_n,V[11]=yn,V[12]=On+.07*er,V[13]=ir,je(nr+7,n);let or=V[0],sr=V[1],cr=V[2],lr=V[3],ur=V[4],dr=V[5];V[9]=xh*n.wide,V[10]=vn,V[11]=bn,V[12]=Dn+.07*er,V[13]=ar,je(nr+10,n);let fr=V[0],pr=V[1],mr=V[2],hr=V[3],gr=V[4],_r=V[5];if(Vn>.02||Fn>.3||zn>.02||Et[t]===gg){let e=Pn?fr:or,n=Pn?pr:sr,r=Pn?mr:cr,i=Pn?hr:lr,a=Pn?gr:ur,o=Pn?_r:dr,s=e+i*Dh,c=n+a*Dh,l=r+o*Dh;if(Vn>.02&&jt[t]===mg&&ue<yg){let t=.7*Hn,s=Math.cos(t)*Vn,c=Math.sin(t)*Vn;B[0]=s,B[1]=c,B[2]=0,B[4]=-c,B[5]=s,B[6]=0,B[8]=0,B[9]=0,B[10]=Vn,B[12]=e+i*.05,B[13]=n+a*.05+.012,B[14]=r+o*.05,A.setMatrixAt(ue++,be.multiplyMatrices(he,xe))}else if(Vn>.02&&jt[t]===_g){let t=.9*Hn,s=-Math.sin(t),c=Math.cos(t),l=e+i*.05,u=n+a*.05-.028,d=r+o*.05;V[0]=l+s*.098,V[1]=u+c*.098,V[2]=d,V[3]=-s,V[4]=-c,V[5]=0,V[6]=.021*Vn,V[7]=.098*Vn,H(se,!0),V[0]=l+s*.122,V[1]=u+c*.122,V[6]=.012*Vn,V[7]=.026*Vn,H(ce,!0)}else Vn>.02&&jt[t]===hg&&de<bg&&(B[0]=Vn,B[1]=0,B[2]=0,B[4]=0,B[5]=Vn,B[6]=0,B[8]=0,B[9]=0,B[10]=Vn,B[12]=.228,B[13]=.585,B[14]=0,j.setMatrixAt(de++,be.multiplyMatrices(he,xe)));if(Fn>.3&&Ln===sg){let e=.085,t=.775,n=s-e,r=c-t,u=Math.sqrt(n*n+r*r+l*l)||1e-6;V[0]=e,V[1]=t,V[2]=0,V[3]=n/u,V[4]=r/u,V[5]=l/u,V[6]=.0075,V[7]=u,H(ee,!0),V[0]=s-i*.004,V[1]=c-a*.004,V[2]=l-o*.004,V[3]=i,V[4]=a,V[5]=o,V[6]=.027,V[7]=.014,H(I,!0)}else Fn>.3&&Ln===cg&&(V[0]=s-i*.02,V[1]=c-a*.02,V[2]=l-o*.02,V[3]=i,V[4]=a,V[5]=o,V[6]=.013,V[7]=.075,H(L,!0),V[0]=s-i*.024,V[1]=c-a*.024,V[2]=l-o*.024,V[6]=.0165,V[7]=.01,H(te,!0),V[0]=s+i*.055,V[1]=c+a*.055,V[2]=l+o*.055,V[6]=.0035,V[7]=.034,H(I,!0));if(Fn>.5&&(Ln===rg||Ln===ng)){let e=Ln===rg?p.spots.kettle:p.spots.machine;if(e)for(let t=0;t<3;t++){let n=(In*.55+t/3)%1,r=(.012+.03*n)*Math.sin(Math.PI*n)*Fn;ke(e[0]+.018*Math.sin(In*1.7+t*2.1),e[2]+.02+.2*n,-e[1]+.018*Math.cos(In*1.3+t),r,r,r,ne)}}if(zn>.02&&p.cold){let[e,t,,n]=p.cold,r=(t+n)/2,i=n-t-.006,a=.823,o=.394;Oe(e-.004,a,-r,1,0,.006,o,i-.012,ae),Oe(e+.025,1.024,-r,1,0,.05,.004,i-.012,ae);for(let t=0;t<2;t++)Oe(e-.009,.766+.135*t,-r,1,0,.012,.008,i-.03,oe);for(let n=0;n<4;n++){let r=n>>1,a=.085+.02*(n*3%2);Oe(e-.011,.632+.14*r+(r?.004:0)+a/2,-(t+i*(.2+.3*(n&1)+.16*r)),1,0,.014,a,.075,le[n])}let s=1.38*zn,c=Math.cos(s),l=Math.sin(s),u=e,d=n-.003,f=(e,t,n)=>(n[0]=u-l*e+c*t,n[1]=-(d-c*e-l*t),n),m=f(i/2,.025,[0,0]);Oe(m[0],a,m[1],c,l,.05,o,i,ie),f(i/2,.053,m),Oe(m[0],a,m[1],c,l,.006,.34400000000000003,i-.06,z),f(i/2,.078,m),Oe(m[0],.726,m[1],c,l,.05,.012,i-.12,oe),f(i*.36,.078,m),Oe(m[0],.792,m[1],c,l,.04,.12,.045,le[4]),f(i*.62,.078,m),Oe(m[0],.782,m[1],c,l,.04,.1,.045,le[5])}if(Rn>.02&&Je){let e=Math.abs(De[3])>.5;ke(De[0]+De[3]*.012,De[2],-(De[1]+De[4]*.012),e?.01:.17*Rn,.105*Rn,e?.17*Rn:.01,re)}if(Et[t]===gg&&J&&!Jt&&p.spots.pump){let e=p.spots.pump,t=(e[0]-Zn)*Kn-(e[1]-Qn)*Gn>0;ve.set(t?fr+hr*.01:or+lr*.01,(t?pr+gr*.01:sr+ur*.01)+.02,t?mr+_r*.01:cr+dr*.01).applyMatrix4(he);let n=e[0],r=e[2],i=-e[1],a=ve.x,o=ve.y,s=ve.z,c=(n+a)/2,l=Math.min(r,o)-.3,u=(i+s)/2,d=n,f=r,m=i;for(let e=1;e<=5;e++){let t=e/5,p=(1-t)*(1-t),h=2*t*(1-t),g=t*t,_=p*n+h*c+g*a,v=p*r+h*l+g*o,y=p*i+h*u+g*s,b=_-d,x=v-f,S=y-m,C=Math.sqrt(b*b+x*x+S*S)||1e-6;V[0]=d,V[1]=f,V[2]=m,V[3]=b/C,V[4]=x/C,V[5]=S/C,V[6]=.0055,V[7]=C,H(R,!1),d=_,f=v,m=y}}}let vr=Math.sin(-Sn),yr=Math.cos(Sn),br=Math.sin(G[Y+14]-Tn),xr=Math.cos(G[Y+14]-Tn);if(B[0]=yr*xr,B[1]=vr,B[2]=-yr*br,B[4]=-vr*xr,B[5]=yr,B[6]=vr*br,B[8]=br,B[9]=0,B[10]=xr,B[12]=vr*uh*xr,B[13]=uh*(1-yr),B[14]=-vr*uh*br,be.multiplyMatrices(he,xe),y.setMatrixAt(f,be),y.setColorAt(f,n.cSkin),(It+n.seed*3.7)%(3.1+n.seed%1*2.9)<.125?x.setMatrixAt(Te++,be):b.setMatrixAt(Se++,be),k=Math.imul(k,31)+t+1|0,n.hair>=0){let e=T[n.hair],t=we[n.hair]++;e.setMatrixAt(t,be),e.setColorAt(t,n.cHair)}if(!J&&Fe[t]<.12){let e=.58*Gt*(1+Cn*2)*(1-tr);ve.set(Zn,He[t]+.012,-Qn),ge.identity(),ye.set(e,1,e),he.compose(ve,ge,ye),D.setMatrixAt(m++,he)}f++}E.n=f,v.count=f,y.count=f,b.count=Se,x.count=Te,w.count=f*jh,D.count=m;for(let e=0;e<S.length;e++)S[e]&&(S[e].count=C[e]);for(let e=0;e<T.length;e++)T[e].count=we[e];A.count=ue,j.count=de,M.count=fe,N.count=me,P.count=pe;for(let e of F)e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.plain||(e.instanceColor.needsUpdate=!0));let Wt=k!==Rt;Rt=k;for(let e of O)e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,Wt&&!e.plain&&e.instanceColor&&(e.instanceColor.needsUpdate=!0));return _}};return q(),Jt.buildMs={grid:Math.round(f-u),places:Math.round(m-f),day:Math.round(performance.now()-m)},Jt}var Rg=4,zg=320,Bg=2.5,Vg=3400,Hg={think:2300,aside:3800},Ug=1500,Wg=[1500,4],Gg=40,Kg=1.32,qg=1.5,Jg={open:`M2.4 11.6h11.2M5 11.6a3 3 0 0 1 6 0M8 4.3v1.6M3.7 6.7l1.1 1.1M12.3 6.7l-1.1 1.1`,in:`M3.2 11.8h9.6M4.6 11.8V9.2a3.4 3.4 0 0 1 6.8 0v2.6M8 5.8V4.2M6.7 4.1h2.6`,done:`M3.5 8.4l3 3 6-6.4`,book:`M3.3 4.3h9.4v8.5H3.3zM3.3 7.1h9.4M6 2.9v2.5M10 2.9v2.5`,lunch:`M3.4 6.3h7v3.2a3.5 3.5 0 0 1-7 0zM10.4 7.2h.9a1.5 1.5 0 0 1 0 3h-1.1M5.4 2.9v1.6M8.3 2.9v1.6`,Visit:`M8 3.5v9M3.5 8h9`,"VO₂ max test":`M1.9 8.7h2.6l1.6-3.8 2.5 7.1 1.6-3.3h3.9`,"Body composition":`M2.9 11.4a5.1 5.1 0 0 1 10.2 0M8 11.4l2.4-3.2`,"IV therapy":`M8 2.7C6.1 5.4 4.7 7.5 4.7 9.4a3.3 3.3 0 0 0 6.6 0c0-1.9-1.4-4-3.3-6.7z`},Yg={drink:`M6.5 2.5h3M7 2.5v2.1L5.7 6.4v7.1h4.6V6.4L9 4.6V2.5M5.7 9.2h4.6`,coffee:`M3.4 7.2h7.2v2.4a3.6 3.6 0 0 1-7.2 0zM10.6 8h.8a1.4 1.4 0 0 1 0 2.8h-1M5.8 2.9c-.7.9.7 1.5 0 2.4M8.4 2.9c-.7.9.7 1.5 0 2.4`,tea:`M3.4 6.6h7.2v2.8a3.6 3.6 0 0 1-7.2 0zM10.6 7.4h.8a1.4 1.4 0 0 1 0 2.8h-1M7 6.6V3.4M6.2 3.4h1.6v1.4H6.2`,lunch:`M2.5 8.2h11a5.5 5.5 0 0 1-11 0zM5.9 2.8c-.7.9.7 1.6 0 2.5M10.1 2.8c-.7.9.7 1.6 0 2.5M8 2.4v2.9`},Xg=[[460,`Good morning. The coffee machine is warming up.`],[555,`Grey hatchback in the car park: your lights are still on.`],[630,`The plants in reception have been watered. Twice. Please stop.`],[720,`Midday. The microwave is now the busiest thing in the building.`],[810,`A reminder: the staff fridge is not a museum.`],[885,`The treadmill has walked further than anyone today.`],[960,`Afternoon slump detected. The kettle is on.`],[1022,`Closing soon. Last one out, switch off the coffee.`],[1045,`The sun has set. The lamps have taken over.`],[1095,`The building is empty. The plants are in charge.`]],Zg=6500,Qg=[[13,21,9],[21,13,10],[31,12,9.5],[37,21,8.5],[27,26,9],[17,27,7.5]],$g=e=>Qg.map(([t,n,r])=>`<circle class="${e}" cx="${t}" cy="${n}" r="${r}"/>`).join(``),e_=`<svg class="cloud" viewBox="2 2 44 34" aria-hidden="true">${$g(`sh`)}${$g(`ol`)}${$g(`fi`)}</svg>`;function t_(e){return e.endsWith(` completed`)?[`done`,Jg.done]:e.endsWith(` started`)?[`start`,Jg[e.slice(0,-8)]||Jg.Visit]:e.startsWith(`Patient checked`)?[`in`,Jg.in]:e.startsWith(`Next visit`)?[`book`,Jg.book]:e.startsWith(`Lunch`)?[`lunch`,Jg.lunch]:[`open`,Jg.open]}var n_=`<span class="sparks">`+Array.from({length:8},(e,t)=>`<i style="--a:${t*45+22.5}deg"></i>`).join(``)+`</span>`;function r_(e,t,n,{onShow:r,pa:i=null,head:a=null,figures:o=()=>!0}={}){let s=[],c=[],l=i&&i.querySelector(`span`),u=0,d=0;function f(){i&&(i.dataset.on=`0`),d=0}let p=document.createElement(`div`);p.className=`rings`,e.append(p);let m=null,h=0,g=NaN,_=-1e9,v=(e,t)=>e.w<=(t<=1?3:t<=4?2:1);function y(e,n){let[r,i]=t.project(n.x,n.y,.02),[a,o]=t.project(n.x+qg/2,n.y,.02),[s,c]=t.project(n.x,n.y+qg/2,.02);e.style.transform=`matrix(${((a-r)/50).toFixed(4)}, ${((o-i)/50).toFixed(4)}, ${((s-r)/50).toFixed(4)}, ${((c-i)/50).toFixed(4)}, ${r.toFixed(1)}, ${i.toFixed(1)})`}let b=e=>{let n=e.who!=null&&a?a(e.who):null;return n?t.project(n[0],n[1],n[2]+.1):t.project(e.x,e.y,e.h+Kg)};function x(t,i){let[a,o]=b(t);if(a<60||a>n.w-60||o<80||o>n.h-24)return;let[c,l]=t.think?[`think`,Yg[t.think]||Yg.drink]:t.aside?[`aside`,``]:t_(t.text),u=Kh[t.role].color,d=document.createElement(`div`);d.className=`pop`,d.dataset.kind=c,d.style.setProperty(`--role`,u),d.style.setProperty(`--life`,(Hg[c]||Vg)+`ms`),d.innerHTML=c===`think`?`<i class="puffs"><b></b><b></b></i><div class="lift"><p class="tag bubble">${e_}<svg class="pic" viewBox="0 0 16 16" aria-hidden="true"><path d="${l}"/></svg></p></div>`:c===`aside`?`<i class="stem"></i><div class="lift"><p class="tag say"><span class="words"></span></p></div>`:`<i class="stem"></i><div class="lift"><p class="tag"><b class="badge"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${l}"/></svg>${c===`done`?n_:``}</b><span class="words"></span></p>${c===`done`?`<em class="plus">+1</em>`:``}</div>`;let f=d.querySelector(`.words`);f&&(f.textContent=t.text);let m=null;c!==`think`&&c!==`aside`&&(m=document.createElement(`i`),m.className=`ring`,m.dataset.kind=c,m.style.setProperty(`--role`,u),y(m,t),p.append(m)),e.append(d);let h=d.querySelector(`.tag`).offsetWidth,g=0,v=e=>Math.abs(e.sx-a)<(e.w+h)/2+8&&Math.abs(e.sy-e.step*Gg-(o-g*Gg))<Gg;for(;g<6&&s.some(v);)g++;d.style.transform=`translate(${a.toFixed(1)}px, ${(o-g*Gg).toFixed(1)}px)`,s.push({tag:d,ring:m,e:t,step:g,w:h,sx:a,sy:o,born:i,until:i+(Hg[c]||Vg),at:n.stamp}),_=i,r?.(t,c)}return{on:!0,set(e){this.on=!!e,this.on||(this.clear(),f())},clear(){for(let e of s)e.tag.remove(),e.ring?.remove();s.length=0,c.length=0},update(e,t,r,p,S){let C=(t%1440+1440)%1440;if(e!==m||!(t>=g)||t-g>Bg||!S){if(m=e,h=0,e)for(;h<e.length&&e[h].t<=t;)h++;(s.length||c.length)&&this.clear(),u=Xg.findIndex(e=>e[0]>C),u<0&&(u=Xg.length),f()}else if(e)for(;u<Xg.length&&Xg[u][0]<=C;){let e=Xg[u++][1];this.on&&i&&p>0&&p<=4&&(l.textContent=e,i.dataset.on=`1`,d=r+Zg)}if(d&&r>d&&f(),e)for(;h<e.length&&e[h].t<=t;){let t=e[h++];this.on&&v(t,p)&&(t.who==null||!a||o())&&c.push({e:t,since:r})}if(g=t,c.length){for(let e=c.length-1;e>=0;e--)(r-c[e].since>Wg[0]||t-c[e].e.t>Wg[1])&&c.splice(e,1);if(c.length&&s.length<Rg&&r-_>=zg){let e=0;for(let t=1;t<c.length;t++)c[t].e.w<c[e].e.w&&(e=t);x(c.splice(e,1)[0].e,r)}}for(let e=s.length-1;e>=0;e--){let t=s[e];if(r>=t.until){t.tag.remove(),t.ring?.remove(),s.splice(e,1);continue}if(t.ring&&r-t.born>Ug&&(t.ring.remove(),t.ring=null),t.at===n.stamp&&t.e.who==null)continue;t.at=n.stamp;let[i,a]=b(t.e);Math.abs(i-t.sx)<.05&&Math.abs(a-t.sy)<.05&&t.e.who!=null&&t.ring==null||(t.sx=i,t.sy=a,t.tag.style.transform=`translate(${i.toFixed(1)}px, ${(a-t.step*Gg).toFixed(1)}px)`,t.ring&&y(t.ring,t.e))}}}}var i_=new URLSearchParams(location.search),a_=document.getElementById(`app`),o_=document.getElementById(`view`),s_=i_.get(`tv`)===`1`,c_=i_.get(`embed`)===`1`||s_;c_&&(a_.dataset.embed=`1`,document.documentElement.dataset.embed=`1`),s_&&(a_.dataset.tv=`1`,document.documentElement.dataset.tv=`1`);var l_=matchMedia(`(max-width: 860px)`).matches,u_=i_.get(`quality`)||(l_||(navigator.hardwareConcurrency||8)<=4?`low`:`high`),d_=matchMedia(`(prefers-reduced-motion: reduce)`).matches;function f_(){try{return localStorage.getItem(`clinic-view`)}catch{return null}}var p_=[`model`,`original`,`sketch`].includes(i_.get(`view`))?i_.get(`view`):s_?`sketch`:!c_&&[`sketch`,`original`].includes(f_())?f_():`model`,m_=s_||c_;a_.dataset.view=p_;function h_(){let e=i_.get(`people`);if(e===`1`||e===`0`)return e===`1`;if(c_)return!1;try{let e=localStorage.getItem(`clinic-people`);if(e===`1`||e===`0`)return e===`1`}catch{}return!c_}function g_(){let e=i_.get(`events`);if(e===`1`||e===`0`)return e===`1`;if(c_)return!1;try{let e=localStorage.getItem(`clinic-events`);if(e===`1`||e===`0`)return e===`1`}catch{}return!c_}function __(){let t=/^(\d{1,2}):?(\d{2})?$/.exec(i_.get(`t`)||``);if(t)return e(u(Number(t[1]),Number(t[2]||0)),d,f-1);if(s_){let e=new Date,t=e.getHours()*60+e.getMinutes();return t>=u(8,0)&&t<=u(18,0)?t:u(10,30)}return u(9,40)}async function v_(){let n=await fetch(`./clinic.json`).then(e=>e.json()),i=new b(n),o=await bm(o_,n,{quality:u_,embed:c_,sketch:p_===`sketch`,adapt:!i_.get(`quality`),aa:+i_.get(`aa`)||0,px:+i_.get(`px`)||0,keep:i_.get(`keep`)===`1`,hue:i_.get(`hue`),settle:i_.get(`settle`)===`0`?0:1}),s=Lg(o,n,i,{on:h_()});i_.get(`keep`)!==`1`&&o.freeCopies(),performance.mark(`clinic-loaded`);let c=o.rig,l=new Set(i.rooms.map(e=>e.id)),p=new Set(n.rooms.filter(e=>e.kind===`office`||e.id===`manager`||e.id===`lounge`).map(e=>e.id)),m=e=>s.opens(e.id)||i.staffIn&&e.auto!==!1&&(l.has(e.room)?!i.inUse(e.room):p.has(e.room)),h=e=>i.inUse(e),g=()=>{for(let e of i.rooms)if(e.kind===`exercise`){let t=i.visitNow(e);return!!t&&t.label.startsWith(`VO`)}return!1},_={playing:!d_&&i_.get(`paused`)!==`1`,speed:Number(i_.get(`speed`))||1,night:0,hotRoom:null},v=__(),y=1,x=!0,S=null,C=null,w=null,T=!0;i.seek(v);let E=wm(a_,i,{play:()=>{_.playing=!_.playing},speed:e=>{_.speed=e,_.playing=!0},rotate:e=>{c.turn(e),se()},reset:()=>{c.reset(),se()},now:()=>v,seek:t=>{v=e(t,d,f-.01),i.seek(v),x=!0},roomHover:e=>{C=e?o.rooms.find(t=>t.id===e):null},roomClick:e=>{let t=o.rooms.find(t=>t.id===e);c.focusRoom===t?c.reset():c.focus(t),a_.dataset.rooms=`0`,se()},view:e=>A(e),people:()=>j(!s.on),events:()=>M(!k.on),move:(e,t)=>{t?(R.add(e),se()):R.delete(e),re()},roles:Kh}),D=c_?null:Nm(a_,o,i,s),O=Jm(a_,o,n),k=r_(document.getElementById(`pops`),o,c,{pa:document.getElementById(`pa`),head:e=>s.head(e),figures:()=>s.on,onShow:(e,t)=>{t===`done`&&E.bump(`seen`)}});k.set(g_()),E.events(k.on);function A(e,t=!1){let n=p_;if(p_=[`sketch`,`original`].includes(e)?e:`model`,o.original=m_||p_===`original`,o.setSketch(p_===`sketch`,t||d_),!m_&&n!==p_&&(c.gFlat=p_===`model`?0:1,p_===`model`?c.front():(c.atFront||n===`model`)&&c.reset()),E.view(p_),N&&(P(),c.reframe()),!c_)try{localStorage.setItem(`clinic-view`,p_)}catch{}}o.original=m_||p_===`original`,c.gFlat=c.flat=m_||p_!==`model`?1:0,E.view(p_);function j(e){s.set(e),E.people(s.on,s.counts);try{localStorage.setItem(`clinic-people`,s.on?`1`:`0`)}catch{}}function M(e){k.set(e),E.events(k.on);try{localStorage.setItem(`clinic-events`,k.on?`1`:`0`)}catch{}}let N=!1;function P(){N=!0;let e=o_.clientWidth,n=o_.clientHeight,i=o_.getBoundingClientRect(),a=e=>{let t=a_.querySelector(e)?.getBoundingClientRect();return t&&t.width&&t.height?t:null},o=a(`.clock`),s=a(`.ledger`),l=a(`.cast`),u=l?l.bottom-i.top+12:0,d=o?(o.bottom-i.top+16)/n:.22,f=s?(i.right-s.left+18)/e:.035,p=p_===`sketch`?r(1640,1140,e):r(1400,1040,e),m={t:0,r:0,b:0,l:0},h=(e,t,n,r)=>(m.t=e,m.r=t,m.b=n,m.l=r,m);c.padAt=i=>{if(s_)return h(.17,.04,.1,.04);if(c_)return h(.08,.03,.1,.03);if(e<=860)return h(Math.min(.3,Math.max(164,u)/n),.03,Math.min(.3,190/n),.03);let a=Math.sin(2*i);return h(t(Math.min(.2,70/n),Math.min(.3,d),r(.1,-.6,a)),t(Math.min(.34,f),t(.035,Math.min(.34,f),p),r(.3,.88,a)),Math.min(.24,128/n),.035)},c.focusPad=e<=860?{t:Math.min(.26,168/n),r:.05,b:Math.min(.46,318/n),l:.05}:{t:.13,r:Math.min(.36,384/e),b:.19,l:p_===`model`?.05:Math.min(.3,330/e)},c.frontPad=e<=860?{t:Math.min(.24,150/n),r:.02,b:Math.min(.3,190/n),l:.02}:{t:Math.min(.2,92/n),r:.018,b:Math.min(.28,152/n),l:.018},c.notes=O.reach,O.layout(c.fitAt().fit,e<=860),c.notes=p_===`sketch`&&!s_?O.reach:null}function F(){o.resize(),P(),c.home(),D?.relayout()}addEventListener(`resize`,F),new ResizeObserver(F).observe(o_),F(),c.still=d_;function*ee(){let e=()=>{a_.dataset.state=`ready`,performance.mark(`clinic-ready`),s_&&parent!==window&&parent.postMessage({clinic:`ready`},`*`)};if(i_.get(`intro`)===`plan`)for(o.holdIntro(0),e();;)c.intro(),yield;let t=!m_&&p_===`model`;if(d_||i_.get(`paused`)===`1`||i_.get(`intro`)===`0`){if(t){c.front(!0),o.snapRooms=!0,yield,e();return}d_||(c.intro(),c.settle=2.4),yield,e()}else{o.holdIntro(0);for(let e=0,t=0,n=1;e<36&&t<4;e++){c.intro();let e=yield;t=e<.05||e<n*1.2?t+1:0,n=e}e();for(let e=0;e<.45;e+=yield)c.intro();if(c.settle=3,o.rise(2.6),t){for(let e=0;e<1.5;e+=yield);!c.userMoved&&!c.focusRoom&&c.front()}for(;o.intro<1;)yield}}let I=ee(),L=I.next().done,te=null;o_.addEventListener(`pointermove`,e=>{w=e.pointerType===`mouse`?{x:e.clientX,y:e.clientY}:null}),o_.addEventListener(`pointerleave`,()=>{w=null}),o_.addEventListener(`pointerup`,e=>{if(c.moved>5||c_)return;let t=o.roomUnder(e.clientX,e.clientY);t&&t.kind===`corridor`&&(t=null),te=[e.clientX,e.clientY],B[2]=-1,t&&c.focusRoom!==t&&(!c.atFront||t.id!==`waiting`&&t.id!==`reception`)?c.focus(t):(c.focusRoom||c.atFront)&&c.reset()}),o_.addEventListener(`dblclick`,()=>c.reset());let R=new Set,ne=new Set([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Equal`,`Minus`,`NumpadAdd`,`NumpadSubtract`]);function re(){let t=e=>+!!R.has(e),n=R.has(`ShiftLeft`)||R.has(`ShiftRight`),r=t(`ArrowRight`)-t(`ArrowLeft`),i=t(`ArrowDown`)-t(`ArrowUp`),a=c.input.turn!==0;c.input.x=n?0:r,c.input.y=n?0:i,c.input.turn=n?-r:0,c.input.tilt=n?i:0,c.input.zoom=e(t(`Equal`)+t(`NumpadAdd`)-t(`Minus`)-t(`NumpadSubtract`),-1,1),a&&!c.input.turn&&c.coast(),E.held(R)}let ie=()=>{R.size&&(R.clear(),re())};addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target;if(!(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLElement&&t.isContentEditable)&&!(t instanceof HTMLButtonElement&&(e.key===` `||e.key===`Enter`))){if(e.key===` `)e.preventDefault(),_.playing=!_.playing;else if(!c_){if(ne.has(e.code)||e.code===`ShiftLeft`||e.code===`ShiftRight`)ne.has(e.code)&&(e.preventDefault(),se()),R.add(e.code),re();else if(e.repeat)return;else e.code===`KeyS`?A(p_===`sketch`?`model`:`sketch`):e.code===`KeyO`?A(p_===`original`?`model`:`original`):e.code===`KeyP`?j(!s.on):e.code===`KeyN`?M(!k.on):e.code===`KeyQ`?(c.turn(-1),se()):e.code===`KeyE`?(c.turn(1),se()):e.key===`?`||e.code===`Slash`?E.keys():e.key===`Escape`&&a_.dataset.keys===`1`?E.keys(!1):(e.key===`Escape`||e.code===`Digit0`||e.code===`Home`)&&c.reset()}}}),addEventListener(`keyup`,e=>{R.delete(e.code)&&re()}),addEventListener(`blur`,ie),document.addEventListener(`visibilitychange`,ie);let z=document.getElementById(`hint`),ae=0,oe=!1;function se(){oe=!0,z&&(z.dataset.on=`0`),clearTimeout(ae)}z&&!c_&&(z.textContent=l_||matchMedia(`(hover: none), (pointer: coarse)`).matches?`Drag to turn · Pinch to zoom · Tap a room to look closer`:innerWidth<1500?`Drag to turn · Scroll to zoom · Click a room`:`Drag to turn · Arrow keys to move · Scroll to zoom · Click a room to look closer`,setTimeout(()=>{oe||(z.dataset.on=`1`,ae=setTimeout(se,14e3))},d_?300:2200),o_.addEventListener(`pointerdown`,se),o_.addEventListener(`wheel`,se,{passive:!0}));let ce={drawing:7,model:40,wash:3.6},le=0,ue=!1;s_&&(o.sketchTime=ce.wash,c.spin=d_?0:2*Math.PI/720,addEventListener(`message`,e=>{e.data&&e.data.clinic===`hold`&&(ue=!!e.data.on)}));function de(e){le+=e,p_===`sketch`&&le>=ce.drawing?(A(`model`),le=0):p_===`model`&&le>=ce.wash+ce.model&&(A(`sketch`),le=-ce.wash)}c_&&(new IntersectionObserver(e=>{T=e[e.length-1].isIntersecting},{threshold:.02}).observe(o_),o_.addEventListener(`pointerenter`,()=>{T=!0}));function fe(e){v>=d&&v<f?v=Math.min(v+e*_.speed,f):(v+=e*42*Math.min(_.speed,4),v>=1440+d&&(v=d,i.reset(i.day+1),x=!0)),i.seek(v)}let pe=0,me=()=>{pe=performance.now()+700};for(let e of[`pointerdown`,`pointermove`,`pointerup`,`wheel`,`keydown`,`keyup`,`resize`,`focus`])addEventListener(e,me,{passive:!0,capture:!0});let he=i_.get(`pace`)===`0`,ge={el:document.getElementById(`who`),i:-1,text:``,role:-1,w:0},_e=o_.getBoundingClientRect();addEventListener(`resize`,()=>{_e=o_.getBoundingClientRect()});function ve(t){let n=t<0?null:s.describe(t,v);if(!n||!n.text){ge.i!==-1&&(ge.i=-1,ge.el.dataset.on=`0`);return}ge.i===-1&&(ge.el.dataset.on=`1`),ge.i=t,(n.role!==ge.role||n.text!==ge.text)&&(ge.role=n.role,ge.text=n.text,ge.el.style.setProperty(`--role`,Kh[n.role].color),ge.el.children[1].textContent=Kh[n.role].one[0].toUpperCase()+Kh[n.role].one.slice(1),ge.el.children[2].textContent=n.text,ge.w=ge.el.offsetWidth);let r=ge.w,i=e(n.top[0]-r/2,12,c.w-r-12),a=Math.max(14,n.top[1]-16);ge.el.style.transform=`translate(${i.toFixed(1)}px, ${a.toFixed(1)}px)`}let ye=e=>{let t=s.inside(e);return t[0]+t[1]+t[2]>0},be=performance.now(),xe=!0,B=new Float64Array([NaN,NaN,-1]);function Se(e){if(requestAnimationFrame(Se),(!T||ue)&&!xe){be=e;return}let t=he||xe||!L||e<pe||c.moving||o.changing,n=!t&&e-be<100;if(n&&e-be<(_.playing&&!s_?10.5:27))return;let r=Math.min(.1,(e-be)/1e3);be=e,xe=!1,L||=I.next(r).done,_.playing&&L&&fe(r),s_&&L&&de(r);let l=i.staffIn?1:.3;y=x?l:a(y,l,1.6,r),o.setTime(_.light??v,y),_.night=o.env.night,o.updateRooms(h,r,x,g()),s.update(v,r,x,L)&&(o.shadowDirty=!0),o.setCooler(s.cooler||0),E.people(s.on&&L,s.counts),o.updateDoors(m,r,x),x=!1;let u=C;!w||c.dragging||c_?(S=null,B[2]=-1):(w.x!==B[0]||w.y!==B[1]||c.stamp!==B[2])&&(B[0]=w.x,B[1]=w.y,B[2]=c.stamp,te&&Math.hypot(w.x-te[0],w.y-te[1])>6&&(te=null),S=te?null:o.roomUnder(w.x,w.y)),u||=S,ve(w&&!c.dragging&&!c_&&L?s.pick(w.x-_e.left,w.y-_e.top):-1),o.highlight(u,r),_.hotRoom=u?u.id:null,D?.update(c.dragging&&c.moved>5?null:u||c.focusRoom,r,e);let d=c.ppm>c.fit*1.12?`1`:`0`;a_.dataset.close!==d&&(a_.dataset.close=d);let f=c.atFront?`1`:`0`;a_.dataset.front!==f&&(a_.dataset.front=f),E.update(v,_),o.render(r,n||!t&&!_.playing),k.update(s.events,v,e,_.playing?_.speed:0,L),O.update(o.sketch,o.env.night),O.giveWay(s.on&&L?ye:null)}requestAnimationFrame(Se),window.clinic={sim:i,world:o,rig:c,state:_,card:D,people:s,events:k,setView:A,setPeople:j,setEvents:M,get arrived(){return L},seek:(e,t=0)=>{v=u(e,t),i.seek(v),x=!0}}}v_().catch(e=>{console.error(e),a_.dataset.state=`ready`,document.getElementById(`note`).textContent=`The model could not be loaded on this device.`});