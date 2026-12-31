var rm=0,tf=1,am=2;var wd=0,Td=1,om=2,gi=3,dn=0,en=1,pt=2,ei=0,nr=1,Lt=2,nf=3,sf=4,lm=5,ws=100,cm=101,hm=102,um=103,fm=104,dm=200,pm=201,mm=202,gm=203,xc=204,vc=205,xm=206,vm=207,_m=208,ym=209,Mm=210,bm=211,Sm=212,wm=213,Tm=214,_c=0,la=1,yc=2,ar=3,Mc=4,bc=5,Sc=6,wc=7,Ad=0,Am=1,Em=2,ti=0,Rm=1,Cm=2,Pm=3,Im=4,Lm=5,Dm=6,Um=7,rf="attached",Nm="detached",Ed=300,or=301,lr=302,Tc=303,Ac=304,tl=306,ni=1e3,Ln=1001,ca=1002,Ht=1003,Lh=1004;var er=1005;var $t=1006,na=1007;var fn=1008;var yi=1009,Rd=1010,Cd=1011,ha=1012,Dh=1013,Mi=1014,Sn=1015,hn=1016,Uh=1017,Nh=1018,cr=1020,Pd=35902,Id=1021,Ld=1022,Dn=1023,Dd=1024,Ud=1025,ir=1026,hr=1027,Fh=1028,zh=1029,Nd=1030,Oh=1031;var Bh=1033,So=33776,wo=33777,To=33778,Ao=33779,Ec=35840,Rc=35841,Cc=35842,Pc=35843,Ic=36196,Lc=37492,Dc=37496,Uc=37808,Nc=37809,Fc=37810,zc=37811,Oc=37812,Bc=37813,kc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,qc=37819,Xc=37820,Yc=37821,Eo=36492,jc=36494,$c=36495,Fd=36283,Zc=36284,Kc=36285,Jc=36286;var ur=2300,fr=2301,Nl=2302,af=2400,of=2401,lf=2402,Fm=2500;var zd=0,nl=1,wa=2,zm=3200,kh=3201;var Od=0,Om=1,ji="",Ft="srgb",Yt="srgb-linear",il="linear",_t="srgb";var Ns=7680;var cf=519,Bm=512,km=513,Vm=514,Bd=515,Hm=516,Gm=517,Wm=518,qm=519,Qc=35044;var hf="300 es",vi=2e3,Ro=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,ia=Math.PI/180,dr=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function Vh(i,e){return(i%e+e)%e}function Xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function jm(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(Vh(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qm(i,e){return i+Math.random()*(e-i)}function e0(i){return i*(.5-Math.random())}function t0(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(i){return i*ia}function i0(i){return i*dr}function s0(i){return(i&i-1)===0&&i!==0}function r0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function o0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kd={DEG2RAD:ia,RAD2DEG:dr,generateUUID:Xn,clamp:Xt,euclideanModulo:Vh,mapLinear:Xm,inverseLerp:Ym,lerp:sa,damp:jm,pingpong:$m,smoothstep:Zm,smootherstep:Km,randInt:Jm,randFloat:Qm,randFloatSpread:e0,seededRandom:t0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:o0,normalize:vt,denormalize:qn},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],R=s[2],w=s[5],T=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*m+o*M+l*w,r[6]=a*p+o*v+l*T,r[1]=c*x+h*y+u*R,r[4]=c*m+h*M+u*w,r[7]=c*p+h*v+u*T,r[2]=d*x+f*y+g*R,r[5]=d*m+f*M+g*w,r[8]=d*p+f*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new et;function Vd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=ua("canvas");return i.style.display="block",i}var ff={};function ea(i){i in ff||(ff[i]=!0,console.warn(i))}function c0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function h0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function u0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?il:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var df=[.64,.33,.3,.6,.15,.06],pf=[.2126,.7152,.0722],mf=[.3127,.329],gf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Yt]:{primaries:df,whitePoint:mf,transfer:il,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:pf,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:df,whitePoint:mf,transfer:_t,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:pf,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});var Fs,eh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ua("canvas")),Fs.width=e.width,Fs.height=e.height;let n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zl(s[a].image)):r.push(zl(s[a]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,Vt=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=$t,a=fn,o=Dn,l=yi,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Xn(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Ed;Vt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,R=(p+1)/2,w=(h+d)/4,T=(u+x)/4,E=(g+m)/4;return M>v&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=T/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let v=o*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new U,vf=new Ut,tn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Xa.subVectors(this.max,Gr),zs.subVectors(e.a,Gr),Os.subVectors(e.b,Gr),Bs.subVectors(e.c,Gr),Hi.subVectors(Os,zs),Gi.subVectors(Bs,Os),xs.subVectors(zs,Bs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-xs.z,xs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,xs.z,0,-xs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-xs.y,xs.x,0];return!Bl(t,zs,Os,Bs,Xa)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,zs,Os,Bs,Xa))?!1:(Ya.crossVectors(Hi,Gi),t=[Ya.x,Ya.y,Ya.z],Bl(t,zs,Os,Bs,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,qa=new tn,zs=new U,Os=new U,Bs=new U,Hi=new U,Gi=new U,xs=new U,Gr=new U,Xa=new U,Ya=new U,vs=new U;function Bl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var p0=new tn,Wr=new U,kl=new U,nn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(kl)),this.expandByPoint(Wr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new U,Vl=new U,ja=new U,Wi=new U,Hl=new U,$a=new U,Gl=new U,pr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vl.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=Wi.dot(this.direction),l=-Wi.dot(ja),c=Wi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vl).addScaledVector(ja,d),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){Hl.subVectors(t,e),$a.subVectors(n,e),Gl.crossVectors(Hl,$a);let a=this.direction.dot(Gl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let l=o*this.direction.dot($a.crossVectors(Wi,$a));if(l<0)return null;let c=o*this.direction.dot(Hl.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(Gl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),qi.crossVectors(n,Mn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),qi.crossVectors(n,Mn)),qi.normalize(),Za.crossVectors(Mn,qi),s[0]=qi.x,s[4]=Za.x,s[8]=Mn.x,s[1]=qi.y,s[5]=Za.y,s[9]=Mn.y,s[2]=qi.z,s[6]=Za.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],R=n[15],w=s[0],T=s[4],E=s[8],b=s[12],_=s[1],P=s[5],N=s[9],F=s[13],q=s[2],j=s[6],B=s[10],K=s[14],L=s[3],H=s[7],V=s[11],ne=s[15];return r[0]=a*w+o*_+l*q+c*L,r[4]=a*T+o*P+l*j+c*H,r[8]=a*E+o*N+l*B+c*V,r[12]=a*b+o*F+l*K+c*ne,r[1]=h*w+u*_+d*q+f*L,r[5]=h*T+u*P+d*j+f*H,r[9]=h*E+u*N+d*B+f*V,r[13]=h*b+u*F+d*K+f*ne,r[2]=g*w+x*_+m*q+p*L,r[6]=g*T+x*P+m*j+p*H,r[10]=g*E+x*N+m*B+p*V,r[14]=g*b+x*F+m*K+p*ne,r[3]=y*w+M*_+v*q+R*L,r[7]=y*T+M*P+v*j+R*H,r[11]=y*E+M*N+v*B+R*V,r[15]=y*b+M*F+v*K+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,w=t*y+n*M+s*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=y*T,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,e[4]=M*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*T,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*T,e[8]=v*T,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*T,e[12]=R*T,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,M=l*h,v=l*u,R=n.x,w=n.y,T=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(m-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),o=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,h=1/a,u=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===vi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ro)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h,g,x;if(o===vi)g=(a+r)*u,x=-2*u;else if(o===Ro)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new U,Gn=new Fe,m0=new U(0,0,0),g0=new U(1,1,1),qi=new U,Za=new U,Mn=new U,_f=new Fe,yf=new Ut,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Mf=new U,Vs=new Ut,fi=new Fe,Ka=new U,qr=new U,v0=new U,_0=new Ut,bf=new U(1,0,0),Sf=new U(0,1,0),wf=new U(0,0,1),Tf={type:"added"},y0={type:"removed"},Hs={type:"childadded",child:null},Wl={type:"childremoved",child:null},yt=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new pn,n=new Ut,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new et}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(wf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(qr,Ka,this.up):fi.lookAt(Ka,qr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(fi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new U,di=new U,ql=new U,pi=new U,Gs=new U,Ws=new U,Af=new U,Xl=new U,Yl=new U,jl=new U,$l=new nt,Zl=new nt,Kl=new nt,$i=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),di.subVectors(n,t),ql.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(di),l=Wn.dot(ql),c=di.dot(di),h=di.dot(ql),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $l.setScalar(0),Zl.setScalar(0),Kl.setScalar(0),$l.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),di.subVectors(e,t),Wn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Ws.subVectors(r,n),Xl.subVectors(e,n);let l=Gs.dot(Xl),c=Ws.dot(Xl);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,s);let h=Gs.dot(Yl),u=Ws.dot(Yl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);jl.subVectors(e,r);let f=Gs.dot(jl),g=Ws.dot(jl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ws,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Af.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Af,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Gs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Vh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jl(a,r,e+1/3),this.g=Jl(a,r,e),this.b=Jl(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ct.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Xt(Qt.r*255,0,255))*65536+Math.round(Xt(Qt.g*255,0,255))*256+Math.round(Xt(Qt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ft){ct.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Ja);let n=sa(Xi.h,Ja.h,t),s=sa(Xi.s,Ja.s,t),r=sa(Xi.l,Ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new _e;_e.NAMES=Hd;var M0=0,mn=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Xn(),this.name="",this.blending=nr,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new U,Qa=new me,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var Lo=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},b0=0,In=new Fe,Ql=new yt,qs=new U,bn=new tn,Xr=new tn,qt=new U,mt=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(bn.min,Xr.min),bn.expandByPoint(qt),qt.addVectors(bn.max,Xr.max),bn.expandByPoint(qt)):(bn.expandByPoint(Xr.min),bn.expandByPoint(Xr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),qt.add(qs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new U,l[E]=new U;let c=new U,h=new U,u=new U,d=new me,f=new me,g=new me,x=new U,m=new U;function p(E,b,_){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[E].add(x),o[b].add(x),o[_].add(x),l[E].add(m),l[b].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,b=y.length;E<b;++E){let _=y[E],P=_.start,N=_.count;for(let F=P,q=P+N;F<q;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new U,v=new U,R=new U,w=new U;function T(E){R.fromBufferAttribute(s,E),w.copy(R);let b=o[E];M.copy(b),M.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(w,b);let P=v.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,P)}for(let E=0,b=y.length;E<b;++E){let _=y[E],P=_.start,N=_.count;for(let F=P,q=P+N;F<q;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ef=new Fe,_s=new pr,eo=new nn,Rf=new U,to=new U,no=new U,io=new U,ec=new U,so=new U,Cf=new U,ro=new U,$e=class extends yt{constructor(e=new mt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ec.fromBufferAttribute(u,e),a?so.addScaledVector(ec,h):so.addScaledVector(ec.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(eo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(eo,Rf)===null||_s.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=M;v<R;v+=3){let w=o.getX(v),T=o.getX(v+1),E=o.getX(v+2);s=ao(this,p,e,n,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=ao(this,a,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=M;v<R;v+=3){let w=v,T=v+1,E=v+2;s=ao(this,p,e,n,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,M=m+1,v=m+2;s=ao(this,a,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function S0(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===dn,o),l===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,to),i.getVertexPosition(l,no),i.getVertexPosition(c,io);let h=S0(i,e,t,n,to,no,io,Cf);if(h){let u=new U;$i.getBarycoord(Cf,to,no,io,u),s&&(h.uv=$i.getInterpolatedAttribute(s,o,l,c,u,new me)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,l,c,u,new me)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};$i.getNormal(to,no,io,d.normal),h.face=d,h.barycoord=u}return h}var fa=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(x,m,p,y,M,v,R,w,T,E,b){let _=v/T,P=R/E,N=v/2,F=R/2,q=w/2,j=T+1,B=E+1,K=0,L=0,H=new U;for(let V=0;V<B;V++){let ne=V*P-F;for(let Me=0;Me<j;Me++){let be=Me*_-N;H[x]=be*y,H[m]=ne*M,H[p]=q,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[p]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(Me/T),u.push(1-V/E),K+=1}}for(let V=0;V<E;V++)for(let ne=0;ne<T;ne++){let Me=d+ne+j*V,be=d+ne+j*(V+1),Z=d+(ne+1)+j*(V+1),oe=d+(ne+1)+j*V;l.push(Me,be,oe),l.push(be,Z,oe),L+=6}o.addGroup(f,L,b),f+=L,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function w0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Er={clone:mr,merge:on},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Uo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new U,Pf=new me,If=new me,zt=class extends Uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,If),t.subVectors(If,Pf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,Ys=1,da=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Xs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new zt(Xs,Ys,e,t);r.layers=this.layers,this.add(r);let a=new zt(Xs,Ys,e,t);a.layers=this.layers,this.add(a);let o=new zt(Xs,Ys,e,t);o.layers=this.layers,this.add(o);let l=new zt(Xs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new zt(Xs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Vt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fa(5,5,5),r=new tt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ei});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===fn&&(t.minFilter=$t),new da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tc=new U,E0=new U,R0=new et,xi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R0.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new nn,oo=new U,As=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+h,m+g,v+y).normalize(),n[3].setComponents(l-a,d-h,m-g,v-y).normalize(),n[4].setComponents(l-o,d-u,m-x,v-M).normalize(),t===vi)n[5].setComponents(l+o,d+u,m+x,v+M).normalize();else if(t===Ro)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ln=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let M=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),w=y+1+c*p;f.push(M,v,w),f.push(v,R,w)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z1=`#define DISTANCE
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
}`,O1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:z0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:j0,color_fragment:$0,color_pars_fragment:Z0,color_pars_vertex:K0,color_vertex:J0,common:Q0,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:bg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:vg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:zg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:qg,morphtarget_vertex:Xg,normal_fragment_begin:Yg,normal_fragment_maps:jg,normal_pars_fragment:$g,normal_pars_vertex:Zg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:x1,skinnormal_vertex:v1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:A1,uv_vertex:E1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:U1,depth_vert:N1,depth_frag:F1,distanceRGBA_vert:z1,distanceRGBA_frag:O1,equirect_vert:B1,equirect_frag:k1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:q1,meshlambert_frag:X1,meshmatcap_vert:Y1,meshmatcap_frag:j1,meshnormal_vert:$1,meshnormal_frag:Z1,meshphong_vert:K1,meshphong_frag:J1,meshphysical_vert:Q1,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},Se={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Qn={basic:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:on([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:on([Se.lights,Se.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var lo={r:0,b:0,g:0},Ms=new pn,cx=new Fe;function hx(i,e,t,n,s,r,a){let o=new _e(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,v=g(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===tl)?(h===void 0&&(h=new $e(new fa(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:mr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(M.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ms)),h.material.toneMapped=ct.getTransfer(v.colorSpace)!==_t,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new $e(new ln(2,2),new tt({name:"BackgroundMaterial",uniforms:mr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(lo,Gd(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m}}function ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,P,N,F,q){let j=!1,B=u(F,N,P);r!==B&&(r=B,c(r.object)),j=f(_,F,N,q),j&&g(_,F,N,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(_,P,N,F),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,N){let F=N.wireframe===!0,q=n[_.id];q===void 0&&(q={},n[_.id]=q);let j=q[P.id];j===void 0&&(j={},q[P.id]=j);let B=j[F];return B===void 0&&(B=d(l()),j[F]=B),B}function d(_){let P=[],N=[],F=[];for(let q=0;q<t;q++)P[q]=0,N[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,P,N,F){let q=r.attributes,j=P.attributes,B=0,K=N.getAttributes();for(let L in K)if(K[L].location>=0){let V=q[L],ne=j[L];if(ne===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),V===void 0||V.attribute!==ne||ne&&V.data!==ne.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(_,P,N,F){let q={},j=P.attributes,B=0,K=N.getAttributes();for(let L in K)if(K[L].location>=0){let V=j[L];V===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let ne={};ne.attribute=V,V&&V.data&&(ne.data=V.data),q[L]=ne,B++}r.attributes=q,r.attributesNum=B,r.index=F}function x(){let _=r.newAttributes;for(let P=0,N=_.length;P<N;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let N=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;N[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),q[_]!==P&&(i.vertexAttribDivisor(_,P),q[_]=P)}function y(){let _=r.newAttributes,P=r.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==_[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(_,P,N,F,q,j,B){B===!0?i.vertexAttribIPointer(_,P,N,q,j):i.vertexAttribPointer(_,P,N,F,q,j)}function v(_,P,N,F){x();let q=F.attributes,j=N.getAttributes(),B=P.defaultAttributeValues;for(let K in j){let L=j[K];if(L.location>=0){let H=q[K];if(H===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(H=_.instanceColor)),H!==void 0){let V=H.normalized,ne=H.itemSize,Me=e.get(H);if(Me===void 0)continue;let be=Me.buffer,Z=Me.type,oe=Me.bytesPerElement,fe=Z===i.INT||Z===i.UNSIGNED_INT||H.gpuType===Dh;if(H.isInterleavedBufferAttribute){let D=H.data,ie=D.stride,he=H.offset;if(D.isInstancedInterleavedBuffer){for(let de=0;de<L.locationSize;de++)p(L.location+de,D.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let de=0;de<L.locationSize;de++)m(L.location+de);i.bindBuffer(i.ARRAY_BUFFER,be);for(let de=0;de<L.locationSize;de++)M(L.location+de,ne/L.locationSize,Z,V,ie*oe,(he+ne/L.locationSize*de)*oe,fe)}else{if(H.isInstancedBufferAttribute){for(let D=0;D<L.locationSize;D++)p(L.location+D,H.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let D=0;D<L.locationSize;D++)m(L.location+D);i.bindBuffer(i.ARRAY_BUFFER,be);for(let D=0;D<L.locationSize;D++)M(L.location+D,ne/L.locationSize,Z,V,ne*oe,ne/L.locationSize*D*oe,fe)}}else if(B!==void 0){let V=B[K];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(L.location,V);break;case 3:i.vertexAttrib3fv(L.location,V);break;case 4:i.vertexAttrib4fv(L.location,V);break;default:i.vertexAttrib1fv(L.location,V)}}}}y()}function R(){E();for(let _ in n){let P=n[_];for(let N in P){let F=P[N];for(let q in F)h(F[q].object),delete F[q];delete P[N]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let N in P){let F=P[N];for(let q in F)h(F[q].object),delete F[q];delete P[N]}delete n[_.id]}function T(_){for(let P in n){let N=n[P];if(N[_.id]===void 0)continue;let F=N[_.id];for(let q in F)h(F[q].object),delete F[q];delete N[_.id]}}function E(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function fx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Sn&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function px(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let R=0;R!==M;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function mx(i){let e=new WeakMap;function t(a,o){return o===Tc?a.mapping=or:o===Ac&&(a.mapping=lr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tc||o===Ac)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ji=class extends Uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tr=4,Lf=[.125,.215,.35,.446,.526,.582],Ts=20,nc=new Ji,Df=new _e,ic=null,sc=0,rc=0,ac=!1,Ss=(1+Math.sqrt(5))/2,js=1/Ss,Uf=[new U(-Ss,js,0),new U(Ss,js,0),new U(-js,0,Ss),new U(js,0,Ss),new U(0,Ss,-js),new U(0,Ss,js),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=ac,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:hn,format:Dn,colorSpace:Yt,depthBuffer:!1},s=Nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,s){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Df),h.toneMapping=ti,h.autoClear=!1;let f=new Pt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new $e(new fa,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Df),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;co(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===or||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Uf[(s-r-1)%Uf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ts;m>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let p=[],y=0;for(let T=0;T<Ts;++T){let E=T/x,b=Math.exp(-E*E/2);p.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[s],R=3*v*(s>M-tr?s-M+tr:0),w=4*(this._cubeSize-v);co(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(u,nc)}};function gx(i){let e=[],t=[],n=[],s=i,r=i-tr+1+Lf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-tr?l=Lf[a-i+tr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,E=w>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(b,x*g*w),M.set(d,m*g*w);let _=[w,w,w,w,w,w];v.set(_,p*g*w)}let R=new mt;R.setAttribute("position",new ht(y,x)),R.setAttribute("uv",new ht(M,m)),R.setAttribute("faceIndex",new ht(v,p)),e.push(R),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nf(i,e,t){let n=new Dt(i,e,t);return n.texture.mapping=tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){let n=new Float32Array(Ts),s=new U(0,1,0);return new tt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ff(){return new tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zf(){return new tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function vx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Tc||l===Ac,h=l===or||l===lr;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yx(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,v=y.length;M<v;M+=3){let R=y[M+0],w=y[M+1],T=y[M+2];d.push(R,w,w,T,T,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let R=M+0,w=M+1,T=M+2;d.push(R,w,w,T,T,R)}}else return;let m=new(Vd(d)?Do:Lo)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Mx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,e,t){let n=new WeakMap,s=new nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*R*4*u),T=new Po(w,v,R,u);T.type=Sn,T.needsUpdate=!0;let E=M*4;for(let _=0;_<u;_++){let P=m[_],N=p[_],F=y[_],q=v*R*4*_;for(let j=0;j<P.count;j++){let B=j*E;f===!0&&(s.fromBufferAttribute(P,j),w[q+B+0]=s.x,w[q+B+1]=s.y,w[q+B+2]=s.z,w[q+B+3]=0),g===!0&&(s.fromBufferAttribute(N,j),w[q+B+4]=s.x,w[q+B+5]=s.y,w[q+B+6]=s.z,w[q+B+7]=0),x===!0&&(s.fromBufferAttribute(F,j),w[q+B+8]=s.x,w[q+B+9]=s.y,w[q+B+10]=s.z,w[q+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new me(v,R)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xr=class extends Vt{constructor(e,t,n,s,r,a,o,l,c,h=ir){if(h!==ir&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=Mi),n===void 0&&h===hr&&(n=cr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qd=new Vt,Of=new xr(1,1),Xd=new Po,Yd=new nh,jd=new No,Bf=[],kf=[],Vf=new Float32Array(16),Hf=new Float32Array(9),Gf=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),Wt(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),Wt(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),Wt(t,n)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Of.compareFunction=Bd,r=Of):r=qd,t.setTexture2D(e||r,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yd,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jd,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xd,s)}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return zx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}function qx(i,e){i.uniform1fv(this.addr,e)}function Xx(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function $x(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function ev(i,e){i.uniform3iv(this.addr,e)}function tv(i,e){i.uniform4iv(this.addr,e)}function nv(i,e){i.uniform1uiv(this.addr,e)}function iv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qd,r[a])}function ov(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yd,r[a])}function lv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jd,r[a])}function cv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xd,r[a])}function hv(i){switch(i){case 5126:return qx;case 35664:return Xx;case 35665:return Yx;case 35666:return jx;case 35674:return $x;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wf(t,c===void 0?new ih(o,i,e):new sh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new rh(o),Wf(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);uv(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,dv=0;function pv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xf=new et;function mv(i){ct._getMatrix(Xf,ct.workingColorSpace,i);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case il:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+pv(i.getShaderSource(e),a)}else return s}function gv(i,e){let t=mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case Rm:t="Linear";break;case Cm:t="Reinhard";break;case Pm:t="Cineon";break;case Im:t="ACESFilmic";break;case Dm:t="AgX";break;case Um:t="Neutral";break;case Lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new U;function vv(){ct.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ta(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(bv,wv)}var Sv=new Map;function wv(i,e){let t=Ke[e];if(t===void 0){let n=Sv.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(Tv,Av)}function Av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ev(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Td?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===om?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function Pv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ad:e="ENVMAP_BLENDING_MULTIPLY";break;case Am:e="ENVMAP_BLENDING_MIX";break;case Em:e="ENVMAP_BLENDING_ADD";break}return e}function Iv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ev(t),c=Rv(t),h=Cv(t),u=Pv(t),d=Iv(t),f=_v(t),g=yv(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ti?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=ah(a),a=jf(a,t),a=$f(a,t),o=ah(o),o=jf(o,t),o=$f(o,t),a=Zf(a),o=Zf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+a,v=y+p+o,R=qf(s,s.VERTEX_SHADER,M),w=qf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(w).trim(),j=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,w);else{let K=Yf(s,R,"vertex"),L=Yf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+K+`
`+L)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||q==="")&&(B=!1);B&&(P.diagnostics={runnable:j,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(w),E=new rr(s,x),b=Mv(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,fv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var Dv=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Uv(i,e,t,n,s,r,a){let o=new Io,l=new oh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,P,N,F){let q=N.fog,j=F.geometry,B=b.isMeshStandardMaterial?N.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),L=K&&K.mapping===tl?K.image.height:null,H=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let V=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ne=V!==void 0?V.length:0,Me=0;j.morphAttributes.position!==void 0&&(Me=1),j.morphAttributes.normal!==void 0&&(Me=2),j.morphAttributes.color!==void 0&&(Me=3);let be,Z,oe,fe;if(H){let at=Qn[H];be=at.vertexShader,Z=at.fragmentShader}else be=b.vertexShader,Z=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),fe=l.getFragmentShaderID(b);let D=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),he=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,we=!!b.map,Ie=!!b.matcap,je=!!K,O=!!b.aoMap,st=!!b.lightMap,ke=!!b.bumpMap,Ve=!!b.normalMap,De=!!b.displacementMap,rt=!!b.emissiveMap,Ue=!!b.metalnessMap,I=!!b.roughnessMap,A=b.anisotropy>0,$=b.clearcoat>0,ae=b.dispersion>0,ce=b.iridescence>0,se=b.sheen>0,Ne=b.transmission>0,ue=A&&!!b.anisotropyMap,Ce=$&&!!b.clearcoatMap,lt=$&&!!b.clearcoatNormalMap,ge=$&&!!b.clearcoatRoughnessMap,Pe=ce&&!!b.iridescenceMap,qe=ce&&!!b.iridescenceThicknessMap,X=se&&!!b.sheenColorMap,le=se&&!!b.sheenRoughnessMap,Te=!!b.specularMap,pe=!!b.specularColorMap,Ee=!!b.specularIntensityMap,z=Ne&&!!b.transmissionMap,re=Ne&&!!b.thicknessMap,Y=!!b.gradientMap,te=!!b.alphaMap,ve=b.alphaTest>0,ye=!!b.alphaHash,Xe=!!b.extensions,ut=ti;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Bt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:be,fragmentShader:Z,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:de,batchingColor:de&&F._colorsTexture!==null,instancing:he,instancingColor:he&&F.instanceColor!==null,instancingMorph:he&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Yt,alphaToCoverage:!!b.alphaToCoverage,map:we,matcap:Ie,envMap:je,envMapMode:je&&K.mapping,envMapCubeUVHeight:L,aoMap:O,lightMap:st,bumpMap:ke,normalMap:Ve,displacementMap:d&&De,emissiveMap:rt,normalMapObjectSpace:Ve&&b.normalMapType===Om,normalMapTangentSpace:Ve&&b.normalMapType===Od,metalnessMap:Ue,roughnessMap:I,anisotropy:A,anisotropyMap:ue,clearcoat:$,clearcoatMap:Ce,clearcoatNormalMap:lt,clearcoatRoughnessMap:ge,dispersion:ae,iridescence:ce,iridescenceMap:Pe,iridescenceThicknessMap:qe,sheen:se,sheenColorMap:X,sheenRoughnessMap:le,specularMap:Te,specularColorMap:pe,specularIntensityMap:Ee,transmission:Ne,transmissionMap:z,thicknessMap:re,gradientMap:Y,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:ye,combine:b.combine,mapUv:we&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:st&&x(b.lightMap.channel),bumpMapUv:ke&&x(b.bumpMap.channel),normalMapUv:Ve&&x(b.normalMap.channel),displacementMapUv:De&&x(b.displacementMap.channel),emissiveMapUv:rt&&x(b.emissiveMap.channel),metalnessMapUv:Ue&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:ue&&x(b.anisotropyMap.channel),clearcoatMapUv:Ce&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:X&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(b.sheenRoughnessMap.channel),specularMapUv:Te&&x(b.specularMap.channel),specularColorMapUv:pe&&x(b.specularColorMap.channel),specularIntensityMapUv:Ee&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:re&&x(b.thicknessMap.channel),alphaMapUv:te&&x(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ve||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(we||te),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:we&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pt,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)_.push(P),_.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let _=g[b.type],P;if(_){let N=Qn[_];P=Er.clone(N.uniforms)}else P=b.uniforms;return P}function R(b,_){let P;for(let N=0,F=h.length;N<F;N++){let q=h[N];if(q.cacheKey===_){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Lv(i,_,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function Nv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Fv),n.length>1&&n.sort(d||Jf),s.length>1&&s.sort(d||Jf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new _e};break;case"SpotLight":t={position:new U,direction:new U,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){let e=new Ov,t=Bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,R=0,w=0,T=0;c.sort(Vv);for(let b=0,_=c.length;b<_;b++){let P=c[b],N=P.color,F=P.intensity,q=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],F);T++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,L=t.get(P);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=B,f++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(N).multiplyScalar(F),B.distance=q,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;let K=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,K.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=K.matrix,P.castShadow){let L=t.get(P);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=j,v++}x++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(N).multiplyScalar(F),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let K=P.shadow,L=t.get(P);L.shadowIntensity=K.intensity,L.shadowBias=K.bias,L.shadowNormalBias=K.normalBias,L.shadowRadius=K.radius,L.shadowMapSize=K.mapSize,L.shadowCameraNear=K.camera.near,L.shadowCameraFar=K.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(F),B.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==R||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=R,E.numLightProbes=T,n.version=kv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ed(i){let e=new Hv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ma=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Xv(i,e,t){let n=new As,s=new me,r=new me,a=new nt,o=new ma({depthPacking:kh}),l=new ch,c={},h=t.maxTextureSize,u={[dn]:en,[en]:dn,[pt]:pt},d=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Wv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Td;let p=this.type;this.render=function(w,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ei),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=p!==gi&&this.type===gi,q=p===gi&&this.type!==gi;for(let j=0,B=w.length;j<B;j++){let K=w[j],L=K.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let H=L.getFrameExtents();if(s.multiply(H),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,L.mapSize.y=r.y)),L.map===null||F===!0||q===!0){let ne=this.type!==gi?{minFilter:Ht,magFilter:Ht}:{};L.map!==null&&L.map.dispose(),L.map=new Dt(s.x,s.y,ne),L.map.texture.name=K.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let V=L.getViewportCount();for(let ne=0;ne<V;ne++){let Me=L.getViewport(ne);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),N.viewport(a),L.updateMatrices(K,ne),n=L.getFrustum(),v(T,E,L.camera,K,this.type)}L.isPointLightShadow!==!0&&this.type===gi&&y(L,E),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,P)};function y(w,T){let E=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Dt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,E,f,x,null)}function M(w,T,E,b){let _=null,P=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)_=P;else if(_=E.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=_.uuid,F=T.uuid,q=c[N];q===void 0&&(q={},c[N]=q);let j=q[F];j===void 0&&(j=_.clone(),q[F]=j,T.addEventListener("dispose",R)),_=j}if(_.visible=T.visible,_.wireframe=T.wireframe,b===gi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=E}return _}function v(w,T,E,b,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===gi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let F=e.update(w),q=w.material;if(Array.isArray(q)){let j=F.groups;for(let B=0,K=j.length;B<K;B++){let L=j[B],H=q[L.materialIndex];if(H&&H.visible){let V=M(w,H,b,_);w.onBeforeShadow(i,w,T,E,F,V,L),i.renderBufferDirect(E,null,F,V,w,L),w.onAfterShadow(i,w,T,E,F,V,L)}}}else if(q.visible){let j=M(w,q,b,_);w.onBeforeShadow(i,w,T,E,F,j,null),i.renderBufferDirect(E,null,F,j,w,null),w.onAfterShadow(i,w,T,E,F,j,null)}}let N=w.children;for(let F=0,q=N.length;F<q;F++)v(N[F],T,E,b,_)}function R(w){w.target.removeEventListener("dispose",R);for(let E in c){let b=c[E],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var Yv={[_c]:la,[yc]:Sc,[Mc]:wc,[ar]:bc,[la]:_c,[Sc]:yc,[wc]:Mc,[bc]:ar};function jv(i,e){function t(){let z=!1,re=new nt,Y=null,te=new nt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){z=ve},setClear:function(ve,ye,Xe,ut,Bt){Bt===!0&&(ve*=ut,ye*=ut,Xe*=ut),re.set(ve,ye,Xe,ut),te.equals(re)===!1&&(i.clearColor(ve,ye,Xe,ut),te.copy(re))},reset:function(){z=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let z=!1,re=!1,Y=null,te=null,ve=null;return{setReversed:function(ye){if(re!==ye){let Xe=e.get("EXT_clip_control");re?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let ut=ve;ve=null,this.setClear(ut)}re=ye},getReversed:function(){return re},setTest:function(ye){ye?D(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!z&&(i.depthMask(ye),Y=ye)},setFunc:function(ye){if(re&&(ye=Yv[ye]),te!==ye){switch(ye){case _c:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ye}},setLocked:function(ye){z=ye},setClear:function(ye){ve!==ye&&(re&&(ye=1-ye),i.clearDepth(ye),ve=ye)},reset:function(){z=!1,Y=null,te=null,ve=null,re=!1}}}function s(){let z=!1,re=null,Y=null,te=null,ve=null,ye=null,Xe=null,ut=null,Bt=null;return{setTest:function(at){z||(at?D(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(at){re!==at&&!z&&(i.stencilMask(at),re=at)},setFunc:function(at,Kt,vn){(Y!==at||te!==Kt||ve!==vn)&&(i.stencilFunc(at,Kt,vn),Y=at,te=Kt,ve=vn)},setOp:function(at,Kt,vn){(ye!==at||Xe!==Kt||ut!==vn)&&(i.stencilOp(at,Kt,vn),ye=at,Xe=Kt,ut=vn)},setLocked:function(at){z=at},setClear:function(at){Bt!==at&&(i.clearStencil(at),Bt=at)},reset:function(){z=!1,re=null,Y=null,te=null,ve=null,ye=null,Xe=null,ut=null,Bt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,R=null,w=null,T=new _e(0,0,0),E=0,b=!1,_=null,P=null,N=null,F=null,q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=K>=1):L.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=K>=2);let H=null,V={},ne=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),be=new nt().fromArray(ne),Z=new nt().fromArray(Me);function oe(z,re,Y,te){let ve=new Uint8Array(4),ye=i.createTexture();i.bindTexture(z,ye),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Y;Xe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(re+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ye}let fe={};fe[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(ar),ke(!1),Ve(tf),D(i.CULL_FACE),O(ei);function D(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ie(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function he(z,re){return u[z]!==re?(i.bindFramebuffer(z,re),u[z]=re,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function de(z,re){let Y=f,te=!1;if(z){Y=d.get(re),Y===void 0&&(Y=[],d.set(re,Y));let ve=z.textures;if(Y.length!==ve.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Xe=ve.length;ye<Xe;ye++)Y[ye]=i.COLOR_ATTACHMENT0+ye;Y.length=ve.length,te=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,te=!0);te&&i.drawBuffers(Y)}function we(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Ie={[ws]:i.FUNC_ADD,[cm]:i.FUNC_SUBTRACT,[hm]:i.FUNC_REVERSE_SUBTRACT};Ie[um]=i.MIN,Ie[fm]=i.MAX;let je={[dm]:i.ZERO,[pm]:i.ONE,[mm]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Mm]:i.SRC_ALPHA_SATURATE,[_m]:i.DST_COLOR,[xm]:i.DST_ALPHA,[gm]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[ym]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[bm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[wm]:i.CONSTANT_ALPHA,[Tm]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,re,Y,te,ve,ye,Xe,ut,Bt,at){if(z===ei){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),z!==lm){if(z!==m||at!==b){if((p!==ws||v!==ws)&&(i.blendEquation(i.FUNC_ADD),p=ws,v=ws),at)switch(z){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,R=null,w=null,T.set(0,0,0),E=0,m=z,b=at}return}ve=ve||re,ye=ye||Y,Xe=Xe||te,(re!==p||ve!==v)&&(i.blendEquationSeparate(Ie[re],Ie[ve]),p=re,v=ve),(Y!==y||te!==M||ye!==R||Xe!==w)&&(i.blendFuncSeparate(je[Y],je[te],je[ye],je[Xe]),y=Y,M=te,R=ye,w=Xe),(ut.equals(T)===!1||Bt!==E)&&(i.blendColor(ut.r,ut.g,ut.b,Bt),T.copy(ut),E=Bt),m=z,b=!1}function st(z,re){z.side===pt?ie(i.CULL_FACE):D(i.CULL_FACE);let Y=z.side===en;re&&(Y=!Y),ke(Y),z.blending===nr&&z.transparent===!1?O(ei):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let te=z.stencilWrite;o.setTest(te),te&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function Ve(z){z!==rm?(D(i.CULL_FACE),z!==P&&(z===tf?i.cullFace(i.BACK):z===am?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),P=z}function De(z){z!==N&&(B&&i.lineWidth(z),N=z)}function rt(z,re,Y){z?(D(i.POLYGON_OFFSET_FILL),(F!==re||q!==Y)&&(i.polygonOffset(re,Y),F=re,q=Y)):ie(i.POLYGON_OFFSET_FILL)}function Ue(z){z?D(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+j-1),H!==z&&(i.activeTexture(z),H=z)}function A(z,re,Y){Y===void 0&&(H===null?Y=i.TEXTURE0+j-1:Y=H);let te=V[Y];te===void 0&&(te={type:void 0,texture:void 0},V[Y]=te),(te.type!==z||te.texture!==re)&&(H!==Y&&(i.activeTexture(Y),H=Y),i.bindTexture(z,re||fe[z]),te.type=z,te.texture=re)}function $(){let z=V[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qe(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(z){be.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),be.copy(z))}function le(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Te(z,re){let Y=c.get(re);Y===void 0&&(Y=new WeakMap,c.set(re,Y));let te=Y.get(z);te===void 0&&(te=i.getUniformBlockIndex(re,z.name),Y.set(z,te))}function pe(z,re){let te=c.get(re).get(z);l.get(re)!==te&&(i.uniformBlockBinding(re,te,z.__bindingPointIndex),l.set(re,te))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,V={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,R=null,w=null,T=new _e(0,0,0),E=0,b=!1,_=null,P=null,N=null,F=null,q=null,be.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:ie,bindFramebuffer:he,drawBuffers:de,useProgram:we,setBlending:O,setMaterial:st,setFlipSided:ke,setCullFace:Ve,setLineWidth:De,setPolygonOffset:rt,setScissorTest:Ue,activeTexture:I,bindTexture:A,unbindTexture:$,compressedTexImage2D:ae,compressedTexImage3D:ce,texImage2D:Pe,texImage3D:qe,updateUBOMapping:Te,uniformBlockBinding:pe,texStorage2D:lt,texStorage3D:ge,texSubImage2D:se,texSubImage3D:Ne,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ce,scissor:X,viewport:le,reset:Ee}}function td(i,e,t,n){let s=$v(n);switch(t){case Id:return i*e;case Dd:return i*e;case Ud:return i*e*2;case Fh:return i*e/s.components*s.byteLength;case zh:return i*e/s.components*s.byteLength;case Nd:return i*e*2/s.components*s.byteLength;case Oh:return i*e*2/s.components*s.byteLength;case Ld:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Bh:return i*e*4/s.components*s.byteLength;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eo:case jc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fd:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $v(i){switch(i){case yi:case Rd:return{byteLength:1,components:1};case ha:case Cd:case hn:return{byteLength:2,components:1};case Uh:case Nh:return{byteLength:2,components:4};case Mi:case Dh:case Sn:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):ua("canvas")}function x(I,A,$){let ae=1,ce=Ue(I);if((ce.width>$||ce.height>$)&&(ae=$/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(ae*ce.width),Ne=Math.floor(ae*ce.height);u===void 0&&(u=g(se,Ne));let ue=A?g(se,Ne):u;return ue.width=se,ue.height=Ne,ue.getContext("2d").drawImage(I,0,0,se,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+se+"x"+Ne+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,$,ae,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se=A;if(A===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),A===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),A===i.RGBA){let Ne=ce?il:ct.getTransfer(ae);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=Ne===_t?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(I,A){let $;return I?A===null||A===Mi||A===cr?$=i.DEPTH24_STENCIL8:A===Sn?$=i.DEPTH32F_STENCIL8:A===ha&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===cr?$=i.DEPTH_COMPONENT24:A===Sn?$=i.DEPTH_COMPONENT32F:A===ha&&($=i.DEPTH_COMPONENT16),$}function R(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),_(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let $=I.source,ae=d.get($);if(ae){let ce=ae[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(I),Object.keys(ae).length===0&&d.delete($)}n.remove(I)}function b(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let $=I.source,ae=d.get($);delete ae[A.__cacheKey],a.memory.textures--}function _(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let ce=0;ce<A.__webglFramebuffer[ae].length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ae][ce]);else i.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)i.deleteFramebuffer(A.__webglFramebuffer[ae]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=I.textures;for(let ae=0,ce=$.length;ae<ce;ae++){let se=n.get($[ae]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove($[ae])}n.remove(I)}let P=0;function N(){P=0}function F(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function q(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function j(I,A){let $=n.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){let ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,I,A);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function B(I,A){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Z($,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function K(I,A){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Z($,I,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function L(I,A){let $=n.get(I);if(I.version>0&&$.__version!==I.version){oe($,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let H={[ni]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},V={[Ht]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},ne={[Bm]:i.NEVER,[qm]:i.ALWAYS,[km]:i.LESS,[Bd]:i.LEQUAL,[Vm]:i.EQUAL,[Wm]:i.GEQUAL,[Hm]:i.GREATER,[Gm]:i.NOTEQUAL};function Me(I,A){if(A.type===Sn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$t||A.magFilter===na||A.magFilter===er||A.magFilter===fn||A.minFilter===$t||A.minFilter===na||A.minFilter===er||A.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,H[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,H[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,H[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==er&&A.minFilter!==fn||A.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function be(I,A){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let ae=A.source,ce=d.get(ae);ce===void 0&&(ce={},d.set(ae,ce));let se=q(A);if(se!==I.__cacheKey){ce[se]===void 0&&(ce[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[se].usedTimes++;let Ne=ce[I.__cacheKey];Ne!==void 0&&(ce[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&b(A)),I.__cacheKey=se,I.__webglTexture=ce[se].texture}return $}function Z(I,A,$){let ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=be(I,A),se=A.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+$);let Ne=n.get(se);if(se.version!==Ne.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);let ue=ct.getPrimaries(ct.workingColorSpace),Ce=A.colorSpace===ji?null:ct.getPrimaries(A.colorSpace),lt=A.colorSpace===ji||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ge=x(A.image,!1,s.maxTextureSize);ge=rt(A,ge);let Pe=r.convert(A.format,A.colorSpace),qe=r.convert(A.type),X=M(A.internalFormat,Pe,qe,A.colorSpace,A.isVideoTexture);Me(ae,A);let le,Te=A.mipmaps,pe=A.isVideoTexture!==!0,Ee=Ne.__version===void 0||ce===!0,z=se.dataReady,re=R(A,ge);if(A.isDepthTexture)X=v(A.format===hr,A.type),Ee&&(pe?t.texStorage2D(i.TEXTURE_2D,1,X,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,X,ge.width,ge.height,0,Pe,qe,null));else if(A.isDataTexture)if(Te.length>0){pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,re,X,Te[0].width,Te[0].height);for(let Y=0,te=Te.length;Y<te;Y++)le=Te[Y],pe?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,le.width,le.height,Pe,qe,le.data):t.texImage2D(i.TEXTURE_2D,Y,X,le.width,le.height,0,Pe,qe,le.data);A.generateMipmaps=!1}else pe?(Ee&&t.texStorage2D(i.TEXTURE_2D,re,X,ge.width,ge.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,Pe,qe,ge.data)):t.texImage2D(i.TEXTURE_2D,0,X,ge.width,ge.height,0,Pe,qe,ge.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,X,Te[0].width,Te[0].height,ge.depth);for(let Y=0,te=Te.length;Y<te;Y++)if(le=Te[Y],A.format!==Dn)if(Pe!==null)if(pe){if(z)if(A.layerUpdates.size>0){let ve=td(le.width,le.height,A.format,A.type);for(let ye of A.layerUpdates){let Xe=le.data.subarray(ye*ve/le.data.BYTES_PER_ELEMENT,(ye+1)*ve/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ye,le.width,le.height,1,Pe,Xe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,le.width,le.height,ge.depth,Pe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,X,le.width,le.height,ge.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,le.width,le.height,ge.depth,Pe,qe,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,X,le.width,le.height,ge.depth,0,Pe,qe,le.data)}else{pe&&Ee&&t.texStorage2D(i.TEXTURE_2D,re,X,Te[0].width,Te[0].height);for(let Y=0,te=Te.length;Y<te;Y++)le=Te[Y],A.format!==Dn?Pe!==null?pe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,le.width,le.height,Pe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,X,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,le.width,le.height,Pe,qe,le.data):t.texImage2D(i.TEXTURE_2D,Y,X,le.width,le.height,0,Pe,qe,le.data)}else if(A.isDataArrayTexture)if(pe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,X,ge.width,ge.height,ge.depth),z)if(A.layerUpdates.size>0){let Y=td(ge.width,ge.height,A.format,A.type);for(let te of A.layerUpdates){let ve=ge.data.subarray(te*Y/ge.data.BYTES_PER_ELEMENT,(te+1)*Y/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ge.width,ge.height,1,Pe,qe,ve)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,ge.width,ge.height,ge.depth,0,Pe,qe,ge.data);else if(A.isData3DTexture)pe?(Ee&&t.texStorage3D(i.TEXTURE_3D,re,X,ge.width,ge.height,ge.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,X,ge.width,ge.height,ge.depth,0,Pe,qe,ge.data);else if(A.isFramebufferTexture){if(Ee)if(pe)t.texStorage2D(i.TEXTURE_2D,re,X,ge.width,ge.height);else{let Y=ge.width,te=ge.height;for(let ve=0;ve<re;ve++)t.texImage2D(i.TEXTURE_2D,ve,X,Y,te,0,Pe,qe,null),Y>>=1,te>>=1}}else if(Te.length>0){if(pe&&Ee){let Y=Ue(Te[0]);t.texStorage2D(i.TEXTURE_2D,re,X,Y.width,Y.height)}for(let Y=0,te=Te.length;Y<te;Y++)le=Te[Y],pe?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pe,qe,le):t.texImage2D(i.TEXTURE_2D,Y,X,Pe,qe,le);A.generateMipmaps=!1}else if(pe){if(Ee){let Y=Ue(ge);t.texStorage2D(i.TEXTURE_2D,re,X,Y.width,Y.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,X,Pe,qe,ge);m(A)&&p(ae),Ne.__version=se.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function oe(I,A,$){if(A.image.length!==6)return;let ae=be(I,A),ce=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let se=n.get(ce);if(ce.version!==se.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);let Ne=ct.getPrimaries(ct.workingColorSpace),ue=A.colorSpace===ji?null:ct.getPrimaries(A.colorSpace),Ce=A.colorSpace===ji||Ne===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let lt=A.isCompressedTexture||A.image[0].isCompressedTexture,ge=A.image[0]&&A.image[0].isDataTexture,Pe=[];for(let te=0;te<6;te++)!lt&&!ge?Pe[te]=x(A.image[te],!0,s.maxCubemapSize):Pe[te]=ge?A.image[te].image:A.image[te],Pe[te]=rt(A,Pe[te]);let qe=Pe[0],X=r.convert(A.format,A.colorSpace),le=r.convert(A.type),Te=M(A.internalFormat,X,le,A.colorSpace),pe=A.isVideoTexture!==!0,Ee=se.__version===void 0||ae===!0,z=ce.dataReady,re=R(A,qe);Me(i.TEXTURE_CUBE_MAP,A);let Y;if(lt){pe&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Te,qe.width,qe.height);for(let te=0;te<6;te++){Y=Pe[te].mipmaps;for(let ve=0;ve<Y.length;ve++){let ye=Y[ve];A.format!==Dn?X!==null?pe?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ye.width,ye.height,X,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,Te,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ye.width,ye.height,X,le,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,Te,ye.width,ye.height,0,X,le,ye.data)}}}else{if(Y=A.mipmaps,pe&&Ee){Y.length>0&&re++;let te=Ue(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Te,te.width,te.height)}for(let te=0;te<6;te++)if(ge){pe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Pe[te].width,Pe[te].height,X,le,Pe[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,Pe[te].width,Pe[te].height,0,X,le,Pe[te].data);for(let ve=0;ve<Y.length;ve++){let Xe=Y[ve].image[te].image;pe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,Xe.width,Xe.height,X,le,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,Te,Xe.width,Xe.height,0,X,le,Xe.data)}}else{pe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,X,le,Pe[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,X,le,Pe[te]);for(let ve=0;ve<Y.length;ve++){let ye=Y[ve];pe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,X,le,ye.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,Te,X,le,ye.image[te])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),se.__version=ce.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function fe(I,A,$,ae,ce,se){let Ne=r.convert($.format,$.colorSpace),ue=r.convert($.type),Ce=M($.internalFormat,Ne,ue,$.colorSpace),lt=n.get(A),ge=n.get($);if(ge.__renderTarget=A,!lt.__hasExternalTextures){let Pe=Math.max(1,A.width>>se),qe=Math.max(1,A.height>>se);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,se,Ce,Pe,qe,A.depth,0,Ne,ue,null):t.texImage2D(ce,se,Ce,Pe,qe,0,Ne,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,ge.__webglTexture,0,ke(A)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,ge.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(I,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let ae=A.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,se=v(A.stencilBuffer,ce),Ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=ke(A);Ve(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,se,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,I)}else{let ae=A.textures;for(let ce=0;ce<ae.length;ce++){let se=ae[ce],Ne=r.convert(se.format,se.colorSpace),ue=r.convert(se.type),Ce=M(se.internalFormat,Ne,ue,se.colorSpace),lt=ke(A);$&&Ve(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Ce,A.width,A.height):Ve(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(A.depthTexture);ae.__renderTarget=A,(!ae.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),j(A.depthTexture,0);let ce=ae.__webglTexture,se=ke(A);if(A.depthTexture.format===ir)Ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(A.depthTexture.format===hr)Ve(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function he(I){let A=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=ae}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ie(A.__webglFramebuffer,I)}else if($){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=i.createRenderbuffer(),D(A.__webglDepthbuffer[ae],I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),D(A.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,A,$){let ae=n.get(I);A!==void 0&&fe(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&he(I)}function we(I){let A=I.texture,$=n.get(I),ae=n.get(A);I.addEventListener("dispose",T);let ce=I.textures,se=I.isWebGLCubeRenderTarget===!0,Ne=ce.length>1;if(Ne||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=A.version,a.memory.textures++),se){$.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)$.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else $.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)$.__webglFramebuffer[ue]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ue=0,Ce=ce.length;ue<Ce;ue++){let lt=n.get(ce[ue]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ve(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ue=0;ue<ce.length;ue++){let Ce=ce[ue];$.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ue]);let lt=r.convert(Ce.format,Ce.colorSpace),ge=r.convert(Ce.type),Pe=M(Ce.internalFormat,lt,ge,Ce.colorSpace,I.isXRRenderTarget===!0),qe=ke(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Pe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,$.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),D($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Me(i.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)fe($.__webglFramebuffer[ue][Ce],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else fe($.__webglFramebuffer[ue],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ue=0,Ce=ce.length;ue<Ce;ue++){let lt=ce[ue],ge=n.get(lt);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),Me(i.TEXTURE_2D,lt),fe($.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(lt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ae.__webglTexture),Me(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)fe($.__webglFramebuffer[Ce],I,A,i.COLOR_ATTACHMENT0,ue,Ce);else fe($.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}I.depthBuffer&&he(I)}function Ie(I){let A=I.textures;for(let $=0,ae=A.length;$<ae;$++){let ce=A[$];if(m(ce)){let se=y(I),Ne=n.get(ce).__webglTexture;t.bindTexture(se,Ne),p(se),t.unbindTexture()}}}let je=[],O=[];function st(I){if(I.samples>0){if(Ve(I)===!1){let A=I.textures,$=I.width,ae=I.height,ce=i.COLOR_BUFFER_BIT,se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(I),ue=A.length>1;if(ue)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);let lt=n.get(A[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,$,ae,0,0,$,ae,ce,i.NEAREST),l===!0&&(je.length=0,O.length=0,je.push(i.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(je.push(se),O.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);let lt=n.get(A[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ke(I){return Math.min(s.maxSamples,I.samples)}function Ve(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function rt(I,A){let $=I.colorSpace,ae=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Yt&&$!==ji&&(ct.getTransfer($)===_t?(ae!==Dn||ce!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=L,this.rebindTextures=de,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ve}function Kv(i,e){function t(n,s=ji){let r,a=ct.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return i.BYTE;if(n===Cd)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===Dh)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Ld)return i.RGB;if(n===Dn)return i.RGBA;if(n===Dd)return i.LUMINANCE;if(n===Ud)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===zh)return i.RED_INTEGER;if(n===Nd)return i.RG;if(n===Oh)return i.RG_INTEGER;if(n===Bh)return i.RGBA_INTEGER;if(n===So||n===wo||n===To||n===Ao)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Lc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Nc||n===Fc||n===zc||n===Oc||n===Bc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===jc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fd||n===Zc||n===Kc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hh=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ct=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jv={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tt({vertexShader:Qv,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new uh,m=t.getContextAttributes(),p=null,y=null,M=[],v=[],R=new me,w=null,T=new zt;T.viewport=new nt;let E=new zt;E.viewport=new nt;let b=[T,E],_=new hh,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ra,M[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ra,M[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ra,M[Z]=oe),oe.getHandSpace()};function F(Z){let oe=v.indexOf(Z.inputSource);if(oe===-1)return;let fe=M[oe];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,c||a),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<M.length;Z++){let oe=v[Z];oe!==null&&(v[Z]=null,M[Z].disconnect(oe))}P=null,N=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Dt(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,fe=null,D=null;m.depth&&(D=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?hr:ir,fe=m.stencil?cr:Mi);let ie={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Dt(d.textureWidth,d.textureHeight,{format:Dn,type:yi,depthTexture:new xr(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(Z){for(let oe=0;oe<Z.removed.length;oe++){let fe=Z.removed[oe],D=v.indexOf(fe);D>=0&&(v[D]=null,M[D].disconnect(fe))}for(let oe=0;oe<Z.added.length;oe++){let fe=Z.added[oe],D=v.indexOf(fe);if(D===-1){for(let he=0;he<M.length;he++)if(he>=v.length){v.push(fe),D=he;break}else if(v[he]===null){v[he]=fe,D=he;break}if(D===-1)break}let ie=M[D];ie&&ie.connect(fe)}}let B=new U,K=new U;function L(Z,oe,fe){B.setFromMatrixPosition(oe.matrixWorld),K.setFromMatrixPosition(fe.matrixWorld);let D=B.distanceTo(K),ie=oe.projectionMatrix.elements,he=fe.projectionMatrix.elements,de=ie[14]/(ie[10]-1),we=ie[14]/(ie[10]+1),Ie=(ie[9]+1)/ie[5],je=(ie[9]-1)/ie[5],O=(ie[8]-1)/ie[0],st=(he[8]+1)/he[0],ke=de*O,Ve=de*st,De=D/(-O+st),rt=De*-O;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(rt),Z.translateZ(De),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ie[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ue=de+De,I=we+De,A=ke-rt,$=Ve+(D-rt),ae=Ie*we/I*Ue,ce=je*we/I*Ue;Z.projectionMatrix.makePerspective(A,$,ae,ce,Ue,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function H(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,fe=Z.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),_.near=E.near=T.near=oe,_.far=E.far=T.far=fe,(P!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,N=_.far),T.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,_.layers.mask=T.layers.mask|E.layers.mask;let D=Z.parent,ie=_.cameras;H(_,D);for(let he=0;he<ie.length;he++)H(ie[he],D);ie.length===2?L(_,T,E):_.projectionMatrix.copy(T.projectionMatrix),V(Z,_,D)};function V(Z,oe,fe){fe===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=dr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ne=null;function Me(Z,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let D=!1;fe.length!==_.cameras.length&&(_.cameras.length=0,D=!0);for(let he=0;he<fe.length;he++){let de=fe[he],we=null;if(f!==null)we=f.getViewport(de);else{let je=u.getViewSubImage(d,de);we=je.viewport,he===0&&(e.setRenderTargetTextures(y,je.colorTexture,d.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(y))}let Ie=b[he];Ie===void 0&&(Ie=new zt,Ie.layers.enable(he),Ie.viewport=new nt,b[he]=Ie),Ie.matrix.fromArray(de.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(de.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(we.x,we.y,we.width,we.height),he===0&&(_.matrix.copy(Ie.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),D===!0&&_.cameras.push(Ie)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){let he=u.getDepthInformation(fe[0]);he&&he.isValid&&he.texture&&x.init(e,he,s.renderState)}}for(let fe=0;fe<M.length;fe++){let D=v[fe],ie=M[fe];D!==null&&ie!==void 0&&ie.update(D,oe,c||a)}ne&&ne(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let be=new Wd;be.setAnimationLoop(Me),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},bs=new pn,t_=new Fe;function n_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(bs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let M=u();y.__bindingPointIndex=M;let v=i.createBuffer(),R=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=v.length;w<T;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,_=E.length;b<_;b++){let P=E[b];if(f(P,w,b,R)===!0){let N=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],q=0;for(let j=0;j<F.length;j++){let B=F[j],K=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+q,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,v,R){let w=y.value,T=M+"_"+v;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{let E=R[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return R[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(y){let M=y.uniforms,v=0,R=16;for(let T=0,E=M.length;T<E;T++){let b=Array.isArray(M[T])?M[T]:[M[T]];for(let _=0,P=b.length;_<P;_++){let N=b[_],F=Array.isArray(N.value)?N.value:[N.value];for(let q=0,j=F.length;q<j;q++){let B=F[q],K=x(B),L=v%R,H=L%K.boundary,V=L+H;v+=H,V!==0&&R-V<K.storage&&(v+=R-V),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=K.storage}}}let w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Fo=class{constructor(e={}){let{canvas:t=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=ti,this.toneMappingExposure=1;let v=this,R=!1,w=0,T=0,E=null,b=-1,_=null,P=new nt,N=new nt,F=null,q=new _e(0),j=0,B=t.width,K=t.height,L=1,H=null,V=null,ne=new nt(0,0,B,K),Me=new nt(0,0,B,K),be=!1,Z=new As,oe=!1,fe=!1,D=new Fe,ie=new Fe,he=new U,de=new nt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function je(){return E===null?L:1}let O=n;function st(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let G="webgl2";if(O=st(G,C),O===null)throw st(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ke,Ve,De,rt,Ue,I,A,$,ae,ce,se,Ne,ue,Ce,lt,ge,Pe,qe,X,le,Te,pe,Ee,z;function re(){ke=new _x(O),ke.init(),pe=new Kv(O,ke),Ve=new dx(O,ke,e,pe),De=new jv(O,ke),Ve.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),rt=new bx(O),Ue=new Nv,I=new Zv(O,ke,De,Ue,Ve,pe,rt),A=new mx(v),$=new vx(v),ae=new C0(O),Ee=new ux(O,ae),ce=new yx(O,ae,rt,Ee),se=new wx(O,ce,ae,rt),X=new Sx(O,Ve,I),ge=new px(Ue),Ne=new Uv(v,A,$,ke,Ve,Ee,ge),ue=new n_(v,Ue),Ce=new zv,lt=new Gv(ke),qe=new hx(v,A,$,De,se,f,l),Pe=new Xv(v,se,Ve),z=new i_(O,rt,Ve,De),le=new fx(O,ke,rt),Te=new Mx(O,ke,rt),rt.programs=Ne.programs,v.capabilities=Ve,v.extensions=ke,v.properties=Ue,v.renderLists=Ce,v.shadowMap=Pe,v.state=De,v.info=rt}re();let Y=new fh(v,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ke.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ke.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(B,K,!1))},this.getSize=function(C){return C.set(B,K)},this.setSize=function(C,G,J=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,K=G,t.width=Math.floor(C*L),t.height=Math.floor(G*L),J===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(B*L,K*L).floor()},this.setDrawingBufferSize=function(C,G,J){B=C,K=G,L=J,t.width=Math.floor(C*J),t.height=Math.floor(G*J),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,G,J,Q){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,G,J,Q),De.viewport(P.copy(ne).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,G,J,Q){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,G,J,Q),De.scissor(N.copy(Me).multiplyScalar(L).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(C){De.setScissorTest(be=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(C=!0,G=!0,J=!0){let Q=0;if(C){let W=!1;if(E!==null){let xe=E.texture.format;W=xe===Bh||xe===Oh||xe===zh}if(W){let xe=E.texture.type,Re=xe===yi||xe===Mi||xe===ha||xe===cr||xe===Uh||xe===Nh,ze=qe.getClearColor(),Oe=qe.getClearAlpha(),Ze=ze.r,Qe=ze.g,Be=ze.b;Re?(g[0]=Ze,g[1]=Qe,g[2]=Be,g[3]=Oe,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Ze,x[1]=Qe,x[2]=Be,x[3]=Oe,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}G&&(Q|=O.DEPTH_BUFFER_BIT),J&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ce.dispose(),lt.dispose(),Ue.dispose(),A.dispose(),$.dispose(),se.dispose(),Ee.dispose(),z.dispose(),Ne.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Va),Y.removeEventListener("sessionend",kr),_n.stop()};function te(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let C=rt.autoReset,G=Pe.enabled,J=Pe.autoUpdate,Q=Pe.needsUpdate,W=Pe.type;re(),rt.autoReset=C,Pe.enabled=G,Pe.autoUpdate=J,Pe.needsUpdate=Q,Pe.type=W}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xe(C){let G=C.target;G.removeEventListener("dispose",Xe),ut(G)}function ut(C){Bt(C),Ue.remove(C)}function Bt(C){let G=Ue.get(C).programs;G!==void 0&&(G.forEach(function(J){Ne.releaseProgram(J)}),C.isShaderMaterial&&Ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,J,Q,W,xe){G===null&&(G=we);let Re=W.isMesh&&W.matrixWorld.determinant()<0,ze=Ul(C,G,J,Q,W);De.setMaterial(Q,Re);let Oe=J.index,Ze=1;if(Q.wireframe===!0){if(Oe=ce.getWireframeAttribute(J),Oe===void 0)return;Ze=2}let Qe=J.drawRange,Be=J.attributes.position,ft=Qe.start*Ze,bt=(Qe.start+Qe.count)*Ze;xe!==null&&(ft=Math.max(ft,xe.start*Ze),bt=Math.min(bt,(xe.start+xe.count)*Ze)),Oe!==null?(ft=Math.max(ft,0),bt=Math.min(bt,Oe.count)):Be!=null&&(ft=Math.max(ft,0),bt=Math.min(bt,Be.count));let Tt=bt-ft;if(Tt<0||Tt===1/0)return;Ee.setup(W,Q,ze,J,Oe);let un,gt=le;if(Oe!==null&&(un=ae.get(Oe),gt=Te,gt.setIndex(un)),W.isMesh)Q.wireframe===!0?(De.setLineWidth(Q.wireframeLinewidth*je()),gt.setMode(O.LINES)):gt.setMode(O.TRIANGLES);else if(W.isLine){let He=Q.linewidth;He===void 0&&(He=1),De.setLineWidth(He*je()),W.isLineSegments?gt.setMode(O.LINES):W.isLineLoop?gt.setMode(O.LINE_LOOP):gt.setMode(O.LINE_STRIP)}else W.isPoints?gt.setMode(O.POINTS):W.isSprite&&gt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)gt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let He=W._multiDrawStarts,ci=W._multiDrawCounts,xt=W._multiDrawCount,Vn=Oe?ae.get(Oe).bytesPerElement:1,Us=Ue.get(Q).currentProgram.getUniforms();for(let yn=0;yn<xt;yn++)Us.setValue(O,"_gl_DrawID",yn),gt.render(He[yn]/Vn,ci[yn])}else if(W.isInstancedMesh)gt.renderInstances(ft,Tt,W.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ci=Math.min(J.instanceCount,He);gt.renderInstances(ft,Tt,ci)}else gt.render(ft,Tt)};function at(C,G,J){C.transparent===!0&&C.side===pt&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,gs(C,G,J),C.side=dn,C.needsUpdate=!0,gs(C,G,J),C.side=pt):gs(C,G,J)}this.compile=function(C,G,J=null){J===null&&(J=C),p=lt.get(J),p.init(G),M.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==J&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ze=xe[Re];at(ze,J,W),Q.add(ze)}else at(xe,J,W),Q.add(xe)}),M.pop(),p=null,Q},this.compileAsync=function(C,G,J=null){let Q=this.compile(C,G,J);return new Promise(W=>{function xe(){if(Q.forEach(function(Re){Ue.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){W(C);return}setTimeout(xe,10)}ke.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Kt=null;function vn(C){Kt&&Kt(C)}function Va(){_n.stop()}function kr(){_n.start()}let _n=new Wd;_n.setAnimationLoop(vn),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(C){Kt=C,Y.setAnimationLoop(C),C===null?_n.stop():_n.start()},Y.addEventListener("sessionstart",Va),Y.addEventListener("sessionend",kr),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,G,E),p=lt.get(C,M.length),p.init(G),M.push(p),ie.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(ie),fe=this.localClippingEnabled,oe=ge.init(this.clippingPlanes,fe),m=Ce.get(C,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let xe=v.xr.getDepthSensingMesh();xe!==null&&li(xe,G,-1/0,v.sortObjects)}li(C,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(H,V),Ie=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ie&&qe.addToRenderList(m,C),this.info.render.frame++,oe===!0&&ge.beginShadows();let J=p.state.shadowsArray;Pe.render(J,C,G),oe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let xe=G.cameras;if(W.length>0)for(let Re=0,ze=xe.length;Re<ze;Re++){let Oe=xe[Re];Oi(Q,W,C,Oe)}Ie&&qe.render(C);for(let Re=0,ze=xe.length;Re<ze;Re++){let Oe=xe[Re];ms(m,C,Oe,Oe.viewport)}}else W.length>0&&Oi(Q,W,C,G),Ie&&qe.render(C),ms(m,C,G);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,G),Ee.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],oe===!0&&ge.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function li(C,G,J,Q){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){Q&&de.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);let Re=se.update(C),ze=C.material;ze.visible&&m.push(C,Re,ze,J,de.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let Re=se.update(C),ze=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),de.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),de.copy(Re.boundingSphere.center)),de.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(ze)){let Oe=Re.groups;for(let Ze=0,Qe=Oe.length;Ze<Qe;Ze++){let Be=Oe[Ze],ft=ze[Be.materialIndex];ft&&ft.visible&&m.push(C,Re,ft,J,de.z,Be)}}else ze.visible&&m.push(C,Re,ze,J,de.z,null)}}let xe=C.children;for(let Re=0,ze=xe.length;Re<ze;Re++)li(xe[Re],G,J,Q)}function ms(C,G,J,Q){let W=C.opaque,xe=C.transmissive,Re=C.transparent;p.setupLightsView(J),oe===!0&&ge.setGlobalState(v.clippingPlanes,J),Q&&De.viewport(P.copy(Q)),W.length>0&&kn(W,G,J),xe.length>0&&kn(xe,G,J),Re.length>0&&kn(Re,G,J),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Oi(C,G,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Dt(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?hn:yi,minFilter:fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let xe=p.state.transmissionRenderTarget[Q.id],Re=Q.viewport||P;xe.setSize(Re.z,Re.w);let ze=v.getRenderTarget();v.setRenderTarget(xe),v.getClearColor(q),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&qe.render(J);let Oe=v.toneMapping;v.toneMapping=ti;let Ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),oe===!0&&ge.setGlobalState(v.clippingPlanes,Q),kn(C,J,Q),I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Be=0,ft=G.length;Be<ft;Be++){let bt=G[Be],Tt=bt.object,un=bt.geometry,gt=bt.material,He=bt.group;if(gt.side===pt&&Tt.layers.test(Q.layers)){let ci=gt.side;gt.side=en,gt.needsUpdate=!0,Ha(Tt,J,Q,un,gt,He),gt.side=ci,gt.needsUpdate=!0,Qe=!0}}Qe===!0&&(I.updateMultisampleRenderTarget(xe),I.updateRenderTargetMipmap(xe))}v.setRenderTarget(ze),v.setClearColor(q,j),Ze!==void 0&&(Q.viewport=Ze),v.toneMapping=Oe}function kn(C,G,J){let Q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,xe=C.length;W<xe;W++){let Re=C[W],ze=Re.object,Oe=Re.geometry,Ze=Q===null?Re.material:Q,Qe=Re.group;ze.layers.test(J.layers)&&Ha(ze,G,J,Oe,Ze,Qe)}}function Ha(C,G,J,Q,W,xe){C.onBeforeRender(v,G,J,Q,W,xe),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(v,G,J,Q,C,xe),W.transparent===!0&&W.side===pt&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,v.renderBufferDirect(J,G,Q,W,C,xe),W.side=dn,W.needsUpdate=!0,v.renderBufferDirect(J,G,Q,W,C,xe),W.side=pt):v.renderBufferDirect(J,G,Q,W,C,xe),C.onAfterRender(v,G,J,Q,W,xe)}function gs(C,G,J){G.isScene!==!0&&(G=we);let Q=Ue.get(C),W=p.state.lights,xe=p.state.shadowsArray,Re=W.state.version,ze=Ne.getParameters(C,W.state,xe,G,J),Oe=Ne.getProgramCacheKey(ze),Ze=Q.programs;Q.environment=C.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(C.isMeshStandardMaterial?$:A).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",Xe),Ze=new Map,Q.programs=Ze);let Qe=Ze.get(Oe);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===Re)return Bi(C,ze),Qe}else ze.uniforms=Ne.getUniforms(C),C.onBeforeCompile(ze,v),Qe=Ne.acquireProgram(ze,Oe),Ze.set(Oe,Qe),Q.uniforms=ze.uniforms;let Be=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=ge.uniform),Bi(C,ze),Q.needsLights=sm(C),Q.lightsStateVersion=Re,Q.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function Ga(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=rr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Bi(C,G){let J=Ue.get(C);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Ul(C,G,J,Q,W){G.isScene!==!0&&(G=we),I.resetTextureUnits();let xe=G.fog,Re=Q.isMeshStandardMaterial?G.environment:null,ze=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Yt,Oe=(Q.isMeshStandardMaterial?$:A).get(Q.envMap||Re),Ze=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,bt=!!J.morphAttributes.color,Tt=ti;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let un=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,gt=un!==void 0?un.length:0,He=Ue.get(Q),ci=p.state.lights;if(oe===!0&&(fe===!0||C!==_)){let Pn=C===_&&Q.id===b;ge.setState(Q,C,Pn)}let xt=!1;Q.version===He.__version?(He.needsLights&&He.lightsStateVersion!==ci.state.version||He.outputColorSpace!==ze||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==Oe||Q.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==Qe||He.morphTargets!==Be||He.morphNormals!==ft||He.morphColors!==bt||He.toneMapping!==Tt||He.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,He.__version=Q.version);let Vn=He.currentProgram;xt===!0&&(Vn=gs(Q,G,W));let Us=!1,yn=!1,Vr=!1,At=Vn.getUniforms(),Jn=He.uniforms;if(De.useProgram(Vn.program)&&(Us=!0,yn=!0,Vr=!0),Q.id!==b&&(b=Q.id,yn=!0),Us||_!==C){De.buffers.depth.getReversed()?(D.copy(C.projectionMatrix),h0(D),u0(D),At.setValue(O,"projectionMatrix",D)):At.setValue(O,"projectionMatrix",C.projectionMatrix),At.setValue(O,"viewMatrix",C.matrixWorldInverse);let ki=At.map.cameraPosition;ki!==void 0&&ki.setValue(O,he.setFromMatrixPosition(C.matrixWorld)),Ve.logarithmicDepthBuffer&&At.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,yn=!0,Vr=!0)}if(W.isSkinnedMesh){At.setOptional(O,W,"bindMatrix"),At.setOptional(O,W,"bindMatrixInverse");let Pn=W.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),At.setValue(O,"boneTexture",Pn.boneTexture,I))}W.isBatchedMesh&&(At.setOptional(O,W,"batchingTexture"),At.setValue(O,"batchingTexture",W._matricesTexture,I),At.setOptional(O,W,"batchingIdTexture"),At.setValue(O,"batchingIdTexture",W._indirectTexture,I),At.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&At.setValue(O,"batchingColorTexture",W._colorsTexture,I));let Hr=J.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&X.update(W,J,Vn),(yn||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,At.setValue(O,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Jn.envMap.value=Oe,Jn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(Jn.envMapIntensity.value=G.environmentIntensity),yn&&(At.setValue(O,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Wa(Jn,Vr),xe&&Q.fog===!0&&ue.refreshFogUniforms(Jn,xe),ue.refreshMaterialUniforms(Jn,Q,L,K,p.state.transmissionRenderTarget[C.id]),rr.upload(O,Ga(He),Jn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(rr.upload(O,Ga(He),Jn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(O,"center",W.center),At.setValue(O,"modelViewMatrix",W.modelViewMatrix),At.setValue(O,"normalMatrix",W.normalMatrix),At.setValue(O,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Pn=Q.uniformsGroups;for(let ki=0,Vi=Pn.length;ki<Vi;ki++){let ef=Pn[ki];z.update(ef,Vn),z.bind(ef,Vn)}}return Vn}function Wa(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function sm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,G,J){Ue.get(C.texture).__webglTexture=G,Ue.get(C.depthTexture).__webglTexture=J;let Q=Ue.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let J=Ue.get(C);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,J=0){E=C,w=G,T=J;let Q=!0,W=null,xe=!1,Re=!1;if(C){let Oe=Ue.get(C);if(Oe.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Oe.__hasExternalTextures)I.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Oe.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);let Qe=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?W=Qe[G][J]:W=Qe[G],xe=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?W=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[J]:W=Qe,P.copy(C.viewport),N.copy(C.scissor),F=C.scissorTest}else P.copy(ne).multiplyScalar(L).floor(),N.copy(Me).multiplyScalar(L).floor(),F=be;if(De.bindFramebuffer(O.FRAMEBUFFER,W)&&Q&&De.drawBuffers(C,W),De.viewport(P),De.scissor(N),De.setScissorTest(F),xe){let Oe=Ue.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,J)}else if(Re){let Oe=Ue.get(C.texture),Ze=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.__webglTexture,J||0,Ze)}b=-1},this.readRenderTargetPixels=function(C,G,J,Q,W,xe,Re){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(ze=ze[Re]),ze){De.bindFramebuffer(O.FRAMEBUFFER,ze);try{let Oe=C.texture,Ze=Oe.format,Qe=Oe.type;if(!Ve.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Q&&J>=0&&J<=C.height-W&&O.readPixels(G,J,Q,W,pe.convert(Ze),pe.convert(Qe),xe)}finally{let Oe=E!==null?Ue.get(E).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,G,J,Q,W,xe,Re){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(ze=ze[Re]),ze){let Oe=C.texture,Ze=Oe.format,Qe=Oe.type;if(!Ve.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-Q&&J>=0&&J<=C.height-W){De.bindFramebuffer(O.FRAMEBUFFER,ze);let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(G,J,Q,W,pe.convert(Ze),pe.convert(Qe),0);let ft=E!==null?Ue.get(E).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,ft);let bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await c0(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.deleteBuffer(Be),O.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,J=0){C.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let Q=Math.pow(2,-J),W=Math.floor(C.image.width*Q),xe=Math.floor(C.image.height*Q),Re=G!==null?G.x:0,ze=G!==null?G.y:0;I.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Re,ze,W,xe),De.unbindTexture()},this.copyTextureToTexture=function(C,G,J=null,Q=null,W=0){C.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,J=null);let xe,Re,ze,Oe,Ze,Qe,Be,ft,bt,Tt=C.isCompressedTexture?C.mipmaps[W]:C.image;J!==null?(xe=J.max.x-J.min.x,Re=J.max.y-J.min.y,ze=J.isBox3?J.max.z-J.min.z:1,Oe=J.min.x,Ze=J.min.y,Qe=J.isBox3?J.min.z:0):(xe=Tt.width,Re=Tt.height,ze=Tt.depth||1,Oe=0,Ze=0,Qe=0),Q!==null?(Be=Q.x,ft=Q.y,bt=Q.z):(Be=0,ft=0,bt=0);let un=pe.convert(G.format),gt=pe.convert(G.type),He;G.isData3DTexture?(I.setTexture3D(G,0),He=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),He=O.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),He=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let ci=O.getParameter(O.UNPACK_ROW_LENGTH),xt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Vn=O.getParameter(O.UNPACK_SKIP_PIXELS),Us=O.getParameter(O.UNPACK_SKIP_ROWS),yn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);let Vr=C.isDataArrayTexture||C.isData3DTexture,At=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Jn=Ue.get(C),Hr=Ue.get(G),Pn=Ue.get(Jn.__renderTarget),ki=Ue.get(Hr.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Vi=0;Vi<ze;Vi++)Vr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(C).__webglTexture,W,Qe+Vi),C.isDepthTexture?(At&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(G).__webglTexture,W,bt+Vi),O.blitFramebuffer(Oe,Ze,xe,Re,Be,ft,xe,Re,O.DEPTH_BUFFER_BIT,O.NEAREST)):At?O.copyTexSubImage3D(He,W,Be,ft,bt+Vi,Oe,Ze,xe,Re):O.copyTexSubImage2D(He,W,Be,ft,bt+Vi,Oe,Ze,xe,Re);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else At?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(He,W,Be,ft,bt,xe,Re,ze,un,gt,Tt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(He,W,Be,ft,bt,xe,Re,ze,un,Tt.data):O.texSubImage3D(He,W,Be,ft,bt,xe,Re,ze,un,gt,Tt):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,W,Be,ft,xe,Re,un,gt,Tt.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,W,Be,ft,Tt.width,Tt.height,un,Tt.data):O.texSubImage2D(O.TEXTURE_2D,W,Be,ft,xe,Re,un,gt,Tt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ci),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Vn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Us),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yn),W===0&&G.generateMipmaps&&O.generateMipmap(He),De.unbindTexture()},this.copyTextureToTexture3D=function(C,G,J=null,Q=null,W=0){return C.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,J,Q,W)},this.initRenderTarget=function(C){Ue.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),De.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,De.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}},zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oo=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new U,Es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Yr=new U,Zs=new U,Ks=new U,Js=new me,jr=new me,$d=new Fe,uo=new U,$r=new U,fo=new U,nd=new me,lc=new me,id=new me,ga=class extends yt{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new Es(n,3,0,!1)),$s.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=$s,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;po(uo.set(-.5,-.5,0),Ks,a,Zs,s,r),po($r.set(.5,-.5,0),Ks,a,Zs,s,r),po(fo.set(.5,.5,0),Ks,a,Zs,s,r),nd.set(0,0),lc.set(1,0),id.set(1,1);let o=e.ray.intersectTriangle(uo,$r,fo,!1,Yr);if(o===null&&(po($r.set(-.5,.5,0),Ks,a,Zs,s,r),lc.set(0,1),o=e.ray.intersectTriangle(uo,fo,$r,!1,Yr),o===null))return;let l=e.ray.origin.distanceTo(Yr);l<e.near||l>e.far||t.push({distance:l,point:Yr.clone(),uv:$i.getInterpolation(Yr,uo,$r,fo,nd,lc,id,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function po(i,e,t,n,s,r){Js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*Js.x-s*Js.y,jr.y=s*Js.x+r*Js.y):jr.copy(Js),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4($d)}var sd=new U,rd=new nt,ad=new nt,s_=new U,od=new Fe,mo=new U,cc=new nn,ld=new Fe,hc=new pr,Rs=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mo),this.boundingSphere.expandByPoint(mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),e.ray.intersectsSphere(cc)!==!1&&(ld.copy(s).invert(),hc.copy(e.ray).applyMatrix4(ld),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rd.fromBufferAttribute(s.attributes.skinIndex,e),ad.fromBufferAttribute(s.attributes.skinWeight,e),sd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ad.getComponent(r);if(a!==0){let o=rd.getComponent(r);od.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(s_.copy(sd).applyMatrix4(od),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yr=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ht,h=Ht,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=new Fe,r_=new Fe,Bo=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:r_;cd.multiplyMatrices(o,t[r]),cd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yr(t,e,e,Dn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Un=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Fe,hd=new Fe,go=[],ud=new tn,a_=new Fe,Zr=new $e,Kr=new nn,bi=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),ud.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Kr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),hd.multiplyMatrices(n,Qs),Zr.matrixWorld=hd,Zr.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,Fh,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var va=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new U,Vo=new U,fd=new Fe,Jr=new pr,xo=new nn,uc=new U,dd=new U,Mr=class extends yt{constructor(e=new mt,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ko.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Vo);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,e.ray.intersectsSphere(xo)===!1)return;fd.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),M=vo(this,e,Jr,l,p,y);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=vo(this,e,Jr,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=vo(this,e,Jr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=vo(this,e,Jr,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ko.fromBufferAttribute(a,s),Vo.fromBufferAttribute(a,r),t.distanceSqToSegment(ko,Vo,uc,dd)>n)return;uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:dd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var pd=new U,md=new U,Ho=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pd.fromBufferAttribute(t,s),md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qi=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new Fe,dh=new pr,_o=new nn,yo=new U,Si=class extends yt{constructor(e=new mt,t=new Qi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;gd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);yo.fromBufferAttribute(u,m),xd(yo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)yo.fromBufferAttribute(u,g),xd(yo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(i,e,t,n,s,r,a){let o=dh.distanceSqToPoint(i);if(o<t){let l=new U;dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var br=class extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new Fe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wo=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends Wo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mo=new U,fc=new Gh,dc=new Gh,pc=new Gh,_a=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mo.subVectors(s[0],s[1]).add(s[0]),c=Mo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),fc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),dc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),pc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fc.calc(l),dc.calc(l),pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function o_(i,e){let t=1-i;return t*t*e}function l_(i,e){return 2*(1-i)*i*e}function c_(i,e){return i*i*e}function aa(i,e,t,n){return o_(i,e)+l_(i,t)+c_(i,n)}function h_(i,e){let t=1-i;return t*t*t*e}function u_(i,e){let t=1-i;return 3*t*t*i*e}function f_(i,e){return 3*(1-i)*i*i*e}function d_(i,e){return i*i*i*e}function oa(i,e,t,n,s){return h_(i,e)+u_(i,t)+f_(i,n)+d_(i,s)}var mh=class extends Yn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends Yn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y),oa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xh=class extends Yn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Yn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Yn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Yn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y),aa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vd(o,l.x,c.x,h.x,u.x),vd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},p_=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:_a,CubicBezierCurve:mh,CubicBezierCurve3:gh,EllipseCurve:Wo,LineCurve:xh,LineCurve3:vh,QuadraticBezierCurve:_h,QuadraticBezierCurve3:qo,SplineCurve:yh});var Sr=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function y(){let v=new U,R=new U,w=0,T=(t-e)/n;for(let E=0;E<=r;E++){let b=[],_=E/r,P=_*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,q=F*l+o,j=Math.sin(q),B=Math.cos(q);R.x=P*j,R.y=-_*n+m,R.z=P*B,u.push(R.x,R.y,R.z),v.set(j,T,B).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-_),b.push(g++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let _=x[b][E],P=x[b+1][E],N=x[b+1][E+1],F=x[b][E+1];(e>0||b!==0)&&(h.push(_,P,F),w+=3),(t>0||b!==r-1)&&(h.push(P,N,F),w+=3)}c.addGroup(p,w,0),p+=w}function M(v){let R=g,w=new me,T=new U,E=0,b=v===!0?e:t,_=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let q=N/s*l+o,j=Math.cos(q),B=Math.sin(q);T.x=b*B,T.y=m*_,T.z=b*j,u.push(T.x,T.y,T.z),d.push(0,_,0),w.x=j*.5+.5,w.y=B*.5*_+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let F=R+N,q=P+N;v===!0?h.push(q,q+1,F):h.push(q+1,q,F),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ya=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new U,v=new U,R=new U;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],v),f(t[w+2],R),l(M,v,R,y)}function l(y,M,v,R){let w=R+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let b=y.clone().lerp(v,E/w),_=M.clone().lerp(v,E/w),P=w-E;for(let N=0;N<=P;N++)N===0&&E===w?T[E][N]=b:T[E][N]=b.clone().lerp(_,N/P)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){let _=Math.floor(b/2);b%2===0?(d(T[E][_+1]),d(T[E+1][_]),d(T[E][_])):(d(T[E][_+1]),d(T[E+1][_+1]),d(T[E+1][_]))}}function c(y){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(v,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],R=a[y+4],w=Math.max(M,v,R),T=Math.min(M,v,R);w>.9&&T<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let y=new U,M=new U,v=new U,R=new U,w=new me,T=new me,E=new me;for(let b=0,_=0;b<r.length;b+=9,_+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),R.copy(y).add(M).add(v).divideScalar(3);let P=m(R);x(w,_+0,y,P),x(T,_+2,M,P),x(E,_+4,v,P)}}function x(y,M,v,R){R<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xo=class i extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var wr=class i extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yo=class i extends ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cs=class i extends mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,g=new me;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,v=y+n+1,R=y+n+2,w=y+1;o.push(M,v,w),o.push(v,R,w)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tr=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],v=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(M,v,w),(p!==n-1||l<Math.PI)&&f.push(v,R,w)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jo=class i extends mt{constructor(e=new qo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new me,h=new U,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),p()}function m(M){h=e.getPointAt(M/t,h);let v=a.normals[M],R=a.binormals[M];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,E=Math.sin(T),b=-Math.cos(T);l.x=b*v.x+E*R.x,l.y=b*v.y+E*R.y,l.z=b*v.z+E*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let R=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),T=(s+1)*M+v,E=(s+1)*(M-1)+v;g.push(R,w,E),g.push(w,T,E)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new p_[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var cn=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends cn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function bo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _d(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Zd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=e,o=2*t-n;break;case lf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case of:a=e,l=2*n-t;break;case lf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+y*a[c+R]+M*a[l+R]+v*a[u+R];return r}},bh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&m_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=fr;var ns=class extends Nn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ur;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Nn{};$o.prototype.ValueTypeName="color";var wi=class extends Nn{};wi.prototype.ValueTypeName="number";var wh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ti=class extends Nn{InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Nn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ur;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Nn{};Ai.prototype.ValueTypeName="vector";var Zo=class{constructor(e="",t=-1,n=[],s=Fm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(v_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=g_(l);l=_d(l,1,h),c=_d(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Zd(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let M=d[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new wi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Ai,f+".position",d,"pos",s),n(Ti,f+".quaternion",d,"rot",s),n(Ai,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function x_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return $o;case"quaternion":return Ti;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x_(i.type);if(i.times===void 0){let t=[],n=[];Zd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Th=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},__=new Th,Ei=class{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Ah=class extends Error{constructor(e,t){super(e),this.response=t}},Ma=class extends Ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=mi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,T=h.length;w<T;w++){let E=h[w];E.onProgress&&E.onProgress(R)}p.enqueue(v),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Zi.add(e,c);let h=mi[e];delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Eh=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ua("img");function l(){h(),Zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ko=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new Eh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ba=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var mc=new Fe,yd=new U,Md=new U,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rh=class extends Sa{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jo=class extends ba{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bd=new Fe,Qr=new U,gc=new U,Ch=class extends Sa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),gc.copy(n.position),gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gc),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}},Ri=class extends ba{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ph=class extends Sa{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ar=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qo=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(e,l),r.manager.itemStart(e)}};var el=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Sd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Sd(){return performance.now()}var Wh="\\[\\]\\.:\\/",y_=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",M_="[^"+Wh.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",qh),S_=/(WCOD+)?/.source.replace("WCOD",M_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),A_=new RegExp("^"+b_+S_+w_+T_+"$"),E_=["material","materials","bones","map"],Ih=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y_,"")}static parseTrackName(e){let t=A_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ih;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Xh(i,e){if(e===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===wa||e===nl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===wa)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var zn=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ma(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tp){try{a[ot.KHR_BINARY_GLTF]=new pu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Mu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Kh;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new mu(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new gu;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new xu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function R_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new _e(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ri(h),c.distance=u;break;case"spot":c=new Jo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Kh=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(o,o)}return Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ft)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(o[0],o[1],o[2],Yt),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ft)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},uu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fu=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},du=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Fe,m=new U,p=new Ut,y=new U(1,1,1),M=new bi(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let R=l[v];M.instanceColor=new Un(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tp="glTF",Ta=12,Kd={JSON:1313821514,BIN:5130562},pu=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kd.JSON){let c=new Uint8Array(e,Ta+a,o);this.content=n.decode(c)}else if(l===Kd.BIN){let c=Ta+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=_u[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=_u[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Pr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},o,c,Yt,d)})})}},gu=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xu=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,M=p-d+u;for(let v=0;v!==o;v++){let R=a[x+v+o],w=a[x+v+l]*h,T=a[g+v+o],E=a[g+v]*h;r[v]=y*R+M*w+m*T+p*E}return r}},C_=new Ut,vu=class extends rl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return C_.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jd={9728:Ht,9729:$t,9984:Lh,9985:na,9986:er,9987:fn},Qd={33071:Ln,33648:ca,10497:ni},Yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},P_={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function L_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function D_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function U_(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$h(t.attributes):e=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$h(i.targets[n]);return e}function $h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var F_=new Fe,Mu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new R_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ko(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ps(r,o,s),Ci(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(rs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Yh[s.type],o=Pr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ht(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Yh[s.type],c=Pr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(y);M||(x=new c(o,p*f,s.count*f/h),M=new vr(x,f/h),t.cache.add(y,M)),m=new Es(M,l,d%f/h,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new ht(x,l,g);if(s.sparse!==void 0){let p=Yh.SCALAR,y=Pr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new y(a[1],M,s.sparse.count*p),w=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=R.length;T<E;T++){let b=R[T];if(m.setX(b,w[T*l]),l>=2&&m.setY(b,w[T*l+1]),l>=3&&m.setZ(b,w[T*l+2]),l>=4&&m.setW(b,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Jd[d.magFilter]||$t,h.minFilter=Jd[d.minFilter]||fn,h.wrapS=Qd[d.wrapS]||ni,h.wrapT=Qd[d.wrapT]||ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==$t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Vt(x);m.needsUpdate=!0,d(m)}),t.load(rs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ci(u,a),u.userData.mimeType=a.mimeType||N_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qi,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new va,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return cn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pt);let h=r.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Pt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Pt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Pt){let u=r.emissiveFactor;o.emissive=new _e().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&a!==Pt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ep(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=U_(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ep(new mt,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?I_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=a[f],p,y=c[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Rs(x,y):new $e(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?p.geometry=Xh(p.geometry,nl):m.mode===Fn.TRIANGLE_FAN&&(p.geometry=Xh(p.geometry,wa));else if(m.mode===Fn.LINES)p=new Ho(x,y);else if(m.mode===Fn.LINE_STRIP)p=new Mr(x,y);else if(m.mode===Fn.LINE_LOOP)p=new Go(x,y);else if(m.mode===Fn.POINTS)p=new Si(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&D_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),m.extensions&&Ps(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ps(s,u[0],r),u[0];let d=new Ct;r.extensions&&Ps(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(kd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Bo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,M=d.length;y<M;y++){let v=d[y],R=f[y],w=g[y],T=x[y],E=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=n._createAnimationTracks(v,R,w,T,E);if(b)for(let _=0;_<b.length;_++)p.push(b[_])}return new Zo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,F_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new xa:c.length>1?h=new Ct:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ci(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&Ps(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof mn||d instanceof Vt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(as[r.path]){case as.weights:c=wi;break;case as.rotation:c=Ti;break;case as.position:case as.scale:c=Ai;break;default:n.itemSize===1?c=wi:c=Ai;break}let h=s.interpolation!==void 0?P_[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ti?vu:rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function z_(i,e,t){let n=e.attributes,s=new tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=yu(Pr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=yu(Pr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ep(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=_u[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Ci(i,e),z_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?L_(i,e.targets,t):i})}var al={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},O_=new Ji(-1,1,1,-1,0,1),bu=class extends mt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},B_=new bu,os=class{constructor(e){this._mesh=new $e(B_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Is=class extends Pi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new os(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Aa=class extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ol=class extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ll=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Is(al),this.copyPass.material.blending=ei,this.clock=new el}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(a instanceof Aa?n=!0:a instanceof ol&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var np={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`};var ip={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ir=class i extends Pi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new _e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,a,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Dt(r,a,{type:hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Dt(r,a,{type:hn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=ip;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=al;this.copyUniforms=Er.clone(h.uniforms),this.blendMaterial=new tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _e,this.oldClearAlpha=1,this.basic=new Pt,this.fsQuad=new os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ir.BlurDirectionX=new me(1,0);Ir.BlurDirectionY=new me(0,1);var Ea=(i,e,t)=>new U(i,e,t),Nt=(i,e)=>i+Math.random()*(e-i),On=i=>new me(i,i),sp=[["rouille_a.jpg",.4],["rouille_n.jpg",.55],["rouille_r.jpg",.55],["tissu_n.jpg",.6],["tissu_r.jpg",.35]],rp=[["roche_a.jpg",.76],["roche_n.jpg",1.9],["roche_r.jpg",.36]],Ii={sanct:{n:"Sanctuaire",d:"Nef en ruine, braises et brume",ciel:"ciel.jpg",lm:"sol_lm.jpg",cg:[1.35,.62],files:[["arena.glb",8],["ciel.jpg",.2],["sol_lm.jpg",.1],["pierre_a.jpg",.9],["pierre_n.jpg",3.4],["pierre_r.jpg",.4],["dalle_a.jpg",.9],["dalle_n.jpg",2.6],["dalle_r.jpg",.4],["kit.glb",.15],...sp],fog:[.052,.066,.08,.021],key:[1,.84,.66,3.9],rim:[.8,.9,1,7],rim2:[1,.88,.74,2.1],vA:[.8,.9,1],vM:[.075,.09,.105],hal:[1,.43,.15],env:1.5,dust:1,vent:0,br:[[-3.1,6.6],[6.4,2.2],[-6.3,1.2]],mist:[.085,.1,.112]},mont:{n:"Col gel\xE9",d:"Lac de glace sous le blizzard",ciel:"mont_ciel.jpg",lm:"mont_lm.jpg",ind:.62,cg:[1.45,.3],files:[["mont.glb",4.2],["mont_ciel.jpg",.12],["mont_lm.jpg",.05],["glace_a.jpg",1.27],["glace_n.jpg",1.07],["glace_r.jpg",.33],...rp,...sp],amb:"vent",fog:[.06,.084,.115,.022],key:[.8,.89,1,1.9],rim:[.7,.87,1,6.5],rim2:[1,.6,.32,2.6],vA:[.2,.28,.38],vM:[.07,.098,.132],hal:[1,.43,.15],env:.95,dust:0,vent:1,br:[[-4.3,6.5],[7.2,2.7],[-7.7,1.5]],fl:[[-6.598,6.347,4.144,-.073,-.062,.995],[5.998,6.621,4.518,-.045,-.062,.997],[-9.733,.567,3.526,.044,-.062,.997],[10.1,-.83,3.709,.025,-.058,.998],[-2.57,10.808,4.337,.007,.002,1]],mist:[.085,.115,.15]},champi:{n:"For\xEAt des myconides",d:"Caverne aux champignons lumineux",ciel:"champi_ciel.jpg",lm:"champi_lm.jpg",ind:1.35,cg:[1.12,.85],files:[["champi.glb",9.1],["champi_ciel.jpg",.15],["champi_lm.jpg",.05],["humus_a.jpg",.8],["humus_n.jpg",2],["humus_r.jpg",.38],...rp],amb:"grotte",fog:[.016,.05,.072,.024],key:[.72,.86,1,2.1],rim:[.42,.88,1,7],rim2:[.8,.56,1,1.9],vA:[.24,.62,.74],vM:[.03,.085,.115],hal:[.1,.5,1],env:1.4,dust:0,vent:0,pl0:1,ch:[[-.69,17.86,6.04,0,6.4],[16.56,14.46,9.03,0,3.6],[-14.17,15.68,9.62,3,3.4],[-9.32,9.73,5.63,1,2.9],[-15.05,5.75,6.85,0,2.8],[7.18,12.06,4.78,3,2.7],[12.77,5.72,5.89,1,2.4],[-11.53,-5.23,3.97,0,2],[8.95,6.94,3.87,0,1.9],[-10.48,2.25,4.28,3,1.9],[12.02,-.99,3.73,1,1.7],[10.55,-7.55,2.74,3,1.5],[3.09,13.7,3.66,0,1.5],[-6.06,8.09,3.02,0,1.45],[-10.07,-9.72,2.2,1,1.3],[-3.9,12.06,2.67,2,1.15],[4.26,9.99,2.57,1,1.05]],my:[[0,-6.28,6.36,.27,.65,.93],[2,-3.96,6.47,.02,.5,.94],[1,-3.47,8.01,.41,.19,1],[0,4.52,7.88,.26,-.31,1.1],[2,5.25,6.62,.06,-.54,.96],[0,7.1,6.23,.39,-.83,.97],[0,-8.79,3.63,.13,1.02,.93],[1,8.96,3.58,.19,-1.33,1.13],[0,-10.77,-.63,.33,1.79,1.1],[2,-9.82,1.2,.05,1.6,.95],[0,10.12,-.51,.35,4.57,1.06],[0,-1.49,9.92,.39,.27,1.11],[2,1.95,10.08,.18,-0,.92],[0,-8.84,6.33,.61,1,1.07],[2,9.66,5.92,.41,-1.02,.94],[0,3.6,9.27,.59,-.38,.92]],mist:[.03,.09,.13]}},Lr=[[.05,.5,1],[.42,.13,1],[1,.36,.06],[.05,1,.5]],k_=()=>new ln(1,1),cl=(i,e)=>{let t=new Ar,n=k_();t.index=n.index,t.attributes.position=n.attributes.position,t.attributes.uv=n.attributes.uv;let s=new Float32Array(i*4);for(let r=0;r<i;r++)s.set(e(r),r*4);return t.setAttribute("s",new Un(s,4)),t.instanceCount=i,t},ap=async(i,e)=>{let t=(await new zn().parseAsync(await i[e].arrayBuffer(),"")).scene,n={};return t.updateMatrixWorld(!0),t.traverse(s=>{s.isMesh&&(n[s.name.split(".")[0]]=s)}),[t,n]},V_=i=>{let e=i.geometry.clone(),t=Ea();for(let n of["position","normal"]){let s=e.attributes[n],r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++)t.fromBufferAttribute(s,a),n=="position"?t.applyMatrix4(i.matrixWorld):t.transformDirection(i.matrixWorld),r.set([t.x,t.y,t.z],a*3);e.setAttribute(n,new ht(r,3))}return e};async function op(i,e,t,n){let[s,r,a,o,l,c,h,u,d,f,g]=await Promise.all([t("glace_a.jpg",1),t("glace_n.jpg"),t("glace_r.jpg"),t("roche_a.jpg",1),t("roche_n.jpg"),t("roche_r.jpg"),t("rouille_a.jpg",1),t("rouille_n.jpg"),t("rouille_r.jpg"),t("tissu_n.jpg"),t("tissu_r.jpg")]),[x,m]=await ap(e,"mont.glb"),p={neige:i.stat({color:14674162,normalMap:l,roughness:.82,metalness:0,normalScale:On(.22),neige:2}),roche:i.stat({map:o,normalMap:l,roughnessMap:c,aoMap:c,metalness:0,normalScale:On(1.2),neige:1}),glace:i.stat({color:8369356,normalMap:r,normalScale:On(.35),roughness:.16,metalness:0,glace:1,envMapIntensity:1.5}),os:i.stat({color:11050892,normalMap:l,normalScale:On(.6),roughness:.75,metalness:0,neige:.8}),fer:i.stat({map:h,color:11577504,normalMap:u,roughnessMap:d,metalnessMap:d,aoMap:d,roughness:1,metalness:1,neige:.6}),floor:i.stat({map:s,normalMap:r,roughnessMap:a,metalness:0,normalScale:On(.7),envMapIntensity:1.3},"glace")};for(let B in m){let K=m[B];K.material=p[B],K.receiveShadow=!0,K.castShadow=B!="floor"&&B!="neige"}i.deco.add(x),i.arena=x;let y=i.cloth();{let B=[],K=[],L=[],H=[],V=[];n.fl.forEach(([be,Z,oe,fe,D,ie],he)=>{let de=Ea(be,oe,-Z),we=Ea(fe,ie,-D).normalize(),Ie=26,je=7,O=B.length/3;for(let st=0;st<=Ie;st++)for(let ke=0;ke<=je;ke++){let Ve=de.clone().addScaledVector(we,-ke/je*.92);B.push(Ve.x,Ve.y,Ve.z),K.push(ke/je*.86+.07,st/Ie),H.push(.36,.4,.45),V.push(st/Ie,he*2.1+ke*.11)}for(let st=0;st<Ie;st++)for(let ke=0;ke<je;ke++){let Ve=O+st*(je+1)+ke;L.push(Ve,Ve+1,Ve+je+1,Ve+1,Ve+je+2,Ve+je+1)}});let ne=new mt;ne.setAttribute("position",new it(B,3)),ne.setAttribute("uv",new it(K,2)),ne.setAttribute("color",new it(H,3)),ne.setAttribute("fl",new it(V,2)),ne.setAttribute("normal",new it(B.map((be,Z)=>Z%3==2?1:0),3)),ne.setIndex(L),f.repeat.set(2,5),g.repeat.set(2,5);let Me=new $e(ne,i.stat({map:y,normalMap:f,roughnessMap:g,normalScale:On(.7),alphaTest:.5,roughness:1,side:pt,drap:1}));Me.frustumCulled=!1,Me.receiveShadow=!0,i.deco.add(Me),i.objs.push(y)}let M=i.U.w={value:Ea(5.4,-3.2,2.2)},v={uNT:i.NT,t:i.U.t,w:M,fc:{value:i.s.fog.color}},R=(B,K,L,H,V={})=>{let ne=new $e(B,new tt({transparent:!0,depthWrite:!1,side:pt,uniforms:{...v,...K},vertexShader:L,fragmentShader:H,...V}));return ne.frustumCulled=!1,ne.renderOrder=3,i.deco.add(ne),i.noRef.push(ne),ne};R(cl(5200,B=>[Math.random(),Math.random(),Math.random(),Math.random()]),{},`attribute vec4 s;varying vec2 u;varying float a;uniform float t;uniform vec3 w;void main(){u=uv*2.-1.;vec3 B=vec3(24.,11.,24.);vec3 v=w*(.75+s.w*.6);vec3 p=s.xyz*B+v*t+vec3(sin(t*1.3+s.w*40.),cos(t*1.7+s.x*40.),sin(t*1.1+s.y*40.))*.35;vec3 f=vec3(-viewMatrix[0].z,-viewMatrix[1].z,-viewMatrix[2].z);vec3 o=cameraPosition+f*9.;o.y=max(o.y,3.8);p=mod(p-o+B*.5,B)-B*.5+o;
vec3 d=normalize(v),c=normalize(cameraPosition-p),r=normalize(cross(d,c));float D=distance(cameraPosition,p),k=.009+.013*s.w*s.w,L=k*2.+length(v)*.016*(.6+s.w);p+=d*u.x*L+r*u.y*k;a=smoothstep(.5,2.2,D)*smoothstep(13.,8.,D)*(.35+.65*s.w)*smoothstep(-.02,.12,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec2 u;varying float a;void main(){float r=smoothstep(1.,.1,abs(u.y))*smoothstep(1.,.45,abs(u.x));gl_FragColor=vec4(vec3(.42,.52,.64),r*a*.8);}"),R(cl(70,B=>[Math.random(),Math.random(),Math.random(),Math.random()]),{},"attribute vec4 s;varying vec2 u;varying float a;uniform float t;uniform vec3 w;void main(){u=uv*2.-1.;vec3 q=vec3(fract(s.x+t*(.30+.3*s.w)*.55),fract(s.y-t*(.18+.2*s.w)*.5+sin(t*.7+s.x*9.)*.03),s.z);vec4 p=vec4((q.x-.5)*4.6,(q.y-.5)*3.2,-1.6-q.z*1.9,1.);float k=.018+.040*s.w;p.xy+=vec2(u.x*1.5+u.y*.25,u.y-u.x*.4)*k;a=smoothstep(0.,.1,q.x)*smoothstep(1.,.9,q.x);gl_Position=projectionMatrix*p;}","varying vec2 u;varying float a;void main(){float r=dot(u,u);gl_FragColor=vec4(vec3(.40,.50,.62),smoothstep(1.,.2,r)*.12*a);}",{depthTest:!1}),R(cl(620,B=>{let K=Math.random()*6.283,L=Math.sqrt(Math.random())*12;return[Math.cos(K)*L,Math.sin(K)*L,Math.random(),Math.random()]}),{},`attribute vec4 s;varying vec2 u;varying float a;uniform float t;void main(){u=uv*2.-1.;float T=1.15+s.w*.5,q=t/T+s.z,n=floor(q);q=fract(q);vec2 h=fract(sin(vec2(n*1.7+s.x*9.,n*2.3+s.y*7.))*437.5)*2.-1.;vec2 g=s.xy+h*1.6;vec3 p,d=vec3(.24,-1.,.10);float L;if(q<.42){float z=(.42-q)/.42;p=vec3(g.x-d.x*z*11.,z*11.,g.y-d.z*z*11.);L=.16;}else{float z=(q-.42)/.58,y=z<.62?4.*(z/.62)*(1.-z/.62)*(.20+.45*s.w):4.*((z-.62)/.38)*(1.-(z-.62)/.38)*.06;p=vec3(g.x+z*(.5+h.x*.5),y+.015,g.y+z*h.y*.6);d=vec3(0.,1.,0.);L=.014+.014*s.w;}
d=normalize(d);vec3 c=normalize(cameraPosition-p),r=normalize(cross(d,c));float k=.010+.010*s.w;p+=d*u.y*L+r*u.x*k;a=smoothstep(1.,.86,q)*(q<.42?.34:.95)*smoothstep(.8,2.5,distance(cameraPosition,p));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec2 u;varying float a;void main(){float r=max(abs(u.x),abs(u.y));gl_FragColor=vec4(vec3(.72,.86,.98),smoothstep(1.,.35,r)*a);}"),R(new Sr(16,48).rotateX(-Math.PI/2).translate(0,.035,0),{},"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec3 p;uniform float t;uniform sampler2D uNT;float ns(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return texture2D(uNT,(i+f+.5)/256.).r;}void main(){vec2 d=normalize(vec2(5.4,2.2)),q=vec2(dot(p.xz,d),dot(p.xz,vec2(-d.y,d.x)));q.y+=(ns(q*.35+vec2(-t*.7,0.))-.5)*1.6;float n=ns(vec2(q.x*.55-t*4.2,q.y*3.2))*.6+ns(vec2(q.x*1.3-t*6.5,q.y*8.))*.4,g=ns(vec2(q.x*.16-t*1.1,q.y*.22+t*.1));float a=smoothstep(.50,.86,n)*smoothstep(.35,.75,g)*smoothstep(16.,9.,length(p.xz));gl_FragColor=vec4(vec3(.26,.33,.42),a*.62);}").renderOrder=1;let w=9,T=new bi((()=>{let B=new es(.16,0,1.5,6,3),K=B.attributes.position;for(let H=0;H<K.count;H++){let V=1+Math.sin(K.getX(H)*40+K.getY(H)*5)*.16;K.setX(H,K.getX(H)*V),K.setZ(H,K.getZ(H)/V)}B.translate(0,.75,0);let L=B.toNonIndexed();return L.computeVertexNormals(),L})(),new cn({color:4161436,roughness:.1,metalness:0,flatShading:!0,emissive:1458522,emissiveIntensity:.6,envMapIntensity:1.8}),w),E=new bi(new Yo(1,0).scale(.55,1,.4),T.material,150),b=new yt,_=new Fe().makeScale(0,0,0);T.frustumCulled=E.frustumCulled=!1;for(let B=0;B<150;B++)E.setMatrixAt(B,_);let P=R(cl(w,()=>[0,-50,0,0]),{},"attribute vec4 s;varying vec2 u;varying float a;void main(){u=vec2(uv.x*2.-1.,uv.y);vec3 d=normalize(vec3(-.24,1.,-.10)),p=s.xyz;vec3 r=normalize(cross(d,cameraPosition-p));p+=d*uv.y*7.*s.w+r*u.x*.11*s.w;a=s.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec2 u;varying float a;void main(){gl_FragColor=vec4(vec3(.5,.72,.9),smoothstep(1.,0.,abs(u.x))*(1.-u.y)*(1.-u.y)*.22*step(.01,a));}");i.deco.add(T,E),i.noRef.push(E);let N=Array.from({length:w},(B,K)=>({w:Nt(0,12),k:0})),F=Array.from({length:150},()=>({l:0})),q=0,j=B=>{let K,L;do K=Nt(0,6.283),L=Nt(6.8,19),B.x=Math.cos(K)*L,B.z=Math.sin(K)*L;while(B.z>3.5&&L<13||B.z>9);B.k=Nt(.45,1.5)*(L>12?1.5:1),B.y=19,B.ry=Nt(0,6)};i.vie.push(B=>{let K=i.U.t.value,L=.75+.45*Math.sin(K*.31)*Math.sin(K*.17+1)+.2*Math.sin(K*.9);M.value.set(5.6*(.55+L*.55),-3.1,2.2*(.6+L*.4));let H=P.geometry.attributes.s;N.forEach((V,ne)=>{if(V.w>0){V.w-=B,V.w<=0&&j(V),T.setMatrixAt(ne,_),H.setXYZW(ne,0,-50,0,0);return}let Me=23;V.y-=Me*B;let be=V.y,Z=V.x-be*.24,oe=V.z-be*.1;if(be<=-.05){let fe=Math.hypot(V.x,V.z),D=Ea(V.x,.15,V.z);i.burst(D,10476799,12,3.2*V.k,1.6,9,.5),fe<14&&i.puff(D,3,1.1*V.k);for(let ie=0;ie<9;ie++){let he=F[q++%150],de=Nt(0,6.28);Object.assign(he,{l:1.5,x:V.x,y:.1,z:V.z,vx:Math.cos(de)*Nt(.6,2.8),vy:Nt(2,5)*Math.sqrt(V.k),vz:Math.sin(de)*Nt(.6,2.8),s:Nt(.03,.13)*V.k,r:Nt(0,6),w:Nt(-12,12)})}i.onGlace?.(Math.max(.12,1.15-fe*.055)*Math.min(1,V.k)),fe<9.5&&(i.shake=Math.max(i.shake,.012*V.k)),V.w=Nt(5,15),T.setMatrixAt(ne,_),H.setXYZW(ne,0,-50,0,0);return}b.position.set(Z,be,oe),b.rotation.set(-.1,V.ry,-.236,"ZXY"),b.scale.set(V.k,V.k,V.k),b.updateMatrix(),T.setMatrixAt(ne,b.matrix),H.setXYZW(ne,Z,be+V.k,oe,V.k)}),T.instanceMatrix.needsUpdate=H.needsUpdate=!0,F.forEach((V,ne)=>{V.l<=0||(V.l-=B,V.vy-=10*B,V.x+=V.vx*B,V.y+=V.vy*B,V.z+=V.vz*B,V.y<.02&&(V.y=.02,V.vy*=-.3,V.vx*=.55,V.vz*=.55,V.w*=.4),b.position.set(V.x,V.y,V.z),b.rotation.set(V.r+=V.w*B,V.r*.7,0,"XYZ"),b.scale.setScalar(V.l<=0?0:V.s*Math.min(1,V.l*2.5)),b.updateMatrix(),E.setMatrixAt(ne,b.matrix))}),E.instanceMatrix.needsUpdate=!0})}async function lp(i,e,t,n){let[s,r,a,o,l,c]=await Promise.all([t("humus_a.jpg",1),t("humus_n.jpg"),t("humus_r.jpg"),t("roche_a.jpg",1),t("roche_n.jpg"),t("roche_r.jpg")]),[h,u]=await ap(e,"champi.glb"),d=T=>i.stat({color:16777215,normalMap:l,normalScale:On(.18),roughness:.42,metalness:0,champ:1,...T}),f=T=>i.stat({color:9407120,normalMap:l,normalScale:On(.55),roughness:.6,metalness:0,chair:1,...T}),g={terre:i.stat({map:s,normalMap:r,roughnessMap:a,aoMap:a,metalness:0,normalScale:On(1.1)}),roche:i.stat({map:o,normalMap:l,roughnessMap:c,aoMap:c,metalness:0,normalScale:On(1.3),mousse:1}),racine:i.stat({color:4864042,normalMap:l,normalScale:On(1.2),roughness:.85,metalness:0,mousse:.6}),pied:f(),chap:d(),floor:i.stat({map:s,normalMap:r,roughnessMap:a,metalness:0,normalScale:On(1),envMapIntensity:1.5},"terre")},x={};for(let T in u){let E=u[T];if(/^myc/.test(T)){x[T]=E;continue}E.material=g[T],E.receiveShadow=!0,E.castShadow=T!="floor"&&T!="terre"}Object.values(x).forEach(T=>T.removeFromParent()),i.deco.add(h),i.arena=h;let m=new yt,p=f({myc:1}),y=d({myc:1}),M=new tt({uniforms:{t:i.U.t,uPu:i.U.pu},vertexShader:"uniform float t,uPu;varying float b;varying vec3 n;void main(){vec4 q=instanceMatrix*vec4(position,1.);float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7,h=position.y;float c=fract(t*.17+ph);b=smoothstep(0.,.012,c)*smoothstep(.045,.03,c);q.xz+=vec2(sin(t*.9+ph),cos(t*.7+ph*1.3))*.045*h*h;q.y+=abs(sin(t*8.5+ph))*uPu*.10;b=1.-b;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying float b;void main(){gl_FragColor=vec4(mix(vec3(.02),vec3(3.6,2.5,.75),b),1.);}"});for(let T=0;T<3;T++){let E=n.my.filter(b=>b[0]==T);for(let[b,_]of[["corps",p],["chap",y],["yeux",M]]){let P=x[`myc${T}_${b}`],N=i.lots(V_(P),_,E.map(([,F,q,j,B,K])=>(m.position.set(F,j,-q),m.rotation.set(0,B,0),m.scale.setScalar(K),m.updateMatrix(),m.matrix.clone())),P.userData.sec?.[0],4);N.children.forEach(F=>{F.castShadow=F.receiveShadow=b!="yeux"}),i.deco.add(N),b=="yeux"&&i.noRef.push(N)}}let v=(T,E,b)=>{let _=new mt,P=new Float32Array(T*3),N=new Float32Array(T*3),F=new Float32Array(T*2);for(let j=0;j<T;j++){let[B,K,L]=E(j);P.set(B,j*3),N.set(K,j*3),F.set(L,j*2)}_.setAttribute("position",new ht(P,3)),_.setAttribute("c",new ht(N,3)),_.setAttribute("k",new ht(F,2));let q=new Si(_,new tt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{t:i.U.t,uPu:i.U.pu,px:i.U.px,fl:{value:b}},vertexShader:"attribute vec3 c;attribute vec2 k;uniform float t,uPu,px,fl;varying vec3 q;void main(){vec3 p=position;float s=k.y*6.283;if(fl>.5){vec3 B=vec3(26.,7.5,24.);p+=vec3(sin(t*.21+s)*1.4+t*.05,t*(.10+.16*k.y),cos(t*.17+s*2.)*1.4);p=mod(p,B)-vec3(13.,0.,15.);p.xz+=vec2(sin(t*.9+s*3.),cos(t*.8+s*5.))*.12;}else p.x+=sin(t*.5+position.x*3.)*.02*(12.-p.y);vec4 v=viewMatrix*vec4(p,1.);float D=-v.z;float w=.35+.65*pow(.5+.5*sin(t*(.6+k.y)+s*4.),2.);float e=fl>.5?smoothstep(0.,.5,p.y)*smoothstep(7.5,5.5,p.y):1.;q=c*w*e*(1.+uPu*1.5)*smoothstep(.4,1.6,D)*exp(-D*.05);gl_PointSize=min(26.,k.x*px/D);gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 q;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;gl_FragColor=vec4(q*(exp(-r*4.)*.9+exp(-r*30.)*2.2),1.);}"}));return q.frustumCulled=!1,q.renderOrder=3,i.deco.add(q),i.noRef.push(q),q},R=T=>Lr[[0,0,3,1,0,3,2,0][T%8]];v(950,T=>[[Nt(0,26),Nt(0,7.5),Nt(0,24)],R(T).map(E=>E*.8+.14),[Nt(.035,.085),Math.random()]],1);let w=[];for(let T=0;T<95;T++){let E=Nt(0,6.28),b=Nt(8.5,21),_=Math.cos(E)*b,P=Math.sin(E)*b;if(P>2&&b<13)continue;let N=Nt(1.5,6),F=Math.random()>.3?0:3;for(let q=0;q<N;q+=.32)w.push([_,13.5-q,P,F])}v(w.length,T=>[[w[T][0]+Nt(-.02,.02),w[T][1],w[T][2]+Nt(-.02,.02)],Lr[w[T][3]].map(E=>E*.7+.06),[.05,Math.random()]],0)}var Ye=(i,e,t)=>new U(i,e,t),We=(i,e)=>i+Math.random()*(e-i),H_=4,G_=".42",ls={value:null};{let e=new Uint8Array(262144),t=9;for(let s=0;s<e.length;s++)e[s]=(t=t*16807%2147483647)%256;let n=ls.value=new yr(e,256,256);n.wrapS=n.wrapT=ni,n.magFilter=$t,n.minFilter=fn,n.generateMipmaps=!0,n.needsUpdate=!0}var Dr="uniform sampler2D uNT;float ns(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return texture2D(uNT,(i+f+.5)/256.).r;}float fb(vec2 q){return ns(q)*.55+ns(q*2.03+7.)*.3+ns(q*4.1+3.)*.15;}";Ke.shadowmap_pars_fragment=Ke.shadowmap_pars_fragment.replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,"float an=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec2 tx=vec2(shadowRadius*1.15)/shadowMapSize;shadow=0.;for(int k=0;k<6;k++){float rr=sqrt((float(k)+.5)/6.),ga=an+float(k)*2.3999632;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(ga),sin(ga))*rr*tx,shadowCoord.z);}shadow/=6.;");var up=[["tuskhan.glb",11.6],["main.glb",1.16],["felipe.glb",6],["main_f.glb",.91],["lod_f.bin",.4],["lod.bin",.4],["anims.bin",.11],["karu.glb",3.6]],cp={fl:[[.12,11.34,2.16],[-.17,11.03,2.12],[.42,10.65,2.15],[-1.2,10.68,2.22],[1.34,11.03,2.22],[-.3,10.83,2.23],[-.62,10.98,2.22],[.52,10.53,2.2],[-.03,10.94,2.12],[.8,10.94,2],[.41,10.62,2.29],[-.11,10.61,2.08],[-1.24,11.06,2.2],[-.21,10.88,2.29],[.67,11.15,2.09],[.67,11.02,2.03],[.8,11.04,2.19],[.63,10.56,2],[.35,10.67,2.02],[.54,10.65,2.23],[-.49,11.36,2],[.71,10.7,2.01],[1.1,10.99,2.02],[.9,11.17,2.15],[-.15,11.06,2.24],[-.62,11.3,2.27],[-2.6,9.56,.58],[-2.84,9.15,.46],[-2.11,9.33,.49],[-1.78,9.71,.49],[-1.79,9.25,.37],[-2.01,9.01,.36],[-2.61,9.54,.4],[-2.48,9.27,.27],[-2.25,9.53,.46],[-2.09,9.67,.26],[-2.9,9.48,.56],[-2.24,9.24,.44],[-1.84,9.59,.34],[-2.5,9.31,.31],[-3.01,9.27,.17],[2.86,9.41,.59],[2.67,9.02,.56],[1.82,9.07,.21],[3.07,9.48,.21],[2.87,9.57,.41],[1.82,9.39,.29],[2.84,9.11,.21],[2.59,9.53,.34],[2.74,9.33,.43],[2.34,9.32,.57],[2.39,9.01,.39],[2.46,9.48,.26],[2.75,9.05,.53],[2.14,9.57,.21],[2.32,9.07,.37],[7.47,-1.7,.31],[7.72,-.87,.12],[7.54,-.45,.18],[7.59,-.83,.29],[7.59,-1.92,.3],[7.8,-.16,.42],[7.61,-1.31,.21],[7.42,-2.02,.26],[7.67,-.3,.37],[-5.93,4.95,.35],[-5.5,5.54,.34],[-5.9,4.85,.4],[-5.79,4.93,.4],[-5.58,5.25,.41],[-5.57,5.38,.34],[-5.07,5.7,.24],[-4.91,5.81,.42],[-5.65,5.14,.27],[-7.48,-1.8,.37],[-7.54,-2.08,.18],[-7.53,-1.92,.27],[-7.44,-1.22,.41],[-7.61,-.65,.35],[-7.35,-1.84,.42],[-7.36,-1.51,.34],[-7.75,-.42,.29],[-7.61,-.24,.37],[6.99,3.28,.28],[6.95,3.03,.35],[7.12,3.25,.14],[7.59,1.72,.26],[7.34,2.73,.17],[7.65,1.61,.21],[7.62,1.77,.32],[7.12,3.21,.31],[7.2,2.54,.4]],br:[[-3.1,6.6],[6.4,2.2],[-6.3,1.2]]};async function fp(i,e){let t=i.reduce((r,a)=>r+a[1],0)*1e6,n=0,s={};return await Promise.all(i.map(async([r])=>{let a=await fetch("./"+r);if(!a.ok)throw Error(r+" introuvable");let o=a.body?.getReader(),l;if(o){let c=[];for(;;){let{done:h,value:u}=await o.read();if(h)break;c.push(u),n+=u.length,e(Math.min(.99,n/t))}l=new Blob(c)}else l=await a.blob();s[r]=l})),s}var W_=i=>new Promise((e,t)=>{let n=URL.createObjectURL(i),s=new Image;s.onload=()=>{e(s),URL.revokeObjectURL(n)},s.onerror=()=>t(Error("image illisible")),s.src=n}),Ra={clair:{n:"Clair-obscur",lift:[-.014,-.004,.008],gam:[.98,1,1.03],gain:[1.02,1,.97],sat:.94,con:1.2,sh:[.84,1,1.13],hi:[1.05,1,.92]},cendre:{n:"Cendre",lift:[.004,.006,.01],gam:[1.03,1.03,1.04],gain:[.99,1,1.02],sat:.5,con:1.2,sh:[.95,1,1.06],hi:[1.03,1,.96]},braise:{n:"Braise",lift:[.01,-.004,-.012],gam:[1.06,.98,.92],gain:[1.14,.98,.82],sat:1.16,con:1.14,sh:[1.08,.94,.92],hi:[1.1,1,.82]},lune:{n:"Nuit froide",lift:[-.006,.002,.016],gam:[.95,1,1.08],gain:[.88,.98,1.12],sat:.82,con:1.15,sh:[.82,.98,1.2],hi:[1,1.01,1.02]}},hp=[{q:1,ref:640,vs:16,vd:3,ev:1,ms:0},{q:.75,ref:512,vs:14,vd:3,ev:1,ms:0},{q:.68,ref:384,vs:11,vd:3,ev:2,ms:0},{q:.55,ref:256,vs:9,vd:4,ev:2,ms:0},{q:.47,ref:0,vs:7,vd:4,ev:1,ms:0}],hl=class{constructor(e){let t=this.r=new Fo({canvas:e,antialias:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=wd,t.toneMapping=ti,t.outputColorSpace=Yt;let n=this.s=new Oo;n.fog=new zo(0,.021),n.fog.color.setRGB(.052,.066,.08),this.cam=new zt(36,1,.1,200),n.add(this.cam),this.pos=Ye(-7,2.5,6),this.look=Ye(0,1.2,0),this.pT=this.pos.clone(),this.lT=this.look.clone(),this.k=3,this.shake=0,this.t=0,this.fx=[],this.U={t:{value:0},pu:{value:0},px:{value:900},w:{value:Ye(0,0,0)}},this.NT=ls,this.vie=[],this.noRef=[],this.key=new ss(new _e().setRGB(1,.84,.66),3.9),this.key.position.set(-8,14,9.4),this.key.castShadow=!0;let s=this.key.shadow;s.mapSize.set(2048,2048),s.camera.left=-11,s.camera.right=11,s.camera.bottom=-11,s.camera.top=11,s.camera.near=2,s.camera.far=40,s.bias=-4e-4,s.normalBias=.035,s.radius=3,n.add(this.key),this.rim=new ss(new _e().setRGB(.8,.9,1),7),this.rim.position.set(1.2,15.2,-24),this.rim.target.position.set(.4,0,.6),this.rim.castShadow=!0;let r=this.rim.shadow;r.mapSize.set(1536,1536),r.camera.left=-14,r.camera.right=14,r.camera.bottom=-9,r.camera.top=11,r.camera.near=6,r.camera.far=48,r.bias=-6e-4,r.normalBias=.04,r.radius=2.5,n.add(this.rim.target),this.rim2=new ss(new _e().setRGB(1,.88,.74),2.1),this.rim2.position.set(9,3,-3),n.add(this.rim2.target),n.add(this.rim,this.rim2),this.pt=new Ri(16742972,0,9,1.6),n.add(this.pt),this.lv=0,this.rad=0,this.radC=Ye(0,1.2,0),this.fk=0,this.rk=0,this.roll=0,this.fovT=0,this.opt={look:"clair",mb:1,bloom:1,vol:1,ref:1,exp:1,q:"0"},this.cp=new ll(t,new Dt(4,4,{type:hn,depthBuffer:!1})),this.cp.addPass(this.scenePass()),this.bl=new Ir(new me(256,256),.6,.82,1),this.cp.addPass(this.bl);let a=()=>({value:Ye(1,1,1)});this.fin=new Is({uniforms:{tDiffuse:{value:null},t:this.U.t,red:{value:0},px:{value:new me},ex:{value:1},sat:{value:1},con:{value:1},lift:a(),gam:a(),gain:a(),sh:a(),hi:a()},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,red,ex,sat,con;uniform vec2 px;uniform vec3 lift,gam,gain,sh,hi;
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
vec3 s(vec2 p){return min(texture2D(tDiffuse,p).rgb,vec3(40.));}
void main(){vec2 d=u-.5;float r=dot(d,d);vec3 c=s(u);c.r=s(u-d*r*.006).r;c.b=s(u+d*r*.006).b;
vec3 b=(s(u+vec2(px.x,0.))+s(u-vec2(px.x,0.))+s(u+vec2(0.,px.y))+s(u-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+clamp(c-b,-.12,.12)*.4);
c*=ex;c*=1.-smoothstep(.12,.62,r)*.7;c=aces(c);
// \xE9talonnage, en espace perceptuel
c=mix(c*12.92,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));
c=pow(max(c*gain+lift*(1.-c),vec3(0.)),1./gam);c=clamp((c-.42)*con+.42-.012,0.,1.);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*mix(sh,hi,smoothstep(.10,.72,l)),c,.25);l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c,c*vec3(1.12,.88,.84),red);
c+=(fract(sin(dot(u*vec2(913.,731.)+fract(t)*17.,vec2(12.9898,78.233)))*43758.5)-.5)*.026;gl_FragColor=vec4(c,1.);}`}),this.cp.addPass(this.fin),this.aa=new Is(np),this.cp.addPass(this.aa),this.setLook(),this.dust(),this.pool(),this.trailInit(),this.fabrique(),addEventListener("resize",()=>this.size()),new ResizeObserver(()=>this.size()).observe(e),this.size()}tier(){return hp[this.lv]}setLook(){let e=Ra[this.opt.look]||Ra.clair,t=this.fin.uniforms;for(let n of["lift","gam","gain","sh","hi"])t[n].value.fromArray(e[n]);t.sat.value=e.sat,t.con.value=e.con,t.ex.value=1*this.opt.exp,this.bl.strength=.34*this.opt.bloom}size(){let e=this.r.domElement,t=e.clientWidth||1,n=e.clientHeight||1,s=this.tier(),r=Math.min(devicePixelRatio,2)*s.q;this.r.setPixelRatio(r),this.r.setSize(t,n,!1),this.cp.setPixelRatio(r),this.cp.setSize(t,n),this.bl.setSize(t*r/2,n*r/2);let a=Math.floor(t*r),o=Math.floor(n*r);this.fin.uniforms.px.value.set(1/a,1/o),this.aa.uniforms.resolution.value.set(1/a,1/o),this.cam.aspect=t/n,this.cam.updateProjectionMatrix(),this.w=t,this.h=n,this.U.px.value=o*1.54,this.rtS.samples!=s.ms&&(this.rtS.samples=s.ms,this.rtS.dispose()),this.rtS.setSize(a,o);let l=Math.ceil(a/s.vd),c=Math.ceil(o/s.vd);this.rtV.setSize(l,c),this.rtB.setSize(l,c),s.ref&&this.rtM.setSize(Math.round(s.ref*Math.min(2,t/n)),s.ref),this.vm.uniforms.ST.value=s.vs}scenePass(){let e={type:hn};this.rtS=new Dt(4,4,{...e,samples:4,depthTexture:new xr(4,4,Mi)}),this.rtV=new Dt(4,4,{...e,depthBuffer:!1}),this.rtB=this.rtV.clone(),this.rtM=new Dt(4,4,{...e,generateMipmaps:!0,minFilter:fn}),this.mc=new zt,this.refM={value:new Fe},this.refK={value:0};let t="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";this.vm=new tt({depthTest:!1,depthWrite:!1,uniforms:{ST:{value:11},uNT:ls,td:{value:this.rtS.depthTexture},ts:{value:null},sm:{value:new Fe},ip:{value:new Fe},cw:{value:new Fe},cp:{value:Ye()},ld:{value:Ye()},t:this.U.t,red:{value:0},fp:{value:Array.from({length:4},()=>new nt)},fc:{value:Array.from({length:4},()=>Ye(1,.43,.15))},vA:{value:Ye(.8,.9,1)},vM:{value:Ye(.075,.09,.105)},k:{value:1}},vertexShader:t,fragmentShader:`#include <packing>
varying vec2 u;uniform int ST;uniform sampler2D td,ts;uniform mat4 sm,ip,cw;uniform vec3 cp,ld;uniform float t,red,k;uniform vec4 fp[4];uniform vec3 fc[4],vA,vM;${Dr}
float n3(vec3 p){return ns(p.xz+vec2(p.y*.7,-p.y*.4));}
void main(){float z=texture2D(td,u).x;vec4 v=ip*vec4(u*2.-1.,z*2.-1.,1.);vec3 wp=(cw*vec4(v.xyz/v.w,1.)).xyz,rd=wp-cp;float D=length(rd);rd/=D;float L=min(D,30.);
float dt=L/float(ST),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=0.,m=0.;
float c=dot(rd,ld),g=.62,ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.24+.10;
for(int i=0;i<ST;i++){vec3 p=cp+rd*(float(i)+j)*dt;vec4 q=sm*vec4(p,1.);q.xyz/=q.w;float s=0.;if(all(greaterThan(q.xyz,vec3(0.)))&&all(lessThan(q.xyz,vec3(1.))))s=step(q.z-.0015,unpackRGBAToDepth(texture2D(ts,q.xy)));
float de=(.35+1.15*smoothstep(.25,.8,n3(p*.55+vec3(t*.10,-t*.04,t*.06))*.65+n3(p*1.5-vec3(t*.12,0.,0.))*.35))*(.55+.9*exp(-max(p.y,0.)*.28));a+=s*de*dt;m+=de*dt*exp(-max(p.y,0.)*.55);}
vec3 o=mix(vA,vec3(1.,.30,.20),red)*a*ph*.0165;o+=mix(vM,vec3(.12,.035,.025),red)*m*.017;
// halo des feux : int\xE9grale exacte de 1/d\xB2 le long du rayon
for(int i=0;i<4;i++){vec3 w=fp[i].xyz-cp;float b=dot(w,rd),h=sqrt(max(dot(w,w)-b*b,.012));o+=fc[i]*fp[i].w*(atan((D-b)/h)+atan(b/h))/h*.00115;}
gl_FragColor=vec4(o*k,D);}`}),this.bm=new tt({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},p:{value:new me}},vertexShader:t,fragmentShader:"varying vec2 u;uniform sampler2D m;uniform vec2 p;void main(){vec4 c=texture2D(m,u);vec3 s=vec3(0.);float w=0.;for(int i=-4;i<5;i++){vec4 q=texture2D(m,u+p*float(i));float k=exp(-float(i*i)*.11)*max(.001,1.-abs(q.a-c.a)*1.2/(1.+c.a*.12));s+=q.rgb*k;w+=k;}gl_FragColor=vec4(s/w,c.a);}"}),this.cm=new tt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:this.rtS.texture},b:{value:this.rtV.texture},td:{value:this.rtS.depthTexture},ip:this.vm.uniforms.ip,cw:this.vm.uniforms.cw,pv:{value:new Fe},p:{value:new me},ac:{value:[new nt,new nt]},ad:{value:[Ye(),Ye()]},sh:{value:0},rb:{value:new U(.5,.5,0)}},vertexShader:t,fragmentShader:`varying vec2 u;uniform sampler2D a,b,td;uniform mat4 ip,cw,pv;uniform vec2 p;uniform vec4 ac[2];uniform vec3 ad[2],rb;uniform float sh;
void main(){float z=texture2D(td,u).x;vec4 v=ip*vec4(u*2.-1.,z*2.-1.,1.);vec3 vp=v.xyz/v.w;float D=length(vp);vec3 s=vec3(0.);float w=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 o=vec2(x,y);vec4 q=texture2D(b,u+o*p);float k=exp(-dot(o,o)*.6)/(.02+abs(q.a-D)/(1.+D*.1));s+=q.rgb*k;w+=k;}
// vitesse de chaque pixel : cam\xE9ra + d\xE9placement des combattants, puis flou le long de cette vitesse
vec3 wp=(cw*vec4(vp,1.)).xyz;float m=0.;for(int i=0;i<2;i++){float k=ac[i].w*(1.-smoothstep(1.0,1.5,length(wp.xz-ac[i].xy)))*smoothstep(.03,.12,wp.y);wp-=ad[i]*k;m=max(m,k);}
vec4 q=pv*vec4(wp,1.);vec2 ve=(u-(q.xy/q.w*.5+.5))*sh;vec2 rd=(u-rb.xy)*rb.z*(1.-m*.85);ve+=rd;float l=length(ve);ve*=min(l,.05)/max(l,1e-5);
vec3 c=min(texture2D(a,u).rgb,vec3(60.));if(l>.0012){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;float n=1.;for(int i=-4;i<5;i++){if(i==0)continue;vec2 o=ve*(float(i)+j)/8.;c+=min(texture2D(a,u+o).rgb,vec3(30.));n+=1.;}c/=n;}
gl_FragColor=vec4(c+s/w,1.);}`}),this.fq=new os(this.vm);let n=this,s=0;return{enabled:!0,needsSwap:!1,clear:!1,renderToScreen:!1,setSize(){},dispose(){},render(r,a,o){let l=n.tier();r.shadowMap.autoUpdate=!1,n.shadows(r),n.arena&&l.ref&&n.opt.ref>0?(s%l.ev==0&&n.mirror(r),n.refK.value=n.opt.ref):n.refK.value=0,s++,n.allege(0);let c=n.horsChamp(n.cam);r.setRenderTarget(n.rtS),r.clear(),r.render(n.s,n.cam),c.forEach(d=>d.visible=!0);let h=n.vm.uniforms,u=n.rim.shadow;if(u.map&&n.opt.vol>0){h.ts.value=u.map.texture,h.sm.value.copy(u.matrix),h.ip.value.copy(n.cam.projectionMatrixInverse),h.cw.value.copy(n.cam.matrixWorld),h.cp.value.setFromMatrixPosition(n.cam.matrixWorld),h.ld.value.copy(n.rim.position).sub(n.rim.target.position).normalize(),h.red.value=n.fin.uniforms.red.value,h.k.value=n.opt.vol,(n.bra||[]).forEach((f,g)=>h.fp.value[g].set(f.x,f.l.position.y,f.z,f.l.intensity*(f.h??1)));let d=(f,g)=>{n.fq.material=f,r.setRenderTarget(g),n.fq.render(r)};d(n.vm,n.rtV),n.bm.uniforms.m.value=n.rtV.texture,n.bm.uniforms.p.value.set(1/n.rtV.width,0),d(n.bm,n.rtB),n.bm.uniforms.m.value=n.rtB.texture,n.bm.uniforms.p.value.set(0,1/n.rtV.height),d(n.bm,n.rtV)}else r.setRenderTarget(n.rtV),r.clear();n.cm.uniforms.p.value.set(1/n.rtV.width,1/n.rtV.height);{let d=n.cm.uniforms,f=(n._vp||=new Fe).multiplyMatrices(n.cam.projectionMatrix,n.cam.matrixWorldInverse);n.vm.uniforms.ip.value.copy(n.cam.projectionMatrixInverse),n.vm.uniforms.cw.value.copy(n.cam.matrixWorld),(!n._pv||n.cutF)&&(n._pv=f.clone(),n.cutF=!1),d.pv.value.copy(n._pv),d.sh.value=n.calm?0:n.opt.mb*.62*Math.min(1.6,.0167/Math.max(.006,n.rdt||.0167)),d.rb.value.z=n.calm?0:n.rad*n.opt.mb,n._pv.copy(f);for(let g=0;g<2;g++){let x=(n.fig||[])[g];if(!x||!x.userData.lod){d.ac.value[g].set(0,0,0,0);continue}let m=x.userData.pp||=x.position.clone();d.ad.value[g].copy(x.position).sub(m),d.ad.value[g].length()>.8&&d.ad.value[g].set(0,0,0),d.ac.value[g].set(x.position.x,x.position.z,0,1),m.copy(x.position)}}n.fq.material=n.cm,r.setRenderTarget(o),n.fq.render(r)}}}shadows(e){let t=[this.key,this.rim],n=this.fig||[];if(!this.arena)return;if(!this.stS){n.forEach(l=>l.visible=!1),e.shadowMap.needsUpdate=!0,e.setRenderTarget(this.rtV);let o=this.mc;o.position.set(0,-50,0),o.lookAt(0,-90,0),o.updateMatrixWorld(),e.render(this.s,o),n.forEach(l=>l.visible=!0),this.dm=new ma({depthPacking:kh,side:pt}),this.dc=new tt({depthFunc:la,uniforms:{m:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`#include <packing>
varying vec2 u;uniform sampler2D m;void main(){vec4 c=texture2D(m,u);gl_FragColor=c;gl_FragDepth=unpackRGBAToDepth(c);}`}),this.cc=new Pt,this.stS=t.map(l=>{let c=l.shadow.map,h=new Dt(c.width,c.height,{minFilter:Ht,magFilter:Ht,depthBuffer:!1});return this.dc.uniforms.m.value=c.texture,this.fq.material=this.dc,e.setRenderTarget(h),this.fq.render(e),l.shadow.camera.layers.set(1),h})}let s=this.s,r=s.background,a=e.autoClear;e.autoClear=!1,s.overrideMaterial=this.dm,this.lod(0),t.forEach((o,l)=>{this.dc.uniforms.m.value=this.stS[l].texture,this.fq.material=this.dc,e.setRenderTarget(o.shadow.map),this.fq.render(e),e.render(s,o.shadow.camera)}),this.lod(-1),s.overrideMaterial=null,e.autoClear=a}secteurs(){this.amas=[];let e=[];this.deco.updateMatrixWorld(!0),this.deco.traverse(t=>{t.isMesh&&t.userData.sec&&e.push(t)});for(let t of e){let n=t.position,s=t.scale.x,r=this.noRef.includes(t),a=t.parent;for(let o of t.userData.sec){let l=new mt,c=new tn(Ye(o[6],o[7],o[8]),Ye(o[9],o[10],o[11]));for(let u in t.geometry.attributes)l.setAttribute(u,t.geometry.attributes[u]);l.setIndex(t.geometry.index),l.setDrawRange(o[0],o[1]),l.boundingSphere=c.getBoundingSphere(new nn),l.boundingSphere.center.sub(n).divideScalar(s),l.boundingSphere.radius/=s;let h=new $e(l,t.material);h.position.copy(n),h.scale.copy(t.scale),h.castShadow=t.castShadow,h.receiveShadow=t.receiveShadow,h.name=t.name,a.add(h),r&&this.noRef.push(h),this.amas.push({g:l,b:c,q:o,lv:0})}t.removeFromParent()}this.deco.traverse(t=>{let n=t.userData.lot;n&&this.amas.push({g:t.geometry,b:n.b,q:n.s,lv:0})}),this.deco.updateMatrixWorld(!0)}lots(e,t,n,s,r=5){let a=new Ct,o=[],l=Ye(),c=Ye(),h=new Ut;e.computeBoundingSphere();for(let u of n)u.decompose(l,h,c),(o[Math.min(r-1,Math.floor((Math.atan2(l.z,l.x)+Math.PI)/6.2832*r))]||=[]).push(u);for(let u of o){if(!u)continue;let d=new mt;for(let g in e.attributes)d.setAttribute(g,e.attributes[g]);d.setIndex(e.index),s&&d.setDrawRange(s[0],s[1]),d.boundingSphere=e.boundingSphere.clone(),d.boundingSphere.radius+=.25;let f=new bi(d,t,u.length);if(u.forEach((g,x)=>f.setMatrixAt(x,g)),f.computeBoundingSphere(),s){e.computeBoundingBox();let g=new tn,x=new tn;for(let m of u)g.union(x.copy(e.boundingBox).applyMatrix4(m));f.userData.lot={s,b:g}}a.add(f)}return a}allege(e){let t=this.cam.position;for(let n of this.amas||[]){let s=n.q,r=e?2:n.lv=n.b.distanceToPoint(t)>(s[12]||11)+(n.lv?-.5:.5)?1:0;n.g.setDrawRange(s[r*2],s[r*2+1])}}horsChamp(e){let t=this._fr||=new As,n=this._fm||=new Fe,s=this._fb||=new nn(Ye(),3);return t.setFromProjectionMatrix(n.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),(this.fig||[]).filter(r=>!r.visible||(s.center.copy(r.position),s.center.y+=1.5,t.intersectsSphere(s))?!1:(r.visible=!1,!0))}lod(e){for(let t of this.fig||[]){let n=t.userData.lod;n&&(n.mesh.geometry.setIndex(e<0?n.full:n.ix[e]),n.mesh.geometry.setDrawRange(0,n.open?n.sp[e+1]:1/0))}}setFig(e,t,n){let s=[...e,...t].map(r=>r.a.g);n&&s.push(n.g),this.fig=s;for(let r of s)r.userData.l1||(r.userData.l1=1,r.traverse(a=>{a.isMesh&&a.layers.enable(1)}))}mirror(e){let t=this.cam,n=this.mc,s=Ye().setFromMatrixPosition(t.matrixWorld),r=Ye(0,0,-1).applyQuaternion(t.quaternion),a=Ye(0,1,0).applyQuaternion(t.quaternion);n.position.set(s.x,-s.y,s.z),n.up.set(a.x,-a.y,a.z).negate(),n.up.set(-a.x,a.y,-a.z).negate(),n.up.set(a.x,-a.y,a.z),n.lookAt(s.x+r.x,-s.y-r.y,s.z+r.z),n.projectionMatrix.copy(t.projectionMatrix),n.projectionMatrixInverse.copy(t.projectionMatrixInverse),n.updateMatrixWorld(),this.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let o=this.noRef.filter(h=>h.visible);o.forEach(h=>h.visible=!1);let l=this.refK.value;this.refK.value=0,this.lod(1),this.allege(1),n.matrixWorldInverse.copy(n.matrixWorld).invert();let c=this.horsChamp(n);e.setRenderTarget(this.rtM),e.clear(),e.render(this.s,n),c.forEach(h=>h.visible=!0),this.lod(-1),o.forEach(h=>h.visible=!0),this.refK.value=l}tex(e,t,n=!0){let s=document.createElement("canvas");s.width=s.height=e,t(s.getContext("2d"),e);let r=new br(s);return n&&(r.colorSpace=Ft),r.anisotropy=8,r}stat({far:e,neige:t,glace:n,drap:s,champ:r,chair:a,mousse:o,myc:l,...c},h){let u=this.D?.pl0,d=h==="glace"||h==="terre",f=new cn({...c,vertexColors:!h});return f.onBeforeCompile=g=>{g.uniforms.uLM={value:this.lm},g.uniforms.uNT=ls,g.uniforms.uT=this.U.t,g.uniforms.uRed=this.fin.uniforms.red,g.uniforms.uM={value:this.rtM.texture},g.uniforms.uMM=this.refM,g.uniforms.uMk=this.refK,g.uniforms.uPu=this.U.pu,g.uniforms.uW=this.U.w,g.uniforms.uSun={value:this.rim.position.clone().sub(this.rim.target.position).normalize()},g.uniforms.uSc={value:new U().setFromColor(this.rim.color)},g.uniforms.uH={value:Lr.map(m=>Ye(...m))},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;varying vec2 vU;uniform float uT,uPu;uniform vec3 uW;`+(s?"attribute vec2 fl;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv;`+(s?"vec3 wd=normalize(vec3(uW.x,-.9+.12*uW.x,uW.z));float wa=fl.x,wf=uT*(5.5+uW.x*.5)-wa*8.-fl.y;transformed+=wd*wa*2.35+normalize(vec3(-wd.z,0.,wd.x))*(sin(wf)+.45*sin(wf*1.9+1.3))*wa*.34+vec3(0.,sin(wf*.8+.6)*.20*wa,0.);":"")+`
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
`+(l?"float mp=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7,mh=position.y;vec2 ms=vec2(sin(uT*.9+mp),cos(uT*.7+mp*1.3))*.045*mh*mh;float mj=abs(sin(uT*8.5+mp))*uPu*.10;transformed+=(inverse(mat3(instanceMatrix))*vec3(ms.x,mj,ms.y));wq.xyz+=vec3(ms.x,mj,ms.y);":"")+`
vWp=(modelMatrix*wq).xyz;`),s&&(g.vertexShader=g.vertexShader.replace("#include <beginnormal_vertex>","vec3 nd=normalize(vec3(uW.x,-.9,uW.z));float nf=uT*(5.5+uW.x*.5)-fl.x*8.-fl.y;vec3 objectNormal=normalize(vec3(-nd.z,.0,nd.x)+nd*(cos(nf)*.62+cos(nf*1.9+1.3)*.5)*min(1.,fl.x*2.));"));let x=Ke.lights_fragment_begin.replace("i < NUM_DIR_LIGHTS","i < 2").replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );"+(e?`
directLight.color*=.10;`:""));u&&(x=x.replace("i < NUM_POINT_LIGHTS","i < 1")),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;varying vec2 vU;uniform vec3 uSun,uSc,uH[4];uniform float uT,uPu;uniform sampler2D uLM,uM;uniform mat4 uMM;uniform float uRed,uMk;`+Dr).replace("#include <color_fragment>","float mac=fb(vWp.xz*.45+vWp.y*.37);diffuseColor.rgb*=.62+.76*mac;"+(h==="glace"?"vec3 vd=normalize(vWp-cameraPosition);vec2 pu=vMapUv+vd.xz/max(-vd.y,.22)*.030;vec3 dp=texture2D(map,pu*.83+.31).rgb;float cl=smoothstep(.62,.25,texture2D(roughnessMap,vRoughnessMapUv).g);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72+dp*dp*.55,cl);":"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
#ifdef USE_ROUGHNESSMAP
roughnessFactor=mix(.97,roughnessFactor,smoothstep(.45,.95,texelRoughness.r));
#endif
`+(h?(d?"float wt=smoothstep(.52,.16,texelRoughness.g);":"float wt=smoothstep(.47,.60,fb(vWp.xz*.36+4.))*smoothstep(.35,.8,texelRoughness.r);")+"float rW=mix(roughnessFactor,.10+roughnessFactor*.12,wt);roughnessFactor=rW;diffuseColor.rgb*=1.-.42*wt;":"")+"roughnessFactor=max(roughnessFactor,.24);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(h?"normal=normalize(mix(normal,nonPerturbedNormal,wt*.72));":"")+(t?`vec3 nW=inverseTransformDirection(normal,viewMatrix);float sn=${t>1?"1.":`smoothstep(.42,.74,nW.y+(mac-.5)*.55)*${t.toFixed(2)}`};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.57,.66)*(.82+.36*mac),sn);roughnessFactor=mix(roughnessFactor,.80,sn);metalnessFactor*=1.-sn;normal=normalize(mix(normal,nonPerturbedNormal,sn*.5));float gl=ns(vWp.xz*61.+vWp.y*47.);totalEmissiveRadiance+=vec3(.5,.7,1.)*sn*smoothstep(.965,1.,gl)*pow(ns(vWp.xz*23.+cameraPosition.xz*9.),6.)*2.2;`:"")+(n?"vec3 vw=normalize(cameraPosition-vWp),nW=inverseTransformDirection(normal,viewMatrix);float fr=pow(1.-abs(dot(vw,nW)),2.5),bl=pow(max(0.,dot(-vw,uSun)*.5+.5),3.);float ve=fb(vWp.xy*1.6+vWp.z*1.1),fi=smoothstep(.06,.0,abs(ns(vWp.xy*3.1+vWp.zz*2.3)-.5));vec3 gc=mix(vec3(.05,.22,.34),vec3(.42,.78,.95),ve);totalEmissiveRadiance+=gc*vColor.rgb*vColor.rgb*(.55+1.1*fr)*.9+uSc*gc*bl*(.10+.45*fr)*(.5+ve)+vec3(.5,.8,.95)*fi*.10*vColor.rgb;float sn=smoothstep(.55,.85,nW.y+(mac-.5)*.5)*.8;diffuseColor.rgb=mix(diffuseColor.rgb*(.55+.6*ve),vec3(.70,.78,.86),sn);roughnessFactor=mix(roughnessFactor,.8,sn);totalEmissiveRadiance*=1.-.7*sn;":"")+(o?`vec3 nW=inverseTransformDirection(normal,viewMatrix);float mo=smoothstep(.30,.72,nW.y+(mac-.5)*.9)*${o.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.075,.040)*(.6+.9*ns(vWp.xz*19.+vWp.y*13.)),mo);roughnessFactor=mix(roughnessFactor,.95,mo);`:"")+(a?"float fb1=ns(vec2(vU.x*42.,vU.y*3.))*.5+ns(vec2(vU.x*17.+3.,vWp.y*2.))*.5;diffuseColor.rgb*=.55+.75*fb1;totalEmissiveRadiance+=vColor.rgb*vColor.rgb*diffuseColor.rgb*.55;":"")+(r?`float hu=floor(vU.x),an=vU.x-hu,v=vU.y;vec3 hc=uH[int(hu+.01)];float pls=1.+.16*sin(uT*1.15+vWp.x*.6-vWp.z*.5)+uPu*.9;float ff=fwidth(an*52.);float gi=mix(.38+.62*pow(abs(sin(an*163.36)),1.6),.66,smoothstep(.25,.9,ff));
if(v>1.025){float w=(v-1.04)/.96;totalEmissiveRadiance+=hc*gi*mix(1.0,2.2,w)*1.9*pls*(.75+.5*ns(vec2(an*60.,w*3.)));diffuseColor.rgb=hc*.25+.10;}
else{float tt=fb(vWp.xz*2.1+vWp.y*1.3),sp=0.;{vec2 q=vec2(cos(an*6.545),sin(an*6.545))*v*(5.5+hu)+hu*7.,ci=floor(q-.5);for(int a=0;a<2;a++)for(int b=0;b<2;b++){vec2 c=ci+vec2(a,b);float h1=texture2D(uNT,(c+.5)/256.).r,h2=texture2D(uNT,(c+37.5)/256.).g;vec2 e=q-c-.5-(vec2(h1,h2)-.5)*.5;float rr=(.10+.22*h2*h2)*step(.28,h1);sp=max(sp,smoothstep(rr,rr*.72,length(e)+(tt-.5)*.16)*step(.05,rr));}sp*=smoothstep(1.,.86,v);}float rd=ns(vec2(an*90.,v*3.));diffuseColor.rgb=mix(mix(vec3(.10,.045,.070),hc*.16+.02,.45),hc*.30+.10,sp)*(.55+.8*tt)*(.75+.5*rd);roughnessFactor=mix(.34,.6,sp);
totalEmissiveRadiance+=hc*(pow(v,9.)*1.0*(.6+.8*rd)+sp*1.15*(.6+.8*tt)+.035)*pls;}`:"")).replace("#include <lights_fragment_begin>",x).replace("#include <lights_fragment_maps>",(h?"vec3 lm=texture2D(uLM,vec2(vWp.x/34.+.5,vWp.z/34.+.5)).rgb;":"vec3 lm=vColor.rgb;")+`lm=lm*lm*${H_}.;lm=mix(lm,lm*vec3(1.25,.62,.55),uRed);lm*=${(G_*(this.D?.ind||1)).toFixed(3)};irradiance+=lm*PI;
#if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*clamp(dot(lm,vec3(1.9)),.05,1.2);
${h?"if(uMk>0.){vec3 nw=inverseTransformDirection(normal,viewMatrix);vec4 q=uMM*vec4(vWp,1.);vec2 ruv=q.xy/q.w+nw.xz*vec2(.055,.09);float ro=rW;vec3 rf=min(textureLod(uM,clamp(ruv,.002,.998),ro*7.-1.2).rgb,vec3(14.));radiance=mix(radiance,rf*mix(2.4,4.6,wt),smoothstep(.86,.30,ro)*min(uMk,1.)*smoothstep(16.,9.,length(vWp.xz)))*mix(1.,max(uMk,1.),smoothstep(.86,.3,ro));}":""}
#endif`)},f.customProgramCacheKey=()=>["st",h,e,t,n,s,r,a,o,l,u,this.id].join(),f}async build(e,t){let n=Ii[t],s=[],r=async(m,p)=>{let y=new Vt(await W_(e[m]));return s.push(y),y.flipY=!1,p&&(y.colorSpace=Ft),y.wrapS=y.wrapT=ni,y.anisotropy=8,y.needsUpdate=!0,y},[a,o]=await Promise.all([r(n.lm),r(n.ciel)]);this.enCours=!0,this.vide(),this.D=n,this.id=t;let l=this.s,c=this.deco=new Ct;l.add(c),this.objs=s,this.noRef=[this.d],this.vie=[],this.mists=[],this.lm=a,a.wrapS=a.wrapT=Ln,o.wrapT=Ln,o.generateMipmaps=!1,o.minFilter=$t,l.fog.color.setRGB(...n.fog.slice(0,3)),l.fog.density=n.fog[3];for(let m of["key","rim","rim2"])this[m].color.setRGB(...n[m].slice(0,3)),this[m].intensity=n[m][3];let h=this.vm.uniforms;h.vA.value.set(...n.vA),h.vM.value.set(...n.vM),this.d.visible=!!n.dust,this.U.w.value=Ye(0,0,0),this.sky=new $e(new Tr(120,48,32),new tt({side:en,depthWrite:!1,fog:!1,uniforms:{m:{value:o},cg:{value:new me(...n.cg)},t:this.U.t,red:this.fin.uniforms.red},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform sampler2D m;uniform float red;uniform vec2 cg;void main(){vec3 d=normalize(p);float v=acos(d.y)/3.14159265;float u=atan(d.x,-d.z)/6.2831853+.5;vec3 c=textureLod(m,vec2(u,min(v/.6006,.999)),0.).rgb;c=c*c*2.2;c=pow(c,vec3(cg.x))*cg.y;c=mix(c,c*vec3(1.5,.42,.32),red);gl_FragColor=vec4(c,1.);}"})),c.add(this.sky),this.sky.frustumCulled=!1,this.bra=[],t=="sanct"?await this.sanct(e,r):t=="mont"?(await op(this,e,r,n),this.fires(n.br,[]),this.mist([[0,2,-19,44,9,.75,.03],[-18,2.5,0,34,9,.7,.035],[18,2.5,0,34,9,.7,.035],[0,4,-34,60,15,.8,.02],[1,.7,-6,16,1.8,.42,.12]])):(await lp(this,e,r,n),this.lueurs(n.ch),this.mist([[0,2,-17,40,7,.62,.008],[-16,2,0,30,7,.6,.01],[16,2,0,30,7,.6,-.01],[0,4,-30,50,12,.7,-.006],[0,.5,-6,15,1.3,.5,.02]])),this.noRef.push(...this.mists),t!="champi"?this.arena.traverse(p=>{p.name.startsWith("floor")&&this.noRef.push(p)}):this.arena.traverse(m=>{m.name.startsWith("floor")&&this.noRef.push(m)}),this.secteurs();let u=new pa(256,{type:hn,generateMipmaps:!0,minFilter:fn}),d=new da(.3,200,u);d.position.set(0,1.7,0);let f=[this.fm,this.d,this.sp,this.tm,...this.noRef,...this.fig||[]].filter(m=>m?.visible&&!m.name?.startsWith("floor"));f.forEach(m=>m.visible=!1),l.environment=null,this.U.t.value||=1;let g=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,d.update(this.r,l),this.r.shadowMap.autoUpdate=g,f.forEach(m=>m.visible=!0);let x=new gr(this.r);this.envRT=x.fromCubemap(u.texture),l.environment=this.envRT.texture,l.environmentIntensity=n.env,u.dispose(),x.dispose(),this.encombre(),this.neufs||this.chauffe(),this.enCours=!1,this.cutF=!0}encombre(){let a=this.occ=new Uint8Array(470400),o=Ye(),l=Ye(),c=Ye(),h=new Fe;this.deco.updateMatrixWorld(!0);let u=(d,f,g)=>{let x=Math.floor((d+14)/.2),m=Math.floor((f-.3)/.2),p=Math.floor((g+14)/.2);x>=0&&p>=0&&m>=0&&x<140&&p<140&&m<24&&(a[(m*140+p)*140+x]=1)};this.deco.traverse(d=>{if(!d.isMesh||!d.visible||!d.geometry||[d.material].flat().some(M=>!M||M.transparent||M.depthWrite===!1||M.isShaderMaterial))return;let f=d.geometry.attributes.position,g=d.geometry.index,x=d.geometry.drawRange,m=x.start,p=Math.min(g?g.count:f.count,x.start+x.count),y=new Float32Array(f.count*3);for(let M=0,v=d.isInstancedMesh?d.count:1;M<v;M++){if(h.copy(d.matrixWorld),d.isInstancedMesh){let w=new Fe;d.getMatrixAt(M,w),h.multiply(w)}let R=new Uint8Array(f.count);for(let w=m;w<p;w++){let T=g?g.getX(w):w;R[T]||(R[T]=1,o.fromBufferAttribute(f,T).applyMatrix4(h),y[T*3]=o.x,y[T*3+1]=o.y,y[T*3+2]=o.z)}for(let w=m;w<p;w+=3){let T=(g?g.getX(w):w)*3,E=(g?g.getX(w+1):w+1)*3,b=(g?g.getX(w+2):w+2)*3,_=y[T],P=y[E],N=y[b],F=y[T+2],q=y[E+2],j=y[b+2],B=y[T+1],K=y[E+1],L=y[b+1];if(Math.max(B,K,L)<.3||Math.min(B,K,L)>.3+24*.2||Math.min(_,P,N)>14||Math.max(_,P,N)<-14||Math.min(F,q,j)>14||Math.max(F,q,j)<-14)continue;let H=Math.min(60,Math.ceil(Math.max(Math.hypot(P-_,K-B,q-F),Math.hypot(N-_,L-B,j-F),Math.hypot(N-P,L-K,j-q))/(.2*.8)))||1;for(let V=0;V<=H;V++)for(let ne=0;ne<=H-V;ne++){let Me=V/H,be=ne/H,Z=1-Me-be;u(_*Z+P*Me+N*be,B*Z+K*Me+L*be,F*Z+q*Me+j*be)}}}});for(let[d,f]of this.D.br||[])for(let g=-.7;g<=.7;g+=.15)for(let x=-.7;x<=.7;x+=.15)if(g*g+x*x<.5)for(let m=.35;m<3;m+=.19)u(d+g,m,x-f)}plein(e,t,n){let s=(e+14)/.2|0,r=Math.floor((t-.3)/.2),a=(n+14)/.2|0;return e>-14&&n>-14&&s<140&&a<140&&r>=0&&r<24&&this.occ[(r*140+a)*140+s]}libre(e,t){if(this.plein(e.x,e.y,e.z)||this.plein(e.x+.3,e.y,e.z)||this.plein(e.x-.3,e.y,e.z)||this.plein(e.x,e.y,e.z+.3)||this.plein(e.x,e.y,e.z-.3))return!1;for(let s of t){let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a)||1;if(o<1)return!1;let l=-a/o*s.r,c=r/o*s.r;for(let h=0;h<4;h++){let u=r+(h==2?l:h==3?-l:0),d=s.h*[.88,.4,.6,.6][h]-e.y,f=a+(h==2?c:h==3?-c:0),g=Math.ceil(o/.14),x=g-Math.ceil(.5/o*g);for(let m=2;m<x;m++){let p=m/g;if(this.plein(e.x+u*p,e.y+d*p,e.z+f*p))return!1}}}return!0}degager(e){let t=this.suj;if(!this.occ||!t?.length)return this.ev0=null,e;let n=this.pT,s=this.lT;if(this.libre(n,t))return this.ev0=null,e;let r=n.x-s.x,a=n.z-s.z,o=Ye(),l=null,c=1e9;for(let u of[1,.88,.76,.64,.52,.42,.33])for(let d of[0,.18,-.18,.36,-.36,.55,-.55,.8,-.8,1.1,-1.1])for(let f of[0,.5,1.1,1.8]){let g=(1-u)*1.3+Math.abs(d)*.9+f*.35+(this.ev0&&this.ev0.s==u&&this.ev0.a==d&&this.ev0.y==f?-.25:0);if(g>=c)continue;let x=Math.cos(d),m=Math.sin(d);o.set(s.x+(r*x-a*m)*u,s.y+(n.y-s.y)*u+f,s.z+(r*m+a*x)*u),o.y>.22&&this.libre(o,t)&&(c=g,l={s:u,a:d,y:f,p:o.clone()})}if(!l)return e;this.ev0=l,n.copy(l.p);let h=this.w<this.h?1.42:1;return Math.min(76/h,Math.atan(Math.tan(e*h*Math.PI/360)/l.s)*360/Math.PI/h)}vide(){if(this.deco){this.s.remove(this.deco),this.deco.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.dispose();(e.isInstancedMesh||e.isLight)&&e.dispose?.()}),this.objs.forEach(e=>e.dispose()),this.envRT?.dispose(),this.stS?.forEach(e=>e.dispose()),this.stS=null;for(let e of[this.key,this.rim])e.shadow.camera.layers.set(0);this.arena=this.fm=this.sky=null,this.far=null,this.onGlace=this.onGlace}}async sanct(e,t){let[n,s,r,a,o]=await Promise.all([t("rouille_a.jpg",1),t("rouille_n.jpg"),t("rouille_r.jpg"),t("tissu_n.jpg"),t("tissu_r.jpg")]),[l,c,h,u,d,f]=await Promise.all([t("pierre_a.jpg",1),t("pierre_n.jpg"),t("pierre_r.jpg"),t("dalle_a.jpg",1),t("dalle_n.jpg"),t("dalle_r.jpg")]),g=(await new zn().parseAsync(await e["arena.glb"].arrayBuffer(),"")).scene,x={};g.traverse(M=>{M.isMesh&&(x[M.name.split(".")[0]]=M)});let m=this.cloth();this.objs.push(m);let p=M=>new me(M,M),y={stone:this.stat({map:l,normalMap:c,roughnessMap:h,aoMap:h,metalness:0,normalScale:p(1.25)}),floor:this.stat({map:u,normalMap:d,roughnessMap:f,metalness:0,normalScale:p(.85),envMapIntensity:1.5},!0),iron:this.stat({map:n,color:11577504,normalMap:s,roughnessMap:r,metalnessMap:r,aoMap:r,roughness:1,metalness:1}),wax:this.stat({color:13218954,roughness:.5,emissive:16742954,emissiveIntensity:.14}),banner:this.stat({map:m,normalMap:(a.repeat.set(3,9),a),roughnessMap:(o.repeat.set(3,9),o),normalScale:p(.8),alphaTest:.5,roughness:1,side:pt})};for(let M in x){let v=x[M];v.material=y[M],v.receiveShadow=!0,v.castShadow=M!="floor",v.updateMatrixWorld(!0)}g.updateMatrixWorld(!0),this.deco.add(g),this.arena=g,await this.kit(e,y,this.stat({map:n,normalMap:s,roughnessMap:r,metalnessMap:r,roughness:.9,metalness:1})),this.fires(cp.br,cp.fl,1),this.mist([[0,3,-17,40,9,.75,.01],[-17,3,0,30,9,.7,.012],[17,3,0,30,9,.7,-.012],[30,5,0,46,13,.7,.008],[0,5,-32,50,13,.7,-.007],[1,.6,-5.4,13,1.5,.4,.03]]),this.noRef.push(this.gnd,...this.sw,...this.det)}lueurs(e){[e[0],e.find(n=>n[3]==1&&Math.hypot(n[0],n[1])<15),e.find(n=>n[3]==3&&n[0]>0),e.find(n=>n[3]==0&&n[0]<-8&&n[1]<0)].forEach(([n,s,r,a,o],l)=>{let c=new Ri(new _e().setRGB(...Lr[a]),1,26,1.5),h=Math.max(0,1-7.6/Math.hypot(n,s));c.position.set(n*(1-h),Math.min(r,3.4),-s*(1-h)),this.deco.add(c),this.bra.push({x:c.position.x,z:c.position.z,l:c,i:[34,30,26,24][l],h:.32,m:1}),this.vm.uniforms.fc.value[l].set(...Lr[a])})}cloth(){return this.tex(1024,(e,t)=>{let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#4a1210"),n.addColorStop(.6,"#3a0e0d"),n.addColorStop(1,"#1d0a08"),e.fillStyle=n,e.fillRect(0,0,t,t);for(let s=0;s<2600;s++)e.fillStyle=`rgba(${Math.random()>.6?"120,50,34":"8,4,4"},${Math.random()*.1})`,e.fillRect(Math.random()*t,Math.random()*t,2+Math.random()*3,20+Math.random()*180);for(let s=0;s<90;s++){let r=20+Math.random()*110,a=Math.random()*t,o=Math.random()*t,l=e.createRadialGradient(a,o,0,a,o,r);l.addColorStop(0,"rgba(10,6,5,.35)"),l.addColorStop(1,"rgba(10,6,5,0)"),e.fillStyle=l,e.fillRect(a-r,o-r,2*r,2*r)}e.strokeStyle="#a8895a",e.lineCap="square",e.lineWidth=16,e.strokeRect(46,-40,t-92,t+200),e.lineWidth=5,e.strokeRect(74,-40,t-148,t+200),e.translate(t/2,t*.42),e.scale(1,.3),e.lineWidth=26;for(let s=0;s<2;s++)e.save(),e.rotate(s*Math.PI/4),e.strokeRect(-150,-150,300,300),e.restore();e.beginPath(),e.moveTo(0,-330),e.lineTo(0,330),e.moveTo(-90,210),e.lineTo(90,210),e.moveTo(-130,-240),e.quadraticCurveTo(0,-140,130,-240),e.stroke(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop";for(let s=0;s<1500;s++)e.fillStyle=`rgba(20,8,7,${Math.random()*.3})`,e.fillRect(Math.random()*t,Math.random()*t,3,10+Math.random()*60);e.globalCompositeOperation="destination-out",e.fillStyle="#000";for(let s=0;s<t;s+=14){let r=30+Math.random()*70+60*Math.abs(Math.sin(s*.011))+(Math.random()>.85?140:0);e.beginPath(),e.moveTo(s-9,t),e.lineTo(s+7,t-r),e.lineTo(s+23,t),e.fill()}for(let s=0;s<7;s++){e.beginPath();let r=Math.random()*t,a=t*(.45+Math.random()*.5);for(let o=0;o<9;o++){let l=o*.7,c=8+Math.random()*26;e.lineTo(r+Math.cos(l)*c,a+Math.sin(l)*c*.5)}e.fill()}})}fires(e,t,n){this.vm.uniforms.fc.value.forEach(c=>c.set(...this.D.hal));let s=[...this.far||[]];for(let[c,h,u]of t)s.push([c,u,-h,.055+Math.random()*.02,.17]);this.bra=e.map(([c,h])=>{for(let d=0;d<5;d++){let f=d*1.26;s.push([c+Math.cos(f)*.2,1.28,-h+Math.sin(f)*.2,.34,.95+Math.random()*.35])}s.push([c,1.3,-h,.5,1.5]);let u=new Ri(new _e().setRGB(1,.42,.14),34,14,2);return u.position.set(c,1.95,-h),this.deco.add(u),{x:c,z:-h,l:u,i:34}});let r=new Ri(n?new _e().setRGB(1,.5,.2):new _e().setRGB(.45,.75,1),16,n?11:16,2);r.position.set(0,2.5,-9.6),this.deco.add(r),this.bra.push({x:0,z:-9.6,l:r,c:1,i:22,h:n?.5:0});let a=new Ar,o=new ln(1,1).translate(0,.5,0);a.index=o.index,a.attributes.position=o.attributes.position,a.attributes.uv=o.attributes.uv,a.setAttribute("i",new Un(new Float32Array(s.flatMap(c=>[c[0],c[1],c[2],Math.random()*50])),4)),a.setAttribute("k",new Un(new Float32Array(s.flatMap(c=>[c[3],c[4]])),2)),a.instanceCount=s.length;let l=new $e(a,new tt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uNT:ls,t:this.U.t,w:this.U.w},vertexShader:"uniform vec3 w;attribute vec4 i;attribute vec2 k;varying vec2 u;varying float s,b;uniform float t;void main(){u=uv;s=i.w;b=smoothstep(.1,.4,k.x);vec3 c=normalize(vec3(cameraPosition.x-i.x,0.,cameraPosition.z-i.z));vec3 r=vec3(c.z,0.,-c.x);vec3 p=i.xyz+r*position.x*k.x*2.+vec3(0.,position.y*k.y,0.)+r*sin(t*3.+s*7.)*uv.y*uv.y*k.x*.35+vec3(w.x,0.,w.z)*uv.y*uv.y*k.y*.085;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;varying float s,b;uniform float t;"+Dr+"void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float n=fb(vec2(p.x*1.6+s,p.y*2.2-t*1.9+s*3.));float w=mix(.62,.0,pow(p.y,mix(1.1,.75,b)))*(1.-.5*pow(1.-p.y,6.));float x=abs(p.x+(n-.5)*mix(.25,1.1,b)*p.y);w=max(w,.004);float f=smoothstep(w,w*.15,x)*smoothstep(1.,.8,p.y)*smoothstep(0.,.07,p.y);f*=mix(1.,smoothstep(.12,.55,n+.45-p.y*.6),b);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.62,.2),smoothstep(.15,.9,f));c=mix(c,vec3(1.,.9,.62),smoothstep(.7,1.,f)*(1.-p.y));gl_FragColor=vec4(c*f*mix(4.5,3.1,b),f);}"}));l.frustumCulled=!1,this.deco.add(l),this.fm=l}mist(e){let t=this.D.mist,n=(s,r,a,o,l,c,h)=>{let u=new $e(new ln(o,l),new tt({transparent:!0,depthWrite:!1,uniforms:{uNT:ls,t:this.U.t,o:{value:c},s:{value:We(0,40)},v:{value:h},red:this.fin.uniforms.red,mc:{value:Ye(...t)}},vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float d;uniform float t,o,s,v,red;uniform vec3 mc;"+Dr+"void main(){vec2 e=smoothstep(vec2(0.),vec2(.3,.35),u)*smoothstep(vec2(1.),vec2(.7,.45),u);float n=fb(u*vec2(3.2,1.6)+vec2(t*v+s,s));float a=e.x*e.y*smoothstep(.28,.8,n)*o*smoothstep(1.5,6.,d);gl_FragColor=vec4(mix(mc,vec3(.14,.045,.032),red),a);}"}));u.position.set(s,r,a),u.onBeforeRender=(d,f,g)=>{u.rotation.y=Math.atan2(g.position.x-u.position.x,g.position.z-u.position.z)},u.renderOrder=2,this.deco.add(u),this.mists.push(u)};e.forEach(s=>n(...s))}async kit(e,t,n){let s=(await new zn().parseAsync(await e["kit.glb"].arrayBuffer(),"")).scene,r={};s.updateMatrixWorld(!0),s.traverse(_=>{if(!_.isMesh)return;let P=_.geometry.clone(),N=Ye();for(let F of["position","normal"]){let q=P.attributes[F],j=new Float32Array(q.count*3);for(let B=0;B<q.count;B++)N.fromBufferAttribute(q,B),F=="position"?N.applyMatrix4(_.matrixWorld):N.transformDirection(_.matrixWorld),j.set([N.x,N.y,N.z],B*3);P.setAttribute(F,new ht(j,3))}P.sec=_.userData.sec?.[0],r[_.name.split(".")[0]]=P});let a=77,o=(_=0,P=1)=>_+(a=a*16807%2147483647)/2147483647*(P-_),l=new yt,c=(_,P,N,F)=>{let q=this.lots(r[_],N,P.map(([j,B,K,L=0,H=1,V=0,ne=0])=>(l.position.set(j,B,K),l.rotation.set(V,L,ne,"YXZ"),l.scale.setScalar(H),l.updateMatrix(),l.matrix.clone())),r[_].sec);return q.children.forEach(j=>{j.castShadow=!!F,j.receiveShadow=!!F}),this.deco.add(q),q},h=this.stat({map:t.stone.map,normalMap:t.stone.normalMap,roughness:.95,metalness:0,far:1}),u=[],d=[],f=(_,P,N)=>(o()>.36?u:d).push([_,o(-.35,0),P,N,1,o(-.012,.012),o(-.012,.012)]);for(let _ of[-1,1])for(let P=0;P<11;P++)f(17+P*5.5,_*8.5,0),f(-17-P*5.5,_*8.5,Math.PI),f(_*10.5,-18-P*5.5,Math.PI/2);for(let _=0;_<9;_++)for(let P of[-1,1])f(P*(17+_*5.5),-21,P>0?0:Math.PI),f(P*(22+_*5.5),-35,P>0?0:Math.PI),_<6&&f(P*(20+_*5.5),21,P>0?0:Math.PI);c("travee",u,h),c("travee2",d,h);let g=[];for(let _=0;_<38;_++){let P=o(0,6.28),N=o(52,88);Math.abs(Math.cos(P))<.2&&Math.sin(P)<0||g.push([Math.cos(P)*N,-1,Math.sin(P)*N,o(0,6),o(.8,1.5)])}c("tour",g,h);let x=(_,P)=>(P<-3.6||Math.abs(_)>7.2&&P<2.4)&&!(Math.abs(_)<1.6&&P<-7),m=[],p=[],y=0;for(;y<120;){let _=o(-3.3,.16),P=o(4.8,11.6),N=Math.cos(_)*P,F=Math.sin(_)*P;x(N,F)&&((y%3?m:p).push([N,o(-.34,-.12),F,o(0,6.28),o(.92,1.2),o(-.3,.3),o(-.3,.3)]),y++)}let M=[];for(let _=0;_<130;_++){let P=o(0,6.28),N=o(15,36),F=Math.cos(P)*N,q=Math.sin(P)*N;M.push([F,o(-.3,-.1),q,o(0,6.28),o(1,1.35),o(-.3,.3),o(-.3,.3)])}c("epee",m,n,!0),c("epee2",p,n,!0),this.sw=[c("epee",M,h)];let v=[],R=[];for(let _=0;_<420;_++){let P=o(0,6.28),N=o(14,60);v.push([Math.cos(P)*N,o(-.15,.1),Math.sin(P)*N,o(0,6),o(.2,1.3),o(0,6)])}for(let _=0;_<380;_++){let P=o(0,6.28),N=o(4.4,17),F=Math.cos(P)*N,q=Math.sin(P)*N;R.push([F,0,q,o(0,6),o(.08,N>7?.5:.2),o(0,6)])}let w=c("roc2",R,t.stone);w.children.forEach(_=>_.receiveShadow=!0),this.det=[w,c("roc2",v.map(_=>[_[0],_[1],_[2],_[3],_[4]*2.6,_[5]]),h)];let T=[];for(let _=0;_<90;_++){let P=o(0,6.28),N=o(15.5,44);T.push([Math.cos(P)*N,o(-.25,0),Math.sin(P)*N,Math.atan2(-Math.cos(P),-Math.sin(P))+o(-.5,.5),o(.9,1.5),o(-.14,.14),o(-.16,.16)])}this.det.push(c("stele",T,h)),this.far=T.filter((_,P)=>P%2).flatMap(_=>[0,1,2].map(P=>[_[0]+o(-.6,.6),o(.12,.4),_[2]+o(-.6,.6),.07,.26])),this.gnd=new $e(new Cs(16.6,110,64,1),t.stone.clone()),this.gnd.material=new cn({map:t.floor.map,normalMap:t.floor.normalMap,roughness:.95,color:5591887,envMapIntensity:.25}),this.gnd.rotation.x=-Math.PI/2,this.gnd.position.y=-.03;let E=this.gnd.geometry.attributes.uv,b=this.gnd.geometry.attributes.position;for(let _=0;_<E.count;_++)E.setXY(_,b.getX(_)/5.2,-b.getY(_)/5.2);this.deco.add(this.gnd),this.inst=u.length+d.length+g.length+m.length+p.length+M.length+v.length+R.length+T.length+this.far.length}glow(){return this._g??=this.tex(64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}dust(){let t=new Float32Array(1260);for(let s=0;s<420;s++)t[s*3]=We(-10,10),t[s*3+1]=We(0,7),t[s*3+2]=We(-10,7);let n=new mt;n.setAttribute("position",new ht(t,3)),this.d=new Si(n,new Qi({size:.045,map:this.glow(),color:5591886,transparent:!0,depthWrite:!1,opacity:.8})),this.d.frustumCulled=!1,this.s.add(this.d)}pool(){let e=this.N=700;this.pp=new Float32Array(e*3).fill(-99),this.pc=new Float32Array(e*3),this.pv=Array.from({length:e},()=>({l:0})),this.pi=0;let t=this.pg=new mt;t.setAttribute("position",new ht(this.pp,3)),t.setAttribute("color",new ht(this.pc,3)),this.sp=new Si(t,new Qi({size:.075,map:this.glow(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Lt})),this.sp.frustumCulled=!1,this.s.add(this.sp)}trailInit(){let e=this.tn=40,t=this.tg=new mt;t.setAttribute("position",new ht(new Float32Array(e*6),3));let n=new Float32Array(e*4),s=[];for(let r=0;r<e;r++)n.set([0,r/(e-1),1,r/(e-1)],r*4),r<e-1&&s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);t.setAttribute("uv",new ht(n,2)),t.setIndex(s),this.tl=[],this.ta=0,this.tm=new $e(t,new tt({transparent:!0,depthWrite:!1,side:pt,blending:Lt,uniforms:{uNT:ls,a:{value:0},c:{value:new _e(1,.3,.18)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float a;uniform vec3 c;"+Dr+"void main(){float e=pow(u.x,2.4)*smoothstep(1.,.9,u.x)*smoothstep(0.,.12,u.y)*smoothstep(1.,.9,u.y);float s=.55+.6*ns(vec2(u.x*26.,u.y*2.5));gl_FragColor=vec4((c*e*s*.55+vec3(1.,.9,.8)*pow(u.x,9.)*smoothstep(1.,.9,u.x)*smoothstep(1.,.9,u.y)*.3)*pow(u.y,1.8)*a,1.);}"})),this.tm.frustumCulled=!1,this.s.add(this.tm)}add(e,t){this.ta<.2&&(this.tl=[]);let n=this.tl;for(n.push([e,t]);n.length>this.tn;)n.shift();this.ta=1;let s=this.tg.attributes.position;for(let r=0;r<this.tn;r++){let a=n[Math.max(0,n.length-this.tn+r)];s.setXYZ(r*2,a[0].x,a[0].y,a[0].z),s.setXYZ(r*2+1,a[1].x,a[1].y,a[1].z)}s.needsUpdate=!0}fabrique(){let e={transparent:!0,blending:Lt,depthWrite:!1},t=()=>this._ck||=this.tex(512,(n,s)=>{n.translate(s/2,s/2),n.strokeStyle="#fff",n.lineCap="round";let r=(a,o,l,c,h)=>{if(!(c<6||h<.5)){n.lineWidth=h,n.beginPath(),n.moveTo(a,o);for(let u=0;u<4;u++)if(l+=We(-.45,.45),a+=Math.cos(l)*c/4,o+=Math.sin(l)*c/4,n.lineTo(a,o),Math.random()<.4){let d=a,f=o,g=l+(Math.random()>.5?.8:-.8);n.stroke(),r(d,f,g,c*.45,h*.55),n.lineWidth=h,n.beginPath(),n.moveTo(d,f)}n.stroke(),r(a,o,l,c*.6,h*.6)}};for(let a=0;a<9;a++)r(0,0,a*.7+We(-.2,.2),We(70,120),We(4,8))},!1);this.moules={lueur:()=>new ga(new _r({map:this.glow(),...e})),fumee:()=>new ga(new _r({map:this._sm??=this.tex(128,(n,s)=>{for(let r=0;r<26;r++){let a=Math.random()*6.28,o=Math.random()*34,l=64+Math.cos(a)*o,c=64+Math.sin(a)*o,h=12+Math.random()*20,u=n.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(255,255,255,.16)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(0,0,s,s)}}),color:2039067,transparent:!0,depthWrite:!1})),onde:()=>new $e(this._pg||=new ln(2,2),new tt({transparent:!0,blending:Lt,side:pt,depthWrite:!1,uniforms:{uNT:ls,c:{value:new _e},a:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float a;"+Dr+"void main(){float r=length(u);float n=fb(vec2(atan(u.y,u.x)*4.,r*3.));float e=smoothstep(.55,.95,r)*smoothstep(1.,.95,r);gl_FragColor=vec4(c*e*(.4+n*1.4)*a*2.2,1.);}"})),trait:()=>new $e(this._sg||=new ln(1,1),new Pt({...e,side:pt})),eclat:()=>new $e(this._rg||=(()=>{let n=new wr(1,2),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),h=1+.16*Math.sin(o*5+l*3)+.12*Math.sin(c*6-o*4);s.setXYZ(a,o*h,l*h*.82,c*h)}let r=n.toNonIndexed();return r.computeVertexNormals(),r})(),this._dm||=new cn({color:6972506,roughness:.95})),fissure:()=>new $e(this._sg||=new ln(1,1),new Pt({color:525829,alphaMap:t(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),braise:()=>new $e(this._sg||=new ln(1,1),new Pt({color:new _e(5,1.2,.25),map:t(),...e})),anneau:()=>new $e(this._ag||=new Cs(.93,1,48),new Pt({color:16769704,transparent:!0,side:pt,depthTest:!1}))}}prends(e){let t=this.res||={},s=(t[e]||=[]).pop();return s||(s=this.moules[e](),s.userData.res=e,this.s.add(s)),s.visible=!0,s}rends(...e){for(let t of e)(t.visible||t.userData.neuf)&&(t.visible=!1,t.userData.neuf=0,this.res[t.userData.res].push(t))}chauffe(){let e={lueur:12,fumee:44,onde:6,trait:28,fissure:2,braise:2,eclat:11,rune:6,bille:4,colonne:2,anneau:2},t=[];for(let n in e)for(let s=(this.res?.[n]||[]).length;s<e[n];s++)t.push(n);this.neufs=t.map(n=>{let s=this.moules[n]();return s.userData.res=n,s.userData.neuf=1,s.position.set(0,-40,0),s.scale.setScalar(.001),s.frustumCulled=!1,this.res||={},this.res[n]||=[],this.s.add(s),s}),this.neufT=3}burst(e,t,n=24,s=4,r=1,a=6,o=.6){let l=new _e(t).multiplyScalar(5);for(let c=0;c<n;c++){let h=this.pi++%this.N,u=this.pv[h],d=Math.random()*6.28,f=We(-.6,1),g=Math.sqrt(1-f*f)*s*We(.2,1.2),x=u.v||=[0,0,0];x[0]=Math.cos(d)*g,x[1]=f*s*We(.3,1)+r,x[2]=Math.sin(d)*g,u.l=u.m=o*We(.4,1.4),u.g=a,u.c=l,this.pp.set([e.x,e.y,e.z],h*3)}}light(e,t,n=40){this.pt.position.copy(e),this.pt.color.set(t),this.pt.intensity=Math.min(n,30)*.8}sprite(e,t){let n=this.prends("lueur"),s=n.material;return s.color.set(e).multiplyScalar(3),s.opacity=1,s.rotation=0,n.scale.setScalar(t),n}puff(e,t=7,n=1){for(let s=0;s<t;s++){let r=this.prends("fumee"),a=Math.random()*6.28,o=Ye(Math.cos(a)*We(.4,1.3),We(.1,.7),Math.sin(a)*We(.4,1.3)).multiplyScalar(n),l=e.clone();r.material.rotation=We(0,6),r.material.opacity=0,this.fx.push({t:0,d:We(.8,1.6),f:c=>{let h=1-(1-c)**3;r.position.copy(l).addScaledVector(o,h),r.scale.setScalar(n*(.4+h*1.7)),r.material.opacity=(1-c)*.7,r.material.rotation+=.003},e:()=>this.rends(r)})}}shoot(e,t,n,s,r=.5,a=.9){let o=this.sprite(n,a),l=this.sprite(16777215,a*.45);this.fx.push({t:0,d:s/1e3,f:c=>{o.position.lerpVectors(e,t,c),o.position.y+=Math.sin(c*Math.PI)*r,l.position.copy(o.position),this.light(o.position,n,16),this.burst(o.position,n,2,.7,0,0,.4)},e:()=>this.rends(o,l)})}bolt(e,t,n){let s=[];for(let a=0;a<=12;a++){let o=e.clone().lerp(t,a/12);a%12&&o.add(Ye(We(-.25,.25),We(-.25,.25),We(-.25,.25))),s.push(o)}let r=new $e(new jo(new _a(s,!1,"catmullrom",.1),40,.03,5),new Pt({color:new _e(n).multiplyScalar(6),transparent:!0,blending:Lt}));this.s.add(r),this.light(t,n,60),this.fx.push({t:0,d:.28,f:a=>r.material.opacity=1-a,e:()=>{this.s.remove(r),r.geometry.dispose()}})}wave(e,t,n=3,s=.5,r=!0){let a=this.prends("onde");a.material.uniforms.c.value.set(t),a.rotation.set(0,0,0),a.position.copy(e),r?a.rotation.x=-Math.PI/2:a.lookAt(this.cam.position),a.scale.setScalar(.1),this.fx.push({t:0,d:s,f:o=>{a.scale.setScalar(.1+n*(1-(1-o)**3)),a.material.uniforms.a.value=(1-o)**1.5},e:()=>this.rends(a)})}caillou(e,t,n,s=1){let r=this.prends("eclat"),a=.15+.09*s;r.scale.setScalar(a),r.castShadow=!0,r.layers.enable(1),r.position.copy(e);let o=e.clone(),l=t.clone(),c=We(6,12);this.fx.push({t:0,d:n/1e3,f:h=>{r.position.lerpVectors(o,l,h),r.position.y+=Math.sin(h*Math.PI)*.55,r.rotation.set(h*c,h*c*.6,0),Math.random()<.5&&this.burst(r.position,9075300,1,.4,0,2,.4)},e:()=>{this.rends(r),this.puff(l,6,.9);for(let h=0;h<9;h++){let u=this.prends("eclat"),d=Ye(We(-2.6,.6)*Math.sign(l.x-o.x),We(1,4),We(-2,2)),f=a*We(.12,.4);u.scale.setScalar(f),u.castShadow=!1,u.layers.disable(1),u.position.copy(l);let g=We(.6,1);this.fx.push({t:0,d:g,f:x=>{let m=x*g;u.position.set(l.x+d.x*m,Math.max(f*.6,l.y+d.y*m-5.2*m*m),l.z+d.z*m),u.rotation.set(m*9,m*7,0),x>.85&&u.scale.multiplyScalar(.9)},e:()=>this.rends(u)})}}})}streaks(e,t,n=14){for(let s=0;s<n;s++){let r=We(.5,1.5),a=this.prends("trait"),o=Ye(e.x+We(-1.2,.8),We(.15,2.3),e.z+We(-1.1,1.1)),l=We(3,8);a.scale.set(r,We(.004,.014),1),a.position.copy(o),a.rotation.y=Math.atan2(-t.z,t.x),a.material.color.setRGB(.85,.75,.62).multiplyScalar(We(.12,.4)),a.material.opacity=0,this.fx.push({t:0,d:We(.14,.3),f:c=>{a.position.copy(o).addScaledVector(t,-l*c*.2),a.material.opacity=Math.sin(Math.PI*c)},e:()=>this.rends(a)})}}slam(e,t=1){let n=this.prends("fissure"),s=this.prends("braise");for(let o of[n,s])o.rotation.set(-Math.PI/2,0,We(0,6)),o.position.set(e.x,o==n?.012:.016,e.z),o.scale.setScalar(2.9*t);s.rotation.z=n.rotation.z,this.fx.push({t:0,d:5,f:o=>{n.material.opacity=Math.min(.9,(1-o)*2),s.material.opacity=Math.max(0,1-o*4.5)**1.5},e:()=>this.rends(n,s)});let r=this._dg||=new Xo(1,0),a=this._dm||=new cn({color:6972506,roughness:.95});for(let o=0;o<16*t;o++){let l=new $e(r,a),c=We(0,6.28),h=Ye(Math.cos(c)*We(.6,2.8),We(2,5.4),Math.sin(c)*We(.6,2.8)),u=We(-14,14),d=We(.015,.065);l.scale.set(d,d*We(.5,1),d*We(.6,1.2)),l.castShadow=!1;let f=Ye(e.x+We(-.2,.2),.05,e.z+We(-.2,.2));this.s.add(l);let g=We(.8,1.3);this.fx.push({t:0,d:g,f:x=>{let m=x*g;l.position.set(f.x+h.x*m,Math.max(d*.5,f.y+h.y*m-5.6*m*m),f.z+h.z*m),l.rotation.set(u*m,u*.7*m,0),x>.85&&l.scale.multiplyScalar(.9)},e:()=>this.s.remove(l)})}this.puff(Ye(e.x,.15,e.z),Math.round(10*t),1.25*t),this.burst(Ye(e.x,.12,e.z),16747066,Math.round(46*t),5.5,1.6,9,.7),this.light(Ye(e.x,.5,e.z),16751184,30),this.radC.set(e.x,.6,e.z),this.rad=Math.max(this.rad,.1*t),this.punch(5*t,.028*t,.13*t)}slash(e,t){let n=this.sprite(16762778,.5);n.position.copy(e),n.material.rotation=We(.5,1),this.fx.push({t:0,d:.16,f:s=>{n.scale.set(2.8*(1-s*.4),.09*(1-s),1),n.material.opacity=1-s},e:()=>this.s.remove(n)}),this.puff(e,3,.5)}cine(e,{cut:t=!1,k:n=9,then:s}={}){if(this.cn={K:e,t:0,k:n,then:s},this.ev0=null,!t)this.cn.from={p:this.pos.clone(),l:this.look.clone(),f:this.fovN||36,r:this.roll};else{let r=e[0];this.pT.copy(this.ev(r.p)),this.lT.copy(this.ev(r.l));let a=this.w<this.h*.7?1.5:this.w<this.h?1.25:1;this.pT.sub(this.lT).multiplyScalar(a).add(this.lT),this.sujets?.(),this.fovN=this.degager(r.f||36),this.pos.copy(this.pT),this.look.copy(this.lT),this.roll=r.r||0,this.cutF=!0}}ev(e){let t=typeof e=="function"?e():e;return Array.isArray(t)?Ye(...t):t}punch(e=6,t=.03,n=.1){this.fk+=e,this.rk+=t*(Math.random()>.5?1:-1),this.shake=Math.max(this.shake,n),this.U.pu.value=Math.min(1.2,this.U.pu.value+e*.13)}shot(e,t,n=4,s){this.cn=null,this.rollT=0,this.fovT=0;let r=this.w<this.h?1.2:1.1;this.lT.set(...t),this.pT.set(...e).sub(this.lT).multiplyScalar(r).add(this.lT),this.pT.y=Math.max(.35,this.pT.y),this.k=n,s&&(this.pos.copy(this.pT),this.look.copy(this.lT),this.cutF=!0)}mood(e){this.redT=e?1:0}proj(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*this.w,(1-t.y)/2*this.h,t.z<1]}update(e,t){this.ft=(this.ft??.016)*.95+t*.05,this.opt.q=="auto"&&!this.lock&&this.t>(this.qt||4)&&(this.ft>.0195&&this.lv<hp.length-1?(this.cap=this.lv+1,this.lv++,this.qt=this.t+2.5,this.ft=.0168,this.size()):this.ft<.0176&&this.lv>(this.cap||0)&&this.t>(this.up||9)&&(this.lv--,this.up=this.t+8,this.qt=this.t+2.5,this.size())),this.t+=t,this.U.t.value+=e;let n=this.fin.uniforms.red;n.value+=((this.redT||0)-n.value)*Math.min(1,t*1.6),this.rdt=t;let s=this.fovT||36,r=this.rollT||0,a=this.k;this.cn?.then&&this.cn.t>=this.cn.K[this.cn.K.length-1].t&&this.cn.then();let o=this.cn;if(o){o.t+=t*.3+e*.7;let f=o.K,g=o.from?[{...o.from,t:0},...f]:f,x=0;for(;x<g.length-2&&o.t>=g[x+1].t;)x++;let m=g[x],p=g[Math.min(g.length-1,x+1)],y=Math.max(.001,p.t-m.t),M=Math.max(0,Math.min(1,(o.t-m.t)/y)),v=p.e=="in"?M*M*M:p.e=="out"?1-(1-M)**3:p.e=="lin"?M:M*M*(3-2*M),R=E=>this.ev(E.p),w=E=>this.ev(E.l),T=this.w<this.h*.7?1.5:this.w<this.h?1.25:1;this.lT.copy(w(m)).lerp(w(p),v),this.pT.copy(R(m)).lerp(R(p),v),T>1&&this.pT.sub(this.lT).multiplyScalar(T).add(this.lT),this.pT.y=Math.max(.22,this.pT.y),s=(m.f||36)+((p.f||36)-(m.f||36))*v,r=(m.r||0)+((p.r||0)-(m.r||0))*v,a=o.k,s=this.degager(s)}let l=1-Math.exp(-a*t);this.pos.lerp(this.pT,l),o&&this.occ&&this.suj?.length&&!this.libre(this.pos,this.suj)&&(this.pos.lerp(this.pT,1-Math.exp(-26*t)),this.look.lerp(this.lT,1-Math.exp(-16*t))),this.look.lerp(this.lT,1-Math.exp(-a*1.25*t)),this.fovN=(this.fovN||36)+(s-(this.fovN||36))*l,this.roll+=(r-this.roll)*l,this.fk*=Math.exp(-7*t),this.rk*=Math.exp(-6*t),this.rad*=Math.exp(-5.5*e-1.5*t);let c=(f,g)=>Math.sin(this.t*f+g)*.6+Math.sin(this.t*f*2.3+g*3.1)*.3+Math.sin(this.t*f*4.7+g)*.1,h=this.calm?0:1;if(this.cam.position.set(this.pos.x+c(.55,0)*.06*h,this.pos.y+c(.7,2)*.04*h,this.pos.z+c(.5,4)*.06*h),this.shake>.002&&!this.calm){let f=this.shake;this.cam.position.add(Ye(We(-f,f),We(-f,f),We(-f,f)))}this.shake*=Math.exp(-8*t);let u=Math.max(16,Math.min(80,(this.fovN+(this.calm?0:this.fk))*(this.w<this.h?1.42:1)));Math.abs(u-this.cam.fov)>.01&&(this.cam.fov=u,this.cam.updateProjectionMatrix()),this.cam.up.set(0,1,0),this.cam.lookAt(this.look.x+c(.6,1)*.02*h,this.look.y+c(.8,3)*.016*h,this.look.z),this.cam.rotateZ((this.calm?0:this.roll+this.rk)+c(.45,5)*.005*h);{let f=this.radC.clone().project(this.cam);this.cm.uniforms.rb.value.x=Math.max(.1,Math.min(.9,f.x*.5+.5)),this.cm.uniforms.rb.value.y=Math.max(.1,Math.min(.9,f.y*.5+.5))}{let f=Ye(0,0,-1).applyQuaternion(this.cam.quaternion),g=Ye(-f.z,0,f.x).normalize();this.rim2.target.position.copy(this.look),this.rim2.position.copy(this.look).addScaledVector(f,-3).addScaledVector(g,2.4).add(Ye(0,2.6,0)),this.rim2.target.updateMatrixWorld()}this.cam.updateMatrixWorld(),this.sky?.position.copy(this.cam.position),this.pt.intensity*=Math.exp(-7*t),this.ta*=Math.exp(-9*e),this.tm.material.uniforms.a.value=this.ta>.03?this.ta*1.5:0;let d=this.d.geometry.attributes.position;for(let f=0;f<d.count;f++){let g=d.getY(f)-e*(.12+f%7*.035);g<0&&(g=7),d.setY(f,g);let x=d.getX(f)+(Math.sin(this.t*.6+f)*.14+.1)*e;x>10&&(x=-10),d.setX(f,x)}d.needsUpdate=!0,this.U.pu.value*=Math.exp(-2.6*e);for(let f of this.vie)f(e,t);for(let f of this.bra||[]){if(f.m){f.l.intensity=f.i*(1+Math.sin(this.t*1.15+f.x)*.1+this.U.pu.value*.7);continue}if(f.l.intensity=f.i*(1+Math.sin(this.t*11+f.x)*.07+(Math.random()-.5)*.12),!f.c&&Math.random()<t*16){this.burst(Ye(f.x+We(-.25,.25),1.6,f.z+We(-.25,.25)),Math.random()>.4?16734744:16752704,1,.4,1.3,-.9,1.5);let g=this.pv[(this.pi-1)%this.N];g.v[0]+=this.U.w.value.x*.45,g.v[2]+=this.U.w.value.z*.45}}for(let f=0;f<this.N;f++){let g=this.pv[f];if(g.l<=0)continue;if(g.l-=e,g.l<=0){this.pp[f*3+1]=-99;continue}g.v[1]-=g.g*e;for(let m=0;m<3;m++)this.pp[f*3+m]+=g.v[m]*e;g.g>0&&this.pp[f*3+1]<.02&&(this.pp[f*3+1]=.02,g.v[1]*=-.35,g.v[0]*=.5,g.v[2]*=.5);let x=g.l/g.m;this.pc[f*3]=g.c.r*x,this.pc[f*3+1]=g.c.g*x*x,this.pc[f*3+2]=g.c.b*x*x}this.pg.attributes.position.needsUpdate=this.pg.attributes.color.needsUpdate=!0,this.fx=this.fx.filter(f=>(f.t+=e,f.f(Math.min(1,f.t/f.d)),f.t>=f.d?(f.e(),!1):!0)),this.enCours||(this.cp.render(),this.neufs&&!--this.neufT&&(this.neufs.forEach(f=>{f.frustumCulled=!0,this.rends(f)}),this.neufs=null))}portrait(e){let n=this.rt??=new Dt(160,160,{type:Sn}),s=new zt(24,1,.1,60),r=e.g.getWorldDirection(Ye(0,0,0)),a=e.h,o=(e.o.float||0)+a*(e.M?.id=="felipe"?.885:e.J?.84:.9);if(s.position.copy(e.g.position).addScaledVector(r,a*1).add(Ye(0,o,0)),s.position.addScaledVector(Ye(r.z,0,-r.x),-a*.28),s.lookAt(e.g.position.x+r.x*a*.06,o,e.g.position.z+r.z*a*.06),e.g.updateMatrixWorld(!0),e.tete){let d=e.tete(Ye()),f=a*(e.id=="zanror"?.62:e.id=="karu"?.95:.72);s.position.copy(d).addScaledVector(r,f).addScaledVector(Ye(r.z,0,-r.x),-f*.28),s.position.y+=f*.05,s.lookAt(d),s.updateMatrixWorld()}this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.s,s);let l=new Float32Array(25600*4);this.r.readRenderTargetPixels(n,0,0,160,160,l),this.r.setRenderTarget(null);let c=document.createElement("canvas");c.width=c.height=160;let h=c.getContext("2d"),u=h.createImageData(160,160);for(let d=0;d<160;d++)for(let f=0;f<160;f++){let g=(d*160+f)*4,x=((159-d)*160+f)*4;for(let m=0;m<3;m++){let p=Math.max(0,l[g+m])*1.5;u.data[x+m]=255*Math.pow(Math.min(1,p*(2.51*p+.03)/(p*(2.43*p+.59)+.14)),.4545)}u.data[x+3]=255}return h.putImageData(u,0,0),c.toDataURL("image/jpeg",.88)}};var q_={swing1:[.1,.6],swing2:[.85,.6],dodge:[1.6,.5],parry1:[2.25,1.7],parry2:[4.1,1.7],hit1:[5.95,.9],hit2:[7,.9],slam:[8.05,2.2],step1:[10.4,.5],step2:[11.05,.5],land:[11.7,1.2],cast:[13.05,1.5],inhale:[14.7,1],heal:[15.85,2.4],good:[18.4,.8],perf:[19.35,1.5],bad:[21,.5],warn:[21.65,.9],brk:[22.7,3.2],bell:[26.05,4],ui:[30.2,.25],cri:[30.6,3],cri2:[33.75,3.2],rire:[37.1,3],rire2:[40.25,3.3],charge:[43.7,1.45],mtir:[45.3,1],mboum:[46.45,2],victoire:[48.6,6],defaite:[54.75,7]},X_={m0:55.652174,m1:58.181818,m2:58.181818,m3:58.181818},Su=.15;function dp(i,e){let t,n,s,r,a,o={},l="",c=0,h=0,u={},d={},f={},g={},x=L=>u[L]||=fetch("./"+L+".mp3").then(H=>H.ok?H.arrayBuffer():Promise.reject(L)).catch(()=>(delete u[L],null)),m=L=>d[L]?Promise.resolve(d[L]):f[L]||=x(L).then(H=>H&&new Promise((V,ne)=>{t.decodeAudioData(H,V,ne)?.catch?.(()=>{})})).then(H=>{if(f[L]=null,u[L]=null,H&&(d[L]=H,L=="sons")){let V=H.getChannelData(0),ne=Math.floor(.12*H.sampleRate),Me=0,be=0;for(let Z=0;Z<ne;Z++)Math.abs(V[Z])>Me&&(Me=Math.abs(V[Z]),be=Z);h=Me>.2?be/H.sampleRate-.0304:0}return H}).catch(()=>{f[L]=null}),p=(L,H,V)=>{let ne=t.currentTime;L.cancelScheduledValues(ne),L.setTargetAtTime(H,ne,V)};function y(){if(t){t.state!="running"&&!i.pauseSon&&t.resume?.().catch(()=>{});return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{t=new(self.AudioContext||self.webkitAudioContext)}catch{return}n=t.createGain();let L=t.createDynamicsCompressor();L.threshold.value=-10,L.ratio.value=4,L.attack.value=.004,L.release.value=.18,n.connect(L).connect(t.destination),s=t.createGain(),r=t.createGain(),a=t.createBiquadFilter(),a.type="lowpass",a.frequency.value=18e3,a.Q.value=.4,s.connect(a).connect(n),r.connect(n),M(),m("sons").then(()=>m("m0")).then(()=>{for(let H of["m1","m2","m3"])m(H)})}function M(){t&&(p(n.gain,i.snd?.95:0,.05),p(s.gain,(e.mus??.8)*.95,.05),p(r.gain,(e.sfx??1)*.8,.05))}function v(L,H=1,V=1,ne=0){if(!t||!d.sons||i.speed>4)return;let[Me,be]=q_[L],Z=t.createBufferSource(),oe=t.createGain();Z.buffer=d.sons,Z.playbackRate.value=V,oe.gain.value=H,Z.connect(oe).connect(r),Z.start(t.currentTime+ne,Math.max(0,Me+h),be),Z.onended=()=>{Z.disconnect(),oe.disconnect()}}let R=(L,H,V,ne=.05)=>{g[L]=(g[L]||0)%H+1,v(L+g[L],V,1-ne+Math.random()*ne*2)};function w(L=.5){for(let H in o){let{s:V,g:ne}=o[H];p(ne.gain,0,L),V.stop(t.currentTime+L*5),V.onended=()=>{V.disconnect(),ne.disconnect()}}o={},l=""}function T(L){let H=t.createBufferSource(),V=t.createGain(),ne=X_[L];H.buffer=d[L],H.loop=!0,H.loopStart=Su,H.loopEnd=Su+ne,V.gain.value=0,H.connect(V).connect(s);let Me=((t.currentTime+.06-c)%ne+ne)%ne;H.start(t.currentTime+.06,Su+Me),o[L]={s:H,g:V,v:0}}let E=0;function b(L){if(!t||t.state!="running"||i.speed>4)return;F();let H=(Me,be,Z)=>{if(!o[Me]){if(!d[Me]||!be)return;T(Me)}let oe=o[Me];oe.v!=be&&(oe.v=be,p(oe.g.gain,be,Z))},V=L.mode;V!=l&&(l&&w(V=="fin"?.25:.45),l=V,c=t.currentTime+.06),V=="titre"?H("m0",1,1.1):V=="combat"&&(H("m1",1,.25),H("m2",L.menu?.3:1,L.menu?.9:.16),H("m3",L.phase2?L.menu?.35:.95:0,L.phase2?.5:.8));let ne=L.pause?600:t.currentTime<E?1500:18e3;a.k!=ne&&(a.k=ne,p(a.frequency,ne,ne<2e3?.05:.35))}let _="",P=null;function N(L){_=L||"",t&&_&&m(_).then(()=>_=="vent"&&m("glace"))}function F(){if(P&&P.n!=_){let L=P;P=null,p(L.g.gain,0,.4),L.s.stop(t.currentTime+2),L.s.onended=()=>{L.s.disconnect(),L.g.disconnect()}}if(!P&&_){if(!d[_]){f[_]||N(_);return}let L=t.createBufferSource(),H=t.createGain();L.buffer=d[_],L.loop=!0,L.loopStart=.1,L.loopEnd=24.1,H.gain.value=0,L.connect(H).connect(r),L.start(t.currentTime,Math.random()*20),p(H.gain,_=="vent"?.42:.55,1.2),P={n:_,s:L,g:H}}}let q=(L=1)=>{if(!t||!d.glace||i.speed>4)return;let H=t.createBufferSource(),V=t.createGain();H.buffer=d.glace,H.playbackRate.value=.7+Math.random()*.6,V.gain.value=L*.5,H.connect(V).connect(r),H.start(),H.onended=()=>{H.disconnect(),V.disconnect()}},j=L=>{t&&(E=t.currentTime+L)},B={glace:q,hit:()=>R("hit",2,1),swing:()=>R("swing",2,.9),parry:()=>{R("parry",2,1,.03),j(.35)},dodge:()=>v("dodge",.9),cast:()=>v("cast"),heal:()=>v("heal"),good:()=>v("good",.9),perf:()=>v("perf"),bad:()=>v("bad"),warn:()=>v("warn"),brk:()=>{v("brk"),j(.8)},slam:(L=1)=>v("slam",Math.min(1.1,.75+L*.25),1.04-.06*L),step:()=>R("step",2,.8,.08),land:()=>v("land"),charge:L=>v("charge",.9,L?Math.max(.75,Math.min(1.8,1.05/L)):1),tir:L=>{v("mtir",1,L=="orbe"?.86:L=="ciel"?.74:1)},boum:(L=1)=>v("mboum",Math.min(1.1,.6+L*.45),1.08-.08*L),inhale:()=>v("inhale"),trumpet:(L,H)=>{v(H?"cri2":"cri",1),j(L||1.5)},rire:(L,H)=>{v(H?"rire2":"rire",1),j(1.8)},bell:()=>v("bell"),ui:()=>v("ui"),victoire:()=>v("victoire"),defaite:()=>v("defaite")},K=L=>{i.pauseSon=L,t&&(L?t.suspend().catch(()=>{}):t.resume().catch(()=>{}))};return document.addEventListener("visibilitychange",()=>K(document.hidden)),{S:B,amb:N,start:y,vol:M,tick:b,pause:K,load:async()=>{for(let L of["sons","m0","m1","m2","m3"])await x(L)},info:()=>({etat:t?.state,prets:Object.keys(d),lieu:P?.n,couches:Object.fromEntries(Object.entries(o).map(([L,H])=>[L,+H.g.gain.value.toFixed(2)])),mode:l,off:h})}}function pp(i,e,t){let n=(a,o,l,c)=>()=>{let h=a.a.g.position,u=1+(a.a.h/2.35-1)*.8,d=a.a.id=="karu"?1.2:Math.max(1,u);return[h.x+o*d,l*u,h.z+c*d]},s=(a,o)=>{i.calm||(e.smF=a,e.smT=o)},r={slow:s,menu(a,o){let l=(h,u,d=5)=>i.cine(h,{cut:u,k:d,then:()=>{if(!e.menu||i.calm){i.cn.then=null;return}let f=c[r.mi++%c.length];i.mp=1,l(f(),!0)}}),c=[()=>[{t:0,p:n(a,2,.7,-2),l:n(a,.14,1.38,.32),f:39,r:.05},{t:4.4,p:n(a,1.5,1,-2.45),l:n(a,.14,1.5,.1),f:37,r:.015,e:"lin"}],()=>[{t:0,p:n(a,-1.9,2.05,-1.55),l:n(o,0,1.25,.75),f:27,r:-.02},{t:4.4,p:n(a,-1.5,1.7,-1.75),l:n(o,0,1.35,.7),f:24,r:.01,e:"lin"}],()=>[{t:0,p:()=>[-1.5,.5,8],l:()=>[.15,1.05,0],f:48,r:-.02},{t:5,p:()=>[.5,.75,7.5],l:()=>[.35,1,0],f:48,r:.015,e:"lin"}],()=>a.a.F?[{t:0,p:n(a,2.3,.75,1.9),l:n(a,.2,1.2,0),f:37,r:-.05},{t:4.4,p:n(a,1.9,1.35,2.1),l:n(a,.25,1.45,0),f:33,r:.01}]:[{t:0,p:n(a,.95,.8,2.3),l:n(a,1,.98,0),f:32,r:-.05},{t:1.2,p:n(a,.9,.9,2.35),l:n(a,.95,1.05,0),f:32,r:-.04},{t:4.4,p:n(a,.75,1.45,2.45),l:n(a,.65,1.68,0),f:31,r:.01}],()=>[{t:0,p:n(a,-2.2,4.7,3.9),l:()=>[.7,.3,.6],f:43,r:.04},{t:4.8,p:n(a,-2.9,3.1,3.2),l:()=>[.6,.7,.7],f:41,r:0,e:"lin"}],()=>[{t:0,p:n(a,-2.3,1.15,1.75),l:n(a,4,1.5,.95),f:38,r:-.02},{t:5,p:n(a,-2.9,1.7,1.35),l:n(a,4.2,1.38,.85),f:40,r:.01,e:"lin"}]];r.mi??=0,i.mp=0,l([{t:0,p:n(a,-2.6,1,2.4),l:n(a,2.6,1.4,.4),f:41,r:-.03},{t:1.1,p:n(a,-3.1,1.72,1.3),l:n(a,4.3,1.36,.82),f:41,r:.012},{t:4.4,p:n(a,-2.75,1.9,1.75),l:n(a,4.3,1.36,.9),f:40,r:0,e:"lin"}],!1)},menu3(a){let o=a.pas,l=i.w,c=i.h,h=l<560,u=!h&&c<500,d=a.a.id=="karu",f=l<c*.7?1.5:l<c?1.25:1,g=-5.45,x=3.3,m=i.cam.clone(),p=t(),y=h?{g:.27,d:.87,y:.4,X:.13,Y:.475}:u?{g:.295,d:.565,y:.56,X:.065,Y:.4}:{g:.34,d:.62,y:.46,X:.13,Y:.33};d&&(y.X-=h?.02:.012);let M=H=>{m.position.set(g,H[1],H[0]),m.fov=H[4],m.up.set(0,1,0),m.lookAt(x,H[3],H[2]),m.updateProjectionMatrix(),m.updateMatrixWorld();let V=(oe,fe,D)=>(p.set(oe,fe,D).project(m),[(p.x+1)/2,(1-p.y)/2]),ne=V(3.2,1.2,-2.7),Me=V(3.2,1.2,2.7),be=V(3.9,1.2,0),Z=V(o[0],a.a.h*.93,o[1]);return[ne[0]-y.g,Me[0]-y.d,(be[1]-y.y)*.7,Z[0]-y.X,(Z[1]-y.Y)*.5,(H[4]-45)*4e-4]},v=[o[1]+1.2,1.9,.5,1.2,45],R=1e9,w=v;for(let H=0;H<40;H++){let V=M(v),ne=V.reduce((fe,D)=>fe+D*D,0);ne<R&&(R=ne,w=v);let Me=v.map((fe,D)=>{let ie=D==4?.1:.01,he=[...v];return he[D]+=ie,M(he).map((de,we)=>(de-V[we])/ie)}),be=v.map((fe,D)=>[...v.map((ie,he)=>Me[D].reduce((de,we,Ie)=>de+we*Me[he][Ie],0)*(D==he?1.02:1)+(D==he?1e-7:0)),-Me[D].reduce((ie,he,de)=>ie+he*V[de],0)]);for(let fe=0;fe<5;fe++){let D=fe;for(let ie=fe+1;ie<5;ie++)Math.abs(be[ie][fe])>Math.abs(be[D][fe])&&(D=ie);[be[fe],be[D]]=[be[D],be[fe]];for(let ie=0;ie<5;ie++)if(ie!=fe){let he=be[ie][fe]/be[fe][fe];for(let de=fe;de<6;de++)be[ie][de]-=he*be[fe][de]}}let Z=[-3.5,.9,-9,-6,24],oe=[5.5,3.6,9,6,78];v=v.map((fe,D)=>Math.max(Z[D],Math.min(oe[D],fe+Math.max(D==4?-8:-1,Math.min(D==4?8:1,be[D][5]/be[D][D])))))}let[T,E,b,_,P]=w,N=P/(l<c?1.42:1),F=()=>[x,_,b],q=(H,V,ne)=>()=>[x+(g+H-x)/f,_+(E+V-_)/f,b+(T+ne-b)/f],j=q(0,0,0);r.sol=[R,...w],i.cine([{t:0,p:q(-.35,.3,.5),l:F,f:N*1.04,r:-.015},{t:1.1,p:j,l:F,f:N,r:0,e:"out"},{t:9e3,p:j,l:F,f:N,r:0}],{k:7,cut:!0})},cut(){let a=!!i.mp;return i.mp=0,a},dash(a,o){i.radC.copy(o.a.g.position).setY(1.2),i.rad=.085,i.cine([{t:.1,p:n(a,-2.6,.75,1.75),l:n(a,1.3,1.45,0),f:50,r:.05,e:"out"},{t:.36,p:n(a,-1.1,.7,3.5),l:n(a,1.1,1.4,0),f:53,r:-.06},{t:.62,p:n(a,1.5,.9,4),l:n(a,.8,1.5,0),f:45,r:.03}],{k:11,cut:r.cut()})},wind(a,o,l,c){let h=c/1e3;l%3==0?i.cine([{t:.16,p:n(o,.45,1,4),l:n(a,.85,1.6,0),f:42,r:.05},{t:h+.3,p:n(o,-.2,.68,3.7),l:n(a,.75,1.72,0),f:38,r:.08}],{k:9}):l%3==1?i.cine([{t:.2,p:n(a,-1.75,2.35,1.85),l:n(o,-.4,1.05,0),f:44,r:-.06},{t:h+.3,p:n(a,-1.35,2.6,1.45),l:n(o,-.5,1,0),f:38,r:-.09}],{k:10}):i.cine([{t:.2,p:n(a,1.45,.5,3.4),l:n(a,.7,1.6,0),f:52,r:.12},{t:h+.3,p:n(a,1.2,.4,3.1),l:n(a,.65,1.72,0),f:46,r:.15}],{k:10})},hit(a,o,l,c){let h=l%2?-1:1;i.cine([{t:.11,p:n(o,-1-.2*h,.7,4),l:n(o,-.9,1.15,0),f:45,r:-.1*h,e:"in"},{t:.55,p:n(o,-1.7-.5*h,.85,4.2),l:n(o,-.9,1.25,0),f:42,r:-.05*h,e:"out"},{t:1.6,p:n(o,-2.4-.5*h,1.25,4.6),l:n(o,-.9,1.32,0),f:39,r:0}],{k:15}),c&&s(.28,190)},back(a){i.cine([{t:.24,p:n(a,-1.5,.75,3.6),l:n(a,.2,1.35,0),f:42,r:-.04},{t:.66,p:n(a,.4,.6,3.9),l:n(a,.15,1.3,0),f:45,r:.05},{t:1.5,p:n(a,1,1.15,4.1),l:n(a,.9,1.35,0),f:39,r:.01,e:"out"}],{k:8})},foeBack(a,o){i.cine([{t:.26,p:n(a,-1.9,1,2.5),l:n(o,-.2,1.35,0),f:40,r:.03},{t:.66,p:n(a,-2.2,.85,2.3),l:n(o,0,1.3,0),f:38,r:-.03},{t:1.5,p:n(a,-2.5,1.2,2.1),l:n(o,-.2,1.35,.2),f:38,r:0,e:"out"}],{k:7})},foeRun(a,o){i.radC.copy(a.a.g.position).setY(1.2),i.cine([{t:.25,p:n(a,-2.5,1.15,1.9),l:n(o,-.4,1.35,0),f:43,r:-.035},{t:.75,p:n(a,-2.15,1.35,2.35),l:n(a,1.5,1.45,0),f:40,r:-.01}],{k:7})},foeWind(a,o,l,c,h){let u=l%2?-1:1,d=c/1e3,f=a.a.g.position;if(o.a.h>3){let g=o.a.g.position,x=h?-3.6:-3.3,m=h?2.4:3.5;i.cine([{t:.25,p:()=>[f.x+x,1,f.z+m],l:()=>[h?g.x-1:(f.x+g.x)/2+.3,1.75,f.z],f:47,r:.025*u},{t:d+.1,p:()=>[f.x+x+.5,.8,f.z+m-.15],l:()=>[h?g.x-.8:(f.x+g.x)/2+.35,1.95,f.z],f:43,r:.06*u}],{k:7});return}if(h&&e.trio){let g=o.a.g.position,x=a.a.id=="karu"?2.3:1.7,m=(p,y,M)=>()=>{let v=g.x-f.x,R=g.z-f.z,w=Math.hypot(v,R)||1;return[f.x-v/w*p-R/w*y,M,f.z-R/w*p+v/w*y]};i.cine([{t:.3,p:m(3,x,1.55),l:()=>[g.x,1.25,g.z],f:40,r:.02*u},{t:d,p:m(2.4,x,1.4),l:()=>[g.x,1.35,g.z],f:32,r:.04*u}],{k:6});return}h?i.cine([{t:.3,p:n(a,-2.45,1,1.75),l:n(o,-.3,1.6,0),f:40,r:.03},{t:d,p:n(a,-1.9,.8,1.6),l:n(o,0,1.75,0),f:31,r:.055}],{k:6}):i.cine([{t:.22,p:n(a,-2.1,1.3,2.35+.1*u),l:n(a,1.4,1.55,0),f:40,r:.025*u},{t:d+.1,p:n(a,-1.65,.98,2.25),l:n(a,1.35,1.78,0),f:34.5,r:.06*u}],{k:7})},foeHit(a,o,l){let c=o%2?-1:1,h=a.a.g.position;if(l?.a.h>3){i.cine([{t:.1,p:()=>[h.x-2.7,.8,h.z+3.4],l:()=>[h.x+1,1.35,h.z],f:48,r:-.07*c,e:"in"},{t:.7,p:()=>[h.x-3.1,1.1,h.z+3.6],l:()=>[h.x+1.2,1.7,h.z],f:46,r:0,e:"out"}],{k:14});return}i.cine([{t:.1,p:n(a,-1.6,.85,2.35),l:n(a,.75,1.1,0),f:44,r:-.07*c,e:"in"},{t:.7,p:n(a,-2.05,1.15,2.5),l:n(a,1.1,1.3,0),f:40,r:0,e:"out"}],{k:14})},parry(a){i.punch(-6,.045,.07),i.radC.copy(a.a.g.position).setY(1.4),i.rad=.11,s(.16,210),i.cine([{t:.06,p:n(a,-.7,1.1,3.2),l:n(a,.95,1.5,0),f:40,r:.07,e:"out"},{t:.7,p:n(a,.1,1,3.7),l:n(a,1.05,1.45,0),f:41,r:.02}],{k:13})},dodge(a){i.punch(4,.03,.03),s(.4,130),i.cine([{t:.3,p:n(a,-.9,.9,3),l:n(a,.9,1.15,0),f:45,r:-.05,e:"out"}],{k:9})},counter(a,o,l){let c=l/1e3;i.cine([{t:.14,p:n(a,1.6,.5,3.4),l:n(a,.7,1.5,0),f:50,r:.11,e:"out"},{t:c+.25,p:n(a,1.3,.4,3),l:n(a,.6,1.75,0),f:45,r:.14}],{k:13}),s(.62,l*.8)},inhale(a,o){i.cine([{t:.12,p:n(a,2.7*o,1,1.7),l:n(a,.05*o,1.6,0),f:38,r:-.03},{t:.9,p:n(a,1.95*o,.82,1.15),l:n(a,.12*o,1.72,0),f:31,r:-.055}],{k:7,cut:r.cut()})},roar(a,o,l){i.radC.set(a.a.g.position.x+.5*o,1.75,0),i.rad=.22,i.punch(16,.05,.16),i.cine([{t:.14,p:n(a,2.35*o,.55,1.35),l:n(a,.3*o,1.55,0),f:46,r:.05,e:"out"},{t:l,p:n(a,3.1*o,.7,2),l:n(a,.25*o,1.5,0),f:43,r:.02}],{k:12})},sort(a,o,l,c,h){let u=c/1e3+.3;h=="ciel"?i.cine([{t:.2,p:n(a,-2.5,.55,2.6),l:n(a,1.8,2.1,0),f:46,r:.05},{t:u,p:n(a,-2.1,.45,2.9),l:n(a,2.2,2.25,0),f:43,r:.02}],{k:7,cut:r.cut()}):l%2?i.cine([{t:.2,p:n(a,-1.7,2.5,-1.9),l:n(o,-2,1.2,.2),f:42,r:-.05},{t:u,p:n(a,-1.3,2.3,-1.7),l:n(o,-1.8,1.25,.2),f:37,r:-.02}],{k:8,cut:r.cut()}):i.cine([{t:.2,p:n(a,-2.7,.9,2.7),l:n(o,-3.6,1.45,0),f:46,r:.04},{t:u,p:n(a,-2.3,.75,2.8),l:n(o,-3.4,1.5,0),f:41,r:.06}],{k:7,cut:r.cut()})},vol(a,o,l,c){let h=l%2?-1:1;i.radC.copy(o.a.g.position).setY(1.3),i.rad=Math.max(i.rad,.06),c=="ciel"?i.cine([{t:.16,p:n(o,-3.6,.5,3.4),l:n(o,-.3,2.6,0),f:50,r:-.05*h},{t:.46,p:n(o,-3.4,.5,3.5),l:n(o,0,1.2,0),f:46,r:.05*h,e:"in"},{t:1.4,p:n(o,-3.2,.9,3.9),l:n(o,0,1.3,0),f:40,r:0}],{k:11}):i.cine([{t:.1,p:n(a,1.4,1.1,2.7),l:n(o,-1.5,1.35,0),f:50,r:.05*h},{t:c=="orbe"?.5:.36,p:n(o,-2.6,.75,3.1),l:n(o,-.1,1.3,0),f:46,r:-.07*h,e:"in"},{t:1.4,p:n(o,-3,1.1,3.8),l:n(o,-.2,1.3,0),f:40,r:0,e:"out"}],{k:12})},apres(a){i.cine([{t:1.1,p:n(a,1.5,1.2,4.4),l:n(a,1,1.35,0),f:39,r:0}],{k:4})},rage(a){i.cine([{t:0,p:n(a,3.5,.55,2),l:n(a,.5,1.45,0),f:40,r:.04},{t:.55,p:n(a,3.3,.6,2.3),l:n(a,.5,1.3,0),f:38,r:-.03},{t:1.25,p:n(a,2.6,.5,3.2),l:n(a,.6,1.25,0),f:41,r:.05},{t:1.95,p:n(a,1.9,.42,3.9),l:n(a,.6,1.55,0),f:40,r:-.04},{t:2.2,p:n(a,1.7,.5,3.7),l:n(a,.7,1,0),f:44,r:.06,e:"in"},{t:3.2,p:n(a,2.3,.75,3),l:n(a,.35,1.35,0),f:35,r:.01}],{cut:!0,k:9})},win(a){let o=a.a.g.position,l=null;i.cine([{t:0,p:n(a,2.4,.6,1.8),l:n(a,0,1.5,0),f:38,r:.03},{t:1.2,p:()=>{l??=i.t;let c=.62+(i.t-l)*.07;return[o.x+Math.cos(c)*3.2,.75+Math.min(1,(i.t-l)*.06),o.z+Math.sin(c)*3.2]},l:n(a,.25,1.5,0),f:36,r:.015}],{k:4})},lose(a){i.cine([{t:.6,p:n(a,1.8,.5,2.4),l:n(a,.2,.7,0),f:40,r:-.06},{t:5,p:n(a,.4,4.6,2.6),l:n(a,0,.2,0),f:44,r:-.02}],{k:3})}};return r}var Y_=[16732058,4175103,16761405],j_=[16734744,16722490,16752704],ii=(i,e)=>i+Math.random()*(e-i);function mp(i,e,t,n){let s,r=()=>s||=(()=>{let m=document.createElement("canvas");m.width=m.height=512;let p=m.getContext("2d");p.translate(256,256),p.strokeStyle=p.fillStyle="#fff",p.lineCap="round";let y=(v,R,w=1)=>{p.globalAlpha=w,p.lineWidth=R,p.beginPath(),p.arc(0,0,v,0,7),p.stroke()};y(244,5),y(232,2,.7),y(186,3),y(92,3),y(84,1.5,.6),p.globalAlpha=.8,p.lineWidth=7;for(let v=0;v<6;v++){p.beginPath();for(let R=0;R<=40;R++){let w=8+R*1.85,T=v*Math.PI/3+R*.052;p.lineTo(Math.cos(T)*w,Math.sin(T)*w)}p.stroke()}p.globalAlpha=.9,p.lineWidth=2.5;for(let v=0;v<2;v++){p.beginPath();for(let R=0;R<4;R++){let w=R*Math.PI*2/3+v*Math.PI/3;p.lineTo(Math.cos(w)*184,Math.sin(w)*184)}p.stroke()}p.lineWidth=4;for(let v=0;v<18;v++){p.save(),p.rotate(v*Math.PI/9),p.translate(209,0),p.beginPath();let R=v*7%5;R<2?(p.moveTo(-10,-9),p.lineTo(10,0),p.lineTo(-10,9)):R<4?(p.arc(0,0,9,0,4.4),p.moveTo(-3,0),p.lineTo(12,0)):(p.moveTo(-11,0),p.lineTo(11,0),p.moveTo(0,-10),p.lineTo(0,10)),p.stroke(),p.restore()}let M=new br(m);return M.anisotropy=4,M})(),a=new ln(2,2),o=m=>m.pal||(m.dark?j_:Y_),l=(m,p)=>new _e(m).multiplyScalar(p);i.moules.rune=()=>new $e(a,new Pt({map:r(),transparent:!0,blending:Lt,depthWrite:!1,side:pt}));function c(m,p,y,M,{up:v,k:R=2.2,tour:w=1.2,y:T}={}){let E=i.prends("rune");E.material.color.copy(l(p,R)),E.rotation.set(0,0,0),E.scale.setScalar(.01),E.position.copy(m),v?E.rotation.y=v:E.rotation.x=-Math.PI/2;let b=E.material.color.clone();return i.fx.push({t:0,d:M,f:_=>{let P=Math.min(1,_*6)*Math.min(1,(1-_)*4),N=1-(1-Math.min(1,_*4))**3;E.scale.setScalar(y*(.35+.65*N)),E.rotation.z=_*M*w,E.material.color.copy(b).multiplyScalar(P),T&&E.position.copy(T())},e:()=>i.rends(E)}),E}let h=t(),u=new Tr(1,24,16),d;i.moules.bille=()=>new $e(u,new tt({uniforms:{t:i.U.t,c0:{value:new _e},c1:{value:new _e},c2:{value:new _e}},vertexShader:"varying vec3 n,v;varying vec3 p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t;uniform vec3 c0,c1,c2;void main(){float r=length(p.xy),s=fract(atan(p.y,p.x)/6.2832*2.+r*1.1-t*1.4)*3.;vec3 c=mix(mix(c0,c1,smoothstep(.85,1.,s)),c2,smoothstep(1.85,2.,s));c=mix(c,c0,smoothstep(2.85,3.,s));float f=pow(1.-abs(dot(n,v)),2.);gl_FragColor=vec4(c*(.75+f*2.6)+f*.6,1.);}"})),i.moules.colonne=()=>new $e(d||=new es(1,1,1,40,1,!0),new tt({transparent:!0,depthWrite:!1,side:pt,blending:Lt,uniforms:{a:{value:1},t:i.U.t,c0:{value:new _e},c1:{value:new _e},c2:{value:new _e}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float a,t;uniform vec3 c0,c1,c2;void main(){float s=fract(u.x*3.+u.y*1.4-t*1.6)*3.;vec3 c=mix(mix(c0,c1,smoothstep(.6,1.4,s)),c2,smoothstep(1.6,2.4,s));c=mix(c,c0,smoothstep(2.5,3.,s));c*=.55+.45*sin(u.x*44.+t*3.);float e=smoothstep(.0,.08,u.y)*pow(1.-u.y,1.6);gl_FragColor=vec4(c*e*a*1.25,1.);}"}));let f=(m,p,y)=>{let M=i.sprite(m,p*.62),v=i.sprite(16777215,p*.22),R=i.prends("bille");M.material.opacity=.75;for(let w=0;w<3;w++)R.material.uniforms["c"+w].value.copy(l(y[w],1.5));return R.position.y=-40,{set(w,T=1){M.position.copy(w),v.position.copy(w),R.position.copy(w),M.scale.setScalar(p*.62*T*(1+Math.sin(i.t*40)*.06)),v.scale.setScalar(p*.22*T),R.scale.setScalar(p*.13*T),R.lookAt(i.cam.position)},fin(){i.rends(M,v,R)}}},g=(m,p,y,M,v=.16)=>{let R=t(-p.z,0,p.x).normalize(),w=t().crossVectors(R,p).normalize();for(let T=0;T<3;T++){let E=y+T*2.094;h.copy(m).addScaledVector(R,Math.cos(E)*v).addScaledVector(w,Math.sin(E)*v),i.burst(h,M[T],1,.25,0,.2,.55)}},x={charge(m,p,y=1,M=!0){let v=o(m),R=p/1e3,w=f(v[0],.95*y,v),T=t();M&&c(m.g.position.clone().setY(.035),v[0],1.35,R+.35,{tour:1.8}),n.charge(R),i.fx.push({t:0,d:R,f:E=>{m.tip(T),w.set(T,.15+E*.95),i.light(T,v[0],8+E*16);for(let b=0;b<2;b++){let _=Math.random()*6.28,P=ii(-1,1),N=ii(.7,1.3),F=Math.sqrt(1-P*P),q=i.pi%i.N;h.set(T.x+Math.cos(_)*F*N,T.y+P*N,T.z+Math.sin(_)*F*N),i.burst(h,v[i.pi%3],1,0,0,0,.38);let j=i.pv[q];j.v=[(T.x-h.x)*2.6,(T.y-h.y)*2.6,(T.z-h.z)*2.6],j.g=0}},e:()=>w.fin()})},lance(m,p,y,M="tir",v=0,R=1){let w=o(m),T=M=="ciel"?t(p.x-1.6*Math.sign(p.x-m.g.position.x)+ii(-.5,.5),8.2,p.z+ii(-1.4,-.4)):m.tip(t()),E=p.clone(),b=(v+({orbe:1,ciel:2}[M]||0))%3,_=f(w[b],(M=="ciel"?1.8:M=="orbe"?1.5:1.25)*R,w),P=t(),N=T.clone(),F=t(),q=M=="orbe"?(v%2?-1:1)*1.5:0;M!="ciel"?(c(T,w[b],.95,.5,{up:Math.PI/2,k:3,tour:5}),i.burst(T,w[(v+1)%3],22,3.2,.4,2,.45)):c(t(p.x,.04,p.z),w[b],1.5,y/1e3+.3,{k:2.6,tour:3}),n.tir(M),i.fx.push({t:0,d:y/1e3,f:j=>{let B=M=="ciel"?j*j:j**1.25;P.lerpVectors(T,E,B),q?(P.z+=Math.sin(j*Math.PI)*q,P.y+=Math.sin(j*Math.PI)*.45):M=="tir"&&(P.y+=Math.sin(j*Math.PI)*.18),F.copy(P).sub(N);let K=F.length();K>1e-4?F.divideScalar(K):F.set(1,0,0);for(let L=0;L<3;L++)g(h.lerpVectors(N,P,L/3).clone(),F,j*26+L*.5,w,M=="orbe"?.24:.15);N.copy(P),_.set(P),i.light(P,w[b],22)},e:()=>_.fin()})},boum(m,p,y=0,M=1,v){let R=o(m);for(let T=0;T<3;T++)i.burst(p,R[T],Math.round(26*M),5.6*M,1,6,.65);i.wave(p,R[y%3],2*M,.38,!1),i.light(p,R[y%3],60),c(p.clone(),R[(y+1)%3],1.25*M,.45,{up:Math.PI/2,k:3.2,tour:6});let w=t(p.x,.05,p.z);i.wave(w,R[y%3],2.6*M,.5),i.puff(t(p.x,.3,p.z),Math.round(6*M),1.1*M),v&&i.slam(w,M),i.radC.copy(p),i.rad=Math.max(i.rad,.13*M),i.punch(5*M,.03*M,.1*M),n.boum(M)},colonne(m,p,y=1){let M=o(m),v=i.prends("colonne");v.position.set(p.x,1.6*y,p.z),v.scale.setScalar(.01);for(let R=0;R<3;R++)v.material.uniforms["c"+R].value.copy(l(M[R],1));i.fx.push({t:0,d:.75,f:R=>{v.scale.set((.4+R*.35)*y,3.2*y,(.4+R*.35)*y),v.material.uniforms.a.value=(1-R)**1.4,Math.random()<.8&&i.burst(t(p.x+ii(-.6,.6),ii(0,1.2),p.z+ii(-.6,.6)),M[i.pi%3],2,.8,4,2,.7)},e:()=>i.rends(v)}),i.light(t(p.x,1.2,p.z),M[0],60)},bouclier(m,p){let y=o(m.a),M=m.a.g.position,v=m.foe?-1:1,R=t(M.x+1.15*v,1.25,M.z+.12);if(c(R,y[2],p?1.2:.95,p?.5:.36,{up:Math.PI/2,k:p?2.3:.9,tour:p?5:2}),p){c(R,y[0],.85,.45,{up:Math.PI/2,k:1.8,tour:-6});for(let w of y)i.burst(R,w,26,5,.5,5,.5)}},veille(m,p){if(m.hp<=0||Math.random()>p*15)return;let y=m.a,M=o(y),v=Math.random()<.6?y.tip(t()):y.main.visible?y.main.localToWorld(t(0,.075,-.05)):y.tip(t());v.add(t(ii(-.12,.12),ii(-.12,.12),ii(-.12,.12))),i.burst(v,M[i.pi%3],1,.16,.25,-.5,1.1)},parade(m,p,y,M){let v=m.a,R=v.g.position,w=m.foe?-1:1,T=o(v);if(p<0)return x.charge(v,M*1e3,1+y*.12,y!=1);if(!p){n.swing();return}if(y==0)x.colonne(v,t(R.x-.6*w,0,R.z-1.7),.9),x.colonne(v,t(R.x+2.3*w,0,R.z-1.9),.9),i.slam(t(R.x+.75*w,0,R.z+.1),.75),n.boum(.8),c(t(R.x,.05,R.z),T[1],3.2,1.6,{k:2.4,tour:1});else if(y==1){for(let E=0;E<2;E++)x.lance(v,t(R.x+5.4*w,2.6,R.z-1.5+E),520,"orbe",E);e.timers.push({at:e.t+520,r:()=>x.boum(v,t(R.x+5.4*w,2.6,R.z-1),1,.9)})}else for(let E=0;E<6;E++){let b=t(R.x+(1+E*.62)*w,.25,R.z+(E%2?1.5:-1.7)*(.8+E*.08));e.timers.push({at:e.t+E*105,r:()=>x.lance(v,b,330,"ciel",E,.8)}),e.timers.push({at:e.t+E*105+330,r:()=>{x.boum(v,b,E,.7,E%3==0)}})}}};return x}function Ur(i){let e=new Map,t=new Map,n=i.clone();return gp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function gp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)gp(i.children[n],e.children[n],t)}var dt=(i=0,e=0,t=0)=>new U(i,e,t),Zn=()=>new Ut,Je=(i,e,t)=>Math.max(e,Math.min(t,i)),dl={},ul,fl,Tu;function yp(i){let e=new DataView(i),t=e.getUint32(0,!0);Tu=e.getUint32(4,!0),ul=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),fl=new Float32Array(i.slice(8+t))}async function Eu(i,e,t,n,s){let r=self.createImageBitmap;self.createImageBitmap=void 0;let a,o;try{a=await new zn().parseAsync(e,""),o=await new zn().parseAsync(n,"")}finally{self.createImageBitmap=r}let l=a.asset.extras,c=m=>dt(...m),h={gR:c(l.gripR),aR:c(l.axR).normalize(),gL:c(l.gripL),aL:c(l.axL).normalize(),sp:l.GR-l.GL},u=new Uint32Array(t),d=[u.slice(2,2+u[0]),u.slice(2+u[0])].map(m=>Uint16Array.from(m)),f,g;{let m=o.asset.extras,[p,y]=m.poing,M=w=>{let T=[],E=[];for(let _=0;_<w.length;_+=3)(w[_]>=p&&w[_]<y?E:T).push(w[_],w[_+1],w[_+2]);let b=T.length;for(let _ of E)T.push(_);return[new w.constructor(T),b]},v;a.scene.traverse(w=>{w.isSkinnedMesh&&(v=w.geometry)});let R=[v.index.array,...d].map(M);f=R.map(w=>w[1]),v.setIndex(new ht(R[0][0],1)),d=R.slice(1).map(w=>new ht(w[0],1)),g=Zn().setFromRotationMatrix(new Fe().makeBasis(dt(...m.B.slice(0,3)),dt(...m.B.slice(3,6)),dt(...m.B.slice(6))))}let x=new Set;for(let m of[a,o])m.scene.traverse(p=>{if(p.isMesh)for(let y of["map","normalMap","roughnessMap","aoMap","metalnessMap"])p.material[y]&&(p.material[y].anisotropy=8,x.add(p.material[y]))});dl[i]={id:i,src:a,mainS:o,RG:h,LOD:d,SP:f,MB:g,tex:x,h:2.35,sl0:0,sl1:0,tk:1,sg:-1,dG:dt(),fx:Ep,...s}}var Mp=i=>{for(let e in dl)if(e!=i)for(let t of dl[e].tex)t.dispose()},bp={t:{value:0}},Sp=i=>bp.t.value+=i;function vp(i,e,t=1){return i=i.clone(),i.side=pt,i.shadowSide=dn,i.normalScale.set(1.15,1.15),i.aoMapIntensity=1.15,i.metalness=1,t||(i.roughness=1.45),i.userData.fl={value:new nt(0,0,0,0)},i.onBeforeCompile=n=>{n.uniforms.uT=bp.t,n.uniforms.uFl=i.userData.fl,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT;uniform vec4 uFl;
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float crk(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 bc=diffuseColor.rgb;float rn=smoothstep(.08,.35,bc.r-2.4*max(bc.g,bc.b)*1.)*`+(e||t?"1.;":"0.;")+(e?"float lu=dot(bc,vec3(.4,.4,.2));diffuseColor.rgb=mix(vec3(lu),bc,.35)*vec3(.30,.27,.28);":"diffuseColor.rgb*=1.12;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float pu=.75+.25*sin(uT*2.3+vO.y*9.);totalEmissiveRadiance+=vec3(1.,.05,.02)*rn*pu*`+(e?"5.":"1.6")+";"+(e?"float ck=crk(vO*vec3(13.,11.,13.)+h3(floor(vO*40.))*.05);float ms=smoothstep(.30,.65,h3(floor(vO*5.)+.5).x*.4+crk(vO*4.7+3.)*.9);ck=smoothstep(.075,.0,ck)*ms*smoothstep(.02,.10,lu);totalEmissiveRadiance+=vec3(1.,.13,.03)*ck*pu*4.5;":"")+"totalEmissiveRadiance+=uFl.rgb*uFl.a*(bc*2.+.12);")},i.customProgramCacheKey=()=>"tk"+ +!!e+t,i}var $n=0,pl=3,An=7,Di=11,Ot=15,gn=18,wp=22,Li=25,Tp=28,Ca=31,Pa=32,ml=35,Au=39,gl=42,wu=[pl,An,Di,gn,ml,gl],Tn=46,$_=dt(0,.72,-.04),Ru=dt(.223,-.965,.083).normalize(),Ap=dt().crossVectors(Ru,dt(1,0,0)).normalize(),Z_=dt(-.266,.965,.122).addScaledVector(dt(-.043+.266,-.965,.205-.122).normalize(),.2),Ls=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=dt().crossVectors(t,n);return Zn().setFromRotationMatrix(new Fe().makeBasis(s,t,n))},K_=Ls(Ru,Ap).invert(),Et=(i,e,t)=>Zn().setFromEuler(new pn(i,e,t)),jt=i=>i*i*(3-2*i);function cs({hip:i=[0,0,0],hy:e=0,sp:t=[0,0,0],hd:n=[0,0],G:s,D:r,N:a,L:o=[.255,.44,.09],two:l=0,fl:c=[.145,0,-.02],fr:h=[-.118,0,-.15],rp:u=[-.75,-.6,-.35],lp:d=[.8,-.5,-.45],fq:f}){let g=new Float32Array(Tn),x=(m,p)=>g.set([p.x,p.y,p.z,p.w],m);return g.set(i,$n),x(pl,Et(0,e,0)),x(An,Et(...t)),x(Di,Et(n[0],n[1],0)),g.set(s||Z_.toArray(),Ot),x(gn,r?Ls(dt(...r),dt(...a)).multiply(K_):Zn()),g.set(u,wp),g.set(o,Li),g.set(d,Tp),g[Ca]=l,g.set(c,Pa),x(ml,Et(f?f[0]:0,0,0)),g.set(h,Au),x(gl,Et(f?f[1]:0,0,0)),g}var Ep={plante:cs({}),parade:cs({hip:[0,-.06,-.04],hy:-.18,sp:[.12,-.1,.02],hd:[.02,.24],G:[.13,.79,.3],D:[-.7,.54,.46],N:[.12,-.04,1],two:1,fl:[.18,0,.11],fr:[-.17,0,-.2],rp:[-.8,-.55,-.1],lp:[.8,-.6,.1]}),genou:cs({hip:[0,-.19,-.02],sp:[.5,0,0],hd:[.32,0],G:[-.2,.79,.19],L:[.19,.42,.22],fl:[.165,0,.14],fr:[-.13,.03,-.29],fq:[0,.9]}),inspire:cs({hip:[0,-.045,-.07],hy:-.1,sp:[-.26,-.06,0],hd:[-.1,.08],G:[-.4,.485,-.005],D:[-.04,-.4,.91],N:[1,0,0],rp:[-1,-.2,-.5],L:[.35,.5,.13],fl:[.21,0,.1],fr:[-.21,0,-.16]}),rugit:cs({hip:[0,-.115,.065],hy:0,sp:[.3,0,0],hd:[-.62,0],G:[-.405,.51,.055],D:[-.08,-.11,1],N:[1,0,0],L:[.42,.56,-.02],fl:[.225,0,.15],fr:[-.225,0,-.14],rp:[-1,-.2,-.5],lp:[.7,-.2,-.7]})},jn=[{k:"chop",a:.1,w:.66,i:.83,ro:0},{k:"chop",a:.14,w:.66,i:.83,ro:.62},{k:"chop",a:.14,w:.66,i:.83,ro:-.58}],J_={k:"chop",a:.05,w:.66,i:.84,ro:0,sl:1},Cu={...Ep,plante:cs({G:[-.275,.725,.06],D:[.05,.998,-.03],N:[.5,0,.86],L:[.235,.44,.1],rp:[-.9,-.5,-.3],lp:[.9,-.3,-.6]}),genou:cs({hip:[0,-.15,-.02],sp:[.42,0,0],hd:[.3,0],G:[-.24,.74,.16],D:[.05,.92,-.38],N:[.5,0,.86],L:[.2,.42,.2],fl:[.165,0,.14],fr:[-.13,.03,-.29],fq:[0,.9],rp:[-.9,-.5,-.3]})};{let i=e=>cs({N:[.5,0,.86],rp:[-.9,-.6,-.4],lp:[.9,-.6,-.3],fl:[.15,0,.11],fr:[-.16,0,-.13],...e});Object.assign(Cu,{garde:i({hip:[0,-.022,-.01],hy:-.22,sp:[.02,-.1,0],hd:[.02,.3],G:[-.29,.72,.13],D:[.04,.985,.16],L:[.21,.74,.25]}),tirA:i({hip:[0,-.03,-.045],hy:-.42,sp:[-.08,-.22,.03],hd:[0,.55],G:[-.3,.9,-.04],D:[-.22,.86,-.46],L:[.17,.8,.29]}),tirB:i({hip:[0,-.055,-.07],hy:-.55,sp:[-.12,-.3,.04],hd:[0,.72],G:[-.31,.92,-.1],D:[-.28,.62,-.73],L:[.15,.84,.31]}),tirS:i({hip:[0,-.07,.11],hy:.34,sp:[.2,.28,0],hd:[-.1,-.52],G:[-.1,.87,.26],D:[.08,.22,.97],N:[1,0,0],L:[.34,.6,-.08],fl:[.15,0,.2]}),tirT:i({hip:[0,-.05,.07],hy:.2,sp:[.12,.18,0],hd:[-.06,-.32],G:[-.16,.86,.24],D:[.04,.45,.89],N:[1,0,0],L:[.3,.62,.02],fl:[.15,0,.2]}),orbA:i({hip:[0,-.03,-.03],hy:-.1,sp:[-.1,0,0],hd:[-.12,.08],G:[-.21,.92,.14],D:[.12,.99,.05],L:[.17,.9,.22]}),orbB:i({hip:[0,-.055,-.05],hy:-.16,sp:[-.16,-.06,0],hd:[-.16,.12],G:[-.2,.97,.12],D:[.16,.98,.02],L:[.15,.95,.2]}),orbS:i({hip:[0,-.075,.09],hy:.02,sp:[.24,.04,0],hd:[-.18,0],G:[-.17,.88,.24],D:[.1,.42,.9],N:[1,0,0],L:[.16,.87,.28],fl:[.16,0,.19]}),solA:i({hip:[0,.004,-.02],hy:0,sp:[-.17,0,0],hd:[-.2,0],G:[-.22,1,.12],D:[.03,.99,.1],L:[.24,.98,.1],fl:[.15,.02,.09]}),solS:i({hip:[0,-.13,.02],hy:0,sp:[.34,0,0],hd:[-.16,0],G:[-.2,.74,.24],D:[.02,.93,-.36],L:[.3,.62,.2],fl:[.19,0,.15],fr:[-.18,0,-.15]}),cielA:i({hip:[0,-.01,-.03],hy:-.12,sp:[-.2,0,0],hd:[-.38,.06],G:[-.25,1.05,.03],D:[-.06,.97,-.22],L:[.26,1.04,.05]}),cielB:i({hip:[0,.008,-.045],hy:-.16,sp:[-.27,0,0],hd:[-.46,.06],G:[-.24,1.09,-.01],D:[-.08,.93,-.36],L:[.27,1.08,.02]}),cielS:i({hip:[0,-.1,.07],hy:.1,sp:[.36,.06,0],hd:[-.2,-.1],G:[-.17,.78,.27],D:[.06,.4,.91],N:[1,0,0],L:[.24,.7,.26],fl:[.17,0,.19]}),rireA:i({hip:[0,-.02,-.03],hy:-.05,sp:[-.2,0,0],hd:[-.22,0],G:[-.29,.74,.1],D:[.03,.99,.02],L:[.13,.66,.21],lp:[1,-.2,-.3]}),rireS:i({hip:[0,-.05,.01],hy:0,sp:[.05,0,0],hd:[-.42,0],G:[-.29,.74,.13],D:[.03,.99,-.1],L:[.12,.64,.22],lp:[1,-.2,-.3],fl:[.17,0,.08],fr:[-.17,0,-.08]}),parade:i({hip:[0,-.06,-.07],hy:-.12,sp:[.06,-.06,0],hd:[.02,.16],G:[-.1,.82,.29],D:[.24,.96,.1],L:[.16,.88,.3],fl:[.17,0,.14],fr:[-.17,0,-.2]})})}var Q_={tir:{w:[[0,"garde"],[.45,"tirA"],[1,"tirB"]],s:[[0,"tirB"],[.1,"tirS"],[.38,"tirT"],[.95,"garde"]]},orbe:{w:[[0,"garde"],[.4,"orbA"],[1,"orbB"]],s:[[0,"orbB"],[.11,"orbS"],[.4,"orbS"],[1,"garde"]],tour:1},sol:{w:[[0,"garde"],[.7,"solA"],[1,"solA"]],s:[[0,"solA"],[.12,"solS"],[.55,"solS"],[1.15,"garde"]]},ciel:{w:[[0,"garde"],[.5,"cielA"],[1,"cielB"]],s:[[0,"cielB"],[.13,"cielS"],[.42,"cielS"],[1.05,"garde"]]},rire:{w:[[0,"garde"],[1,"rireA"]],s:[[0,"rireA"],[.14,"rireS"],[1.7,"rireS"],[2.3,"garde"]],ri:1}},_p=new Set(["garde","plante","genou","rireA","rireS","solS"]);var Ia=class{constructor(e){let t=this.M=dl[e.startsWith("felipe")?"felipe":"tuskhan"],n=t.RG;this.RG=n,this.FX=t.fx,this.look=e,this.dark=e.endsWith("_n")||e=="reflet",this.h=t.h,this.o={h:this.h,float:0},this.g=new Ct,this.rig=new Ct,this.g.add(this.rig),this.rig.scale.setScalar(this.h);let s=Ur(t.src.scene);this.rig.add(s),this.b={},s.traverse(a=>{a.isBone&&(this.b[a.name]=a),a.isMesh&&(this.mesh=a,a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.material=this.mat||=vp(a.material,this.dark,t.rouge??1))}),s.traverse(a=>{a.isSkinnedMesh?this.mesh=a:a.isMesh&&(this.epee=a)}),this.rig.add(this.epee),this.main=Ur(t.mainS.scene),this.fg={},this.main.traverse(a=>{a.isBone&&(this.fg[a.name.slice(2)]=a),a.isMesh&&(a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.material=vp(a.material,this.dark,t.rouge??1),a.material.userData.fl=this.mat.userData.fl)}),this.main.visible=!1,this.rig.add(this.main),this.fw_={g:0,r:0},this.mesh.geometry=this.mesh.geometry.clone(),this.g.userData.lod={mesh:this.mesh,full:this.mesh.geometry.index,ix:t.LOD,sp:t.SP,open:!1},this.J={},this.rest={},this.g.updateMatrixWorld(!0);let r=this.rig.matrixWorld.clone().invert();for(let a in this.b)this.J[a]=this.b[a].getWorldPosition(dt()).applyMatrix4(r),this.rest[a]=this.b[a].position.clone();this.limb={R:["armR","foreR","handR"],L:["armL","foreL","handL"],FL:["legL","shinL","footL"],FR:["legR","shinR","footR"]},this.gAx={R:n.aR,L:n.aL},this.gOff=n.gR.clone().sub(this.J.handR),this.fOff=n.gL.clone().sub(this.J.handL),this.skA=[0,1,2,3,4,5].map(a=>({d:dt(Math.sin(a*Math.PI/3),0,Math.cos(a*Math.PI/3)),a:0,v:0})),this.c=Float32Array.from(this.FX.plante),this.g_=new Float32Array(Tn),this.tm=new Float32Array(Tn),this.ox=new Float32Array(Tn),this.ov=new Float32Array(Tn),this.pc=Float32Array.from(this.c),this.cv=new Float32Array(Tn),this.w=12,this.t=Math.random()*6,this.name="plante",this.src={p:"plante"},this.sw=Math.floor(Math.random()*2),this.s={f:0,tk:0,el:0,st:0,z:0},this.sT={f:0,tk:0,el:0,st:0,z:0},this.sv={z:0},this.run=0,this.ph=0,this.sp={x:0,vx:0,z:0,vz:0,px:0,pz:0},this.trail=null}to(e,t=12){this.M.mage&&e.k=="idle"&&(e={p:"garde"}),this.src=e,this.w=t,this.sample(this.g_,0);let{c:n,g_:s,ox:r,ov:a,cv:o}=this;for(let l of wu){let c=0;for(let h=0;h<4;h++)c+=n[l+h]*s[l+h];if(c<0)for(let h=0;h<4;h++)n[l+h]*=-1,o[l+h]*=-1,this.pc[l+h]*=-1}for(let l=0;l<Tn;l++)r[l]=n[l]-s[l],a[l]=Je(o[l],-6,6)*.7}clip(e,t,n){let[s,r]=ul[e],a=Je(t*30,0,r-1),o=Math.min(r-2,Math.floor(a)),l=a-o,c=(s+o)*Tu,h=c+Tu;for(let u=0;u<Tn;u++)n[u]=fl[c+u]+(fl[h+u]-fl[c+u])*l;return(r-1)/30}sample(e,t){let n=this.src,s=this.M.mage;if(n.p){if(e.set(this.FX[n.p]),s&&(this.sT.pl=+_p.has(n.p),n.p=="garde")){let a=this.t;e[Li]+=Math.sin(a*.9)*.022,e[Li+1]+=Math.sin(a*1.3+1)*.026,e[Li+2]+=Math.sin(a*.7)*.014,e[$n]+=Math.sin(a*.6)*.01,e[Ot]+=Math.sin(a*.6+.5)*.008}return}if(n.g){let a=Q_[n.g],o,l;n.ph=="w"?(n.u=Math.min(1,n.u+t/n.d),o=a.w,l=n.u):(n.t+=t,o=a.s,l=n.t,l>=o[o.length-1][0]&&(n.end=!0));let c=0;for(;c<o.length-2&&l>=o[c+1][0];)c++;let h=this.FX[o[c][1]],u=this.FX[o[c+1][1]],d=Je((l-o[c][0])/(o[c+1][0]-o[c][0]),0,1),f=n.ph=="s"&&c==0?1-(1-d)**2.2:jt(d);for(let x=0;x<Tn;x++)e[x]=h[x]+(u[x]-h[x])*f;for(let x of wu){let m=0;for(let y=0;y<4;y++)m+=h[x+y]*u[x+y];let p=0;for(let y=0;y<4;y++)e[x+y]=h[x+y]+((m<0?-1:1)*u[x+y]-h[x+y])*f,p+=e[x+y]**2;p=Math.sqrt(p)||1;for(let y=0;y<4;y++)e[x+y]/=p}this.sT.pl=+_p.has(o[f>.5?c+1:c][1]);let g=(x,m)=>{let p=m.multiply(new Ut(e[x],e[x+1],e[x+2],e[x+3]));e[x]=p.x,e[x+1]=p.y,e[x+2]=p.z,e[x+3]=p.w};if(a.tour&&n.ph=="w"){let x=jt(Je(l*3,0,1))*.42,m=l*n.d*9.5;g(gn,Et(Math.cos(m)*x,0,Math.sin(m)*x)),e[Ot]+=Math.sin(m)*.022,e[Ot+2]+=Math.cos(m)*.022,e[Li]+=Math.cos(m+2)*.05,e[Li+1]+=Math.sin(m+2)*.05}if(n.ph=="w"&&l>=.75){let x=(l-.75)*.024;e[Ot+1]+=Math.sin(this.t*61)*x,e[Li+1]+=Math.sin(this.t*53)*x}if(a.ri&&n.ph=="s"){let x=1-jt(Je((l-1.3)/.5,0,1)),m=Math.abs(Math.sin(l*14.5))*x;e[$n+1]+=m*.016,g(An,Et(-m*.13,0,Math.sin(l*7)*.03*x)),g(Di,Et(-m*.1,Math.sin(l*5)*.08*x,0)),e[Li+2]+=m*.02}return}let r=(ul[n.k][1]-1)/30;if(n.k=="idle"){n.t=((n.t||0)+t*.42)%r,this.clip("idle",n.t,e);let a=Et(-.52,.1,0).multiply(new Ut(e[gn],e[gn+1],e[gn+2],e[gn+3]));e[gn]=a.x,e[gn+1]=a.y,e[gn+2]=a.z,e[gn+3]=a.w,e[Ot+1]-=.045,e[Ot+2]-=.03;return}if(n.at){let a=n.at;if(n.ph!="z")if(n.ph=="w"){n.u=Math.min(1,n.u+t/n.d);let o=n.u,l=o<.62?.9*(1-(1-o/.62)**2.4):.9+.1*jt((o-.62)/.38);n.t=a.a+(a.w-a.a)*l}else{let o=1.55*(a.i-a.w)/n.lead;n.v<1?(n.v=Math.min(1,n.v+t/n.lead),n.t=a.w+(a.i-a.w)*n.v**1.55):n.t+=t*(.85+(o-.85)*Math.exp(-(n.t-a.i)/.09)),n.t>=r-.05&&!n.end&&(n.end=!0)}}else n.t=Math.min(r,(n.t||0)+t*(n.r||1));if(this.clip(n.k,n.t,e),s){let a=this.FX.garde;for(let o=Ot;o<=Ca;o++)e[o]=a[o];this.sT.pl=+(n.k!="death"&&n.k!="dodge")}n.at&&this.heavy(e,n),n.t>=r-.001&&!n.hold&&(n.end=!0)}heavy(e,t){let n=t.at,s=t.t<n.w?jt(Je((t.t-n.a)/(n.w-n.a),0,1)):Math.max(0,1-(t.t-n.w)/(n.i-n.w)*1.6),r=jt(Je((t.t-n.w)/(n.i-n.w),0,1))*(1-jt(Je((t.t-n.i-.22)/.4,0,1))),a=(l,c,h)=>{let u=new Ut(e[l],e[l+1],e[l+2],e[l+3]),d=h?u.multiply(c):c.clone().multiply(u);e[l]=d.x,e[l+1]=d.y,e[l+2]=d.z,e[l+3]=d.w},o=Math.max(s,r);if(e[Ca]=1,e[Ot+1]+=.085*s-.06*r,e[Ot+2]+=-.035*s+.045*r,e[Ot]*=1-.5*o,a(An,Et(-.2*s+.3*r,0,0)),a(gn,Et(-.3*s-.02*r,0,0)),e[$n+1]+=.012*s-.075*r,e[$n+2]+=-.045*s+.1*r,e[Pa+2]+=.1*r+.03*s,e[Pa+1]+=.1*Math.sin(Math.PI*Je((t.t-n.w+.06)/(n.i-n.w+.05),0,1))*(t.t<n.i?1:0),a(Di,Et(.1*s-.22*r,0,0)),n.ro){let l=n.ro*o,c=Math.cos(l),h=Math.sin(l),u=e[Ot],d=e[Ot+1]-.74;e[Ot]=u*c-d*h*.55,e[Ot+1]=.74+u*h*.55+d*(.35+.65*c),a(gn,Et(0,0,l)),a(An,Et(0,n.ro*(.55*s-.75*r),0))}}kick(e,t,n=0){let s=this.ov;s[An]+=e,s[An+1]+=t,s[$n+2]+=n,s[Di]-=e*.6,s[Ot+1]+=Math.abs(e)*.1,s[Ot+2]+=n*.5}pose(e,t=600,n){if(e=="rage"?this.apres=n:this.rg=null,this.dead&&e!="dead"&&e!="idle!")return;let s=this.name;e=="idle!"&&(this.dead=!1,e="idle");let r=this.sT,a=t/1e3;if(this.cut=0,r.tk=r.el=0,this.M.mage){if(r.f=0,r.st=.25,e=="windup"||e=="cast"){this.to({g:n||"tir",ph:"w",u:0,d:a,t:0},Je(6/a,7,14)),this.name=e;return}if(e=="strike"||e=="release"){let o=this.src;(!o.g||o.ph!="w")&&this.to(o={g:"tir",ph:"w",u:1,d:.1,t:0},16),o.ph="s",o.t=0,this.cut=o.g=="rire"?0:.26,o.g=="rire"&&this.onRoar?.(1.7),this.ov[$n+2]+=o.g=="rire"?0:.7,this.name=e;return}if(e=="win"){this.to({g:"rire",ph:"w",u:0,d:.6,t:0},8),this.roarAt=.62,this.name=e;return}if(e=="rage"){this.rg={i:0,t:0,L:[["sol",.62,.12],["orbe",.85,.11],["ciel",.85,.13]]},this.name=e;return}if(e=="idle"&&this.src.g&&this.src.ph=="s"&&!this.src.end){this.name=e;return}}if(e=="windup"||e=="cast"){let o=e=="cast"&&this.dark,l=e=="cast"?o?J_:null:jn[this.sw%jn.length];r.f=r.st=1,r.z=0,r.tk=-.35,r.el=.3,l?this.to({k:l.k,at:l,ph:"w",u:0,d:a,t:l.a},Je(7/a,7,15)):(this.to({p:"inspire"},6.5),r.st=0,r.tk=.7,r.el=-.25)}else if(e=="strike"||e=="release"){this.sw++,r.tk=.4;let o=this.src;o.at?(o.ph="s",o.v=0,o.lead=n||.12,this.cut=o.lead+.2):this.roar(1.5)}else if(e=="parry")r.f=r.st=1,r.tk=-.3,s=="parry"?(this.kick(-3.2,.8,-1.1),this.sv.z-=1.6):this.to({p:"parade"},26);else if(e=="dodge")r.f=r.st=1,this.to({k:"dodge",t:.03,r:1.05},20),r.z=-1,this.zT=.4,r.tk=.5;else if(e=="hit")r.f=r.st=1,this.hn=!this.hn,this.to({k:this.hn?"hitA":"hitB",t:.03,r:.95},24),this.kick(-2.6,this.hn?1.4:-1.4,-.9),this.sv.z-=1.4,r.tk=.9,r.el=.8;else if(e=="broken")r.f=r.st=0,this.to({p:"genou"},6.5),r.tk=.3;else if(e=="plante")r.f=r.st=0,this.to({p:"plante"},5);else if(e=="dead")this.dead=!0,r.f=1,r.st=0,this.to({k:"death",t:.1,r:1,hold:1},9),r.tk=.6;else if(e=="rage")r.f=r.st=1,r.tk=-.9,r.el=1.2,this.rg={i:0,t:0,L:[[jn[1],.46,.13],[jn[2],.44,.12],[jn[0],.7,.11]]};else if(e=="win")r.f=1,r.st=.4,r.st=0,this.to({p:"inspire"},6.5),r.tk=.7,r.el=-.25,this.roarAt=.62;else if(e=="idle"){r.f=r.st=1,r.z=0;let o=this.src;if(o.at&&o.ph=="s"&&!o.end||(o.k=="hitA"||o.k=="hitB")&&!o.end){this.name=e;return}this.to({k:"idle",t:o.t0||0},s=="plante"||s=="broken"?4.5:8)}this.name=e}rage(e){let t=this.rg,n=this.sT;if(this.name!="rage"){this.rg=null;return}let s=t.L[t.i];if(!t.on){t.on=1;let[r,a]=s;this.M.mage?(this.to({g:r,ph:"w",u:0,d:a,t:0},Je(6/a,7,14)),this.onFrappe?.(-1,t.i,a)):this.to({k:r.k,at:r,ph:"w",u:0,d:a,t:r.a},Je(7/a,9,16)),n.tk=-1.2,n.el=1.3}if(t.t+=e,t.on==1&&t.t>=s[1]){t.on=2;let r=this.src;r.ph="s",r.v=0,r.lead=s[2],this.cut=s[2]+.2,n.tk=.5,n.el=.2,r.t=this.M.mage?0:r.t,this.onFrappe?.(0,t.i)}t.on==2&&t.t>=s[1]+s[2]&&(t.on=3,this.onFrappe?.(1,t.i),this.M.mage||(this.ov[An]+=1.4,this.ov[$n+1]-=.5,this.ov[Di]+=1.6)),t.on==3&&t.t>=s[1]+s[2]+.17&&t.i<t.L.length-1?(t.i++,t.t=0,t.on=0):t.on==3&&t.i==t.L.length-1&&t.t>=s[1]+s[2]+.62&&(this.rg=null,this.pose(this.apres||"idle"))}roar(e){if(this.M.mage){let n=this.src;n.g=="rire"&&(n.ph="s",n.t=0),this.onRoar?.(e);return}let t=this.sT;t.f=1,t.st=0,t.tk=-1.75,t.el=1.5,this.to({p:"rugit"},17),this.ov[$n+2]+=1.2,this.ov[An]+=2.2,this.roarT=this.roarD=e,this.onRoar?.(e)}snap(e){if(this.M.mage&&e.startsWith("g:")){let[,s,r]=e.split(":");this.snap("idle"),this.src=r=="s"?{g:s,ph:"s",t:.2,d:1}:{g:s,ph:"w",u:+r,d:1e9,t:0},this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.name=e,this.s.pl=this.sT.pl;return}this.sgR=this.sgL=void 0;let t={plante:["p","plante",0],idle:["k","idle",1],parry:["p","parade",1],broken:["p","genou",0],w1:[jn[0],.66,1],s1:[jn[0],.85,1],w2:[jn[1],.66,1],s2:[jn[1],.85,1],w3:[jn[2],.66,1],s3:[jn[2],.85,1],win:["p","rugit",1],ins:["p","inspire",1],dodge:["k","dodge",1,.2],hit:["k","hitB",1,.2],d2:["k","death",1,2.6],c1:["k","cheer",1,.7]}[e]||["k","idle",1];this.src=t[0]=="p"?{p:t[1]}:t[0]=="k"?{k:t[1],t:t[3]||0,r:0,hold:1}:{k:t[0].k,at:t[0],ph:"z",t:t[1],hold:1},this.M.mage&&this.src.k=="idle"&&(this.src={p:"garde"}),this.M.mage&&this.src.p=="parade"&&(this.src={p:"parade"}),this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.ox.fill(0),this.ov.fill(0),this.cv.fill(0);let n=this.M.mage?0:t[2];this.s.pl=this.sT.pl,Object.assign(this.s,{f:n,st:t[0]=="p"||e=="d2"?0:n,z:0}),Object.assign(this.sT,this.s),this.name=e,this.run=0,this.move=null}goto(e,t,n){this.move={x0:this.g.position.x,z0:this.g.position.z,x:e,z:t,t:0,d:n/1e3}}bond(e,t,n){let s=this.g.position;this.bo={x0:s.x,z0:s.z,x:e,z:t,t:0,d:n/1e3,a:.24,v:.4,l:0},this.move=null,this.ov[An]+=1.1}mid(e,t=.6){return e.copy(this.g.position).setY(this.h*t)}tip(e,t=.72){return e.set(0,t*this.M.tk,0).applyMatrix4(this.epee.matrixWorld)}flash(e=16777215,t=1){this.fc=new _e(e),this.fs=t}doigts(e,t,n,s){let r=e<.9,a=this.main,o=this.g.userData.lod;if(a.visible=r,o.open!=r&&(o.open=r,this.mesh.geometry.setDrawRange(0,r?this.M.SP[0]:1/0)),!r)return;let l=this.fw_,c=1-Math.exp(-9*n),h=this.src.p;l.g+=((h=="rugit"?1:h=="inspire"?.55:this.src.g&&this.src.g!="rire"?.75:h=="parade"&&this.M.mage?.9:h=="garde"?.3:0)-l.g)*c,l.r+=(Math.max(s*.8,this.dead?.25:0)-l.r)*c;let u=jt(Je((e-.3)/.55,0,1)),d=l.g*(1-u),f=Math.max(u,l.r),g=this.t,x=dt(1,0,0),m=Et(-.1+.28*d-.1*u,0,.1*(1-u));a.quaternion.copy(t).multiply(this.M.MB).multiply(Et(0,1.15*(1-l.g)*(1-f),0)).multiply(m),a.position.copy(this.mp("handL")).add(dt(.012*u,-.03*u,0).multiplyScalar(this.M.id=="felipe"?.7:1).applyQuaternion(a.quaternion)),[["i",.3,.42,.26],["m",.4,.5,.3],["a",.5,.56,.34],["o",.56,.58,.36]].forEach(([M,v,R,w],T)=>{let E=Math.sin(g*1.3+T*.7)*.03+d*Math.sin(g*47+T*2)*.025,b=(_,P,N)=>(_+=(P-_)*d,_+(N-_)*f);this.fg[M+1].quaternion.setFromAxisAngle(x,-(b(v,-.12,1.35)+E)).premultiply(Et(0,0,(1.5-T)*-.07*d*(1-f)+(1.5-T)*.06*(1-d))),this.fg[M+2].quaternion.setFromAxisAngle(x,-(b(R,.78,1.45)+E)),this.fg[M+3].quaternion.setFromAxisAngle(x,-(b(w,.62,.95)+E))});let p=dt(-.62,.3,.55).normalize(),y=(M,v)=>this.fg["p"+M].quaternion.setFromAxisAngle(p,v);y(1,.22-.32*d+.35*f),y(2,.18+.22*d+.35*f),y(3,.2+.3*d+.45*f)}ik(e,t,n){let[s,r,a]=this.limb[e],o=this.J,l=this.b[s],c=this.b[r],h=this.mp(s),u=this.mq(l.parent),d=o[r].distanceTo(o[s]),f=o[a].distanceTo(o[r]),g=t.clone().sub(h),x=d+f,m=g.length()/x,p=x*(m<.9?Math.max(.12,m):.9+.095*(1-Math.exp(-(m-.9)/.095)));g.normalize();let y=Je((d*d+p*p-f*f)/(2*d*p),-1,1),M=n.clone().addScaledVector(g,-n.dot(g)).normalize(),v=h.clone().addScaledVector(g,d*y).addScaledVector(M,d*Math.sqrt(1-y*y)),R=h.clone().addScaledVector(g,p),w=o[r].clone().sub(o[s]),T=o[a].clone().sub(o[r]),E=dt().crossVectors(w,T),b=v.clone().sub(h),_=R.clone().sub(v),P=dt().crossVectors(b,_);(e[0]=="F"||E.lengthSq()<1e-6)&&E.set(1,0,0),P.lengthSq()<1e-7&&P.copy(E);let N=Ls(b,P).multiply(Ls(w,E).invert()),F=Ls(_,P).multiply(Ls(T,E).invert());return l.quaternion.copy(u.clone().invert().multiply(N)),c.quaternion.copy(N.clone().invert().multiply(F)),F}mq(e){let t=Zn(),n=[];for(;e&&e.isBone;)n.push(e),e=e.parent;for(let s of n.reverse())t.multiply(s.quaternion);return t}mp(e){let t=dt(),n=this.b[e];for(;n&&n.isBone;)t.applyQuaternion(n.quaternion).add(n.position),n=n.parent;return t}update(e){if(this.cut>0&&e>.007){let t=Math.min(8,Math.ceil(e/.006));for(let n=0;n<t;n++)this.step(e/t)}else this.step(e)}step(e){this.t+=e,this.rg&&this.rage(e),this.roarAt>0&&(this.roarAt-=e)<=0&&this.name=="win"&&this.roar(1.6),this.roarT>0&&(this.roarT-=e);let{c:t,g_:n,ox:s,ov:r,cv:a,pc:o,tm:l,b:c,J:h,s:u,sT:d}=this,f=Math.min(e,.033),g=!this.dead;if(this.sample(n,e),this.src.end){let X=this.src.k;g&&X!="cheer"?this.rg?this.src.end=!1:((this.name=="strike"||this.name=="release"||this.name=="hit"||this.name=="dodge")&&(this.name="idle"),this.sT.f=this.sT.st=1,this.sT.tk=this.sT.el=0,this.to({k:"idle",t:0},6)):this.src.end=!1}let x=this.w,m=Math.max(1,Math.ceil(f/.009)),p=f/m;for(let X=0;X<m;X++)for(let le=0;le<Tn;le++)r[le]+=(-x*x*s[le]-1.75*x*r[le])*p,s[le]+=r[le]*p;for(let X=0;X<Tn;X++)t[X]=n[X]+s[X];for(let X of wu){let le=Math.hypot(t[X],t[X+1],t[X+2],t[X+3])||1;for(let Te=0;Te<4;Te++)t[X+Te]/=le}if(this.M.mage&&(d.f=0,u.pl=(u.pl??1)+((d.pl??1)-(u.pl??1))*(1-Math.exp(-13*f))),e>1e-5)for(let X=0;X<Tn;X++)a[X]+=((t[X]-o[X])/e-a[X])*.5,o[X]=t[X];for(let X of["f","tk","el","st"])u[X]+=(d[X]-u[X])*(1-Math.exp(-(X=="f"?9:X=="st"?7:11)*f));this.zT>0&&(this.zT-=e)<=0&&(d.z=0);{let X=d.z<u.z?12.5:7.5;this.sv.z+=(X*X*(d.z-u.z)-2*X*this.sv.z)*f,u.z+=this.sv.z*f}let y=0;if(this.move){let X=this.move,le=this.g.position.x,Te=this.g.position.z;X.t=Math.min(X.d,X.t+e);let pe=X.t/X.d,Ee=pe*pe*pe*(pe*(6*pe-15)+10)*.45+jt(pe)*.55;this.g.position.x=X.x0+(X.x-X.x0)*Ee,this.g.position.z=X.z0+(X.z-X.z0)*Ee;let z=this.g.position.x-le,re=this.g.position.z-Te,Y=Math.hypot(z,re);e>1e-5&&(y=Y/e),this.fw=z*Math.sin(this.g.rotation.y)+re*Math.cos(this.g.rotation.y)>=0,this.ph+=Y/(this.fw?2.7:1.9),X.t>=X.d&&(this.move=null)}let M=0,v=0,R=0,w=0,T=0;if(this.bo){let X=this.bo;X.t+=e;let le=X.t,Te=X.a,pe=X.a+X.v,Ee=Je((le-Te)/X.v,0,1),z=Je((le-pe)/.34,0,1),re=Ee<1?.86*(Ee*.82+.18*(1-(1-Ee)**2)):.86+.14*(1-(1-z)**3),Y=le-pe;this.g.position.x=X.x0+(X.x-X.x0)*re,this.g.position.z=X.z0+(X.z-X.z0)*re,T=4*Ee*(1-Ee)*.34,v=Math.sin(Math.PI*Je(Ee*1.05,0,1));let te=jt(Je(le/Te,0,1))*(1-jt(Je((le-Te)/.1,0,1))),ve=Y>-.05?Math.exp(-Math.max(0,Y)*4.6)*Math.cos(Math.max(0,Y)*6.2)*jt(Je((Y+.05)/.13,0,1)):0;M=.085*te+.125*ve-.02*v,R=.3*te-.16*v+.42*ve,w=Math.max(v,jt(Je((Y+.06)/.08,0,1))*(1-jt(Je((Y-.28)/.5,0,1)))),!X.l&&le>=Te&&(X.l=1,this.ov[Ot+1]-=.5,this.ov[Ot+2]+=.5,this.onSaut?.(0)),X.l==1&&Y>=0&&(X.l=2,this.ov[Ot+1]-=1.5,this.ov[Di]+=1.3,this.ov[An+1]+=.5,this.onSaut?.(1)),Y>.95&&(this.bo=null)}this.run+=(Je(y/2.6,0,1)-this.run)*(1-Math.exp(-(y?16:11)*f));let E=this.run,b=t,_=this.P_??=new Float32Array(Tn);if(_.set(t),E>.01){let X=this.fw===!1?"back":"run",le=(ul[X][1]-1)/30;this.clip(X,this.ph%1*le,l);let Te=(pe,Ee,z)=>{let re=1;if(Ee==4){let Y=0;for(let te=0;te<4;te++)Y+=_[pe+te]*l[pe+te];Y<0&&(re=-1)}for(let Y=0;Y<Ee;Y++)_[pe+Y]+=(l[pe+Y]*re-_[pe+Y])*z;if(Ee==4){let Y=Math.hypot(_[pe],_[pe+1],_[pe+2],_[pe+3]);for(let te=0;te<4;te++)_[pe+te]/=Y}};Te($n,3,E),Te(pl,4,E),Te(An,4,E*.6),Te(Di,4,E*.5),Te(Pa,3,E),Te(ml,4,E),Te(Au,3,E),Te(gl,4,E)}let P=X=>dt(_[X],_[X+1],_[X+2]),N=X=>new Ut(_[X],_[X+1],_[X+2],_[X+3]).normalize(),F=g?Math.sin(this.t*1.5):0,q=g?Math.sin(this.t*1.5-.7):0,j=u.st*(1-E),B=g?Math.sin(this.t*.63):0;this.rig.position.set(0,T,u.z),this.rig.rotation.x=0;let K=P($n);K.y-=.028*j,K.z+=.02*j,K.x+=B*.006,K.y+=F*.003-M,K.z+=-.045*R-.03*v;let L=N(pl),H=N(An).multiply(Et(R,w*-.1,0)),V=N(Di).multiply(Et(-R*.55,0,0));L.multiply(Et(0,-.2*j,B*.012)),c.hips.position.copy(h.hips).add(K),c.hips.quaternion.copy(L);let ne=Zn().slerp(H,.45);c.spine.quaternion.copy(ne).multiply(Et(F*.01,0,0)),c.chest.quaternion.copy(ne.clone().invert().multiply(H)).multiply(Et(-F*.018,.1*j,-B*.01));let Me=1+F*.008;c.chest.scale.set(Me,Me,1+F*.015);let be=Zn().slerp(V,.5);c.neck.quaternion.copy(be);let Z=this.roarT>0?Math.min(1,this.roarT/.5)*Math.min(1,(this.roarD-this.roarT)/.12):0,oe=Math.sin(this.t*71)*.022*Z;c.head.quaternion.copy(be.clone().invert().multiply(V)).multiply(Et(oe+q*.014,.1*j+Math.sin(this.t*.43)*.05*+g*(1-Z)+Math.sin(this.t*53)*.02*Z,Math.sin(this.t*.6)*.015));for(let[X,le,Te,pe]of[["FL",Pa,ml,1],["FR",Au,gl,-1]]){let Ee=P(le),z=N(Te);Ee.z+=(pe>0?.085:-.055)*j,Ee.x+=pe*-.012*j,Ee.y+=h[this.limb[X][2]].y,w>0&&(Ee.z+=(pe>0?.085:-.12)*w,Ee.x+=pe*.018*w,Ee.y+=(pe>0?.035:.075)*v,z.multiply(Et((pe>0?-.25:.55)*v,0,0)));let re=pe>0?.1*j:-.28*j;this.ik(X,Ee,dt(pe*.3,0,1).applyQuaternion(Zn().slerp(L,.6)));let Y=this.limb[X][2];c[Y].quaternion.copy(this.mq(c[Y].parent).invert()).multiply(Et(0,re,0)).multiply(z)}let fe=this.mq(c.chest),D=this.mp("chest"),ie=X=>X.sub($_).add(this.M.dG).applyQuaternion(fe).add(D),he=ie(P(Ot).add(dt(0,q*.004,0))),de=fe.clone().multiply(N(gn)),we=Ru.clone().applyQuaternion(de),Ie=fe.clone().invert(),je=(X,le)=>{let Te=this.b["clav"+X];Te.quaternion.identity();let pe=this.mp("arm"+X),Ee=this.mp("clav"+X),z=le.clone().sub(pe),re=this.len||=h.foreR.distanceTo(h.armR)+h.handR.distanceTo(h.foreR),Y=z.length()/re;z.normalize().multiplyScalar(Je((Y-.5)*.1,0,.055)),z.y+=Je((le.y-pe.y)/re,-.2,1)*.035;let te=pe.clone().sub(Ee).applyQuaternion(Ie).normalize(),ve=pe.clone().add(z).sub(Ee).applyQuaternion(Ie).normalize();Te.quaternion.setFromUnitVectors(te,ve)},O=(X,le,Te)=>{let pe=Zn().setFromUnitVectors(X,le),Ee=2*Math.acos(Je(Math.abs(pe.w),0,1));return Ee>Te?Zn().slerp(pe,Te/Ee):pe},st=f,ke=(X,le,Te,pe,Ee,z,re,Y)=>{je(X,le);let te=this[Y]||=fe.clone(),ve,ye=this.src.p=="plante"||this.src.p=="genou"?this.M.sg:1,Xe=Ee.clone().multiplyScalar(ye),ut="sg"+X,Bt=te.clone();this[ut]===void 0&&(this[ut]=ye),this[ut]!=ye&&(this[ut]=ye,this["tr"+ut]=.32);{let _n=this.mp("arm"+X),li=le.clone().sub(Te.clone().applyQuaternion(te)),ms=li.clone().sub(_n).normalize(),Oi="cou"+X,kn=this[Oi]||0,Ha=re.clone(),gs=Bi=>{let Ul=this.ik(X,li,Ha.clone().applyAxisAngle(ms,Bi)),Wa=Math.acos(Je(pe.clone().applyQuaternion(Ul).dot(Xe),-1,1));return z*Wa*Wa+.22*Bi*Bi+(1-z)*Bi*Bi},Ga=(gs(kn+.12)-gs(kn-.12))/.24;this[Oi]=Je(kn-Je(Ga*14,-5,5)*st,-1.35,1.35),re.applyAxisAngle(ms,this[Oi])}for(let _n=0;_n<6;_n++){ve=this.ik(X,le.clone().sub(Te.clone().applyQuaternion(te)),re);let li=pe.clone().applyQuaternion(ve),ms=li.dot(Xe),Oi=Je((ms+.87)/.6,0,1),kn=ve.clone().slerp(O(li,Xe,1.9).multiply(ve),jt(Oi)*z);te=_n?te.clone().slerp(kn,.6):kn}this["tr"+ut]>0&&(this["tr"+ut]-=st,te=Bt.slerp(te,1-Math.exp(-st*16))),this[Y]=te,ve=this.ik(X,le.clone().sub(Te.clone().applyQuaternion(te)),re);let at=ve.clone().invert().multiply(te),Kt=h["hand"+X].clone().sub(h["fore"+X]).normalize(),vn=dt(at.x,at.y,at.z).dot(Kt),Va=new Ut(Kt.x*vn,Kt.y*vn,Kt.z*vn,at.w).normalize(),kr=Zn().slerp(Va,.55);return this.b["tw"+X].quaternion.copy(kr),this.b["hand"+X].quaternion.copy(kr.clone().invert().multiply(at)),te},Ve=Je(_[Ca],0,1)*Je(u.f,0,1);if(Ve>.01){let X=h.foreL.distanceTo(h.armL)+h.handL.distanceTo(h.foreL),le=this.mp("armL"),Te=this.fOff.clone().applyQuaternion(this.hL||fe);for(let pe=0;pe<3;pe++){let Ee=le.clone().sub(he).addScaledVector(we,this.RG.sp).add(Te),z=Ee.length()-.93*X;z>0&&he.addScaledVector(Ee.normalize(),z*jt(Ve))}}if(this.M.bide){let[X,le,Te]=this.M.bide,pe=this.mp("ventre"),Ee=he.clone().sub(pe).applyQuaternion(Ie);if(Math.hypot(Ee.x/X,Ee.y/le,Ee.z/Te)<1&&Ee.z>-.05){let re=Te*Math.sqrt(Math.max(0,1-(Ee.x/X)**2-(Ee.y/le)**2));re>Ee.z&&(Ee.z=re,he.copy(Ee.applyQuaternion(fe).add(pe)))}}let De=0,rt=ke("R",he,this.gOff,this.RG.aR,we,1,P(wp).normalize().applyQuaternion(fe),"hQ"),Ue=this.mp("handR").add(this.gOff.clone().applyQuaternion(rt)),I=this.epee;if(this.M.sl1){let X=we.y>.5?Je(.696-Ue.y/we.y,0,.45):this.M.sl0;De=this.M.mage?.17+(X-.17)*jt(Je(u.pl,0,1)):X+(this.M.sl1-X)*jt(Je(u.f,0,1))}I.position.copy(Ue).addScaledVector(we,De),I.quaternion.copy(Ls(we,Ap.clone().applyQuaternion(de)));let A=Je(_[Ca],0,1)*Je(u.f,0,1),$=ie(P(Li)).lerp(Ue.clone().addScaledVector(we,-this.RG.sp),A),ae=ke("L",$,this.fOff,this.RG.aL,we,A,P(Tp).normalize().applyQuaternion(fe),"hL");this.doigts(A,ae,f,E);let ce=2*H.x+2*L.x,se=2*H.y+2*L.y,Ne=2*V.x,ue=this.sp,Ce=c.hips.position.x*this.h+se*.55,lt=this.g.position.x*(this.g.rotation.y>0?1:-1)+u.z+(K.z+ce*.35)*this.h;if(f>1e-4){let X=Je((Ce-ue.px)/f,-8,8),le=Je((lt-ue.pz)/f,-8,8);ue.vx+=(-80*ue.x-8*ue.vx-20*X)*f,ue.vz+=(-80*ue.z-8*ue.vz-20*le)*f,ue.x=Je(ue.x+ue.vx*f,-1,1),ue.z=Je(ue.z+ue.vz*f,-1,1),ue.px=Ce,ue.pz=lt}c.ventre&&c.ventre.position.copy(this.rest.ventre).add(dt(-ue.x*.035,Je(-this.sv.z*.004+F*.003-Math.abs(ue.z)*.012,-.02,.02),.004*F-ue.z*.035));let ge=u.tk,Pe=+g;if(c.tr1)for(let X=1;X<5;X++){let le=this.t*1.1-X*.7;c["tr"+X].rotation.set(-Ne*.15+ge*.28+Math.sin(le)*.035*X*Pe-ue.z*(.09+X*.035),0,Math.sin(le*.8+1)*.03*X*Pe-ue.x*(.07+X*.035))}let qe=Math.max(0,Math.sin(this.t*.8))**8*.3+u.el*.45;if(c.earL&&c.earL.rotation.set(0,-qe-ue.x*.3+ue.z*.3,ue.z*.2),c.earR&&c.earR.rotation.set(0,qe-ue.x*.3-ue.z*.3,-ue.z*.2),c.sk0){let X=L.clone().invert(),le=dt(0,-1,0),Te=le.clone().applyQuaternion(X),pe=["L","R"].map(re=>this.mp("shin"+re).sub(this.mp("leg"+re)).applyQuaternion(X).normalize()),Ee=dt(ue.x*.9,0,ue.z*.9),z=(this.g.rotation.y>0,1);this.skA.forEach((re,Y)=>{let te=-.35;for(let Xe=0;Xe<2;Xe++){let ut=Xe?-1:1,Bt=Math.max(0,.35+.65*(re.d.x*ut)),at=Math.atan2(pe[Xe].dot(re.d),-pe[Xe].y);(Y==0||Y==3||Bt>.3)&&(te=Math.max(te,at*(Y==0?.92:Y==3?.8:.95)-.05))}let ve=Math.atan2(Te.dot(re.d),-Te.y)*.75,ye=Math.max(ve+Ee.dot(re.d)*.55+Math.sin(this.t*1.3+Y)*.014+(Y%3?.03:0),te);re.v+=(120*(ye-re.a)-13*re.v)*f,re.a+=re.v*f,re.a<te-.03&&(re.a=te-.03,re.v=Math.max(0,re.v)),c["sk"+Y].quaternion.setFromUnitVectors(le,dt(re.d.x*Math.sin(re.a),-Math.cos(re.a),re.d.z*Math.sin(re.a)).normalize())})}this.fs>0&&(this.fs-=e*4.5,this.mat.userData.fl.value.set(this.fc.r,this.fc.g,this.fc.b,Math.max(0,this.fs)*.5)),this.cut>0&&(this.cut-=e,this.trail&&(this.g.updateMatrixWorld(!0),this.trail.add(this.tip(dt(),.3),this.tip(dt(),.8))))}};var wt=(i=0,e=0,t=0)=>new U(i,e,t),Fr=()=>new Ut,Rt=(i,e,t)=>Math.max(e,Math.min(t,i)),hs=i=>i*i*(3-2*i),Ui=(i,e,t)=>Fr().setFromEuler(new pn(i,e,t)),xl=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=wt().crossVectors(t,n);return Fr().setFromRotationMatrix(new Fe().makeBasis(s,t,n))},Nr=0,La=3,si=6,Da=9,Pu=11,Rp=14,Iu=17,Cp=20,Lu=23,Ua=27,Pp=31,Ip=32,Lp=33;var ri=36,ey={zanror:3.35,karu:2.02,crevard:2.15,depouille:2.2,goliath:2.35,korrak:2.62,brise:2.5,cisaille:2.45},Fp={zanror:{r:.95,po:2.05,lourd:1.5,garde:{hy:-.24,sp:[.14,-.16,0],hd:[-.06,.3],hip:[0,-.035,0],R:[.1,-.42,.5],L:[.04,-.22,.72],fL:[.03,0,.07,0],fR:[.04,0,-.04,0]},lave:1,trC:16742944},karu:{r:.72,po:1.25,lourd:.85,garde:{hy:-.14,sp:[.05,-.1,0],hd:[0,.2],hip:[0,-.012,.01],R:[.02,-.3,.55],L:[-.05,.05,.86],fL:[.02,0,.05,0],fR:[.03,0,-.02,0]},ki:1,trC:16762181},crevard:{r:.62,po:1.75,lourd:.8,garde:{hip:[0,-.03,0],sp:[.05,0,0],hd:[-.1,0],R:[.42,-.5,.52],L:[.38,-.46,.58]},trC:16734800,bete:1},depouille:{r:.55,po:1.55,lourd:.8,garde:{hip:[0,-.012,0]},trC:16722490},goliath:{r:.7,po:1.6,lourd:1,garde:{hip:[0,-.012,0],hd:[-.1,0],R:[.34,-.52,.5]},trC:16763024},korrak:{r:.85,po:2.35,lourd:1.2,garde:{hy:-.16,sp:[.1,-.14,0],hd:[0,.22],hip:[0,-.03,0],R:[.3,-.8,.24],L:[.24,-.66,.42],fL:[.03,0,.08,0],fR:[.03,0,-.03,0]},ep:1,trC:16752736},brise:{r:.85,po:2.2,lourd:1.25,garde:{hy:-.1,sp:[.07,-.08,0],hd:[0,.12],hip:[0,-.022,0],R:[.3,-.66,.22],L:[.16,-.78,.4],fL:[0,0,.05,0]},bou:1,trC:16769200},cisaille:{r:.7,po:2.25,lourd:1,garde:{hy:-.12,sp:[.08,-.1,0],hd:[0,.16],hip:[0,-.03,0],R:[.26,-.68,.38],L:[.15,-.48,.46],fL:[.02,0,.08,0],fR:[.02,0,-.04,0]},trC:16726586}},ai={direct:{ty:"poing",w:[[.55,{hy:-.5,sp:[.02,-.36,.05],hd:[.02,.62],hip:[0,-.03,-.05],R:[.16,-.2,-.12],L:[-.05,-.12,.78],fR:[.02,0,-.1,0],eR:.3}],[1,{hy:-.6,sp:[-.02,-.46,.06],hd:[0,.78],hip:[0,-.04,-.07],R:[.18,-.16,-.26],L:[-.04,-.1,.8],fR:[.02,0,-.11,0],eR:.35}]],s:[[1,{hy:.34,sp:[.16,.46,-.04],hd:[-.08,-.52],hip:[0,-.055,.12],R:[-.24,-.02,1],L:[.12,-.34,.32],fL:[.02,0,.16,0],fR:[0,.012,-.02,.35],eR:-.2}],[.1,{hy:.4,sp:[.2,.52,-.04],hd:[-.08,-.58],hip:[0,-.06,.13],R:[-.3,-.05,1],L:[.14,-.38,.28],fL:[.02,0,.16,0],fR:[0,.014,0,.4]}],[.42,"garde"]]},crochet:{ty:"poing",w:[[.55,{hy:-.46,sp:[0,-.4,.08],hd:[.02,.6],hip:[0,-.04,-.03],R:[.7,-.18,-.2],L:[-.02,-.15,.7],eR:-.5}],[1,{hy:-.6,sp:[-.02,-.54,.1],hd:[0,.78],hip:[0,-.05,-.05],R:[.84,-.1,-.34],L:[0,-.15,.68],eR:-.6}]],s:[[.5,{hy:0,sp:[.05,.05,0],hd:[0,.1],hip:[0,-.05,.06],R:[.8,.02,.55],L:[.1,-.25,.4],eR:-.8,fL:[.02,0,.1,0]}],[1,{hy:.52,sp:[.12,.56,-.06],hd:[-.05,-.62],hip:[0,-.05,.1],R:[-.18,.02,.92],L:[.16,-.32,.25],eR:-.9,fL:[.02,0,.14,0],fR:[0,.012,0,.35]}],[.12,{hy:.68,sp:[.14,.7,-.06],hd:[-.05,-.75],hip:[0,-.05,.1],R:[-.62,-.04,.68],L:[.18,-.34,.2],eR:-.8,fL:[.02,0,.14,0],fR:[0,.014,.01,.4]}],[.48,"garde"]]},uppercut:{ty:"poing",w:[[.6,{hy:-.34,sp:[.3,-.34,.12],hd:[-.14,.45],hip:[0,-.09,-.01],R:[.22,-.82,.02],L:[0,-.1,.7],fR:[.02,0,-.07,0]}],[1,{hy:-.42,sp:[.38,-.42,.16],hd:[-.2,.55],hip:[0,-.12,0],R:[.22,-.92,-.1],L:[0,-.1,.7],fR:[.02,0,-.08,0]}]],s:[[1,{hy:.3,sp:[-.1,.4,-.08],hd:[-.12,-.4],hip:[0,.012,.11],R:[-.16,.42,.76],L:[.15,-.4,.2],fL:[.02,0,.13,0],fR:[0,.02,-.01,.5]}],[.12,{hy:.38,sp:[-.2,.46,-.1],hd:[-.18,-.42],hip:[0,.024,.12],R:[-.14,.78,.5],L:[.16,-.45,.1],fL:[.02,0,.13,0],fR:[0,.03,0,.6]}],[.5,"garde"]]},marteau:{ty:"sol",w:[[.55,{sp:[-.22,0,0],hd:[-.1,0],hip:[0,.004,-.04],R:[-.06,.72,.22],L:[-.06,.72,.22],eR:.2,eL:.2}],[1,{sp:[-.36,0,0],hd:[-.06,0],hip:[0,.012,-.07],R:[-.1,.96,-.12],L:[-.1,.96,-.12],fL:[.02,0,.06,0]}]],s:[[1,{sp:[.62,0,0],hd:[-.34,0],hip:[0,-.15,.08],R:[-.2,-.44,.84],L:[-.2,-.44,.84],fL:[.04,0,.15,0],fR:[.04,0,-.05,.1]}],[.22,{sp:[.68,0,0],hd:[-.36,0],hip:[0,-.165,.08],R:[-.18,-.52,.78],L:[-.18,-.52,.78],fL:[.04,0,.15,0],fR:[.04,0,-.05,.1]}],[.62,"garde"]]},taille:{ty:"sol",w:[[.55,{hy:-.38,sp:[-.1,-.34,.06],hd:[-.02,.55],hip:[0,-.01,-.05],R:[.4,.62,-.02],L:[-.05,-.25,.62],fL:[.02,0,.05,0]}],[1,{hy:-.5,sp:[-.24,-.42,.1],hd:[0,.72],hip:[0,0,-.08],R:[.26,.92,-.28],L:[.02,-.18,.6],fL:[.02,0,.06,0]}]],s:[[1,{hy:.26,sp:[.44,.36,-.05],hd:[-.26,-.45],hip:[0,-.1,.11],R:[-.12,-.36,.94],L:[.3,-.5,-.12],fL:[.03,0,.17,0],fR:[.02,.01,-.05,.3]}],[.2,{hy:.32,sp:[.52,.42,-.05],hd:[-.28,-.5],hip:[0,-.115,.11],R:[-.2,-.5,.84],L:[.32,-.5,-.16],fL:[.03,0,.17,0],fR:[.02,.01,-.05,.3]}],[.62,"garde"]]},fauche:{ty:"lame",w:[[.55,{hy:-.48,sp:[.06,-.44,.04],hd:[0,.65],hip:[0,-.05,-.04],R:[.78,-.02,-.12],L:[-.02,-.35,.6]}],[1,{hy:-.68,sp:[.04,-.62,.04],hd:[0,.92],hip:[0,-.06,-.06],R:[.9,.08,-.38],L:[.02,-.3,.6],fL:[.02,0,.05,0]}]],s:[[.5,{hy:-.05,sp:[.1,-.05,0],hd:[0,.05],hip:[0,-.06,.05],R:[.72,-.02,.68],L:[.2,-.4,.3],fL:[.03,0,.13,0]}],[1,{hy:.42,sp:[.14,.5,-.03],hd:[-.05,-.6],hip:[0,-.065,.1],R:[-.1,-.06,.98],L:[.4,-.45,-.1],fL:[.03,0,.15,0],fR:[.02,.01,0,.3]}],[.13,{hy:.74,sp:[.16,.74,-.03],hd:[-.05,-.85],hip:[0,-.065,.1],R:[-.72,-.1,.66],L:[.5,-.45,-.25],fL:[.03,0,.15,0],fR:[.02,.012,.01,.4]}],[.58,"garde"]]},revers:{ty:"lame",w:[[1,{hy:.55,sp:[.08,.58,0],hd:[0,-.8],hip:[0,-.06,-.02],R:[-.7,.12,.46],L:[.35,-.45,-.2]}]],s:[[1,{hy:-.12,sp:[.12,-.1,0],hd:[0,.15],hip:[0,-.06,.1],R:[.12,-.02,1],L:[.05,-.4,.4],fL:[.03,0,.14,0]}],[.13,{hy:-.46,sp:[.08,-.46,0],hd:[0,.6],hip:[0,-.055,.1],R:[.82,.1,.42],L:[0,-.35,.5],fL:[.03,0,.14,0]}],[.58,"garde"]]},estoc:{ty:"lame",w:[[.6,{hy:-.52,sp:[.08,-.36,0],hd:[0,.66],hip:[0,-.06,-.07],R:[.24,-.4,-.18],L:[-.1,-.1,.84],fR:[.02,0,-.1,0]}],[1,{hy:-.6,sp:[.06,-.44,0],hd:[0,.78],hip:[0,-.08,-.1],R:[.26,-.38,-.34],L:[-.12,-.08,.86],fR:[.02,0,-.12,0]}]],s:[[1,{hy:.3,sp:[.26,.36,0],hd:[-.16,-.46],hip:[0,-.09,.17],R:[-.18,-.08,1],L:[.42,-.35,-.36],fL:[.02,0,.22,0],fR:[0,.015,-.03,.45]}],[.16,{hy:.34,sp:[.28,.4,0],hd:[-.16,-.5],hip:[0,-.095,.18],R:[-.2,-.1,1],L:[.45,-.35,-.4],fL:[.02,0,.22,0],fR:[0,.015,-.03,.45]}],[.55,"garde"]]},griffe:{ty:"griffe",w:[[.55,{hy:-.36,sp:[-.02,-.36,.1],hd:[-.1,.5],hip:[0,-.02,-.04],R:[.62,.44,.02],L:[.3,-.4,.55]}],[1,{hy:-.5,sp:[-.1,-.48,.14],hd:[-.14,.66],hip:[0,-.03,-.07],R:[.62,.72,-.22],L:[.26,-.36,.6]}]],s:[[1,{hy:.36,sp:[.3,.46,-.1],hd:[-.24,-.5],hip:[0,-.07,.13],R:[-.14,-.02,.97],L:[.5,-.4,0],fL:[.03,0,.16,0],fR:[.02,.015,0,.4]}],[.12,{hy:.56,sp:[.44,.62,-.14],hd:[-.26,-.62],hip:[0,-.085,.13],R:[-.62,-.44,.56],L:[.55,-.4,-.1],fL:[.03,0,.16,0],fR:[.02,.02,.01,.5]}],[.52,"garde"]]},griffes2:{ty:"griffe",w:[[1,{sp:[-.24,0,0],hd:[-.22,0],hip:[0,0,-.07],R:[.76,.6,-.16],L:[.76,.6,-.16],fL:[.02,0,.05,0]}]],s:[[1,{sp:[.34,0,0],hd:[-.34,0],hip:[0,-.07,.15],R:[-.06,-.02,.97],L:[-.06,.04,.97],fL:[.03,0,.18,0],fR:[.03,.015,0,.4]}],[.13,{sp:[.5,0,0],hd:[-.36,0],hip:[0,-.09,.15],R:[-.4,-.55,.64],L:[-.4,-.5,.64],fL:[.03,0,.18,0],fR:[.03,.02,.01,.5]}],[.55,"garde"]]},bond:{ty:"griffe",saut:.3,w:[[.5,{sp:[.36,0,0],hd:[-.4,0],hip:[0,-.15,-.04],R:[.5,-.6,-.35],L:[.5,-.6,-.35]}],[1,{sp:[.44,0,0],hd:[-.5,0],hip:[0,-.2,-.06],R:[.5,-.55,-.55],L:[.5,-.55,-.55]}]],s:[[1,{sp:[.24,0,0],hd:[-.34,0],hip:[0,-.02,.16],R:[-.02,.22,.95],L:[-.02,.22,.95],fL:[.05,.05,.06,.4],fR:[.05,.07,-.08,.7]}],[.14,{sp:[.52,0,0],hd:[-.34,0],hip:[0,-.14,.16],R:[-.3,-.5,.72],L:[-.3,-.5,.72],fL:[.05,0,.16,0],fR:[.05,0,0,.2]}],[.62,"garde"]]},bouclier:{ty:"poing",w:[[1,{hy:.3,sp:[.1,.28,0],hd:[0,-.42],hip:[0,-.05,-.07],L:[.18,-.5,.18],R:[.36,-.62,0],fL:[.02,0,.02,0]}]],s:[[1,{hy:-.32,sp:[.2,-.34,0],hd:[-.08,.48],hip:[0,-.06,.15],L:[-.1,-.22,.92],R:[.4,-.55,-.25],fL:[.02,0,.2,0],fR:[.02,.01,0,.3]}],[.16,{hy:-.34,sp:[.22,-.36,0],hd:[-.08,.5],hip:[0,-.06,.16],L:[-.12,-.2,.94],R:[.4,-.5,-.3],fL:[.02,0,.2,0],fR:[.02,.01,0,.3]}],[.5,"garde"]]},pied:{ty:"poing",saut:.1,w:[[1,{hy:-.38,sp:[.16,-.24,0],hd:[-.05,.5],hip:[0,-.05,-.05],R:[.2,-.35,.3],L:[0,-.05,.72],fR:[.01,.07,-.02,.5]}]],s:[[1,{hy:.42,sp:[-.3,.2,.06],hd:[.1,-.45],hip:[0,.03,.13],R:[.5,-.35,-.1],L:[.14,-.12,.55],fR:[-.05,.26,.36,-.95],fL:[0,.012,.06,.25]}],[.14,{hy:.46,sp:[-.32,.22,.06],hd:[.12,-.48],hip:[0,.03,.15],R:[.5,-.35,-.15],L:[.14,-.12,.55],fR:[-.05,.27,.38,-1],fL:[0,.012,.06,.25]}],[.36,{hy:0,sp:[.06,0,0],hip:[0,-.03,.04],fR:[.02,.05,.1,.1]}],[.6,"garde"]]},vol:{ty:"poing",saut:.34,w:[[1,{sp:[.42,0,0],hd:[-.4,0],hip:[0,-.1,-.05],R:[.35,-.6,-.4],L:[.35,-.6,-.4]}]],s:[[1,{hy:.2,sp:[-.42,.1,0],hd:[.24,-.2],hip:[0,.02,.16],R:[.55,-.1,.15],L:[.45,.05,.35],fR:[-.05,.2,.42,-1.1],fL:[.02,.16,-.02,.6],gt:-.42}],[.16,{hy:.2,sp:[-.4,.1,0],hd:[.24,-.2],hip:[0,.02,.16],R:[.55,-.1,.15],L:[.45,.05,.35],fR:[-.05,.2,.42,-1.1],fL:[.02,.16,-.02,.6],gt:-.36}],[.4,{sp:[.3,0,0],hip:[0,-.1,.06]}],[.75,"garde"]]},paume:{ty:"poing",w:[[.6,{hy:-.3,sp:[.04,-.24,0],hd:[0,.38],hip:[0,-.05,-.05],R:[.1,-.36,.02],L:[.1,-.3,.08]}],[1,{hy:-.18,sp:[.02,-.14,0],hd:[0,.2],hip:[0,-.07,-.07],R:[.08,-.34,-.1],L:[.08,-.34,-.1]}]],s:[[1,{sp:[.22,0,0],hd:[-.16,0],hip:[0,-.06,.14],R:[-.12,-.05,1],L:[-.12,-.05,1],fL:[.02,0,.14,0],fR:[.02,.01,-.02,.3]}],[.24,{sp:[.24,0,0],hd:[-.16,0],hip:[0,-.06,.145],R:[-.1,-.04,1],L:[-.1,-.04,1],fL:[.02,0,.14,0],fR:[.02,.01,-.02,.3]}],[.62,"garde"]]},jet:{ty:"jet",w:[[.35,{sp:[.5,-.1,0],hd:[-.3,0],hip:[0,-.11,.02],R:[.1,-.9,.36]}],[.75,{hy:-.48,sp:[-.12,-.42,.06],hd:[-.1,.62],hip:[0,-.02,-.06],R:[.5,.52,-.34],L:[-.05,-.02,.8]}],[1,{hy:-.6,sp:[-.22,-.52,.08],hd:[-.1,.78],hip:[0,-.02,-.08],R:[.48,.62,-.52],L:[-.06,.04,.82],fL:[.02,.01,.06,0]}]],s:[[1,{hy:.2,sp:[.26,.3,-.04],hd:[-.2,-.32],hip:[0,-.04,.1],R:[-.02,.42,.88],L:[.35,-.45,-.1],fL:[.02,0,.15,0],fR:[.02,.015,0,.4]}],[.16,{hy:.46,sp:[.44,.54,-.08],hd:[-.24,-.55],hip:[0,-.07,.11],R:[-.45,-.5,.66],L:[.4,-.45,-.25],fL:[.02,0,.15,0],fR:[.02,.02,.01,.5]}],[.7,"garde"]]},sort:{ty:"sort",w:[[.5,{hy:.22,sp:[-.06,.16,0],hd:[-.05,-.2],hip:[0,-.01,-.03],L:[.1,.1,.55]}],[1,{hy:.36,sp:[-.14,.26,0],hd:[-.06,-.35],hip:[0,-.015,-.05],L:[.22,.34,.2]}]],s:[[1,{hy:-.22,sp:[.18,-.24,0],hd:[-.1,.3],hip:[0,-.035,.08],L:[-.14,.02,1],fL:[0,0,.1,0]}],[.28,{hy:-.24,sp:[.2,-.26,0],hd:[-.1,.32],hip:[0,-.035,.08],L:[-.12,.04,1],fL:[0,0,.1,0]}],[.75,"garde"]]},rituel:{ty:"sort",w:[[1,{sp:[-.26,0,0],hd:[-.34,0],hip:[0,.008,-.03],L:[.34,.92,.12],R:[.26,.95,.08]}]],s:[[1,{sp:[.38,0,0],hd:[-.2,0],hip:[0,-.08,.05],L:[.36,-.3,.74],R:[.3,-.22,.8],fL:[.03,0,.08,0]}],[.4,{sp:[.4,0,0],hd:[-.18,0],hip:[0,-.085,.05],L:[.36,-.34,.72],R:[.3,-.24,.78],fL:[.03,0,.08,0]}],[.95,"garde"]]},cri:{ty:"cri",w:[[1,{sp:[.3,0,0],hd:[.2,0],hip:[0,-.07,-.03],R:[-.05,-.52,.4],L:[-.05,-.52,.4]}]],s:[[.14,{sp:[-.3,0,0],hd:[-.4,0],hip:[0,-.02,.03],R:[.74,-.24,-.12],L:[.74,-.24,-.12],fL:[.04,0,.06,0],fR:[.04,0,-.04,0],eR:-.4,eL:-.4}],[1.35,{sp:[-.32,0,0],hd:[-.44,0],hip:[0,-.025,.03],R:[.78,-.2,-.14],L:[.78,-.2,-.14],fL:[.04,0,.06,0],fR:[.04,0,-.04,0],eR:-.4,eL:-.4}],[2,"garde"]]},ki:{ty:"cri",w:[[1,{sp:[.1,0,0],hd:[.12,0],hip:[0,-.055,0],R:[-.42,-.34,.62],L:[-.42,-.34,.62]}]],s:[[.3,{sp:[-.16,0,0],hd:[-.26,0],hip:[0,.01,0],R:[.7,.22,.3],L:[.7,.22,.3]}],[1.3,{sp:[-.18,0,0],hd:[-.28,0],hip:[0,.012,0],R:[.72,.28,.28],L:[.72,.28,.28]}],[1.95,"garde"]]}},Dp=i=>typeof i=="string"?i:{...i,hy:-(i.hy||0),sp:i.sp&&[i.sp[0],-i.sp[1],-i.sp[2]],hd:i.hd&&[i.hd[0],-i.hd[1]],hip:i.hip&&[-i.hip[0],i.hip[1],i.hip[2]],R:i.L,L:i.R,fL:i.fR,fR:i.fL,eR:i.eL,eL:i.eR};for(let i of["direct","crochet","uppercut","griffe","pied"])ai[i+"G"]={...ai[i],g:1,w:ai[i].w.map(([e,t])=>[e,Dp(t)]),s:ai[i].s.map(([e,t])=>[e,Dp(t)])};var Du=i=>ai[i]?.ty||"poing",Up={parade:{sp:[.1,0,0],hd:[.08,0],hip:[0,-.05,-.06],R:[-.42,.02,.56],L:[-.42,.1,.6],fL:[.02,0,.06,0],fR:[.02,0,-.06,0]},esquive:{hy:-.5,sp:[.2,-.2,.1],hd:[-.1,.6],hip:[0,-.1,-.1],R:[.3,-.4,.3],L:[.1,-.2,.6],fL:[.03,0,-.02,0],fR:[.04,0,-.13,0]},touA:{hy:.28,sp:[-.36,.26,.08],hd:[-.34,-.3],hip:[0,-.03,-.08],R:[.7,-.4,.1],L:[.66,-.34,.22],fR:[.02,0,-.08,0]},touB:{hy:-.28,sp:[-.32,-.28,-.08],hd:[-.3,.34],hip:[0,-.04,-.08],R:[.64,-.4,.22],L:[.72,-.36,.06],fR:[.02,0,-.09,0]},genou:{sp:[.46,.08,.04],hd:[.26,0],gen:1,R:[.18,-.86,.3],L:[.1,-.7,.5]},chute:{hy:.1,sp:[-.1,.1,.05],hd:[.3,.1],gen:.8,R:[.5,-.6,.2],L:[.6,-.5,0]},gisant:{sp:[-.1,.05,0],hd:[-.12,.5],hip:[0,-.02,0],R:[.82,-.4,-.05],L:[.86,-.3,-.02],gt:-1.52,fL:[.05,0,.02,-.5],fR:[.03,.02,.04,-.6]}},zr={},_l=i=>!!Fp[i.replace(/_n$/,"")];async function Uu(i,e){if(zr[i])return;let t=self.createImageBitmap;self.createImageBitmap=void 0;let n;try{n=await new zn().parseAsync(e,"")}finally{self.createImageBitmap=t}let s=n.asset.extras,r=[],a;n.scene.traverse(l=>{if(l.isSkinnedMesh&&(a=l),l.isMesh)for(let c of["map","normalMap","roughnessMap","aoMap","metalnessMap"])l.material[c]&&!r.includes(l.material[c])&&(l.material[c].anisotropy=4,r.push(l.material[c]))});let o=await Promise.all(s.lod.map(l=>n.parser.getDependency("accessor",l)));a.geometry.computeBoundingBox(),zr[i]={id:i,src:n,tex:r,ix:o,F:Fp[i],h:ey[i],x:s,dos:0};{let l=a.geometry.attributes.position,c=[];for(let h=0;h<l.count;h+=7)l.getY(h)>.5&&c.push(l.getZ(h));c.sort((h,u)=>h-u),zr[i].dos=-c[Math.floor(c.length*.06)]}}var Nu=i=>{for(let e in zr)if(!i.includes(e))for(let t of zr[e].tex)t.dispose()},Fu={t:{value:0}},zp=i=>Fu.t.value+=i;function ty(i,e,t){i=i.clone(),i.side=pt,i.shadowSide=dn,i.normalScale.set(1.1,1.1),i.aoMapIntensity=1.15,i.roughness=1.12,i.metalness=1,i.userData.fl={value:new nt(0,0,0,0)},i.userData.ki={value:0},i.userData.pm={value:wt(9,9,9)},i.userData.pd={value:wt(9,9,9)};let n=e.lave,s=e.ki;return i.onBeforeCompile=r=>{r.uniforms.uT=Fu.t,r.uniforms.uFl=i.userData.fl,r.uniforms.uKi=i.userData.ki,r.uniforms.uPm=i.userData.pm,r.uniforms.uPd=i.userData.pd,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uKi;uniform vec4 uFl;uniform vec3 uPm,uPd;`+(t?"vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}float crk(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}":"")).replace("#include <map_fragment>",`#include <map_fragment>
vec3 bc=diffuseColor.rgb;`+(t?"float lu=dot(bc,vec3(.4,.4,.2));diffuseColor.rgb=mix(vec3(lu),bc,.35)*vec3(.30,.27,.28);":"diffuseColor.rgb*=1.12;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(n?"float lv=smoothstep(.16,.62,bc.r-1.5*bc.b)*smoothstep(.12,.17,abs(vO.x))*step(vO.y,.70)*step(.30,vO.y);float pl=.72+.28*sin(uT*1.9+vO.y*22.+vO.z*13.);totalEmissiveRadiance+=mix(vec3(1.,.20,.02),vec3(1.,.55,.12),lv)*lv*pl*(2.6+uKi*7.);":"")+(s?"float km=1.-smoothstep(.06,.105,min(distance(vO,uPm),distance(vO,uPd)));float kf=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6);totalEmissiveRadiance+=vec3(1.,.66,.14)*km*(.10+uKi)*(.40+2.2*kf);":"")+(t?"float pu=.75+.25*sin(uT*2.3+vO.y*9.);float ck=crk(vO*vec3(13.,11.,13.)+h3(floor(vO*40.))*.05);float ms=smoothstep(.30,.65,h3(floor(vO*5.)+.5).x*.4+crk(vO*4.7+3.)*.9);ck=smoothstep(.075,.0,ck)*ms*smoothstep(.02,.10,lu);totalEmissiveRadiance+=vec3(1.,.13,.03)*ck*pu*4.5;":"")+"totalEmissiveRadiance+=uFl.rgb*uFl.a*(bc*2.+.12);")},i.customProgramCacheKey=()=>["cr",!!n,!!s,!!t].join(),i}var Op=(i,e)=>`varying vec3 vN,vV,vO;${i}
#include <common>
#include <skinning_pars_vertex>
void main(){vO=position;
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
${e}
#include <skinning_vertex>
vec4 mv=modelViewMatrix*vec4(transformed,1.);vN=normalize(normalMatrix*objectNormal);vV=mv.xyz;gl_Position=projectionMatrix*mv;}`,ny=i=>new tt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{c:{value:new _e(i)},a:{value:0}},vertexShader:Op("",""),fragmentShader:"varying vec3 vN,vV,vO;uniform vec3 c;uniform float a;void main(){float f=1.-abs(dot(normalize(vV),normalize(vN)));gl_FragColor=vec4(c*(.03+.62*f*f)*a,1.);}"}),Np=(i,e,t)=>new tt({transparent:!0,depthWrite:!1,blending:Lt,uniforms:{uT:Fu.t,k:i,...t&&{A:t.pm,B:t.pd}},vertexShader:Op((t?"uniform vec3 A,B;":"")+"uniform float uT;uniform float k;varying float vM;float w3(vec3 p){return sin(p.x*31.+p.z*17.)*sin(p.y*37.-uT*5.)*sin(p.z*29.+p.x*11.+uT*2.);}",`vM=${t?"1.-smoothstep(.055,.10,min(distance(position,A),distance(position,B)))":"smoothstep(.17,.215,abs(position.x))*smoothstep(.34,.40,position.y)*(1.-smoothstep(.60,.70,position.y))"};float fl=.5+.5*w3(position*1.7);transformed+=objectNormal*vM*(${e.toFixed(3)}*(1.+.5*k))*(.45+fl);transformed.y+=vM*${e.toFixed(3)}*fl*1.3;`),fragmentShader:`varying vec3 vN,vV,vO;varying float vM;uniform float uT,k;float h1(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(vM<.02)discard;float f=abs(dot(normalize(vV),normalize(vN)));vec3 q=vO*vec3(34.,20.,34.)-vec3(0.,uT*1.5,0.);float n=ns(q)*.62+ns(q*2.3-vec3(0.,uT*1.1,0.))*.38;float a=vM*smoothstep(.40,.80,n)*smoothstep(.02,.55,f)*(1.-.55*smoothstep(.6,1.,f));gl_FragColor=vec4(${t?"mix(vec3(1.,.50,.05),vec3(1.,.80,.30),smoothstep(.55,.85,n))*a*(.30+1.5*k)":"mix(vec3(1.,.16,.02),vec3(1.,.62,.18),smoothstep(.55,.85,n))*a*(.55+1.1*k)"},1.);}`}),vl=class{constructor(e){let t=this.id=e.replace(/_n$/,""),n=this.M=zr[t],s=this.F=n.F;this.look=e,this.dark=e.endsWith("_n"),this.h=n.h,this.r=s.r,this.o={h:this.h,float:0},this.g=new Ct,this.rig=new Ct,this.g.add(this.rig),this.rig.scale.setScalar(this.h),t=="depouille"&&(this.pal=[16719668,11538474,16738888]);let r=Ur(n.src.scene);this.rig.add(r),this.b={},r.traverse(c=>{c.isBone&&(this.b[c.name]=c),c.isMesh&&(c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.material=this.mat||=ty(c.material,s,this.dark),c.isSkinnedMesh?this.mesh=c:this.baton=c)}),this.mesh.geometry=this.mesh.geometry.clone(),this.g.userData.lod={mesh:this.mesh,full:this.mesh.geometry.index,ix:n.ix,sp:[],open:!1},this.g.updateMatrixWorld(!0);let a=this.rig.matrixWorld.clone().invert();this.J={},this.rest={};for(let c in this.b)this.J[c]=this.b[c].getWorldPosition(wt()).applyMatrix4(a),this.rest[c]=this.b[c].position.clone();if(s.ki){let c=this.mat.userData;if(c.pm.value.copy(this.J.handL).add(wt(-.01,-.045,-.01)),c.pd.value.copy(this.J.handR).add(wt(0,.01,.01)),!this.dark){let h=this.mesh.geometry.clone();h.setIndex(n.ix[1]);for(let u of[.008,.02]){let d=new Rs(h,Np(c.ki,u,c));d.frustumCulled=!1,d.renderOrder=3,this.mesh.parent.add(d),d.bind(this.mesh.skeleton,this.mesh.bindMatrix)}}}if(s.lave&&!this.dark){let c=this.mat.userData.ki,h=this.mesh.geometry.clone();h.setIndex(n.ix[1]);for(let u of[.01,.024]){let d=new Rs(h,Np(c,u));d.frustumCulled=!1,d.renderOrder=3,this.mesh.parent.add(d),d.bind(this.mesh.skeleton,this.mesh.bindMatrix)}}this.baton&&(this.b.handR.add(this.baton),this.baton.position.copy(this.J.handR).negate());let o=this.J;this.limb={R:["armR","foreR","handR"],L:["armL","foreL","handL"],FL:["legL","shinL","footL"],FR:["legR","shinR","footR"]},this.len={},this.pole={},this.nor={};for(let c in this.limb){let[h,u,d]=this.limb[c],f=o[h],g=o[u],x=o[d];this.len[c]=[f.distanceTo(g),g.distanceTo(x)];let m=x.clone().sub(f).normalize(),p=g.clone().sub(f);p.addScaledVector(m,-p.dot(m));let y=c[0]=="F"?wt(0,0,1):wt(c=="L"?.25:-.25,-.2,-1),M=p.length()/(this.len[c][0]+this.len[c][1]);M<.1&&p.normalize().multiplyScalar(M).add(y.multiplyScalar(.1-M)),this.pole[c]=p.normalize(),this.nor[c]=wt().crossVectors(m,this.pole[c]),this.nor[c].normalize()}this.AL={R:this.len.R[0]+this.len.R[1],L:this.len.L[0]+this.len.L[1]};let l=c=>{let h=o["hand"+c].clone().sub(o["arm"+c]).divideScalar(this.AL[c]);return[h.x*(c=="L"?1:-1),h.y,h.z]};this.rR=l("R"),this.rL=l("L"),this.bout={R:wt(...n.x.boutR),L:wt(...n.x.boutL)},this.jam=Math.min(o.legL.y,o.legR.y),this.po=(o.armR.z+this.AL.R+.13)*this.h*.95+this.bout.R.length()*this.h*(["korrak","brise","cisaille","depouille"].includes(t)?.55:.45),this.q0={};for(let c of["R","L"])this.q0[c]=this.ik(c,o["hand"+c].clone(),this.pole[c]).clone().invert();this.P={rest:this.pose_({}),garde:this.pose_(s.garde)},this.GA=s.garde;for(let c in Up)this.P[c]=this.pose_({...Up[c]});this.K={},this.c=Float32Array.from(this.P.rest),this.g_=Float32Array.from(this.c),this.ox=new Float32Array(ri),this.ov=new Float32Array(ri),this.pc=Float32Array.from(this.c),this.cv=new Float32Array(ri),this.w=10,this.t=Math.random()*9,this.name="plante",this.src={p:"rest"},this.run=0,this.ph=0,this.z=0,this.zv=0,this.zt=0,this.wS={x:0,vx:0,z:0,vz:0,px:0,pz:0},this.ti={},this.kiT=0,this.trail=null,this.sn=0,this.jy=0}pose_(e){let t=new Float32Array(ri),n=e==this.F.garde||!this.P?{}:this.F.garde,s=(l,c)=>e[l]??n[l]??c,r=this.jam/.46,a=s("hip",[0,0,0]),o=e.gen||0;t.set([a[0],a[1]*r-o*this.jam*.5,a[2]*r],Nr),t[La+1]=s("hy",0),t.set(s("sp",[0,0,0]),si),t.set(s("hd",[0,0]),Da);{let l=s("R",this.rR);this.F.ki&&e.R&&(l=[Rt(l[0],.06,.34),Rt(l[1],-.62,.3),Rt(l[2],.34,.82)]),this.F.ep&&e.R&&l[1]>.3&&(l=[Math.max(l[0],.46),.3+(l[1]-.3)*.5,Math.max(l[2],-.05)]),t.set(l,Pu)}t.set(s("rR",[0,0,0]),Rp);{let l=s("L",this.rL);this.F.ki&&e.L&&(l=[Math.min(l[0],.26),Math.min(l[1],.3),Math.max(l[2],.22)]),this.F.bou&&e.L&&(l=[.13+.12*l[0],-.74+.1*l[1],.3+.5*l[2]]),t.set(l,Iu)}return t.set(s("rL",[0,0,0]),Cp),t.set(s("fL",[0,0,0,0]).map((l,c)=>c==3?l:l*r),Lu),t.set(s("fR",[0,0,0,0]).map((l,c)=>c==3?l:l*r),Ua),o&&(t[Ua+2]-=.2*o*r,t[Ua+3]=1*o,t[Ua+1]+=.03*o,t[Lu+2]+=.1*o*r),t[Pp]=e.eR||0,t[Ip]=e.eL||0,t[Lp]=e.gt||0,t}cle(e){return typeof e=="string"?this.P[e]:this.K_?.get(e)||((this.K_||=new Map).set(e,this.pose_(e)),this.K_.get(e))}to(e,t=11){this.src=e,this.w=t,this.sample(this.g_,0);for(let n=0;n<ri;n++)this.ox[n]=this.c[n]-this.g_[n],this.ov[n]=Rt(this.cv[n],-7,7)*.7}sample(e,t){let n=this.src;if(n.p){e.set(this.P[n.p]);return}let s,r,a;if(n.g){let o=ai[n.g];if(n.ph=="w"){n.u=Math.min(1,n.u+t/n.d);let y=o.w,M=0;for(;M<y.length-1&&n.u>y[M][0];)M++;let v=M?this.cle(y[M-1][1]):n.de,R=this.cle(y[M][1]),w=M?y[M-1][0]:0,T=hs(Rt((n.u-w)/(y[M][0]-w),0,1));for(let E=0;E<ri;E++)e[E]=v[E]+(R[E]-v[E])*T;if(n.u>.8){let E=(n.u-.8)*.05;e[Pu+1]+=Math.sin(this.t*57)*E,e[Iu+1]+=Math.sin(this.t*49)*E}return}n.t+=t;let l=o.s,c=l.findIndex(y=>y[0]==1&&!0),h=o.ty=="cri"?-1:c,u=this.cle(o.w[o.w.length-1][1]),d=0,f=0,g=y=>h<0?l[y][0]:y<=h?l[y][0]*n.lead:n.lead+l[y][0];for(;f<l.length-1&&n.t>g(f);)u=this.cle(l[f][1]),d=g(f),f++;let x=this.cle(l[f][1]),m=Rt((n.t-d)/Math.max(.001,g(f)-d),0,1),p=f<=h?m**(f?1:1.5):f==l.length-1?hs(m):1-(1-m)**2.4;for(let y=0;y<ri;y++)e[y]=u[y]+(x[y]-u[y])*p;if(o.ty=="cri"){let y=Math.sin(Math.PI*Rt(n.t/1.5,0,1))*.02;e[Da]+=Math.sin(this.t*63)*y*1.4,e[si]+=Math.sin(this.t*51)*y}if(o.saut){let y=n.lead*1,M=Rt(n.t/(y+.22),0,1);this.jy=Math.sin(Math.PI*M)*o.saut}n.t>=g(l.length-1)&&(n.end=!0);return}if(n.k){n.t+=t;let o=n.k,l=0;for(;l<o.length-2&&n.t>=o[l+1][0];)l++;let c=this.cle(o[l][1]),h=this.cle(o[l+1][1]),u=Rt((n.t-o[l][0])/(o[l+1][0]-o[l][0]),0,1),d=o[l+1][2]?u**o[l+1][2]:hs(u);for(let f=0;f<ri;f++)e[f]=c[f]+(h[f]-c[f])*d;n.t>=o[o.length-1][0]&&!n.hold&&(n.end=!0)}}kick(e,t,n=0){let s=this.ov;s[si]+=e,s[si+1]+=t,s[Nr+2]+=n*.5,s[Da]-=e*.6}pose(e,t=600,n){if(e=="rage"?this.apres=n:this.rg=null,this.dead&&e!="dead"&&e!="idle!")return;let s=t/1e3,r=this.name;if(e=="idle!"&&(this.dead=!1,e="idle"),this.cut=0,this.jy=0,e=="windup"||e=="cast"){let a=ai[n]?n:e!="cast"&&this.F.ki?"directG":e=="cast"?n=="rire"?this.F.ki?"ki":"cri":n=="sol"?"marteau":"sort":"direct";this.to({g:a,ph:"w",u:0,d:s,t:0,de:Float32Array.from(this.c)},Rt(6/s,8,15)),this.ox.fill(0),this.kiT=1}else if(e=="strike"||e=="release"){let a=this.src;(!a.g||a.ph!="w")&&this.to(a={g:"direct",ph:"w",u:1,d:.1,t:0,de:Float32Array.from(this.c)},16),a.ph="s",a.t=0,a.lead=this.F.ki?Math.min(n||.06,.17):n||.12;let o=ai[a.g].ty;o=="cri"?this.onRoar?.(1.6):o!="sort"&&o!="jet"&&(this.cut=a.lead+.16)}else if(e=="parry")r=="parry"?this.kick(-2.6,.6,-1):this.to({p:"parade"},24);else if(e=="dodge")this.to({k:[[0,"esquive"],[.28,"esquive"],[.7,"garde"]],t:0},20),this.zt=-.85,this.zT=.36;else if(e=="hit")this.sn^=1,this.to({k:[[0,this.sn?"touA":"touB"],[.1,this.sn?"touA":"touB"],[.62,"garde"]],t:0},26),this.kick(-2.2,this.sn?1.3:-1.3,-.8),this.zv-=1.3;else if(e=="broken")this.to({p:"genou"},7);else if(e=="plante")this.to({p:"rest"},5);else if(e=="dead")this.dead=!0,this.to({k:[[0,"touA"],[.12,"touA"],[.62,"chute"],[.95,"chute"],[1.42,"gisant",1.9]],t:0,hold:1},14);else if(e=="win")this.to({g:this.F.ki?"ki":"cri",ph:"w",u:0,d:.6,t:0,de:Float32Array.from(this.c)},9),this.cri=.62;else if(e=="rage")this.rg={i:0,t:0,on:0,L:this.F.ki?[["directG",.26,.06],["crochetG",.2,.06],["pied",.28,.08],["uppercutG",.3,.06]]:[["marteau",.55,.13]]};else if(e=="idle"){let a=this.src;if((a.g&&a.ph=="s"||a.k&&!a.hold)&&!a.end){this.name=e;return}this.to({p:"garde"},r=="plante"||r=="broken"?5:8)}this.name=e}libere(){for(let e of this.fan||[])e.o.removeFromParent();this.fan=null}prepare(){let e=this.g.parent;if(e&&this.F.ki&&!this.fan){let t=this.mesh.geometry.clone();t.setIndex(this.M.ix[1]),this.fan=[];for(let n=0;n<6;n++){let s=new Ct,r=new Ct,a=Ur(this.M.src.scene),o={},l=ny(this.F.trC);r.scale.setScalar(this.h),s.add(r),r.add(a);let c;a.traverse(h=>{h.isBone&&(o[h.name]=h),h.isMesh&&(h.castShadow=h.receiveShadow=!1,h.frustumCulled=!1,h.material=l,h.isSkinnedMesh?h.geometry=t:c=h)}),c&&(o.handR.add(c),c.position.copy(this.baton.position)),s.visible=!1,e.add(s),this.fan.push({o:s,r,b:o,m:l,u:0})}}this.id=="goliath"&&(this.essai=3),e&&this.fan&&this.ombre(this.g.position.x,this.g.position.z,.06)}ombre(e,t,n=1){if(this.fan||this.prepare(),!this.fan)return;let s=this.fan[this.fi=((this.fi??-1)+1)%this.fan.length];s.u=n,s.k=n,s.o.visible=!0,s.o.position.set(e,this.g.position.y,t),s.o.rotation.copy(this.g.rotation),s.r.position.copy(this.rig.position),s.r.rotation.copy(this.rig.rotation);for(let r in s.b){let a=this.b[r],o=s.b[r];o.position.copy(a.position),o.quaternion.copy(a.quaternion),o.scale.copy(a.scale)}}eclair(e,t,n=.085){let s=this.g.position;this.move=this.bo=null,this.ec={x0:s.x,z0:s.z,x:e,z:t,t:0,d:n,n:0},this.ombre(s.x,s.z),this.onEclair?.(s.x,s.z,e,t)}enchaine(e){let t=this.rg;if(this.name!="rage"){this.rg=null;return}let n=t.L[t.i];if(t.on||(t.on=1,this.to({g:n[0],ph:"w",u:0,d:n[1],t:0,de:Float32Array.from(this.c)},14),this.kiT=1),t.t+=e,t.on==1&&t.t>=n[1]){t.on=2;let s=this.src;s.ph="s",s.t=0,s.lead=n[2],this.cut=n[2]+.16,this.onFrappe?.(0,t.i)}t.on==2&&t.t>=n[1]+n[2]&&(t.on=3,this.onFrappe?.(1,t.i)),t.on==3&&t.t>=n[1]+n[2]+.16&&(t.i<t.L.length-1?(t.i++,t.t=0,t.on=0):t.t>=n[1]+n[2]+.75&&(this.rg=null,this.pose(this.apres=="plante"?"idle":this.apres||"idle")))}snap(e){if(this.src={p:e=="plante"?"rest":this.P[e]?e:"garde"},e.includes(":")){let[t,n,s]=e.split(":");this.src={g:t,ph:n,u:+s,t:+s,d:1e9,lead:.12,de:this.P.garde}}this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.ox.fill(0),this.ov.fill(0),this.cv.fill(0),this.name=e,this.run=0,this.move=null}goto(e,t,n){if(this.F.ki&&Math.hypot(e-this.g.position.x,t-this.g.position.z)>.7)return this.eclair(e,t);this.move={x0:this.g.position.x,z0:this.g.position.z,x:e,z:t,t:0,d:n/1e3}}bond(e,t,n){if(this.F.ki)return this.eclair(e,t);let s=this.g.position;this.bo={x0:s.x,z0:s.z,x:e,z:t,t:0,a:.22,v:.4,l:0},this.move=null,this.ov[si]+=1}mid(e,t=.6){let n=t==.6?.58:t;return e.copy(this.g.position).setY(Math.max(.3,this.h*n))}tete(e){return this.b.head.localToWorld(e.set(0,.055,.02))}main(e="R"){return e=="L"||ai[this.src.g]?.g?"L":"R"}tip(e,t=.8){let n=["sort","bouclier"].includes(this.src.g)?"L":this.main();return e.copy(this.bout[n]).multiplyScalar(t),this.b["hand"+n].localToWorld(e)}flash(e=16777215,t=1){this.fc=new _e(e),this.fs=t}mq(e){let t=Fr(),n=[];for(;e&&e.isBone;)n.push(e),e=e.parent;for(let s of n.reverse())t.multiply(s.quaternion);return t}mp(e){let t=wt(),n=this.b[e];for(;n&&n.isBone;)t.applyQuaternion(n.quaternion).add(n.position),n=n.parent;return t}ik(e,t,n){let[s,r]=this.limb[e],a=this.J,o=this.b[s],l=this.b[r],[c,h]=this.len[e],u=this.limb[e][2],d=this.mp(s),f=this.mq(o.parent),g=t.clone().sub(d),x=c+h,m=g.length()/x,p=x*(m<.9?Math.max(.25,m):.9+.092*(1-Math.exp(-(m-.9)/.092)));g.normalize();let y=Rt((c*c+p*p-h*h)/(2*c*p),-1,1),M=n.clone().addScaledVector(g,-n.dot(g)).normalize(),v=d.clone().addScaledVector(g,c*y).addScaledVector(M,c*Math.sqrt(1-y*y)),R=d.clone().addScaledVector(g,p),w=a[r].clone().sub(a[s]),T=a[u].clone().sub(a[r]),E=this.nor[e],b=wt().crossVectors(g,M),_=v.clone().sub(d),P=R.sub(v),N=xl(_,b).multiply(xl(w,E).invert()),F=xl(P,b).multiply(xl(T,E).invert());return o.quaternion.copy(f.invert().multiply(N)),l.quaternion.copy(N.clone().invert().multiply(F)),F}update(e){if(this.cut>0&&e>.008){let t=Math.min(6,Math.ceil(e/.007));for(let n=0;n<t;n++)this.step(e/t)}else this.step(e)}step(e){if(this.t+=e,this.rg&&this.enchaine(e),this.cri>0&&(this.cri-=e)<=0&&this.name=="win"){let D=this.src;D.ph="s",D.t=0,D.lead=.1,this.onRoar?.(1.6)}let{c:t,g_:n,ox:s,ov:r,cv:a,pc:o,b:l,J:c,F:h}=this,u=Math.min(e,.033),d=!this.dead;this.sample(n,e),this.src.end&&(this.src.end=!1,d&&!this.rg&&(["strike","release","hit","dodge","win"].includes(this.name)&&(this.name="idle"),this.jy=0,this.to({p:"garde"},7)));let f=this.w,g=Math.max(1,Math.ceil(u/.009)),x=u/g;for(let D=0;D<g;D++)for(let ie=0;ie<ri;ie++)r[ie]+=(-f*f*s[ie]-1.75*f*r[ie])*x,s[ie]+=r[ie]*x;for(let D=0;D<ri;D++)t[D]=n[D]+s[D],e>1e-5&&(a[D]+=((t[D]-o[D])/e-a[D])*.5,o[D]=t[D]);this.zT>0&&(this.zT-=e)<=0&&(this.zt=0);{let D=this.zt<this.z?12:7.5;this.zv+=(D*D*(this.zt-this.z)-2*D*this.zv)*u,this.z+=this.zv*u}let m=0;if(this.move){let D=this.move,ie=this.g.position,he=ie.x,de=ie.z;D.t=Math.min(D.d,D.t+e);let we=D.t/D.d,Ie=we*we*we*(we*(6*we-15)+10)*.45+hs(we)*.55;ie.x=D.x0+(D.x-D.x0)*Ie,ie.z=D.z0+(D.z-D.z0)*Ie;let je=ie.x-he,O=ie.z-de,st=Math.hypot(je,O);e>1e-5&&(m=st/e),this.sens=je*Math.sin(this.g.rotation.y)+O*Math.cos(this.g.rotation.y)>=0?1:-1,this.ph+=st/(this.jam*this.h*2.3)*this.sens,D.t>=D.d&&(this.move=null)}if(this.ec){let D=this.ec,ie=this.g.position;D.t=Math.min(D.d,D.t+e);let he=D.t/D.d,de=he*he*(3-2*he);for(ie.x=D.x0+(D.x-D.x0)*de,ie.z=D.z0+(D.z-D.z0)*de;D.n<3&&he>(D.n+1)/4;){D.n++;let we=D.n/4;this.ombre(D.x0+(D.x-D.x0)*we,D.z0+(D.z-D.z0)*we,.55+we*.4)}he>=1&&(this.ec=null)}if(this.fan)for(let D of this.fan)D.u>0&&(D.u-=e*3.4,D.m.uniforms.a.value=Math.max(0,D.u)**1.6,D.o.visible=D.u>0);let p=0,y=0,M=0,v=0;if(this.bo){let D=this.bo,ie=this.g.position;D.t+=e;let he=Rt((D.t-D.a)/D.v,0,1),de=D.t-D.a-D.v,we=Rt(de/.34,0,1),Ie=he<1?.86*(he*.82+.18*(1-(1-he)**2)):.86+.14*(1-(1-we)**3);ie.x=D.x0+(D.x-D.x0)*Ie,ie.z=D.z0+(D.z-D.z0)*Ie,p=4*he*(1-he)*.2,v=Math.sin(Math.PI*he);let je=hs(Rt(D.t/D.a,0,1))*(1-hs(Rt((D.t-D.a)/.1,0,1))),O=de>-.05?Math.exp(-Math.max(0,de)*4.6)*Math.cos(Math.max(0,de)*6)*hs(Rt((de+.05)/.13,0,1)):0;y=.07*je+.09*O,M=.26*je-.12*v+.32*O,!D.l&&D.t>=D.a&&(D.l=1,this.onSaut?.(0)),D.l==1&&de>=0&&(D.l=2,this.onSaut?.(1)),de>.95&&(this.bo=null)}this.run+=(Rt(m/2.4,0,1)-this.run)*(1-Math.exp(-(m?15:10)*u));let R=this.run,w=this.t,T=this.jam,E=d?1:0,b=1/h.lourd**.5,_=Math.sin(w*1.55*b)*E,P=Math.sin(w*1.55*b-.8)*E,N=Math.sin(w*.7*b)*E,F=(1-R)*(this.src.p=="garde"?1:.35),q=h.bete?1:0,j=this.ph*Math.PI*2,B=(D,ie)=>{let he=((this.ph+ie)%1+1)%1;if(he<.42)return[0,0,(.5-he/.42)*1.05*T,0];let de=(he-.42)/.58;return[0,Math.sin(Math.PI*de)**1.2*.42*T,(-.5+hs(de))*1.05*T,.9*Math.sin(Math.PI*de)*(1-de*1.2)]},K=t[Lp],L=Rt(-K/1.5,0,1);this.rig.rotation.x=K,this.rig.position.set(0,this.jy*(this.h/2.2)+p*1.6+L**2*(this.M.dos*.78)*this.h,this.z+L*.34*this.h);let H=Ui(t[La]+M*.2,t[La+1]+Math.sin(j)*.16*R+N*.05*F,t[La+2]+N*.012*F),V=Ui(t[si]+M+.26*R*(this.sens||1)+_*.012+q*.03*Math.sin(w*2.3)*F,t[si+1]-Math.sin(j)*.26*R-N*.03*F,t[si+2]);l.hips.position.copy(c.hips).add(wt(t[Nr]+N*.01*F,t[Nr+1]-y-(.02+.022*Math.cos(j*2))*R*(T/.46)+_*.003-.02*q*F*(1+Math.sin(w*2.3))*.5,t[Nr+2])),l.hips.quaternion.copy(H);let ne=Fr().slerp(V,.5);l.spine.quaternion.copy(ne),l.chest.quaternion.copy(ne.clone().invert().multiply(V)).multiply(Ui(-_*.015,0,0));let Me=1+_*.007;l.chest.scale.set(Me,Me,1+_*.013);let be=Ui(t[Da]-.2*R*(this.sens||1)-M*.5+P*.014,t[Da+1]+Math.sin(w*.45)*.06*F,Math.sin(w*.6)*.02*F+q*Math.sin(w*1.1)*.1*F),Z=Fr().slerp(be,.45);l.neck.quaternion.copy(Z),l.head.quaternion.copy(Z.clone().invert().multiply(be));for(let[D,ie,he,de]of[["FL",Lu,1,0],["FR",Ua,-1,.5]]){let we=B(D,de),Ie=c[this.limb[D][2]],je=(c.footL.z+c.footR.z)/2,O=wt(Ie.x+he*t[ie]*(1-R)-Ie.x*.25*R,Ie.y+t[ie+1]*(1-R)+we[1]*R+v*.05,(Ie.z+t[ie+2])*(1-R)+(je+we[2])*R),st=t[ie+3]*(1-R)+we[3]*R+v*.4;st>0&&(O.y+=Math.sin(Math.min(1.2,st))*.075*(T/.46)),this.ik(D,O,this.pole[D].clone().lerp(wt(he*.2,0,1),.25+.5*R).applyQuaternion(Fr().slerp(H,.6)));let ke=this.limb[D][2];l[ke].quaternion.copy(this.mq(l[ke].parent).invert()).multiply(Ui(0,t[La+1]*.25,0)).multiply(Ui(st,0,0))}let oe=this.mq(l.chest),fe=oe.clone().invert();for(let[D,ie,he,de,we]of[["R",Pu,Rp,Pp,-1],["L",Iu,Cp,Ip,1]]){let Ie=l["clav"+D];Ie.quaternion.identity();let je=this.AL[D],O=wt(we*t[ie],t[ie+1]+P*.012*F+.03*R,t[ie+2]);if(R>.01){let ce=Math.sin(j)*we;O.z+=(-ce*.42+.12)*R,O.y+=Math.abs(ce)*.1*R}let st=this.mp("arm"+D),ke=this.mp("clav"+D),Ve=O.length(),De=Rt(O.y/Math.max(.3,Ve),-1,1);{let ce=wt(0,De>0?De*.22:De*.04,Rt(O.z-.3,0,1)*.16).multiplyScalar(je*.55),se=st.clone().sub(ke).applyQuaternion(fe),Ne=se.clone().add(ce);Ie.quaternion.setFromUnitVectors(se.normalize(),Ne.normalize())}let rt=this.mp("arm"+D).add(O.multiplyScalar(je).applyQuaternion(oe)),Ue=rt.clone().sub(this.mp("arm"+D)).normalize(),I=this.pole[D].clone();De>.1&&I.lerp(wt(we*.9,-.1,-.35),Rt(De*1.2,0,.8)),I.applyQuaternion(oe).applyAxisAngle(Ue,t[de]*we);let A=this.ik(D,rt,I),$=wt(t[he],t[he+1]*we,t[he+2]*we),ae=oe;if(D=="R"&&this.baton){let ce=wt(0,0,1).applyQuaternion(oe);ae=oe.clone().slerp(Ui(0,Math.atan2(ce.x,ce.z),0),.85)}l["hand"+D].quaternion.copy(A.clone().invert().multiply(ae).multiply(Ui($.x,$.y,$.z)).multiply(fe).multiply(A).multiply(this.q0[D]))}{let D=this.wS,ie=l.hips.position.x*this.h+t[si+1]*.4,he=this.g.position.x*(this.g.rotation.y>0?1:-1)+this.z+(t[Nr+2]+t[si]*.3)*this.h;if(u>1e-4){let we=Rt((ie-D.px)/u,-8,8),Ie=Rt((he-D.pz)/u,-8,8);D.vx+=(-70*D.x-7*D.vx-18*we)*u,D.vz+=(-70*D.z-7*D.vz-18*Ie)*u,D.x=Rt(D.x+D.vx*u,-1,1),D.z=Rt(D.z+D.vz*u,-1,1),D.px=ie,D.pz=he}let de=(we,Ie,je,O)=>{if(!l[we])return;let st=this.mq(l[Ie]).invert(),ke=wt(0,-1,0).applyAxisAngle(wt(1,0,0),-K).applyQuaternion(st),Ve=Math.atan2(ke.z,-ke.y)*O+D.z*.75+Math.sin(w*1.4+je)*.025,De=Math.atan2(ke.x,-ke.y)*O+D.x*.5+Math.sin(w*1.1)*.015;if(je>0){let Ue=-.12;for(let I of"LR"){let A=this.mp("shin"+I).sub(this.mp("leg"+I)).applyQuaternion(st),$=c["shin"+I].clone().sub(c["leg"+I]);Ue=Math.max(Ue,(Math.atan2(A.z,-A.y)-Math.atan2($.z,-$.y))*.85)}Ve=Math.max(Ve,Ue)}else Ve=Math.min(Ve,we=="cape2"?.12:.06);let rt=this.ti[we]||={a:0,z:0};rt.a+=(Ve-rt.a)*(1-Math.exp(-14*u)),rt.z+=(De-rt.z)*(1-Math.exp(-12*u)),l[we].quaternion.copy(Ui(-rt.a,0,rt.z))};de("cape1",l.cape1?.parent.name||"chest",-1,.75),de("cape2","cape1",-1,.4),de("pagne","hips",1,.8),de("pagne2","hips",-1,.8)}if(this.id=="goliath"){let D=this.src.g=="jet"&&this.src.ph=="w"&&this.src.u>.32;if((D||this.essai)&&!this.roc){let ie=new wr(.072,1),he=ie.attributes.position;for(let de=0;de<he.count;de++){let we=1+.2*Math.sin(he.getX(de)*60+he.getY(de)*40);he.setXYZ(de,he.getX(de)*we,he.getY(de)*we*.85,he.getZ(de)*we)}ie.computeVertexNormals(),this.roc=new $e(ie,new cn({color:6972506,roughness:.95,flatShading:!0})),this.roc.castShadow=!0,this.b.handR.add(this.roc),this.roc.position.copy(this.bout.R).multiplyScalar(.62)}this.roc&&(this.roc.visible=D||this.essai>0),this.essai>0&&this.essai--}if(h.lave&&this.trail&&d&&(this.brai=(this.brai||0)-u)<0){this.brai=.09-.05*this.kiT;let D=Math.random()<.5?"R":"L",ie=this.b["fore"+D].localToWorld(wt((Math.random()-.5)*.09,-Math.random()*.2,(Math.random()-.5)*.09));this.trail.burst(ie,Math.random()<.5?16742944:16756816,1,.22,.75,-.5,.85)}if(this.vise){let D=.1+.07*Math.sin(w*5);this.mat.userData.fl.value.set(1,.72,.28,D),this.vz=1}else this.vz&&(this.vz=0,this.mat.userData.fl.value.w=0);this.fs>0&&(this.fs-=e*4.5,this.mat.userData.fl.value.set(this.fc.r,this.fc.g,this.fc.b,Math.max(0,this.fs)*.5));{let D=this.src.g?1:0;this.kiT=D?1:0;let ie=this.mat.userData.ki;ie.value+=(this.kiT-ie.value)*(1-Math.exp(-7*u))}if(this.cut>0&&(this.cut-=e,this.trail)){this.g.updateMatrixWorld(!0);let D=this.main(),ie=ai[this.src.g]?.ty,he=l["hand"+D];if(this.src.g=="pied"||this.src.g=="vol"){let de=l.footR;this.trail.tm.material.uniforms.c.value.set(h.trC),this.trail.add(de.localToWorld(wt(0,-.04,.02)),de.localToWorld(wt(0,.05,.1)))}else{this.trail.tm.material.uniforms.c.value.set(h.trC);let de=this.bout[D];this.trail.add(he.localToWorld(de.clone().multiplyScalar(ie=="poing"?.2:.25)),he.localToWorld(de.clone().multiplyScalar(ie=="poing"?1.15:.95)))}}}};var ee=i=>document.getElementById(i),Ae=(i=0,e=0,t=0)=>new U(i,e,t),Fa=i=>1+Math.floor(Math.random()*i),yl=i=>i[Fa(i.length)-1],ds=(i,e,t)=>Math.max(e,Math.min(t,i));var ps={a:{n:"Aventurier",d:"Fen\xEAtres larges et rep\xE8re visuel sur chaque coup ennemi. Id\xE9al pour commencer.",dodge:430,parry:230,dmg:.9,hp:1,ring:1},v:{n:"V\xE9t\xE9ran",d:"Pas de rep\xE8re : lis les gestes de l'ennemi.",dodge:300,parry:150,dmg:1.4,hp:1.3},l:{n:"L\xE9gende",d:"Parades tr\xE8s serr\xE9es. Trois ou quatre erreurs suffisent \xE0 perdre un h\xE9ros.",dodge:210,parry:100,dmg:2,hp:1.55}},En={tranchant:16756848,contondant:16756848,perforant:16756848,feu:16738852,froid:9428223,foudre:12570879,radiant:16768906,n\u00E9crotique:7336128,force:16740272,ki:16762181,sang:16722492},Ou=[{id:"soin",n:"Potion de soin",q:3,d:"Rend 40 PV \xE0 un alli\xE9"},{id:"pa",n:"Potion d'\xE9ther",q:2,d:"Rend 5 PA \xE0 un alli\xE9"},{id:"vie",n:"Plume de ph\xE9nix",q:1,d:"Rel\xE8ve un alli\xE9 avec la moiti\xE9 de ses PV"}],Ml={zanror:{rig:1,n:"Zanror, chef des Goliaths",hp:300,ca:16,spd:98,brk:115,boss:1,weak:["froid"],res:["feu"],p2t:"Ses gantelets d\xE9bordent de lave. La terre tremble.",at:[{n:"Poing de lave",k:"melee",el:"feu",dice:[2,8,9],at:[1350],gs:["direct"]},{n:"Une-deux du chef",k:"melee",el:"contondant",dice:[2,6,7],at:[1100,1800],gs:["directG","crochet"]},{n:"Poings jumeaux",k:"melee",el:"contondant",dice:[3,8,8],at:[1900],gs:["marteau"]},{n:"Secousse",k:"zone",el:"feu",dice:[2,8,6],at:[1550],all:1,gs:["marteau"]}],at2:[{n:"D\xE9luge de poings",k:"melee",el:"feu",dice:[2,6,6],at:[950,1450,1950,3e3],gs:["directG","direct","crochetG","uppercut"]},{n:"\xC9crasement",k:"melee",el:"contondant",dice:[3,8,10],at:[2350],gs:["marteau"]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,6],at:[1350,2550],all:1,gs:["marteau","marteau"]}]},crevard:{rig:1,n:"Crevard",hp:74,ca:13,spd:108,brk:42,weak:["feu","radiant"],res:["n\xE9crotique"],at:[{n:"Coup de griffes",k:"melee",el:"tranchant",dice:[2,6,5],at:[1e3],gs:["griffe"]},{n:"Lac\xE9ration",k:"melee",el:"tranchant",dice:[1,8,5],at:[850,1400],gs:["griffeG","griffe"]},{n:"Bond carnassier",k:"melee",el:"tranchant",dice:[2,8,6],at:[1650],gs:["bond"]}]},depouille:{rig:1,mage:1,n:"D\xE9pouille",hp:98,ca:14,spd:100,brk:55,weak:["radiant"],res:["n\xE9crotique","froid"],at:[{n:"Trait de sang",k:"proj",ge:"tir",gs:["sort"],el:"sang",dice:[2,6,6],at:[1250]},{n:"Double mal\xE9fice",k:"proj",ge:"orbe",gs:["sort","sort"],el:"sang",dice:[2,6,4],at:[1100,1950]},{n:"Dague rituelle",k:"melee",el:"perforant",dice:[2,8,6],at:[1150],gs:["estoc"]},{n:"Cercle de sang",k:"zone",ge:"sol",gs:["rituel"],el:"sang",dice:[2,6,5],at:[1600],all:1}]},goliath:{rig:1,n:"Goliath",hp:82,ca:13,spd:98,brk:48,weak:["froid"],res:["contondant"],at:[{n:"Jet de pierre",k:"proj",roc:1,el:"contondant",dice:[2,6,6],at:[1500],gs:["jet"]},{n:"Deux cailloux",k:"proj",roc:1,el:"contondant",dice:[2,6,3],at:[1350,2350],gs:["jet","jet"]},{n:"Rocher",k:"proj",roc:2,el:"contondant",dice:[2,8,8],at:[2050],gs:["jet"]}]},korrak:{rig:1,n:"Korrak",hp:150,ca:15,spd:96,brk:80,weak:["froid","force"],res:["contondant"],at:[{n:"Marteau de guerre",k:"melee",el:"contondant",dice:[2,8,7],at:[1400],gs:["taille"]},{n:"Moisson",k:"melee",el:"tranchant",dice:[2,6,5],at:[1100,1850],gs:["fauche","revers"]},{n:"Onde du colosse",k:"zone",el:"contondant",dice:[2,6,6],at:[1700],all:1,gs:["taille"]}]},brise:{rig:1,n:"Brise-faille",hp:92,ca:16,spd:94,brk:60,weak:["foudre","force"],res:["tranchant"],at:[{n:"Coup de masse",k:"melee",el:"contondant",dice:[2,6,6],at:[1250],gs:["taille"]},{n:"Bouclier et masse",k:"melee",el:"contondant",dice:[1,8,5],at:[900,1700],gs:["bouclier","fauche"]},{n:"Brise-cr\xE2ne",k:"melee",el:"contondant",dice:[2,8,8],at:[2e3],gs:["taille"]}]},cisaille:{rig:1,n:"Cisaille",hp:145,ca:15,spd:106,brk:75,weak:["foudre","radiant"],res:["perforant"],at:[{n:"Bras-lame",k:"melee",el:"tranchant",dice:[2,8,6],at:[1050],gs:["fauche"]},{n:"Taille crois\xE9e",k:"melee",el:"tranchant",dice:[2,6,4],at:[900,1350],gs:["fauche","revers"]},{n:"Moulinet",k:"melee",el:"tranchant",dice:[1,8,5],at:[900,1300,2300],gs:["revers","fauche","estoc"]}]}},Ll={hero:null,heros:{tuskhan:{id:"tuskhan",rig:1,n:"Tuskhan",r:"Barbare",hp:150,ca:16,spd:100,fiche:["Combattant de m\xEAl\xE9e","Il charge, puis abat son \xE9p\xE9e \xE0 deux mains. Chaque coup fend le sol.","\xC9p\xE9e lourde"],sk:[{n:"Fendoir",c:0,g:1,el:"tranchant",dice:[2,8,6],hits:1,br:14,k:"melee",d:"1 coup tranchant, rend 1 PA"},{n:"Double fauche",c:3,el:"tranchant",dice:[2,8,7],hits:2,br:20,k:"melee",d:"2 coups encha\xEEn\xE9s"},{n:"Barrissement",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne et augmente les d\xE9g\xE2ts, 2 tours"},{n:"Carnage",c:6,el:"tranchant",dice:[2,8,8],hits:4,br:16,k:"melee",d:"4 coups encha\xEEn\xE9s"}]},felipe:{id:"felipe",rig:1,mage:1,n:"Felipe",r:"Magicien",hp:150,ca:16,spd:100,fiche:["Lanceur de sorts, \xE0 distance","Il ne va jamais au contact : son b\xE2ton fait pleuvoir orbes et \xE9toiles.","B\xE2ton magique"],sk:[{n:"Trait sucr\xE9",c:0,g:1,el:"force",dice:[2,8,6],hits:1,br:14,k:"sort",ge:"tir",d:"1 projectile de force, rend 1 PA"},{n:"Double spirale",c:3,el:"froid",dice:[2,8,7],hits:2,br:20,k:"sort",ge:"orbe",d:"2 orbes de givre qui contournent la cible"},{n:"Fou rire",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne et augmente les d\xE9g\xE2ts, 2 tours"},{n:"Pluie d'\xE9toiles",c:6,el:"radiant",dice:[2,8,8],hits:4,br:16,k:"sort",ge:"ciel",d:"4 \xE9toiles tomb\xE9es du ciel"}]},karu:{id:"karu",rig:1,n:"Karu",r:"Moine",hp:150,ca:16,spd:102,fiche:["Arts martiaux et Ki","B\xE2ton en main, il frappe du poing et du talon. Son Ki le rend presque invisible quand il bouge.","Poings et pieds"],sk:[{n:"Paume de jade",c:0,g:1,el:"ki",dice:[2,8,6],hits:1,br:14,k:"melee",gs:["directG"],d:"1 coup de Ki, rend 1 PA"},{n:"Poing et talon",c:3,el:"ki",dice:[2,8,7],hits:2,br:20,k:"melee",gs:["crochetG","pied"],d:"2 coups encha\xEEn\xE9s"},{n:"Souffle int\xE9rieur",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne et augmente les d\xE9g\xE2ts, 2 tours"},{n:"Cent paumes",c:6,el:"ki",dice:[2,8,5],hits:5,br:14,k:"melee",gs:["directG","crochetG","pied","uppercutG","vol"],d:"5 coups, le dernier en vol"}]}}};Ml.reflet={rig:1,n:"Le Reflet",hp:210,ca:15,spd:100,brk:80,boss:1,weak:[],res:[],at:[{n:"Fendoir de cendre",k:"melee",el:"tranchant",dice:[2,6,7],at:[1250]},{n:"Double fauche",k:"melee",el:"tranchant",dice:[2,6,5],at:[1050,1750]},{n:"Frappe tellurique",k:"zone",el:"feu",dice:[2,8,6],at:[1500],all:1}],at2:[{n:"Trois entailles",k:"melee",el:"tranchant",dice:[2,6,5],at:[950,1500,2550]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,5],at:[1300,2400],all:1}]};var iy={look:"felipe_n",mage:1,at:[{n:"Trait de cendre",k:"proj",ge:"tir",el:"feu",dice:[2,6,7],at:[1250]},{n:"Spirale de braise",k:"proj",ge:"orbe",el:"feu",dice:[2,6,5],at:[1100,1900]},{n:"Dalle ardente",k:"zone",ge:"sol",el:"feu",dice:[2,8,6],at:[1500],all:1}],at2:[{n:"Trois astres noirs",k:"proj",ge:"ciel",el:"feu",dice:[2,6,5],at:[1050,1700,2850]},{n:"Double brasier",k:"zone",ge:"sol",el:"feu",dice:[2,8,5],at:[1300,2500],all:1}]},sy={look:"karu_n",at:[{n:"Paume de cendre",k:"melee",el:"feu",dice:[2,6,7],at:[1200],gs:["directG"]},{n:"Poing et talon",k:"melee",el:"feu",dice:[2,6,5],at:[1e3,1700],gs:["crochetG","pied"]},{n:"Onde de braise",k:"zone",el:"feu",dice:[2,8,6],at:[1500],all:1,gs:["marteau"]}],at2:[{n:"Cinq tisons",k:"melee",el:"feu",dice:[2,6,4],at:[850,1250,1650,2750],gs:["directG","crochetG","uppercutG","vol"]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,5],at:[1300,2400],all:1,gs:["marteau","marteau"]}]},ry=i=>S.hero=="felipe"?{...i,...iy}:S.hero=="karu"?{...i,...sy}:{...i,look:"tuskhan_n"},qu={duel:{n:"1 contre 1",d:"Choisis ton h\xE9ros et ton adversaire."},trio:{n:"3 contre 3",d:"Tuskhan, Felipe et Karu ensemble, contre le groupe de ton choix."}},Ds={zanror:{n:"Zanror",d:"Boss. Le chef des Goliaths, un colosse aux gantelets de lave.",titre:"Zanror",t:"Le chef des Goliaths te toise de toute sa hauteur.",go:"Affronter Zanror",w:"Zanror est \xE0 terre"},reflet:{n:"Le Reflet",d:"Une copie calcin\xE9e de ton propre h\xE9ros.",titre:"Le Reflet",t:"Quelque chose de br\xFBl\xE9 porte ton visage.",go:"Combattre le Reflet",w:"Le Reflet est bris\xE9"}},bl=[{k:"depouilles",n:"Les d\xE9pouilles",f:["crevard","depouille","crevard"],t:"Deux crevards et la d\xE9pouille qui les m\xE8ne."},{k:"goliaths",n:"Les goliaths",f:["goliath","korrak","goliath"],t:"Deux goliaths lapident, Korrak ach\xE8ve."},{k:"forgeliers",n:"Les forgeliers",f:["brise","cisaille","brise"],t:"Deux brise-failles ouvrent la voie \xE0 la Cisaille."}],Xu={hasard:{n:"Al\xE9atoire",d:"Un groupe diff\xE9rent \xE0 chaque combat."},depouilles:{n:"D\xE9pouilles",d:"Une d\xE9pouille et deux crevards."},forgeliers:{n:"Forgeliers",d:"Une cisaille et deux brise-failles."},goliaths:{n:"Goliaths",d:"Korrak et deux goliaths."}},ay=["felipe","tuskhan","karu"],Wp={rage:"Rage",garde:"B\xE9ni",givre:"Givr\xE9",br\u00FBlure:"En feu"},k=new hl(ee("c")),S={t:0,speed:1,slow:1,hs:0,timers:[],heroes:[],foes:[],models:{},dif:"a",items:{},sel:0,run:0,press:null,snd:!0},Mt=pp(k,S,Ae);k.calm=matchMedia("(prefers-reduced-motion:reduce)").matches;var It={};try{It=JSON.parse(localStorage.valmorne||"{}")}catch{}var Bn=i=>{Object.assign(It,i);try{localStorage.valmorne=JSON.stringify(It)}catch{}};It.difv||Bn({dif:"a",difv:1});S.dif=ps[It.dif]?It.dif:"a";var Ge=i=>new Promise(e=>{let t=S.run;S.timers.push({at:S.t+i,r:()=>t==S.run&&e()})}),Bu=performance.now();function qp(i){requestAnimationFrame(qp);let e=Math.min(.05,(i-Bu)/1e3);if(Bu=i,ly(),S.pause)return;let t=e*S.speed*S.slow;S.hs>0?(S.hs-=e*1e3,t*=.05):S.smT>0&&(S.smT-=e*1e3,t*=S.smF),S.t+=t*1e3;let n=S.timers.filter(s=>s.at<=S.t);n.length&&(S.timers=S.timers.filter(s=>s.at>S.t),n.sort((s,r)=>s.at-r.at).forEach(s=>s.r()));for(let s of[...S.heroes,...S.foes])s.a.update(t);if(k.setFig(S.heroes,S.foes),Sp(t),zp(t),oy(),k.sujets(),cy(t),S.duel)for(let s of[...S.heroes,...S.foes])s.a.M?.mage&&rn.veille(s,t);k.update(t,e),hy(),Sy(e),S.q&&Zp()}k.sujets=()=>{let i=ee("title").hidden&&ee("end").hidden&&!S.intro?new Set([S.cur,S.vis,...S.vises||[]].filter(Boolean)):[];k.suj=[...i].map(e=>({x:e.a.g.position.x,z:e.a.g.position.z,h:e.hp>0?e.a.h:1,r:e.a.h*.17}))};function oy(){let i=[...S.heroes,...S.foes];if(!S.trio||S.intro||!ee("title").hidden||!ee("end").hidden){for(let a of i)a.a.g.visible=!0;return}let e=k.cam.position,t=k.look,n=Ae().copy(t).sub(e),s=n.length(),r=S.menu;n.divideScalar(s||1);for(let a of i){let o=Ae().copy(a.a.g.position).setY(a.hp>0?a.a.h*.55:.3).sub(e),l=o.dot(n),c=Math.sqrt(Math.max(0,o.lengthSq()-l*l)),h=a.a.h*.42+.1,u=S.vis===a||S.cur===a||S.vises?.includes(a)||S.menu&&a.foe,d=r&&!a.foe&&a!=S.cur||!u&&(l>0&&l<s*.92&&c<(a.gene?h+.35:h)*(S.menu&&!a.foe?1.5:1)||o.length()<(S.menu?1.5:(a.gene?3.8:3.3)+(a.id=="karu"?1.3:0)));a.gene=d,a.a.g.visible=!d}}S.hero=Ll.heros[It.hero]?It.hero:"tuskhan";S.mode=qu[It.mode]?It.mode:"duel";S.adv=Ds[It.adv]?It.adv:"zanror";S.gr=Xu[It.gr]?It.gr:"hasard";S.duel=!0;var Na={mus:It.mus??.8,sfx:It.sfx??1},Fi=dp(S,Na),Le=Fi.S,zi=()=>Fi.start(),rn=mp(k,S,Ae,Le),ly=()=>Fi.tick({mode:ee("title").hidden?S.zik?"combat":"fin":"titre",menu:S.menu,phase2:S.foes.some(i=>i.p2),pause:S.pause}),xn=(i,e="")=>{ee("log").firstChild.textContent=i,ee("log").lastChild.textContent=e};function Rn(i,e,t=""){let[n,s]=k.proj(i),r=document.createElement("div");r.className="fl "+t,r.textContent=e,r.style.left=ds(n+(Math.random()-.5)*40,50,k.w-50)+"px",r.style.top=ds(s,90,k.h-60)+"px",ee("pops").append(r),setTimeout(()=>r.remove(),1150)}var Xp=i=>{k.calm||ee("white").animate([{opacity:i},{opacity:0}],260)},Zt=i=>i.filter(e=>e.hp>0),Yp=i=>{let e=S.foes[i];!S.menu||!(e?.hp>0)||(S.sel=i,Le.ui(),Cn(),e.a.flash?.(16765562,.8),k.wave(Ae(e.a.g.position.x,.06,e.a.g.position.z),16762976,1.7,.4))};addEventListener("click",i=>{if(!S.trio||!S.menu||S.pause||!ee("title").hidden||!ee("end").hidden||i.target.closest("button,#menu,#tools,#img,#choix,#party"))return;let e=-1,t=1e9;S.foes.forEach((n,s)=>{if(n.hp<=0)return;let[r,a]=k.proj(n.a.mid(Ae(),1)),[,o]=k.proj(n.a.mid(Ae(),0)),l=Math.hypot(i.clientX-r,i.clientY-ds(i.clientY,a,o));l<t&&(t=l,e=s)}),e>=0&&t<Math.max(60,k.w*.11)&&Yp(e)});var sn;function cy(i){let e=S.trio&&S.menu&&!S.pause&&ee("title").hidden,t=Zt(S.foes).length;if(S.foes.forEach((o,l)=>o.a.vise=e&&l==S.sel),!e||!S.foes.length){sn&&(sn.g.visible=!1);return}if(!sn){let o=(d,f)=>new Pt({color:new _e(f).multiplyScalar(2.2),transparent:!0,opacity:d,side:pt,depthWrite:!1,blending:Lt}),l=new Ct,c=new $e(new Cs(.86,.94,64),o(.9,16758848)),h=new Ct;c.rotation.x=-Math.PI/2;for(let d=0;d<4;d++){let f=new $e(new Sr(.13,3),o(.95,16762976));f.rotation.x=-Math.PI/2,f.rotation.z=-d*Math.PI/2+Math.PI,f.position.set(Math.cos(d*Math.PI/2)*1.08,0,Math.sin(d*Math.PI/2)*1.08),h.add(f)}let u=new $e(new es(.9,.9,1,48,1,!0),new tt({transparent:!0,side:pt,depthWrite:!1,blending:Lt,vertexShader:"varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float a=pow(1.-y,3.)*.38;gl_FragColor=vec4(vec3(1.,.66,.22)*a,1.);}"}));u.position.y=.5,l.add(c,h,u),l.position.y=.05,sn={g:l,a:c,b:h,x:0,z:0},k.s.add(l)}let n=S.foes[S.sel],s=n.a.g.position,r=sn.g.visible?1-Math.exp(-14*i):1;sn.g.visible=!0,sn.x+=(s.x-sn.x)*r,sn.z+=(s.z-sn.z)*r,sn.g.position.set(sn.x,.05,sn.z);let a=Math.max(.8,n.a.r_*1.75);sn.g.scale.set(a,1,a),sn.b.rotation.y+=i*.9,sn.a.material.opacity=.7+.25*Math.sin(S.t*.005)}function Cn(){ee("party").innerHTML=S.heroes.map(t=>`<div class="card ${S.cur==t?"on":""} ${t.hp<=0?"ko":""}"><img alt="" src="${t.img}"><b>${t.n}</b><em>${t.hp} / ${t.max}</em><span class="bar" style="grid-column:1/-1"><u style="width:${t.hp/t.max*100}%"></u></span><span class="pa" aria-label="${t.pa} PA">${Array.from({length:9},(n,s)=>`<s class="${s<t.pa?"f":""}"></s>`).join("")}</span><small>${t.hp<=0?"\xC0 terre":`<span>${t.pa} PA </span>`+Bp(t)}</small></div>`).join("");let i=ee("foes");i.children.length!=S.foes.length&&(i.innerHTML=S.foes.map((t,n)=>`<button data-i="${n}"><i></i><span class="bar"><u></u></span><span class="bar b"><u></u></span><small></small></button>`).join(""),i.querySelectorAll("button").forEach(t=>t.onclick=()=>Yp(+t.dataset.i))),S.foes[S.sel]?.hp>0||(S.sel=Math.max(0,S.foes.findIndex(t=>t.hp>0))),S.foes.forEach((t,n)=>{let s=i.children[n];s.hidden=t.hp<=0,s.className=n==S.sel&&S.menu&&S.trio?"sel":"",s.children[0].textContent=t.n,s.children[1].firstChild.style.width=t.hp/t.max*100+"%",s.children[2].firstChild.style.width=t.brk/t.d.brk*100+"%",s.children[3].textContent=[t.broken?"Rupture !":"",Bp(t),t.seen.size?"Craint : "+[...t.seen].join(", "):""].filter(Boolean).join(" \xB7 ")});let e=uy(6);ee("order").innerHTML=e.map(t=>`<img class="${t.foe?"e":""}" alt="${t.n}" src="${t.img}">`).join("")}var Bp=i=>Object.keys(i.st).map(e=>`${Wp[e]} ${i.st[e]}`).join(", "),Sl=Ae();function hy(){let i=[],e=k.w<560,t=e||k.h<500;if(S.trio&&S.menu){let n=S.foes.map((a,o)=>[o,k.proj(a.a.mid(Sl,1.13))[0]]).sort((a,o)=>a[1]-o[1]),s=e?116:t?Math.min(120,k.w*.18):184;for(let a=0;a<6;a++)for(let o=0;o<2;o++){let l=n[o+1][1]-n[o][1];l<s&&(n[o][1]-=(s-l)/2,n[o+1][1]+=(s-l)/2)}let r=Math.max(0,s/2-n[0][1])-Math.max(0,n[2][1]+s/2-(t&&!e?k.w*.635-8:k.w));for(let[a,o]of n)S.foes[a].lx=o+r}S.foes.forEach((n,s)=>{let r=ee("foes").children[s];if(!r)return;if(!S.trio){r.style.cssText="opacity:1";return}n.a.mid(Sl,1.13);let[a,o,l]=k.proj(Sl);S.menu&&(a=n.lx??a),r.style.left=ds(a,t?62:90,k.w-(t?62:90))+"px";let c=parseFloat(r.style.left),h=ds(o,k.h<500?136:e?178:150,k.h-120);for(let u=0;u<2;u++)for(let d of i)Math.abs(d[0]-c)<(t?118:180)&&Math.abs(d[1]-h)<38&&(h=d[1]+40);i.push([c,h]),r.style.top=h+"px",r.style.opacity=S.intro||!l||S.cur?.foe||!S.menu&&(n!=S.vis||a<-10||a>k.w+10)?0:S.q?.25:1})}var jp=i=>i.d.spd*(i.st.givre?.55:1);function uy(i){let e=[...Zt(S.heroes),...Zt(S.foes)].map(n=>({u:n,av:n.av})),t=S.cur?[S.cur]:[];for(;t.length<i&&e.length;){e.sort((s,r)=>s.av-r.av);let n=e[0];t.push(n.u),n.av+=1e4/jp(n.u)}return t}function $p(i,e){return new Promise(t=>{S.q={u:i,at:S.t+e,ms:e,run:S.run,res:t},ee("qte").hidden=!1,Zp()})}function Zp(){let i=S.q;if(i.run!=S.run){S.q=null;return}let[e,t]=k.proj(i.u.a.mid(Sl));S.duel&&(e=ds(e,k.w*.16,k.w*.84),t=ds(t,k.h*.3,k.h*.66)),ee("qte").style.transform=`translate(${e}px,${t}px)`;let n=(i.at-S.t)/i.ms;if(ee("qte").lastElementChild.style.scale=Math.max(.35,1+n*2.6),S.auto&&S.t>=i.at+i.off)return Tl();S.t>i.at+170&&Tl(!0)}function Tl(i){let e=S.q;if(!e)return;let t=Math.abs(S.t-e.at);if(!i&&S.t<e.at-e.ms*.75)return;S.q=null,ee("qte").hidden=!0;let n=i||t>170?"rat\xE9":t<=62?"parfait":"bon";Le[n=="parfait"?"perf":n=="bon"?"good":"bad"](),e.res(n)}var Al=i=>{let e=i[2];for(let t=0;t<i[0];t++)e+=Fa(i[1]);return e};function El(i,e,t,n,s){let r=e.a.mid(Ae()),a=Fa(20),o=Fa(20),l=n=="parfait"?Math.max(a,o):n=="rat\xE9"?Math.min(a,o):a,c=l+7,h=l==20||s,u=h||l>1&&c>=e.d.ca;e.broken&&(u=!0);let d=Al(t.dice)+(h?Al([t.dice[0],t.dice[1],0]):0),f=e.d.weak.includes(t.el),g=e.d.res.includes(t.el);d*=(u?1:.5)*(f?1.5:g?.5:1)*(e.broken?1.4:1)*(i.st.rage?1.3:1),d=Math.max(1,Math.round(d)),f&&e.seen.add(t.el),e.hp=Math.max(0,e.hp-d),xn(s?"Contre-attaque":t.n,`${n=="parfait"?"Avantage. ":n=="rat\xE9"?"D\xE9savantage. ":""}d20 : ${l} + 7 contre CA ${e.d.ca}, ${h?"critique":u?"touch\xE9":"\xE9raflure"}. ${d} d\xE9g\xE2ts (${t.el}${f?", faiblesse":g?", r\xE9sistance":""})`),Rn(r,d,h?"big gold":f?"big":""),h&&!s&&Rn(r.clone().add(Ae(0,.5,0)),"Critique","gold"),k.burst(r,En[t.el],h?46:26,h?6:4.4),k.light(r,En[t.el],34),t.k=="melee"||s?k.slash(r,En[t.el],1.2+e.a.h*.22):k.wave(r,En[t.el],1.6,.35,!1),k.shake=h?.16:.075,S.hs=h?130:65,Le.hit(),e.a.flash(En[t.el],t.el=="ki"?.35:1),e.a.pose(e.broken?"broken":"hit"),e.broken||(e.brk=Math.max(0,e.brk-t.br*(f?1.6:1)*(n=="rat\xE9"?.5:1)),!e.brk&&e.hp&&(e.broken=!0,Le.brk(),Xp(.5),k.wave(e.a.g.position.clone().setY(.1),15984845,4),Rn(r.clone().add(Ae(0,.7,0)),"Rupture !","big"),e.a.pose("broken"))),t.st&&u&&e.hp&&(e.st[t.st]=2),e.hp||Yu(e),Cn()}function Yu(i){i.st={},i.a.pose("dead"),i.a.J&&setTimeout(()=>{k.puff(i.a.g.position.clone().setY(.15),14,1.6),k.shake=.12,Le.hit()},1250),i.foe&&(Le.brk(),k.burst(i.a.mid(Ae(),.4),15984845,40,3,2,3,1.1))}var Kn=i=>{i.hp>0&&i.a.pose(i.broken?"broken":"idle")};function zu(i,e){i.hp=Math.min(i.max,i.hp+e),Rn(i.a.mid(Ae(),.9),"+"+e,"heal");let t=i.a.g.position.clone().setY(.1);k.wave(t,12185792,1.5,.8),k.burst(t.setY(.5),12185792,24,1.2,1.6,-1,1)}function ku(i,e){let t=S.run;for(let n=0;n<6;n++)S.timers.push({at:S.t+60+n*75,r:()=>{if(t!=S.run)return;let s=i.a.g.position;k.puff(Ae(s.x-.3*e,.08,s.z+(n%2?.25:-.25)),3,.55),k.streaks(Ae(s.x,0,s.z),Ae(e,0,0),9),Le.step()}})}var Rl=(i,e)=>(i.po??1.7)+(e.r_??.45);function Vu(i,e,t,n,s){let r=_l(i.a.look||"")?Du(s):"sol";if(r=="sol")return fy(e,t,n*(i.a.h>3?1.35:1));let a=e.a.mid(Ae(),.62),o=i.a.F.trC;if(a.x+=.35*t,k.radC.copy(a),k.rad=Math.max(k.rad,.1*n),k.punch(4.5*n,.03*n,.1*n*(i.a.F.lourd||1)),S.hs=Math.max(S.hs,80+40*n),r=="griffe"||r=="lame"){for(let l=0;l<(r=="lame"?1:3);l++){let c=k.sprite(o,.5),h=s?.endsWith("G")||s=="revers"?-.7:.7;c.position.copy(a).add(Ae(0,(l-1)*.2,.3)),c.material.rotation=h,k.fx.push({t:0,d:.2,f:u=>{c.scale.set((r=="lame"?3.2:1.9)*(1-u*.3),.07*(1-u),1),c.material.opacity=1-u},e:()=>k.rends(c)})}k.burst(a,16765104,20,5,.6,7,.4),Le.hit();return}k.wave(a,o,(i.a.F.ki?.95:1.7)*n,.3,!1),k.burst(a,o,Math.round(38*n),6,.8,5,.5),k.light(a,o,i.a.F.ki?12:50),k.puff(Ae(e.a.g.position.x,.15,e.a.g.position.z),5,.9),i.a.F.ki?(k.wave(Ae(a.x,.06,a.z),o,2.4*n,.45),k.streaks(Ae(a.x,.4,a.z),Ae(-t,0,0),10),Le.boum(.55*n)):Le.slam(.7*n)}function fy(i,e,t){let n=i.a.g.position;k.slam(Ae(n.x+.62*e,0,n.z+.12),t),Le.slam(t),S.hs=Math.max(S.hs,95+45*t)}function dy(i,e){let t=[...S.heroes,...S.foes].find(r=>r.a==i);if(!t)return;let n=t.foe?-1:1,s=i.g.position;Mt.roar(t,n,e),i.M.id=="felipe"?Le.rire(e,t.foe):i.M.id=="karu"&&!t.foe?Le.bell():Le.trumpet(e,t.foe),k.wave(Ae(s.x,.06,s.z),i.F?.trC||16756848,8,.9),k.puff(Ae(s.x+.6*n,.12,s.z),16,1.9);for(let r=1;r<9;r++)S.timers.push({at:S.t+r*e*95,r:()=>{k.shake=Math.max(k.shake,.075*(1-r/10)),k.rad=Math.max(k.rad,.09*(1-r/10))}});for(let r of t.foe?S.heroes:S.foes)r.hp>0&&r.a.kick?.(-1.6,.4,-1.1)}var us=-3.2,ju=3.2;function py(i){let e=i.a.g.position;if(!S.trio)return Mt.menu(i,S.foes[0]);Mt.menu3(i)}function my(){k.shot([-1.2,2.9,9.2],[0,1.25,0],4)}function gy(i){return new Promise(e=>{S.menu=!0,ee("menu").hidden=!1;let t="a",n=a=>{S.menu=!1,ee("menu").hidden=!0,Le.ui(),e(a)},s=(a,o,l)=>{ee("acts").innerHTML=`<b>${a}</b>`+o.map((c,h)=>`<button data-i="${h}"><span>${c.n}</span><q>${c.hp} / ${c.max} PV</q></button>`).join("")+'<button data-i="x">Retour</button>',ee("acts").querySelectorAll("button").forEach(c=>c.onclick=()=>c.dataset.i=="x"?r():l(o[c.dataset.i]))},r=()=>{ee("tabA").setAttribute("aria-pressed",t=="a"),ee("tabO").setAttribute("aria-pressed",t=="o"),ee("acts").innerHTML=(t=="a"?i.d.sk:Ou).map((a,o)=>`<button data-i="${o}" ${(t=="a"?a.c>i.pa:!S.items[a.id])?"disabled":""}><span>${a.n}</span><q>${t=="a"?a.c?a.c+" PA":"+1 PA":"\xD7 "+S.items[a.id]}</q><small>${a.d}</small></button>`).join(""),ee("acts").querySelectorAll("button").forEach(a=>a.onclick=()=>{Le.ui();let o=(t=="a"?i.d.sk:Ou)[a.dataset.i];if(t=="a")o.heal&&!o.all?s("Soigner qui ?",Zt(S.heroes),l=>n({s:o,t:l})):n({s:o,t:S.foes[S.sel]});else{let l=o.id=="vie"?S.heroes.filter(c=>c.hp<=0):Zt(S.heroes);if(!l.length){xn("Personne \xE0 relever");return}s(o.n+" pour qui ?",l,c=>n({it:o,t:c}))}})};ee("tabA").onclick=()=>{t="a",r()},ee("tabO").onclick=()=>{t="o",r()},r(),Cn(),S.pick=n})}var kp={tir:300,orbe:430,ciel:380};async function Kp(i,e,t,n,s){i.a.pose("release"),await Ge(t=="ciel"?90:75),rn.lance(i.a,e.a.mid(Ae(),t=="ciel"?.5:.58),kp[t],t,n,s),await Ge(kp[t])}async function xy(i,e,t){for(let n=0;n<t.hits&&!(e.hp<=0);n++){let s=n?Math.max(560,760-n*60):1e3;i.a.pose("cast",s,t.ge),rn.charge(i.a,s,n==t.hits-1?1.15:1),Mt.sort(i,e,n,s,t.ge);let r=await $p(e,s),a=r=="parfait"?1.2:r=="rat\xE9"?.7:1;Rn(i.a.mid(Ae(),1.1),r[0].toUpperCase()+r.slice(1),r=="parfait"?"gold":r=="bon"?"t":"bad"),Mt.vol(i,e,n,t.ge),await Kp(i,e,t.ge,n,a),El(i,e,t,r),rn.boum(i.a,e.a.mid(Ae(),.55),n+({orbe:1,ciel:2}[t.ge]||0),a,t.ge=="ciel"||a>1),S.hs=Math.max(S.hs,70+50*a),await Ge(t.hits>1?330:300)}await Ge(520),Kn(i),Mt.apres(i),await Ge(420),Kn(i),S.foes.forEach(Kn)}async function vy(i){S.trio&&(i.dom=i.a.g.position.clone(),i.pas=[-2.35,i.dom.z*.42],i.a.g.position.x=Math.max(i.dom.x,-3.1),i.a.goto(i.pas[0],i.pas[1],620),i.id=="tuskhan"&&i.a.pose("plante")),py(i),xn(`Au tour ${/^[AEIOUYÉ]/.test(i.n)?"d'":"de "}${i.n}`,i.d.r),Cn(),S.auto?.menu(i);let{s:e,t,it:n}=await gy(i);if(S.vis=t,n){S.items[n.id]--,i.a.pose("cast"),xn(n.n),await Ge(450),Le.heal(),n.id=="soin"&&zu(t,40),n.id=="pa"&&(t.pa=Math.min(9,t.pa+5),Rn(t.a.mid(Ae()),"+5 PA","gold")),n.id=="vie"&&(t.a.pose("idle!"),zu(t,Math.round(t.max/2)),t.av=60),Cn(),await Ge(700),Kn(i);return}if(i.pa=Math.min(9,i.pa-e.c+(e.g||0)),xn(e.n),Cn(),e.k=="aid"){S.duel?Mt.inhale(i,1):k.shot([.6,2,i.a.g.position.z*.4+3.4],[us,1.1,0],4),i.a.pose("cast",700,"rire"),S.duel?i.d.mage?rn.charge(i.a,800,.8):Le.inhale():Le.cast(),await Ge(S.duel?880:700),i.a.pose("release"),Le.heal();for(let u of e.all?Zt(S.heroes):[t])e.heal&&zu(u,Al(e.heal)),e.buff&&(u.st[e.buff]=u==i?3:2,Rn(u.a.mid(Ae(),1.1),Wp[e.buff],"gold"),k.wave(u.a.g.position.clone().setY(.1),16765562,1.6,.7));Cn(),await Ge(S.duel?1550:850),Kn(i),S.duel&&await Ge(350);return}let s=()=>e.area?Zt(S.foes):[t],r=(S.trio?i.dom:i.a.g.position).clone(),a=t.a.g.position;if(S.duel&&e.k=="sort")return xy(i,t,e);let o=!!i.a.F?.ki&&e.k=="melee",l=Rl(i.a,t.a),c=[0,.75,-.6,.45,0],h=(u,d)=>{let f=c[u%5];i.a.g.rotation.y=Math.PI/2+f,i.a.eclair(a.x-Math.cos(f)*d,a.z+Math.sin(f)*d,.07)};if(o)Mt.dash(i,t),ku(i,1),i.a.pose("windup",240,e.gs[0]),await Ge(240),h(0,l+1.15),await Ge(150);else if(e.k=="melee"){let u=a.x-Rl(i.a,t.a);S.duel?(Mt.dash(i,t),ku(i,1)):k.shot([u-2.6,1.75,a.z+4.3],[u+.5,1.15,a.z],5),i.a.goto(u,a.z,S.duel?540:330),Le.swing(),await Ge(S.duel?500:360)}else k.shot([-3.6,2.2,r.z*.5+5.4],[1.7,1.3,a.z*.5],4),await Ge(260);for(let u=0;u<e.hits&&!(t.hp<=0&&!e.area);u++){let d=o?u?430:640:u?Math.max(430,620-u*40):860;o&&u&&h(u,l+1.15);let f=e.gs?.[u];i.a.pose(e.k=="melee"?"windup":"cast",o?d*.5:d,f),i.a.F?.ki&&Le.charge(d/1e3),e.k!="melee"&&Le.cast(),S.duel&&Mt.wind(i,t,u,d);let g=await $p(t,d);if(o&&h(u,l*.96),i.a.pose(e.k=="melee"?"strike":"release"),Le.swing(),S.duel&&Mt.hit(i,t,u,g=="parfait"||u==e.hits-1&&e.hits>2),Rn(i.a.mid(Ae(),1.1),g[0].toUpperCase()+g.slice(1),g=="parfait"?"gold":g=="bon"?"t":"bad"),e.k=="proj"){let x=i.a.tip(Ae());for(let m of s())k.shoot(x,m.a.mid(Ae()),En[e.el],260,.5,e.area?1.8:1);await Ge(270),e.area&&k.wave(Ae(ju,.1,0),En[e.el],5,.6)}else if(e.k=="bolt"){let x=t.a.mid(Ae());k.bolt(e.el=="radiant"?x.clone().add(Ae(.2,7,0)):i.a.tip(Ae()),x,En[e.el]),Le.parry(),await Ge(40)}else await Ge(o?75:S.duel?120:60);for(let x of s())El(i,x,e,g);S.duel&&Vu(i,t,-1,g=="parfait"?1.15:g=="rat\xE9"?.6:.85,f),await Ge(o?150:e.hits>1?S.duel?260:190:260)}await Ge(420),e.k=="melee"&&(i.a.pose("idle"),S.duel&&(await Ge(120),Mt.back(i)),i.a.bond?(i.a.bond(r.x,r.z,980),o&&(i.a.g.rotation.y=Math.PI/2),await Ge(o?420:960)):(i.a.goto(r.x,r.z,380),await Ge(300))),Kn(i),S.foes.forEach(Kn)}function za(i){if(!S.def||S.t<S.lock)return;zi(),S.press={k:i,t:S.t},S.lock=S.t+420;let e=ee(i=="dodge"?"bD":"bP");e.classList.add("down","lock"),setTimeout(()=>e.classList.remove("down"),110);let t=S.run;S.timers.push({at:S.lock,r:()=>e.classList.remove("lock")});for(let n of S.def)n.a.pose(i);if(i=="parry"&&S.duel)for(let n of S.def)n.d.mage&&rn.bouclier(n);i=="dodge"&&Le.dodge(),S.timers.push({at:S.t+330,r:()=>t==S.run&&S.def?.forEach(n=>n.hp>0&&n.a.name==i&&n.a.pose("idle"))})}async function _y(i){let e=ps[S.dif],t=1,n=i.p2?i.d.at2:i.d.at,s=yl(n);s==i.lastA&&(s=yl(n)),i.lastA=s;let r=Zt(S.heroes),a=yl(r);S.vis=a,S.vises=s.all?r:null;let o=S.def=s.all?r:[a],l=a.a.g.position,c=i.a.g.position.clone();S.press=null,S.lock=0,xn(s.n,s.all?"Tout le groupe est vis\xE9":`${a.n} est vis\xE9`),ee("game").classList.add("defending"),ee("def").hidden=!1,Cn(),s.k=="melee"?(S.duel?(Mt.foeRun(a,i),ku(i,-1)):k.shot([l.x-3.1,2.05,l.z+2.5],[l.x+1.7,1+i.a.h*.16,l.z],4.5),i.a.goto(l.x+Rl(i.a,a.a),l.z,620)):k.shot([-6.6,2.5,3.3],[1.6,1.35,0],4),await Ge(S.duel?600:560);let h=!It.appris;h&&(S.slow=.5,xn("Regarde son geste","Touche Parade ou Esquive juste avant que le coup ne porte"));let u=S.t,d=0;S.auto?.def(s.at.map(g=>u+g),e,t);for(let g=0;g<s.at.length;g++){let x=u+s.at[g],m=x-S.t,p=s.k=="melee"?S.duel?170:130:s.k=="proj"?430:190,y=s.k=="melee",M=s.gs?.[g]||s.ge;if(i.a.pose(y?"windup":"cast",m-(y?0:p),M),i.d.mage&&!y?rn.charge(i.a,Math.max(200,m-p),1+g*.1):y||Le.cast(),S.duel&&Mt.foeWind(a,i,g,m,!y),e.ring||h){let E=S.run;for(let b of o)b.hp>0&&S.timers.push({at:Math.max(S.t,x-480),r:()=>{E==S.run&&k.fx.push(yy(b))}})}if(await Ge(Math.max(0,m-p)),y&&(k.burst(i.a.tip(Ae()),16777215,9,1.4,0,0,.22),k.light(i.a.tip(Ae()),16773840,12),Le.warn()),i.a.pose(y?"strike":"release",0,y?.17:.19),Le.swing(),S.duel&&y&&Mt.foeHit(a,g,i),i.d.mage&&s.k=="proj"?(rn.lance(i.a,a.a.mid(Ae(),.55),p,s.ge,g),Le.warn()):s.roc?(k.caillou(i.a.b.handR.getWorldPosition(Ae()),a.a.mid(Ae(),.6),p,s.roc),Le.swing()):s.k=="proj"&&k.shoot(i.a.tip(Ae()),a.a.mid(Ae()),En[s.el],p,.35,s.at.length==1?1.9:1),s.k=="zone"&&(Le.warn(),k.wave(i.a.g.position.clone().setY(.06),En[s.el],9,p/1e3*1.35),k.puff(i.a.g.position.clone().setY(.2).add(Ae(-1,0,0)),12,1.5),k.shake=.12),await Ge(Math.max(0,x-S.t)),S.duel&&s.k=="zone"){let E=i.a.g.position;if(i.d.mage){for(let b of o)rn.colonne(i.a,b.a.g.position,1.1);Le.boum(1.2)}k.slam(Ae(E.x-(i.d.mage?.8:1.5),0,E.z),i.d.mage?.8:1.5),Le.slam()}await Ge(35);let v=S.press?x-S.press.t:1e9,R=S.press?.k,w=v>=-45,T=R=="parry"&&w&&v<=e.parry*t?"parry":R=="dodge"&&w&&v<=e.dodge*t?"dodge":"";if(T&&(S.press=null,S.lock=0,ee("bD").classList.remove("lock"),ee("bP").classList.remove("lock")),a.a.M?.mage&&S.duel&&R=="parry"&&rn.bouclier(a,T=="parry"),i.d.mage&&s.k=="proj"&&!T&&rn.boum(i.a,a.a.mid(Ae(),.55),g,.9),s.roc&&!T&&(Le.slam(.5+s.roc*.2),k.punch(4,.03,.09)),T=="parry"){if(y)i.a.kick?.(-3.4,-1.6,-1.3);else if(i.d.mage&&s.k=="proj"){let E=Ae(a.a.g.position.x+3.5,5+Math.random()*2,-3+Math.random()*6);rn.lance({dark:!0,g:a.a.g,tip:b=>b.copy(a.a.mid(Ae(),.58)).add(Ae(1,0,0))},E,380,"tir",g,.7)}d++,Le.parry(),Xp(.14),S.hs=120,k.shake=.09,S.duel&&Mt.parry(a)}else S.duel&&y&&((!T||Du(M)=="sol"||!i.a.F)&&Vu(i,a,1,T?1:.8,M),T&&Mt.dodge(a));for(let E of o)if(E.hp>0){let b=E.a.mid(Ae());if(T=="parry"){E.pa=Math.min(9,E.pa+1),E.a.pose("parry");let _=b.clone().add(Ae(.5,.1,0));k.burst(_,16758896,70,6,.5,7,.5),k.wave(_,16758896,S.duel?.62:1.5,.22,!1),k.light(_,16769704,45),Rn(b.clone().add(Ae(0,.7,0)),"Parade","gold")}else if(T)E.a.pose("dodge"),Rn(b.clone().add(Ae(0,.7,0)),"Esquive","t");else{let _=Math.max(1,Math.round(Al(s.dice)*e.dmg*(S.trio?1.35:1)*(E.st.garde?.65:1)));E.hp=Math.max(0,E.hp-_),Rn(b,_,"big bad"),k.burst(b,En[s.el]==16756848?14172974:En[s.el],30,4),k.shake=.15,S.hs=80,Le.hit(),E.a.flash(14172974),E.a.pose("hit"),s.drain&&(i.hp=Math.min(i.max,i.hp+_),Rn(i.a.mid(Ae()),"+"+_,"heal")),E.hp||(Yu(E),xn(`${E.n} tombe`))}}if(!T&&R&&v<500&&v>0&&xn("Trop t\xF4t","Attends que le coup parte vraiment"),Cn(),await Ge(120),!Zt(o).length)break}S.slow=1,h&&Bn({appris:1}),S.def=null,ee("def").hidden=!0,ee("game").classList.remove("defending");let f=Zt(o).includes(a)?a:Zt(o)[0];if(f?.d.mage&&S.duel&&d==s.at.length&&i.hp>0)xn("Contre-sort !"),await Ge(160),f.a.pose("cast",480,"tir"),rn.charge(f.a,480,1.2),Mt.sort(f,i,0,480,"tir"),await Ge(490),Mt.vol(f,i,0,"tir"),await Kp(f,i,"tir",2,1.25),El(f,i,{n:"Contre-sort",dice:[2,10,6],el:"force",br:16,k:"sort"},"bon",!0),rn.boum(f.a,i.a.mid(Ae(),.55),2,1.2,!0),await Ge(800),Kn(f);else if(f&&d==s.at.length&&i.hp>0){xn("Contre-attaque !"),await Ge(180);let g=i.a.g.position,x=f.a.g.position.clone();k.shot([x.x+1,1.5,x.z+4.2],[(x.x+g.x)/2+.4,1.2,(x.z+g.z)/2],9),S.duel&&Mt.counter(f,i,420),f.a.pose("windup",420,f.a.F?.ki?"crochetG":"crochet"),s.k!="melee"&&f.a.goto(g.x-Rl(f.a,i.a),g.z,420),await Ge(S.duel?440:320),f.a.pose("strike"),Le.swing(),S.duel&&Mt.hit(f,i,0,!0),await Ge(S.duel?120:60),El(f,i,{n:"Contre-attaque",dice:[2,10,6],el:f.d.sk[0].el,br:16,k:"melee"},"bon",!0),Vu(f,i,-1,1.25,f.a.F?.ki?"crochetG":"crochet"),await Ge(S.duel?520:650),f.a.bond?(f.a.pose("idle"),await Ge(100),Mt.back(f),f.a.bond(x.x,x.z,980),await Ge(420)):f.a.goto(x.x,x.z,300)}else await Ge(280);i.hp>0&&(i.a.pose("idle"),S.duel?(await Ge(120),s.k=="melee"&&(i.a.bond(c.x,c.z,980),Mt.foeBack(a,i))):i.a.goto(c.x,c.z,460)),S.heroes.forEach(Kn),await Ge(S.duel?s.k=="melee"?1e3:300:460),Kn(i),S.vises=null}function yy(i){let e=k.prends("anneau");return{t:0,d:.48,f:t=>{i.a.mid(e.position),e.lookAt(k.cam.position),e.scale.setScalar(2-t*1.45),e.material.opacity=.35+t*.65},e:()=>k.rends(e)}}function Hu(i,e,t,n){let s=i.look||i.id,r=_l(s)?new vl(s):new Ia(s);r.r_=r.F?r.F.r*.72:.45,r.trail=k,r.onEclair=(o,l,c,h)=>{let u=r.F.trC,d=Math.hypot(c-o,h-l);d<.5||(k.puff(Ae(o,.12,l),5,.9),k.burst(Ae(o,1,l),u,14,2,.4,1,.4),k.burst(Ae(c,1,h),u,10,2.5,.3,1,.3),d>1.8&&k.streaks(Ae((o+c)/2,1,(l+h)/2),Ae((c-o)/d,0,(h-l)/d),12),k.rad=Math.max(k.rad,.05),Le.swing())},r.pose("plante"),r.onFrappe=(o,l,c)=>{if(r.M.mage)return rn.parade({a:r,foe:e},o,l,c);if(o<0)return;let h=r.tip(Ae(),.55),u=e?-1:1,d=.8+l*.3;if(!o){Le.swing();return}if(r.F?.ki){let x=r.g.position,m=Ae(x.x+(.95+l*.12)*u,1.15,x.z+.1);k.wave(m,r.F.trC,.45+l*.15,.3,!1),k.burst(m,r.F.trC,18+l*14,4+l,.4,3,.5),k.light(m,r.F.trC,9),k.punch(2+l*1.3,.015,.04+l*.02),l==3?(k.wave(Ae(x.x,.06,x.z),r.F.trC,6,.8),Le.boum(.9),S.hs=90):Le.hit();return}let f=r.g.position,g=Ae(f.x+1.35*u,0,f.z+(l==2?0:l?-.2:.2));k.slam(g,d),Le.slam(d),k.shake=Math.max(k.shake,.1+l*.05),S.hs=Math.max(S.hs,60+l*45)},r.onSaut=o=>{let l=r.g.position,c=r.F?.lourd||1;k.puff(Ae(l.x,.1,l.z),o?12:6,(o?1.15:.8)*c),o?(k.shake=Math.max(k.shake,.085*c),k.punch(-2.2,.012,.05),Le.land()):(Le.step(),Le.swing())},r.onRoar=o=>dy(r,o),r.g.rotation.y=e?-Math.PI/2:Math.PI/2,r.g.position.set(e?ju+(n>1&&t==1?.7:0):us-(n>1&&t==1?0:n>1?.35:0),0,(t-(n-1)/2)*(e?2.7:2.5)),k.s.add(r.g),r.prepare?.();let a=Math.round(i.hp*(e?ps[S.dif].hp*(n>1?1.2:1):1));return{d:i,id:i.id,n:i.n,foe:e,a:r,hp:a,max:a,pa:2,st:{},brk:i.brk,seen:new Set,av:1e4/i.spd*(.6+Math.random()*.1)}}function Jp(){for(let i of[...S.heroes,...S.foes])k.s.remove(i.a.g),i.a.libere?.();S.heroes=[],S.foes=[],ee("foes").innerHTML=""}function My(i=[]){Jp();{let e=(S.trio?ay:[S.hero]).map(t=>Ll.heros[t]);S.heroes=e.map((t,n)=>Hu(t,!1,n,e.length))}S.foes=i.map((e,t)=>Hu({...e=="reflet"?ry({...Ml[e],look:e}):{...Ml[e],look:e},id:e,n:Ml[e].n+(i.filter(n=>n==e).length>1?t?" II":" I":"")},!0,t,i.length))}async function $u(){if(Or)return;let i;if(S.mode=="trio"){let e=bl.filter(t=>t!=S.grp);i=S.grp=bl.find(t=>t.k==S.gr)||yl(S.grp?e:bl)}else i={...Ds[S.adv],n:Ds[S.adv].titre,f:[S.adv]};await Zu(i)}async function Zu(i){Or=!0;let e=[...new Set(i.f)].filter(_l),t=e.filter(n=>!S.lus.has(n));t.length?await tm(i.n,i.t,async n=>{await Qu(t.map(s=>[s+".glb",wy[s]]),n)},async()=>{for(let n of t)await Uu(n,await Br[n+".glb"].arrayBuffer()),delete Br[n+".glb"],S.lus.add(n)},n=>{n||Gu(i)}).catch(()=>{}):Gu(i),Or=!1}async function Gu(i){S.run++,S.timers=[],S.q=null,S.def=null,S.menu=!1,S.slow=1,S.cur=null,S.vis=S.vises=null,S.intro=!0,S.F=i,S.trio=i.f.length>1;let e=S.run;["title","end","menu","def","qte"].forEach(n=>ee(n).hidden=!0),ee("game").classList.remove("defending"),ee("game").hidden=!1,ee("tQ").hidden=!1,k.mood(!1),ee("game").classList.toggle("duel",!S.trio),My(i.f);let t={};for(let n of[...S.heroes,...S.foes])n.a.update(.016),n.img=t[n.id]??=k.portrait(n.a);if(S.zik=!0,Mp(S.trio?"*":S.hero),Nu([...i.f,...S.heroes.map(n=>n.id)]),Cn(),xn(i.n,i.t),Le.bell(),S.trio)k.cine([{t:0,p:[1,.5,4.6],l:[3.4,1.2,2.2],f:40,r:-.05},{t:2.6,p:[.6,1.1,-1.6],l:[3.6,1.35,-1.2],f:38,r:.03,e:"lin"}],{cut:!0,k:9}),await Ge(1500),S.foes.forEach((n,s)=>S.timers.push({at:S.t+s*220,r:()=>n.a.pose("idle")})),await Ge(1100),k.cine([{t:0,p:[-.6,.6,-3.4],l:[us,1.3,-1.6],f:42,r:.04},{t:2.3,p:[-.2,1,3],l:[us,1.35,1],f:38,r:-.02,e:"lin"}],{cut:!0,k:9}),S.heroes.forEach((n,s)=>S.timers.push({at:S.t+200+s*380,r:()=>{n.a.pose("idle"),n.a.kick?.(-1.4,.5,-.6),Le.step()}})),await Ge(2300),k.cine([{t:1.2,p:[-1,2.3,9.6],l:[.2,1.1,0],f:42,r:0}],{k:4}),await Ge(1300);else{let n=S.foes[0],s=S.heroes[0],r=n.a.h/2.35;k.cine([{t:0,p:[3.2-2*r,.3,1.5*r],l:[3.1,.7*r,0],f:34,r:-.06},{t:2,p:[3.2-2.15*r,1.05*(r>1.2?.8:1),1.75*r],l:[3.2,1.75*r,0],f:34,r:.02}],{cut:!0,k:9}),await Ge(r>1.2?1500:1900),n.d.boss&&r>1.2&&(n.a.pose("win"),await Ge(2300)),n.a.pose("idle");let a=s.a.h/2.35;k.cine([{t:0,p:[-.6,.7,2.2],l:[us,1.4*a,0],f:40,r:.04},{t:.8,p:[-1.15,.8,1.35],l:[us+.1,1.7*a,0],f:32,r:-.04}],{cut:!0,k:9}),s.a.pose("rage"),Mt.rage(s),await Ge(3e3),k.cine([{t:1.3,p:[-.4,1,6.2*Math.max(1,r*.85)],l:[.1,1.3,0],f:40,r:0}],{k:4}),await Ge(1300)}for(S.intro=!1;;){let n=[...Zt(S.heroes),...Zt(S.foes)];if(!Zt(S.heroes).length)return Vp(!1);if(!Zt(S.foes).length)return Vp(!0);n.sort((a,o)=>a.av-o.av);let s=n[0],r=s.av;if(n.forEach(a=>a.av-=r),s.av=1e4/jp(s),S.cur=s,Cn(),s.st.br\u00FBlure){let a=Fa(8)+5;s.hp=Math.max(0,s.hp-a),Rn(s.a.mid(Ae()),a,""),k.burst(s.a.mid(Ae()),En.feu,24,2,1.5,0),s.hp||Yu(s),Cn(),await Ge(450)}if(s.hp>0){s.broken?(my(),xn(`${s.n} reprend ses esprits`),await Ge(900),s.broken=!1,s.brk=s.d.brk,Kn(s)):s.foe?(s.d.at2&&!s.p2&&s.hp<=s.max/2&&(s.p2=!0,k.mood(!0),S.duel?(s.a.pose("win"),Mt.inhale(s,-1),Le.inhale()):(k.shot([.4,1.2,1.4],[3.2,1.9,0],3),s.a.pose("cast",900)),xn(s.n,s.d.p2t||"La braise sous sa peau se r\xE9veille. Le ciel saigne."),Le.bell(),Le.brk(),k.wave(Ae(ju,.1,0),16734792,9,1.4),k.shake=.2,await Ge(S.duel?2700:1900),S.duel&&(s.a.pose("idle"),await Ge(500))),await _y(s)):await vy(s),S.trio&&e==S.run&&s.hp>0&&s.dom&&s.a.g.position.distanceTo(s.dom)>.3&&(s.a.goto(s.dom.x,s.dom.z,420),await Ge(200));for(let a in s.st)--s.st[a]||delete s.st[a]}if(e!=S.run)return;S.cur=null,S.vis=null,Cn(),await Ge(120)}}async function Vp(i){let e=Zt(S.heroes)[0]||S.heroes[0];S.vis=e,S.heroes.forEach((a,o)=>{a.hp>0&&S.timers.push({at:S.t+(a==e?0:300+o*200),r:()=>a.a.pose(i?"rage":"idle",0,"plante")})}),S.zik=!1,k.mood(!1),i?Mt.rage(e):(Le.defaite(),Mt.lose(e)),await Ge(i?3300:2600),i&&(S.trio?k.cine([{t:1.4,p:[1.6,1,1.2],l:[us,1.3,0],f:44,r:.02},{t:9,p:[2.2,1.5,-.6],l:[us,1.2,0],f:42,r:0,e:"lin"}],{k:4}):Mt.win(e),Le.victoire()),ee("game").hidden=!0,ee("end").hidden=!1,ee("tQ").hidden=!0;let t=ee("end");t.querySelector("h2").textContent=i?S.trio?"Victoire de la guilde":S.F.w:S.trio?"La guilde est tomb\xE9e":`${S.heroes[0].n} est tomb\xE9`,ee("endb").innerHTML="";let n=(a,o,l="")=>{let c=document.createElement("button");c.textContent=a,c.className=l,c.onclick=()=>{zi(),o()},ee("endb").append(c)},s=S.F,r=()=>{S.items=Pl(),Zu(s)};if(i){let a=Zt(S.heroes).length;t.querySelector("p").textContent=S.trio?`${s.n} : groupe vaincu avec ${a} h\xE9ros debout, en difficult\xE9 ${ps[S.dif].n}.`:`${S.heroes[0].n} reste seul debout, en difficult\xE9 ${ps[S.dif].n}.`,S.trio&&S.gr=="hasard"?n("Autre groupe",()=>{S.items=Pl(),$u()},"go"):n("Rejouer",r,"go"),n("Retour \xE0 l'accueil",()=>Oa())}else t.querySelector("p").textContent="Les parades rendent des PA et d\xE9clenchent une contre-attaque si tu pares toute la s\xE9rie. Quand le rythme te surprend, pr\xE9f\xE8re l'esquive.",n("Recommencer",r,"go"),n("Retour \xE0 l'accueil",()=>Oa());S.ended?.(i)}var Qp=["karu","tuskhan","felipe"],oi=[[-2.25,-1.55,.3],[-.35,-1.35,-.02],[1.55,-1.45,-.32]],Ni={x:0,y:0};function ka(i){if(S.mode=="trio"){let s=k.w<k.h;return k.shot(s?[-.35,1.5,9.6]:[-1.3,1.15,6.7],s?[-.35,.35,-1]:[-1.55,1.12,-1],2.6,i)}let e=k.w<k.h,[t,n]=oi[Qp.indexOf(S.hero)];k.shot(e?[t-.15,1.35,6.4]:[t-.75,.95,4.7],e?[t,.62,n+.4]:[t-.62,1.16,n+.4],2.6,i)}function Ku(){if(S.mode=="trio"){ee("fiche").innerHTML='<p class="ty"><b>La guilde au complet</b><span>Karu, Tuskhan et Felipe</span></p><p>Tu joues les trois h\xE9ros tour \xE0 tour, contre le groupe de ton choix.</p>';return}let i=Ll.heros[S.hero],[e,t,n]=i.fiche;ee("cuN").textContent=i.n,ee("fiche").innerHTML=`<p class="ty"><b>${i.r}</b><span>${e}</span></p><p>${t}</p><p class="st"><span>${i.hp} PV</span><span>CA ${i.ca}</span><span>${n}</span></p>`;let s=ee("fiche");s.style.animation="none",s.offsetWidth,s.style.animation=""}function by(i){i==S.hero||ee("title").hidden||S.mode=="trio"||(S.hero=i,Bn({hero:i}),Le.ui(),Ku(),ka(),S.heroes.forEach((e,t)=>{let n=e.id==i;e.a.goto(oi[t][0],oi[t][1]+(n?.5:0),620),n&&(e.d.mage?(rn.charge(e.a,700,.9),e.a.kick(-.6,.3,0)):e.a.kick(-1.5,.5,0),k.wave(Ae(oi[t][0],.05,oi[t][1]+.4),16762995,1.7,.8),Le.step())}))}function Sy(i){let e=!ee("title").hidden&&!ee("load")&&S.mode=="duel"&&S.heroes.length==3,t=ee("curs");if(t.hidden==e&&(t.hidden=!e),!e){Ni.k=null;return}let n=S.heroes.find(l=>l.id==S.hero),s=n.a.g.position,[r,a]=k.proj(Ae(s.x,n.a.h*1.04,s.z)),o=Ni.k?1-Math.exp(-11*i):1;Ni.k=1,Ni.x+=(r-Ni.x)*o,Ni.y+=(a-Ni.y)*o,t.style.transform=`translate(${Ni.x.toFixed(1)}px,${Math.max(74,Ni.y).toFixed(1)}px)`}function Oa(){S.run++,S.timers=[],S.q=null,S.def=null,S.cur=null,S.slow=1,S.pause=!1,["end","game"].forEach(i=>ee(i).hidden=!0),ee("title").hidden=!1,ee("tQ").hidden=!0,ee("start").hidden=!1,S.menu=!1,S.vis=S.vises=null,S.intro=!1,k.mood(!1),S.trio=!1,Jp(),Nu(["karu"]),S.heroes=Qp.map(i=>Hu(Ll.heros[i],!1,0,1)),S.heroes.forEach((i,e)=>{let t=i.a;t.g.position.set(oi[e][0],0,oi[e][1]+(i.id==S.hero&&S.mode=="duel"?.5:0)),t.g.rotation.y=oi[e][2],t.snap("plante")}),ka(!0),Ku(),Cl()}var em=()=>{ee("difN").textContent=ps[S.dif].n},wl=null,Dl=()=>{if(!wl)return;ee("choix").hidden=!0;let i=ee(wl);wl=null,i.setAttribute("aria-expanded",!1),i.focus({preventScroll:!0})},Ba=(i,e,t,n,s)=>{zi(),Le.ui(),ee("img").hidden||ee("tI").onclick(),wl=i,ee(i).setAttribute("aria-expanded",!0),ee("chT").textContent=e,ee("chL").innerHTML=t.map(([r,a,o,l])=>`<button data-k="${r}" aria-pressed="${r==n}">${l?`<img alt="" src="${l}">`:""}<b>${a}</b><span>${o}</span></button>`).join(""),ee("chL").querySelectorAll("button").forEach(r=>r.onclick=()=>{Dl(),s(r.dataset.k)}),ee("choix").hidden=!1,ee("chL").querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})},wy={zanror:3.5,crevard:1.9,depouille:1.7,goliath:2.2,korrak:3.7,brise:2.1,cisaille:2.3};S.lus=new Set(["karu"]);var Cl=()=>{ee("modeN").textContent=qu[S.mode].n,ee("advN").textContent=S.mode=="trio"?Xu[S.gr].n:Ds[S.adv].n,ee("play").textContent=S.mode=="trio"?"Lancer le 3 contre 3":Ds[S.adv].go};ee("bMode").onclick=()=>Ba("bMode","Mode de jeu",Object.entries(qu).map(([i,e])=>[i,e.n,e.d,`./mode_${i}.jpg`]),S.mode,i=>{S.mode=i,Bn({mode:i}),Cl(),Ku(),ka(),S.heroes.forEach((e,t)=>e.a.goto(oi[t][0],oi[t][1]+(e.id==S.hero&&i=="duel"?.5:0),500))});ee("bAdv").onclick=()=>S.mode=="trio"?Ba("bAdv","Groupe adverse",Object.entries(Xu).map(([i,e])=>[i,e.n,e.d,`./gr_${i}.jpg`]),S.gr,i=>{S.gr=i,Bn({gr:i}),Cl()}):Ba("bAdv","Adversaire",Object.entries(Ds).map(([i,e])=>[i,e.n,e.d,`./adv_${i}.jpg`]),S.adv,i=>{S.adv=i,Bn({adv:i}),Cl()});ee("bDif").onclick=()=>Ba("bDif","Difficult\xE9",Object.entries(ps).map(([i,e])=>[i,e.n,e.d]),S.dif,i=>{S.dif=i,Bn({dif:i}),em(),Le.ui()});ee("bLieu").onclick=()=>Ba("bLieu","Lieu du combat",Object.entries(Ii).map(([i,e])=>[i,e.n,e.d,`./vig_${i}.jpg`]),k.id,i=>nm(i));ee("chX").onclick=Dl;ee("choix").onclick=i=>{i.target==ee("choix")&&Dl()};addEventListener("keydown",i=>{i.key=="Escape"&&Dl()});var Pl=()=>Object.fromEntries(Ou.map(i=>[i.id,i.q]));ee("title").addEventListener("click",i=>{if(i.target.closest("button")||S.heroes.length!=3||S.mode=="trio")return;let e=null,t=1e9;for(let n of S.heroes){let s=n.a.g.position,[r,a]=k.proj(Ae(s.x,n.a.h,s.z)),[,o]=k.proj(Ae(s.x,0,s.z)),l=o-a,c=Math.abs(i.clientX-r);c<l*.36&&i.clientY>a-90&&i.clientY<o+20&&c<t&&(t=c,e=n)}e&&by(e.id)});addEventListener("resize",()=>{ee("title").hidden||ka(!0)});ee("play").onclick=()=>{zi(),S.items=Pl(),$u()};ee("tS").onclick=()=>{zi(),S.snd=!S.snd,Fi.vol(),ee("tS").textContent=S.snd?"Activ\xE9":"Coup\xE9",ee("tS").setAttribute("aria-pressed",S.snd)};var Hp=[["exp","Exposition",50,160],["mb","Flou de mouvement",0,200],["bloom","Bloom",0,250],["vol","Lumi\xE8re volum\xE9trique",0,250],["ref","Reflets",0,200]],Ty=[["auto","Auto"],["0","Maximale"],["2","Moyenne"],["4","L\xE9g\xE8re"]];if(It.img&&It.imgv==2)for(let i in k.opt)i in It.img&&(k.opt[i]=It.img[i]);var Ju=()=>{Ra[k.opt.look]||(k.opt.look="clair"),k.opt.q!="auto"&&(k.lv=ds(+k.opt.q||0,0,4)),k.setLook(),k.size()};function Il(){ee("looks").innerHTML=Object.entries(Ra).map(([e,t])=>`<button class="ch" data-k="${e}" aria-pressed="${e==k.opt.look}">${t.n}</button>`).join(""),ee("qual").innerHTML=Ty.map(([e,t])=>`<button class="ch" data-k="${e}" aria-pressed="${e==k.opt.q}">${t}</button>`).join(""),ee("sli").innerHTML=Hp.map(([e,t,n,s])=>`<label>${t}<input id="i_${e}" type="range" min="${n}" max="${s}" value="${k.opt[e]*100}"></label>`).join(""),ee("vols").innerHTML=[["mus","Musique"],["sfx","Effets"]].map(([e,t])=>`<label>${t}<input id="v_${e}" type="range" min="0" max="120" value="${Na[e]*100}"></label>`).join("");for(let e of["mus","sfx"])ee("v_"+e).oninput=t=>{Na[e]=t.target.value/100,Fi.vol()},ee("v_"+e).onchange=()=>{Bn({[e]:Na[e]}),e=="sfx"&&Le.parry()};let i=()=>{Bn({img:{...k.opt},imgv:2}),Ju()};ee("looks").querySelectorAll("button").forEach(e=>e.onclick=()=>{k.opt.look=e.dataset.k,i(),Il()}),ee("qual").querySelectorAll("button").forEach(e=>e.onclick=()=>{k.opt.q=e.dataset.k,e.dataset.k=="auto"&&(k.lv=2,k.cap=0,k.qt=k.t+3),i(),Il()});for(let[e]of Hp)ee("i_"+e).oninput=t=>{k.opt[e]=t.target.value/100,k.setLook()},ee("i_"+e).onchange=i}Ju();ee("tI").onclick=()=>{let i=ee("img").hidden;ee("img").hidden=!i,ee("tI").setAttribute("aria-pressed",i),i&&Il()};ee("iX").onclick=()=>ee("tI").onclick();ee("iR").onclick=()=>{Object.assign(k.opt,{look:"clair",mb:1,bloom:1,vol:1,ref:1,exp:1,q:"0"}),k.lv=0,k.cap=0,Object.assign(Na,{mus:.8,sfx:1}),Fi.vol(),Bn({img:null,mus:.8,sfx:1}),Ju(),Il()};setInterval(()=>{ee("img").hidden||(ee("fps").textContent=`${Math.min(120,Math.round(1/Math.max(.008,k.ft||.016)))} images par seconde, palier ${k.lv+1} sur 5`)},500);ee("tQ").onclick=()=>{S.pause=!0,ee("end").hidden=!1,ee("game").hidden=!0,ee("tQ").hidden=!0,ee("end").querySelector("h2").textContent="Pause",ee("end").querySelector("p").textContent="Si tu quittes, ce combat est abandonn\xE9.",ee("endb").innerHTML='<button class="go">Continuer</button><button>Quitter</button>';let[i,e]=ee("endb").children;i.onclick=()=>{ee("end").hidden=!0,ee("game").hidden=!1,ee("tQ").hidden=!1,Bu=performance.now(),S.pause=!1},e.onclick=()=>Oa()};addEventListener("pointerdown",zi,!0);addEventListener("touchend",zi,!0);ee("bD").addEventListener("pointerdown",i=>{i.preventDefault(),za("dodge")});ee("bP").addEventListener("pointerdown",i=>{i.preventDefault(),za("parry")});addEventListener("pointerdown",i=>{S.q&&!i.target.closest("#tools,#img")&&(zi(),Tl())});addEventListener("keydown",i=>{if(i.repeat)return;let e=i.key.toLowerCase();(e=="q"||e=="a")&&za("dodge"),e=="e"&&za("parry"),e==" "&&S.q&&(i.preventDefault(),Tl())});for(let i of["gesturestart","dblclick"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("visibilitychange",()=>{document.hidden&&!ee("game").hidden&&ee("tQ").onclick()});ee("c").addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()});var Br={},Qu=async(i,e)=>Object.assign(Br,await fp(i.filter(t=>!Br[t[0]]),e)),Or=!1,Ay=()=>{ee("lieuN").textContent=Ii[k.id].n,ee("lieuI").src=`./vig_${k.id}.jpg`},Wu=async i=>{await k.build(Br,i),Fi.amb(Ii[i].amb),Ay()};async function tm(i,e,t,n,s){let r=ee("voile"),a=ee("vt"),o=c=>new Promise(h=>setTimeout(h,c));ee("vn").textContent=i,a.textContent=e,ee("vb").style.width=0,r.hidden=!1,r.offsetWidth,r.classList.add("on");let l=!1;try{await Promise.all([t(c=>{ee("vb").style.width=c*100+"%"}),o(420)]),ee("vb").style.width="100%",await o(30),await n(),l=!0}catch(c){console.error(c),a.textContent="Le chargement n'a pas abouti. V\xE9rifie la connexion et r\xE9essaie.",await s?.(c),await o(2200)}if(l&&s?.(),await o(450),r.classList.remove("on"),await o(420),r.hidden=!0,!l)throw Error("chargement")}async function nm(i){if(Or||i==k.id)return;Or=!0,Le.ui();let e=Ii[i],t=k.id;await tm(e.n,e.d,n=>Qu(e.files,n),async()=>{await Wu(i),Bn({lieu:i})},async n=>{n&&(k.id!=t||!k.arena)&&await Wu(t),ee("title").hidden||ka(!0)}).catch(()=>{}),Or=!1}var Gp=0;k.onGlace=i=>{k.t<Gp||(Gp=k.t+9+Math.random()*9,Le.glace(i*.55))};var Ey=i=>{ee("wait").textContent=`Chargement, ${Math.round(i*100)} %`,ee("lb").style.width=i*100+"%"},im=Ii[It.lieu]?It.lieu:"sanct";await Qu([...up,...Ii[im].files],Ey);ee("wait").textContent="Pr\xEAt";ee("lb").style.width="100%";await window.introFini;ee("wait").textContent="Pr\xE9paration de la sc\xE8ne\u2026";await new Promise(i=>setTimeout(i,30));await Wu(im);var fs=i=>Br[i].arrayBuffer();yp(await fs("anims.bin"));await Eu("tuskhan",await fs("tuskhan.glb"),await fs("lod.bin"),await fs("main.glb"));await Eu("felipe",await fs("felipe.glb"),await fs("lod_f.bin"),await fs("main_f.glb"),{h:2.2,sl0:.036,sl1:.4,tk:.3,sg:1,dG:Ae(0,.02,.03),bide:[.205,.19,.235],rouge:0,mage:1,fx:Cu});await Uu("karu",await fs("karu.glb"));em();Oa();requestAnimationFrame(qp);introPret().then(()=>{zi(),ee("intro").classList.add("fin"),setTimeout(()=>ee("intro").remove(),1200)});Fi.load();window.valmorne={G:S,st:k,title:Oa,Tuskhan:Ia,battle:Gu,press:za,DIFF:ps,newItems:Pl,store:Bn,SON:Fi,lieu:nm,combattre:Zu,GROUPES:bl,ADV:Ds,lancer:$u};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
