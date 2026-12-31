var a0=0,Yf=1,o0=2;var mp=0,gp=1,l0=2,Pi=3,yn=0,en=1,vt=2,mi=0,Mr=1,Nt=2,jf=3,$f=4,c0=5,Bs=100,h0=101,u0=102,f0=103,d0=104,p0=200,m0=201,g0=202,v0=203,ih=204,sh=205,x0=206,y0=207,_0=208,M0=209,b0=210,S0=211,w0=212,T0=213,A0=214,rh=0,Da=1,ah=2,Tr=3,oh=4,lh=5,ch=6,hh=7,vp=0,E0=1,R0=2,gi=0,C0=1,L0=2,P0=3,I0=4,D0=5,U0=6,N0=7,Zf="attached",F0="detached",xp=300,Ar=301,Er=302,uh=303,fh=304,Ul=306,vi=1e3,On=1001,Ua=1002,Wt=1003,xu=1004;var yr=1005;var Kt=1006,Ea=1007;var xn=1008;var Ni=1009,yp=1010,_p=1011,Na=1012,yu=1013,Fi=1014,Pn=1015,mn=1016,_u=1017,Mu=1018,Rr=1020,Mp=35902,bp=1021,Sp=1022,Bn=1023,wp=1024,Tp=1025,br=1026,Cr=1027,bu=1028,Su=1029,Ap=1030,wu=1031;var Tu=1033,nl=33776,il=33777,sl=33778,rl=33779,dh=35840,ph=35841,mh=35842,gh=35843,vh=36196,xh=37492,yh=37496,_h=37808,Mh=37809,bh=37810,Sh=37811,wh=37812,Th=37813,Ah=37814,Eh=37815,Rh=37816,Ch=37817,Lh=37818,Ph=37819,Ih=37820,Dh=37821,al=36492,Uh=36494,Nh=36495,Ep=36283,Fh=36284,zh=36285,kh=36286;var Lr=2300,Pr=2301,Mc=2302,Kf=2400,Jf=2401,Qf=2402,z0=2500;var Rp=0,Nl=1,$a=2,k0=3200,Au=3201;var Cp=0,O0=1,us="",Bt="srgb",$t="srgb-linear",Fl="linear",bt="srgb";var er=7680;var ed=519,B0=512,V0=513,H0=514,Lp=515,G0=516,W0=517,q0=518,X0=519,Oh=35044;var td="300 es",Di=2e3,ol=2001,ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Ra=Math.PI/180,Ir=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function Eu(i,e){return(i%e+e)%e}function Y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function j0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ca(i,e,t){return(1-t)*i+t*e}function $0(i,e,t,n){return Ca(i,e,1-Math.exp(-t*n))}function Z0(i,e=1){return e-Math.abs(Eu(i,e*2)-e)}function K0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function J0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Q0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(nd=i);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*Ra}function sg(i){return i*Ir}function rg(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pp={DEG2RAD:Ra,RAD2DEG:Ir,generateUUID:ii,clamp:jt,euclideanModulo:Eu,mapLinear:Y0,inverseLerp:j0,lerp:Ca,damp:$0,pingpong:Z0,smoothstep:K0,smootherstep:J0,randInt:Q0,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:og,setQuaternionFromProperEuler:lg,normalize:Mt,denormalize:ni},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],M=s[4],x=s[7],R=s[2],w=s[5],T=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*m+o*M+l*w,r[6]=a*p+o*x+l*T,r[1]=c*v+h*_+u*R,r[4]=c*m+h*M+u*w,r[7]=c*p+h*x+u*T,r[2]=f*v+d*_+g*R,r[5]=f*m+d*M+g*w,r[8]=f*p+d*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new nt;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cg(){let i=Fa("canvas");return i.style.display="block",i}var id={};function Ta(i){i in id||(id[i]=!0,console.warn(i))}function hg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ug(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ut={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Fl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sd=[.64,.33,.3,.6,.15,.06],rd=[.2126,.7152,.0722],ad=[.3127,.329],od=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[$t]:{primaries:sd,whitePoint:ad,transfer:Fl,toXYZ:od,fromXYZ:ld,luminanceCoefficients:rd,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:sd,whitePoint:ad,transfer:bt,toXYZ:od,fromXYZ:ld,luminanceCoefficients:rd,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var tr,Bh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{tr===void 0&&(tr=Fa("canvas")),tr.width=e.width,tr.height=e.height;let n=tr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=tr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,ll=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pg=0,Gt=class i extends ps{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Kt,a=xn,o=Bn,l=Ni,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ii(),this.name="",this.source=new ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=xp;Gt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,R=(p+1)/2,w=(h+f)/4,T=(u+v)/4,A=(g+m)/4;return M>x&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=T/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vh=class extends ps{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Gt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ll(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cl=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hh=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),w=Math.atan2(R,p*_);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let x=o*_;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new D,cd=new Ct,tn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Ao.subVectors(this.max,pa),nr.subVectors(e.a,pa),ir.subVectors(e.b,pa),sr.subVectors(e.c,pa),rs.subVectors(ir,nr),as.subVectors(sr,ir),Ds.subVectors(nr,sr);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ds.z,Ds.y,rs.z,0,-rs.x,as.z,0,-as.x,Ds.z,0,-Ds.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ds.y,Ds.x,0];return!Tc(t,nr,ir,sr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,nr,ir,sr,Ao))?!1:(Eo.crossVectors(rs,as),t=[Eo.x,Eo.y,Eo.z],Tc(t,nr,ir,sr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,To=new tn,nr=new D,ir=new D,sr=new D,rs=new D,as=new D,Ds=new D,pa=new D,Ao=new D,Eo=new D,Us=new D;function Tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mg=new tn,ma=new D,Ac=new D,nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Ac)),this.expandByPoint(ma.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new D,Ec=new D,Ro=new D,os=new D,Rc=new D,Co=new D,Cc=new D,Dr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=os.dot(this.direction),l=-os.dot(Ro),c=os.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(Ro,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Rc.subVectors(t,e),Co.subVectors(n,e),Cc.crossVectors(Rc,Co);let a=this.direction.dot(Cc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,e);let l=o*this.direction.dot(Co.crossVectors(os,Co));if(l<0)return null;let c=o*this.direction.dot(Rc.cross(os));if(c<0||l+c>a)return null;let h=-o*os.dot(Cc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,vg)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ls.crossVectors(n,Cn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ls.crossVectors(n,Cn)),ls.normalize(),Lo.crossVectors(Cn,ls),s[0]=ls.x,s[4]=Lo.x,s[8]=Cn.x,s[1]=ls.y,s[5]=Lo.y,s[9]=Cn.y,s[2]=ls.z,s[6]=Lo.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],x=n[11],R=n[15],w=s[0],T=s[4],A=s[8],S=s[12],y=s[1],C=s[5],F=s[9],z=s[13],O=s[2],Z=s[6],k=s[10],J=s[14],I=s[3],q=s[7],H=s[11],ne=s[15];return r[0]=a*w+o*y+l*O+c*I,r[4]=a*T+o*C+l*Z+c*q,r[8]=a*A+o*F+l*k+c*H,r[12]=a*S+o*z+l*J+c*ne,r[1]=h*w+u*y+f*O+d*I,r[5]=h*T+u*C+f*Z+d*q,r[9]=h*A+u*F+f*k+d*H,r[13]=h*S+u*z+f*J+d*ne,r[2]=g*w+v*y+m*O+p*I,r[6]=g*T+v*C+m*Z+p*q,r[10]=g*A+v*F+m*k+p*H,r[14]=g*S+v*z+m*J+p*ne,r[3]=_*w+M*y+x*O+R*I,r[7]=_*T+M*C+x*Z+R*q,r[11]=_*A+M*F+x*k+R*H,r[15]=_*S+M*z+x*J+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,M=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,R=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,w=t*_+n*M+s*x+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,e[4]=M*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*T,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*T,e[8]=x*T,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*T,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*T,e[12]=R*T,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,M=l*h,x=l*u,R=n.x,w=n.y,T=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+x)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(m-_)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),o=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,h=1/a,u=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Di){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(o===Di)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ol)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Di){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,g,v;if(o===Di)g=(a+r)*u,v=-2*u;else if(o===ol)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new D,ei=new ze,gg=new D(0,0,0),vg=new D(1,1,1),ls=new D,Lo=new D,Cn=new D,hd=new ze,ud=new Ct,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var hl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xg=0,fd=new D,ar=new Ct,Ei=new ze,Po=new D,ga=new D,yg=new D,_g=new Ct,dd=new D(1,0,0),pd=new D(0,1,0),md=new D(0,0,1),gd={type:"added"},Mg={type:"removed"},or={type:"childadded",child:null},Lc={type:"childremoved",child:null},St=class i extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new sn,n=new Ct,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new nt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Po.copy(e):Po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ga,Po,this.up):Ei.lookAt(Po,ga,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ei),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),or.child=e,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new D(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new D,Ri=new D,Pc=new D,Ci=new D,lr=new D,cr=new D,vd=new D,Ic=new D,Dc=new D,Uc=new D,Nc=new et,Fc=new et,zc=new et,fs=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ri.subVectors(n,t),Pc.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Ri),l=ti.dot(Pc),c=Ri.dot(Ri),h=Ri.dot(Pc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nc.setScalar(0),Fc.setScalar(0),zc.setScalar(0),Nc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),Ic.subVectors(e,n);let l=lr.dot(Ic),c=cr.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,s);let h=lr.dot(Dc),u=cr.dot(Dc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(lr,a);Uc.subVectors(e,r);let d=lr.dot(Uc),g=cr.dot(Uc);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(cr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return vd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(vd,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Io={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Eu(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ut.fromWorkingColorSpace(Qt.copy(this),e),Math.round(jt(Qt.r*255,0,255))*65536+Math.round(jt(Qt.g*255,0,255))*256+Math.round(jt(Qt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Bt){ut.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Io);let n=Ca(cs.h,Io.h,t),s=Ca(cs.s,Io.s,t),r=Ca(cs.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new xe;xe.NAMES=Dp;var bg=0,_n=class extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ii(),this.name="",this.blending=Mr,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ih&&(n.blendSrc=this.blendSrc),this.blendDst!==sh&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new D,Do=new me,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}};var ul=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fl=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sg=0,kn=new ze,Oc=new St,hr=new D,Ln=new tn,va=new tn,Yt=new D,xt=class i extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?fl:ul)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Ln.min,va.min),Ln.expandByPoint(Yt),Yt.addVectors(Ln.max,va.max),Ln.expandByPoint(Yt)):(Ln.expandByPoint(va.min),Ln.expandByPoint(va.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),Yt.add(hr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,f=new me,d=new me,g=new me,v=new D,m=new D;function p(A,S,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(v),o[S].add(v),o[y].add(v),l[A].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){let y=_[A],C=y.start,F=y.count;for(let z=C,O=C+F;z<O;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new D,x=new D,R=new D,w=new D;function T(A){R.fromBufferAttribute(s,A),w.copy(R);let S=o[A];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(w,S);let C=x.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,S=_.length;A<S;++A){let y=_[A],C=y.start,F=y.count;for(let z=C,O=C+F;z<O;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new ze,Ns=new Dr,Uo=new nn,yd=new D,No=new D,Fo=new D,zo=new D,Bc=new D,ko=new D,_d=new D,Oo=new D,$e=class extends St{constructor(e=new xt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bc.fromBufferAttribute(u,e),a?ko.addScaledVector(Bc,h):ko.addScaledVector(Bc.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Uo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Uo,yd)===null||Ns.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(xd.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,R=M;x<R;x+=3){let w=o.getX(x),T=o.getX(x+1),A=o.getX(x+2);s=Bo(this,p,e,n,c,h,u,w,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=Bo(this,a,e,n,c,h,u,_,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,R=M;x<R;x+=3){let w=x,T=x+1,A=x+2;s=Bo(this,p,e,n,c,h,u,w,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,M=m+1,x=m+2;s=Bo(this,a,e,n,c,h,u,_,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wg(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yn,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:i}}function Bo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,No),i.getVertexPosition(l,Fo),i.getVertexPosition(c,zo);let h=wg(i,e,t,n,No,Fo,zo,_d);if(h){let u=new D;fs.getBarycoord(_d,No,Fo,zo,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,u,new me)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,u,new me)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};fs.getNormal(No,Fo,zo,f.normal),h.face=f,h.barycoord=u}return h}var za=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(v,m,p,_,M,x,R,w,T,A,S){let y=x/T,C=R/A,F=x/2,z=R/2,O=w/2,Z=T+1,k=A+1,J=0,I=0,q=new D;for(let H=0;H<k;H++){let ne=H*C-z;for(let ye=0;ye<Z;ye++){let Se=ye*y-F;q[v]=Se*_,q[m]=ne*M,q[p]=O,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(ye/T),u.push(1-H/A),J+=1}}for(let H=0;H<A;H++)for(let ne=0;ne<T;ne++){let ye=f+ne+Z*H,Se=f+ne+Z*(H+1),K=f+(ne+1)+Z*(H+1),fe=f+(ne+1)+Z*H;l.push(ye,Se,fe),l.push(Se,K,fe),I+=6}o.addGroup(d,I,S),d+=I,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Up(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Xr={clone:Ur,merge:fn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends _n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dl=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new D,Md=new me,bd=new me,Vt=class extends dl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Md,bd),t.subVectors(bd,Md)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,fr=1,ka=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(ur,fr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(ur,fr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(ur,fr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(ur,fr,e,t);o.layers=this.layers,this.add(o);let l=new Vt(ur,fr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ur,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends Gt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ar,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new za(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:mi});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=Kt),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vc=new D,Rg=new D,Cg=new nt,Ii=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vc.subVectors(n,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new nn,Vo=new D,Hs=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+a,f+h,m+g,x+_).normalize(),n[3].setComponents(l-a,f-h,m-g,x-_).normalize(),n[4].setComponents(l-o,f-u,m-v,x-M).normalize(),t===Di)n[5].setComponents(l+o,f+u,m+v,x+M).normalize();else if(t===ol)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vo.x=s.normal.x>0?e.max.x:e.min.x,Vo.y=s.normal.y>0?e.max.y:e.min.y,Vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Np(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dn=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,x=_+c*(p+1),R=_+1+c*(p+1),w=_+1+c*p;d.push(M,x,w),d.push(x,R,w)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,qg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e1=`#define PI 3.141592653589793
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
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,C1=`struct PhysicalMaterial {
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
}`,L1=`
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,zv=`#if DEPTH_PACKING == 3200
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
}`,kv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Dg,alphamap_pars_fragment:Ug,alphatest_fragment:Ng,alphatest_pars_fragment:Fg,aomap_fragment:zg,aomap_pars_fragment:kg,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:Vg,beginnormal_vertex:Hg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:qg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:$g,color_fragment:Zg,color_pars_fragment:Kg,color_pars_vertex:Jg,color_vertex:Qg,common:e1,cube_uv_reflection_fragment:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:s1,emissivemap_fragment:r1,emissivemap_pars_fragment:a1,colorspace_fragment:o1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:h1,envmap_pars_fragment:u1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:S1,envmap_vertex:d1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:v1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:y1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:M1,lights_pars_begin:b1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:A1,lights_phong_pars_fragment:E1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:L1,lights_fragment_maps:P1,lights_fragment_end:I1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:F1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:O1,map_particle_pars_fragment:B1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:H1,morphinstance_vertex:G1,morphcolor_vertex:W1,morphnormal_vertex:q1,morphtarget_pars_vertex:X1,morphtarget_vertex:Y1,normal_fragment_begin:j1,normal_fragment_maps:$1,normal_pars_fragment:Z1,normal_pars_vertex:K1,normal_vertex:J1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:vv,skinning_vertex:xv,skinnormal_vertex:yv,specularmap_fragment:_v,specularmap_pars_fragment:Mv,tonemapping_fragment:bv,tonemapping_pars_fragment:Sv,transmission_fragment:wv,transmission_pars_fragment:Tv,uv_pars_fragment:Av,uv_pars_vertex:Ev,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Lv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Dv,cube_vert:Uv,cube_frag:Nv,depth_vert:Fv,depth_frag:zv,distanceRGBA_vert:kv,distanceRGBA_frag:Ov,equirect_vert:Bv,equirect_frag:Vv,linedashed_vert:Hv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:Yv,meshmatcap_vert:jv,meshmatcap_frag:$v,meshnormal_vert:Zv,meshnormal_frag:Kv,meshphong_vert:Jv,meshphong_frag:Qv,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ax,shadow_frag:ox,sprite_vert:lx,sprite_frag:cx},Ae={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},pi={basic:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:fn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:fn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:fn([Ae.points,Ae.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:fn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:fn([Ae.common,Ae.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:fn([Ae.sprite,Ae.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:fn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:fn([Ae.lights,Ae.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};pi.physical={uniforms:fn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ho={r:0,b:0,g:0},zs=new sn,hx=new ze;function ux(i,e,t,n,s,r,a){let o=new xe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function v(_){let M=!1,x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===Ul)?(h===void 0&&(h=new $e(new za(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Ur(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zs.copy(M.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(zs)),h.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $e(new dn(2,2),new rt({name:"BackgroundMaterial",uniforms:Ur(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Ho,Up(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function fx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,F,z,O){let Z=!1,k=u(z,F,C);r!==k&&(r=k,c(r.object)),Z=d(y,z,F,O),Z&&g(y,z,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(y,C,F,z),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,F){let z=F.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let Z=O[C.id];Z===void 0&&(Z={},O[C.id]=Z);let k=Z[z];return k===void 0&&(k=f(l()),Z[z]=k),k}function f(y){let C=[],F=[],z=[];for(let O=0;O<t;O++)C[O]=0,F[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,C,F,z){let O=r.attributes,Z=C.attributes,k=0,J=F.getAttributes();for(let I in J)if(J[I].location>=0){let H=O[I],ne=Z[I];if(ne===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),H===void 0||H.attribute!==ne||ne&&H.data!==ne.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function g(y,C,F,z){let O={},Z=C.attributes,k=0,J=F.getAttributes();for(let I in J)if(J[I].location>=0){let H=Z[I];H===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let ne={};ne.attribute=H,H&&H.data&&(ne.data=H.data),O[I]=ne,k++}r.attributes=O,r.attributesNum=k,r.index=z}function v(){let y=r.newAttributes;for(let C=0,F=y.length;C<F;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let F=r.newAttributes,z=r.enabledAttributes,O=r.attributeDivisors;F[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),O[y]!==C&&(i.vertexAttribDivisor(y,C),O[y]=C)}function _(){let y=r.newAttributes,C=r.enabledAttributes;for(let F=0,z=C.length;F<z;F++)C[F]!==y[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function M(y,C,F,z,O,Z,k){k===!0?i.vertexAttribIPointer(y,C,F,O,Z):i.vertexAttribPointer(y,C,F,z,O,Z)}function x(y,C,F,z){v();let O=z.attributes,Z=F.getAttributes(),k=C.defaultAttributeValues;for(let J in Z){let I=Z[J];if(I.location>=0){let q=O[J];if(q===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let H=q.normalized,ne=q.itemSize,ye=e.get(q);if(ye===void 0)continue;let Se=ye.buffer,K=ye.type,fe=ye.bytesPerElement,de=K===i.INT||K===i.UNSIGNED_INT||q.gpuType===yu;if(q.isInterleavedBufferAttribute){let le=q.data,Te=le.stride,N=q.offset;if(le.isInstancedInterleavedBuffer){for(let he=0;he<I.locationSize;he++)p(I.location+he,le.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let he=0;he<I.locationSize;he++)m(I.location+he);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let he=0;he<I.locationSize;he++)M(I.location+he,ne/I.locationSize,K,H,Te*fe,(N+ne/I.locationSize*he)*fe,de)}else{if(q.isInstancedBufferAttribute){for(let le=0;le<I.locationSize;le++)p(I.location+le,q.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let le=0;le<I.locationSize;le++)m(I.location+le);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let le=0;le<I.locationSize;le++)M(I.location+le,ne/I.locationSize,K,H,ne*fe,ne/I.locationSize*le*fe,de)}}else if(k!==void 0){let H=k[J];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(I.location,H);break;case 3:i.vertexAttrib3fv(I.location,H);break;case 4:i.vertexAttrib4fv(I.location,H);break;default:i.vertexAttrib1fv(I.location,H)}}}}_()}function R(){A();for(let y in n){let C=n[y];for(let F in C){let z=C[F];for(let O in z)h(z[O].object),delete z[O];delete C[F]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let F in C){let z=C[F];for(let O in z)h(z[O].object),delete z[O];delete C[F]}delete n[y.id]}function T(y){for(let C in n){let F=n[C];if(F[y.id]===void 0)continue;let z=F[y.id];for(let O in z)h(z[O].object),delete z[O];delete F[y.id]}}function A(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function dx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:w}}function mx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ii,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,x=p.clippingState||null;l.value=x,x=h(g,f,M,d);for(let R=0;R!==M;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function gx(i){let e=new WeakMap;function t(a,o){return o===uh?a.mapping=Ar:o===fh&&(a.mapping=Er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===uh||o===fh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Oa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ms=class extends dl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_r=4,Sd=[.125,.215,.35,.446,.526,.582],Vs=20,Hc=new ms,wd=new xe,Gc=null,Wc=0,qc=0,Xc=!1,Os=(1+Math.sqrt(5))/2,dr=1/Os,Td=[new D(-Os,dr,0),new D(Os,dr,0),new D(-dr,0,Os),new D(dr,0,Os),new D(0,Os,-dr),new D(0,Os,dr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gc,Wc,qc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:mn,format:Bn,colorSpace:$t,depthBuffer:!1},s=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vx(r)),this._blurMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,n,s){let o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(wd),h.toneMapping=gi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new $e(new za,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(wd),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Go(s,_*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ar||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Go(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Td[(s-r-1)%Td.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let p=[],_=0;for(let T=0;T<Vs;++T){let A=T/v,S=Math.exp(-A*A/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[s],R=3*x*(s>M-_r?s-M+_r:0),w=4*(this._cubeSize-x);Go(t,R,w,3*x,2*x),l.setRenderTarget(t),l.render(u,Hc)}};function vx(i){let e=[],t=[],n=[],s=i,r=i-_r+1+Sd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-_r?l=Sd[a-i+_r-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(S,v*g*w),M.set(f,m*g*w);let y=[w,w,w,w,w,w];x.set(y,p*g*w)}let R=new xt;R.setAttribute("position",new ft(_,v)),R.setAttribute("uv",new ft(M,m)),R.setAttribute("faceIndex",new ft(x,p)),e.push(R),s>_r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(i,e,t){let n=new Ft(i,e,t);return n.texture.mapping=Ul,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){let n=new Float32Array(Vs),s=new D(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ed(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Rd(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ru(){return`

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
	`}function yx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===uh||l===fh,h=l===Ar||l===Er;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Nr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Nr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let M=0,x=_.length;M<x;M+=3){let R=_[M+0],w=_[M+1],T=_[M+2];f.push(R,w,w,T,T,R)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){let R=M+0,w=M+1,T=M+2;f.push(R,w,w,T,T,R)}}else return;let m=new(Ip(f)?fl:ul)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,e,t){let n=new WeakMap,s=new et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*R*4*u),T=new cl(w,x,R,u);T.type=Pn,T.needsUpdate=!0;let A=M*4;for(let y=0;y<u;y++){let C=m[y],F=p[y],z=_[y],O=x*R*4*y;for(let Z=0;Z<C.count;Z++){let k=Z*A;d===!0&&(s.fromBufferAttribute(C,Z),w[O+k+0]=s.x,w[O+k+1]=s.y,w[O+k+2]=s.z,w[O+k+3]=0),g===!0&&(s.fromBufferAttribute(F,Z),w[O+k+4]=s.x,w[O+k+5]=s.y,w[O+k+6]=s.z,w[O+k+7]=0),v===!0&&(s.fromBufferAttribute(z,Z),w[O+k+8]=s.x,w[O+k+9]=s.y,w[O+k+10]=s.z,w[O+k+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new me(x,R)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Fr=class extends Gt{constructor(e,t,n,s,r,a,o,l,c,h=br){if(h!==br&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===br&&(n=Fi),n===void 0&&h===Cr&&(n=Rr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fp=new Gt,Cd=new Fr(1,1),zp=new cl,kp=new Hh,Op=new pl,Ld=[],Pd=[],Id=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Xt(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),Xt(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Xt(t,n)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cd.compareFunction=Lp,r=Cd):r=Fp,t.setTexture2D(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kp,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Op,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function qx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Rx;case 35666:return Cx;case 35674:return Lx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Dx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return zx;case 36294:return kx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function Yx(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function jx(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zx(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kx(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jx(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qx(i,e){i.uniform1iv(this.addr,e)}function ey(i,e){i.uniform2iv(this.addr,e)}function ty(i,e){i.uniform3iv(this.addr,e)}function ny(i,e){i.uniform4iv(this.addr,e)}function iy(i,e){i.uniform1uiv(this.addr,e)}function sy(i,e){i.uniform2uiv(this.addr,e)}function ry(i,e){i.uniform3uiv(this.addr,e)}function ay(i,e){i.uniform4uiv(this.addr,e)}function oy(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Fp,r[a])}function ly(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kp,r[a])}function cy(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Op,r[a])}function hy(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zp,r[a])}function uy(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return jx;case 35666:return $x;case 35674:return Zx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function fy(i,e,t){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(t,c===void 0?new Gh(o,i,e):new Wh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new qh(o),Nd(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);fy(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dy=37297,py=0;function my(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zd=new nt;function gy(i){ut._getMatrix(zd,ut.workingColorSpace,i);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Fl:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+my(i.getShaderSource(e),a)}else return s}function vy(i,e){let t=gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xy(i,e){let t;switch(e){case C0:t="Linear";break;case L0:t="Reinhard";break;case P0:t="Cineon";break;case I0:t="ACESFilmic";break;case U0:t="AgX";break;case N0:t="Neutral";break;case D0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new D;function yy(){ut.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function My(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function by(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Aa(i){return i!==""}function Od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Sy,Ty)}var wy=new Map;function Ty(i,e){let t=Ke[e];if(t===void 0){let n=wy.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xh(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(Ay,Ey)}function Ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ry(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Er:e="ENVMAP_TYPE_CUBE";break;case Ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ly(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function Py(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vp:e="ENVMAP_BLENDING_MULTIPLY";break;case E0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function Iy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Dy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ry(t),c=Cy(t),h=Ly(t),u=Py(t),f=Iy(t),d=_y(t),g=My(r),v=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==gi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Xh(a),a=Od(a,t),a=Bd(a,t),o=Xh(o),o=Od(o,t),o=Bd(o,t),a=Vd(a),o=Vd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+a,x=_+p+o,R=Fd(s,s.VERTEX_SHADER,M),w=Fd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(R).trim(),O=s.getShaderInfoLog(w).trim(),Z=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{let J=kd(s,R,"vertex"),I=kd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+J+`
`+I)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||O==="")&&(k=!1);k&&(C.diagnostics={runnable:Z,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(R),s.deleteShader(w),A=new wr(s,v),S=by(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,dy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=py++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var Uy=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=Uy++,this.code=e,this.usedTimes=0}};function Ny(i,e,t,n,s,r,a){let o=new hl,l=new Yh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,F,z){let O=F.fog,Z=z.geometry,k=S.isMeshStandardMaterial?F.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),I=J&&J.mapping===Ul?J.image.height:null,q=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let H=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ne=H!==void 0?H.length:0,ye=0;Z.morphAttributes.position!==void 0&&(ye=1),Z.morphAttributes.normal!==void 0&&(ye=2),Z.morphAttributes.color!==void 0&&(ye=3);let Se,K,fe,de;if(q){let ot=pi[q];Se=ot.vertexShader,K=ot.fragmentShader}else Se=S.vertexShader,K=S.fragmentShader,l.update(S),fe=l.getVertexShaderID(S),de=l.getFragmentShaderID(S);let le=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),N=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,ve=!!S.map,pe=!!S.matcap,Ce=!!J,B=!!S.aoMap,it=!!S.lightMap,Re=!!S.bumpMap,ke=!!S.normalMap,Ne=!!S.displacementMap,ct=!!S.emissiveMap,Fe=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,j=S.clearcoat>0,ae=S.dispersion>0,ue=S.iridescence>0,ie=S.sheen>0,De=S.transmission>0,be=E&&!!S.anisotropyMap,Ee=j&&!!S.clearcoatMap,Je=j&&!!S.clearcoatNormalMap,re=j&&!!S.clearcoatRoughnessMap,Le=ue&&!!S.iridescenceMap,We=ue&&!!S.iridescenceThicknessMap,Ye=ie&&!!S.sheenColorMap,Ie=ie&&!!S.sheenRoughnessMap,st=!!S.specularMap,G=!!S.specularColorMap,_e=!!S.specularIntensityMap,U=De&&!!S.transmissionMap,se=De&&!!S.thicknessMap,Y=!!S.gradientMap,te=!!S.alphaMap,oe=S.alphaTest>0,ce=!!S.alphaHash,Me=!!S.extensions,Qe=gi;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let It={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Se,fragmentShader:K,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:N,instancingColor:N&&z.instanceColor!==null,instancingMorph:N&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:$t,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:pe,envMap:Ce,envMapMode:Ce&&J.mapping,envMapCubeUVHeight:I,aoMap:B,lightMap:it,bumpMap:Re,normalMap:ke,displacementMap:f&&Ne,emissiveMap:ct,normalMapObjectSpace:ke&&S.normalMapType===O0,normalMapTangentSpace:ke&&S.normalMapType===Cp,metalnessMap:Fe,roughnessMap:P,anisotropy:E,anisotropyMap:be,clearcoat:j,clearcoatMap:Ee,clearcoatNormalMap:Je,clearcoatRoughnessMap:re,dispersion:ae,iridescence:ue,iridescenceMap:Le,iridescenceThicknessMap:We,sheen:ie,sheenColorMap:Ye,sheenRoughnessMap:Ie,specularMap:st,specularColorMap:G,specularIntensityMap:_e,transmission:De,transmissionMap:U,thicknessMap:se,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Mr&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:oe,alphaHash:ce,combine:S.combine,mapUv:ve&&v(S.map.channel),aoMapUv:B&&v(S.aoMap.channel),lightMapUv:it&&v(S.lightMap.channel),bumpMapUv:Re&&v(S.bumpMap.channel),normalMapUv:ke&&v(S.normalMap.channel),displacementMapUv:Ne&&v(S.displacementMap.channel),emissiveMapUv:ct&&v(S.emissiveMap.channel),metalnessMapUv:Fe&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:be&&v(S.anisotropyMap.channel),clearcoatMapUv:Ee&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:We&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(S.sheenRoughnessMap.channel),specularMapUv:st&&v(S.specularMap.channel),specularColorMapUv:G&&v(S.specularColorMap.channel),specularIntensityMapUv:_e&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:se&&v(S.thicknessMap.channel),alphaMapUv:te&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ke||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ve||te),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vt,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&S.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let y=g[S.type],C;if(y){let F=pi[y];C=Xr.clone(F.uniforms)}else C=S.uniforms;return C}function R(S,y){let C;for(let F=0,z=h.length;F<z;F++){let O=h[F];if(O.cacheKey===y){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Dy(i,y,S,r),h.push(C)),C}function w(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function Fy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||zy),n.length>1&&n.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wd,i.set(n,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new xe};break;case"SpotLight":t={position:new D,direction:new D,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function By(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vy=0;function Hy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gy(i){let e=new Oy,t=By(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,R=0,w=0,T=0;c.sort(Hy);for(let S=0,y=c.length;S<y;S++){let C=c[S],F=C.color,z=C.intensity,O=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],z);T++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,I=t.get(C);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(F).multiplyScalar(z),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let J=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,J.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=J.matrix,C.castShadow){let I=t.get(C);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=Z,x++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(F).multiplyScalar(z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let J=C.shadow,I=t.get(C);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,I.shadowCameraNear=J.camera.near,I.shadowCameraFar=J.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(z),k.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=R,A.numLightProbes=T,n.version=Vy++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function qd(i){let e=new Gy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qd(i),e.set(s,[o])):r>=a.length?(o=new qd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ba=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function Yy(i,e,t){let n=new Hs,s=new me,r=new me,a=new et,o=new Ba({depthPacking:Au}),l=new $h,c={},h=t.maxTextureSize,u={[yn]:en,[en]:yn,[vt]:vt},f=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:qy,fragmentShader:Xy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gp;let p=this.type;this.render=function(w,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(mi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==Pi&&this.type===Pi,O=p===Pi&&this.type!==Pi;for(let Z=0,k=w.length;Z<k;Z++){let J=w[Z],I=J.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let q=I.getFrameExtents();if(s.multiply(q),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,I.mapSize.y=r.y)),I.map===null||z===!0||O===!0){let ne=this.type!==Pi?{minFilter:Wt,magFilter:Wt}:{};I.map!==null&&I.map.dispose(),I.map=new Ft(s.x,s.y,ne),I.map.texture.name=J.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let H=I.getViewportCount();for(let ne=0;ne<H;ne++){let ye=I.getViewport(ne);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),F.viewport(a),I.updateMatrices(J,ne),n=I.getFrustum(),x(T,A,I.camera,J,this.type)}I.isPointLightShadow!==!0&&this.type===Pi&&_(I,A),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function _(w,T){let A=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ft(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,d,v,null)}function M(w,T,A,S){let y=null,C=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=A.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=y.uuid,z=T.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let Z=O[z];Z===void 0&&(Z=y.clone(),O[z]=Z,T.addEventListener("dispose",R)),y=Z}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Pi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=A}return y}function x(w,T,A,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Pi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let z=e.update(w),O=w.material;if(Array.isArray(O)){let Z=z.groups;for(let k=0,J=Z.length;k<J;k++){let I=Z[k],q=O[I.materialIndex];if(q&&q.visible){let H=M(w,q,S,y);w.onBeforeShadow(i,w,T,A,z,H,I),i.renderBufferDirect(A,null,z,H,w,I),w.onAfterShadow(i,w,T,A,z,H,I)}}}else if(O.visible){let Z=M(w,O,S,y);w.onBeforeShadow(i,w,T,A,z,Z,null),i.renderBufferDirect(A,null,z,Z,w,null),w.onAfterShadow(i,w,T,A,z,Z,null)}}let F=w.children;for(let z=0,O=F.length;z<O;z++)x(F[z],T,A,S,y)}function R(w){w.target.removeEventListener("dispose",R);for(let A in c){let S=c[A],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var jy={[rh]:Da,[ah]:ch,[oh]:hh,[Tr]:lh,[Da]:rh,[ch]:ah,[hh]:oh,[lh]:Tr};function $y(i,e){function t(){let U=!1,se=new et,Y=null,te=new et(0,0,0,0);return{setMask:function(oe){Y!==oe&&!U&&(i.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){U=oe},setClear:function(oe,ce,Me,Qe,It){It===!0&&(oe*=Qe,ce*=Qe,Me*=Qe),se.set(oe,ce,Me,Qe),te.equals(se)===!1&&(i.clearColor(oe,ce,Me,Qe),te.copy(se))},reset:function(){U=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,Y=null,te=null,oe=null;return{setReversed:function(ce){if(se!==ce){let Me=e.get("EXT_clip_control");se?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);let Qe=oe;oe=null,this.setClear(Qe)}se=ce},getReversed:function(){return se},setTest:function(ce){ce?le(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ce){Y!==ce&&!U&&(i.depthMask(ce),Y=ce)},setFunc:function(ce){if(se&&(ce=jy[ce]),te!==ce){switch(ce){case rh:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case ah:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case lh:i.depthFunc(i.GEQUAL);break;case ch:i.depthFunc(i.GREATER);break;case hh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ce}},setLocked:function(ce){U=ce},setClear:function(ce){oe!==ce&&(se&&(ce=1-ce),i.clearDepth(ce),oe=ce)},reset:function(){U=!1,Y=null,te=null,oe=null,se=!1}}}function s(){let U=!1,se=null,Y=null,te=null,oe=null,ce=null,Me=null,Qe=null,It=null;return{setTest:function(ot){U||(ot?le(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(ot){se!==ot&&!U&&(i.stencilMask(ot),se=ot)},setFunc:function(ot,Ot,Tn){(Y!==ot||te!==Ot||oe!==Tn)&&(i.stencilFunc(ot,Ot,Tn),Y=ot,te=Ot,oe=Tn)},setOp:function(ot,Ot,Tn){(ce!==ot||Me!==Ot||Qe!==Tn)&&(i.stencilOp(ot,Ot,Tn),ce=ot,Me=Ot,Qe=Tn)},setLocked:function(ot){U=ot},setClear:function(ot){It!==ot&&(i.clearStencil(ot),It=ot)},reset:function(){U=!1,se=null,Y=null,te=null,oe=null,ce=null,Me=null,Qe=null,It=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,R=null,w=null,T=new xe(0,0,0),A=0,S=!1,y=null,C=null,F=null,z=null,O=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=J>=1):I.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=J>=2);let q=null,H={},ne=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Se=new et().fromArray(ne),K=new et().fromArray(ye);function fe(U,se,Y,te){let oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(U,ce),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Y;Me++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(se+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}let de={};de[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Tr),Re(!1),ke(Yf),le(i.CULL_FACE),B(mi);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Te(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function N(U,se){return u[U]!==se?(i.bindFramebuffer(U,se),u[U]=se,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function he(U,se){let Y=d,te=!1;if(U){Y=f.get(se),Y===void 0&&(Y=[],f.set(se,Y));let oe=U.textures;if(Y.length!==oe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Me=oe.length;ce<Me;ce++)Y[ce]=i.COLOR_ATTACHMENT0+ce;Y.length=oe.length,te=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,te=!0);te&&i.drawBuffers(Y)}function ve(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let pe={[Bs]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};pe[f0]=i.MIN,pe[d0]=i.MAX;let Ce={[p0]:i.ZERO,[m0]:i.ONE,[g0]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[b0]:i.SRC_ALPHA_SATURATE,[_0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[v0]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[M0]:i.ONE_MINUS_DST_COLOR,[y0]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[w0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,se,Y,te,oe,ce,Me,Qe,It,ot){if(U===mi){v===!0&&(Te(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),U!==c0){if(U!==m||ot!==S){if((p!==Bs||x!==Bs)&&(i.blendEquation(i.FUNC_ADD),p=Bs,x=Bs),ot)switch(U){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nt:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $f:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $f:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,R=null,w=null,T.set(0,0,0),A=0,m=U,S=ot}return}oe=oe||se,ce=ce||Y,Me=Me||te,(se!==p||oe!==x)&&(i.blendEquationSeparate(pe[se],pe[oe]),p=se,x=oe),(Y!==_||te!==M||ce!==R||Me!==w)&&(i.blendFuncSeparate(Ce[Y],Ce[te],Ce[ce],Ce[Me]),_=Y,M=te,R=ce,w=Me),(Qe.equals(T)===!1||It!==A)&&(i.blendColor(Qe.r,Qe.g,Qe.b,It),T.copy(Qe),A=It),m=U,S=!1}function it(U,se){U.side===vt?Te(i.CULL_FACE):le(i.CULL_FACE);let Y=U.side===en;se&&(Y=!Y),Re(Y),U.blending===Mr&&U.transparent===!1?B(mi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let te=U.stencilWrite;o.setTest(te),te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function ke(U){U!==a0?(le(i.CULL_FACE),U!==C&&(U===Yf?i.cullFace(i.BACK):U===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),C=U}function Ne(U){U!==F&&(k&&i.lineWidth(U),F=U)}function ct(U,se,Y){U?(le(i.POLYGON_OFFSET_FILL),(z!==se||O!==Y)&&(i.polygonOffset(se,Y),z=se,O=Y)):Te(i.POLYGON_OFFSET_FILL)}function Fe(U){U?le(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function P(U){U===void 0&&(U=i.TEXTURE0+Z-1),q!==U&&(i.activeTexture(U),q=U)}function E(U,se,Y){Y===void 0&&(q===null?Y=i.TEXTURE0+Z-1:Y=q);let te=H[Y];te===void 0&&(te={type:void 0,texture:void 0},H[Y]=te),(te.type!==U||te.texture!==se)&&(q!==Y&&(i.activeTexture(Y),q=Y),i.bindTexture(U,se||de[U]),te.type=U,te.texture=se)}function j(){let U=H[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(U){Se.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Se.copy(U))}function Ie(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function st(U,se){let Y=c.get(se);Y===void 0&&(Y=new WeakMap,c.set(se,Y));let te=Y.get(U);te===void 0&&(te=i.getUniformBlockIndex(se,U.name),Y.set(U,te))}function G(U,se){let te=c.get(se).get(U);l.get(se)!==te&&(i.uniformBlockBinding(se,te,U.__bindingPointIndex),l.set(se,te))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,H={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,R=null,w=null,T=new xe(0,0,0),A=0,S=!1,y=null,C=null,F=null,z=null,O=null,Se.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Te,bindFramebuffer:N,drawBuffers:he,useProgram:ve,setBlending:B,setMaterial:it,setFlipSided:Re,setCullFace:ke,setLineWidth:Ne,setPolygonOffset:ct,setScissorTest:Fe,activeTexture:P,bindTexture:E,unbindTexture:j,compressedTexImage2D:ae,compressedTexImage3D:ue,texImage2D:Le,texImage3D:We,updateUBOMapping:st,uniformBlockBinding:G,texStorage2D:Je,texStorage3D:re,texSubImage2D:ie,texSubImage3D:De,compressedTexSubImage2D:be,compressedTexSubImage3D:Ee,scissor:Ye,viewport:Ie,reset:_e}}function Xd(i,e,t,n){let s=Zy(n);switch(t){case bp:return i*e;case wp:return i*e;case Tp:return i*e*2;case bu:return i*e/s.components*s.byteLength;case Su:return i*e/s.components*s.byteLength;case Ap:return i*e*2/s.components*s.byteLength;case wu:return i*e*2/s.components*s.byteLength;case Sp:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Tu:return i*e*4/s.components*s.byteLength;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:case gh:return Math.max(i,16)*Math.max(e,8)/4;case dh:case mh:return Math.max(i,8)*Math.max(e,8)/2;case vh:case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case Uh:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ep:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zy(i){switch(i){case Ni:case yp:return{byteLength:1,components:1};case Na:case _p:case mn:return{byteLength:2,components:1};case _u:case Mu:return{byteLength:2,components:4};case Fi:case yu:case Pn:return{byteLength:4,components:1};case Mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ky(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):Fa("canvas")}function v(P,E,j){let ae=1,ue=Fe(P);if((ue.width>j||ue.height>j)&&(ae=j/Math.max(ue.width,ue.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ie=Math.floor(ae*ue.width),De=Math.floor(ae*ue.height);u===void 0&&(u=g(ie,De));let be=E?g(ie,De):u;return be.width=ie,be.height=De,be.getContext("2d").drawImage(P,0,0,ie,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ie+"x"+De+")."),be}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,j,ae,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie=E;if(E===i.RED&&(j===i.FLOAT&&(ie=i.R32F),j===i.HALF_FLOAT&&(ie=i.R16F),j===i.UNSIGNED_BYTE&&(ie=i.R8)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.R8UI),j===i.UNSIGNED_SHORT&&(ie=i.R16UI),j===i.UNSIGNED_INT&&(ie=i.R32UI),j===i.BYTE&&(ie=i.R8I),j===i.SHORT&&(ie=i.R16I),j===i.INT&&(ie=i.R32I)),E===i.RG&&(j===i.FLOAT&&(ie=i.RG32F),j===i.HALF_FLOAT&&(ie=i.RG16F),j===i.UNSIGNED_BYTE&&(ie=i.RG8)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RG8UI),j===i.UNSIGNED_SHORT&&(ie=i.RG16UI),j===i.UNSIGNED_INT&&(ie=i.RG32UI),j===i.BYTE&&(ie=i.RG8I),j===i.SHORT&&(ie=i.RG16I),j===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),j===i.UNSIGNED_INT&&(ie=i.RGB32UI),j===i.BYTE&&(ie=i.RGB8I),j===i.SHORT&&(ie=i.RGB16I),j===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),j===i.UNSIGNED_INT&&(ie=i.RGBA32UI),j===i.BYTE&&(ie=i.RGBA8I),j===i.SHORT&&(ie=i.RGBA16I),j===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),E===i.RGBA){let De=ue?Fl:ut.getTransfer(ae);j===i.FLOAT&&(ie=i.RGBA32F),j===i.HALF_FLOAT&&(ie=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ie=De===bt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(P,E){let j;return P?E===null||E===Fi||E===Rr?j=i.DEPTH24_STENCIL8:E===Pn?j=i.DEPTH32F_STENCIL8:E===Na&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===Rr?j=i.DEPTH_COMPONENT24:E===Pn?j=i.DEPTH_COMPONENT32F:E===Na&&(j=i.DEPTH_COMPONENT16),j}function R(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wt&&P.minFilter!==Kt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){let E=P.target;E.removeEventListener("dispose",w),A(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),y(E)}function A(P){let E=n.get(P);if(E.__webglInit===void 0)return;let j=P.source,ae=f.get(j);if(ae){let ue=ae[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(P),Object.keys(ae).length===0&&f.delete(j)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let j=P.source,ae=f.get(j);delete ae[E.__cacheKey],a.memory.textures--}function y(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let ue=0;ue<E.__webglFramebuffer[ae].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ae][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ae]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=P.textures;for(let ae=0,ue=j.length;ae<ue;ae++){let ie=n.get(j[ae]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(j[ae])}n.remove(P)}let C=0;function F(){C=0}function z(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Z(P,E){let j=n.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){let ae=P.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,P,E);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function k(P,E){let j=n.get(P);if(P.version>0&&j.__version!==P.version){K(j,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function J(P,E){let j=n.get(P);if(P.version>0&&j.__version!==P.version){K(j,P,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function I(P,E){let j=n.get(P);if(P.version>0&&j.__version!==P.version){fe(j,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let q={[vi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},H={[Wt]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},ne={[B0]:i.NEVER,[X0]:i.ALWAYS,[V0]:i.LESS,[Lp]:i.LEQUAL,[H0]:i.EQUAL,[q0]:i.GEQUAL,[G0]:i.GREATER,[W0]:i.NOTEQUAL};function ye(P,E){if(E.type===Pn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Kt||E.magFilter===Ea||E.magFilter===yr||E.magFilter===xn||E.minFilter===Kt||E.minFilter===Ea||E.minFilter===yr||E.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,q[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,H[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==yr&&E.minFilter!==xn||E.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Se(P,E){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));let ae=E.source,ue=f.get(ae);ue===void 0&&(ue={},f.set(ae,ue));let ie=O(E);if(ie!==P.__cacheKey){ue[ie]===void 0&&(ue[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ue[ie].usedTimes++;let De=ue[P.__cacheKey];De!==void 0&&(ue[P.__cacheKey].usedTimes--,De.usedTimes===0&&S(E)),P.__cacheKey=ie,P.__webglTexture=ue[ie].texture}return j}function K(P,E,j){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let ue=Se(P,E),ie=E.source;t.bindTexture(ae,P.__webglTexture,i.TEXTURE0+j);let De=n.get(ie);if(ie.version!==De.__version||ue===!0){t.activeTexture(i.TEXTURE0+j);let be=ut.getPrimaries(ut.workingColorSpace),Ee=E.colorSpace===us?null:ut.getPrimaries(E.colorSpace),Je=E.colorSpace===us||be===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let re=v(E.image,!1,s.maxTextureSize);re=ct(E,re);let Le=r.convert(E.format,E.colorSpace),We=r.convert(E.type),Ye=M(E.internalFormat,Le,We,E.colorSpace,E.isVideoTexture);ye(ae,E);let Ie,st=E.mipmaps,G=E.isVideoTexture!==!0,_e=De.__version===void 0||ue===!0,U=ie.dataReady,se=R(E,re);if(E.isDepthTexture)Ye=x(E.format===Cr,E.type),_e&&(G?t.texStorage2D(i.TEXTURE_2D,1,Ye,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ye,re.width,re.height,0,Le,We,null));else if(E.isDataTexture)if(st.length>0){G&&_e&&t.texStorage2D(i.TEXTURE_2D,se,Ye,st[0].width,st[0].height);for(let Y=0,te=st.length;Y<te;Y++)Ie=st[Y],G?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ie.width,Ie.height,Le,We,Ie.data):t.texImage2D(i.TEXTURE_2D,Y,Ye,Ie.width,Ie.height,0,Le,We,Ie.data);E.generateMipmaps=!1}else G?(_e&&t.texStorage2D(i.TEXTURE_2D,se,Ye,re.width,re.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Le,We,re.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,re.width,re.height,0,Le,We,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ye,st[0].width,st[0].height,re.depth);for(let Y=0,te=st.length;Y<te;Y++)if(Ie=st[Y],E.format!==Bn)if(Le!==null)if(G){if(U)if(E.layerUpdates.size>0){let oe=Xd(Ie.width,Ie.height,E.format,E.type);for(let ce of E.layerUpdates){let Me=Ie.data.subarray(ce*oe/Ie.data.BYTES_PER_ELEMENT,(ce+1)*oe/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ce,Ie.width,Ie.height,1,Le,Me)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ie.width,Ie.height,re.depth,Le,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ye,Ie.width,Ie.height,re.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ie.width,Ie.height,re.depth,Le,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ye,Ie.width,Ie.height,re.depth,0,Le,We,Ie.data)}else{G&&_e&&t.texStorage2D(i.TEXTURE_2D,se,Ye,st[0].width,st[0].height);for(let Y=0,te=st.length;Y<te;Y++)Ie=st[Y],E.format!==Bn?Le!==null?G?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ie.width,Ie.height,Le,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Ye,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ie.width,Ie.height,Le,We,Ie.data):t.texImage2D(i.TEXTURE_2D,Y,Ye,Ie.width,Ie.height,0,Le,We,Ie.data)}else if(E.isDataArrayTexture)if(G){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ye,re.width,re.height,re.depth),U)if(E.layerUpdates.size>0){let Y=Xd(re.width,re.height,E.format,E.type);for(let te of E.layerUpdates){let oe=re.data.subarray(te*Y/re.data.BYTES_PER_ELEMENT,(te+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,Le,We,oe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Le,We,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,re.width,re.height,re.depth,0,Le,We,re.data);else if(E.isData3DTexture)G?(_e&&t.texStorage3D(i.TEXTURE_3D,se,Ye,re.width,re.height,re.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Le,We,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,re.width,re.height,re.depth,0,Le,We,re.data);else if(E.isFramebufferTexture){if(_e)if(G)t.texStorage2D(i.TEXTURE_2D,se,Ye,re.width,re.height);else{let Y=re.width,te=re.height;for(let oe=0;oe<se;oe++)t.texImage2D(i.TEXTURE_2D,oe,Ye,Y,te,0,Le,We,null),Y>>=1,te>>=1}}else if(st.length>0){if(G&&_e){let Y=Fe(st[0]);t.texStorage2D(i.TEXTURE_2D,se,Ye,Y.width,Y.height)}for(let Y=0,te=st.length;Y<te;Y++)Ie=st[Y],G?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Le,We,Ie):t.texImage2D(i.TEXTURE_2D,Y,Ye,Le,We,Ie);E.generateMipmaps=!1}else if(G){if(_e){let Y=Fe(re);t.texStorage2D(i.TEXTURE_2D,se,Ye,Y.width,Y.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,We,re)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Le,We,re);m(E)&&p(ae),De.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function fe(P,E,j){if(E.image.length!==6)return;let ae=Se(P,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let ie=n.get(ue);if(ue.version!==ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+j);let De=ut.getPrimaries(ut.workingColorSpace),be=E.colorSpace===us?null:ut.getPrimaries(E.colorSpace),Ee=E.colorSpace===us||De===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Je=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let te=0;te<6;te++)!Je&&!re?Le[te]=v(E.image[te],!0,s.maxCubemapSize):Le[te]=re?E.image[te].image:E.image[te],Le[te]=ct(E,Le[te]);let We=Le[0],Ye=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),st=M(E.internalFormat,Ye,Ie,E.colorSpace),G=E.isVideoTexture!==!0,_e=ie.__version===void 0||ae===!0,U=ue.dataReady,se=R(E,We);ye(i.TEXTURE_CUBE_MAP,E);let Y;if(Je){G&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,st,We.width,We.height);for(let te=0;te<6;te++){Y=Le[te].mipmaps;for(let oe=0;oe<Y.length;oe++){let ce=Y[oe];E.format!==Bn?Ye!==null?G?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe,0,0,ce.width,ce.height,Ye,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe,st,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe,0,0,ce.width,ce.height,Ye,Ie,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe,st,ce.width,ce.height,0,Ye,Ie,ce.data)}}}else{if(Y=E.mipmaps,G&&_e){Y.length>0&&se++;let te=Fe(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,st,te.width,te.height)}for(let te=0;te<6;te++)if(re){G?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le[te].width,Le[te].height,Ye,Ie,Le[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,st,Le[te].width,Le[te].height,0,Ye,Ie,Le[te].data);for(let oe=0;oe<Y.length;oe++){let Me=Y[oe].image[te].image;G?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe+1,0,0,Me.width,Me.height,Ye,Ie,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe+1,st,Me.width,Me.height,0,Ye,Ie,Me.data)}}else{G?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ye,Ie,Le[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,st,Ye,Ie,Le[te]);for(let oe=0;oe<Y.length;oe++){let ce=Y[oe];G?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe+1,0,0,Ye,Ie,ce.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,oe+1,st,Ye,Ie,ce.image[te])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ue.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function de(P,E,j,ae,ue,ie){let De=r.convert(j.format,j.colorSpace),be=r.convert(j.type),Ee=M(j.internalFormat,De,be,j.colorSpace),Je=n.get(E),re=n.get(j);if(re.__renderTarget=E,!Je.__hasExternalTextures){let Le=Math.max(1,E.width>>ie),We=Math.max(1,E.height>>ie);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ie,Ee,Le,We,E.depth,0,De,be,null):t.texImage2D(ue,ie,Ee,Le,We,0,De,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ue,re.__webglTexture,0,Re(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ue,re.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(P,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ae=E.depthTexture,ue=ae&&ae.isDepthTexture?ae.type:null,ie=x(E.stencilBuffer,ue),De=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=Re(E);ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ie,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{let ae=E.textures;for(let ue=0;ue<ae.length;ue++){let ie=ae[ue],De=r.convert(ie.format,ie.colorSpace),be=r.convert(ie.type),Ee=M(ie.internalFormat,De,be,ie.colorSpace),Je=Re(E);j&&ke(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Ee,E.width,E.height):ke(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(E.depthTexture);ae.__renderTarget=E,(!ae.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);let ue=ae.__webglTexture,ie=Re(E);if(E.depthTexture.format===br)ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Cr)ke(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function N(P){let E=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",ue)};ae.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Te(E.__webglFramebuffer,P)}else if(j){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),le(E.__webglDepthbuffer[ae],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),le(E.__webglDepthbuffer,P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(P,E,j){let ae=n.get(P);E!==void 0&&de(ae.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&N(P)}function ve(P){let E=P.texture,j=n.get(P),ae=n.get(E);P.addEventListener("dispose",T);let ue=P.textures,ie=P.isWebGLCubeRenderTarget===!0,De=ue.length>1;if(De||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),ie){j.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[be]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)j.__webglFramebuffer[be][Ee]=i.createFramebuffer()}else j.__webglFramebuffer[be]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)j.__webglFramebuffer[be]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(De)for(let be=0,Ee=ue.length;be<Ee;be++){let Je=n.get(ue[be]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ke(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){let Ee=ue[be];j.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[be]);let Je=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),Le=M(Ee.internalFormat,Je,re,Ee.colorSpace,P.isXRRenderTarget===!0),We=Re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Le,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,j.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),le(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ye(i.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)de(j.__webglFramebuffer[be][Ee],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ee);else de(j.__webglFramebuffer[be],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let be=0,Ee=ue.length;be<Ee;be++){let Je=ue[be],re=n.get(Je);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),ye(i.TEXTURE_2D,Je),de(j.__webglFramebuffer,P,Je,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),m(Je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),ye(be,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)de(j.__webglFramebuffer[Ee],P,E,i.COLOR_ATTACHMENT0,be,Ee);else de(j.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,be,0);m(E)&&p(be),t.unbindTexture()}P.depthBuffer&&N(P)}function pe(P){let E=P.textures;for(let j=0,ae=E.length;j<ae;j++){let ue=E[j];if(m(ue)){let ie=_(P),De=n.get(ue).__webglTexture;t.bindTexture(ie,De),p(ie),t.unbindTexture()}}}let Ce=[],B=[];function it(P){if(P.samples>0){if(ke(P)===!1){let E=P.textures,j=P.width,ae=P.height,ue=i.COLOR_BUFFER_BIT,ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),be=E.length>1;if(be)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let Je=n.get(E[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,j,ae,0,0,j,ae,ue,i.NEAREST),l===!0&&(Ce.length=0,B.length=0,Ce.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push(ie),B.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ee]);let Je=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Re(P){return Math.min(s.maxSamples,P.samples)}function ke(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ct(P,E){let j=P.colorSpace,ae=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==$t&&j!==us&&(ut.getTransfer(j)===bt?(ae!==Bn||ue!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=I,this.rebindTextures=he,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ke}function Jy(i,e){function t(n,s=us){let r,a=ut.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===_u)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yp)return i.BYTE;if(n===_p)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===yu)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===bp)return i.ALPHA;if(n===Sp)return i.RGB;if(n===Bn)return i.RGBA;if(n===wp)return i.LUMINANCE;if(n===Tp)return i.LUMINANCE_ALPHA;if(n===br)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===bu)return i.RED;if(n===Su)return i.RED_INTEGER;if(n===Ap)return i.RG;if(n===wu)return i.RG_INTEGER;if(n===Tu)return i.RGBA_INTEGER;if(n===nl||n===il||n===sl||n===rl)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vh||n===xh||n===yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vh||n===xh)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_h||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Rh||n===Ch||n===Lh||n===Ph||n===Ih||n===Dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_h)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Th)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ah)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===Uh||n===Nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ep||n===Fh||n===zh||n===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zh=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qy={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends ps{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new Kh,m=t.getContextAttributes(),p=null,_=null,M=[],x=[],R=new me,w=null,T=new Vt;T.viewport=new et;let A=new Vt;A.viewport=new et;let S=[T,A],y=new Zh,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=M[K];return fe===void 0&&(fe=new La,M[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=M[K];return fe===void 0&&(fe=new La,M[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=M[K];return fe===void 0&&(fe=new La,M[K]=fe),fe.getHandSpace()};function z(K){let fe=x.indexOf(K.inputSource);if(fe===-1)return;let de=M[fe];de!==void 0&&(de.update(K.inputSource,K.frame,c||a),de.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<M.length;K++){let fe=x[K];fe!==null&&(x[K]=null,M[K].disconnect(fe))}C=null,F=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ft(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,de=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Cr:br,de=m.stencil?Rr:Fi);let Te={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ft(f.textureWidth,f.textureHeight,{format:Bn,type:Ni,depthTexture:new Fr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(K){for(let fe=0;fe<K.removed.length;fe++){let de=K.removed[fe],le=x.indexOf(de);le>=0&&(x[le]=null,M[le].disconnect(de))}for(let fe=0;fe<K.added.length;fe++){let de=K.added[fe],le=x.indexOf(de);if(le===-1){for(let N=0;N<M.length;N++)if(N>=x.length){x.push(de),le=N;break}else if(x[N]===null){x[N]=de,le=N;break}if(le===-1)break}let Te=M[le];Te&&Te.connect(de)}}let k=new D,J=new D;function I(K,fe,de){k.setFromMatrixPosition(fe.matrixWorld),J.setFromMatrixPosition(de.matrixWorld);let le=k.distanceTo(J),Te=fe.projectionMatrix.elements,N=de.projectionMatrix.elements,he=Te[14]/(Te[10]-1),ve=Te[14]/(Te[10]+1),pe=(Te[9]+1)/Te[5],Ce=(Te[9]-1)/Te[5],B=(Te[8]-1)/Te[0],it=(N[8]+1)/N[0],Re=he*B,ke=he*it,Ne=le/(-B+it),ct=Ne*-B;if(fe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ct),K.translateZ(Ne),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Fe=he+Ne,P=ve+Ne,E=Re-ct,j=ke+(le-ct),ae=pe*ve/P*Fe,ue=Ce*ve/P*Fe;K.projectionMatrix.makePerspective(E,j,ae,ue,Fe,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function q(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let fe=K.near,de=K.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(de=v.depthFar)),y.near=A.near=T.near=fe,y.far=A.far=T.far=de,(C!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,F=y.far),T.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,y.layers.mask=T.layers.mask|A.layers.mask;let le=K.parent,Te=y.cameras;q(y,le);for(let N=0;N<Te.length;N++)q(Te[N],le);Te.length===2?I(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),H(K,y,le)};function H(K,fe,de){de===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ir*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ne=null;function ye(K,fe){if(h=fe.getViewerPose(c||a),g=fe,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let le=!1;de.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let N=0;N<de.length;N++){let he=de[N],ve=null;if(d!==null)ve=d.getViewport(he);else{let Ce=u.getViewSubImage(f,he);ve=Ce.viewport,N===0&&(e.setRenderTargetTextures(_,Ce.colorTexture,f.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(_))}let pe=S[N];pe===void 0&&(pe=new Vt,pe.layers.enable(N),pe.viewport=new et,S[N]=pe),pe.matrix.fromArray(he.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(he.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ve.x,ve.y,ve.width,ve.height),N===0&&(y.matrix.copy(pe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(pe)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let N=u.getDepthInformation(de[0]);N&&N.isValid&&N.texture&&v.init(e,N,s.renderState)}}for(let de=0;de<M.length;de++){let le=x[de],Te=M[de];le!==null&&Te!==void 0&&Te.update(le,fe,c||a)}ne&&ne(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Se=new Np;Se.setAnimationLoop(ye),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},ks=new sn,n_=new ze;function i_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Up(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,ks.copy(x),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(ks)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let x=M.program;n.uniformBlockBinding(_,x)}function c(_,M){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(_,R);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let M=u();_.__bindingPointIndex=M;let x=i.createBuffer(),R=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],x=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){let A=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,y=A.length;S<y;S++){let C=A[S];if(d(C,w,S,R)===!0){let F=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],O=0;for(let Z=0;Z<z.length;Z++){let k=z[Z],J=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,x,R){let w=_.value,T=M+"_"+x;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{let A=R[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return R[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(_){let M=_.uniforms,x=0,R=16;for(let T=0,A=M.length;T<A;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,C=S.length;y<C;y++){let F=S[y],z=Array.isArray(F.value)?F.value:[F.value];for(let O=0,Z=z.length;O<Z;O++){let k=z[O],J=v(k),I=x%R,q=I%J.boundary,H=I+q;x+=q,H!==0&&R-H<J.storage&&(x+=R-H),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=J.storage}}}let w=x%R;return w>0&&(x+=R-w),_.__size=x,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ml=class{constructor(e={}){let{canvas:t=cg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=gi,this.toneMappingExposure=1;let x=this,R=!1,w=0,T=0,A=null,S=-1,y=null,C=new et,F=new et,z=null,O=new xe(0),Z=0,k=t.width,J=t.height,I=1,q=null,H=null,ne=new et(0,0,k,J),ye=new et(0,0,k,J),Se=!1,K=new Hs,fe=!1,de=!1,le=new ze,Te=new ze,N=new D,he=new et,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Ce(){return A===null?I:1}let B=n;function it(L,W){return t.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ce,!1),B===null){let W="webgl2";if(B=it(W,L),B===null)throw it(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Re,ke,Ne,ct,Fe,P,E,j,ae,ue,ie,De,be,Ee,Je,re,Le,We,Ye,Ie,st,G,_e,U;function se(){Re=new _x(B),Re.init(),G=new Jy(B,Re),ke=new px(B,Re,e,G),Ne=new $y(B,Re),ke.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),ct=new Sx(B),Fe=new Fy,P=new Ky(B,Re,Ne,Fe,ke,G,ct),E=new gx(x),j=new yx(x),ae=new Lg(B),_e=new fx(B,ae),ue=new Mx(B,ae,ct,_e),ie=new Tx(B,ue,ae,ct),Ye=new wx(B,ke,P),re=new mx(Fe),De=new Ny(x,E,j,Re,ke,_e,re),be=new i_(x,Fe),Ee=new ky,Je=new Wy(Re),We=new ux(x,E,j,Ne,ie,d,l),Le=new Yy(x,ie,ke),U=new s_(B,ct,ke,Ne),Ie=new dx(B,Re,ct),st=new bx(B,Re,ct),ct.programs=De.programs,x.capabilities=ke,x.extensions=Re,x.properties=Fe,x.renderLists=Ee,x.shadowMap=Le,x.state=Ne,x.info=ct}se();let Y=new Jh(x,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=Re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(L){L!==void 0&&(I=L,this.setSize(k,J,!1))},this.getSize=function(L){return L.set(k,J)},this.setSize=function(L,W,Q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,J=W,t.width=Math.floor(L*I),t.height=Math.floor(W*I),Q===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(k*I,J*I).floor()},this.setDrawingBufferSize=function(L,W,Q){k=L,J=W,I=Q,t.width=Math.floor(L*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(ne)},this.setViewport=function(L,W,Q,ee){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,W,Q,ee),Ne.viewport(C.copy(ne).multiplyScalar(I).round())},this.getScissor=function(L){return L.copy(ye)},this.setScissor=function(L,W,Q,ee){L.isVector4?ye.set(L.x,L.y,L.z,L.w):ye.set(L,W,Q,ee),Ne.scissor(F.copy(ye).multiplyScalar(I).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(L){Ne.setScissorTest(Se=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){H=L},this.getClearColor=function(L){return L.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(L=!0,W=!0,Q=!0){let ee=0;if(L){let X=!1;if(A!==null){let ge=A.texture.format;X=ge===Tu||ge===wu||ge===Su}if(X){let ge=A.texture.type,Pe=ge===Ni||ge===Fi||ge===Na||ge===Rr||ge===_u||ge===Mu,Oe=We.getClearColor(),Be=We.getClearAlpha(),Ze=Oe.r,tt=Oe.g,Ve=Oe.b;Pe?(g[0]=Ze,g[1]=tt,g[2]=Ve,g[3]=Be,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=Ze,v[1]=tt,v[2]=Ve,v[3]=Be,B.clearBufferiv(B.COLOR,0,v))}else ee|=B.COLOR_BUFFER_BIT}W&&(ee|=B.DEPTH_BUFFER_BIT),Q&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ee.dispose(),Je.dispose(),Fe.dispose(),E.dispose(),j.dispose(),ie.dispose(),_e.dispose(),U.dispose(),De.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",fi),Y.removeEventListener("sessionend",Ps),Zn.stop()};function te(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let L=ct.autoReset,W=Le.enabled,Q=Le.autoUpdate,ee=Le.needsUpdate,X=Le.type;se(),ct.autoReset=L,Le.enabled=W,Le.autoUpdate=Q,Le.needsUpdate=ee,Le.type=X}function ce(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Me(L){let W=L.target;W.removeEventListener("dispose",Me),Qe(W)}function Qe(L){It(L),Fe.remove(L)}function It(L){let W=Fe.get(L).programs;W!==void 0&&(W.forEach(function(Q){De.releaseProgram(Q)}),L.isShaderMaterial&&De.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Q,ee,X,ge){W===null&&(W=ve);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,Oe=wo(L,W,Q,ee,X);Ne.setMaterial(ee,Pe);let Be=Q.index,Ze=1;if(ee.wireframe===!0){if(Be=ue.getWireframeAttribute(Q),Be===void 0)return;Ze=2}let tt=Q.drawRange,Ve=Q.attributes.position,pt=tt.start*Ze,Tt=(tt.start+tt.count)*Ze;ge!==null&&(pt=Math.max(pt,ge.start*Ze),Tt=Math.min(Tt,(ge.start+ge.count)*Ze)),Be!==null?(pt=Math.max(pt,0),Tt=Math.min(Tt,Be.count)):Ve!=null&&(pt=Math.max(pt,0),Tt=Math.min(Tt,Ve.count));let Et=Tt-pt;if(Et<0||Et===1/0)return;_e.setup(X,ee,Oe,Q,Be);let vn,yt=Ie;if(Be!==null&&(vn=ae.get(Be),yt=st,yt.setIndex(vn)),X.isMesh)ee.wireframe===!0?(Ne.setLineWidth(ee.wireframeLinewidth*Ce()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),Ne.setLineWidth(He*Ce()),X.isLineSegments?yt.setMode(B.LINES):X.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else X.isPoints?yt.setMode(B.POINTS):X.isSprite&&yt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)yt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,wi=X._multiDrawCounts,_t=X._multiDrawCount,Jn=Be?ae.get(Be).bytesPerElement:1,Qs=Fe.get(ee).currentProgram.getUniforms();for(let Rn=0;Rn<_t;Rn++)Qs.setValue(B,"_gl_DrawID",Rn),yt.render(He[Rn]/Jn,wi[Rn])}else if(X.isInstancedMesh)yt.renderInstances(pt,Et,X.count);else if(Q.isInstancedBufferGeometry){let He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,wi=Math.min(Q.instanceCount,He);yt.renderInstances(pt,Et,wi)}else yt.render(pt,Et)};function ot(L,W,Q){L.transparent===!0&&L.side===vt&&L.forceSinglePass===!1?(L.side=en,L.needsUpdate=!0,En(L,W,Q),L.side=yn,L.needsUpdate=!0,En(L,W,Q),L.side=vt):En(L,W,Q)}this.compile=function(L,W,Q=null){Q===null&&(Q=L),p=Je.get(Q),p.init(W),M.push(p),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),L!==Q&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let ee=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Pe=0;Pe<ge.length;Pe++){let Oe=ge[Pe];ot(Oe,Q,X),ee.add(Oe)}else ot(ge,Q,X),ee.add(ge)}),M.pop(),p=null,ee},this.compileAsync=function(L,W,Q=null){let ee=this.compile(L,W,Q);return new Promise(X=>{function ge(){if(ee.forEach(function(Pe){Fe.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){X(L);return}setTimeout(ge,10)}Re.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ot=null;function Tn(L){Ot&&Ot(L)}function fi(){Zn.stop()}function Ps(){Zn.start()}let Zn=new Np;Zn.setAnimationLoop(Tn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(L){Ot=L,Y.setAnimationLoop(L),L===null?Zn.stop():Zn.start()},Y.addEventListener("sessionstart",fi),Y.addEventListener("sessionend",Ps),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(W),W=Y.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,W,A),p=Je.get(L,M.length),p.init(W),M.push(p),Te.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),K.setFromProjectionMatrix(Te),de=this.localClippingEnabled,fe=re.init(this.clippingPlanes,de),m=Ee.get(L,_.length),m.init(),_.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ge=x.xr.getDepthSensingMesh();ge!==null&&ha(ge,W,-1/0,x.sortObjects)}ha(L,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(q,H),pe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,pe&&We.addToRenderList(m,L),this.info.render.frame++,fe===!0&&re.beginShadows();let Q=p.state.shadowsArray;Le.render(Q,L,W),fe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let ge=W.cameras;if(X.length>0)for(let Pe=0,Oe=ge.length;Pe<Oe;Pe++){let Be=ge[Pe];An(ee,X,L,Be)}pe&&We.render(L);for(let Pe=0,Oe=ge.length;Pe<Oe;Pe++){let Be=ge[Pe];ua(m,L,Be,Be.viewport)}}else X.length>0&&An(ee,X,L,W),pe&&We.render(L),ua(m,L,W);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(x,L,W),_e.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],fe===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ha(L,W,Q,ee){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||K.intersectsSprite(L)){ee&&he.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Te);let Pe=ie.update(L),Oe=L.material;Oe.visible&&m.push(L,Pe,Oe,Q,he.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||K.intersectsObject(L))){let Pe=ie.update(L),Oe=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),he.copy(L.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),he.copy(Pe.boundingSphere.center)),he.applyMatrix4(L.matrixWorld).applyMatrix4(Te)),Array.isArray(Oe)){let Be=Pe.groups;for(let Ze=0,tt=Be.length;Ze<tt;Ze++){let Ve=Be[Ze],pt=Oe[Ve.materialIndex];pt&&pt.visible&&m.push(L,Pe,pt,Q,he.z,Ve)}}else Oe.visible&&m.push(L,Pe,Oe,Q,he.z,null)}}let ge=L.children;for(let Pe=0,Oe=ge.length;Pe<Oe;Pe++)ha(ge[Pe],W,Q,ee)}function ua(L,W,Q,ee){let X=L.opaque,ge=L.transmissive,Pe=L.transparent;p.setupLightsView(Q),fe===!0&&re.setGlobalState(x.clippingPlanes,Q),ee&&Ne.viewport(C.copy(ee)),X.length>0&&hn(X,W,Q),ge.length>0&&hn(ge,W,Q),Pe.length>0&&hn(Pe,W,Q),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function An(L,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Ft(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?mn:Ni,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ee.id],Pe=ee.viewport||C;ge.setSize(Pe.z,Pe.w);let Oe=x.getRenderTarget();x.setRenderTarget(ge),x.getClearColor(O),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),pe&&We.render(Q);let Be=x.toneMapping;x.toneMapping=gi;let Ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),fe===!0&&re.setGlobalState(x.clippingPlanes,ee),hn(L,Q,ee),P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge),Re.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ve=0,pt=W.length;Ve<pt;Ve++){let Tt=W[Ve],Et=Tt.object,vn=Tt.geometry,yt=Tt.material,He=Tt.group;if(yt.side===vt&&Et.layers.test(ee.layers)){let wi=yt.side;yt.side=en,yt.needsUpdate=!0,Kn(Et,Q,ee,vn,yt,He),yt.side=wi,yt.needsUpdate=!0,tt=!0}}tt===!0&&(P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge))}x.setRenderTarget(Oe),x.setClearColor(O,Z),Ze!==void 0&&(ee.viewport=Ze),x.toneMapping=Be}function hn(L,W,Q){let ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ge=L.length;X<ge;X++){let Pe=L[X],Oe=Pe.object,Be=Pe.geometry,Ze=ee===null?Pe.material:ee,tt=Pe.group;Oe.layers.test(Q.layers)&&Kn(Oe,W,Q,Be,Ze,tt)}}function Kn(L,W,Q,ee,X,ge){L.onBeforeRender(x,W,Q,ee,X,ge),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(x,W,Q,ee,L,ge),X.transparent===!0&&X.side===vt&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,x.renderBufferDirect(Q,W,ee,X,L,ge),X.side=yn,X.needsUpdate=!0,x.renderBufferDirect(Q,W,ee,X,L,ge),X.side=vt):x.renderBufferDirect(Q,W,ee,X,L,ge),L.onAfterRender(x,W,Q,ee,X,ge)}function En(L,W,Q){W.isScene!==!0&&(W=ve);let ee=Fe.get(L),X=p.state.lights,ge=p.state.shadowsArray,Pe=X.state.version,Oe=De.getParameters(L,X.state,ge,W,Q),Be=De.getProgramCacheKey(Oe),Ze=ee.programs;ee.environment=L.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(L.isMeshStandardMaterial?j:E).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",Me),Ze=new Map,ee.programs=Ze);let tt=Ze.get(Be);if(tt!==void 0){if(ee.currentProgram===tt&&ee.lightsStateVersion===Pe)return So(L,Oe),tt}else Oe.uniforms=De.getUniforms(L),L.onBeforeCompile(Oe,x),tt=De.acquireProgram(Oe,Be),Ze.set(Be,tt),ee.uniforms=Oe.uniforms;let Ve=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ve.clippingPlanes=re.uniform),So(L,Oe),ee.needsLights=Is(L),ee.lightsStateVersion=Pe,ee.needsLights&&(Ve.ambientLightColor.value=X.state.ambient,Ve.lightProbe.value=X.state.probe,Ve.directionalLights.value=X.state.directional,Ve.directionalLightShadows.value=X.state.directionalShadow,Ve.spotLights.value=X.state.spot,Ve.spotLightShadows.value=X.state.spotShadow,Ve.rectAreaLights.value=X.state.rectArea,Ve.ltc_1.value=X.state.rectAreaLTC1,Ve.ltc_2.value=X.state.rectAreaLTC2,Ve.pointLights.value=X.state.point,Ve.pointLightShadows.value=X.state.pointShadow,Ve.hemisphereLights.value=X.state.hemi,Ve.directionalShadowMap.value=X.state.directionalShadowMap,Ve.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ve.spotShadowMap.value=X.state.spotShadowMap,Ve.spotLightMatrix.value=X.state.spotLightMatrix,Ve.spotLightMap.value=X.state.spotLightMap,Ve.pointShadowMap.value=X.state.pointShadowMap,Ve.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=tt,ee.uniformsList=null,tt}function Fn(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=wr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function So(L,W){let Q=Fe.get(L);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function wo(L,W,Q,ee,X){W.isScene!==!0&&(W=ve),P.resetTextureUnits();let ge=W.fog,Pe=ee.isMeshStandardMaterial?W.environment:null,Oe=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$t,Be=(ee.isMeshStandardMaterial?j:E).get(ee.envMap||Pe),Ze=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,tt=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ve=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,Tt=!!Q.morphAttributes.color,Et=gi;ee.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Et=x.toneMapping);let vn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yt=vn!==void 0?vn.length:0,He=Fe.get(ee),wi=p.state.lights;if(fe===!0&&(de===!0||L!==y)){let zn=L===y&&ee.id===S;re.setState(ee,L,zn)}let _t=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==wi.state.version||He.outputColorSpace!==Oe||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Be||ee.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==tt||He.morphTargets!==Ve||He.morphNormals!==pt||He.morphColors!==Tt||He.toneMapping!==Et||He.morphTargetsCount!==yt)&&(_t=!0):(_t=!0,He.__version=ee.version);let Jn=He.currentProgram;_t===!0&&(Jn=En(ee,W,X));let Qs=!1,Rn=!1,fa=!1,Rt=Jn.getUniforms(),di=He.uniforms;if(Ne.useProgram(Jn.program)&&(Qs=!0,Rn=!0,fa=!0),ee.id!==S&&(S=ee.id,Rn=!0),Qs||y!==L){Ne.buffers.depth.getReversed()?(le.copy(L.projectionMatrix),ug(le),fg(le),Rt.setValue(B,"projectionMatrix",le)):Rt.setValue(B,"projectionMatrix",L.projectionMatrix),Rt.setValue(B,"viewMatrix",L.matrixWorldInverse);let is=Rt.map.cameraPosition;is!==void 0&&is.setValue(B,N.setFromMatrixPosition(L.matrixWorld)),ke.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Rn=!0,fa=!0)}if(X.isSkinnedMesh){Rt.setOptional(B,X,"bindMatrix"),Rt.setOptional(B,X,"bindMatrixInverse");let zn=X.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Rt.setValue(B,"boneTexture",zn.boneTexture,P))}X.isBatchedMesh&&(Rt.setOptional(B,X,"batchingTexture"),Rt.setValue(B,"batchingTexture",X._matricesTexture,P),Rt.setOptional(B,X,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",X._indirectTexture,P),Rt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",X._colorsTexture,P));let da=Q.morphAttributes;if((da.position!==void 0||da.normal!==void 0||da.color!==void 0)&&Ye.update(X,Q,Jn),(Rn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Rt.setValue(B,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(di.envMap.value=Be,di.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(di.envMapIntensity.value=W.environmentIntensity),Rn&&(Rt.setValue(B,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&_c(di,fa),ge&&ee.fog===!0&&be.refreshFogUniforms(di,ge),be.refreshMaterialUniforms(di,ee,I,J,p.state.transmissionRenderTarget[L.id]),wr.upload(B,Fn(He),di,P)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(wr.upload(B,Fn(He),di,P),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Rt.setValue(B,"center",X.center),Rt.setValue(B,"modelViewMatrix",X.modelViewMatrix),Rt.setValue(B,"normalMatrix",X.normalMatrix),Rt.setValue(B,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let zn=ee.uniformsGroups;for(let is=0,ss=zn.length;is<ss;is++){let Xf=zn[is];U.update(Xf,Jn),U.bind(Xf,Jn)}}return Jn}function _c(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Is(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,W,Q){Fe.get(L.texture).__webglTexture=W,Fe.get(L.depthTexture).__webglTexture=Q;let ee=Fe.get(L);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let Q=Fe.get(L);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,Q=0){A=L,w=W,T=Q;let ee=!0,X=null,ge=!1,Pe=!1;if(L){let Be=Fe.get(L);if(Be.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(B.FRAMEBUFFER,null),ee=!1;else if(Be.__webglFramebuffer===void 0)P.setupRenderTarget(L);else if(Be.__hasExternalTextures)P.rebindTextures(L,Fe.get(L.texture).__webglTexture,Fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ve=L.depthTexture;if(Be.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(L.width!==Ve.image.width||L.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(L)}}let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let tt=Fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(tt[W])?X=tt[W][Q]:X=tt[W],ge=!0):L.samples>0&&P.useMultisampledRTT(L)===!1?X=Fe.get(L).__webglMultisampledFramebuffer:Array.isArray(tt)?X=tt[Q]:X=tt,C.copy(L.viewport),F.copy(L.scissor),z=L.scissorTest}else C.copy(ne).multiplyScalar(I).floor(),F.copy(ye).multiplyScalar(I).floor(),z=Se;if(Ne.bindFramebuffer(B.FRAMEBUFFER,X)&&ee&&Ne.drawBuffers(L,X),Ne.viewport(C),Ne.scissor(F),Ne.setScissorTest(z),ge){let Be=Fe.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Be.__webglTexture,Q)}else if(Pe){let Be=Fe.get(L.texture),Ze=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,Q||0,Ze)}S=-1},this.readRenderTargetPixels=function(L,W,Q,ee,X,ge,Pe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){Ne.bindFramebuffer(B.FRAMEBUFFER,Oe);try{let Be=L.texture,Ze=Be.format,tt=Be.type;if(!ke.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-ee&&Q>=0&&Q<=L.height-X&&B.readPixels(W,Q,ee,X,G.convert(Ze),G.convert(tt),ge)}finally{let Be=A!==null?Fe.get(A).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(L,W,Q,ee,X,ge,Pe){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){let Be=L.texture,Ze=Be.format,tt=Be.type;if(!ke.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-ee&&Q>=0&&Q<=L.height-X){Ne.bindFramebuffer(B.FRAMEBUFFER,Oe);let Ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(W,Q,ee,X,G.convert(Ze),G.convert(tt),0);let pt=A!==null?Fe.get(A).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,pt);let Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hg(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.deleteBuffer(Ve),B.deleteSync(Tt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,Q=0){L.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let ee=Math.pow(2,-Q),X=Math.floor(L.image.width*ee),ge=Math.floor(L.image.height*ee),Pe=W!==null?W.x:0,Oe=W!==null?W.y:0;P.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Pe,Oe,X,ge),Ne.unbindTexture()},this.copyTextureToTexture=function(L,W,Q=null,ee=null,X=0){L.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,L=arguments[1],W=arguments[2],X=arguments[3]||0,Q=null);let ge,Pe,Oe,Be,Ze,tt,Ve,pt,Tt,Et=L.isCompressedTexture?L.mipmaps[X]:L.image;Q!==null?(ge=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,Oe=Q.isBox3?Q.max.z-Q.min.z:1,Be=Q.min.x,Ze=Q.min.y,tt=Q.isBox3?Q.min.z:0):(ge=Et.width,Pe=Et.height,Oe=Et.depth||1,Be=0,Ze=0,tt=0),ee!==null?(Ve=ee.x,pt=ee.y,Tt=ee.z):(Ve=0,pt=0,Tt=0);let vn=G.convert(W.format),yt=G.convert(W.type),He;W.isData3DTexture?(P.setTexture3D(W,0),He=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),He=B.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),He=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let wi=B.getParameter(B.UNPACK_ROW_LENGTH),_t=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=B.getParameter(B.UNPACK_SKIP_PIXELS),Qs=B.getParameter(B.UNPACK_SKIP_ROWS),Rn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(B.UNPACK_SKIP_IMAGES,tt);let fa=L.isDataArrayTexture||L.isData3DTexture,Rt=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let di=Fe.get(L),da=Fe.get(W),zn=Fe.get(di.__renderTarget),is=Fe.get(da.__renderTarget);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let ss=0;ss<Oe;ss++)fa&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(L).__webglTexture,X,tt+ss),L.isDepthTexture?(Rt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(W).__webglTexture,X,Tt+ss),B.blitFramebuffer(Be,Ze,ge,Pe,Ve,pt,ge,Pe,B.DEPTH_BUFFER_BIT,B.NEAREST)):Rt?B.copyTexSubImage3D(He,X,Ve,pt,Tt+ss,Be,Ze,ge,Pe):B.copyTexSubImage2D(He,X,Ve,pt,Tt+ss,Be,Ze,ge,Pe);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rt?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(He,X,Ve,pt,Tt,ge,Pe,Oe,vn,yt,Et.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(He,X,Ve,pt,Tt,ge,Pe,Oe,vn,Et.data):B.texSubImage3D(He,X,Ve,pt,Tt,ge,Pe,Oe,vn,yt,Et):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,X,Ve,pt,ge,Pe,vn,yt,Et.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,X,Ve,pt,Et.width,Et.height,vn,Et.data):B.texSubImage2D(B.TEXTURE_2D,X,Ve,pt,ge,Pe,vn,yt,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,wi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Rn),X===0&&W.generateMipmaps&&B.generateMipmap(He),Ne.unbindTexture()},this.copyTextureToTexture3D=function(L,W,Q=null,ee=null,X=0){return L.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,L=arguments[2],W=arguments[3],X=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,Q,ee,X)},this.initRenderTarget=function(L){Fe.get(L).__webglFramebuffer===void 0&&P.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),Ne.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,Ne.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}},gl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vl=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new D,Gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends _n{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,xa=new D,mr=new D,gr=new D,vr=new me,ya=new me,Bp=new ze,qo=new D,_a=new D,Xo=new D,Yd=new me,jc=new me,jd=new me,Va=class extends St{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Gs(n,3,0,!1)),pr.setAttribute("uv",new Gs(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yo(qo.set(-.5,-.5,0),gr,a,mr,s,r),Yo(_a.set(.5,-.5,0),gr,a,mr,s,r),Yo(Xo.set(.5,.5,0),gr,a,mr,s,r),Yd.set(0,0),jc.set(1,0),jd.set(1,1);let o=e.ray.intersectTriangle(qo,_a,Xo,!1,xa);if(o===null&&(Yo(_a.set(-.5,.5,0),gr,a,mr,s,r),jc.set(0,1),o=e.ray.intersectTriangle(qo,Xo,_a,!1,xa),o===null))return;let l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:fs.getInterpolation(xa,qo,_a,Xo,Yd,jc,jd,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yo(i,e,t,n,s,r){vr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*vr.x-s*vr.y,ya.y=s*vr.x+r*vr.y):ya.copy(vr),i.copy(e),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(Bp)}var $d=new D,Zd=new et,Kd=new et,r_=new D,Jd=new ze,jo=new D,$c=new nn,Qd=new ze,Zc=new Dr,Ws=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(s),e.ray.intersectsSphere($c)!==!1&&(Qd.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(Qd),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===F0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zd.fromBufferAttribute(s.attributes.skinIndex,e),Kd.fromBufferAttribute(s.attributes.skinWeight,e),$d.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Kd.getComponent(r);if(a!==0){let o=Zd.getComponent(r);Jd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(r_.copy($d).applyMatrix4(Jd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,h=Wt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new ze,a_=new ze,xl=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:a_;ep.multiplyMatrices(o,t[r]),ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Or(t,e,e,Bn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Vn=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new ze,tp=new ze,$o=[],np=new tn,o_=new ze,Ma=new $e,ba=new nn,zi=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),np.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),ba.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),tp.multiplyMatrices(n,xr),Ma.matrixWorld=tp,Ma.raycast(e,$o);for(let a=0,o=$o.length;a<o;a++){let l=$o[a];l.instanceId=r,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,bu,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ga=class extends _n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new D,_l=new D,ip=new ze,Sa=new Dr,Zo=new nn,Kc=new D,sp=new D,Br=class extends St{constructor(e=new xt,t=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yl.distanceTo(_l);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;ip.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),M=Ko(this,e,Sa,l,p,_);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=Ko(this,e,Sa,l,v,m);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=Ko(this,e,Sa,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Ko(this,e,Sa,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),t.distanceSqToSegment(yl,_l,Kc,sp)>n)return;Kc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kc);if(!(l<e.near||l>e.far))return{distance:l,point:sp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rp=new D,ap=new D,Ml=class extends Br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rp.fromBufferAttribute(t,s),ap.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rp.distanceTo(ap);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bl=class extends Br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gs=class extends _n{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},op=new ze,Qh=new Dr,Jo=new nn,Qo=new D,ki=class extends St{constructor(e=new xt,t=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;op.copy(s).invert(),Qh.copy(e.ray).applyMatrix4(op);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Qo.fromBufferAttribute(u,m),lp(Qo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Qo.fromBufferAttribute(u,g),lp(Qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lp(i,e,t,n,s,r,a){let o=Qh.distanceSqToPoint(i);if(o<t){let l=new D;Qh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vr=class extends Gt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],a=[],o=new D,l=new ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Sl=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eu=class extends Sl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var el=new D,Jc=new Cu,Qc=new Cu,eh=new Cu,Wa=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),c=el);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Jc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Jc.calc(l),Qc.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function l_(i,e){let t=1-i;return t*t*e}function c_(i,e){return 2*(1-i)*i*e}function h_(i,e){return i*i*e}function Pa(i,e,t,n){return l_(i,e)+c_(i,t)+h_(i,n)}function u_(i,e){let t=1-i;return t*t*t*e}function f_(i,e){let t=1-i;return 3*t*t*i*e}function d_(i,e){return 3*(1-i)*i*i*e}function p_(i,e){return i*i*i*e}function Ia(i,e,t,n,s){return u_(i,e)+f_(i,t)+d_(i,n)+p_(i,s)}var tu=class extends si{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends si{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,s.x,r.x,a.x,o.x),Ia(e,s.y,r.y,a.y,o.y),Ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},iu=class extends si{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends si{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends si{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends si{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(e,s.x,r.x,a.x),Pa(e,s.y,r.y,a.y),Pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cp(o,l.x,c.x,h.x,u.x),cp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},m_=Object.freeze({__proto__:null,ArcCurve:eu,CatmullRomCurve3:Wa,CubicBezierCurve:tu,CubicBezierCurve3:nu,EllipseCurve:Sl,LineCurve:iu,LineCurve3:su,QuadraticBezierCurve:ru,QuadraticBezierCurve3:wl,SplineCurve:au});var Hr=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vs=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function _(){let x=new D,R=new D,w=0,T=(t-e)/n;for(let A=0;A<=r;A++){let S=[],y=A/r,C=y*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,O=z*l+o,Z=Math.sin(O),k=Math.cos(O);R.x=C*Z,R.y=-y*n+m,R.z=C*k,u.push(R.x,R.y,R.z),x.set(Z,T,k).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-y),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let y=v[S][A],C=v[S+1][A],F=v[S+1][A+1],z=v[S][A+1];(e>0||S!==0)&&(h.push(y,C,z),w+=3),(t>0||S!==r-1)&&(h.push(C,F,z),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){let R=g,w=new me,T=new D,A=0,S=x===!0?e:t,y=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let C=g;for(let F=0;F<=s;F++){let O=F/s*l+o,Z=Math.cos(O),k=Math.sin(O);T.x=S*k,T.y=m*y,T.z=S*Z,u.push(T.x,T.y,T.z),f.push(0,y,0),w.x=Z*.5+.5,w.y=k*.5*y+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let z=R+F,O=C+F;x===!0?h.push(O,O+1,z):h.push(O+1,O,z),A+=3}c.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qa=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new D,x=new D,R=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],x),d(t[w+2],R),l(M,x,R,_)}function l(_,M,x,R){let w=R+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let S=_.clone().lerp(x,A/w),y=M.clone().lerp(x,A/w),C=w-A;for(let F=0;F<=C;F++)F===0&&A===w?T[A][F]=S:T[A][F]=S.clone().lerp(y,F/C)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){let y=Math.floor(S/2);S%2===0?(f(T[A][y+1]),f(T[A+1][y]),f(T[A][y])):(f(T[A][y+1]),f(T[A+1][y+1]),f(T[A+1][y]))}}function c(_){let M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let x=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(x,1-R)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],x=a[_+2],R=a[_+4],w=Math.max(M,x,R),T=Math.min(M,x,R);w>.9&&T<.1&&(M<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let x=_*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let _=new D,M=new D,x=new D,R=new D,w=new me,T=new me,A=new me;for(let S=0,y=0;S<r.length;S+=9,y+=6){_.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),R.copy(_).add(M).add(x).divideScalar(3);let C=m(R);v(w,y+0,_,C),v(T,y+2,M,C),v(A,y+4,x,C)}}function v(_,M,x,R){R<0&&_.x===1&&(a[M]=_.x-1),x.x===0&&x.z===0&&(a[M]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Tl=class i extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gr=class i extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Al=class i extends qa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qs=class i extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,g=new me;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,x=_+n+1,R=_+n+2,w=_+1;o.push(M,x,w),o.push(x,R,w)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wr=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],x=h[p][_],R=h[p+1][_],w=h[p+1][_+1];(p!==0||a>0)&&d.push(M,x,w),(p!==n-1||l<Math.PI)&&d.push(x,R,w)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var El=class i extends xt{constructor(e=new wl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new me,h=new D,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),p()}function m(M){h=e.getPointAt(M/t,h);let x=a.normals[M],R=a.binormals[M];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);l.x=S*x.x+A*R.x,l.y=S*x.y+A*R.y,l.z=S*x.z+A*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let R=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),T=(s+1)*M+x,A=(s+1)*(M-1)+x;g.push(R,w,A),g.push(w,T,A)}}function _(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new m_[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pn=class extends _n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends pn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function tl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function g_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function v_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Vp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ou=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kf,endingEnd:Kf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jf:r=e,o=2*t-n;break;case Qf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:a=e,l=2*n-t;break;case Qf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+_*a[c+R]+M*a[l+R]+x*a[u+R];return r}},lu=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},cu=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&g_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Pr;var ys=class extends Hn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Lr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Hn{};Rl.prototype.ValueTypeName="color";var Oi=class extends Hn{};Oi.prototype.ValueTypeName="number";var hu=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bi=class extends Hn{InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Hn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Lr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Hn{};Vi.prototype.ValueTypeName="vector";var Cl=class{constructor(e="",t=-1,n=[],s=z0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(y_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=v_(l);l=hp(l,1,h),c=hp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];Vp(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let M=f[g];m.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new Oi(".morphTargetInfluence["+v+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Vi,d+".position",f,"pos",s),n(Bi,d+".quaternion",f,"rot",s),n(Vi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function x_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return Rl;case"quaternion":return Bi;case"bool":case"boolean":return ys;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x_(i.type);if(i.times===void 0){let t=[],n=[];Vp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ds={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},uu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},__=new uu,Hi=class{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},fu=class extends Error{constructor(e,t){super(e),this.response=t}},Xa=class extends Hi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:M,value:x})=>{if(M)p.close();else{v+=x.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,T=h.length;w<T;w++){let A=h[w];A.onProgress&&A.onProgress(R)}p.enqueue(x),_()}},M=>{p.error(M)})}}});return new Response(m)}else throw new fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ds.add(e,c);let h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var du=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Fa("img");function l(){h(),ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ll=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new du(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ya=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var th=new ze,up=new D,fp=new D,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;up.setFromMatrixPosition(e.matrixWorld),t.position.copy(up),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pu=class extends ja{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pl=class extends Ya{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dp=new ze,wa=new D,nh=new D,mu=class extends ja{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(wa),nh.copy(n.position),nh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nh),n.updateMatrixWorld(),s.makeTranslation(-wa.x,-wa.y,-wa.z),dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp)}},Gi=class extends Ya{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gu=class extends ja{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qr=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Il=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ds.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(e,l),r.manager.itemStart(e)}};var Dl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pp(){return performance.now()}var Lu="\\[\\]\\.:\\/",M_=new RegExp("["+Lu+"]","g"),Pu="[^"+Lu+"]",b_="[^"+Lu.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",Pu),w_=/(WCOD+)?/.source.replace("WCOD",b_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),A_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),E_=new RegExp("^"+S_+w_+T_+A_+"$"),R_=["material","materials","bones","map"],vu=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=vu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Iu(i,e){if(e===Rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$a||e===Nl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$a)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wn=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=bs.extractUrlBase(e);a=bs.resolveURL(c,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xp){try{a[ht.KHR_BINARY_GLTF]=new ef(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new zu;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new tf(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new nf;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new sf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function C_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fu=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$t);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ms(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gi(h),c.distance=u;break;case"spot":c=new Pl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},zu=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let s=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(o,o)}return Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],$t),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Zu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ku=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ju=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Qu=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new ze,m=new D,p=new Ct,_=new D(1,1,1),M=new zi(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),M.setMatrixAt(x,v.compose(m,p,_));for(let x in l)if(x==="_COLOR_0"){let R=l[x];M.instanceColor=new Vn(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Xp="glTF",Za=12,Hp={JSON:1313821514,BIN:5130562},ef=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Za,r=new DataView(e,Za),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Hp.JSON){let c=new Uint8Array(e,Za+a,o);this.content=n.decode(c)}else if(l===Hp.BIN){let c=Za+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=af[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=af[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=jr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},o,c,$t,f)})})}},nf=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sf=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},kl=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,_=1-m,M=p-f+u;for(let x=0;x!==o;x++){let R=a[v+x+o],w=a[v+x+l]*h,T=a[g+x+o],A=a[g+x]*h;r[x]=_*R+M*w+m*T+p*A}return r}},L_=new Ct,rf=class extends kl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return L_.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:Wt,9729:Kt,9984:xu,9985:Ea,9986:yr,9987:xn},Wp={33071:On,33648:Ua,10497:vi},Du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},P_={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Lr},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yn})),i.DefaultMaterial}function Ys(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function U_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function N_(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nu(t.attributes):e=i.indices+":"+Nu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Nu(i.targets[n]);return e}function Nu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var z_=new ze,lf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new C_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ll(this.options.manager):this.textureLoader=new Il(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ys(r,o,s),Wi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Du[s.type],o=jr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ft(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Du[s.type],c=jr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(_);M||(v=new c(o,p*d,s.count*d/h),M=new zr(v,d/h),t.cache.add(_,M)),m=new Gs(M,l,f%d/h,g)}else o===null?v=new c(s.count*l):v=new c(o,f,s.count*l),m=new ft(v,l,g);if(s.sparse!==void 0){let p=Du.SCALAR,_=jr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,R=new _(a[1],M,s.sparse.count*p),w=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=R.length;T<A;T++){let S=R[T];if(m.setX(S,w[T*l]),l>=2&&m.setY(S,w[T*l+1]),l>=3&&m.setZ(S,w[T*l+2]),l>=4&&m.setW(S,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Gp[f.magFilter]||Kt,h.minFilter=Gp[f.minFilter]||xn,h.wrapS=Wp[f.wrapS]||vi,h.wrapT=Wp[f.wrapT]||vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Gt(v);m.needsUpdate=!0,f(m)}),t.load(bs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Wi(u,a),u.userData.mimeType=a.mimeType||F_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new gs,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ga,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let u=s[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],$t),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vt);let h=r.alphaMode||Uu.OPAQUE;if(h===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Dt){let u=r.emissiveFactor;o.emissive=new xe().setRGB(u[0],u[1],u[2],$t)}return r.emissiveTexture!==void 0&&a!==Dt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ys(s,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return qp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=N_(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qp(new xt,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?I_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=a[d],p,_=c[d];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ws(v,_):new $e(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gn.TRIANGLE_STRIP?p.geometry=Iu(p.geometry,Nl):m.mode===Gn.TRIANGLE_FAN&&(p.geometry=Iu(p.geometry,$a));else if(m.mode===Gn.LINES)p=new Ml(v,_);else if(m.mode===Gn.LINE_STRIP)p=new Br(v,_);else if(m.mode===Gn.LINE_LOOP)p=new bl(v,_);else if(m.mode===Gn.POINTS)p=new ki(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&U_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wi(p,r),m.extensions&&Ys(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ys(s,u[0],r),u[0];let f=new Pt;r.extensions&&Ys(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Pp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xl(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,M=f.length;_<M;_++){let x=f[_],R=d[_],w=g[_],T=v[_],A=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,R,w,T,A);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new Cl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,z_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ha:c.length>1?h=new Pt:c.length===1?h=c[0]:h=new St,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Wi(h,r),r.extensions&&Ys(n,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Pt;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&Ys(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof _n||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ss[r.path]===Ss.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Ss[r.path]){case Ss.weights:c=Oi;break;case Ss.rotation:c=Bi;break;case Ss.position:case Ss.scale:c=Vi;break;default:n.itemSize===1?c=Oi:c=Vi;break}let h=s.interpolation!==void 0?P_[s.interpolation]:Pr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=of(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bi?rf:kl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function k_(i,e,t){let n=e.attributes,s=new tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=of(jr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=of(jr[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function qp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=af[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Wi(i,e),k_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?D_(i,e.targets,t):i})}var Ol={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},O_=new ms(-1,1,1,-1,0,1),cf=class extends xt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},B_=new cf,ws=class{constructor(e){this._mesh=new $e(B_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var js=class extends qi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xr.clone(e.uniforms),this.material=new rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ws(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ka=class extends qi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bl=class extends qi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new js(Ol),this.copyPass.material.blending=mi,this.clock=new Dl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(a instanceof Ka?n=!0:a instanceof Bl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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
			
		}`};var jp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $r=class i extends qi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(r,a,{type:mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ft(r,a,{type:mn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ft(r,a,{type:mn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=jp;this.highPassUniforms=Xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ol;this.copyUniforms=Xr.clone(h.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Nt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xe,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$r.BlurDirectionX=new me(1,0);$r.BlurDirectionY=new me(0,1);var Ja=(i,e,t)=>new D(i,e,t),zt=(i,e)=>i+Math.random()*(e-i),qn=i=>new me(i,i),$p=[["rouille_a.jpg",.4],["rouille_n.jpg",.55],["rouille_r.jpg",.55],["tissu_n.jpg",.6],["tissu_r.jpg",.35]],Zp=[["roche_a.jpg",.76],["roche_n.jpg",1.9],["roche_r.jpg",.36]],ri={sanct:{n:"Sanctuaire",d:"Nef en ruine, braises et brume",ciel:"ciel.jpg",lm:"sol_lm.jpg",cg:[1.35,.62],files:[["arena.glb",8],["ciel.jpg",.2],["sol_lm.jpg",.1],["pierre_a.jpg",.9],["pierre_n.jpg",3.4],["pierre_r.jpg",.4],["dalle_a.jpg",.9],["dalle_n.jpg",2.6],["dalle_r.jpg",.4],["kit.glb",.15],...$p],fog:[.052,.066,.08,.021],key:[1,.84,.66,3.9],rim:[.8,.9,1,7],rim2:[1,.88,.74,2.1],vA:[.8,.9,1],vM:[.075,.09,.105],hal:[1,.43,.15],env:1.5,dust:1,vent:0,br:[[-3.1,6.6],[6.4,2.2],[-6.3,1.2]],mist:[.085,.1,.112]},mont:{n:"Col gel\xE9",d:"Lac de glace sous le blizzard",ciel:"mont_ciel.jpg",lm:"mont_lm.jpg",ind:.62,cg:[1.45,.3],files:[["mont.glb",4.2],["mont_ciel.jpg",.12],["mont_lm.jpg",.05],["glace_a.jpg",1.27],["glace_n.jpg",1.07],["glace_r.jpg",.33],...Zp,...$p],amb:"vent",fog:[.06,.084,.115,.022],key:[.8,.89,1,1.9],rim:[.7,.87,1,6.5],rim2:[1,.6,.32,2.6],vA:[.2,.28,.38],vM:[.07,.098,.132],hal:[1,.43,.15],env:.95,dust:0,vent:1,br:[[-4.3,6.5],[7.2,2.7],[-7.7,1.5]],fl:[[-6.598,6.347,4.144,-.073,-.062,.995],[5.998,6.621,4.518,-.045,-.062,.997],[-9.733,.567,3.526,.044,-.062,.997],[10.1,-.83,3.709,.025,-.058,.998],[-2.57,10.808,4.337,.007,.002,1]],mist:[.085,.115,.15]},champi:{n:"For\xEAt des myconides",d:"Caverne aux champignons lumineux",ciel:"champi_ciel.jpg",lm:"champi_lm.jpg",ind:1.35,cg:[1.12,.85],files:[["champi.glb",9.1],["champi_ciel.jpg",.15],["champi_lm.jpg",.05],["humus_a.jpg",.8],["humus_n.jpg",2],["humus_r.jpg",.38],...Zp],amb:"grotte",fog:[.016,.05,.072,.024],key:[.72,.86,1,2.1],rim:[.42,.88,1,7],rim2:[.8,.56,1,1.9],vA:[.24,.62,.74],vM:[.03,.085,.115],hal:[.1,.5,1],env:1.4,dust:0,vent:0,pl0:1,ch:[[-.69,17.86,6.04,0,6.4],[16.56,14.46,9.03,0,3.6],[-14.17,15.68,9.62,3,3.4],[-9.32,9.73,5.63,1,2.9],[-15.05,5.75,6.85,0,2.8],[7.18,12.06,4.78,3,2.7],[12.77,5.72,5.89,1,2.4],[-11.53,-5.23,3.97,0,2],[8.95,6.94,3.87,0,1.9],[-10.48,2.25,4.28,3,1.9],[12.02,-.99,3.73,1,1.7],[10.55,-7.55,2.74,3,1.5],[3.09,13.7,3.66,0,1.5],[-6.06,8.09,3.02,0,1.45],[-10.07,-9.72,2.2,1,1.3],[-3.9,12.06,2.67,2,1.15],[4.26,9.99,2.57,1,1.05]],my:[[0,-6.28,6.36,.27,.65,.93],[2,-3.96,6.47,.02,.5,.94],[1,-3.47,8.01,.41,.19,1],[0,4.52,7.88,.26,-.31,1.1],[2,5.25,6.62,.06,-.54,.96],[0,7.1,6.23,.39,-.83,.97],[0,-8.79,3.63,.13,1.02,.93],[1,8.96,3.58,.19,-1.33,1.13],[0,-10.77,-.63,.33,1.79,1.1],[2,-9.82,1.2,.05,1.6,.95],[0,10.12,-.51,.35,4.57,1.06],[0,-1.49,9.92,.39,.27,1.11],[2,1.95,10.08,.18,-0,.92],[0,-8.84,6.33,.61,1,1.07],[2,9.66,5.92,.41,-1.02,.94],[0,3.6,9.27,.59,-.38,.92]],mist:[.03,.09,.13]}},Zr=[[.05,.5,1],[.42,.13,1],[1,.36,.06],[.05,1,.5]],V_=()=>new dn(1,1),Hl=(i,e)=>{let t=new qr,n=V_();t.index=n.index,t.attributes.position=n.attributes.position,t.attributes.uv=n.attributes.uv;let s=new Float32Array(i*4);for(let r=0;r<i;r++)s.set(e(r),r*4);return t.setAttribute("s",new Vn(s,4)),t.instanceCount=i,t},Kp=async(i,e)=>{let t=(await new Wn().parseAsync(await i[e].arrayBuffer(),"")).scene,n={};return t.updateMatrixWorld(!0),t.traverse(s=>{s.isMesh&&(n[s.name.split(".")[0]]=s)}),[t,n]},H_=i=>{let e=i.geometry.clone(),t=Ja();for(let n of["position","normal"]){let s=e.attributes[n],r=new Float32Array(s.count*3);for(let a=0;a<s.count;a++)t.fromBufferAttribute(s,a),n=="position"?t.applyMatrix4(i.matrixWorld):t.transformDirection(i.matrixWorld),r.set([t.x,t.y,t.z],a*3);e.setAttribute(n,new ft(r,3))}return e};async function Jp(i,e,t,n){let[s,r,a,o,l,c,h,u,f,d,g]=await Promise.all([t("glace_a.jpg",1),t("glace_n.jpg"),t("glace_r.jpg"),t("roche_a.jpg",1),t("roche_n.jpg"),t("roche_r.jpg"),t("rouille_a.jpg",1),t("rouille_n.jpg"),t("rouille_r.jpg"),t("tissu_n.jpg"),t("tissu_r.jpg")]),[v,m]=await Kp(e,"mont.glb"),p={neige:i.stat({color:14674162,normalMap:l,roughness:.82,metalness:0,normalScale:qn(.22),neige:2}),roche:i.stat({map:o,normalMap:l,roughnessMap:c,aoMap:c,metalness:0,normalScale:qn(1.2),neige:1}),glace:i.stat({color:8369356,normalMap:r,normalScale:qn(.35),roughness:.16,metalness:0,glace:1,envMapIntensity:1.5}),os:i.stat({color:11050892,normalMap:l,normalScale:qn(.6),roughness:.75,metalness:0,neige:.8}),fer:i.stat({map:h,color:11577504,normalMap:u,roughnessMap:f,metalnessMap:f,aoMap:f,roughness:1,metalness:1,neige:.6}),floor:i.stat({map:s,normalMap:r,roughnessMap:a,metalness:0,normalScale:qn(.7),envMapIntensity:1.3},"glace")};for(let k in m){let J=m[k];J.material=p[k],J.receiveShadow=!0,J.castShadow=k!="floor"&&k!="neige"}i.deco.add(v),i.arena=v;let _=i.cloth();{let k=[],J=[],I=[],q=[],H=[];n.fl.forEach(([Se,K,fe,de,le,Te],N)=>{let he=Ja(Se,fe,-K),ve=Ja(de,Te,-le).normalize(),pe=26,Ce=7,B=k.length/3;for(let it=0;it<=pe;it++)for(let Re=0;Re<=Ce;Re++){let ke=he.clone().addScaledVector(ve,-Re/Ce*.92);k.push(ke.x,ke.y,ke.z),J.push(Re/Ce*.86+.07,it/pe),q.push(.36,.4,.45),H.push(it/pe,N*2.1+Re*.11)}for(let it=0;it<pe;it++)for(let Re=0;Re<Ce;Re++){let ke=B+it*(Ce+1)+Re;I.push(ke,ke+1,ke+Ce+1,ke+1,ke+Ce+2,ke+Ce+1)}});let ne=new xt;ne.setAttribute("position",new lt(k,3)),ne.setAttribute("uv",new lt(J,2)),ne.setAttribute("color",new lt(q,3)),ne.setAttribute("fl",new lt(H,2)),ne.setAttribute("normal",new lt(k.map((Se,K)=>K%3==2?1:0),3)),ne.setIndex(I),d.repeat.set(2,5),g.repeat.set(2,5);let ye=new $e(ne,i.stat({map:_,normalMap:d,roughnessMap:g,normalScale:qn(.7),alphaTest:.5,roughness:1,side:vt,drap:1}));ye.frustumCulled=!1,ye.receiveShadow=!0,i.deco.add(ye),i.objs.push(_)}let M=i.U.w={value:Ja(5.4,-3.2,2.2)},x={uNT:i.NT,t:i.U.t,w:M,fc:{value:i.s.fog.color}},R=(k,J,I,q,H={})=>{let ne=new $e(k,new rt({transparent:!0,depthWrite:!1,side:vt,uniforms:{...x,...J},vertexShader:I,fragmentShader:q,...H}));return ne.frustumCulled=!1,ne.renderOrder=3,i.deco.add(ne),i.noRef.push(ne),ne};R(Hl(5200,k=>[Math.random(),Math.random(),Math.random(),Math.random()]),{},`attribute vec4 s;varying vec2 u;varying float a;uniform float t;uniform vec3 w;void main(){u=uv*2.-1.;vec3 B=vec3(24.,11.,24.);vec3 v=w*(.75+s.w*.6);vec3 p=s.xyz*B+v*t+vec3(sin(t*1.3+s.w*40.),cos(t*1.7+s.x*40.),sin(t*1.1+s.y*40.))*.35;vec3 f=vec3(-viewMatrix[0].z,-viewMatrix[1].z,-viewMatrix[2].z);vec3 o=cameraPosition+f*9.;o.y=max(o.y,3.8);p=mod(p-o+B*.5,B)-B*.5+o;
vec3 d=normalize(v),c=normalize(cameraPosition-p),r=normalize(cross(d,c));float D=distance(cameraPosition,p),k=.009+.013*s.w*s.w,L=k*2.+length(v)*.016*(.6+s.w);p+=d*u.x*L+r*u.y*k;a=smoothstep(.5,2.2,D)*smoothstep(13.,8.,D)*(.35+.65*s.w)*smoothstep(-.02,.12,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec2 u;varying float a;void main(){float r=smoothstep(1.,.1,abs(u.y))*smoothstep(1.,.45,abs(u.x));gl_FragColor=vec4(vec3(.42,.52,.64),r*a*.8);}"),R(Hl(70,k=>[Math.random(),Math.random(),Math.random(),Math.random()]),{},"attribute vec4 s;varying vec2 u;varying float a;uniform float t;uniform vec3 w;void main(){u=uv*2.-1.;vec3 q=vec3(fract(s.x+t*(.30+.3*s.w)*.55),fract(s.y-t*(.18+.2*s.w)*.5+sin(t*.7+s.x*9.)*.03),s.z);vec4 p=vec4((q.x-.5)*4.6,(q.y-.5)*3.2,-1.6-q.z*1.9,1.);float k=.018+.040*s.w;p.xy+=vec2(u.x*1.5+u.y*.25,u.y-u.x*.4)*k;a=smoothstep(0.,.1,q.x)*smoothstep(1.,.9,q.x);gl_Position=projectionMatrix*p;}","varying vec2 u;varying float a;void main(){float r=dot(u,u);gl_FragColor=vec4(vec3(.40,.50,.62),smoothstep(1.,.2,r)*.12*a);}",{depthTest:!1}),R(Hl(620,k=>{let J=Math.random()*6.283,I=Math.sqrt(Math.random())*12;return[Math.cos(J)*I,Math.sin(J)*I,Math.random(),Math.random()]}),{},`attribute vec4 s;varying vec2 u;varying float a;uniform float t;void main(){u=uv*2.-1.;float T=1.15+s.w*.5,q=t/T+s.z,n=floor(q);q=fract(q);vec2 h=fract(sin(vec2(n*1.7+s.x*9.,n*2.3+s.y*7.))*437.5)*2.-1.;vec2 g=s.xy+h*1.6;vec3 p,d=vec3(.24,-1.,.10);float L;if(q<.42){float z=(.42-q)/.42;p=vec3(g.x-d.x*z*11.,z*11.,g.y-d.z*z*11.);L=.16;}else{float z=(q-.42)/.58,y=z<.62?4.*(z/.62)*(1.-z/.62)*(.20+.45*s.w):4.*((z-.62)/.38)*(1.-(z-.62)/.38)*.06;p=vec3(g.x+z*(.5+h.x*.5),y+.015,g.y+z*h.y*.6);d=vec3(0.,1.,0.);L=.014+.014*s.w;}
d=normalize(d);vec3 c=normalize(cameraPosition-p),r=normalize(cross(d,c));float k=.010+.010*s.w;p+=d*u.y*L+r*u.x*k;a=smoothstep(1.,.86,q)*(q<.42?.34:.95)*smoothstep(.8,2.5,distance(cameraPosition,p));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec2 u;varying float a;void main(){float r=max(abs(u.x),abs(u.y));gl_FragColor=vec4(vec3(.72,.86,.98),smoothstep(1.,.35,r)*a);}"),R(new Hr(16,48).rotateX(-Math.PI/2).translate(0,.035,0),{},"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec3 p;uniform float t;uniform sampler2D uNT;float ns(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return texture2D(uNT,(i+f+.5)/256.).r;}void main(){vec2 d=normalize(vec2(5.4,2.2)),q=vec2(dot(p.xz,d),dot(p.xz,vec2(-d.y,d.x)));q.y+=(ns(q*.35+vec2(-t*.7,0.))-.5)*1.6;float n=ns(vec2(q.x*.55-t*4.2,q.y*3.2))*.6+ns(vec2(q.x*1.3-t*6.5,q.y*8.))*.4,g=ns(vec2(q.x*.16-t*1.1,q.y*.22+t*.1));float a=smoothstep(.50,.86,n)*smoothstep(.35,.75,g)*smoothstep(16.,9.,length(p.xz));gl_FragColor=vec4(vec3(.26,.33,.42),a*.62);}").renderOrder=1;let w=9,T=new zi((()=>{let k=new vs(.16,0,1.5,6,3),J=k.attributes.position;for(let q=0;q<J.count;q++){let H=1+Math.sin(J.getX(q)*40+J.getY(q)*5)*.16;J.setX(q,J.getX(q)*H),J.setZ(q,J.getZ(q)/H)}k.translate(0,.75,0);let I=k.toNonIndexed();return I.computeVertexNormals(),I})(),new pn({color:4161436,roughness:.1,metalness:0,flatShading:!0,emissive:1458522,emissiveIntensity:.6,envMapIntensity:1.8}),w),A=new zi(new Al(1,0).scale(.55,1,.4),T.material,150),S=new St,y=new ze().makeScale(0,0,0);T.frustumCulled=A.frustumCulled=!1;for(let k=0;k<150;k++)A.setMatrixAt(k,y);let C=R(Hl(w,()=>[0,-50,0,0]),{},"attribute vec4 s;varying vec2 u;varying float a;void main(){u=vec2(uv.x*2.-1.,uv.y);vec3 d=normalize(vec3(-.24,1.,-.10)),p=s.xyz;vec3 r=normalize(cross(d,cameraPosition-p));p+=d*uv.y*7.*s.w+r*u.x*.11*s.w;a=s.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec2 u;varying float a;void main(){gl_FragColor=vec4(vec3(.5,.72,.9),smoothstep(1.,0.,abs(u.x))*(1.-u.y)*(1.-u.y)*.22*step(.01,a));}");i.deco.add(T,A),i.noRef.push(A);let F=Array.from({length:w},(k,J)=>({w:zt(0,12),k:0})),z=Array.from({length:150},()=>({l:0})),O=0,Z=k=>{let J,I;do J=zt(0,6.283),I=zt(6.8,19),k.x=Math.cos(J)*I,k.z=Math.sin(J)*I;while(k.z>3.5&&I<13||k.z>9);k.k=zt(.45,1.5)*(I>12?1.5:1),k.y=19,k.ry=zt(0,6)};i.vie.push(k=>{let J=i.U.t.value,I=.75+.45*Math.sin(J*.31)*Math.sin(J*.17+1)+.2*Math.sin(J*.9);M.value.set(5.6*(.55+I*.55),-3.1,2.2*(.6+I*.4));let q=C.geometry.attributes.s;F.forEach((H,ne)=>{if(H.w>0){H.w-=k,H.w<=0&&Z(H),T.setMatrixAt(ne,y),q.setXYZW(ne,0,-50,0,0);return}let ye=23;H.y-=ye*k;let Se=H.y,K=H.x-Se*.24,fe=H.z-Se*.1;if(Se<=-.05){let de=Math.hypot(H.x,H.z),le=Ja(H.x,.15,H.z);i.burst(le,10476799,12,3.2*H.k,1.6,9,.5),de<14&&i.puff(le,3,1.1*H.k);for(let Te=0;Te<9;Te++){let N=z[O++%150],he=zt(0,6.28);Object.assign(N,{l:1.5,x:H.x,y:.1,z:H.z,vx:Math.cos(he)*zt(.6,2.8),vy:zt(2,5)*Math.sqrt(H.k),vz:Math.sin(he)*zt(.6,2.8),s:zt(.03,.13)*H.k,r:zt(0,6),w:zt(-12,12)})}i.onGlace?.(Math.max(.12,1.15-de*.055)*Math.min(1,H.k)),de<9.5&&(i.shake=Math.max(i.shake,.012*H.k)),H.w=zt(5,15),T.setMatrixAt(ne,y),q.setXYZW(ne,0,-50,0,0);return}S.position.set(K,Se,fe),S.rotation.set(-.1,H.ry,-.236,"ZXY"),S.scale.set(H.k,H.k,H.k),S.updateMatrix(),T.setMatrixAt(ne,S.matrix),q.setXYZW(ne,K,Se+H.k,fe,H.k)}),T.instanceMatrix.needsUpdate=q.needsUpdate=!0,z.forEach((H,ne)=>{H.l<=0||(H.l-=k,H.vy-=10*k,H.x+=H.vx*k,H.y+=H.vy*k,H.z+=H.vz*k,H.y<.02&&(H.y=.02,H.vy*=-.3,H.vx*=.55,H.vz*=.55,H.w*=.4),S.position.set(H.x,H.y,H.z),S.rotation.set(H.r+=H.w*k,H.r*.7,0,"XYZ"),S.scale.setScalar(H.l<=0?0:H.s*Math.min(1,H.l*2.5)),S.updateMatrix(),A.setMatrixAt(ne,S.matrix))}),A.instanceMatrix.needsUpdate=!0})}async function Qp(i,e,t,n){let[s,r,a,o,l,c]=await Promise.all([t("humus_a.jpg",1),t("humus_n.jpg"),t("humus_r.jpg"),t("roche_a.jpg",1),t("roche_n.jpg"),t("roche_r.jpg")]),[h,u]=await Kp(e,"champi.glb"),f=T=>i.stat({color:16777215,normalMap:l,normalScale:qn(.18),roughness:.42,metalness:0,champ:1,...T}),d=T=>i.stat({color:9407120,normalMap:l,normalScale:qn(.55),roughness:.6,metalness:0,chair:1,...T}),g={terre:i.stat({map:s,normalMap:r,roughnessMap:a,aoMap:a,metalness:0,normalScale:qn(1.1)}),roche:i.stat({map:o,normalMap:l,roughnessMap:c,aoMap:c,metalness:0,normalScale:qn(1.3),mousse:1}),racine:i.stat({color:4864042,normalMap:l,normalScale:qn(1.2),roughness:.85,metalness:0,mousse:.6}),pied:d(),chap:f(),floor:i.stat({map:s,normalMap:r,roughnessMap:a,metalness:0,normalScale:qn(1),envMapIntensity:1.5},"terre")},v={};for(let T in u){let A=u[T];if(/^myc/.test(T)){v[T]=A;continue}A.material=g[T],A.receiveShadow=!0,A.castShadow=T!="floor"&&T!="terre"}Object.values(v).forEach(T=>T.removeFromParent()),i.deco.add(h),i.arena=h;let m=new St,p=d({myc:1}),_=f({myc:1}),M=new rt({uniforms:{t:i.U.t,uPu:i.U.pu},vertexShader:"uniform float t,uPu;varying float b;varying vec3 n;void main(){vec4 q=instanceMatrix*vec4(position,1.);float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7,h=position.y;float c=fract(t*.17+ph);b=smoothstep(0.,.012,c)*smoothstep(.045,.03,c);q.xz+=vec2(sin(t*.9+ph),cos(t*.7+ph*1.3))*.045*h*h;q.y+=abs(sin(t*8.5+ph))*uPu*.10;b=1.-b;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying float b;void main(){gl_FragColor=vec4(mix(vec3(.02),vec3(3.6,2.5,.75),b),1.);}"});for(let T=0;T<3;T++){let A=n.my.filter(S=>S[0]==T);for(let[S,y]of[["corps",p],["chap",_],["yeux",M]]){let C=v[`myc${T}_${S}`],F=i.lots(H_(C),y,A.map(([,z,O,Z,k,J])=>(m.position.set(z,Z,-O),m.rotation.set(0,k,0),m.scale.setScalar(J),m.updateMatrix(),m.matrix.clone())),C.userData.sec?.[0],4);F.children.forEach(z=>{z.castShadow=z.receiveShadow=S!="yeux"}),i.deco.add(F),S=="yeux"&&i.noRef.push(F)}}let x=(T,A,S)=>{let y=new xt,C=new Float32Array(T*3),F=new Float32Array(T*3),z=new Float32Array(T*2);for(let Z=0;Z<T;Z++){let[k,J,I]=A(Z);C.set(k,Z*3),F.set(J,Z*3),z.set(I,Z*2)}y.setAttribute("position",new ft(C,3)),y.setAttribute("c",new ft(F,3)),y.setAttribute("k",new ft(z,2));let O=new ki(y,new rt({transparent:!0,depthWrite:!1,blending:Nt,uniforms:{t:i.U.t,uPu:i.U.pu,px:i.U.px,fl:{value:S}},vertexShader:"attribute vec3 c;attribute vec2 k;uniform float t,uPu,px,fl;varying vec3 q;void main(){vec3 p=position;float s=k.y*6.283;if(fl>.5){vec3 B=vec3(26.,7.5,24.);p+=vec3(sin(t*.21+s)*1.4+t*.05,t*(.10+.16*k.y),cos(t*.17+s*2.)*1.4);p=mod(p,B)-vec3(13.,0.,15.);p.xz+=vec2(sin(t*.9+s*3.),cos(t*.8+s*5.))*.12;}else p.x+=sin(t*.5+position.x*3.)*.02*(12.-p.y);vec4 v=viewMatrix*vec4(p,1.);float D=-v.z;float w=.35+.65*pow(.5+.5*sin(t*(.6+k.y)+s*4.),2.);float e=fl>.5?smoothstep(0.,.5,p.y)*smoothstep(7.5,5.5,p.y):1.;q=c*w*e*(1.+uPu*1.5)*smoothstep(.4,1.6,D)*exp(-D*.05);gl_PointSize=min(26.,k.x*px/D);gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 q;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;gl_FragColor=vec4(q*(exp(-r*4.)*.9+exp(-r*30.)*2.2),1.);}"}));return O.frustumCulled=!1,O.renderOrder=3,i.deco.add(O),i.noRef.push(O),O},R=T=>Zr[[0,0,3,1,0,3,2,0][T%8]];x(950,T=>[[zt(0,26),zt(0,7.5),zt(0,24)],R(T).map(A=>A*.8+.14),[zt(.035,.085),Math.random()]],1);let w=[];for(let T=0;T<95;T++){let A=zt(0,6.28),S=zt(8.5,21),y=Math.cos(A)*S,C=Math.sin(A)*S;if(C>2&&S<13)continue;let F=zt(1.5,6),z=Math.random()>.3?0:3;for(let O=0;O<F;O+=.32)w.push([y,13.5-O,C,z])}x(w.length,T=>[[w[T][0]+zt(-.02,.02),w[T][1],w[T][2]+zt(-.02,.02)],Zr[w[T][3]].map(A=>A*.7+.06),[.05,Math.random()]],0)}var je=(i,e,t)=>new D(i,e,t),qe=(i,e)=>i+Math.random()*(e-i),G_=4,W_=".42",Ts={value:null};{let e=new Uint8Array(262144),t=9;for(let s=0;s<e.length;s++)e[s]=(t=t*16807%2147483647)%256;let n=Ts.value=new Or(e,256,256);n.wrapS=n.wrapT=vi,n.magFilter=Kt,n.minFilter=xn,n.generateMipmaps=!0,n.needsUpdate=!0}var Kr="uniform sampler2D uNT;float ns(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return texture2D(uNT,(i+f+.5)/256.).r;}float fb(vec2 q){return ns(q)*.55+ns(q*2.03+7.)*.3+ns(q*4.1+3.)*.15;}";Ke.shadowmap_pars_fragment=Ke.shadowmap_pars_fragment.replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,"float an=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec2 tx=vec2(shadowRadius*1.15)/shadowMapSize;shadow=0.;for(int k=0;k<6;k++){float rr=sqrt((float(k)+.5)/6.),ga=an+float(k)*2.3999632;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(ga),sin(ga))*rr*tx,shadowCoord.z);}shadow/=6.;");var nm=[["tuskhan.glb",11.6],["main.glb",1.16],["felipe.glb",6],["main_f.glb",.91],["lod_f.bin",.4],["lod.bin",.4],["anims.bin",.11],["karu.glb",3.6]],em={fl:[[.12,11.34,2.16],[-.17,11.03,2.12],[.42,10.65,2.15],[-1.2,10.68,2.22],[1.34,11.03,2.22],[-.3,10.83,2.23],[-.62,10.98,2.22],[.52,10.53,2.2],[-.03,10.94,2.12],[.8,10.94,2],[.41,10.62,2.29],[-.11,10.61,2.08],[-1.24,11.06,2.2],[-.21,10.88,2.29],[.67,11.15,2.09],[.67,11.02,2.03],[.8,11.04,2.19],[.63,10.56,2],[.35,10.67,2.02],[.54,10.65,2.23],[-.49,11.36,2],[.71,10.7,2.01],[1.1,10.99,2.02],[.9,11.17,2.15],[-.15,11.06,2.24],[-.62,11.3,2.27],[-2.6,9.56,.58],[-2.84,9.15,.46],[-2.11,9.33,.49],[-1.78,9.71,.49],[-1.79,9.25,.37],[-2.01,9.01,.36],[-2.61,9.54,.4],[-2.48,9.27,.27],[-2.25,9.53,.46],[-2.09,9.67,.26],[-2.9,9.48,.56],[-2.24,9.24,.44],[-1.84,9.59,.34],[-2.5,9.31,.31],[-3.01,9.27,.17],[2.86,9.41,.59],[2.67,9.02,.56],[1.82,9.07,.21],[3.07,9.48,.21],[2.87,9.57,.41],[1.82,9.39,.29],[2.84,9.11,.21],[2.59,9.53,.34],[2.74,9.33,.43],[2.34,9.32,.57],[2.39,9.01,.39],[2.46,9.48,.26],[2.75,9.05,.53],[2.14,9.57,.21],[2.32,9.07,.37],[7.47,-1.7,.31],[7.72,-.87,.12],[7.54,-.45,.18],[7.59,-.83,.29],[7.59,-1.92,.3],[7.8,-.16,.42],[7.61,-1.31,.21],[7.42,-2.02,.26],[7.67,-.3,.37],[-5.93,4.95,.35],[-5.5,5.54,.34],[-5.9,4.85,.4],[-5.79,4.93,.4],[-5.58,5.25,.41],[-5.57,5.38,.34],[-5.07,5.7,.24],[-4.91,5.81,.42],[-5.65,5.14,.27],[-7.48,-1.8,.37],[-7.54,-2.08,.18],[-7.53,-1.92,.27],[-7.44,-1.22,.41],[-7.61,-.65,.35],[-7.35,-1.84,.42],[-7.36,-1.51,.34],[-7.75,-.42,.29],[-7.61,-.24,.37],[6.99,3.28,.28],[6.95,3.03,.35],[7.12,3.25,.14],[7.59,1.72,.26],[7.34,2.73,.17],[7.65,1.61,.21],[7.62,1.77,.32],[7.12,3.21,.31],[7.2,2.54,.4]],br:[[-3.1,6.6],[6.4,2.2],[-6.3,1.2]]};async function im(i,e){let t=i.reduce((r,a)=>r+a[1],0)*1e6,n=0,s={};return await Promise.all(i.map(async([r])=>{let a=await fetch("./"+r);if(!a.ok)throw Error(r+" introuvable");let o=a.body?.getReader(),l;if(o){let c=[];for(;;){let{done:h,value:u}=await o.read();if(h)break;c.push(u),n+=u.length,e(Math.min(.99,n/t))}l=new Blob(c)}else l=await a.blob();s[r]=l})),s}var q_=i=>new Promise((e,t)=>{let n=URL.createObjectURL(i),s=new Image;s.onload=()=>{e(s),URL.revokeObjectURL(n)},s.onerror=()=>t(Error("image illisible")),s.src=n}),Qa={clair:{n:"Clair-obscur",lift:[-.014,-.004,.008],gam:[.98,1,1.03],gain:[1.02,1,.97],sat:.94,con:1.2,sh:[.84,1,1.13],hi:[1.05,1,.92]},cendre:{n:"Cendre",lift:[.004,.006,.01],gam:[1.03,1.03,1.04],gain:[.99,1,1.02],sat:.5,con:1.2,sh:[.95,1,1.06],hi:[1.03,1,.96]},braise:{n:"Braise",lift:[.01,-.004,-.012],gam:[1.06,.98,.92],gain:[1.14,.98,.82],sat:1.16,con:1.14,sh:[1.08,.94,.92],hi:[1.1,1,.82]},lune:{n:"Nuit froide",lift:[-.006,.002,.016],gam:[.95,1,1.08],gain:[.88,.98,1.12],sat:.82,con:1.15,sh:[.82,.98,1.2],hi:[1,1.01,1.02]}},tm=[{q:1,ref:640,vs:16,vd:3,ev:1,ms:0},{q:.75,ref:512,vs:14,vd:3,ev:1,ms:0},{q:.68,ref:384,vs:11,vd:3,ev:2,ms:0},{q:.55,ref:256,vs:9,vd:4,ev:2,ms:0},{q:.47,ref:0,vs:7,vd:4,ev:1,ms:0}],Gl=class{constructor(e){let t=this.r=new ml({canvas:e,antialias:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=mp,t.toneMapping=gi,t.outputColorSpace=$t;let n=this.s=new vl;n.fog=new gl(0,.021),n.fog.color.setRGB(.052,.066,.08),this.cam=new Vt(36,1,.1,200),n.add(this.cam),this.pos=je(-7,2.5,6),this.look=je(0,1.2,0),this.pT=this.pos.clone(),this.lT=this.look.clone(),this.k=3,this.shake=0,this.t=0,this.fx=[],this.U={t:{value:0},pu:{value:0},px:{value:900},w:{value:je(0,0,0)}},this.NT=Ts,this.vie=[],this.noRef=[],this.key=new Ms(new xe().setRGB(1,.84,.66),3.9),this.key.position.set(-8,14,9.4),this.key.castShadow=!0;let s=this.key.shadow;s.mapSize.set(2048,2048),s.camera.left=-11,s.camera.right=11,s.camera.bottom=-11,s.camera.top=11,s.camera.near=2,s.camera.far=40,s.bias=-4e-4,s.normalBias=.035,s.radius=3,n.add(this.key),this.rim=new Ms(new xe().setRGB(.8,.9,1),7),this.rim.position.set(1.2,15.2,-24),this.rim.target.position.set(.4,0,.6),this.rim.castShadow=!0;let r=this.rim.shadow;r.mapSize.set(1536,1536),r.camera.left=-14,r.camera.right=14,r.camera.bottom=-9,r.camera.top=11,r.camera.near=6,r.camera.far=48,r.bias=-6e-4,r.normalBias=.04,r.radius=2.5,n.add(this.rim.target),this.rim2=new Ms(new xe().setRGB(1,.88,.74),2.1),this.rim2.position.set(9,3,-3),n.add(this.rim2.target),n.add(this.rim,this.rim2),this.pt=new Gi(16742972,0,9,1.6),n.add(this.pt),this.lv=0,this.rad=0,this.radC=je(0,1.2,0),this.fk=0,this.rk=0,this.roll=0,this.fovT=0,this.opt={look:"clair",mb:1,bloom:1,vol:1,ref:1,exp:1,q:"0"},this.cp=new Vl(t,new Ft(4,4,{type:mn,depthBuffer:!1})),this.cp.addPass(this.scenePass()),this.bl=new $r(new me(256,256),.6,.82,1),this.cp.addPass(this.bl);let a=()=>({value:je(1,1,1)});this.fin=new js({uniforms:{tDiffuse:{value:null},t:this.U.t,red:{value:0},px:{value:new me},ex:{value:1},sat:{value:1},con:{value:1},lift:a(),gam:a(),gain:a(),sh:a(),hi:a()},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,red,ex,sat,con;uniform vec2 px;uniform vec3 lift,gam,gain,sh,hi;
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
vec3 s(vec2 p){return min(texture2D(tDiffuse,p).rgb,vec3(40.));}
void main(){vec2 d=u-.5;float r=dot(d,d);vec3 c=s(u);c.r=s(u-d*r*.006).r;c.b=s(u+d*r*.006).b;
vec3 b=(s(u+vec2(px.x,0.))+s(u-vec2(px.x,0.))+s(u+vec2(0.,px.y))+s(u-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+clamp(c-b,-.12,.12)*.4);
c*=ex;c*=1.-smoothstep(.12,.62,r)*.7;c=aces(c);
// \xE9talonnage, en espace perceptuel
c=mix(c*12.92,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));
c=pow(max(c*gain+lift*(1.-c),vec3(0.)),1./gam);c=clamp((c-.42)*con+.42-.012,0.,1.);
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*mix(sh,hi,smoothstep(.10,.72,l)),c,.25);l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=mix(c,c*vec3(1.12,.88,.84),red);
c+=(fract(sin(dot(u*vec2(913.,731.)+fract(t)*17.,vec2(12.9898,78.233)))*43758.5)-.5)*.026;gl_FragColor=vec4(c,1.);}`}),this.cp.addPass(this.fin),this.aa=new js(Yp),this.cp.addPass(this.aa),this.setLook(),this.dust(),this.pool(),this.trailInit(),this.fabrique(),addEventListener("resize",()=>this.size()),new ResizeObserver(()=>this.size()).observe(e),this.size()}tier(){return tm[this.lv]}setLook(){let e=Qa[this.opt.look]||Qa.clair,t=this.fin.uniforms;for(let n of["lift","gam","gain","sh","hi"])t[n].value.fromArray(e[n]);t.sat.value=e.sat,t.con.value=e.con,t.ex.value=1*this.opt.exp,this.bl.strength=.34*this.opt.bloom}size(){let e=this.r.domElement,t=e.clientWidth||1,n=e.clientHeight||1,s=this.tier(),r=Math.min(devicePixelRatio,2)*s.q;this.r.setPixelRatio(r),this.r.setSize(t,n,!1),this.cp.setPixelRatio(r),this.cp.setSize(t,n),this.bl.setSize(t*r/2,n*r/2);let a=Math.floor(t*r),o=Math.floor(n*r);this.fin.uniforms.px.value.set(1/a,1/o),this.aa.uniforms.resolution.value.set(1/a,1/o),this.cam.aspect=t/n,this.cam.updateProjectionMatrix(),this.w=t,this.h=n,this.U.px.value=o*1.54,this.rtS.samples!=s.ms&&(this.rtS.samples=s.ms,this.rtS.dispose()),this.rtS.setSize(a,o);let l=Math.ceil(a/s.vd),c=Math.ceil(o/s.vd);this.rtV.setSize(l,c),this.rtB.setSize(l,c),s.ref&&this.rtM.setSize(Math.round(s.ref*Math.min(2,t/n)),s.ref),this.vm.uniforms.ST.value=s.vs}scenePass(){let e={type:mn};this.rtS=new Ft(4,4,{...e,samples:4,depthTexture:new Fr(4,4,Fi)}),this.rtV=new Ft(4,4,{...e,depthBuffer:!1}),this.rtB=this.rtV.clone(),this.rtM=new Ft(4,4,{...e,generateMipmaps:!0,minFilter:xn}),this.mc=new Vt,this.refM={value:new ze},this.refK={value:0};let t="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";this.vm=new rt({depthTest:!1,depthWrite:!1,uniforms:{ST:{value:11},uNT:Ts,td:{value:this.rtS.depthTexture},ts:{value:null},sm:{value:new ze},ip:{value:new ze},cw:{value:new ze},cp:{value:je()},ld:{value:je()},t:this.U.t,red:{value:0},fp:{value:Array.from({length:4},()=>new et)},fc:{value:Array.from({length:4},()=>je(1,.43,.15))},vA:{value:je(.8,.9,1)},vM:{value:je(.075,.09,.105)},k:{value:1}},vertexShader:t,fragmentShader:`#include <packing>
varying vec2 u;uniform int ST;uniform sampler2D td,ts;uniform mat4 sm,ip,cw;uniform vec3 cp,ld;uniform float t,red,k;uniform vec4 fp[4];uniform vec3 fc[4],vA,vM;${Kr}
float n3(vec3 p){return ns(p.xz+vec2(p.y*.7,-p.y*.4));}
void main(){float z=texture2D(td,u).x;vec4 v=ip*vec4(u*2.-1.,z*2.-1.,1.);vec3 wp=(cw*vec4(v.xyz/v.w,1.)).xyz,rd=wp-cp;float D=length(rd);rd/=D;float L=min(D,30.);
float dt=L/float(ST),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float a=0.,m=0.;
float c=dot(rd,ld),g=.62,ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.24+.10;
for(int i=0;i<ST;i++){vec3 p=cp+rd*(float(i)+j)*dt;vec4 q=sm*vec4(p,1.);q.xyz/=q.w;float s=0.;if(all(greaterThan(q.xyz,vec3(0.)))&&all(lessThan(q.xyz,vec3(1.))))s=step(q.z-.0015,unpackRGBAToDepth(texture2D(ts,q.xy)));
float de=(.35+1.15*smoothstep(.25,.8,n3(p*.55+vec3(t*.10,-t*.04,t*.06))*.65+n3(p*1.5-vec3(t*.12,0.,0.))*.35))*(.55+.9*exp(-max(p.y,0.)*.28));a+=s*de*dt;m+=de*dt*exp(-max(p.y,0.)*.55);}
vec3 o=mix(vA,vec3(1.,.30,.20),red)*a*ph*.0165;o+=mix(vM,vec3(.12,.035,.025),red)*m*.017;
// halo des feux : int\xE9grale exacte de 1/d\xB2 le long du rayon
for(int i=0;i<4;i++){vec3 w=fp[i].xyz-cp;float b=dot(w,rd),h=sqrt(max(dot(w,w)-b*b,.012));o+=fc[i]*fp[i].w*(atan((D-b)/h)+atan(b/h))/h*.00115;}
gl_FragColor=vec4(o*k,D);}`}),this.bm=new rt({depthTest:!1,depthWrite:!1,uniforms:{m:{value:null},p:{value:new me}},vertexShader:t,fragmentShader:"varying vec2 u;uniform sampler2D m;uniform vec2 p;void main(){vec4 c=texture2D(m,u);vec3 s=vec3(0.);float w=0.;for(int i=-4;i<5;i++){vec4 q=texture2D(m,u+p*float(i));float k=exp(-float(i*i)*.11)*max(.001,1.-abs(q.a-c.a)*1.2/(1.+c.a*.12));s+=q.rgb*k;w+=k;}gl_FragColor=vec4(s/w,c.a);}"}),this.cm=new rt({depthTest:!1,depthWrite:!1,uniforms:{a:{value:this.rtS.texture},b:{value:this.rtV.texture},td:{value:this.rtS.depthTexture},ip:this.vm.uniforms.ip,cw:this.vm.uniforms.cw,pv:{value:new ze},p:{value:new me},ac:{value:[new et,new et]},ad:{value:[je(),je()]},sh:{value:0},rb:{value:new D(.5,.5,0)}},vertexShader:t,fragmentShader:`varying vec2 u;uniform sampler2D a,b,td;uniform mat4 ip,cw,pv;uniform vec2 p;uniform vec4 ac[2];uniform vec3 ad[2],rb;uniform float sh;
void main(){float z=texture2D(td,u).x;vec4 v=ip*vec4(u*2.-1.,z*2.-1.,1.);vec3 vp=v.xyz/v.w;float D=length(vp);vec3 s=vec3(0.);float w=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 o=vec2(x,y);vec4 q=texture2D(b,u+o*p);float k=exp(-dot(o,o)*.6)/(.02+abs(q.a-D)/(1.+D*.1));s+=q.rgb*k;w+=k;}
// vitesse de chaque pixel : cam\xE9ra + d\xE9placement des combattants, puis flou le long de cette vitesse
vec3 wp=(cw*vec4(vp,1.)).xyz;float m=0.;for(int i=0;i<2;i++){float k=ac[i].w*(1.-smoothstep(1.0,1.5,length(wp.xz-ac[i].xy)))*smoothstep(.03,.12,wp.y);wp-=ad[i]*k;m=max(m,k);}
vec4 q=pv*vec4(wp,1.);vec2 ve=(u-(q.xy/q.w*.5+.5))*sh;vec2 rd=(u-rb.xy)*rb.z*(1.-m*.85);ve+=rd;float l=length(ve);ve*=min(l,.05)/max(l,1e-5);
vec3 c=min(texture2D(a,u).rgb,vec3(60.));if(l>.0012){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;float n=1.;for(int i=-4;i<5;i++){if(i==0)continue;vec2 o=ve*(float(i)+j)/8.;c+=min(texture2D(a,u+o).rgb,vec3(30.));n+=1.;}c/=n;}
gl_FragColor=vec4(c+s/w,1.);}`}),this.fq=new ws(this.vm);let n=this,s=0;return{enabled:!0,needsSwap:!1,clear:!1,renderToScreen:!1,setSize(){},dispose(){},render(r,a,o){let l=n.tier();r.shadowMap.autoUpdate=!1,n.shadows(r),n.arena&&l.ref&&n.opt.ref>0?(s%l.ev==0&&n.mirror(r),n.refK.value=n.opt.ref):n.refK.value=0,s++,n.allege(0);let c=n.horsChamp(n.cam);r.setRenderTarget(n.rtS),r.clear(),r.render(n.s,n.cam),c.forEach(f=>f.visible=!0);let h=n.vm.uniforms,u=n.rim.shadow;if(u.map&&n.opt.vol>0){h.ts.value=u.map.texture,h.sm.value.copy(u.matrix),h.ip.value.copy(n.cam.projectionMatrixInverse),h.cw.value.copy(n.cam.matrixWorld),h.cp.value.setFromMatrixPosition(n.cam.matrixWorld),h.ld.value.copy(n.rim.position).sub(n.rim.target.position).normalize(),h.red.value=n.fin.uniforms.red.value,h.k.value=n.opt.vol,(n.bra||[]).forEach((d,g)=>h.fp.value[g].set(d.x,d.l.position.y,d.z,d.l.intensity*(d.h??1)));let f=(d,g)=>{n.fq.material=d,r.setRenderTarget(g),n.fq.render(r)};f(n.vm,n.rtV),n.bm.uniforms.m.value=n.rtV.texture,n.bm.uniforms.p.value.set(1/n.rtV.width,0),f(n.bm,n.rtB),n.bm.uniforms.m.value=n.rtB.texture,n.bm.uniforms.p.value.set(0,1/n.rtV.height),f(n.bm,n.rtV)}else r.setRenderTarget(n.rtV),r.clear();n.cm.uniforms.p.value.set(1/n.rtV.width,1/n.rtV.height);{let f=n.cm.uniforms,d=(n._vp||=new ze).multiplyMatrices(n.cam.projectionMatrix,n.cam.matrixWorldInverse);n.vm.uniforms.ip.value.copy(n.cam.projectionMatrixInverse),n.vm.uniforms.cw.value.copy(n.cam.matrixWorld),(!n._pv||n.cutF)&&(n._pv=d.clone(),n.cutF=!1),f.pv.value.copy(n._pv),f.sh.value=n.calm?0:n.opt.mb*.62*Math.min(1.6,.0167/Math.max(.006,n.rdt||.0167)),f.rb.value.z=n.calm?0:n.rad*n.opt.mb,n._pv.copy(d);for(let g=0;g<2;g++){let v=(n.fig||[])[g];if(!v||!v.userData.lod){f.ac.value[g].set(0,0,0,0);continue}let m=v.userData.pp||=v.position.clone();f.ad.value[g].copy(v.position).sub(m),f.ad.value[g].length()>.8&&f.ad.value[g].set(0,0,0),f.ac.value[g].set(v.position.x,v.position.z,0,1),m.copy(v.position)}}n.fq.material=n.cm,r.setRenderTarget(o),n.fq.render(r)}}}shadows(e){let t=[this.key,this.rim],n=this.fig||[];if(!this.arena)return;if(!this.stS){n.forEach(l=>l.visible=!1),e.shadowMap.needsUpdate=!0,e.setRenderTarget(this.rtV);let o=this.mc;o.position.set(0,-50,0),o.lookAt(0,-90,0),o.updateMatrixWorld(),e.render(this.s,o),n.forEach(l=>l.visible=!0),this.dm=new Ba({depthPacking:Au,side:vt}),this.dc=new rt({depthFunc:Da,uniforms:{m:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`#include <packing>
varying vec2 u;uniform sampler2D m;void main(){vec4 c=texture2D(m,u);gl_FragColor=c;gl_FragDepth=unpackRGBAToDepth(c);}`}),this.cc=new Dt,this.stS=t.map(l=>{let c=l.shadow.map,h=new Ft(c.width,c.height,{minFilter:Wt,magFilter:Wt,depthBuffer:!1});return this.dc.uniforms.m.value=c.texture,this.fq.material=this.dc,e.setRenderTarget(h),this.fq.render(e),l.shadow.camera.layers.set(1),h})}let s=this.s,r=s.background,a=e.autoClear;e.autoClear=!1,s.overrideMaterial=this.dm,this.lod(0),t.forEach((o,l)=>{this.dc.uniforms.m.value=this.stS[l].texture,this.fq.material=this.dc,e.setRenderTarget(o.shadow.map),this.fq.render(e),e.render(s,o.shadow.camera)}),this.lod(-1),s.overrideMaterial=null,e.autoClear=a}secteurs(){this.amas=[];let e=[];this.deco.updateMatrixWorld(!0),this.deco.traverse(t=>{t.isMesh&&t.userData.sec&&e.push(t)});for(let t of e){let n=t.position,s=t.scale.x,r=this.noRef.includes(t),a=t.parent;for(let o of t.userData.sec){let l=new xt,c=new tn(je(o[6],o[7],o[8]),je(o[9],o[10],o[11]));for(let u in t.geometry.attributes)l.setAttribute(u,t.geometry.attributes[u]);l.setIndex(t.geometry.index),l.setDrawRange(o[0],o[1]),l.boundingSphere=c.getBoundingSphere(new nn),l.boundingSphere.center.sub(n).divideScalar(s),l.boundingSphere.radius/=s;let h=new $e(l,t.material);h.position.copy(n),h.scale.copy(t.scale),h.castShadow=t.castShadow,h.receiveShadow=t.receiveShadow,h.name=t.name,a.add(h),r&&this.noRef.push(h),this.amas.push({g:l,b:c,q:o,lv:0})}t.removeFromParent()}this.deco.traverse(t=>{let n=t.userData.lot;n&&this.amas.push({g:t.geometry,b:n.b,q:n.s,lv:0})}),this.deco.updateMatrixWorld(!0)}lots(e,t,n,s,r=5){let a=new Pt,o=[],l=je(),c=je(),h=new Ct;e.computeBoundingSphere();for(let u of n)u.decompose(l,h,c),(o[Math.min(r-1,Math.floor((Math.atan2(l.z,l.x)+Math.PI)/6.2832*r))]||=[]).push(u);for(let u of o){if(!u)continue;let f=new xt;for(let g in e.attributes)f.setAttribute(g,e.attributes[g]);f.setIndex(e.index),s&&f.setDrawRange(s[0],s[1]),f.boundingSphere=e.boundingSphere.clone(),f.boundingSphere.radius+=.25;let d=new zi(f,t,u.length);if(u.forEach((g,v)=>d.setMatrixAt(v,g)),d.computeBoundingSphere(),s){e.computeBoundingBox();let g=new tn,v=new tn;for(let m of u)g.union(v.copy(e.boundingBox).applyMatrix4(m));d.userData.lot={s,b:g}}a.add(d)}return a}allege(e){let t=this.cam.position;for(let n of this.amas||[]){let s=n.q,r=e?2:n.lv=n.b.distanceToPoint(t)>(s[12]||11)+(n.lv?-.5:.5)?1:0;n.g.setDrawRange(s[r*2],s[r*2+1])}}horsChamp(e){let t=this._fr||=new Hs,n=this._fm||=new ze,s=this._fb||=new nn(je(),3);return t.setFromProjectionMatrix(n.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),(this.fig||[]).filter(r=>!r.visible||(s.center.copy(r.position),s.center.y+=1.5,t.intersectsSphere(s))?!1:(r.visible=!1,!0))}lod(e){for(let t of this.fig||[]){let n=t.userData.lod;n&&(n.mesh.geometry.setIndex(e<0?n.full:n.ix[e]),n.mesh.geometry.setDrawRange(0,n.open?n.sp[e+1]:1/0))}}setFig(e,t,n){let s=[...e,...t].map(r=>r.a.g);n&&s.push(n.g),this.fig=s;for(let r of s)r.userData.l1||(r.userData.l1=1,r.traverse(a=>{a.isMesh&&a.layers.enable(1)}))}mirror(e){let t=this.cam,n=this.mc,s=je().setFromMatrixPosition(t.matrixWorld),r=je(0,0,-1).applyQuaternion(t.quaternion),a=je(0,1,0).applyQuaternion(t.quaternion);n.position.set(s.x,-s.y,s.z),n.up.set(a.x,-a.y,a.z).negate(),n.up.set(-a.x,a.y,-a.z).negate(),n.up.set(a.x,-a.y,a.z),n.lookAt(s.x+r.x,-s.y-r.y,s.z+r.z),n.projectionMatrix.copy(t.projectionMatrix),n.projectionMatrixInverse.copy(t.projectionMatrixInverse),n.updateMatrixWorld(),this.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let o=this.noRef.filter(h=>h.visible);o.forEach(h=>h.visible=!1);let l=this.refK.value;this.refK.value=0,this.lod(1),this.allege(1),n.matrixWorldInverse.copy(n.matrixWorld).invert();let c=this.horsChamp(n);e.setRenderTarget(this.rtM),e.clear(),e.render(this.s,n),c.forEach(h=>h.visible=!0),this.lod(-1),o.forEach(h=>h.visible=!0),this.refK.value=l}tex(e,t,n=!0){let s=document.createElement("canvas");s.width=s.height=e,t(s.getContext("2d"),e);let r=new Vr(s);return n&&(r.colorSpace=Bt),r.anisotropy=8,r}stat({far:e,neige:t,glace:n,drap:s,champ:r,chair:a,mousse:o,myc:l,...c},h){let u=this.D?.pl0,f=h==="glace"||h==="terre",d=new pn({...c,vertexColors:!h});return d.onBeforeCompile=g=>{g.uniforms.uLM={value:this.lm},g.uniforms.uNT=Ts,g.uniforms.uT=this.U.t,g.uniforms.uRed=this.fin.uniforms.red,g.uniforms.uM={value:this.rtM.texture},g.uniforms.uMM=this.refM,g.uniforms.uMk=this.refK,g.uniforms.uPu=this.U.pu,g.uniforms.uW=this.U.w,g.uniforms.uSun={value:this.rim.position.clone().sub(this.rim.target.position).normalize()},g.uniforms.uSc={value:new D().setFromColor(this.rim.color)},g.uniforms.uH={value:Zr.map(m=>je(...m))},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;varying vec2 vU;uniform float uT,uPu;uniform vec3 uW;`+(s?"attribute vec2 fl;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv;`+(s?"vec3 wd=normalize(vec3(uW.x,-.9+.12*uW.x,uW.z));float wa=fl.x,wf=uT*(5.5+uW.x*.5)-wa*8.-fl.y;transformed+=wd*wa*2.35+normalize(vec3(-wd.z,0.,wd.x))*(sin(wf)+.45*sin(wf*1.9+1.3))*wa*.34+vec3(0.,sin(wf*.8+.6)*.20*wa,0.);":"")+`
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
`+(l?"float mp=instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7,mh=position.y;vec2 ms=vec2(sin(uT*.9+mp),cos(uT*.7+mp*1.3))*.045*mh*mh;float mj=abs(sin(uT*8.5+mp))*uPu*.10;transformed+=(inverse(mat3(instanceMatrix))*vec3(ms.x,mj,ms.y));wq.xyz+=vec3(ms.x,mj,ms.y);":"")+`
vWp=(modelMatrix*wq).xyz;`),s&&(g.vertexShader=g.vertexShader.replace("#include <beginnormal_vertex>","vec3 nd=normalize(vec3(uW.x,-.9,uW.z));float nf=uT*(5.5+uW.x*.5)-fl.x*8.-fl.y;vec3 objectNormal=normalize(vec3(-nd.z,.0,nd.x)+nd*(cos(nf)*.62+cos(nf*1.9+1.3)*.5)*min(1.,fl.x*2.));"));let v=Ke.lights_fragment_begin.replace("i < NUM_DIR_LIGHTS","i < 2").replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );"+(e?`
directLight.color*=.10;`:""));u&&(v=v.replace("i < NUM_POINT_LIGHTS","i < 1")),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;varying vec2 vU;uniform vec3 uSun,uSc,uH[4];uniform float uT,uPu;uniform sampler2D uLM,uM;uniform mat4 uMM;uniform float uRed,uMk;`+Kr).replace("#include <color_fragment>","float mac=fb(vWp.xz*.45+vWp.y*.37);diffuseColor.rgb*=.62+.76*mac;"+(h==="glace"?"vec3 vd=normalize(vWp-cameraPosition);vec2 pu=vMapUv+vd.xz/max(-vd.y,.22)*.030;vec3 dp=texture2D(map,pu*.83+.31).rgb;float cl=smoothstep(.62,.25,texture2D(roughnessMap,vRoughnessMapUv).g);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72+dp*dp*.55,cl);":"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
#ifdef USE_ROUGHNESSMAP
roughnessFactor=mix(.97,roughnessFactor,smoothstep(.45,.95,texelRoughness.r));
#endif
`+(h?(f?"float wt=smoothstep(.52,.16,texelRoughness.g);":"float wt=smoothstep(.47,.60,fb(vWp.xz*.36+4.))*smoothstep(.35,.8,texelRoughness.r);")+"float rW=mix(roughnessFactor,.10+roughnessFactor*.12,wt);roughnessFactor=rW;diffuseColor.rgb*=1.-.42*wt;":"")+"roughnessFactor=max(roughnessFactor,.24);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(h?"normal=normalize(mix(normal,nonPerturbedNormal,wt*.72));":"")+(t?`vec3 nW=inverseTransformDirection(normal,viewMatrix);float sn=${t>1?"1.":`smoothstep(.42,.74,nW.y+(mac-.5)*.55)*${t.toFixed(2)}`};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.57,.66)*(.82+.36*mac),sn);roughnessFactor=mix(roughnessFactor,.80,sn);metalnessFactor*=1.-sn;normal=normalize(mix(normal,nonPerturbedNormal,sn*.5));float gl=ns(vWp.xz*61.+vWp.y*47.);totalEmissiveRadiance+=vec3(.5,.7,1.)*sn*smoothstep(.965,1.,gl)*pow(ns(vWp.xz*23.+cameraPosition.xz*9.),6.)*2.2;`:"")+(n?"vec3 vw=normalize(cameraPosition-vWp),nW=inverseTransformDirection(normal,viewMatrix);float fr=pow(1.-abs(dot(vw,nW)),2.5),bl=pow(max(0.,dot(-vw,uSun)*.5+.5),3.);float ve=fb(vWp.xy*1.6+vWp.z*1.1),fi=smoothstep(.06,.0,abs(ns(vWp.xy*3.1+vWp.zz*2.3)-.5));vec3 gc=mix(vec3(.05,.22,.34),vec3(.42,.78,.95),ve);totalEmissiveRadiance+=gc*vColor.rgb*vColor.rgb*(.55+1.1*fr)*.9+uSc*gc*bl*(.10+.45*fr)*(.5+ve)+vec3(.5,.8,.95)*fi*.10*vColor.rgb;float sn=smoothstep(.55,.85,nW.y+(mac-.5)*.5)*.8;diffuseColor.rgb=mix(diffuseColor.rgb*(.55+.6*ve),vec3(.70,.78,.86),sn);roughnessFactor=mix(roughnessFactor,.8,sn);totalEmissiveRadiance*=1.-.7*sn;":"")+(o?`vec3 nW=inverseTransformDirection(normal,viewMatrix);float mo=smoothstep(.30,.72,nW.y+(mac-.5)*.9)*${o.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.075,.040)*(.6+.9*ns(vWp.xz*19.+vWp.y*13.)),mo);roughnessFactor=mix(roughnessFactor,.95,mo);`:"")+(a?"float fb1=ns(vec2(vU.x*42.,vU.y*3.))*.5+ns(vec2(vU.x*17.+3.,vWp.y*2.))*.5;diffuseColor.rgb*=.55+.75*fb1;totalEmissiveRadiance+=vColor.rgb*vColor.rgb*diffuseColor.rgb*.55;":"")+(r?`float hu=floor(vU.x),an=vU.x-hu,v=vU.y;vec3 hc=uH[int(hu+.01)];float pls=1.+.16*sin(uT*1.15+vWp.x*.6-vWp.z*.5)+uPu*.9;float ff=fwidth(an*52.);float gi=mix(.38+.62*pow(abs(sin(an*163.36)),1.6),.66,smoothstep(.25,.9,ff));
if(v>1.025){float w=(v-1.04)/.96;totalEmissiveRadiance+=hc*gi*mix(1.0,2.2,w)*1.9*pls*(.75+.5*ns(vec2(an*60.,w*3.)));diffuseColor.rgb=hc*.25+.10;}
else{float tt=fb(vWp.xz*2.1+vWp.y*1.3),sp=0.;{vec2 q=vec2(cos(an*6.545),sin(an*6.545))*v*(5.5+hu)+hu*7.,ci=floor(q-.5);for(int a=0;a<2;a++)for(int b=0;b<2;b++){vec2 c=ci+vec2(a,b);float h1=texture2D(uNT,(c+.5)/256.).r,h2=texture2D(uNT,(c+37.5)/256.).g;vec2 e=q-c-.5-(vec2(h1,h2)-.5)*.5;float rr=(.10+.22*h2*h2)*step(.28,h1);sp=max(sp,smoothstep(rr,rr*.72,length(e)+(tt-.5)*.16)*step(.05,rr));}sp*=smoothstep(1.,.86,v);}float rd=ns(vec2(an*90.,v*3.));diffuseColor.rgb=mix(mix(vec3(.10,.045,.070),hc*.16+.02,.45),hc*.30+.10,sp)*(.55+.8*tt)*(.75+.5*rd);roughnessFactor=mix(.34,.6,sp);
totalEmissiveRadiance+=hc*(pow(v,9.)*1.0*(.6+.8*rd)+sp*1.15*(.6+.8*tt)+.035)*pls;}`:"")).replace("#include <lights_fragment_begin>",v).replace("#include <lights_fragment_maps>",(h?"vec3 lm=texture2D(uLM,vec2(vWp.x/34.+.5,vWp.z/34.+.5)).rgb;":"vec3 lm=vColor.rgb;")+`lm=lm*lm*${G_}.;lm=mix(lm,lm*vec3(1.25,.62,.55),uRed);lm*=${(W_*(this.D?.ind||1)).toFixed(3)};irradiance+=lm*PI;
#if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*clamp(dot(lm,vec3(1.9)),.05,1.2);
${h?"if(uMk>0.){vec3 nw=inverseTransformDirection(normal,viewMatrix);vec4 q=uMM*vec4(vWp,1.);vec2 ruv=q.xy/q.w+nw.xz*vec2(.055,.09);float ro=rW;vec3 rf=min(textureLod(uM,clamp(ruv,.002,.998),ro*7.-1.2).rgb,vec3(14.));radiance=mix(radiance,rf*mix(2.4,4.6,wt),smoothstep(.86,.30,ro)*min(uMk,1.)*smoothstep(16.,9.,length(vWp.xz)))*mix(1.,max(uMk,1.),smoothstep(.86,.3,ro));}":""}
#endif`)},d.customProgramCacheKey=()=>["st",h,e,t,n,s,r,a,o,l,u,this.id].join(),d}async build(e,t){let n=ri[t],s=[],r=async(m,p)=>{let _=new Gt(await q_(e[m]));return s.push(_),_.flipY=!1,p&&(_.colorSpace=Bt),_.wrapS=_.wrapT=vi,_.anisotropy=8,_.needsUpdate=!0,_},[a,o]=await Promise.all([r(n.lm),r(n.ciel)]);this.enCours=!0,this.vide(),this.D=n,this.id=t;let l=this.s,c=this.deco=new Pt;l.add(c),this.objs=s,this.noRef=[this.d],this.vie=[],this.mists=[],this.lm=a,a.wrapS=a.wrapT=On,o.wrapT=On,o.generateMipmaps=!1,o.minFilter=Kt,l.fog.color.setRGB(...n.fog.slice(0,3)),l.fog.density=n.fog[3];for(let m of["key","rim","rim2"])this[m].color.setRGB(...n[m].slice(0,3)),this[m].intensity=n[m][3];let h=this.vm.uniforms;h.vA.value.set(...n.vA),h.vM.value.set(...n.vM),this.d.visible=!!n.dust,this.U.w.value=je(0,0,0),this.sky=new $e(new Wr(120,48,32),new rt({side:en,depthWrite:!1,fog:!1,uniforms:{m:{value:o},cg:{value:new me(...n.cg)},t:this.U.t,red:this.fin.uniforms.red},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform sampler2D m;uniform float red;uniform vec2 cg;void main(){vec3 d=normalize(p);float v=acos(d.y)/3.14159265;float u=atan(d.x,-d.z)/6.2831853+.5;vec3 c=textureLod(m,vec2(u,min(v/.6006,.999)),0.).rgb;c=c*c*2.2;c=pow(c,vec3(cg.x))*cg.y;c=mix(c,c*vec3(1.5,.42,.32),red);gl_FragColor=vec4(c,1.);}"})),c.add(this.sky),this.sky.frustumCulled=!1,this.bra=[],t=="sanct"?await this.sanct(e,r):t=="mont"?(await Jp(this,e,r,n),this.fires(n.br,[]),this.mist([[0,2,-19,44,9,.75,.03],[-18,2.5,0,34,9,.7,.035],[18,2.5,0,34,9,.7,.035],[0,4,-34,60,15,.8,.02],[1,.7,-6,16,1.8,.42,.12]])):(await Qp(this,e,r,n),this.lueurs(n.ch),this.mist([[0,2,-17,40,7,.62,.008],[-16,2,0,30,7,.6,.01],[16,2,0,30,7,.6,-.01],[0,4,-30,50,12,.7,-.006],[0,.5,-6,15,1.3,.5,.02]])),this.noRef.push(...this.mists),t!="champi"?this.arena.traverse(p=>{p.name.startsWith("floor")&&this.noRef.push(p)}):this.arena.traverse(m=>{m.name.startsWith("floor")&&this.noRef.push(m)}),this.secteurs();let u=new Oa(256,{type:mn,generateMipmaps:!0,minFilter:xn}),f=new ka(.3,200,u);f.position.set(0,1.7,0);let d=[this.fm,this.d,this.sp,this.tm,...this.noRef,...this.fig||[]].filter(m=>m?.visible&&!m.name?.startsWith("floor"));d.forEach(m=>m.visible=!1),l.environment=null,this.U.t.value||=1;let g=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,f.update(this.r,l),this.r.shadowMap.autoUpdate=g,d.forEach(m=>m.visible=!0);let v=new Nr(this.r);this.envRT=v.fromCubemap(u.texture),l.environment=this.envRT.texture,l.environmentIntensity=n.env,u.dispose(),v.dispose(),this.encombre(),this.neufs||this.chauffe(),this.enCours=!1,this.cutF=!0}encombre(){let a=this.occ=new Uint8Array(470400),o=je(),l=je(),c=je(),h=new ze;this.deco.updateMatrixWorld(!0);let u=(f,d,g)=>{let v=Math.floor((f+14)/.2),m=Math.floor((d-.3)/.2),p=Math.floor((g+14)/.2);v>=0&&p>=0&&m>=0&&v<140&&p<140&&m<24&&(a[(m*140+p)*140+v]=1)};this.deco.traverse(f=>{if(!f.isMesh||!f.visible||!f.geometry||[f.material].flat().some(M=>!M||M.transparent||M.depthWrite===!1||M.isShaderMaterial))return;let d=f.geometry.attributes.position,g=f.geometry.index,v=f.geometry.drawRange,m=v.start,p=Math.min(g?g.count:d.count,v.start+v.count),_=new Float32Array(d.count*3);for(let M=0,x=f.isInstancedMesh?f.count:1;M<x;M++){if(h.copy(f.matrixWorld),f.isInstancedMesh){let w=new ze;f.getMatrixAt(M,w),h.multiply(w)}let R=new Uint8Array(d.count);for(let w=m;w<p;w++){let T=g?g.getX(w):w;R[T]||(R[T]=1,o.fromBufferAttribute(d,T).applyMatrix4(h),_[T*3]=o.x,_[T*3+1]=o.y,_[T*3+2]=o.z)}for(let w=m;w<p;w+=3){let T=(g?g.getX(w):w)*3,A=(g?g.getX(w+1):w+1)*3,S=(g?g.getX(w+2):w+2)*3,y=_[T],C=_[A],F=_[S],z=_[T+2],O=_[A+2],Z=_[S+2],k=_[T+1],J=_[A+1],I=_[S+1];if(Math.max(k,J,I)<.3||Math.min(k,J,I)>.3+24*.2||Math.min(y,C,F)>14||Math.max(y,C,F)<-14||Math.min(z,O,Z)>14||Math.max(z,O,Z)<-14)continue;let q=Math.min(60,Math.ceil(Math.max(Math.hypot(C-y,J-k,O-z),Math.hypot(F-y,I-k,Z-z),Math.hypot(F-C,I-J,Z-O))/(.2*.8)))||1;for(let H=0;H<=q;H++)for(let ne=0;ne<=q-H;ne++){let ye=H/q,Se=ne/q,K=1-ye-Se;u(y*K+C*ye+F*Se,k*K+J*ye+I*Se,z*K+O*ye+Z*Se)}}}});for(let[f,d]of this.D.br||[])for(let g=-.7;g<=.7;g+=.15)for(let v=-.7;v<=.7;v+=.15)if(g*g+v*v<.5)for(let m=.35;m<3;m+=.19)u(f+g,m,v-d)}plein(e,t,n){let s=(e+14)/.2|0,r=Math.floor((t-.3)/.2),a=(n+14)/.2|0;return e>-14&&n>-14&&s<140&&a<140&&r>=0&&r<24&&this.occ[(r*140+a)*140+s]}libre(e,t){if(this.plein(e.x,e.y,e.z)||this.plein(e.x+.3,e.y,e.z)||this.plein(e.x-.3,e.y,e.z)||this.plein(e.x,e.y,e.z+.3)||this.plein(e.x,e.y,e.z-.3))return!1;for(let s of t){let r=s.x-e.x,a=s.z-e.z,o=Math.hypot(r,a)||1;if(o<1)return!1;let l=-a/o*s.r,c=r/o*s.r;for(let h=0;h<4;h++){let u=r+(h==2?l:h==3?-l:0),f=s.h*[.88,.4,.6,.6][h]-e.y,d=a+(h==2?c:h==3?-c:0),g=Math.ceil(o/.14),v=g-Math.ceil(.5/o*g);for(let m=2;m<v;m++){let p=m/g;if(this.plein(e.x+u*p,e.y+f*p,e.z+d*p))return!1}}}return!0}degager(e){let t=this.suj;if(!this.occ||!t?.length)return this.ev0=null,e;let n=this.pT,s=this.lT;if(this.libre(n,t))return this.ev0=null,e;let r=n.x-s.x,a=n.z-s.z,o=je(),l=null,c=1e9;for(let u of[1,.88,.76,.64,.52,.42,.33])for(let f of[0,.18,-.18,.36,-.36,.55,-.55,.8,-.8,1.1,-1.1])for(let d of[0,.5,1.1,1.8]){let g=(1-u)*1.3+Math.abs(f)*.9+d*.35+(this.ev0&&this.ev0.s==u&&this.ev0.a==f&&this.ev0.y==d?-.25:0);if(g>=c)continue;let v=Math.cos(f),m=Math.sin(f);o.set(s.x+(r*v-a*m)*u,s.y+(n.y-s.y)*u+d,s.z+(r*m+a*v)*u),o.y>.22&&this.libre(o,t)&&(c=g,l={s:u,a:f,y:d,p:o.clone()})}if(!l)return e;this.ev0=l,n.copy(l.p);let h=this.w<this.h?1.42:1;return Math.min(76/h,Math.atan(Math.tan(e*h*Math.PI/360)/l.s)*360/Math.PI/h)}vide(){if(this.deco){this.s.remove(this.deco),this.deco.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.dispose();(e.isInstancedMesh||e.isLight)&&e.dispose?.()}),this.objs.forEach(e=>e.dispose()),this.envRT?.dispose(),this.stS?.forEach(e=>e.dispose()),this.stS=null;for(let e of[this.key,this.rim])e.shadow.camera.layers.set(0);this.arena=this.fm=this.sky=null,this.far=null,this.onGlace=this.onGlace}}async sanct(e,t){let[n,s,r,a,o]=await Promise.all([t("rouille_a.jpg",1),t("rouille_n.jpg"),t("rouille_r.jpg"),t("tissu_n.jpg"),t("tissu_r.jpg")]),[l,c,h,u,f,d]=await Promise.all([t("pierre_a.jpg",1),t("pierre_n.jpg"),t("pierre_r.jpg"),t("dalle_a.jpg",1),t("dalle_n.jpg"),t("dalle_r.jpg")]),g=(await new Wn().parseAsync(await e["arena.glb"].arrayBuffer(),"")).scene,v={};g.traverse(M=>{M.isMesh&&(v[M.name.split(".")[0]]=M)});let m=this.cloth();this.objs.push(m);let p=M=>new me(M,M),_={stone:this.stat({map:l,normalMap:c,roughnessMap:h,aoMap:h,metalness:0,normalScale:p(1.25)}),floor:this.stat({map:u,normalMap:f,roughnessMap:d,metalness:0,normalScale:p(.85),envMapIntensity:1.5},!0),iron:this.stat({map:n,color:11577504,normalMap:s,roughnessMap:r,metalnessMap:r,aoMap:r,roughness:1,metalness:1}),wax:this.stat({color:13218954,roughness:.5,emissive:16742954,emissiveIntensity:.14}),banner:this.stat({map:m,normalMap:(a.repeat.set(3,9),a),roughnessMap:(o.repeat.set(3,9),o),normalScale:p(.8),alphaTest:.5,roughness:1,side:vt})};for(let M in v){let x=v[M];x.material=_[M],x.receiveShadow=!0,x.castShadow=M!="floor",x.updateMatrixWorld(!0)}g.updateMatrixWorld(!0),this.deco.add(g),this.arena=g,await this.kit(e,_,this.stat({map:n,normalMap:s,roughnessMap:r,metalnessMap:r,roughness:.9,metalness:1})),this.fires(em.br,em.fl,1),this.mist([[0,3,-17,40,9,.75,.01],[-17,3,0,30,9,.7,.012],[17,3,0,30,9,.7,-.012],[30,5,0,46,13,.7,.008],[0,5,-32,50,13,.7,-.007],[1,.6,-5.4,13,1.5,.4,.03]]),this.noRef.push(this.gnd,...this.sw,...this.det)}lueurs(e){[e[0],e.find(n=>n[3]==1&&Math.hypot(n[0],n[1])<15),e.find(n=>n[3]==3&&n[0]>0),e.find(n=>n[3]==0&&n[0]<-8&&n[1]<0)].forEach(([n,s,r,a,o],l)=>{let c=new Gi(new xe().setRGB(...Zr[a]),1,26,1.5),h=Math.max(0,1-7.6/Math.hypot(n,s));c.position.set(n*(1-h),Math.min(r,3.4),-s*(1-h)),this.deco.add(c),this.bra.push({x:c.position.x,z:c.position.z,l:c,i:[34,30,26,24][l],h:.32,m:1}),this.vm.uniforms.fc.value[l].set(...Zr[a])})}cloth(){return this.tex(1024,(e,t)=>{let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,"#4a1210"),n.addColorStop(.6,"#3a0e0d"),n.addColorStop(1,"#1d0a08"),e.fillStyle=n,e.fillRect(0,0,t,t);for(let s=0;s<2600;s++)e.fillStyle=`rgba(${Math.random()>.6?"120,50,34":"8,4,4"},${Math.random()*.1})`,e.fillRect(Math.random()*t,Math.random()*t,2+Math.random()*3,20+Math.random()*180);for(let s=0;s<90;s++){let r=20+Math.random()*110,a=Math.random()*t,o=Math.random()*t,l=e.createRadialGradient(a,o,0,a,o,r);l.addColorStop(0,"rgba(10,6,5,.35)"),l.addColorStop(1,"rgba(10,6,5,0)"),e.fillStyle=l,e.fillRect(a-r,o-r,2*r,2*r)}e.strokeStyle="#a8895a",e.lineCap="square",e.lineWidth=16,e.strokeRect(46,-40,t-92,t+200),e.lineWidth=5,e.strokeRect(74,-40,t-148,t+200),e.translate(t/2,t*.42),e.scale(1,.3),e.lineWidth=26;for(let s=0;s<2;s++)e.save(),e.rotate(s*Math.PI/4),e.strokeRect(-150,-150,300,300),e.restore();e.beginPath(),e.moveTo(0,-330),e.lineTo(0,330),e.moveTo(-90,210),e.lineTo(90,210),e.moveTo(-130,-240),e.quadraticCurveTo(0,-140,130,-240),e.stroke(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop";for(let s=0;s<1500;s++)e.fillStyle=`rgba(20,8,7,${Math.random()*.3})`,e.fillRect(Math.random()*t,Math.random()*t,3,10+Math.random()*60);e.globalCompositeOperation="destination-out",e.fillStyle="#000";for(let s=0;s<t;s+=14){let r=30+Math.random()*70+60*Math.abs(Math.sin(s*.011))+(Math.random()>.85?140:0);e.beginPath(),e.moveTo(s-9,t),e.lineTo(s+7,t-r),e.lineTo(s+23,t),e.fill()}for(let s=0;s<7;s++){e.beginPath();let r=Math.random()*t,a=t*(.45+Math.random()*.5);for(let o=0;o<9;o++){let l=o*.7,c=8+Math.random()*26;e.lineTo(r+Math.cos(l)*c,a+Math.sin(l)*c*.5)}e.fill()}})}fires(e,t,n){this.vm.uniforms.fc.value.forEach(c=>c.set(...this.D.hal));let s=[...this.far||[]];for(let[c,h,u]of t)s.push([c,u,-h,.055+Math.random()*.02,.17]);this.bra=e.map(([c,h])=>{for(let f=0;f<5;f++){let d=f*1.26;s.push([c+Math.cos(d)*.2,1.28,-h+Math.sin(d)*.2,.34,.95+Math.random()*.35])}s.push([c,1.3,-h,.5,1.5]);let u=new Gi(new xe().setRGB(1,.42,.14),34,14,2);return u.position.set(c,1.95,-h),this.deco.add(u),{x:c,z:-h,l:u,i:34}});let r=new Gi(n?new xe().setRGB(1,.5,.2):new xe().setRGB(.45,.75,1),16,n?11:16,2);r.position.set(0,2.5,-9.6),this.deco.add(r),this.bra.push({x:0,z:-9.6,l:r,c:1,i:22,h:n?.5:0});let a=new qr,o=new dn(1,1).translate(0,.5,0);a.index=o.index,a.attributes.position=o.attributes.position,a.attributes.uv=o.attributes.uv,a.setAttribute("i",new Vn(new Float32Array(s.flatMap(c=>[c[0],c[1],c[2],Math.random()*50])),4)),a.setAttribute("k",new Vn(new Float32Array(s.flatMap(c=>[c[3],c[4]])),2)),a.instanceCount=s.length;let l=new $e(a,new rt({transparent:!0,depthWrite:!1,blending:Nt,uniforms:{uNT:Ts,t:this.U.t,w:this.U.w},vertexShader:"uniform vec3 w;attribute vec4 i;attribute vec2 k;varying vec2 u;varying float s,b;uniform float t;void main(){u=uv;s=i.w;b=smoothstep(.1,.4,k.x);vec3 c=normalize(vec3(cameraPosition.x-i.x,0.,cameraPosition.z-i.z));vec3 r=vec3(c.z,0.,-c.x);vec3 p=i.xyz+r*position.x*k.x*2.+vec3(0.,position.y*k.y,0.)+r*sin(t*3.+s*7.)*uv.y*uv.y*k.x*.35+vec3(w.x,0.,w.z)*uv.y*uv.y*k.y*.085;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;varying float s,b;uniform float t;"+Kr+"void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float n=fb(vec2(p.x*1.6+s,p.y*2.2-t*1.9+s*3.));float w=mix(.62,.0,pow(p.y,mix(1.1,.75,b)))*(1.-.5*pow(1.-p.y,6.));float x=abs(p.x+(n-.5)*mix(.25,1.1,b)*p.y);w=max(w,.004);float f=smoothstep(w,w*.15,x)*smoothstep(1.,.8,p.y)*smoothstep(0.,.07,p.y);f*=mix(1.,smoothstep(.12,.55,n+.45-p.y*.6),b);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.62,.2),smoothstep(.15,.9,f));c=mix(c,vec3(1.,.9,.62),smoothstep(.7,1.,f)*(1.-p.y));gl_FragColor=vec4(c*f*mix(4.5,3.1,b),f);}"}));l.frustumCulled=!1,this.deco.add(l),this.fm=l}mist(e){let t=this.D.mist,n=(s,r,a,o,l,c,h)=>{let u=new $e(new dn(o,l),new rt({transparent:!0,depthWrite:!1,uniforms:{uNT:Ts,t:this.U.t,o:{value:c},s:{value:qe(0,40)},v:{value:h},red:this.fin.uniforms.red,mc:{value:je(...t)}},vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float d;uniform float t,o,s,v,red;uniform vec3 mc;"+Kr+"void main(){vec2 e=smoothstep(vec2(0.),vec2(.3,.35),u)*smoothstep(vec2(1.),vec2(.7,.45),u);float n=fb(u*vec2(3.2,1.6)+vec2(t*v+s,s));float a=e.x*e.y*smoothstep(.28,.8,n)*o*smoothstep(1.5,6.,d);gl_FragColor=vec4(mix(mc,vec3(.14,.045,.032),red),a);}"}));u.position.set(s,r,a),u.onBeforeRender=(f,d,g)=>{u.rotation.y=Math.atan2(g.position.x-u.position.x,g.position.z-u.position.z)},u.renderOrder=2,this.deco.add(u),this.mists.push(u)};e.forEach(s=>n(...s))}async kit(e,t,n){let s=(await new Wn().parseAsync(await e["kit.glb"].arrayBuffer(),"")).scene,r={};s.updateMatrixWorld(!0),s.traverse(y=>{if(!y.isMesh)return;let C=y.geometry.clone(),F=je();for(let z of["position","normal"]){let O=C.attributes[z],Z=new Float32Array(O.count*3);for(let k=0;k<O.count;k++)F.fromBufferAttribute(O,k),z=="position"?F.applyMatrix4(y.matrixWorld):F.transformDirection(y.matrixWorld),Z.set([F.x,F.y,F.z],k*3);C.setAttribute(z,new ft(Z,3))}C.sec=y.userData.sec?.[0],r[y.name.split(".")[0]]=C});let a=77,o=(y=0,C=1)=>y+(a=a*16807%2147483647)/2147483647*(C-y),l=new St,c=(y,C,F,z)=>{let O=this.lots(r[y],F,C.map(([Z,k,J,I=0,q=1,H=0,ne=0])=>(l.position.set(Z,k,J),l.rotation.set(H,I,ne,"YXZ"),l.scale.setScalar(q),l.updateMatrix(),l.matrix.clone())),r[y].sec);return O.children.forEach(Z=>{Z.castShadow=!!z,Z.receiveShadow=!!z}),this.deco.add(O),O},h=this.stat({map:t.stone.map,normalMap:t.stone.normalMap,roughness:.95,metalness:0,far:1}),u=[],f=[],d=(y,C,F)=>(o()>.36?u:f).push([y,o(-.35,0),C,F,1,o(-.012,.012),o(-.012,.012)]);for(let y of[-1,1])for(let C=0;C<11;C++)d(17+C*5.5,y*8.5,0),d(-17-C*5.5,y*8.5,Math.PI),d(y*10.5,-18-C*5.5,Math.PI/2);for(let y=0;y<9;y++)for(let C of[-1,1])d(C*(17+y*5.5),-21,C>0?0:Math.PI),d(C*(22+y*5.5),-35,C>0?0:Math.PI),y<6&&d(C*(20+y*5.5),21,C>0?0:Math.PI);c("travee",u,h),c("travee2",f,h);let g=[];for(let y=0;y<38;y++){let C=o(0,6.28),F=o(52,88);Math.abs(Math.cos(C))<.2&&Math.sin(C)<0||g.push([Math.cos(C)*F,-1,Math.sin(C)*F,o(0,6),o(.8,1.5)])}c("tour",g,h);let v=(y,C)=>(C<-3.6||Math.abs(y)>7.2&&C<2.4)&&!(Math.abs(y)<1.6&&C<-7),m=[],p=[],_=0;for(;_<120;){let y=o(-3.3,.16),C=o(4.8,11.6),F=Math.cos(y)*C,z=Math.sin(y)*C;v(F,z)&&((_%3?m:p).push([F,o(-.34,-.12),z,o(0,6.28),o(.92,1.2),o(-.3,.3),o(-.3,.3)]),_++)}let M=[];for(let y=0;y<130;y++){let C=o(0,6.28),F=o(15,36),z=Math.cos(C)*F,O=Math.sin(C)*F;M.push([z,o(-.3,-.1),O,o(0,6.28),o(1,1.35),o(-.3,.3),o(-.3,.3)])}c("epee",m,n,!0),c("epee2",p,n,!0),this.sw=[c("epee",M,h)];let x=[],R=[];for(let y=0;y<420;y++){let C=o(0,6.28),F=o(14,60);x.push([Math.cos(C)*F,o(-.15,.1),Math.sin(C)*F,o(0,6),o(.2,1.3),o(0,6)])}for(let y=0;y<380;y++){let C=o(0,6.28),F=o(4.4,17),z=Math.cos(C)*F,O=Math.sin(C)*F;R.push([z,0,O,o(0,6),o(.08,F>7?.5:.2),o(0,6)])}let w=c("roc2",R,t.stone);w.children.forEach(y=>y.receiveShadow=!0),this.det=[w,c("roc2",x.map(y=>[y[0],y[1],y[2],y[3],y[4]*2.6,y[5]]),h)];let T=[];for(let y=0;y<90;y++){let C=o(0,6.28),F=o(15.5,44);T.push([Math.cos(C)*F,o(-.25,0),Math.sin(C)*F,Math.atan2(-Math.cos(C),-Math.sin(C))+o(-.5,.5),o(.9,1.5),o(-.14,.14),o(-.16,.16)])}this.det.push(c("stele",T,h)),this.far=T.filter((y,C)=>C%2).flatMap(y=>[0,1,2].map(C=>[y[0]+o(-.6,.6),o(.12,.4),y[2]+o(-.6,.6),.07,.26])),this.gnd=new $e(new qs(16.6,110,64,1),t.stone.clone()),this.gnd.material=new pn({map:t.floor.map,normalMap:t.floor.normalMap,roughness:.95,color:5591887,envMapIntensity:.25}),this.gnd.rotation.x=-Math.PI/2,this.gnd.position.y=-.03;let A=this.gnd.geometry.attributes.uv,S=this.gnd.geometry.attributes.position;for(let y=0;y<A.count;y++)A.setXY(y,S.getX(y)/5.2,-S.getY(y)/5.2);this.deco.add(this.gnd),this.inst=u.length+f.length+g.length+m.length+p.length+M.length+x.length+R.length+T.length+this.far.length}glow(){return this._g??=this.tex(64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}dust(){let t=new Float32Array(1260);for(let s=0;s<420;s++)t[s*3]=qe(-10,10),t[s*3+1]=qe(0,7),t[s*3+2]=qe(-10,7);let n=new xt;n.setAttribute("position",new ft(t,3)),this.d=new ki(n,new gs({size:.045,map:this.glow(),color:5591886,transparent:!0,depthWrite:!1,opacity:.8})),this.d.frustumCulled=!1,this.s.add(this.d)}pool(){let e=this.N=700;this.pp=new Float32Array(e*3).fill(-99),this.pc=new Float32Array(e*3),this.pv=Array.from({length:e},()=>({l:0})),this.pi=0;let t=this.pg=new xt;t.setAttribute("position",new ft(this.pp,3)),t.setAttribute("color",new ft(this.pc,3)),this.sp=new ki(t,new gs({size:.075,map:this.glow(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Nt})),this.sp.frustumCulled=!1,this.s.add(this.sp)}trailInit(){let e=this.tn=40,t=this.tg=new xt;t.setAttribute("position",new ft(new Float32Array(e*6),3));let n=new Float32Array(e*4),s=[];for(let r=0;r<e;r++)n.set([0,r/(e-1),1,r/(e-1)],r*4),r<e-1&&s.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);t.setAttribute("uv",new ft(n,2)),t.setIndex(s),this.tl=[],this.ta=0,this.tm=new $e(t,new rt({transparent:!0,depthWrite:!1,side:vt,blending:Nt,uniforms:{uNT:Ts,a:{value:0},c:{value:new xe(1,.3,.18)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float a;uniform vec3 c;"+Kr+"void main(){float e=pow(u.x,2.4)*smoothstep(1.,.9,u.x)*smoothstep(0.,.12,u.y)*smoothstep(1.,.9,u.y);float s=.55+.6*ns(vec2(u.x*26.,u.y*2.5));gl_FragColor=vec4((c*e*s*.55+vec3(1.,.9,.8)*pow(u.x,9.)*smoothstep(1.,.9,u.x)*smoothstep(1.,.9,u.y)*.3)*pow(u.y,1.8)*a,1.);}"})),this.tm.frustumCulled=!1,this.s.add(this.tm)}add(e,t){this.ta<.2&&(this.tl=[]);let n=this.tl;for(n.push([e,t]);n.length>this.tn;)n.shift();this.ta=1;let s=this.tg.attributes.position;for(let r=0;r<this.tn;r++){let a=n[Math.max(0,n.length-this.tn+r)];s.setXYZ(r*2,a[0].x,a[0].y,a[0].z),s.setXYZ(r*2+1,a[1].x,a[1].y,a[1].z)}s.needsUpdate=!0}fabrique(){let e={transparent:!0,blending:Nt,depthWrite:!1},t=()=>this._ck||=this.tex(512,(n,s)=>{n.translate(s/2,s/2),n.strokeStyle="#fff",n.lineCap="round";let r=(a,o,l,c,h)=>{if(!(c<6||h<.5)){n.lineWidth=h,n.beginPath(),n.moveTo(a,o);for(let u=0;u<4;u++)if(l+=qe(-.45,.45),a+=Math.cos(l)*c/4,o+=Math.sin(l)*c/4,n.lineTo(a,o),Math.random()<.4){let f=a,d=o,g=l+(Math.random()>.5?.8:-.8);n.stroke(),r(f,d,g,c*.45,h*.55),n.lineWidth=h,n.beginPath(),n.moveTo(f,d)}n.stroke(),r(a,o,l,c*.6,h*.6)}};for(let a=0;a<9;a++)r(0,0,a*.7+qe(-.2,.2),qe(70,120),qe(4,8))},!1);this.moules={lueur:()=>new Va(new kr({map:this.glow(),...e})),fumee:()=>new Va(new kr({map:this._sm??=this.tex(128,(n,s)=>{for(let r=0;r<26;r++){let a=Math.random()*6.28,o=Math.random()*34,l=64+Math.cos(a)*o,c=64+Math.sin(a)*o,h=12+Math.random()*20,u=n.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(255,255,255,.16)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(0,0,s,s)}}),color:2039067,transparent:!0,depthWrite:!1})),onde:()=>new $e(this._pg||=new dn(2,2),new rt({transparent:!0,blending:Nt,side:vt,depthWrite:!1,uniforms:{uNT:Ts,c:{value:new xe},a:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float a;"+Kr+"void main(){float r=length(u);float n=fb(vec2(atan(u.y,u.x)*4.,r*3.));float e=smoothstep(.55,.95,r)*smoothstep(1.,.95,r);gl_FragColor=vec4(c*e*(.4+n*1.4)*a*2.2,1.);}"})),trait:()=>new $e(this._sg||=new dn(1,1),new Dt({...e,side:vt})),eclat:()=>new $e(this._rg||=(()=>{let n=new Gr(1,2),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),h=1+.16*Math.sin(o*5+l*3)+.12*Math.sin(c*6-o*4);s.setXYZ(a,o*h,l*h*.82,c*h)}let r=n.toNonIndexed();return r.computeVertexNormals(),r})(),this._dm||=new pn({color:6972506,roughness:.95})),fissure:()=>new $e(this._sg||=new dn(1,1),new Dt({color:525829,alphaMap:t(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),braise:()=>new $e(this._sg||=new dn(1,1),new Dt({color:new xe(5,1.2,.25),map:t(),...e})),anneau:()=>new $e(this._ag||=new qs(.93,1,48),new Dt({color:16769704,transparent:!0,side:vt,depthTest:!1}))}}prends(e){let t=this.res||={},s=(t[e]||=[]).pop();return s||(s=this.moules[e](),s.userData.res=e,this.s.add(s)),s.visible=!0,s}rends(...e){for(let t of e)(t.visible||t.userData.neuf)&&(t.visible=!1,t.userData.neuf=0,this.res[t.userData.res].push(t))}chauffe(){let e={lueur:12,fumee:44,onde:6,trait:28,fissure:2,braise:2,eclat:11,rune:6,bille:4,colonne:2,anneau:2},t=[];for(let n in e)for(let s=(this.res?.[n]||[]).length;s<e[n];s++)t.push(n);this.neufs=t.map(n=>{let s=this.moules[n]();return s.userData.res=n,s.userData.neuf=1,s.position.set(0,-40,0),s.scale.setScalar(.001),s.frustumCulled=!1,this.res||={},this.res[n]||=[],this.s.add(s),s}),this.neufT=3}burst(e,t,n=24,s=4,r=1,a=6,o=.6){let l=new xe(t).multiplyScalar(5);for(let c=0;c<n;c++){let h=this.pi++%this.N,u=this.pv[h],f=Math.random()*6.28,d=qe(-.6,1),g=Math.sqrt(1-d*d)*s*qe(.2,1.2),v=u.v||=[0,0,0];v[0]=Math.cos(f)*g,v[1]=d*s*qe(.3,1)+r,v[2]=Math.sin(f)*g,u.l=u.m=o*qe(.4,1.4),u.g=a,u.c=l,this.pp.set([e.x,e.y,e.z],h*3)}}light(e,t,n=40){this.pt.position.copy(e),this.pt.color.set(t),this.pt.intensity=Math.min(n,30)*.8}sprite(e,t){let n=this.prends("lueur"),s=n.material;return s.color.set(e).multiplyScalar(3),s.opacity=1,s.rotation=0,n.scale.setScalar(t),n}puff(e,t=7,n=1){for(let s=0;s<t;s++){let r=this.prends("fumee"),a=Math.random()*6.28,o=je(Math.cos(a)*qe(.4,1.3),qe(.1,.7),Math.sin(a)*qe(.4,1.3)).multiplyScalar(n),l=e.clone();r.material.rotation=qe(0,6),r.material.opacity=0,this.fx.push({t:0,d:qe(.8,1.6),f:c=>{let h=1-(1-c)**3;r.position.copy(l).addScaledVector(o,h),r.scale.setScalar(n*(.4+h*1.7)),r.material.opacity=(1-c)*.7,r.material.rotation+=.003},e:()=>this.rends(r)})}}shoot(e,t,n,s,r=.5,a=.9){let o=this.sprite(n,a),l=this.sprite(16777215,a*.45);this.fx.push({t:0,d:s/1e3,f:c=>{o.position.lerpVectors(e,t,c),o.position.y+=Math.sin(c*Math.PI)*r,l.position.copy(o.position),this.light(o.position,n,16),this.burst(o.position,n,2,.7,0,0,.4)},e:()=>this.rends(o,l)})}bolt(e,t,n){let s=[];for(let a=0;a<=12;a++){let o=e.clone().lerp(t,a/12);a%12&&o.add(je(qe(-.25,.25),qe(-.25,.25),qe(-.25,.25))),s.push(o)}let r=new $e(new El(new Wa(s,!1,"catmullrom",.1),40,.03,5),new Dt({color:new xe(n).multiplyScalar(6),transparent:!0,blending:Nt}));this.s.add(r),this.light(t,n,60),this.fx.push({t:0,d:.28,f:a=>r.material.opacity=1-a,e:()=>{this.s.remove(r),r.geometry.dispose()}})}wave(e,t,n=3,s=.5,r=!0){let a=this.prends("onde");a.material.uniforms.c.value.set(t),a.rotation.set(0,0,0),a.position.copy(e),r?a.rotation.x=-Math.PI/2:a.lookAt(this.cam.position),a.scale.setScalar(.1),this.fx.push({t:0,d:s,f:o=>{a.scale.setScalar(.1+n*(1-(1-o)**3)),a.material.uniforms.a.value=(1-o)**1.5},e:()=>this.rends(a)})}caillou(e,t,n,s=1){let r=this.prends("eclat"),a=.15+.09*s;r.scale.setScalar(a),r.castShadow=!0,r.layers.enable(1),r.position.copy(e);let o=e.clone(),l=t.clone(),c=qe(6,12);this.fx.push({t:0,d:n/1e3,f:h=>{r.position.lerpVectors(o,l,h),r.position.y+=Math.sin(h*Math.PI)*.55,r.rotation.set(h*c,h*c*.6,0),Math.random()<.5&&this.burst(r.position,9075300,1,.4,0,2,.4)},e:()=>{this.rends(r),this.puff(l,6,.9);for(let h=0;h<9;h++){let u=this.prends("eclat"),f=je(qe(-2.6,.6)*Math.sign(l.x-o.x),qe(1,4),qe(-2,2)),d=a*qe(.12,.4);u.scale.setScalar(d),u.castShadow=!1,u.layers.disable(1),u.position.copy(l);let g=qe(.6,1);this.fx.push({t:0,d:g,f:v=>{let m=v*g;u.position.set(l.x+f.x*m,Math.max(d*.6,l.y+f.y*m-5.2*m*m),l.z+f.z*m),u.rotation.set(m*9,m*7,0),v>.85&&u.scale.multiplyScalar(.9)},e:()=>this.rends(u)})}}})}streaks(e,t,n=14){for(let s=0;s<n;s++){let r=qe(.5,1.5),a=this.prends("trait"),o=je(e.x+qe(-1.2,.8),qe(.15,2.3),e.z+qe(-1.1,1.1)),l=qe(3,8);a.scale.set(r,qe(.004,.014),1),a.position.copy(o),a.rotation.y=Math.atan2(-t.z,t.x),a.material.color.setRGB(.85,.75,.62).multiplyScalar(qe(.12,.4)),a.material.opacity=0,this.fx.push({t:0,d:qe(.14,.3),f:c=>{a.position.copy(o).addScaledVector(t,-l*c*.2),a.material.opacity=Math.sin(Math.PI*c)},e:()=>this.rends(a)})}}slam(e,t=1){let n=this.prends("fissure"),s=this.prends("braise");for(let o of[n,s])o.rotation.set(-Math.PI/2,0,qe(0,6)),o.position.set(e.x,o==n?.012:.016,e.z),o.scale.setScalar(2.9*t);s.rotation.z=n.rotation.z,this.fx.push({t:0,d:5,f:o=>{n.material.opacity=Math.min(.9,(1-o)*2),s.material.opacity=Math.max(0,1-o*4.5)**1.5},e:()=>this.rends(n,s)});let r=this._dg||=new Tl(1,0),a=this._dm||=new pn({color:6972506,roughness:.95});for(let o=0;o<16*t;o++){let l=new $e(r,a),c=qe(0,6.28),h=je(Math.cos(c)*qe(.6,2.8),qe(2,5.4),Math.sin(c)*qe(.6,2.8)),u=qe(-14,14),f=qe(.015,.065);l.scale.set(f,f*qe(.5,1),f*qe(.6,1.2)),l.castShadow=!1;let d=je(e.x+qe(-.2,.2),.05,e.z+qe(-.2,.2));this.s.add(l);let g=qe(.8,1.3);this.fx.push({t:0,d:g,f:v=>{let m=v*g;l.position.set(d.x+h.x*m,Math.max(f*.5,d.y+h.y*m-5.6*m*m),d.z+h.z*m),l.rotation.set(u*m,u*.7*m,0),v>.85&&l.scale.multiplyScalar(.9)},e:()=>this.s.remove(l)})}this.puff(je(e.x,.15,e.z),Math.round(10*t),1.25*t),this.burst(je(e.x,.12,e.z),16747066,Math.round(46*t),5.5,1.6,9,.7),this.light(je(e.x,.5,e.z),16751184,30),this.radC.set(e.x,.6,e.z),this.rad=Math.max(this.rad,.1*t),this.punch(5*t,.028*t,.13*t)}slash(e,t){let n=this.sprite(16762778,.5);n.position.copy(e),n.material.rotation=qe(.5,1),this.fx.push({t:0,d:.16,f:s=>{n.scale.set(2.8*(1-s*.4),.09*(1-s),1),n.material.opacity=1-s},e:()=>this.s.remove(n)}),this.puff(e,3,.5)}cine(e,{cut:t=!1,k:n=9,then:s}={}){if(this.cn={K:e,t:0,k:n,then:s},this.ev0=null,!t)this.cn.from={p:this.pos.clone(),l:this.look.clone(),f:this.fovN||36,r:this.roll};else{let r=e[0];this.pT.copy(this.ev(r.p)),this.lT.copy(this.ev(r.l));let a=this.w<this.h*.7?1.5:this.w<this.h?1.25:1;this.pT.sub(this.lT).multiplyScalar(a).add(this.lT),this.sujets?.(),this.fovN=this.degager(r.f||36),this.pos.copy(this.pT),this.look.copy(this.lT),this.roll=r.r||0,this.cutF=!0}}ev(e){let t=typeof e=="function"?e():e;return Array.isArray(t)?je(...t):t}punch(e=6,t=.03,n=.1){this.fk+=e,this.rk+=t*(Math.random()>.5?1:-1),this.shake=Math.max(this.shake,n),this.U.pu.value=Math.min(1.2,this.U.pu.value+e*.13)}shot(e,t,n=4,s){this.cn=null,this.rollT=0,this.fovT=0;let r=this.w<this.h?1.2:1.1;this.lT.set(...t),this.pT.set(...e).sub(this.lT).multiplyScalar(r).add(this.lT),this.pT.y=Math.max(.35,this.pT.y),this.k=n,s&&(this.pos.copy(this.pT),this.look.copy(this.lT),this.cutF=!0)}mood(e){this.redT=e?1:0}proj(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*this.w,(1-t.y)/2*this.h,t.z<1]}update(e,t){this.ft=(this.ft??.016)*.95+t*.05,this.opt.q=="auto"&&!this.lock&&this.t>(this.qt||4)&&(this.ft>.0195&&this.lv<tm.length-1?(this.cap=this.lv+1,this.lv++,this.qt=this.t+2.5,this.ft=.0168,this.size()):this.ft<.0176&&this.lv>(this.cap||0)&&this.t>(this.up||9)&&(this.lv--,this.up=this.t+8,this.qt=this.t+2.5,this.size())),this.t+=t,this.U.t.value+=e;let n=this.fin.uniforms.red;n.value+=((this.redT||0)-n.value)*Math.min(1,t*1.6),this.rdt=t;let s=this.fovT||36,r=this.rollT||0,a=this.k;this.cn?.then&&this.cn.t>=this.cn.K[this.cn.K.length-1].t&&this.cn.then();let o=this.cn;if(o){o.t+=t*.3+e*.7;let d=o.K,g=o.from?[{...o.from,t:0},...d]:d,v=0;for(;v<g.length-2&&o.t>=g[v+1].t;)v++;let m=g[v],p=g[Math.min(g.length-1,v+1)],_=Math.max(.001,p.t-m.t),M=Math.max(0,Math.min(1,(o.t-m.t)/_)),x=p.e=="in"?M*M*M:p.e=="out"?1-(1-M)**3:p.e=="lin"?M:M*M*(3-2*M),R=A=>this.ev(A.p),w=A=>this.ev(A.l),T=this.w<this.h*.7?1.5:this.w<this.h?1.25:1;this.lT.copy(w(m)).lerp(w(p),x),this.pT.copy(R(m)).lerp(R(p),x),T>1&&this.pT.sub(this.lT).multiplyScalar(T).add(this.lT),this.pT.y=Math.max(.22,this.pT.y),s=(m.f||36)+((p.f||36)-(m.f||36))*x,r=(m.r||0)+((p.r||0)-(m.r||0))*x,a=o.k,s=this.degager(s)}let l=1-Math.exp(-a*t);this.pos.lerp(this.pT,l),o&&this.occ&&this.suj?.length&&!this.libre(this.pos,this.suj)&&(this.pos.lerp(this.pT,1-Math.exp(-26*t)),this.look.lerp(this.lT,1-Math.exp(-16*t))),this.look.lerp(this.lT,1-Math.exp(-a*1.25*t)),this.fovN=(this.fovN||36)+(s-(this.fovN||36))*l,this.roll+=(r-this.roll)*l,this.fk*=Math.exp(-7*t),this.rk*=Math.exp(-6*t),this.rad*=Math.exp(-5.5*e-1.5*t);let c=(d,g)=>Math.sin(this.t*d+g)*.6+Math.sin(this.t*d*2.3+g*3.1)*.3+Math.sin(this.t*d*4.7+g)*.1,h=this.calm?0:1;if(this.cam.position.set(this.pos.x+c(.55,0)*.06*h,this.pos.y+c(.7,2)*.04*h,this.pos.z+c(.5,4)*.06*h),this.shake>.002&&!this.calm){let d=this.shake;this.cam.position.add(je(qe(-d,d),qe(-d,d),qe(-d,d)))}this.shake*=Math.exp(-8*t);let u=Math.max(16,Math.min(80,(this.fovN+(this.calm?0:this.fk))*(this.w<this.h?1.42:1)));Math.abs(u-this.cam.fov)>.01&&(this.cam.fov=u,this.cam.updateProjectionMatrix()),this.cam.up.set(0,1,0),this.cam.lookAt(this.look.x+c(.6,1)*.02*h,this.look.y+c(.8,3)*.016*h,this.look.z),this.cam.rotateZ((this.calm?0:this.roll+this.rk)+c(.45,5)*.005*h);{let d=this.radC.clone().project(this.cam);this.cm.uniforms.rb.value.x=Math.max(.1,Math.min(.9,d.x*.5+.5)),this.cm.uniforms.rb.value.y=Math.max(.1,Math.min(.9,d.y*.5+.5))}{let d=je(0,0,-1).applyQuaternion(this.cam.quaternion),g=je(-d.z,0,d.x).normalize();this.rim2.target.position.copy(this.look),this.rim2.position.copy(this.look).addScaledVector(d,-3).addScaledVector(g,2.4).add(je(0,2.6,0)),this.rim2.target.updateMatrixWorld()}this.cam.updateMatrixWorld(),this.sky?.position.copy(this.cam.position),this.pt.intensity*=Math.exp(-7*t),this.ta*=Math.exp(-9*e),this.tm.material.uniforms.a.value=this.ta>.03?this.ta*1.5:0;let f=this.d.geometry.attributes.position;for(let d=0;d<f.count;d++){let g=f.getY(d)-e*(.12+d%7*.035);g<0&&(g=7),f.setY(d,g);let v=f.getX(d)+(Math.sin(this.t*.6+d)*.14+.1)*e;v>10&&(v=-10),f.setX(d,v)}f.needsUpdate=!0,this.U.pu.value*=Math.exp(-2.6*e);for(let d of this.vie)d(e,t);for(let d of this.bra||[]){if(d.m){d.l.intensity=d.i*(1+Math.sin(this.t*1.15+d.x)*.1+this.U.pu.value*.7);continue}if(d.l.intensity=d.i*(1+Math.sin(this.t*11+d.x)*.07+(Math.random()-.5)*.12),!d.c&&Math.random()<t*16){this.burst(je(d.x+qe(-.25,.25),1.6,d.z+qe(-.25,.25)),Math.random()>.4?16734744:16752704,1,.4,1.3,-.9,1.5);let g=this.pv[(this.pi-1)%this.N];g.v[0]+=this.U.w.value.x*.45,g.v[2]+=this.U.w.value.z*.45}}for(let d=0;d<this.N;d++){let g=this.pv[d];if(g.l<=0)continue;if(g.l-=e,g.l<=0){this.pp[d*3+1]=-99;continue}g.v[1]-=g.g*e;for(let m=0;m<3;m++)this.pp[d*3+m]+=g.v[m]*e;g.g>0&&this.pp[d*3+1]<.02&&(this.pp[d*3+1]=.02,g.v[1]*=-.35,g.v[0]*=.5,g.v[2]*=.5);let v=g.l/g.m;this.pc[d*3]=g.c.r*v,this.pc[d*3+1]=g.c.g*v*v,this.pc[d*3+2]=g.c.b*v*v}this.pg.attributes.position.needsUpdate=this.pg.attributes.color.needsUpdate=!0,this.fx=this.fx.filter(d=>(d.t+=e,d.f(Math.min(1,d.t/d.d)),d.t>=d.d?(d.e(),!1):!0)),this.enCours||(this.cp.render(),this.neufs&&!--this.neufT&&(this.neufs.forEach(d=>{d.frustumCulled=!0,this.rends(d)}),this.neufs=null))}portrait(e){let n=this.rt??=new Ft(160,160,{type:Pn}),s=new Vt(24,1,.1,60),r=e.g.getWorldDirection(je(0,0,0)),a=e.h,o=(e.o.float||0)+a*(e.M?.id=="felipe"?.885:e.J?.84:.9);if(s.position.copy(e.g.position).addScaledVector(r,a*1).add(je(0,o,0)),s.position.addScaledVector(je(r.z,0,-r.x),-a*.28),s.lookAt(e.g.position.x+r.x*a*.06,o,e.g.position.z+r.z*a*.06),e.g.updateMatrixWorld(!0),e.tete){let f=e.tete(je()),d=a*(e.id=="zanror"?.62:e.id=="karu"?.95:.72);s.position.copy(f).addScaledVector(r,d).addScaledVector(je(r.z,0,-r.x),-d*.28),s.position.y+=d*.05,s.lookAt(f),s.updateMatrixWorld()}this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.s,s);let l=new Float32Array(25600*4);this.r.readRenderTargetPixels(n,0,0,160,160,l),this.r.setRenderTarget(null);let c=document.createElement("canvas");c.width=c.height=160;let h=c.getContext("2d"),u=h.createImageData(160,160);for(let f=0;f<160;f++)for(let d=0;d<160;d++){let g=(f*160+d)*4,v=((159-f)*160+d)*4;for(let m=0;m<3;m++){let p=Math.max(0,l[g+m])*1.5;u.data[v+m]=255*Math.pow(Math.min(1,p*(2.51*p+.03)/(p*(2.43*p+.59)+.14)),.4545)}u.data[v+3]=255}return h.putImageData(u,0,0),c.toDataURL("image/jpeg",.88)}};var X_={swing1:[.1,.6],swing2:[.85,.6],dodge:[1.6,.5],parry1:[2.25,1.7],parry2:[4.1,1.7],hit1:[5.95,.9],hit2:[7,.9],slam:[8.05,2.2],step1:[10.4,.5],step2:[11.05,.5],land:[11.7,1.2],cast:[13.05,1.5],inhale:[14.7,1],heal:[15.85,2.4],good:[18.4,.8],perf:[19.35,1.5],bad:[21,.5],warn:[21.65,.9],brk:[22.7,3.2],bell:[26.05,4],ui:[30.2,.25],cri:[30.6,3],cri2:[33.75,3.2],rire:[37.1,3],rire2:[40.25,3.3],charge:[43.7,1.45],mtir:[45.3,1],mboum:[46.45,2],victoire:[48.6,6],defaite:[54.75,7]},Y_={m0:55.652174,m1:58.181818,m2:58.181818,m3:58.181818},hf=.15;function sm(i,e){let t,n,s,r,a,o={},l="",c=0,h=0,u={},f={},d={},g={},v=I=>u[I]||=fetch("./"+I+".mp3").then(q=>q.ok?q.arrayBuffer():Promise.reject(I)).catch(()=>(delete u[I],null)),m=I=>f[I]?Promise.resolve(f[I]):d[I]||=v(I).then(q=>q&&new Promise((H,ne)=>{t.decodeAudioData(q,H,ne)?.catch?.(()=>{})})).then(q=>{if(d[I]=null,u[I]=null,q&&(f[I]=q,I=="sons")){let H=q.getChannelData(0),ne=Math.floor(.12*q.sampleRate),ye=0,Se=0;for(let K=0;K<ne;K++)Math.abs(H[K])>ye&&(ye=Math.abs(H[K]),Se=K);h=ye>.2?Se/q.sampleRate-.0304:0}return q}).catch(()=>{d[I]=null}),p=(I,q,H)=>{let ne=t.currentTime;I.cancelScheduledValues(ne),I.setTargetAtTime(q,ne,H)};function _(){if(t){t.state!="running"&&!i.pauseSon&&t.resume?.().catch(()=>{});return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{t=new(self.AudioContext||self.webkitAudioContext)}catch{return}n=t.createGain();let I=t.createDynamicsCompressor();I.threshold.value=-10,I.ratio.value=4,I.attack.value=.004,I.release.value=.18,n.connect(I).connect(t.destination),s=t.createGain(),r=t.createGain(),a=t.createBiquadFilter(),a.type="lowpass",a.frequency.value=18e3,a.Q.value=.4,s.connect(a).connect(n),r.connect(n),M(),m("sons").then(()=>m("m0")).then(()=>{for(let q of["m1","m2","m3"])m(q)})}function M(){t&&(p(n.gain,i.snd?.95:0,.05),p(s.gain,(e.mus??.8)*.95,.05),p(r.gain,(e.sfx??1)*.8,.05))}function x(I,q=1,H=1,ne=0){if(!t||!f.sons||i.speed>4)return;let[ye,Se]=X_[I],K=t.createBufferSource(),fe=t.createGain();K.buffer=f.sons,K.playbackRate.value=H,fe.gain.value=q,K.connect(fe).connect(r),K.start(t.currentTime+ne,Math.max(0,ye+h),Se),K.onended=()=>{K.disconnect(),fe.disconnect()}}let R=(I,q,H,ne=.05)=>{g[I]=(g[I]||0)%q+1,x(I+g[I],H,1-ne+Math.random()*ne*2)};function w(I=.5){for(let q in o){let{s:H,g:ne}=o[q];p(ne.gain,0,I),H.stop(t.currentTime+I*5),H.onended=()=>{H.disconnect(),ne.disconnect()}}o={},l=""}function T(I){let q=t.createBufferSource(),H=t.createGain(),ne=Y_[I];q.buffer=f[I],q.loop=!0,q.loopStart=hf,q.loopEnd=hf+ne,H.gain.value=0,q.connect(H).connect(s);let ye=((t.currentTime+.06-c)%ne+ne)%ne;q.start(t.currentTime+.06,hf+ye),o[I]={s:q,g:H,v:0}}let A=0;function S(I){if(!t||t.state!="running"||i.speed>4)return;z();let q=(ye,Se,K)=>{if(!o[ye]){if(!f[ye]||!Se)return;T(ye)}let fe=o[ye];fe.v!=Se&&(fe.v=Se,p(fe.g.gain,Se,K))},H=I.mode;H!=l&&(l&&w(H=="fin"?.25:.45),l=H,c=t.currentTime+.06),H=="titre"?q("m0",1,1.1):H=="combat"&&(q("m1",1,.25),q("m2",I.menu?.3:1,I.menu?.9:.16),q("m3",I.phase2?I.menu?.35:.95:0,I.phase2?.5:.8));let ne=I.pause?600:t.currentTime<A?1500:18e3;a.k!=ne&&(a.k=ne,p(a.frequency,ne,ne<2e3?.05:.35))}let y="",C=null;function F(I){y=I||"",t&&y&&m(y).then(()=>y=="vent"&&m("glace"))}function z(){if(C&&C.n!=y){let I=C;C=null,p(I.g.gain,0,.4),I.s.stop(t.currentTime+2),I.s.onended=()=>{I.s.disconnect(),I.g.disconnect()}}if(!C&&y){if(!f[y]){d[y]||F(y);return}let I=t.createBufferSource(),q=t.createGain();I.buffer=f[y],I.loop=!0,I.loopStart=.1,I.loopEnd=24.1,q.gain.value=0,I.connect(q).connect(r),I.start(t.currentTime,Math.random()*20),p(q.gain,y=="vent"?.42:.55,1.2),C={n:y,s:I,g:q}}}let O=(I=1)=>{if(!t||!f.glace||i.speed>4)return;let q=t.createBufferSource(),H=t.createGain();q.buffer=f.glace,q.playbackRate.value=.7+Math.random()*.6,H.gain.value=I*.5,q.connect(H).connect(r),q.start(),q.onended=()=>{q.disconnect(),H.disconnect()}},Z=I=>{t&&(A=t.currentTime+I)},k={glace:O,hit:()=>R("hit",2,1),swing:()=>R("swing",2,.9),parry:()=>{R("parry",2,1,.03),Z(.35)},dodge:()=>x("dodge",.9),cast:()=>x("cast"),heal:()=>x("heal"),good:()=>x("good",.9),perf:()=>x("perf"),bad:()=>x("bad"),warn:()=>x("warn"),brk:()=>{x("brk"),Z(.8)},slam:(I=1)=>x("slam",Math.min(1.1,.75+I*.25),1.04-.06*I),step:()=>R("step",2,.8,.08),land:()=>x("land"),charge:I=>x("charge",.9,I?Math.max(.75,Math.min(1.8,1.05/I)):1),tir:I=>{x("mtir",1,I=="orbe"?.86:I=="ciel"?.74:1)},boum:(I=1)=>x("mboum",Math.min(1.1,.6+I*.45),1.08-.08*I),inhale:()=>x("inhale"),trumpet:(I,q)=>{x(q?"cri2":"cri",1),Z(I||1.5)},rire:(I,q)=>{x(q?"rire2":"rire",1),Z(1.8)},bell:()=>x("bell"),ui:()=>x("ui"),victoire:()=>x("victoire"),defaite:()=>x("defaite")},J=I=>{i.pauseSon=I,t&&(I?t.suspend().catch(()=>{}):t.resume().catch(()=>{}))};return document.addEventListener("visibilitychange",()=>J(document.hidden)),{S:k,amb:F,start:_,vol:M,tick:S,pause:J,load:async()=>{for(let I of["sons","m0","m1","m2","m3"])await v(I)},info:()=>({etat:t?.state,prets:Object.keys(f),lieu:C?.n,couches:Object.fromEntries(Object.entries(o).map(([I,q])=>[I,+q.g.gain.value.toFixed(2)])),mode:l,off:h})}}function rm(i,e,t){let n=(a,o,l,c)=>()=>{let h=a.a.g.position,u=1+(a.a.h/2.35-1)*.8,f=a.a.id=="karu"?1.2:Math.max(1,u);return[h.x+o*f,l*u,h.z+c*f]},s=(a,o)=>{i.calm||(e.smF=a,e.smT=o)},r={slow:s,menu(a,o){let l=(h,u,f=5)=>i.cine(h,{cut:u,k:f,then:()=>{if(!e.menu||i.calm){i.cn.then=null;return}let d=c[r.mi++%c.length];i.mp=1,l(d(),!0)}}),c=[()=>[{t:0,p:n(a,2,.7,-2),l:n(a,.14,1.38,.32),f:39,r:.05},{t:4.4,p:n(a,1.5,1,-2.45),l:n(a,.14,1.5,.1),f:37,r:.015,e:"lin"}],()=>[{t:0,p:n(a,-1.9,2.05,-1.55),l:n(o,0,1.25,.75),f:27,r:-.02},{t:4.4,p:n(a,-1.5,1.7,-1.75),l:n(o,0,1.35,.7),f:24,r:.01,e:"lin"}],()=>[{t:0,p:()=>[-1.5,.5,8],l:()=>[.15,1.05,0],f:48,r:-.02},{t:5,p:()=>[.5,.75,7.5],l:()=>[.35,1,0],f:48,r:.015,e:"lin"}],()=>a.a.F?[{t:0,p:n(a,2.3,.75,1.9),l:n(a,.2,1.2,0),f:37,r:-.05},{t:4.4,p:n(a,1.9,1.35,2.1),l:n(a,.25,1.45,0),f:33,r:.01}]:[{t:0,p:n(a,.95,.8,2.3),l:n(a,1,.98,0),f:32,r:-.05},{t:1.2,p:n(a,.9,.9,2.35),l:n(a,.95,1.05,0),f:32,r:-.04},{t:4.4,p:n(a,.75,1.45,2.45),l:n(a,.65,1.68,0),f:31,r:.01}],()=>[{t:0,p:n(a,-2.2,4.7,3.9),l:()=>[.7,.3,.6],f:43,r:.04},{t:4.8,p:n(a,-2.9,3.1,3.2),l:()=>[.6,.7,.7],f:41,r:0,e:"lin"}],()=>[{t:0,p:n(a,-2.3,1.15,1.75),l:n(a,4,1.5,.95),f:38,r:-.02},{t:5,p:n(a,-2.9,1.7,1.35),l:n(a,4.2,1.38,.85),f:40,r:.01,e:"lin"}]];r.mi??=0,i.mp=0,l([{t:0,p:n(a,-2.6,1,2.4),l:n(a,2.6,1.4,.4),f:41,r:-.03},{t:1.1,p:n(a,-3.1,1.72,1.3),l:n(a,4.3,1.36,.82),f:41,r:.012},{t:4.4,p:n(a,-2.75,1.9,1.75),l:n(a,4.3,1.36,.9),f:40,r:0,e:"lin"}],!1)},menu3(a){let o=a.pas,l=i.w,c=i.h,h=l<560,u=!h&&c<500,f=a.a.id=="karu",d=l<c*.7?1.5:l<c?1.25:1,g=-5.45,v=3.3,m=i.cam.clone(),p=t(),_=h?{g:.27,d:.87,y:.4,X:.13,Y:.475}:u?{g:.295,d:.565,y:.56,X:.065,Y:.4}:{g:.34,d:.62,y:.46,X:.13,Y:.33};f&&(_.X-=h?.02:.012);let M=q=>{m.position.set(g,q[1],q[0]),m.fov=q[4],m.up.set(0,1,0),m.lookAt(v,q[3],q[2]),m.updateProjectionMatrix(),m.updateMatrixWorld();let H=(fe,de,le)=>(p.set(fe,de,le).project(m),[(p.x+1)/2,(1-p.y)/2]),ne=H(3.2,1.2,-2.7),ye=H(3.2,1.2,2.7),Se=H(3.9,1.2,0),K=H(o[0],a.a.h*.93,o[1]);return[ne[0]-_.g,ye[0]-_.d,(Se[1]-_.y)*.7,K[0]-_.X,(K[1]-_.Y)*.5,(q[4]-45)*4e-4]},x=[o[1]+1.2,1.9,.5,1.2,45],R=1e9,w=x;for(let q=0;q<40;q++){let H=M(x),ne=H.reduce((de,le)=>de+le*le,0);ne<R&&(R=ne,w=x);let ye=x.map((de,le)=>{let Te=le==4?.1:.01,N=[...x];return N[le]+=Te,M(N).map((he,ve)=>(he-H[ve])/Te)}),Se=x.map((de,le)=>[...x.map((Te,N)=>ye[le].reduce((he,ve,pe)=>he+ve*ye[N][pe],0)*(le==N?1.02:1)+(le==N?1e-7:0)),-ye[le].reduce((Te,N,he)=>Te+N*H[he],0)]);for(let de=0;de<5;de++){let le=de;for(let Te=de+1;Te<5;Te++)Math.abs(Se[Te][de])>Math.abs(Se[le][de])&&(le=Te);[Se[de],Se[le]]=[Se[le],Se[de]];for(let Te=0;Te<5;Te++)if(Te!=de){let N=Se[Te][de]/Se[de][de];for(let he=de;he<6;he++)Se[Te][he]-=N*Se[de][he]}}let K=[-3.5,.9,-9,-6,24],fe=[5.5,3.6,9,6,78];x=x.map((de,le)=>Math.max(K[le],Math.min(fe[le],de+Math.max(le==4?-8:-1,Math.min(le==4?8:1,Se[le][5]/Se[le][le])))))}let[T,A,S,y,C]=w,F=C/(l<c?1.42:1),z=()=>[v,y,S],O=(q,H,ne)=>()=>[v+(g+q-v)/d,y+(A+H-y)/d,S+(T+ne-S)/d],Z=O(0,0,0);r.sol=[R,...w],i.cine([{t:0,p:O(-.35,.3,.5),l:z,f:F*1.04,r:-.015},{t:1.1,p:Z,l:z,f:F,r:0,e:"out"},{t:9e3,p:Z,l:z,f:F,r:0}],{k:7,cut:!0})},cut(){let a=!!i.mp;return i.mp=0,a},dash(a,o){i.radC.copy(o.a.g.position).setY(1.2),i.rad=.085,i.cine([{t:.1,p:n(a,-2.6,.75,1.75),l:n(a,1.3,1.45,0),f:50,r:.05,e:"out"},{t:.36,p:n(a,-1.1,.7,3.5),l:n(a,1.1,1.4,0),f:53,r:-.06},{t:.62,p:n(a,1.5,.9,4),l:n(a,.8,1.5,0),f:45,r:.03}],{k:11,cut:r.cut()})},wind(a,o,l,c){let h=c/1e3;l%3==0?i.cine([{t:.16,p:n(o,.45,1,4),l:n(a,.85,1.6,0),f:42,r:.05},{t:h+.3,p:n(o,-.2,.68,3.7),l:n(a,.75,1.72,0),f:38,r:.08}],{k:9}):l%3==1?i.cine([{t:.2,p:n(a,-1.75,2.35,1.85),l:n(o,-.4,1.05,0),f:44,r:-.06},{t:h+.3,p:n(a,-1.35,2.6,1.45),l:n(o,-.5,1,0),f:38,r:-.09}],{k:10}):i.cine([{t:.2,p:n(a,1.45,.5,3.4),l:n(a,.7,1.6,0),f:52,r:.12},{t:h+.3,p:n(a,1.2,.4,3.1),l:n(a,.65,1.72,0),f:46,r:.15}],{k:10})},hit(a,o,l,c){let h=l%2?-1:1;i.cine([{t:.11,p:n(o,-1-.2*h,.7,4),l:n(o,-.9,1.15,0),f:45,r:-.1*h,e:"in"},{t:.55,p:n(o,-1.7-.5*h,.85,4.2),l:n(o,-.9,1.25,0),f:42,r:-.05*h,e:"out"},{t:1.6,p:n(o,-2.4-.5*h,1.25,4.6),l:n(o,-.9,1.32,0),f:39,r:0}],{k:15}),c&&s(.28,190)},back(a){i.cine([{t:.24,p:n(a,-1.5,.75,3.6),l:n(a,.2,1.35,0),f:42,r:-.04},{t:.66,p:n(a,.4,.6,3.9),l:n(a,.15,1.3,0),f:45,r:.05},{t:1.5,p:n(a,1,1.15,4.1),l:n(a,.9,1.35,0),f:39,r:.01,e:"out"}],{k:8})},foeBack(a,o){i.cine([{t:.26,p:n(a,-1.9,1,2.5),l:n(o,-.2,1.35,0),f:40,r:.03},{t:.66,p:n(a,-2.2,.85,2.3),l:n(o,0,1.3,0),f:38,r:-.03},{t:1.5,p:n(a,-2.5,1.2,2.1),l:n(o,-.2,1.35,.2),f:38,r:0,e:"out"}],{k:7})},foeRun(a,o){i.radC.copy(a.a.g.position).setY(1.2),i.cine([{t:.25,p:n(a,-2.5,1.15,1.9),l:n(o,-.4,1.35,0),f:43,r:-.035},{t:.75,p:n(a,-2.15,1.35,2.35),l:n(a,1.5,1.45,0),f:40,r:-.01}],{k:7})},foeWind(a,o,l,c,h){let u=l%2?-1:1,f=c/1e3,d=a.a.g.position;if(o.a.h>3){let g=o.a.g.position,v=h?-3.6:-3.3,m=h?2.4:3.5;i.cine([{t:.25,p:()=>[d.x+v,1,d.z+m],l:()=>[h?g.x-1:(d.x+g.x)/2+.3,1.75,d.z],f:47,r:.025*u},{t:f+.1,p:()=>[d.x+v+.5,.8,d.z+m-.15],l:()=>[h?g.x-.8:(d.x+g.x)/2+.35,1.95,d.z],f:43,r:.06*u}],{k:7});return}if(h&&e.trio){let g=o.a.g.position,v=a.a.id=="karu"?2.3:1.7,m=(p,_,M)=>()=>{let x=g.x-d.x,R=g.z-d.z,w=Math.hypot(x,R)||1;return[d.x-x/w*p-R/w*_,M,d.z-R/w*p+x/w*_]};i.cine([{t:.3,p:m(3,v,1.55),l:()=>[g.x,1.25,g.z],f:40,r:.02*u},{t:f,p:m(2.4,v,1.4),l:()=>[g.x,1.35,g.z],f:32,r:.04*u}],{k:6});return}h?i.cine([{t:.3,p:n(a,-2.45,1,1.75),l:n(o,-.3,1.6,0),f:40,r:.03},{t:f,p:n(a,-1.9,.8,1.6),l:n(o,0,1.75,0),f:31,r:.055}],{k:6}):i.cine([{t:.22,p:n(a,-2.1,1.3,2.35+.1*u),l:n(a,1.4,1.55,0),f:40,r:.025*u},{t:f+.1,p:n(a,-1.65,.98,2.25),l:n(a,1.35,1.78,0),f:34.5,r:.06*u}],{k:7})},foeHit(a,o,l){let c=o%2?-1:1,h=a.a.g.position;if(l?.a.h>3){i.cine([{t:.1,p:()=>[h.x-2.7,.8,h.z+3.4],l:()=>[h.x+1,1.35,h.z],f:48,r:-.07*c,e:"in"},{t:.7,p:()=>[h.x-3.1,1.1,h.z+3.6],l:()=>[h.x+1.2,1.7,h.z],f:46,r:0,e:"out"}],{k:14});return}i.cine([{t:.1,p:n(a,-1.6,.85,2.35),l:n(a,.75,1.1,0),f:44,r:-.07*c,e:"in"},{t:.7,p:n(a,-2.05,1.15,2.5),l:n(a,1.1,1.3,0),f:40,r:0,e:"out"}],{k:14})},parry(a){i.punch(-6,.045,.07),i.radC.copy(a.a.g.position).setY(1.4),i.rad=.11,s(.16,210),i.cine([{t:.06,p:n(a,-.7,1.1,3.2),l:n(a,.95,1.5,0),f:40,r:.07,e:"out"},{t:.7,p:n(a,.1,1,3.7),l:n(a,1.05,1.45,0),f:41,r:.02}],{k:13})},dodge(a){i.punch(4,.03,.03),s(.4,130),i.cine([{t:.3,p:n(a,-.9,.9,3),l:n(a,.9,1.15,0),f:45,r:-.05,e:"out"}],{k:9})},counter(a,o,l){let c=l/1e3;i.cine([{t:.14,p:n(a,1.6,.5,3.4),l:n(a,.7,1.5,0),f:50,r:.11,e:"out"},{t:c+.25,p:n(a,1.3,.4,3),l:n(a,.6,1.75,0),f:45,r:.14}],{k:13}),s(.62,l*.8)},inhale(a,o){i.cine([{t:.12,p:n(a,2.7*o,1,1.7),l:n(a,.05*o,1.6,0),f:38,r:-.03},{t:.9,p:n(a,1.95*o,.82,1.15),l:n(a,.12*o,1.72,0),f:31,r:-.055}],{k:7,cut:r.cut()})},roar(a,o,l){i.radC.set(a.a.g.position.x+.5*o,1.75,0),i.rad=.22,i.punch(16,.05,.16),i.cine([{t:.14,p:n(a,2.35*o,.55,1.35),l:n(a,.3*o,1.55,0),f:46,r:.05,e:"out"},{t:l,p:n(a,3.1*o,.7,2),l:n(a,.25*o,1.5,0),f:43,r:.02}],{k:12})},sort(a,o,l,c,h){let u=c/1e3+.3;h=="ciel"?i.cine([{t:.2,p:n(a,-2.5,.55,2.6),l:n(a,1.8,2.1,0),f:46,r:.05},{t:u,p:n(a,-2.1,.45,2.9),l:n(a,2.2,2.25,0),f:43,r:.02}],{k:7,cut:r.cut()}):l%2?i.cine([{t:.2,p:n(a,-1.7,2.5,-1.9),l:n(o,-2,1.2,.2),f:42,r:-.05},{t:u,p:n(a,-1.3,2.3,-1.7),l:n(o,-1.8,1.25,.2),f:37,r:-.02}],{k:8,cut:r.cut()}):i.cine([{t:.2,p:n(a,-2.7,.9,2.7),l:n(o,-3.6,1.45,0),f:46,r:.04},{t:u,p:n(a,-2.3,.75,2.8),l:n(o,-3.4,1.5,0),f:41,r:.06}],{k:7,cut:r.cut()})},vol(a,o,l,c){let h=l%2?-1:1;i.radC.copy(o.a.g.position).setY(1.3),i.rad=Math.max(i.rad,.06),c=="ciel"?i.cine([{t:.16,p:n(o,-3.6,.5,3.4),l:n(o,-.3,2.6,0),f:50,r:-.05*h},{t:.46,p:n(o,-3.4,.5,3.5),l:n(o,0,1.2,0),f:46,r:.05*h,e:"in"},{t:1.4,p:n(o,-3.2,.9,3.9),l:n(o,0,1.3,0),f:40,r:0}],{k:11}):i.cine([{t:.1,p:n(a,1.4,1.1,2.7),l:n(o,-1.5,1.35,0),f:50,r:.05*h},{t:c=="orbe"?.5:.36,p:n(o,-2.6,.75,3.1),l:n(o,-.1,1.3,0),f:46,r:-.07*h,e:"in"},{t:1.4,p:n(o,-3,1.1,3.8),l:n(o,-.2,1.3,0),f:40,r:0,e:"out"}],{k:12})},apres(a){i.cine([{t:1.1,p:n(a,1.5,1.2,4.4),l:n(a,1,1.35,0),f:39,r:0}],{k:4})},rage(a){i.cine([{t:0,p:n(a,3.5,.55,2),l:n(a,.5,1.45,0),f:40,r:.04},{t:.55,p:n(a,3.3,.6,2.3),l:n(a,.5,1.3,0),f:38,r:-.03},{t:1.25,p:n(a,2.6,.5,3.2),l:n(a,.6,1.25,0),f:41,r:.05},{t:1.95,p:n(a,1.9,.42,3.9),l:n(a,.6,1.55,0),f:40,r:-.04},{t:2.2,p:n(a,1.7,.5,3.7),l:n(a,.7,1,0),f:44,r:.06,e:"in"},{t:3.2,p:n(a,2.3,.75,3),l:n(a,.35,1.35,0),f:35,r:.01}],{cut:!0,k:9})},win(a){let o=a.a.g.position,l=null;i.cine([{t:0,p:n(a,2.4,.6,1.8),l:n(a,0,1.5,0),f:38,r:.03},{t:1.2,p:()=>{l??=i.t;let c=.62+(i.t-l)*.07;return[o.x+Math.cos(c)*3.2,.75+Math.min(1,(i.t-l)*.06),o.z+Math.sin(c)*3.2]},l:n(a,.25,1.5,0),f:36,r:.015}],{k:4})},lose(a){i.cine([{t:.6,p:n(a,1.8,.5,2.4),l:n(a,.2,.7,0),f:40,r:-.06},{t:5,p:n(a,.4,4.6,2.6),l:n(a,0,.2,0),f:44,r:-.02}],{k:3})}};return r}var j_=[16732058,4175103,16761405],$_=[16734744,16722490,16752704],xi=(i,e)=>i+Math.random()*(e-i);function am(i,e,t,n){let s,r=()=>s||=(()=>{let m=document.createElement("canvas");m.width=m.height=512;let p=m.getContext("2d");p.translate(256,256),p.strokeStyle=p.fillStyle="#fff",p.lineCap="round";let _=(x,R,w=1)=>{p.globalAlpha=w,p.lineWidth=R,p.beginPath(),p.arc(0,0,x,0,7),p.stroke()};_(244,5),_(232,2,.7),_(186,3),_(92,3),_(84,1.5,.6),p.globalAlpha=.8,p.lineWidth=7;for(let x=0;x<6;x++){p.beginPath();for(let R=0;R<=40;R++){let w=8+R*1.85,T=x*Math.PI/3+R*.052;p.lineTo(Math.cos(T)*w,Math.sin(T)*w)}p.stroke()}p.globalAlpha=.9,p.lineWidth=2.5;for(let x=0;x<2;x++){p.beginPath();for(let R=0;R<4;R++){let w=R*Math.PI*2/3+x*Math.PI/3;p.lineTo(Math.cos(w)*184,Math.sin(w)*184)}p.stroke()}p.lineWidth=4;for(let x=0;x<18;x++){p.save(),p.rotate(x*Math.PI/9),p.translate(209,0),p.beginPath();let R=x*7%5;R<2?(p.moveTo(-10,-9),p.lineTo(10,0),p.lineTo(-10,9)):R<4?(p.arc(0,0,9,0,4.4),p.moveTo(-3,0),p.lineTo(12,0)):(p.moveTo(-11,0),p.lineTo(11,0),p.moveTo(0,-10),p.lineTo(0,10)),p.stroke(),p.restore()}let M=new Vr(m);return M.anisotropy=4,M})(),a=new dn(2,2),o=m=>m.pal||(m.dark?$_:j_),l=(m,p)=>new xe(m).multiplyScalar(p);i.moules.rune=()=>new $e(a,new Dt({map:r(),transparent:!0,blending:Nt,depthWrite:!1,side:vt}));function c(m,p,_,M,{up:x,k:R=2.2,tour:w=1.2,y:T}={}){let A=i.prends("rune");A.material.color.copy(l(p,R)),A.rotation.set(0,0,0),A.scale.setScalar(.01),A.position.copy(m),x?A.rotation.y=x:A.rotation.x=-Math.PI/2;let S=A.material.color.clone();return i.fx.push({t:0,d:M,f:y=>{let C=Math.min(1,y*6)*Math.min(1,(1-y)*4),F=1-(1-Math.min(1,y*4))**3;A.scale.setScalar(_*(.35+.65*F)),A.rotation.z=y*M*w,A.material.color.copy(S).multiplyScalar(C),T&&A.position.copy(T())},e:()=>i.rends(A)}),A}let h=t(),u=new Wr(1,24,16),f;i.moules.bille=()=>new $e(u,new rt({uniforms:{t:i.U.t,c0:{value:new xe},c1:{value:new xe},c2:{value:new xe}},vertexShader:"varying vec3 n,v;varying vec3 p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t;uniform vec3 c0,c1,c2;void main(){float r=length(p.xy),s=fract(atan(p.y,p.x)/6.2832*2.+r*1.1-t*1.4)*3.;vec3 c=mix(mix(c0,c1,smoothstep(.85,1.,s)),c2,smoothstep(1.85,2.,s));c=mix(c,c0,smoothstep(2.85,3.,s));float f=pow(1.-abs(dot(n,v)),2.);gl_FragColor=vec4(c*(.75+f*2.6)+f*.6,1.);}"})),i.moules.colonne=()=>new $e(f||=new vs(1,1,1,40,1,!0),new rt({transparent:!0,depthWrite:!1,side:vt,blending:Nt,uniforms:{a:{value:1},t:i.U.t,c0:{value:new xe},c1:{value:new xe},c2:{value:new xe}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float a,t;uniform vec3 c0,c1,c2;void main(){float s=fract(u.x*3.+u.y*1.4-t*1.6)*3.;vec3 c=mix(mix(c0,c1,smoothstep(.6,1.4,s)),c2,smoothstep(1.6,2.4,s));c=mix(c,c0,smoothstep(2.5,3.,s));c*=.55+.45*sin(u.x*44.+t*3.);float e=smoothstep(.0,.08,u.y)*pow(1.-u.y,1.6);gl_FragColor=vec4(c*e*a*1.25,1.);}"}));let d=(m,p,_)=>{let M=i.sprite(m,p*.62),x=i.sprite(16777215,p*.22),R=i.prends("bille");M.material.opacity=.75;for(let w=0;w<3;w++)R.material.uniforms["c"+w].value.copy(l(_[w],1.5));return R.position.y=-40,{set(w,T=1){M.position.copy(w),x.position.copy(w),R.position.copy(w),M.scale.setScalar(p*.62*T*(1+Math.sin(i.t*40)*.06)),x.scale.setScalar(p*.22*T),R.scale.setScalar(p*.13*T),R.lookAt(i.cam.position)},fin(){i.rends(M,x,R)}}},g=(m,p,_,M,x=.16)=>{let R=t(-p.z,0,p.x).normalize(),w=t().crossVectors(R,p).normalize();for(let T=0;T<3;T++){let A=_+T*2.094;h.copy(m).addScaledVector(R,Math.cos(A)*x).addScaledVector(w,Math.sin(A)*x),i.burst(h,M[T],1,.25,0,.2,.55)}},v={charge(m,p,_=1,M=!0){let x=o(m),R=p/1e3,w=d(x[0],.95*_,x),T=t();M&&c(m.g.position.clone().setY(.035),x[0],1.35,R+.35,{tour:1.8}),n.charge(R),i.fx.push({t:0,d:R,f:A=>{m.tip(T),w.set(T,.15+A*.95),i.light(T,x[0],8+A*16);for(let S=0;S<2;S++){let y=Math.random()*6.28,C=xi(-1,1),F=xi(.7,1.3),z=Math.sqrt(1-C*C),O=i.pi%i.N;h.set(T.x+Math.cos(y)*z*F,T.y+C*F,T.z+Math.sin(y)*z*F),i.burst(h,x[i.pi%3],1,0,0,0,.38);let Z=i.pv[O];Z.v=[(T.x-h.x)*2.6,(T.y-h.y)*2.6,(T.z-h.z)*2.6],Z.g=0}},e:()=>w.fin()})},lance(m,p,_,M="tir",x=0,R=1){let w=o(m),T=M=="ciel"?t(p.x-1.6*Math.sign(p.x-m.g.position.x)+xi(-.5,.5),8.2,p.z+xi(-1.4,-.4)):m.tip(t()),A=p.clone(),S=(x+({orbe:1,ciel:2}[M]||0))%3,y=d(w[S],(M=="ciel"?1.8:M=="orbe"?1.5:1.25)*R,w),C=t(),F=T.clone(),z=t(),O=M=="orbe"?(x%2?-1:1)*1.5:0;M!="ciel"?(c(T,w[S],.95,.5,{up:Math.PI/2,k:3,tour:5}),i.burst(T,w[(x+1)%3],22,3.2,.4,2,.45)):c(t(p.x,.04,p.z),w[S],1.5,_/1e3+.3,{k:2.6,tour:3}),n.tir(M),i.fx.push({t:0,d:_/1e3,f:Z=>{let k=M=="ciel"?Z*Z:Z**1.25;C.lerpVectors(T,A,k),O?(C.z+=Math.sin(Z*Math.PI)*O,C.y+=Math.sin(Z*Math.PI)*.45):M=="tir"&&(C.y+=Math.sin(Z*Math.PI)*.18),z.copy(C).sub(F);let J=z.length();J>1e-4?z.divideScalar(J):z.set(1,0,0);for(let I=0;I<3;I++)g(h.lerpVectors(F,C,I/3).clone(),z,Z*26+I*.5,w,M=="orbe"?.24:.15);F.copy(C),y.set(C),i.light(C,w[S],22)},e:()=>y.fin()})},boum(m,p,_=0,M=1,x){let R=o(m);for(let T=0;T<3;T++)i.burst(p,R[T],Math.round(26*M),5.6*M,1,6,.65);i.wave(p,R[_%3],2*M,.38,!1),i.light(p,R[_%3],60),c(p.clone(),R[(_+1)%3],1.25*M,.45,{up:Math.PI/2,k:3.2,tour:6});let w=t(p.x,.05,p.z);i.wave(w,R[_%3],2.6*M,.5),i.puff(t(p.x,.3,p.z),Math.round(6*M),1.1*M),x&&i.slam(w,M),i.radC.copy(p),i.rad=Math.max(i.rad,.13*M),i.punch(5*M,.03*M,.1*M),n.boum(M)},colonne(m,p,_=1){let M=o(m),x=i.prends("colonne");x.position.set(p.x,1.6*_,p.z),x.scale.setScalar(.01);for(let R=0;R<3;R++)x.material.uniforms["c"+R].value.copy(l(M[R],1));i.fx.push({t:0,d:.75,f:R=>{x.scale.set((.4+R*.35)*_,3.2*_,(.4+R*.35)*_),x.material.uniforms.a.value=(1-R)**1.4,Math.random()<.8&&i.burst(t(p.x+xi(-.6,.6),xi(0,1.2),p.z+xi(-.6,.6)),M[i.pi%3],2,.8,4,2,.7)},e:()=>i.rends(x)}),i.light(t(p.x,1.2,p.z),M[0],60)},bouclier(m,p){let _=o(m.a),M=m.a.g.position,x=m.foe?-1:1,R=t(M.x+1.15*x,1.25,M.z+.12);if(c(R,_[2],p?1.2:.95,p?.5:.36,{up:Math.PI/2,k:p?2.3:.9,tour:p?5:2}),p){c(R,_[0],.85,.45,{up:Math.PI/2,k:1.8,tour:-6});for(let w of _)i.burst(R,w,26,5,.5,5,.5)}},veille(m,p){if(m.hp<=0||Math.random()>p*15)return;let _=m.a,M=o(_),x=Math.random()<.6?_.tip(t()):_.main.visible?_.main.localToWorld(t(0,.075,-.05)):_.tip(t());x.add(t(xi(-.12,.12),xi(-.12,.12),xi(-.12,.12))),i.burst(x,M[i.pi%3],1,.16,.25,-.5,1.1)},parade(m,p,_,M){let x=m.a,R=x.g.position,w=m.foe?-1:1,T=o(x);if(p<0)return v.charge(x,M*1e3,1+_*.12,_!=1);if(!p){n.swing();return}if(_==0)v.colonne(x,t(R.x-.6*w,0,R.z-1.7),.9),v.colonne(x,t(R.x+2.3*w,0,R.z-1.9),.9),i.slam(t(R.x+.75*w,0,R.z+.1),.75),n.boum(.8),c(t(R.x,.05,R.z),T[1],3.2,1.6,{k:2.4,tour:1});else if(_==1){for(let A=0;A<2;A++)v.lance(x,t(R.x+5.4*w,2.6,R.z-1.5+A),520,"orbe",A);e.timers.push({at:e.t+520,r:()=>v.boum(x,t(R.x+5.4*w,2.6,R.z-1),1,.9)})}else for(let A=0;A<6;A++){let S=t(R.x+(1+A*.62)*w,.25,R.z+(A%2?1.5:-1.7)*(.8+A*.08));e.timers.push({at:e.t+A*105,r:()=>v.lance(x,S,330,"ciel",A,.8)}),e.timers.push({at:e.t+A*105+330,r:()=>{v.boum(x,S,A,.7,A%3==0)}})}}};return v}var Mn=[{lieu:"sanct",f:["crevard","depouille","crevard"],n:"Les d\xE9pouilles",t:"Des morts sans repos gardent l'entr\xE9e du sanctuaire.",w:"Le sanctuaire se tait",s:"Au fond de la nef, quelque chose de br\xFBl\xE9 vous observe. Il a pris un de vos visages.",pv:1},{lieu:"sanct",duel:1,f:["reflet"],n:"Le Reflet",t:"Quelque chose de br\xFBl\xE9 porte ton visage.",w:"Le Reflet est bris\xE9",s:"Derri\xE8re lui s'ouvre un escalier. Des coups de marteau montent des profondeurs.",pv:.95},{lieu:"champi",f:["brise","cisaille","brise"],n:"Les forgeliers",t:"Ils forgent les armes des Goliaths, loin du jour.",w:"La forge est froide",s:"Un tunnel remonte vers le col gel\xE9. L\xE0-haut, les Goliaths ont vu vos torches.",pv:1.3},{lieu:"mont",f:["goliath","korrak","goliath"],n:"Les goliaths",t:"Korrak et les siens tiennent le col.",w:"Le col est \xE0 vous",s:"Korrak est tomb\xE9. Son chef descend du glacier, les poings en feu, et r\xE9clame un combat d'honneur.",pv:1.4},{lieu:"mont",duel:1,f:["zanror"],n:"Zanror",t:"Le chef des Goliaths te toise de toute sa hauteur.",w:"Zanror est \xE0 terre",s:"",pv:1}],om=.25,lm=.25,Dn={coeur:{g:"survie",n:"C\u0153ur de g\xE9ant",d:"+30 PV au maximum pour toute la guilde.",x:2,pvm:30},peau:{g:"survie",n:"Peau de pierre",d:"Tous les d\xE9g\xE2ts re\xE7us baissent de 12 %.",x:2,res:.12},soif:{g:"survie",n:"Soif de sang",d:"Chaque parade r\xE9ussie rend 7 PV.",x:2,soif:7},festin:{g:"survie",n:"Festin",d:"La guilde r\xE9cup\xE8re tout de suite la moiti\xE9 de sa vie.",x:9,go:"festin"},besace:{g:"survie",n:"Besace pleine",d:"2 potions de soin et 1 \xE9ther de plus.",x:9,go:"besace"},lames:{g:"force",n:"Lames aff\xFBt\xE9es",d:"+15 % de d\xE9g\xE2ts pour toute la guilde.",x:2,dmg:.15},elan:{g:"force",n:"\xC9lan",d:"Chaque h\xE9ros commence le combat avec 2 PA de plus.",x:2,pa:2},reflexes:{g:"force",n:"R\xE9flexes",d:"La fen\xEAtre de parade est plus large d'un quart.",x:2,par:.25},riposte:{g:"force",n:"Riposte",d:"Les contre-attaques font 60 % de d\xE9g\xE2ts en plus.",x:2,rip:.6},brise:{g:"force",n:"Brise-garde",d:"Les gardes ennemies c\xE8dent 35 % plus vite.",x:2,rup:.35},vent:{g:"tech",h:"tuskhan",n:"Vent de lames",d:"Tuskhan : Tourbillon blesse aussi les autres adversaires.",x:1,t:{n:"Tourbillon",tous:.6}},seisme:{g:"tech",h:"tuskhan",n:"Bras de fer",d:"Tuskhan : Fracas co\xFBte 3 PA au lieu de 4.",x:1,t:{n:"Fracas",c:3}},danse:{g:"tech",h:"karu",n:"Danse des talons",d:"Karu : Poing et talon gagne un troisi\xE8me coup, en vol.",x:1,t:{n:"Poing et talon",plus:"vol"}},souffle:{g:"tech",h:"karu",n:"Mille frappes",d:"Karu : Cent frappes co\xFBte 5 PA au lieu de 6.",x:1,t:{n:"Cent frappes",c:5}},givre:{g:"tech",h:"felipe",n:"Givre mordant",d:"Felipe : Double spirale givre la cible, qui joue moins souvent.",x:1,t:{n:"Double spirale",st:"givre"}},pluie:{g:"tech",h:"felipe",n:"Ciel ouvert",d:"Felipe : Pluie d'\xE9toiles co\xFBte 5 PA au lieu de 6.",x:1,t:{n:"Pluie d'\xE9toiles",c:5}}},uf=i=>({i:0,hp:{},items:i,bon:[],gain:null,tps:0,par:0,prf:0,chu:0}),ff=(i,e)=>i.bon.filter(t=>t==e).length,df=(i,e)=>i?i.bon.reduce((t,n)=>t+(Dn[n]?.[e]||0),0):0;function cm(i){return["survie","force","tech"].map(e=>{let t=Object.keys(Dn).filter(n=>Dn[n].g==e&&ff(i,n)<Dn[n].x);return t[Math.floor(Math.random()*t.length)]}).filter(Boolean)}function hm(i,e){if(!i)return e;let t=i.bon.map(n=>Dn[n]).filter(n=>n?.t&&n.h==e.id);return t.length?{...e,sk:e.sk.map(n=>{for(let{t:s}of t)if(s.n==n.n){let{plus:r,...a}=s;n={...n,...a},r&&(n.hits++,n.gv=n.gv.map(o=>[...o,r]),n.d=`${n.hits} coups encha\xEEn\xE9s`),s.tous&&(n.d="3 coups, touche tout le groupe")}return n})}:e}function eo(i){return i&&Number.isInteger(i.i)&&Mn[i.i]&&Array.isArray(i.bon)&&i.items&&i.hp?{...uf(i.items),...i,bon:i.bon.filter(e=>Dn[e]),gain:Array.isArray(i.gain)&&i.gain.every(e=>Dn[e])&&i.gain.length?i.gain:null}:null}function Jr(i){let e=new Map,t=new Map,n=i.clone();return um(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function um(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)um(i.children[n],e.children[n],t)}var $s=(i=0,e=0,t=0)=>new D(i,e,t),pf=()=>new Ct,Yn=(i,e,t)=>Math.max(e,Math.min(t,i)),io=i=>i*i*(3-2*i),Qr=Math.PI/180,As=(i,e)=>{let t=Math.abs(i),n=e*.7;return t<=n?i:Math.sign(i)*(n+(e-n)*(1-Math.exp(-(t-n)/(e-n))))},Wl=$s(.3,-.42,.86).normalize(),Z_=$s(.36,-.82,-.45),ea=class{constructor(e,t,n){this.sg=n;let s=$s(e.x*n,e.y,e.z).normalize(),r=$s(t.x*n,t.y,t.z).applyQuaternion(pf().setFromUnitVectors(s,Wl)),a=Z_.clone();for(let l of[r,a])l.addScaledVector(Wl,-l.dot(Wl)).normalize();let o=r.angleTo(a);this.p=r.lerp(a,o>1.2?.8:.6),this.p.lengthSq()<.01&&this.p.copy(a),this.p.normalize()}pole(e,t=0){let n=$s(e.x*this.sg,e.y,e.z).normalize(),s=this.p.clone().applyQuaternion(pf().setFromUnitVectors(Wl,n));return t&&s.applyAxisAngle(n,t),s.set(s.x*this.sg,s.y,s.z)}};function dm(i){let e=i.length();if(e<1e-4)return i;let t=(h,u)=>u*Math.log(1+Math.exp(h/u)),n=Yn(-i.y/e,0,1),s=Yn(i.y/e,0,1),r=Math.min(1,(i.x/e)**2),a=.2*(1-r)*(1-s)-.02-.46*n**3-.1*s;i.z=a+t(i.z-a,.05);let o=-(.04+.52*Yn((i.z/e+.1)/.9,0,1));i.x=o+t(i.x-o,.05);{let h=.46*io(Yn(1-i.z/.42,0,1)),u=i.x+.14,f=i.y,d=Math.hypot(u,f)||.001,g=h+t(d-h,.04)-t(-h,.04)*0,v=g>d?g/d:1;i.x=i.x+u*(v-1),i.y=i.y+f*(v-1)}let l=i.length(),c=Math.max(e,.5);return l>c&&i.multiplyScalar(c/l),i}var Xn=$s(),to=$s();function mf(i,e,t,n,s){Xn.set(t[e],t[e+1],t[e+2]),to.set(n[e],n[e+1],n[e+2]);let r=Xn.length()||.001,a=to.length()||.001;Xn.divideScalar(r),to.divideScalar(a);let o=1.1*Yn((.45-Xn.dot(to))/1.45,0,1),l=Yn(s,0,1),c=4*l*(1-l)*o;Xn.lerp(to,s),Xn.x+=.5*c,Xn.y-=.62*c,Xn.z+=.3*c,Xn.normalize().multiplyScalar(r+(a-r)*s),i[e]=Xn.x,i[e+1]=Xn.y,i[e+2]=Xn.z}function ql(i,e){let t=i.length-1,n=0;for(;n<t-1&&e>i[n+1];)n++;let s=Math.max(1e-4,i[n+1]-i[n]),r=Yn((e-i[n])/s,0,1),a=u=>u<=0||u>=t?0:2/(i[u+1]-i[u-1])*.5,o=Yn(a(n)*s,0,1.5),l=Yn(a(n+1)*s,0,1.5),c=r*r,h=c*r;return[n,(h-2*c+r)*o+(3*c-2*h)+(h-c)*l]}function so(i,e,t,n){i.w<0&&i.set(-i.x,-i.y,-i.z,-i.w);let s=i.x*e.x+i.y*e.y+i.z*e.z,r=Math.hypot(s,i.w)||1,a=new Ct(e.x*s/r,e.y*s/r,e.z*s/r,i.w/r),o=i.clone().multiply(a.clone().invert()),l=2*Math.atan2(s,i.w),c=2*Math.acos(Yn(Math.abs(o.w),0,1)),h=As(l,t*Qr),u=As(c,n*Qr);return h==l&&u==c?i:(a.setFromAxisAngle(e,h),c>1e-4&&o.copy(pf().slerp(o.w<0?o.set(-o.x,-o.y,-o.z,-o.w):o,u/c)),i.copy(o.multiply(a)))}var no=new sn;function Xl(i){no.setFromQuaternion(i,"YXZ");let e=no.x,t=-30*Qr,n=e<t*.7?t*.7-.3*-t*(1-Math.exp(-(t*.7-e)/(.3*-t))):e>0?As(e,58*Qr):e;return i.setFromEuler(no.set(n,As(no.y,32*Qr),As(no.z,24*Qr),"YXZ")),Math.max(0,n-e)}var ta=class{constructor(e=1){this.p=Math.random(),this.r=e,this.e=0,this.f=0,this.g=Math.random()*50,this.a=0,this.b=0}effort(e){this.e=Math.min(1,this.e+e)}pas(e,t){this.g+=e,this.e*=Math.exp(-e/5),this.f+=(Math.max(this.e,this.fat||0)-this.f)*(1-Math.exp(-2.5*e)),this.p=(this.p+e*(.235+.36*this.f)*this.r*(1+.1*Math.sin(this.g*.31)))%1;let n=this.p,s=n<.4?io(n/.4):n<.9?1-io((n-.4)/.5):0,r=t?.62+.75*this.f:0;this.a=(s-.45)*2*r;let a=(n+.92)%1,o=a<.4?io(a/.4):a<.9?1-io((a-.4)/.5):0;return this.b=(o-.45)*2*r,this}},jn=(i,e)=>(Math.sin(i*.61+e)+.62*Math.sin(i*1.07+e*2.3)+.38*Math.sin(i*1.93+e*4.1))/1.5,K_=[["armR","foreR"],["armL","foreL"],["foreR","handR"],["foreL","handL"],["legR","shinR"],["legL","shinL"]],na=class{constructor(e,t=1,n=1){this.k=t,this.u={mA:{value:[]},mB:{value:[]},mT:{value:new et(0,0,n,0)},mC:{value:e.chest.clone().lerp(e.neck,.42)},mV:{value:e.hips.clone().lerp(e.chest,.42)},mL:{value:Math.abs(e.armR.x)}};let s=e.neck.y-e.hips.y;this.u.mH={value:s};for(let[r,a]of K_){let o=e[r],l=e[a];this.u.mA.value.push(new et(o.x,o.y,o.z,0)),this.u.mB.value.push(new et(l.x,l.y,l.z,o.distanceTo(l)))}this.v=new Float32Array(6)}pas(e,t,n,s){let r=l=>2*Math.acos(Math.min(1,Math.abs(l.quaternion.w))),a=this.u.mA.value,o=[r(e.foreR),r(e.foreL),0,0,r(e.shinR),r(e.shinL)];for(let l=0;l<6;l++){let c=l<2?.75*Yn((o[l]-.3)/1.7,0,1)+.45*n:l<4?.25+.75*n:.7*Yn((o[l]-.25)/1.2,0,1)+.3*n;this.v[l]+=(c-this.v[l])*(1-Math.exp(-(c>this.v[l]?16:5)*s)),a[l].w=this.v[l]*this.k*(l<2?.15:l<4?.075:.055)}this.u.mT.value.x=t.a,this.u.mT.value.y=t.b}},Yl="uniform vec4 mA[6],mB[6];uniform vec4 mT;uniform vec3 mC,mV;uniform float mL,mH;vec3 muscle(vec3 p){vec3 o=p;for(int i=0;i<6;i++){float w=mA[i].w;vec3 d=(mB[i].xyz-mA[i].xyz)/mB[i].w,q=p-mA[i].xyz;float h=dot(q,d)/mB[i].w;if(h>0.&&h<1.){vec3 r=q-d*h*mB[i].w;float l=length(r)/mB[i].w,s=sin(3.1416*pow(h,.85));o+=r*w*s*s*(1.-smoothstep(.34,.55,l));}}float x=1.-smoothstep(mL*.75,mL*1.15,abs(p.x));vec3 a=(p-mC)/vec3(1.,mH*.34,1.);float t=exp(-a.y*a.y)*x;o+=vec3((p.x-mC.x)*.042,.010*mH,(p.z-mC.z)*.080+.006*mH)*t*mT.x;vec3 b=(p-mV)/vec3(1.,mH*.22,1.);float v=exp(-b.y*b.y)*x;o+=vec3((p.x-mV.x)*.016,0.,max(0.,p.z-mV.z)*.050)*v*mT.y*mT.z;return o;}";var mt=(i=0,e=0,t=0)=>new D(i,e,t),oi=()=>new Ct,Xe=(i,e,t)=>Math.max(e,Math.min(t,i)),Zl={},jl,$l,xf;function gm(i){let e=new DataView(i),t=e.getUint32(0,!0);xf=e.getUint32(4,!0),jl=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),$l=new Float32Array(i.slice(8+t))}async function _f(i,e,t,n,s){let r=self.createImageBitmap;self.createImageBitmap=void 0;let a,o;try{a=await new Wn().parseAsync(e,""),o=await new Wn().parseAsync(n,"")}finally{self.createImageBitmap=r}let l=a.asset.extras,c=m=>mt(...m),h={gR:c(l.gripR),aR:c(l.axR).normalize(),gL:c(l.gripL),aL:c(l.axL).normalize(),sp:l.GR-l.GL},u=new Uint32Array(t),f=[u.slice(2,2+u[0]),u.slice(2+u[0])].map(m=>Uint16Array.from(m)),d,g;{let m=o.asset.extras,[p,_]=m.poing,M=w=>{let T=[],A=[];for(let y=0;y<w.length;y+=3)(w[y]>=p&&w[y]<_?A:T).push(w[y],w[y+1],w[y+2]);let S=T.length;for(let y of A)T.push(y);return[new w.constructor(T),S]},x;a.scene.traverse(w=>{w.isSkinnedMesh&&(x=w.geometry)});let R=[x.index.array,...f].map(M);d=R.map(w=>w[1]),x.setIndex(new ft(R[0][0],1)),f=R.slice(1).map(w=>new ft(w[0],1)),g=oi().setFromRotationMatrix(new ze().makeBasis(mt(...m.B.slice(0,3)),mt(...m.B.slice(3,6)),mt(...m.B.slice(6))))}let v=new Set;for(let m of[a,o])m.scene.traverse(p=>{if(p.isMesh)for(let _ of["map","normalMap","roughnessMap","aoMap","metalnessMap"])p.material[_]&&(p.material[_].anisotropy=8,v.add(p.material[_]))});Zl[i]={id:i,src:a,mainS:o,RG:h,LOD:f,SP:d,MB:g,tex:v,h:2.35,sl0:0,sl1:0,tk:1,sg:-1,dG:mt(),fx:ao,...s}}var vm=i=>{for(let e in Zl)if(e!=i)for(let t of Zl[e].tex)t.dispose()},xm={t:{value:0}},ym=i=>xm.t.value+=i;function pm(i,e,t=1){i=i.clone(),i.side=vt,i.shadowSide=yn,i.normalScale.set(1.15,1.15),i.aoMapIntensity=1.15,i.metalness=1,t||(i.roughness=1.45),i.userData.fl={value:new et(0,0,0,0)};let n=i.userData.mu={};return i.onBeforeCompile=s=>{s.uniforms.uT=xm.t,s.uniforms.uFl=i.userData.fl;let r=!!n.mA;Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`+(r?Yl:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(r?`
#ifdef USE_SKINNING
transformed=muscle(position);
#endif`:"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT;uniform vec4 uFl;
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float crk(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 bc=diffuseColor.rgb;float rn=smoothstep(.08,.35,bc.r-2.4*max(bc.g,bc.b)*1.)*`+(e||t?"1.;":"0.;")+(e?"float lu=dot(bc,vec3(.4,.4,.2));diffuseColor.rgb=mix(vec3(lu),bc,.35)*vec3(.30,.27,.28);":"diffuseColor.rgb*=1.12;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float pu=.75+.25*sin(uT*2.3+vO.y*9.);totalEmissiveRadiance+=vec3(1.,.05,.02)*rn*pu*`+(e?"5.":"1.6")+";"+(e?"float ck=crk(vO*vec3(13.,11.,13.)+h3(floor(vO*40.))*.05);float ms=smoothstep(.30,.65,h3(floor(vO*5.)+.5).x*.4+crk(vO*4.7+3.)*.9);ck=smoothstep(.075,.0,ck)*ms*smoothstep(.02,.10,lu);totalEmissiveRadiance+=vec3(1.,.13,.03)*ck*pu*4.5;":"")+"totalEmissiveRadiance+=uFl.rgb*uFl.a*(bc*2.+.12);")},i.customProgramCacheKey=()=>"tk"+ +!!e+t+ +!!n.mA,i}var ai=0,Kl=3,gn=7,yi=11,Ut=15,bn=18,_m=22,ji=25,Mm=28,ro=31,Zs=32,Jl=35,yf=39,Ql=42,gf=[Kl,gn,yi,bn,Jl,Ql],rn=46,J_=mt(0,.72,-.04),Mf=mt(.223,-.965,.083).normalize(),bm=mt().crossVectors(Mf,mt(1,0,0)).normalize(),Q_=mt(-.266,.965,.122).addScaledVector(mt(-.043+.266,-.965,.205-.122).normalize(),.2),Ks=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=mt().crossVectors(t,n);return oi().setFromRotationMatrix(new ze().makeBasis(s,t,n))},eM=Ks(Mf,bm).invert(),Lt=(i,e,t)=>oi().setFromEuler(new sn(i,e,t)),kt=i=>i*i*(3-2*i);function $i({hip:i=[0,0,0],hy:e=0,sp:t=[0,0,0],hd:n=[0,0],G:s,D:r,N:a,L:o=[.255,.44,.09],two:l=0,fl:c=[.145,0,-.02],fr:h=[-.118,0,-.15],rp:u=[-.75,-.6,-.35],lp:f=[.8,-.5,-.45],fq:d}){let g=new Float32Array(rn),v=(m,p)=>g.set([p.x,p.y,p.z,p.w],m);return g.set(i,ai),v(Kl,Lt(0,e,0)),v(gn,Lt(...t)),v(yi,Lt(n[0],n[1],0)),g.set(s||Q_.toArray(),Ut),v(bn,r?Ks(mt(...r),mt(...a)).multiply(eM):oi()),g.set(u,_m),g.set(o,ji),g.set(f,Mm),g[ro]=l,g.set(c,Zs),v(Jl,Lt(d?d[0]:0,0,0)),g.set(h,yf),v(Ql,Lt(d?d[1]:0,0,0)),g}var ao={plante:$i({}),parade:$i({hip:[0,-.06,-.04],hy:-.18,sp:[.12,-.1,.02],hd:[.02,.24],G:[.13,.79,.3],D:[-.7,.54,.46],N:[.12,-.04,1],two:1,fl:[.18,0,.11],fr:[-.17,0,-.2],rp:[-.8,-.55,-.1],lp:[.8,-.6,.1]}),genou:$i({hip:[0,-.19,-.02],sp:[.5,0,0],hd:[.32,0],G:[-.2,.79,.19],L:[.19,.42,.22],fl:[.165,0,.14],fr:[-.13,.03,-.29],fq:[0,.9]}),inspire:$i({hip:[0,-.045,-.07],hy:-.1,sp:[-.26,-.06,0],hd:[-.1,.08],G:[-.4,.485,-.005],D:[-.04,-.4,.91],N:[1,0,0],rp:[-1,-.2,-.5],L:[.35,.5,.13],fl:[.21,0,.1],fr:[-.21,0,-.16]}),rugit:$i({hip:[0,-.115,.065],hy:0,sp:[.3,0,0],hd:[-.62,0],G:[-.405,.51,.055],D:[-.08,-.11,1],N:[1,0,0],L:[.42,.56,-.02],fl:[.225,0,.15],fr:[-.225,0,-.14],rp:[-1,-.2,-.5],lp:[.7,-.2,-.7]})},Xi=[{k:"chop",a:.1,w:.66,i:.83,ro:0},{k:"chop",a:.14,w:.66,i:.83,ro:.62},{k:"chop",a:.14,w:.66,i:.83,ro:-.58}],tM={k:"chop",a:.05,w:.66,i:.84,ro:0,sl:1},bf={...ao,plante:$i({G:[-.275,.725,.06],D:[.05,.998,-.03],N:[.5,0,.86],L:[.235,.44,.1],rp:[-.9,-.5,-.3],lp:[.9,-.3,-.6]}),genou:$i({hip:[0,-.15,-.02],sp:[.42,0,0],hd:[.3,0],G:[-.24,.74,.16],D:[.05,.92,-.38],N:[.5,0,.86],L:[.2,.42,.2],fl:[.165,0,.14],fr:[-.13,.03,-.29],fq:[0,.9],rp:[-.9,-.5,-.3]})};{let i=e=>$i({N:[.5,0,.86],rp:[-.9,-.6,-.4],lp:[.9,-.6,-.3],fl:[.15,0,.11],fr:[-.16,0,-.13],...e});Object.assign(bf,{garde:i({hip:[0,-.022,-.01],hy:-.22,sp:[.02,-.1,0],hd:[.02,.3],G:[-.29,.72,.13],D:[.04,.985,.16],L:[.21,.74,.25]}),tirA:i({hip:[0,-.03,-.045],hy:-.42,sp:[-.08,-.22,.03],hd:[0,.55],G:[-.3,.9,-.04],D:[-.22,.86,-.46],L:[.17,.8,.29]}),tirB:i({hip:[0,-.055,-.07],hy:-.55,sp:[-.12,-.3,.04],hd:[0,.72],G:[-.31,.92,-.1],D:[-.28,.62,-.73],L:[.15,.84,.31]}),tirS:i({hip:[0,-.07,.11],hy:.34,sp:[.2,.28,0],hd:[-.1,-.52],G:[-.13,.72,.33],D:[.06,.56,.83],N:[1,0,0],L:[.34,.6,-.08],fl:[.15,0,.2]}),tirT:i({hip:[0,-.05,.07],hy:.2,sp:[.12,.18,0],hd:[-.06,-.32],G:[-.18,.73,.29],D:[.04,.68,.73],N:[1,0,0],L:[.3,.62,.02],fl:[.15,0,.2]}),orbA:i({hip:[0,-.03,-.03],hy:-.1,sp:[-.1,0,0],hd:[-.12,.08],G:[-.21,.92,.14],D:[.12,.99,.05],L:[.17,.9,.22]}),orbB:i({hip:[0,-.055,-.05],hy:-.16,sp:[-.16,-.06,0],hd:[-.16,.12],G:[-.2,.97,.12],D:[.16,.98,.02],L:[.15,.95,.2]}),orbS:i({hip:[0,-.075,.09],hy:.02,sp:[.24,.04,0],hd:[-.18,0],G:[-.18,.74,.3],D:[.08,.6,.8],N:[1,0,0],L:[.16,.87,.28],fl:[.16,0,.19]}),solA:i({hip:[0,.004,-.02],hy:0,sp:[-.17,0,0],hd:[-.2,0],G:[-.22,1,.12],D:[.03,.99,.1],L:[.24,.98,.1],fl:[.15,.02,.09]}),solS:i({hip:[0,-.13,.02],hy:0,sp:[.34,0,0],hd:[-.16,0],G:[-.2,.74,.24],D:[.02,.93,-.36],L:[.3,.62,.2],fl:[.19,0,.15],fr:[-.18,0,-.15]}),cielA:i({hip:[0,-.01,-.03],hy:-.12,sp:[-.2,0,0],hd:[-.38,.06],G:[-.25,1.05,.03],D:[-.06,.97,-.22],L:[.26,1.04,.05]}),cielB:i({hip:[0,.008,-.045],hy:-.16,sp:[-.27,0,0],hd:[-.46,.06],G:[-.24,1.09,-.01],D:[-.08,.93,-.36],L:[.27,1.08,.02]}),cielS:i({hip:[0,-.1,.07],hy:.1,sp:[.36,.06,0],hd:[-.2,-.1],G:[-.18,.7,.31],D:[.05,.58,.81],N:[1,0,0],L:[.24,.7,.26],fl:[.17,0,.19]}),rireA:i({hip:[0,-.02,-.03],hy:-.05,sp:[-.2,0,0],hd:[-.22,0],G:[-.29,.74,.1],D:[.03,.99,.02],L:[.13,.66,.21],lp:[1,-.2,-.3]}),rireS:i({hip:[0,-.05,.01],hy:0,sp:[.05,0,0],hd:[-.42,0],G:[-.29,.74,.13],D:[.03,.99,-.1],L:[.12,.64,.22],lp:[1,-.2,-.3],fl:[.17,0,.08],fr:[-.17,0,-.08]}),parade:i({hip:[0,-.06,-.07],hy:-.12,sp:[.06,-.06,0],hd:[.02,.16],G:[-.1,.82,.29],D:[.24,.96,.1],L:[.16,.88,.3],fl:[.17,0,.14],fr:[-.17,0,-.2]})})}var ia={tir:{w:[[0,"garde"],[.45,"tirA"],[1,"tirB"]],s:[[0,"tirB"],[.1,"tirS"],[.38,"tirT"],[.95,"garde"]]},orbe:{w:[[0,"garde"],[.4,"orbA"],[1,"orbB"]],s:[[0,"orbB"],[.11,"orbS"],[.4,"orbS"],[1,"garde"]],tour:1},sol:{w:[[0,"garde"],[.7,"solA"],[1,"solA"]],s:[[0,"solA"],[.12,"solS"],[.55,"solS"],[1.15,"garde"]]},ciel:{w:[[0,"garde"],[.5,"cielA"],[1,"cielB"]],s:[[0,"cielB"],[.13,"cielS"],[.42,"cielS"],[1.05,"garde"]]},rire:{w:[[0,"garde"],[1,"rireA"]],s:[[0,"rireA"],[.14,"rireS"],[1.7,"rireS"],[2.3,"garde"]],ri:1}},mm=new Set(["garde","plante","genou","rireA","rireS","solS"]);{let i=t=>$i({two:1,fl:[.16,0,.08],fr:[-.17,0,-.17],rp:[-.8,-.55,-.2],lp:[.8,-.6,-.1],...t});Object.assign(ao,{taiA:i({hip:[0,-.015,-.055],hy:-.42,sp:[-.14,-.3,.05],hd:[.06,.62],G:[-.17,.97,.05],D:[-.34,.62,-.7],N:[.7,.7,0]}),taiS:i({hip:[0,-.085,.09],hy:.28,sp:[.22,.22,-.02],hd:[-.1,-.42],G:[.03,.71,.3],D:[.12,-.12,.98],N:[.7,.7,0],fl:[.17,0,.2]}),taiT:i({hip:[0,-.11,.08],hy:.46,sp:[.34,.38,-.05],hd:[-.18,-.7],G:[.14,.62,.28],D:[.66,-.56,.5],N:[.7,.7,0],fl:[.17,0,.2],fr:[-.17,0,-.17]}),remA:i({hip:[0,-.12,-.01],hy:.44,sp:[.3,.4,-.06],hd:[-.14,-.72],G:[.15,.6,.24],D:[.74,-.55,.1],N:[.7,.7,0],fl:[.17,0,.13]}),remS:i({hip:[0,-.035,.09],hy:-.12,sp:[-.02,-.16,.02],hd:[0,.26],G:[-.02,.84,.35],D:[-.02,.22,.97],N:[.7,.7,0],fl:[.17,0,.19]}),remT:i({hip:[0,0,.05],hy:-.42,sp:[-.16,-.34,.05],hd:[.06,.66],G:[-.16,1,.2],D:[-.5,.82,.28],N:[.7,.7,0],fl:[.17,0,.17],fr:[-.17,0,-.15]}),fauA:i({hip:[0,-.07,-.045],hy:-.52,sp:[.08,-.42,.02],hd:[0,.86],G:[-.22,.75,.2],D:[-.88,.14,-.32],N:[0,1,.1],fl:[.17,0,.07]}),fauS:i({hip:[0,-.09,.08],hy:.2,sp:[.12,.16,0],hd:[-.04,-.3],G:[.02,.73,.32],D:[.05,0,1],N:[0,1,0],fl:[.17,0,.2]}),fauT:i({hip:[0,-.08,.06],hy:.52,sp:[.12,.44,0],hd:[-.04,-.8],G:[.17,.73,.28],D:[.86,.08,.46],N:[0,1,0],fl:[.17,0,.19]}),vire:i({hip:[0,-.075,-.015],hy:.08,sp:[-.05,.1,0],hd:[.06,.3],G:[-.03,.74,.36],D:[-.2,.05,.98],N:[0,1,0],fl:[.17,0,.1],fr:[-.17,0,-.1]}),virB:i({hip:[0,-.1,-.02],hy:.04,sp:[-.02,.04,.1],hd:[.04,.36],G:[-.08,.72,.35],D:[-.36,.16,.92],N:[.25,1,0],fl:[.18,0,.1],fr:[-.18,0,-.1]}),marA:i({hip:[0,-.12,-.03],hy:-.36,sp:[.26,-.34,.03],hd:[-.2,.6],G:[-.22,.6,.18],D:[-.52,-.52,-.4],N:[1,0,-.3],fl:[.17,0,.1]}),marB:i({hip:[0,.01,-.05],hy:-.06,sp:[-.26,-.04,0],hd:[.1,.08],G:[-.04,1.02,.12],D:[-.05,.8,-.6],N:[1,0,0],fl:[.16,.02,.1],fq:[0,.35]}),marC:i({hip:[0,.022,-.07],hy:-.08,sp:[-.36,-.05,0],hd:[.16,.1],G:[-.04,1.05,.07],D:[-.05,.58,-.81],N:[1,0,0],fl:[.16,.05,.12],fq:[-.1,.45]}),marM:i({hip:[0,.02,.05],sp:[-.04,0,0],hd:[-.06,0],G:[-.03,1.03,.24],D:[0,.97,.24],N:[1,0,0],fl:[.17,.07,.2],fq:[-.2,.5]}),marS:i({hip:[0,-.17,.12],hy:.04,sp:[.56,.02,0],hd:[-.42,0],G:[-.02,.66,.36],D:[0,-.2,.98],N:[1,0,0],fl:[.18,0,.25],fr:[-.18,0,-.19]}),marT:i({hip:[0,-.19,.11],hy:.04,sp:[.62,.02,0],hd:[-.46,0],G:[-.02,.64,.35],D:[0,-.24,.97],N:[1,0,0],fl:[.18,0,.25],fr:[-.18,0,-.19]}),marR:i({hip:[0,-.09,.03],hy:-.1,sp:[.24,-.06,0],hd:[-.16,.12],G:[-.08,.7,.3],D:[-.1,.15,.98],N:[1,0,0],fl:[.17,0,.18]})}),Object.assign(ia,{taille:{ep:1,w:[[0,"garde"],[.75,"taiA"],[1,"taiA"]],imp:"taiS",s:[[.12,"taiT"],[.26,"taiT"],[.8,"garde"]]},remonte:{ep:1,w:[[0,"garde"],[.7,"remA"],[1,"remA"]],imp:"remS",s:[[.13,"remT"],[.26,"remT"],[.8,"garde"]]},fauche:{ep:1,w:[[0,"garde"],[.75,"fauA"],[1,"fauA"]],imp:"fauS",s:[[.13,"fauT"],[.26,"fauT"],[.8,"garde"]]},tourb1:{ep:1,tb:1,w:[[0,"garde"],[.8,"fauA"],[1,"fauA"]],yw:-.95,imp:"vire",ys:[.45,2.75,6.2832],s:[[.4,"vire"],[.95,"garde"]]},tourb2:{ep:1,tb:1,w:[[0,"vire"],[.5,"virB"],[1,"vire"]],yw:5.6,imp:"vire",ys:[6.73,9.05,12.5664],s:[[.4,"vire"],[.95,"garde"]]},tourb3:{ep:1,tb:1,w:[[0,"vire"],[.6,"virB"],[1,"fauA"]],yw:5.45,imp:"taiS",ys:[6.6,6.85,6.2832],s:[[.16,"taiT"],[.9,"garde"]]},marteau:{ep:1,saut:.055,w:[[0,"garde"],[.36,"marA"],[.74,"marB"],[1,"marC"]],via:"marM",imp:"marS",s:[[.07,"marT"],[.5,"marT"],[.8,"marR"],[1.25,"garde"]]}})}var nM=(i,e)=>[[0,i.w[i.w.length-1][1]],...i.via?[[e*.48,i.via]]:[],[e,i.imp],...i.s.map(([t,n])=>[e+t,n])],Yi=Math.PI*2;var vf=(i,e)=>i.J[e].clone(),Sm=new Float32Array(rn).fill(1);for(let i=0;i<rn;i++)Sm[i]=i<gn||i>=Zs?1.12:i<yi?1:i<Ut?.88:.92;var oo=class{constructor(e){let t=this.M=Zl[e.startsWith("felipe")?"felipe":"tuskhan"],n=t.RG;this.RG=n,this.FX=t.fx,this.look=e,this.dark=e.endsWith("_n")||e=="reflet",this.h=t.h,this.o={h:this.h,float:0},this.g=new Pt,this.rig=new Pt,this.g.add(this.rig),this.rig.scale.setScalar(this.h);let s=Jr(t.src.scene);this.rig.add(s),this.b={},s.traverse(a=>{a.isBone&&(this.b[a.name]=a),a.isMesh&&(this.mesh=a,a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.material=this.mat||=pm(a.material,this.dark,t.rouge??1))}),s.traverse(a=>{a.isSkinnedMesh?this.mesh=a:a.isMesh&&(this.epee=a)}),this.rig.add(this.epee),this.main=Jr(t.mainS.scene),this.fg={},this.main.traverse(a=>{a.isBone&&(this.fg[a.name.slice(2)]=a),a.isMesh&&(a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.material=pm(a.material,this.dark,t.rouge??1),a.material.userData.fl=this.mat.userData.fl)}),this.main.visible=!1,this.rig.add(this.main),this.fw_={g:0,r:0},this.mesh.geometry=this.mesh.geometry.clone(),this.g.userData.lod={mesh:this.mesh,full:this.mesh.geometry.index,ix:t.LOD,sp:t.SP,open:!1},this.J={},this.rest={},this.g.updateMatrixWorld(!0);let r=this.rig.matrixWorld.clone().invert();for(let a in this.b)this.J[a]=this.b[a].getWorldPosition(mt()).applyMatrix4(r),this.rest[a]=this.b[a].position.clone();this.limb={R:["armR","foreR","handR"],L:["armL","foreL","handL"],FL:["legL","shinL","footL"],FR:["legR","shinR","footR"]},this.gAx={R:n.aR,L:n.aL},this.gOff=n.gR.clone().sub(this.J.handR),this.fOff=n.gL.clone().sub(this.J.handL),this.skA=[0,1,2,3,4,5].map(a=>({d:mt(Math.sin(a*Math.PI/3),0,Math.cos(a*Math.PI/3)),a:0,v:0})),this.c=Float32Array.from(this.FX.plante),this.g_=new Float32Array(rn),this.tm=new Float32Array(rn),this.ox=new Float32Array(rn),this.ov=new Float32Array(rn),this.pc=Float32Array.from(this.c),this.cv=new Float32Array(rn),this.w=12,this.ep={},this.fa={};for(let[a,o]of[["R",-1],["L",1]]){let l=vf(this,"arm"+a),c=vf(this,"fore"+a),h=vf(this,"hand"+a),u=h.clone().sub(l).normalize(),f=c.clone().sub(l);f.addScaledVector(u,-f.dot(u)),f.length()<.02&&f.set(o*.3,-.5,-.8),this.ep[a]=new ea(h.clone().sub(l),f.normalize(),o),this.fa[a]=h.sub(c).normalize()}if(this.so=new ta(t.mage?1.1:.8),this.mu=new na(this.J,t.mage?.35:.85,t.mage?1.6:1),Object.assign(this.mat.userData.mu,this.mu.u),this.tal={FL:0,FR:0},this.gr=Math.random()*40,this.fx_=0,!t.mage&&!ao.garde){let a=new Float32Array(rn);this.src={k:"idle",t:0},this.sample(a,0),ao.garde=a}this.yr=0,this.yv=0,this.jp=0,this.t=Math.random()*6,this.name="plante",this.src={p:"plante"},this.sw=Math.floor(Math.random()*2),this.s={f:0,tk:0,el:0,st:0,z:0},this.sT={f:0,tk:0,el:0,st:0,z:0},this.sv={z:0},this.run=0,this.ph=0,this.sp={x:0,vx:0,z:0,vz:0,px:0,pz:0},this.trail=null}to(e,t=12){this.M.mage&&e.k=="idle"&&(e={p:"garde"}),this.src=e,this.w=t,this.sample(this.g_,0);let{c:n,g_:s,ox:r,ov:a,cv:o}=this;for(let l of gf){let c=0;for(let h=0;h<4;h++)c+=n[l+h]*s[l+h];if(c<0)for(let h=0;h<4;h++)n[l+h]*=-1,o[l+h]*=-1,this.pc[l+h]*=-1}for(let l=0;l<rn;l++)r[l]=n[l]-s[l],a[l]=Xe(o[l],-6,6)*.7}clip(e,t,n){let[s,r]=jl[e],a=Xe(t*30,0,r-1),o=Math.min(r-2,Math.floor(a)),l=a-o,c=(s+o)*xf,h=c+xf;for(let u=0;u<rn;u++)n[u]=$l[c+u]+($l[h+u]-$l[c+u])*l;return(r-1)/30}sample(e,t){let n=this.src,s=this.M.mage;if(n.p){if(e.set(this.FX[n.p]),s&&(this.sT.pl=+mm.has(n.p),n.p=="garde")){let a=this.t;e[ji]+=Math.sin(a*.9)*.022,e[ji+1]+=Math.sin(a*1.3+1)*.026,e[ji+2]+=Math.sin(a*.7)*.014,e[ai]+=Math.sin(a*.6)*.01,e[Ut]+=Math.sin(a*.6+.5)*.008}return}if(n.g){let a=ia[n.g],o,l;n.ph=="w"?(n.u=Math.min(1,n.u+t/n.d),o=a.w,l=n.u):(n.t+=t,o=a.ep?n.K||=nM(a,n.lead||.12):a.s,l=n.t,l>=o[o.length-1][0]&&(n.end=!0));let c=o.tt||=o.map(p=>p[0]),h=n.ph=="w",u=p=>{if(h)return ql(c,l**(.88+.3*p));let _=0;for(;_<o.length-2&&l>=o[_+1][0];)_++;let M=Xe((l-o[_][0])/(o[_+1][0]-o[_][0]),0,1);if(a.ep&&_<o.length-2){let x=o.length-1-a.s.length;return[_,_<x?x>1?_?M**(1+.25*p):M**(1.5+.3*p):M**(1.45+.35*p):_==x?1-(1-M)**(2-.4*p):kt(M)]}return[_,_==0?1-(1-M**(1+.5*p))**(2.2-.4*p):_==o.length-2?kt(Xe(M*1.25-.25*p,0,1)):kt(M)]},f=[u(0),u(.4),u(1)],d=p=>f[p<gn||p>=Zs?0:p<Ut?1:2],[g,v]=f[1];for(let p=0;p<rn;p++){let[_,M]=d(p),x=this.FX[o[_][1]],R=this.FX[o[_+1][1]];e[p]=x[p]+(R[p]-x[p])*M}for(let p of gf){let[_,M]=d(p),x=this.FX[o[_][1]],R=this.FX[o[_+1][1]],w=0;for(let A=0;A<4;A++)w+=x[p+A]*R[p+A];let T=0;for(let A=0;A<4;A++)e[p+A]=x[p+A]+((w<0?-1:1)*R[p+A]-x[p+A])*M,T+=e[p+A]**2;T=Math.sqrt(T)||1;for(let A=0;A<4;A++)e[p+A]/=T}this.sT.pl=+mm.has(o[v>.5?g+1:g][1]);let m=(p,_)=>{let M=_.multiply(new Ct(e[p],e[p+1],e[p+2],e[p+3]));e[p]=M.x,e[p+1]=M.y,e[p+2]=M.z,e[p+3]=M.w};if(a.tour&&n.ph=="w"){let p=kt(Xe(l*3,0,1))*.42,_=l*n.d*9.5;m(bn,Lt(Math.cos(_)*p,0,Math.sin(_)*p)),e[Ut]+=Math.sin(_)*.022,e[Ut+2]+=Math.cos(_)*.022,e[ji]+=Math.cos(_+2)*.05,e[ji+1]+=Math.sin(_+2)*.05}if(n.ph=="w"&&l>=.75){let p=(l-.75)*.024;e[Ut+1]+=Math.sin(this.t*61)*p,e[ji+1]+=Math.sin(this.t*53)*p}if(a.ri&&n.ph=="s"){let p=1-kt(Xe((l-1.3)/.5,0,1)),_=Math.abs(Math.sin(l*14.5))*p;e[ai+1]+=_*.016,m(gn,Lt(-_*.13,0,Math.sin(l*7)*.03*p)),m(yi,Lt(-_*.1,Math.sin(l*5)*.08*p,0)),e[ji+2]+=_*.02}return}let r=(jl[n.k][1]-1)/30;if(n.k=="idle"){n.t=((n.t||0)+t*.42)%r,this.clip("idle",n.t,e);let a=Lt(-.52,.1,0).multiply(new Ct(e[bn],e[bn+1],e[bn+2],e[bn+3]));e[bn]=a.x,e[bn+1]=a.y,e[bn+2]=a.z,e[bn+3]=a.w,e[Ut+1]-=.045,e[Ut+2]-=.03;return}if(n.at){let a=n.at;if(n.ph!="z")if(n.ph=="w"){n.u=Math.min(1,n.u+t/n.d);let o=n.u,l=o<.62?.9*(1-(1-o/.62)**2.4):.9+.1*kt((o-.62)/.38);n.t=a.a+(a.w-a.a)*l}else{let o=1.55*(a.i-a.w)/n.lead;n.v<1?(n.v=Math.min(1,n.v+t/n.lead),n.t=a.w+(a.i-a.w)*n.v**1.55):n.t+=t*(.85+(o-.85)*Math.exp(-(n.t-a.i)/.09)),n.t>=r-.05&&!n.end&&(n.end=!0)}}else n.t=Math.min(r,(n.t||0)+t*(n.r||1));if(this.clip(n.k,n.t,e),s){let a=this.FX.garde;for(let o=Ut;o<=ro;o++)e[o]=a[o];this.sT.pl=+(n.k!="death"&&n.k!="dodge")}n.at&&this.heavy(e,n),n.t>=r-.001&&!n.hold&&(n.end=!0)}heavy(e,t){let n=t.at,s=t.t<n.w?kt(Xe((t.t-n.a)/(n.w-n.a),0,1)):Math.max(0,1-(t.t-n.w)/(n.i-n.w)*1.6),r=kt(Xe((t.t-n.w)/(n.i-n.w),0,1))*(1-kt(Xe((t.t-n.i-.22)/.4,0,1))),a=(l,c,h)=>{let u=new Ct(e[l],e[l+1],e[l+2],e[l+3]),f=h?u.multiply(c):c.clone().multiply(u);e[l]=f.x,e[l+1]=f.y,e[l+2]=f.z,e[l+3]=f.w},o=Math.max(s,r);if(e[ro]=1,e[Ut+1]+=.085*s-.06*r,e[Ut+2]+=-.035*s+.045*r,e[Ut]*=1-.5*o,a(gn,Lt(-.2*s+.3*r,0,0)),a(bn,Lt(-.3*s-.02*r,0,0)),e[ai+1]+=.012*s-.075*r,e[ai+2]+=-.045*s+.1*r,e[Zs+2]+=.1*r+.03*s,e[Zs+1]+=.1*Math.sin(Math.PI*Xe((t.t-n.w+.06)/(n.i-n.w+.05),0,1))*(t.t<n.i?1:0),a(yi,Lt(.1*s-.22*r,0,0)),n.ro){let l=n.ro*o,c=Math.cos(l),h=Math.sin(l),u=e[Ut],f=e[Ut+1]-.74;e[Ut]=u*c-f*h*.55,e[Ut+1]=.74+u*h*.55+f*(.35+.65*c),a(bn,Lt(0,0,l)),a(gn,Lt(0,n.ro*(.55*s-.75*r),0))}}kick(e,t,n=0){let s=this.ov;s[gn]+=e,s[gn+1]+=t,s[ai+2]+=n,s[yi]-=e*.6,s[Ut+1]+=Math.abs(e)*.1,s[Ut+2]+=n*.5}pose(e,t=600,n){if(e=="rage"?this.apres=n:this.rg=null,this.so.effort({strike:.24,release:.2,hit:.25,dodge:.15,rage:.5,parry:.08}[e]||0),this.dead&&e!="dead"&&e!="idle!")return;let s=this.name;e=="idle!"&&(this.dead=!1,e="idle");let r=this.sT,a=t/1e3;if(this.cut=0,r.tk=r.el=0,this.M.mage){if(r.f=0,r.st=.25,e=="windup"||e=="cast"){this.to({g:n||"tir",ph:"w",u:0,d:a,t:0},Xe(6/a,7,14)),this.name=e;return}if(e=="strike"||e=="release"){let o=this.src;(!o.g||o.ph!="w")&&this.to(o={g:"tir",ph:"w",u:1,d:.1,t:0},16),o.ph="s",o.t=0,this.cut=o.g=="rire"?0:.26,o.g=="rire"&&this.onRoar?.(1.7),this.ov[ai+2]+=o.g=="rire"?0:.7,this.name=e;return}if(e=="win"){this.to({g:"rire",ph:"w",u:0,d:.6,t:0},8),this.roarAt=.62,this.name=e;return}if(e=="rage"){this.rg={i:0,t:0,L:[["sol",.62,.12],["orbe",.85,.11],["ciel",.85,.13]]},this.name=e;return}if(e=="idle"&&this.src.g&&this.src.ph=="s"&&!this.src.end){this.name=e;return}}if(e=="windup"||e=="cast"){let o=e=="cast"&&this.dark;if(o&&(n="marteau"),ia[n]?.ep){r.f=r.st=1,r.z=0,r.tk=-.35,r.el=.3,this.tour(),this.to({g:n,ph:"w",u:0,d:a,t:0,y0:this.yr,over:0},ia[n].tb&&this.yr?14:Xe(7/a,7,15)),this.cut=this.yr?9:0,this.name=e;return}let l=e=="cast"?o?tM:null:Xi[this.sw%Xi.length];r.f=r.st=1,r.z=0,r.tk=-.35,r.el=.3,l?this.to({k:l.k,at:l,ph:"w",u:0,d:a,t:l.a},Xe(7/a,7,15)):(this.to({p:"inspire"},6.5),r.st=0,r.tk=.7,r.el=-.25)}else if(e=="strike"||e=="release"){this.sw++,r.tk=.4;let o=this.src;o.g?this.lame(o,n||.12):o.at?(o.ph="s",o.v=0,o.lead=n||.12,this.cut=o.lead+.2):this.roar(1.5)}else if(e=="parry")r.f=r.st=1,r.tk=-.3,s=="parry"?(this.kick(-3.2,.8,-1.1),this.sv.z-=1.6):this.to({p:"parade"},26);else if(e=="dodge")r.f=r.st=1,this.to({k:"dodge",t:.03,r:1.05},20),r.z=-1,this.zT=.4,r.tk=.5;else if(e=="hit")r.f=r.st=1,this.hn=!this.hn,this.to({k:this.hn?"hitA":"hitB",t:.03,r:.95},24),this.kick(-2.6,this.hn?1.4:-1.4,-.9),this.sv.z-=1.4,r.tk=.9,r.el=.8;else if(e=="broken")r.f=r.st=0,this.to({p:"genou"},6.5),r.tk=.3;else if(e=="plante")r.f=r.st=0,this.to({p:"plante"},5);else if(e=="dead")this.dead=!0,r.f=1,r.st=0,this.to({k:"death",t:.1,r:1,hold:1},9),r.tk=.6;else if(e=="rage")r.f=r.st=1,r.tk=-.9,r.el=1.2,this.rg={i:0,t:0,L:[[Xi[1],.46,.13],["taille",.46,.12],["marteau",.86,.13]]};else if(e=="win")r.f=1,r.st=.4,r.st=0,this.to({p:"inspire"},6.5),r.tk=.7,r.el=-.25,this.roarAt=.62;else if(e=="idle"){r.f=r.st=1,r.z=0;let o=this.src;if((o.at||o.g)&&o.ph=="s"&&!o.end||(o.k=="hitA"||o.k=="hitB")&&!o.end){this.name=e;return}this.to({k:"idle",t:o.t0||0},s=="plante"||s=="broken"?4.5:8)}this.name=e}lame(e,t){let n=ia[e.g];e.ph="s",e.t=0,e.K=null,e.end=!1,e.lead=t,e.y0=this.yr,this.cut=t+(n.tb&&e.g!="tourb3"?.8:e.g=="marteau"?.1:.24)}tour(){this.yr-=Math.round((this.yr-.9)/Yi)*Yi}pivote(e){let t=this.src,n=t.g&&ia[t.g],s=this.yr,r=s;if(n?.ep)if(t.ph=="w"){let c=n.yw===void 0?t.y0>.3?Yi:0:n.yw<0&&t.y0>.3?Yi+n.yw:n.yw;t.u>=1&&n.tb&&n.yw>0&&(t.over+=e*1.6);let h=n.yw>0?t.u:kt(t.u);r=t.y0+(c-t.y0)*h+t.over}else{let c=n.ys,h=t.lead,u=t.t,f=Math.round(t.y0/Yi);if(c){let d=t.y0>3&&c[0]<3?Yi:0,g=[0,h,h+n.s[0][0],h+n.s[1][0]],v=[t.y0,c[0]+d,c[1]+d,c[2]+d],m=0;for(;m<2&&u>=g[m+1];)m++;let p=Xe((u-g[m])/(g[m+1]-g[m]),0,1);r=v[m]+(v[m+1]-v[m])*(m==2?1-(1-p)**1.7:p)}else r=t.y0+(f*Yi-t.y0)*kt(Xe(u/.3,0,1))}else if(s){let c=Math.round(s/Yi)*Yi;r=c+(s-c)*Math.exp(-9*e),Math.abs(r-c)<.002&&(r=0)}this.yr=r,e>1e-4&&(this.yv+=(Xe((r-s)/e,-14,14)-this.yv)*(1-Math.exp(-20*e)));let a=Math.floor((r-.45)/Math.PI);Math.abs(this.yv)>3&&a!=this.dm&&this.onTour?.(this.yv),this.dm=a;let l=n?.saut&&t.ph=="s"?Math.sin(Math.PI*Xe(t.t/t.lead,0,1))*n.saut:0;this.jp+=(l-this.jp)*(1-Math.exp(-60*e))}rage(e){let t=this.rg,n=this.sT;if(this.name!="rage"){this.rg=null;return}let s=t.L[t.i];if(!t.on){t.on=1;let[r,a]=s;this.M.mage?(this.to({g:r,ph:"w",u:0,d:a,t:0},Xe(6/a,7,14)),this.onFrappe?.(-1,t.i,a)):typeof r=="string"?this.to({g:r,ph:"w",u:0,d:a,t:0,y0:this.yr,over:0},Xe(7/a,9,16)):this.to({k:r.k,at:r,ph:"w",u:0,d:a,t:r.a},Xe(7/a,9,16)),n.tk=-1.2,n.el=1.3}if(t.t+=e,t.on==1&&t.t>=s[1]){t.on=2;let r=this.src;r.g&&!this.M.mage?this.lame(r,s[2]):(r.ph="s",r.v=0,r.lead=s[2],this.cut=s[2]+.2),n.tk=.5,n.el=.2,r.t=r.g?0:r.t,this.onFrappe?.(0,t.i)}t.on==2&&t.t>=s[1]+s[2]&&(t.on=3,this.onFrappe?.(1,t.i),this.M.mage||(this.ov[gn]+=1.4,this.ov[ai+1]-=.5,this.ov[yi]+=1.6)),t.on==3&&t.t>=s[1]+s[2]+.17&&t.i<t.L.length-1?(t.i++,t.t=0,t.on=0):t.on==3&&t.i==t.L.length-1&&t.t>=s[1]+s[2]+.62&&(this.rg=null,this.pose(this.apres||"idle"))}roar(e){if(this.M.mage){let n=this.src;n.g=="rire"&&(n.ph="s",n.t=0),this.onRoar?.(e);return}let t=this.sT;t.f=1,t.st=0,t.tk=-1.75,t.el=1.5,this.to({p:"rugit"},17),this.ov[ai+2]+=1.2,this.ov[gn]+=2.2,this.roarT=this.roarD=e,this.onRoar?.(e)}snap(e){if(this.M.mage&&e.startsWith("g:")){let[,s,r]=e.split(":");this.snap("idle"),this.src=r=="s"?{g:s,ph:"s",t:.2,d:1}:{g:s,ph:"w",u:+r,d:1e9,t:0},this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.name=e,this.s.pl=this.sT.pl;return}this.sgR=this.sgL=void 0;let t={plante:["p","plante",0],idle:["k","idle",1],parry:["p","parade",1],broken:["p","genou",0],w1:[Xi[0],.66,1],s1:[Xi[0],.85,1],w2:[Xi[1],.66,1],s2:[Xi[1],.85,1],w3:[Xi[2],.66,1],s3:[Xi[2],.85,1],win:["p","rugit",1],ins:["p","inspire",1],dodge:["k","dodge",1,.2],hit:["k","hitB",1,.2],d2:["k","death",1,2.6],c1:["k","cheer",1,.7]}[e]||["k","idle",1];this.src=t[0]=="p"?{p:t[1]}:t[0]=="k"?{k:t[1],t:t[3]||0,r:0,hold:1}:{k:t[0].k,at:t[0],ph:"z",t:t[1],hold:1},this.M.mage&&this.src.k=="idle"&&(this.src={p:"garde"}),this.M.mage&&this.src.p=="parade"&&(this.src={p:"parade"}),this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.ox.fill(0),this.ov.fill(0),this.cv.fill(0);let n=this.M.mage?0:t[2];this.s.pl=this.sT.pl,Object.assign(this.s,{f:n,st:t[0]=="p"||e=="d2"?0:n,z:0}),Object.assign(this.sT,this.s),this.name=e,this.run=0,this.move=null}goto(e,t,n){this.move={x0:this.g.position.x,z0:this.g.position.z,x:e,z:t,t:0,d:n/1e3}}bond(e,t,n){let s=this.g.position;this.bo={x0:s.x,z0:s.z,x:e,z:t,t:0,d:n/1e3,a:.24,v:.4,l:0},this.move=null,this.ov[gn]+=1.1}mid(e,t=.6){return e.copy(this.g.position).setY(this.h*t)}tip(e,t=.72){return e.set(0,t*this.M.tk,0).applyMatrix4(this.epee.matrixWorld)}flash(e=16777215,t=1){this.fc=new xe(e),this.fs=t}doigts(e,t,n,s){let r=e<.9,a=this.main,o=this.g.userData.lod;if(a.visible=r,o.open!=r&&(o.open=r,this.mesh.geometry.setDrawRange(0,r?this.M.SP[0]:1/0)),!r)return;let l=this.fw_,c=1-Math.exp(-9*n),h=this.src.p;l.g+=((h=="rugit"?1:h=="inspire"?.55:this.src.g&&this.src.g!="rire"?.75:h=="parade"&&this.M.mage?.9:h=="garde"?.3:0)-l.g)*c,l.r+=(Math.max(s*.8,this.dead?.25:0)-l.r)*c;let u=kt(Xe((e-.3)/.55,0,1)),f=l.g*(1-u),d=Math.max(u,l.r),g=this.t,v=mt(1,0,0),m=Lt(-.1+.28*f-.1*u,0,.1*(1-u));a.quaternion.copy(t).multiply(this.M.MB).multiply(Lt(0,1.15*(1-l.g)*(1-d),0)).multiply(m),a.position.copy(this.mp("handL")).add(mt(.012*u,-.03*u,0).multiplyScalar(this.M.id=="felipe"?.7:1).applyQuaternion(a.quaternion)),[["i",.3,.42,.26],["m",.4,.5,.3],["a",.5,.56,.34],["o",.56,.58,.36]].forEach(([M,x,R,w],T)=>{let A=Math.sin(g*1.3+T*.7)*.03+f*Math.sin(g*47+T*2)*.025,S=(y,C,F)=>(y+=(C-y)*f,y+(F-y)*d);this.fg[M+1].quaternion.setFromAxisAngle(v,-(S(x,-.12,1.35)+A)).premultiply(Lt(0,0,(1.5-T)*-.07*f*(1-d)+(1.5-T)*.06*(1-f))),this.fg[M+2].quaternion.setFromAxisAngle(v,-(S(R,.78,1.45)+A)),this.fg[M+3].quaternion.setFromAxisAngle(v,-(S(w,.62,.95)+A))});let p=mt(-.62,.3,.55).normalize(),_=(M,x)=>this.fg["p"+M].quaternion.setFromAxisAngle(p,x);_(1,.22-.32*f+.35*d),_(2,.18+.22*f+.35*d),_(3,.2+.3*f+.45*d)}ik(e,t,n){let[s,r,a]=this.limb[e],o=this.J,l=this.b[s],c=this.b[r],h=this.mp(s),u=this.mq(l.parent),f=o[r].distanceTo(o[s]),d=o[a].distanceTo(o[r]),g=t.clone().sub(h),v=f+d,m=g.length()/v,p=v*(m<.9?Math.max(.12,m):.9+.095*(1-Math.exp(-(m-.9)/.095)));g.normalize();let _=Xe((f*f+p*p-d*d)/(2*f*p),-1,1),M=n.clone().addScaledVector(g,-n.dot(g)).normalize(),x=h.clone().addScaledVector(g,f*_).addScaledVector(M,f*Math.sqrt(1-_*_)),R=h.clone().addScaledVector(g,p),w=o[r].clone().sub(o[s]),T=o[a].clone().sub(o[r]),A=mt().crossVectors(w,T),S=x.clone().sub(h),y=R.clone().sub(x),C=mt().crossVectors(S,y);(e[0]=="F"||A.lengthSq()<1e-6)&&A.set(1,0,0),C.lengthSq()<1e-7&&C.copy(A);let F=Ks(S,C).multiply(Ks(w,A).invert()),z=Ks(y,C).multiply(Ks(T,A).invert());return l.quaternion.copy(u.clone().invert().multiply(F)),c.quaternion.copy(F.clone().invert().multiply(z)),z}mq(e){let t=oi(),n=[];for(;e&&e.isBone;)n.push(e),e=e.parent;for(let s of n.reverse())t.multiply(s.quaternion);return t}mp(e){let t=mt(),n=this.b[e];for(;n&&n.isBone;)t.applyQuaternion(n.quaternion).add(n.position),n=n.parent;return t}update(e){if(this.cut>0&&e>.007){let t=Math.min(8,Math.ceil(e/.006));for(let n=0;n<t;n++)this.step(e/t)}else this.step(e)}step(e){this.t+=e,this.rg&&this.rage(e),this.roarAt>0&&(this.roarAt-=e)<=0&&this.name=="win"&&this.roar(1.6),this.roarT>0&&(this.roarT-=e);let{c:t,g_:n,ox:s,ov:r,cv:a,pc:o,tm:l,b:c,J:h,s:u,sT:f}=this,d=Math.min(e,.033),g=!this.dead;if(this.sample(n,e),this.src.end){let G=this.src.k;g&&G!="cheer"?this.rg?this.src.end=!1:((this.name=="strike"||this.name=="release"||this.name=="hit"||this.name=="dodge")&&(this.name="idle"),this.sT.f=this.sT.st=1,this.sT.tk=this.sT.el=0,this.to({k:"idle",t:0},6)):this.src.end=!1}let v=this.w,m=Math.max(1,Math.ceil(d/.009)),p=d/m;for(let G=0;G<m;G++)for(let _e=0;_e<rn;_e++){let U=v*Sm[_e];r[_e]+=(-U*U*s[_e]-1.75*U*r[_e])*p,s[_e]+=r[_e]*p}for(let G=0;G<rn;G++)t[G]=n[G]+s[G];for(let G of gf){let _e=Math.hypot(t[G],t[G+1],t[G+2],t[G+3])||1;for(let U=0;U<4;U++)t[G+U]/=_e}if(this.M.mage&&(f.f=0,u.pl=(u.pl??1)+((f.pl??1)-(u.pl??1))*(1-Math.exp(-13*d))),e>1e-5)for(let G=0;G<rn;G++)a[G]+=((t[G]-o[G])/e-a[G])*.5,o[G]=t[G];for(let G of["f","tk","el","st"])u[G]+=(f[G]-u[G])*(1-Math.exp(-(G=="f"?9:G=="st"?7:11)*d));this.zT>0&&(this.zT-=e)<=0&&(f.z=0);{let G=f.z<u.z?12.5:7.5;this.sv.z+=(G*G*(f.z-u.z)-2*G*this.sv.z)*d,u.z+=this.sv.z*d}let _=0;if(this.move){let G=this.move,_e=this.g.position.x,U=this.g.position.z;G.t=Math.min(G.d,G.t+e);let se=G.t/G.d,Y=se*se*se*(se*(6*se-15)+10)*.45+kt(se)*.55;this.g.position.x=G.x0+(G.x-G.x0)*Y,this.g.position.z=G.z0+(G.z-G.z0)*Y;let te=this.g.position.x-_e,oe=this.g.position.z-U,ce=Math.hypot(te,oe);e>1e-5&&(_=ce/e),this.fw=te*Math.sin(this.g.rotation.y)+oe*Math.cos(this.g.rotation.y)>=0,this.ph+=ce/(this.fw?2.7:1.9),G.t>=G.d&&(this.move=null)}let M=0,x=0,R=0,w=0,T=0;if(this.bo){let G=this.bo;G.t+=e;let _e=G.t,U=G.a,se=G.a+G.v,Y=Xe((_e-U)/G.v,0,1),te=Xe((_e-se)/.34,0,1),oe=Y<1?.86*(Y*.82+.18*(1-(1-Y)**2)):.86+.14*(1-(1-te)**3),ce=_e-se;this.g.position.x=G.x0+(G.x-G.x0)*oe,this.g.position.z=G.z0+(G.z-G.z0)*oe,T=4*Y*(1-Y)*.34,x=Math.sin(Math.PI*Xe(Y*1.05,0,1));let Me=kt(Xe(_e/U,0,1))*(1-kt(Xe((_e-U)/.1,0,1))),Qe=ce>-.05?Math.exp(-Math.max(0,ce)*4.6)*Math.cos(Math.max(0,ce)*6.2)*kt(Xe((ce+.05)/.13,0,1)):0;M=.085*Me+.125*Qe-.02*x,R=.3*Me-.16*x+.42*Qe,w=Math.max(x,kt(Xe((ce+.06)/.08,0,1))*(1-kt(Xe((ce-.28)/.5,0,1)))),!G.l&&_e>=U&&(G.l=1,this.ov[Ut+1]-=.5,this.ov[Ut+2]+=.5,this.onSaut?.(0)),G.l==1&&ce>=0&&(G.l=2,this.ov[Ut+1]-=1.5,this.ov[yi]+=1.3,this.ov[gn+1]+=.5,this.onSaut?.(1)),ce>.95&&(this.bo=null)}this.run+=(Xe(_/2.6,0,1)-this.run)*(1-Math.exp(-(_?16:11)*d));let A=this.run,S=t,y=this.P_??=new Float32Array(rn);if(y.set(t),A>.01){let G=this.fw===!1?"back":"run",_e=(jl[G][1]-1)/30;this.clip(G,this.ph%1*_e,l);let U=(se,Y,te)=>{let oe=1;if(Y==4){let ce=0;for(let Me=0;Me<4;Me++)ce+=y[se+Me]*l[se+Me];ce<0&&(oe=-1)}for(let ce=0;ce<Y;ce++)y[se+ce]+=(l[se+ce]*oe-y[se+ce])*te;if(Y==4){let ce=Math.hypot(y[se],y[se+1],y[se+2],y[se+3]);for(let Me=0;Me<4;Me++)y[se+Me]/=ce}};U(ai,3,A),U(Kl,4,A),U(gn,4,A*.6),U(yi,4,A*.5),U(Zs,3,A),U(Jl,4,A),U(yf,3,A),U(Ql,4,A)}let C=G=>mt(y[G],y[G+1],y[G+2]),F=G=>new Ct(y[G],y[G+1],y[G+2],y[G+3]).normalize(),z=this.so.pas(d,g),O=z.a,Z=z.b,k=this.gr,J=u.st*(1-A),I=g?jn(this.t*.95,k)*(1-A):0,q=g?jn(this.t*.8,k+9)*(1-A):0;this.M.mage||this.pivote(d);let H=Xe(Math.abs(this.yv)/7,0,1);this.rig.position.set(0,T+this.jp*this.h,u.z),this.rig.rotation.set(0,this.yr,0);let ne=C(ai);ne.y-=.028*J,ne.z+=.02*J,ne.x+=I*.011,ne.y+=O*.0035-.004*(1+q)*+g-M,ne.z+=q*.006,ne.z+=-.045*R-.03*x;let ye=F(Kl),Se=F(gn).multiply(Lt(R-O*.018,w*-.1,I*.022)),K=F(yi).multiply(Lt(-R*.55,0,0));ye.multiply(Lt(0,-.2*J,-I*.018)),c.hips.position.copy(h.hips).add(ne),c.hips.quaternion.copy(ye);let fe=oi().slerp(Se,.45);c.spine.quaternion.copy(fe),c.chest.quaternion.copy(fe.clone().invert().multiply(Se)).multiply(Lt(-O*.03,.1*J,0));let de=oi().slerp(K,.5);c.neck.quaternion.copy(de);let le=this.roarT>0?Math.min(1,this.roarT/.5)*Math.min(1,(this.roarD-this.roarT)/.12):0,Te=Math.sin(this.t*71)*.022*le;c.head.quaternion.copy(de.clone().invert().multiply(K)).multiply(Lt(Te+O*.032+q*.015,.1*J+jn(this.t*.7,k+3)*.05*+g*(1-le)+Math.sin(this.t*53)*.02*le,-I*.016));for(let[G,_e,U,se]of[["FL",Zs,Jl,1],["FR",yf,Ql,-1]]){let Y=C(_e),te=F(U);if(Y.z+=(se>0?.085:-.055)*J,Y.x+=se*-.012*J,Y.y+=h[this.limb[G][2]].y,H>.02){let Qe=Math.max(0,Math.sin(this.yr*1.5+(se>0?0:Math.PI)));Y.y+=.055*Qe*H,Y.x*=1-.18*Qe*H,te.multiply(Lt(.35*Qe*H,0,0))}w>0&&(Y.z+=(se>0?.085:-.12)*w,Y.x+=se*.018*w,Y.y+=(se>0?.035:.075)*x,te.multiply(Lt((se>0?-.25:.55)*x,0,0)));let oe=se>0?.1*J:-.28*J;Y.y+=Math.sin(Math.min(.8,this.tal[G]))*.085,this.ik(G,Y,mt(se*.3,0,1).applyQuaternion(oi().slerp(ye,.6)));let ce=this.limb[G][2];c[ce].quaternion.copy(this.mq(c[ce].parent).invert()).multiply(Lt(0,oe,0)).multiply(te);let Me=Xl(c[ce].quaternion);this.tal[G]+=((g?Math.max(0,Me):0)-this.tal[G])*(1-Math.exp(-22*d))}let N=this.mq(c.chest),he=this.mp("chest"),ve=G=>G.sub(J_).add(this.M.dG).applyQuaternion(N).add(he),pe=ve(C(Ut).add(mt(0,O*.006+jn(this.t,k+2)*.003*+g,jn(this.t*.8,k+6)*.003*+g))),Ce=N.clone().multiply(F(bn)),B=Mf.clone().applyQuaternion(Ce),it=N.clone().invert(),Re=(G,_e)=>{let U=this.b["clav"+G];U.quaternion.identity();let se=this.mp("arm"+G),Y=this.mp("clav"+G),te=_e.clone().sub(se),oe=this.len||=h.foreR.distanceTo(h.armR)+h.handR.distanceTo(h.foreR),ce=te.length()/oe;te.normalize().multiplyScalar(Xe((ce-.5)*.1,0,.055)),te.y+=Xe((_e.y-se.y)/oe,-.2,1)*.035+O*.006+.002*this.fx_;let Me=se.clone().sub(Y).applyQuaternion(it).normalize(),Qe=se.clone().add(te).sub(Y).applyQuaternion(it).normalize();U.quaternion.setFromUnitVectors(Me,Qe)},ke=(G,_e,U)=>{let se=oi().setFromUnitVectors(G,_e),Y=2*Math.acos(Xe(Math.abs(se.w),0,1));return Y>U?oi().slerp(se,U/Y):se},Ne=d,ct=(G,_e,U,se,Y,te,oe,ce)=>{Re(G,_e);let Me=this[ce]||=N.clone(),Qe,It=this.src.p=="plante"||this.src.p=="genou"?this.M.sg:1,ot=Y.clone().multiplyScalar(It),Ot="sg"+G,Tn=Me.clone();{let An=this.mp("arm"+G),hn=_e.clone().sub(U.clone().applyQuaternion(Me)).sub(An).applyQuaternion(it).normalize();oe=this.ep[G].pole(hn).applyQuaternion(N).lerp(oe.clone().normalize(),.42).normalize()}this[Ot]===void 0&&(this[Ot]=It),this[Ot]!=It&&(this[Ot]=It,this["tr"+Ot]=.32);{let An=this.mp("arm"+G),hn=_e.clone().sub(U.clone().applyQuaternion(Me)),Kn=hn.clone().sub(An).normalize(),En="cou"+G,Fn=this[En]||0,So=oe.clone(),wo=Is=>{let L=this.ik(G,hn,So.clone().applyAxisAngle(Kn,Is)),W=Math.acos(Xe(se.clone().applyQuaternion(L).dot(ot),-1,1));return te*W*W+.34*Is*Is+(1-te)*Is*Is},_c=(wo(Fn+.12)-wo(Fn-.12))/.24;this[En]=Xe(Fn-Xe(_c*14,-5,5)*Ne,-.95,.95),oe.applyAxisAngle(Kn,this[En])}for(let An=0;An<6;An++){Qe=this.ik(G,_e.clone().sub(U.clone().applyQuaternion(Me)),oe);let hn=se.clone().applyQuaternion(Qe),Kn=hn.dot(ot),En=Xe((Kn+.87)/.6,0,1),Fn=Qe.clone().slerp(ke(hn,ot,1.9).multiply(Qe),kt(En)*te);Me=An?Me.clone().slerp(Fn,.6):Fn}this["tr"+Ot]>0&&(this["tr"+Ot]-=Ne,Me=Tn.slerp(Me,1-Math.exp(-Ne*16)));for(let An=0;An<2;An++){Qe=this.ik(G,_e.clone().sub(U.clone().applyQuaternion(Me)),oe);let hn=Qe.clone().invert().multiply(Me),Kn=so(hn.clone(),this.fa[G],92,72);if(Math.abs(hn.dot(Kn))>.99999)break;let En=Qe.clone().multiply(Kn);if(G=="R"){let Fn=En.clone().multiply(Me.clone().invert());B.applyQuaternion(Fn).normalize(),Ce.premultiply(Fn)}Me=En}this[ce]=Me,Qe=this.ik(G,_e.clone().sub(U.clone().applyQuaternion(Me)),oe);let fi=Qe.clone().invert().multiply(Me),Ps=h["hand"+G].clone().sub(h["fore"+G]).normalize(),Zn=mt(fi.x,fi.y,fi.z).dot(Ps),ha=new Ct(Ps.x*Zn,Ps.y*Zn,Ps.z*Zn,fi.w).normalize(),ua=oi().slerp(ha,.55);return this.b["tw"+G].quaternion.copy(ua),this.b["hand"+G].quaternion.copy(ua.clone().invert().multiply(fi)),Me},Fe=Xe(y[ro],0,1)*Xe(u.f,0,1);if(Fe>.01){let G=h.foreL.distanceTo(h.armL)+h.handL.distanceTo(h.foreL),_e=this.mp("armL"),U=this.fOff.clone().applyQuaternion(this.hL||N);for(let se=0;se<3;se++){let Y=_e.clone().sub(pe).addScaledVector(B,this.RG.sp).add(U),te=Y.length()-.93*G;te>0&&pe.addScaledVector(Y.normalize(),te*kt(Fe))}}if(this.M.bide){let[G,_e,U]=this.M.bide,se=this.mp("ventre"),Y=pe.clone().sub(se).applyQuaternion(it);if(Math.hypot(Y.x/G,Y.y/_e,Y.z/U)<1&&Y.z>-.05){let oe=U*Math.sqrt(Math.max(0,1-(Y.x/G)**2-(Y.y/_e)**2));oe>Y.z&&(Y.z=oe,pe.copy(Y.applyQuaternion(N).add(se)))}}let P=0,E=ct("R",pe,this.gOff,this.RG.aR,B,1,C(_m).normalize().applyQuaternion(N),"hQ"),j=this.mp("handR").add(this.gOff.clone().applyQuaternion(E)),ae=this.epee;if(this.M.sl1){let G=B.y>.5?Xe(.696-j.y/B.y,0,.45):this.M.sl0;P=this.M.mage?.17+(G-.17)*kt(Xe(u.pl,0,1)):G+(this.M.sl1-G)*kt(Xe(u.f,0,1))}ae.position.copy(j).addScaledVector(B,P),ae.quaternion.copy(Ks(B,bm.clone().applyQuaternion(Ce)));let ue=Xe(y[ro],0,1)*Xe(u.f,0,1),ie=ve(C(ji)).lerp(j.clone().addScaledVector(B,-this.RG.sp),ue),De=ct("L",ie,this.fOff,this.RG.aL,B,ue,C(Mm).normalize().applyQuaternion(N),"hL");this.doigts(ue,De,d,A);{let G=this.src,_e=G.ph=="w"?.35+.65*(G.u||0):G.ph=="s"||this.name=="parry"||this.roarT>0?.9:.15;this.fx_+=((g?_e:0)-this.fx_)*(1-Math.exp(-9*d)),this.mu.pas(c,z,this.fx_,d)}let be=2*Se.x+2*ye.x,Ee=2*Se.y+2*ye.y,Je=2*K.x,re=this.sp,Le=c.hips.position.x*this.h+Ee*.55,We=this.g.position.x*(this.g.rotation.y>0?1:-1)+u.z+(ne.z+be*.35)*this.h;if(d>1e-4){let G=Xe((Le-re.px)/d,-8,8),_e=Xe((We-re.pz)/d,-8,8);re.vx+=(-80*re.x-8*re.vx-20*G)*d,re.vz+=(-80*re.z-8*re.vz-20*_e)*d,re.x=Xe(re.x+re.vx*d,-1,1),re.z=Xe(re.z+re.vz*d,-1,1),re.px=Le,re.pz=We}c.ventre&&c.ventre.position.copy(this.rest.ventre).add(mt(-re.x*.035,Xe(-this.sv.z*.004+O*.003-Math.abs(re.z)*.012,-.02,.02),.004*O-re.z*.035));let Ye=u.tk,Ie=+g;if(c.tr1)for(let G=1;G<5;G++){let _e=this.t*1.1-G*.7;c["tr"+G].rotation.set(-Je*.15+Ye*.28+Math.sin(_e)*.035*G*Ie-H*.2-re.z*(.09+G*.035),0,Math.sin(_e*.8+1)*.03*G*Ie-re.x*(.07+G*.035))}let st=Math.max(0,Math.sin(this.t*.8))**8*.3+u.el*.45+H*.7;if(c.earL&&c.earL.rotation.set(0,-st-re.x*.3+re.z*.3,re.z*.2),c.earR&&c.earR.rotation.set(0,st-re.x*.3-re.z*.3,-re.z*.2),c.sk0){let G=ye.clone().invert(),_e=mt(0,-1,0),U=_e.clone().applyQuaternion(G),se=["L","R"].map(oe=>this.mp("shin"+oe).sub(this.mp("leg"+oe)).applyQuaternion(G).normalize()),Y=mt(re.x*.9,0,re.z*.9),te=(this.g.rotation.y>0,1);this.skA.forEach((oe,ce)=>{let Me=-.35;for(let ot=0;ot<2;ot++){let Ot=ot?-1:1,Tn=Math.max(0,.35+.65*(oe.d.x*Ot)),fi=Math.atan2(se[ot].dot(oe.d),-se[ot].y);(ce==0||ce==3||Tn>.3)&&(Me=Math.max(Me,fi*(ce==0?.92:ce==3?.8:.95)-.05))}let Qe=Math.atan2(U.dot(oe.d),-U.y)*.75,It=Math.max(Qe+Y.dot(oe.d)*.55+Math.sin(this.t*1.3+ce)*.014+(ce%3?.03:0)+H*.62,Me);oe.v+=(120*(It-oe.a)-13*oe.v)*d,oe.a+=oe.v*d,oe.a<Me-.03&&(oe.a=Me-.03,oe.v=Math.max(0,oe.v)),c["sk"+ce].quaternion.setFromUnitVectors(_e,mt(oe.d.x*Math.sin(oe.a),-Math.cos(oe.a),oe.d.z*Math.sin(oe.a)).normalize())})}this.fs>0&&(this.fs-=e*4.5,this.mat.userData.fl.value.set(this.fc.r,this.fc.g,this.fc.b,Math.max(0,this.fs)*.5)),this.cut>0&&(this.cut-=e,this.trail&&(this.g.updateMatrixWorld(!0),this.trail.add(this.tip(mt(),.3),this.tip(mt(),.8))))}};var at=(i=0,e=0,t=0)=>new D(i,e,t),Mi=()=>new Ct,dt=(i,e,t)=>Math.max(e,Math.min(t,i)),Zi=i=>i*i*(3-2*i),_i=(i,e,t)=>Mi().setFromEuler(new sn(i,e,t)),ec=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=at().crossVectors(t,n);return Mi().setFromRotationMatrix(new ze().makeBasis(s,t,n))},sa=0,ra=3,li=6,Es=9,oa=11,wm=14,co=17,Tm=20,tc=23,lo=27,Sf=31,Am=32,Em=33,aa=34,wf=35,Tf=36,$n=37,iM={zanror:3.35,karu:2.02,crevard:2.15,depouille:2.2,goliath:2.35,korrak:2.62,brise:2.5,cisaille:2.45},Um={zanror:{r:.95,po:2.05,lourd:1.5,garde:{hy:-.24,sp:[.14,-.16,0],hd:[-.06,.3],hip:[0,-.035,0],R:[.1,-.42,.5],L:[.04,-.22,.72],fL:[.03,0,.07,0],fR:[.04,0,-.04,0]},lave:1,trC:16742944},karu:{r:.72,po:1.25,lourd:.85,garde:{hy:-.24,sp:[.05,-.14,0],hd:[0,.34],hip:[0,-.045,0],R:[.08,-.36,.52],L:[-.05,.04,.84],fL:[.03,0,.11,0],fR:[.05,0,-.07,0]},ki:1,trC:16762181},crevard:{r:.62,po:1.75,lourd:.8,garde:{hip:[0,-.03,0],sp:[.05,0,0],hd:[-.1,0],R:[.42,-.5,.52],L:[.38,-.46,.58]},trC:16734800,bete:1},depouille:{r:.55,po:1.55,lourd:.8,garde:{hip:[0,-.012,0]},trC:16722490},goliath:{r:.7,po:1.6,lourd:1,garde:{hip:[0,-.012,0],hd:[-.1,0],R:[.34,-.52,.5]},trC:16763024},korrak:{r:.85,po:2.35,lourd:1.2,garde:{hy:-.16,sp:[.1,-.14,0],hd:[0,.22],hip:[0,-.03,0],R:[.3,-.8,.24],L:[.24,-.66,.42],fL:[.03,0,.08,0],fR:[.03,0,-.03,0]},ep:1,trC:16752736},brise:{r:.85,po:2.2,lourd:1.25,garde:{hy:-.1,sp:[.07,-.08,0],hd:[0,.12],hip:[0,-.022,0],R:[.3,-.66,.22],L:[.16,-.78,.4],fL:[0,0,.05,0]},bou:1,trC:16769200},cisaille:{r:.7,po:2.25,lourd:1,garde:{hy:-.12,sp:[.08,-.1,0],hd:[0,.16],hip:[0,-.03,0],R:[.26,-.68,.38],L:[.15,-.48,.46],fL:[.02,0,.08,0],fR:[.02,0,-.04,0]},trC:16726586}},an={direct:{ty:"poing",w:[[.55,{hy:-.5,sp:[.02,-.36,.05],hd:[.02,.62],hip:[0,-.03,-.05],R:[.16,-.2,-.12],L:[-.05,-.12,.78],fR:[.02,0,-.1,0],eR:.3}],[1,{hy:-.6,sp:[-.02,-.46,.06],hd:[0,.78],hip:[0,-.04,-.07],R:[.18,-.16,-.26],L:[-.04,-.1,.8],fR:[.02,0,-.11,0],eR:.35}]],s:[[1,{hy:.34,sp:[.16,.46,-.04],hd:[-.08,-.52],hip:[0,-.055,.12],R:[-.24,-.02,1],L:[.12,-.34,.32],fL:[.02,0,.16,0],fR:[0,.012,-.02,.35],eR:-.2}],[.1,{hy:.4,sp:[.2,.52,-.04],hd:[-.08,-.58],hip:[0,-.06,.13],R:[-.3,-.05,1],L:[.14,-.38,.28],fL:[.02,0,.16,0],fR:[0,.014,0,.4]}],[.42,"garde"]]},crochet:{ty:"poing",w:[[.55,{hy:-.46,sp:[0,-.4,.08],hd:[.02,.6],hip:[0,-.04,-.03],R:[.7,-.18,-.2],L:[-.02,-.15,.7],eR:-.5}],[1,{hy:-.6,sp:[-.02,-.54,.1],hd:[0,.78],hip:[0,-.05,-.05],R:[.84,-.1,-.34],L:[0,-.15,.68],eR:-.6}]],s:[[.5,{hy:0,sp:[.05,.05,0],hd:[0,.1],hip:[0,-.05,.06],R:[.8,.02,.55],L:[.1,-.25,.4],eR:-.8,fL:[.02,0,.1,0]}],[1,{hy:.52,sp:[.12,.56,-.06],hd:[-.05,-.62],hip:[0,-.05,.1],R:[-.18,.02,.92],L:[.16,-.32,.25],eR:-.9,fL:[.02,0,.14,0],fR:[0,.012,0,.35]}],[.12,{hy:.68,sp:[.14,.7,-.06],hd:[-.05,-.75],hip:[0,-.05,.1],R:[-.62,-.04,.68],L:[.18,-.34,.2],eR:-.8,fL:[.02,0,.14,0],fR:[0,.014,.01,.4]}],[.48,"garde"]]},uppercut:{ty:"poing",w:[[.6,{hy:-.34,sp:[.3,-.34,.12],hd:[-.14,.45],hip:[0,-.09,-.01],R:[.22,-.82,.02],L:[0,-.1,.7],fR:[.02,0,-.07,0]}],[1,{hy:-.42,sp:[.38,-.42,.16],hd:[-.2,.55],hip:[0,-.12,0],R:[.22,-.92,-.1],L:[0,-.1,.7],fR:[.02,0,-.08,0]}]],s:[[1,{hy:.3,sp:[-.1,.4,-.08],hd:[-.12,-.4],hip:[0,.012,.11],R:[-.16,.42,.76],L:[.15,-.4,.2],fL:[.02,0,.13,0],fR:[0,.02,-.01,.5]}],[.12,{hy:.38,sp:[-.2,.46,-.1],hd:[-.18,-.42],hip:[0,.024,.12],R:[-.14,.78,.5],L:[.16,-.45,.1],fL:[.02,0,.13,0],fR:[0,.03,0,.6]}],[.5,"garde"]]},marteau:{ty:"sol",w:[[.55,{sp:[-.22,0,0],hd:[-.1,0],hip:[0,.004,-.04],R:[-.06,.72,.22],L:[-.06,.72,.22],eR:.2,eL:.2}],[1,{sp:[-.36,0,0],hd:[-.06,0],hip:[0,.012,-.07],R:[-.1,.96,-.12],L:[-.1,.96,-.12],fL:[.02,0,.06,0]}]],s:[[1,{sp:[.62,0,0],hd:[-.34,0],hip:[0,-.15,.08],R:[-.2,-.44,.84],L:[-.2,-.44,.84],fL:[.04,0,.15,0],fR:[.04,0,-.05,.1]}],[.22,{sp:[.68,0,0],hd:[-.36,0],hip:[0,-.165,.08],R:[-.18,-.52,.78],L:[-.18,-.52,.78],fL:[.04,0,.15,0],fR:[.04,0,-.05,.1]}],[.62,"garde"]]},taille:{ty:"sol",w:[[.55,{hy:-.38,sp:[-.1,-.34,.06],hd:[-.02,.55],hip:[0,-.01,-.05],R:[.4,.62,-.02],L:[-.05,-.25,.62],fL:[.02,0,.05,0]}],[1,{hy:-.5,sp:[-.24,-.42,.1],hd:[0,.72],hip:[0,0,-.08],R:[.26,.92,-.28],L:[.02,-.18,.6],fL:[.02,0,.06,0]}]],s:[[1,{hy:.26,sp:[.44,.36,-.05],hd:[-.26,-.45],hip:[0,-.1,.11],R:[-.12,-.36,.94],L:[.3,-.5,-.12],fL:[.03,0,.17,0],fR:[.02,.01,-.05,.3]}],[.2,{hy:.32,sp:[.52,.42,-.05],hd:[-.28,-.5],hip:[0,-.115,.11],R:[-.2,-.5,.84],L:[.32,-.5,-.16],fL:[.03,0,.17,0],fR:[.02,.01,-.05,.3]}],[.62,"garde"]]},fauche:{ty:"lame",w:[[.55,{hy:-.48,sp:[.06,-.44,.04],hd:[0,.65],hip:[0,-.05,-.04],R:[.78,-.02,-.12],L:[-.02,-.35,.6]}],[1,{hy:-.68,sp:[.04,-.62,.04],hd:[0,.92],hip:[0,-.06,-.06],R:[.9,.08,-.38],L:[.02,-.3,.6],fL:[.02,0,.05,0]}]],s:[[.5,{hy:-.05,sp:[.1,-.05,0],hd:[0,.05],hip:[0,-.06,.05],R:[.72,-.02,.68],L:[.2,-.4,.3],fL:[.03,0,.13,0]}],[1,{hy:.42,sp:[.14,.5,-.03],hd:[-.05,-.6],hip:[0,-.065,.1],R:[-.1,-.06,.98],L:[.4,-.45,-.1],fL:[.03,0,.15,0],fR:[.02,.01,0,.3]}],[.13,{hy:.74,sp:[.16,.74,-.03],hd:[-.05,-.85],hip:[0,-.065,.1],R:[-.72,-.1,.66],L:[.5,-.45,-.25],fL:[.03,0,.15,0],fR:[.02,.012,.01,.4]}],[.58,"garde"]]},revers:{ty:"lame",w:[[1,{hy:.55,sp:[.08,.58,0],hd:[0,-.8],hip:[0,-.06,-.02],R:[-.7,.12,.46],L:[.35,-.45,-.2]}]],s:[[1,{hy:-.12,sp:[.12,-.1,0],hd:[0,.15],hip:[0,-.06,.1],R:[.12,-.02,1],L:[.05,-.4,.4],fL:[.03,0,.14,0]}],[.13,{hy:-.46,sp:[.08,-.46,0],hd:[0,.6],hip:[0,-.055,.1],R:[.82,.1,.42],L:[0,-.35,.5],fL:[.03,0,.14,0]}],[.58,"garde"]]},estoc:{ty:"lame",w:[[.6,{hy:-.52,sp:[.08,-.36,0],hd:[0,.66],hip:[0,-.06,-.07],R:[.24,-.4,-.18],L:[-.1,-.1,.84],fR:[.02,0,-.1,0]}],[1,{hy:-.6,sp:[.06,-.44,0],hd:[0,.78],hip:[0,-.08,-.1],R:[.26,-.38,-.34],L:[-.12,-.08,.86],fR:[.02,0,-.12,0]}]],s:[[1,{hy:.3,sp:[.26,.36,0],hd:[-.16,-.46],hip:[0,-.09,.17],R:[-.18,-.08,1],L:[.42,-.35,-.36],fL:[.02,0,.22,0],fR:[0,.015,-.03,.45]}],[.16,{hy:.34,sp:[.28,.4,0],hd:[-.16,-.5],hip:[0,-.095,.18],R:[-.2,-.1,1],L:[.45,-.35,-.4],fL:[.02,0,.22,0],fR:[0,.015,-.03,.45]}],[.55,"garde"]]},griffe:{ty:"griffe",w:[[.55,{hy:-.36,sp:[-.02,-.36,.1],hd:[-.1,.5],hip:[0,-.02,-.04],R:[.62,.44,.02],L:[.3,-.4,.55]}],[1,{hy:-.5,sp:[-.1,-.48,.14],hd:[-.14,.66],hip:[0,-.03,-.07],R:[.62,.72,-.22],L:[.26,-.36,.6]}]],s:[[1,{hy:.36,sp:[.3,.46,-.1],hd:[-.24,-.5],hip:[0,-.07,.13],R:[-.14,-.02,.97],L:[.5,-.4,0],fL:[.03,0,.16,0],fR:[.02,.015,0,.4]}],[.12,{hy:.56,sp:[.44,.62,-.14],hd:[-.26,-.62],hip:[0,-.085,.13],R:[-.62,-.44,.56],L:[.55,-.4,-.1],fL:[.03,0,.16,0],fR:[.02,.02,.01,.5]}],[.52,"garde"]]},griffes2:{ty:"griffe",w:[[1,{sp:[-.24,0,0],hd:[-.22,0],hip:[0,0,-.07],R:[.76,.6,-.16],L:[.76,.6,-.16],fL:[.02,0,.05,0]}]],s:[[1,{sp:[.34,0,0],hd:[-.34,0],hip:[0,-.07,.15],R:[-.06,-.02,.97],L:[-.06,.04,.97],fL:[.03,0,.18,0],fR:[.03,.015,0,.4]}],[.13,{sp:[.5,0,0],hd:[-.36,0],hip:[0,-.09,.15],R:[-.4,-.55,.64],L:[-.4,-.5,.64],fL:[.03,0,.18,0],fR:[.03,.02,.01,.5]}],[.55,"garde"]]},bond:{ty:"griffe",saut:.3,w:[[.5,{sp:[.36,0,0],hd:[-.4,0],hip:[0,-.15,-.04],R:[.5,-.6,-.35],L:[.5,-.6,-.35]}],[1,{sp:[.44,0,0],hd:[-.5,0],hip:[0,-.2,-.06],R:[.5,-.55,-.55],L:[.5,-.55,-.55]}]],s:[[1,{sp:[.24,0,0],hd:[-.34,0],hip:[0,-.02,.16],R:[-.02,.22,.95],L:[-.02,.22,.95],fL:[.05,.05,.06,.4],fR:[.05,.07,-.08,.7]}],[.14,{sp:[.52,0,0],hd:[-.34,0],hip:[0,-.14,.16],R:[-.3,-.5,.72],L:[-.3,-.5,.72],fL:[.05,0,.16,0],fR:[.05,0,0,.2]}],[.62,"garde"]]},bouclier:{ty:"poing",w:[[1,{hy:.3,sp:[.1,.28,0],hd:[0,-.42],hip:[0,-.05,-.07],L:[.18,-.5,.18],R:[.36,-.62,0],fL:[.02,0,.02,0]}]],s:[[1,{hy:-.32,sp:[.2,-.34,0],hd:[-.08,.48],hip:[0,-.06,.15],L:[-.1,-.22,.92],R:[.4,-.55,-.25],fL:[.02,0,.2,0],fR:[.02,.01,0,.3]}],[.16,{hy:-.34,sp:[.22,-.36,0],hd:[-.08,.5],hip:[0,-.06,.16],L:[-.12,-.2,.94],R:[.4,-.5,-.3],fL:[.02,0,.2,0],fR:[.02,.01,0,.3]}],[.5,"garde"]]},front:{ty:"poing",pi:"L",w:[[1,{hy:.28,sp:[.08,.14,.08],hd:[-.04,-.36],hip:[-.03,-.055,-.03],R:[.3,-.4,.46],L:[.04,-.1,.6],fL:[.02,.02,-.11,.5],fR:[.02,0,0,0],pl:1}]],s:[[.45,{hy:-.02,hz:.1,sp:[-.04,-.04,.1],hd:[0,0],hip:[-.05,.01,.03],R:[.32,-.4,.42],L:[.14,-.3,.42],fL:[-.02,.38,.28,-.3],pl:1}],[1,{gz:.13,hy:-.34,hz:.18,sp:[-.38,-.1,.14],hd:[.24,.38],hip:[-.05,.02,.16],R:[.34,-.4,.38],L:[.22,-.46,.32],fL:[-.05,.5,.66,-1.3],pl:1}],[.25,{gz:.14,hy:-.36,hz:.19,sp:[-.4,-.11,.15],hd:[.25,.4],hip:[-.05,.02,.165],R:[.34,-.4,.38],L:[.22,-.46,.32],fL:[-.05,.51,.68,-1.35],pl:1}],[.38,{hy:-.08,hz:.08,sp:[-.06,-.04,.08],hip:[-.04,0,.06],R:[.32,-.4,.42],L:[.12,-.2,.5],fL:[0,.34,.26,-.4],pl:1}],[.7,"garde"]]},rond:{ty:"poing",pi:"L",w:[[1,{hy:.5,sp:[.1,.24,.02],hd:[-.02,-.66],hip:[-.02,-.06,-.03],R:[.28,-.36,.5],L:[.02,0,.64],fL:[.05,.02,-.13,.6],fR:[.02,0,.03,0],pl:1}]],s:[[.45,{hy:-.05,hz:.26,sp:[-.04,.04,.2],hd:[0,.05],hip:[-.055,.01,.02],R:[.34,-.4,.4],L:[.1,-.1,.56],fL:[.42,.42,-.02,-.1],pl:1}],[1,{gz:.13,hy:-.78,hz:.44,sp:[-.14,-.16,.32],hd:[.06,.8],hip:[-.065,.02,.13],R:[.34,-.44,.36],L:[.24,-.5,.3],fL:[.02,.62,.6,-1],fR:[.01,.008,.02,.2],pl:1}],[.25,{gz:.14,hy:-.96,hz:.44,sp:[-.12,-.22,.32],hd:[.06,.95],hip:[-.065,.02,.13],R:[.34,-.44,.36],L:[.25,-.52,.28],fL:[-.16,.58,.57,-.95],fR:[.01,.008,.02,.2],pl:1}],[.4,{hy:-.44,hz:.2,sp:[0,-.1,.14],hd:[0,.45],hip:[-.045,-.01,.05],R:[.32,-.4,.42],L:[.14,-.3,.44],fL:[.04,.3,.2,-.3],pl:1}],[.74,"garde"]]},pied:{ty:"poing",pi:"L",w:[[1,{hy:-.36,hz:.06,sp:[.1,-.14,.1],hd:[0,.48],hip:[-.04,-.045,-.02],R:[.3,-.38,.46],L:[0,-.12,.6],fL:[0,.16,.05,.1],fR:[.02,0,0,0],pl:1}]],s:[[.45,{hy:-.7,hz:.22,sp:[.06,-.1,.2],hd:[0,.75],hip:[-.055,.01,.03],R:[.34,-.4,.4],L:[.1,-.25,.5],fL:[0,.42,.26,-.6],pl:1}],[1,{gz:.15,hy:-1.1,hz:.48,sp:[0,-.16,.4],hd:[0,1.05],hip:[-.06,.02,.15],R:[.34,-.46,.36],L:[.2,-.2,.5],fL:[-.04,.54,.7,-1.3],fR:[.01,0,.02,0],pl:1}],[.25,{gz:.16,hy:-1.14,hz:.49,sp:[0,-.17,.41],hd:[0,1.08],hip:[-.06,.02,.155],R:[.34,-.46,.36],L:[.2,-.2,.5],fL:[-.04,.55,.72,-1.35],fR:[.01,0,.02,0],pl:1}],[.4,{hy:-.6,hz:.18,sp:[.04,-.08,.16],hd:[0,.6],hip:[-.045,-.01,.06],R:[.32,-.4,.42],L:[.08,-.2,.52],fL:[0,.34,.24,-.5],pl:1}],[.74,"garde"]]},balai:{ty:"poing",pi:"L",w:[[1,{hy:.46,sp:[.26,.2,.02],hd:[-.2,-.58],hip:[-.02,-.14,-.02],R:[.28,-.2,.5],L:[.05,-.2,.6],fL:[.16,.01,-.14,.5],fR:[.02,0,.02,.2],pl:1}]],s:[[.5,{hy:0,hz:.06,sp:[.24,.02,.1],hd:[-.22,0],hip:[-.05,-.18,0],R:[.32,-.1,.46],L:[.14,-.25,.5],fL:[.54,.04,.12,0],fR:[.02,0,.02,.3],pl:1}],[1,{gz:.16,hy:-.68,hz:.1,sp:[.14,-.12,.22],hd:[-.18,.68],hip:[-.055,-.18,.06],R:[.34,-.06,.44],L:[.24,-.3,.4],fL:[-.02,.06,.66,-.7],fR:[.02,0,.02,.3],pl:1}],[.25,{gz:.17,hy:-.96,hz:.1,sp:[.12,-.2,.22],hd:[-.18,.88],hip:[-.055,-.17,.06],R:[.34,-.06,.44],L:[.26,-.34,.36],fL:[-.3,.06,.54,-.5],fR:[.02,0,.02,.3],pl:1}],[.42,{hy:-.36,sp:[.12,-.08,.08],hd:[-.08,.3],hip:[-.03,-.08,.03],R:[.3,-.3,.46],fL:[-.02,.05,.13,0],pl:1}],[.74,"garde"]]},retourne:{ty:"poing",pi:"L",saut:.06,w:[[.4,{hy:-.22,sp:[.16,-.16,0],hd:[-.05,-.2],hip:[0,-.09,0],R:[.16,-.35,.46],L:[.05,-.2,.5],gy:-.6}],[1,{hy:-.24,sp:[.1,-.2,.04],hd:[0,-.9],hip:[-.02,-.05,0],R:[.26,-.38,.46],L:[.05,-.2,.5],fL:[.04,.1,-.04,.4],gy:-4.3}]],s:[[.45,{hy:-.1,hz:.2,sp:[-.04,-.04,.16],hd:[0,-.5],hip:[-.05,.01,.02],R:[.34,-.4,.4],L:[.1,-.15,.5],fL:[.44,.42,.02,-.1],gy:-5.4,pl:1}],[1,{gz:.15,hy:-.55,hz:.46,sp:[-.1,-.12,.34],hd:[.04,.55],hip:[-.065,.02,.13],R:[.34,-.44,.36],L:[.24,-.46,.32],fL:[0,.62,.62,-1.05],fR:[.01,.01,.02,.2],gy:-6.14,pl:1}],[.25,{gz:.16,hy:-.76,hz:.46,sp:[-.1,-.18,.34],hd:[.04,.78],hip:[-.065,.02,.13],R:[.34,-.44,.36],L:[.26,-.48,.3],fL:[-.18,.58,.58,-.95],fR:[.01,.01,.02,.2],gy:-6.38,pl:1}],[.42,{hy:-.34,hz:.16,sp:[.02,-.08,.12],hd:[0,.3],hip:[-.04,-.01,.04],R:[.32,-.4,.42],fL:[.02,.28,.2,-.3],gy:-6.3,pl:1}],[.78,{gy:-Math.PI*2}]]},vol:{ty:"poing",pi:"L",saut:.42,w:[[1,{hy:.16,sp:[.4,.06,.04],hd:[-.36,-.1],hip:[-.02,-.13,-.03],R:[.26,.05,.56],L:[.16,-.4,.46],fL:[.02,0,-.04,.2],fR:[.02,0,-.06,.3],pl:1}]],s:[[.45,{hy:-.2,hz:.3,sp:[.1,-.04,.2],hd:[-.1,.2],hip:[-.05,.04,.04],R:[.32,-.2,.44],L:[.16,-.25,.5],fL:[0,.4,.24,-.3],fR:[0,.22,.26,0],pl:1}],[1,{gz:.18,hy:-.62,hz:.62,sp:[-.24,-.1,.42],hd:[.16,.62],hip:[-.06,.06,.16],R:[.34,-.5,.36],L:[.24,-.3,.44],fL:[-.04,.66,.72,-1.3],fR:[-.02,.4,.52,-1],pl:1}],[.25,{gz:.19,hy:-.64,hz:.62,sp:[-.25,-.1,.42],hd:[.17,.64],hip:[-.06,.06,.165],R:[.34,-.5,.36],L:[.24,-.3,.44],fL:[-.04,.67,.73,-1.35],fR:[-.02,.4,.52,-1],pl:1}],[.44,{sp:[.3,0,.04],hip:[-.01,-.1,.04],R:[.3,-.3,.46],fL:[.03,0,.08,0],fR:[.03,0,-.04,0],pl:1}],[.8,"garde"]]},paume:{ty:"poing",w:[[.6,{hy:-.3,sp:[.04,-.24,0],hd:[0,.38],hip:[0,-.05,-.05],R:[.1,-.36,.02],L:[.1,-.3,.08]}],[1,{hy:-.18,sp:[.02,-.14,0],hd:[0,.2],hip:[0,-.07,-.07],R:[.08,-.34,-.1],L:[.08,-.34,-.1]}]],s:[[1,{sp:[.22,0,0],hd:[-.16,0],hip:[0,-.06,.14],R:[-.12,-.05,1],L:[-.12,-.05,1],fL:[.02,0,.14,0],fR:[.02,.01,-.02,.3]}],[.24,{sp:[.24,0,0],hd:[-.16,0],hip:[0,-.06,.145],R:[-.1,-.04,1],L:[-.1,-.04,1],fL:[.02,0,.14,0],fR:[.02,.01,-.02,.3]}],[.62,"garde"]]},zuki:{ty:"poing",g:1,w:[[.55,{hy:.3,sp:[.02,.22,0],hd:[0,-.46],hip:[0,-.07,-.03],L:[.2,-.52,.26],R:[.1,-.4,.55],fL:[.04,0,.06,0],fR:[.05,0,-.08,0]}],[1,{hy:.42,sp:[-.02,.34,0],hd:[0,-.68],hip:[0,-.085,-.05],L:[.24,-.56,.22],R:[.06,-.36,.6],fL:[.04,0,.05,0],fR:[.05,0,-.09,0]}]],s:[[1,{hy:-.26,sp:[.06,-.22,0],hd:[-.04,.44],hip:[0,-.1,.13],L:[-.1,-.02,1],R:[.3,-.5,.36],rL:[0,0,1.2],fL:[.03,0,.21,0],fR:[.05,0,-.13,.25]}],[.17,{hy:-.28,sp:[.06,-.24,0],hd:[-.04,.46],hip:[0,-.1,.135],L:[-.1,-.02,1],R:[.3,-.5,.36],rL:[0,0,1.2],fL:[.03,0,.21,0],fR:[.05,0,-.13,.25]}],[.32,{hy:.1,sp:[.04,.06,0],hd:[0,-.14],hip:[0,-.07,.05],L:[.2,-.46,.3],fL:[.03,0,.14,0],fR:[.05,0,-.08,0]}],[.6,"garde"]]},uraken:{ty:"poing",g:1,w:[[1,{hy:-.4,sp:[.06,-.34,0],hd:[0,.66],hip:[.01,-.07,-.03],L:[-.36,.06,.42],R:[.1,-.36,.55],fL:[.02,0,.03,0],fR:[.05,0,-.07,0],eL:.4}]],s:[[1,{hy:.22,sp:[.02,.26,-.04],hd:[0,-.44],hip:[0,-.06,.12],L:[.2,.14,.92],R:[.32,-.48,.36],rL:[0,.5,-.5],fL:[.03,0,.18,0],fR:[.05,0,-.1,.2]}],[.15,{hy:.26,sp:[.02,.3,-.04],hd:[0,-.5],hip:[0,-.06,.12],L:[.25,.13,.9],R:[.32,-.48,.36],rL:[0,.5,-.5],fL:[.03,0,.18,0],fR:[.05,0,-.1,.2]}],[.3,{hy:0,sp:[.04,.04,0],hip:[0,-.05,.05],L:[.12,-.2,.55],fL:[.03,0,.12,0],fR:[.05,0,-.07,0]}],[.58,"garde"]]},tranche:{ty:"poing",g:1,w:[[1,{hy:.44,sp:[-.1,.34,-.06],hd:[.02,-.7],hip:[0,-.05,-.05],L:[.26,.3,.3],R:[.1,-.3,.6],rL:[-.3,0,.6],fL:[.02,0,.04,0],fR:[.05,0,-.08,0]}]],s:[[1,{hy:-.24,sp:[.18,-.24,.04],hd:[-.12,.42],hip:[0,-.09,.13],L:[-.14,0,.96],R:[.32,-.5,.36],rL:[.2,0,.9],fL:[.03,0,.2,0],fR:[.05,0,-.12,.25]}],[.16,{hy:-.32,sp:[.22,-.3,.04],hd:[-.14,.52],hip:[0,-.1,.13],L:[-.22,-.1,.92],R:[.32,-.5,.36],rL:[.2,0,.9],fL:[.03,0,.2,0],fR:[.05,0,-.12,.25]}],[.34,{hy:0,sp:[.06,0,0],hip:[0,-.06,.05],L:[.1,-.3,.5],fL:[.03,0,.12,0],fR:[.05,0,-.07,0]}],[.62,"garde"]]},teisho:{ty:"poing",g:1,w:[[1,{hy:.34,sp:[.24,.28,.06],hd:[-.18,-.56],hip:[0,-.15,-.03],L:[.24,-.6,.24],R:[.12,-.2,.6],fL:[.07,0,.06,0],fR:[.07,0,-.06,0]}]],s:[[1,{hy:-.28,sp:[-.1,-.2,0],hd:[.02,.44],hip:[0,0,.13],L:[-.08,.24,.94],R:[.3,-.56,.36],rL:[-.9,0,0],fL:[.03,0,.19,0],fR:[.05,0,-.09,.5]}],[.17,{hy:-.32,sp:[-.13,-.22,0],hd:[.02,.5],hip:[0,.005,.135],L:[-.08,.28,.94],R:[.3,-.56,.36],rL:[-.9,0,0],fL:[.03,0,.19,0],fR:[.05,0,-.09,.55]}],[.32,{hy:0,sp:[.02,0,0],hip:[0,-.04,.05],L:[.14,-.25,.52],fL:[.03,0,.12,0],fR:[.05,0,-.07,0]}],[.6,"garde"]]},jet:{ty:"jet",w:[[.35,{sp:[.5,-.1,0],hd:[-.3,0],hip:[0,-.11,.02],R:[.1,-.9,.36]}],[.75,{hy:-.48,sp:[-.12,-.42,.06],hd:[-.1,.62],hip:[0,-.02,-.06],R:[.5,.52,-.34],L:[-.05,-.02,.8]}],[1,{hy:-.6,sp:[-.22,-.52,.08],hd:[-.1,.78],hip:[0,-.02,-.08],R:[.48,.62,-.52],L:[-.06,.04,.82],fL:[.02,.01,.06,0]}]],s:[[1,{hy:.2,sp:[.26,.3,-.04],hd:[-.2,-.32],hip:[0,-.04,.1],R:[-.02,.42,.88],L:[.35,-.45,-.1],fL:[.02,0,.15,0],fR:[.02,.015,0,.4]}],[.16,{hy:.46,sp:[.44,.54,-.08],hd:[-.24,-.55],hip:[0,-.07,.11],R:[-.45,-.5,.66],L:[.4,-.45,-.25],fL:[.02,0,.15,0],fR:[.02,.02,.01,.5]}],[.7,"garde"]]},sort:{ty:"sort",w:[[.5,{hy:.22,sp:[-.06,.16,0],hd:[-.05,-.2],hip:[0,-.01,-.03],L:[.1,.1,.55]}],[1,{hy:.36,sp:[-.14,.26,0],hd:[-.06,-.35],hip:[0,-.015,-.05],L:[.22,.34,.2]}]],s:[[1,{hy:-.22,sp:[.18,-.24,0],hd:[-.1,.3],hip:[0,-.035,.08],L:[-.14,.02,1],fL:[0,0,.1,0]}],[.28,{hy:-.24,sp:[.2,-.26,0],hd:[-.1,.32],hip:[0,-.035,.08],L:[-.12,.04,1],fL:[0,0,.1,0]}],[.75,"garde"]]},rituel:{ty:"sort",w:[[1,{sp:[-.26,0,0],hd:[-.34,0],hip:[0,.008,-.03],L:[.34,.92,.12],R:[.26,.95,.08]}]],s:[[1,{sp:[.38,0,0],hd:[-.2,0],hip:[0,-.08,.05],L:[.36,-.3,.74],R:[.3,-.22,.8],fL:[.03,0,.08,0]}],[.4,{sp:[.4,0,0],hd:[-.18,0],hip:[0,-.085,.05],L:[.36,-.34,.72],R:[.3,-.24,.78],fL:[.03,0,.08,0]}],[.95,"garde"]]},cri:{ty:"cri",w:[[1,{sp:[.3,0,0],hd:[.2,0],hip:[0,-.07,-.03],R:[-.05,-.52,.4],L:[-.05,-.52,.4]}]],s:[[.14,{sp:[-.3,0,0],hd:[-.4,0],hip:[0,-.02,.03],R:[.74,-.24,-.12],L:[.74,-.24,-.12],fL:[.04,0,.06,0],fR:[.04,0,-.04,0],eR:-.4,eL:-.4}],[1.35,{sp:[-.32,0,0],hd:[-.44,0],hip:[0,-.025,.03],R:[.78,-.2,-.14],L:[.78,-.2,-.14],fL:[.04,0,.06,0],fR:[.04,0,-.04,0],eR:-.4,eL:-.4}],[2,"garde"]]},ki:{ty:"cri",w:[[1,{sp:[.1,0,0],hd:[.12,0],hip:[0,-.055,0],R:[-.42,-.34,.62],L:[-.42,-.34,.62]}]],s:[[.3,{sp:[-.16,0,0],hd:[-.26,0],hip:[0,.01,0],R:[.7,.22,.3],L:[.7,.22,.3]}],[1.3,{sp:[-.18,0,0],hd:[-.28,0],hip:[0,.012,0],R:[.72,.28,.28],L:[.72,.28,.28]}],[1.95,"garde"]]}},Rm=i=>typeof i=="string"?i:{...i,hy:-(i.hy||0),sp:i.sp&&[i.sp[0],-i.sp[1],-i.sp[2]],hd:i.hd&&[i.hd[0],-i.hd[1]],hip:i.hip&&[-i.hip[0],i.hip[1],i.hip[2]],R:i.L,L:i.R,fL:i.fR,fR:i.fL,eR:i.eL,eL:i.eR,gy:-(i.gy||0)};for(let i of["direct","crochet","uppercut","griffe"])an[i+"G"]={...an[i],g:1,pi:an[i].pi&&"L",w:an[i].w.map(([e,t])=>[e,Rm(t)]),s:an[i].s.map(([e,t])=>[e,Rm(t)])};var ic=i=>an[i]?.pi,Af=i=>an[i]?.ty||"poing",Cm={parade:{sp:[.1,0,0],hd:[.08,0],hip:[0,-.05,-.06],R:[-.42,.02,.56],L:[-.42,.1,.6],fL:[.02,0,.06,0],fR:[.02,0,-.06,0]},esquive:{hy:-.5,sp:[.2,-.2,.1],hd:[-.1,.6],hip:[0,-.1,-.1],R:[.3,-.4,.3],L:[.1,-.2,.6],fL:[.03,0,-.02,0],fR:[.04,0,-.13,0]},touA:{hy:.28,sp:[-.36,.26,.08],hd:[-.34,-.3],hip:[0,-.03,-.08],R:[.7,-.4,.1],L:[.66,-.34,.22],fR:[.02,0,-.08,0]},touB:{hy:-.28,sp:[-.32,-.28,-.08],hd:[-.3,.34],hip:[0,-.04,-.08],R:[.64,-.4,.22],L:[.72,-.36,.06],fR:[.02,0,-.09,0]},genou:{sp:[.46,.08,.04],hd:[.26,0],gen:1,R:[.18,-.86,.3],L:[.1,-.7,.5]},chute:{hy:.1,sp:[-.1,.1,.05],hd:[.3,.1],gen:.8,R:[.5,-.6,.2],L:[.6,-.5,0]},gisant:{sp:[-.1,.05,0],hd:[-.12,.5],hip:[0,-.02,0],R:[.82,-.4,-.05],L:[.86,-.3,-.02],gt:-1.52,fL:[.05,0,.02,-.5],fR:[.03,.02,.04,-.6]}},Nm=new Float32Array($n).fill(1),ho=new Float32Array($n);for(let i=0;i<$n;i++){let e=i<li||i>=tc&&i<Sf||i==aa||i==wf||i==Tf?0:i<Es?1:i<oa?3:2;Nm[i]=[1.12,1,.86,.92][e],ho[i]=[0,.35,1,.5][e]}var Lm=(i,e,t,n)=>{let s=-1,r=0;for(let a=0;a<$n;a++)ho[a]!=s&&(r=n(s=ho[a])),a==oa||a==co?(mf(i,a,e,t,r),a+=2):i[a]=e[a]+(t[a]-e[a])*r},sM={zanror:1.15,karu:1,crevard:1.1,goliath:1.1,depouille:.5,korrak:.5,brise:.5,cisaille:.6},rM={korrak:1,brise:1,depouille:1,cisaille:1},la={},uo=i=>!!Um[i.replace(/_n$/,"")],Fm={zanror:[5.7,-3,-5,.4,3,-9,2,.52],goliath:[8,-10.8,1,-7.5,3,-4,4,0],crevard:[9,-12,5,-9.6,3,4,4,0],brise:[4.4,-2.3,-4,1,2.5,-4,3,0],cisaille:[4.4,-4.3,-4,2,2.5,-4,3,0],korrak:[3.5,-4,-4,0,2.5,-4,3,0],depouille:[8,-4.5,0,0,4,-1,6,0]};function aM(i,e){let t=Fm[i];if(!t)return;let n=e.skeleton.bones,s=n.map(v=>v.name),r=s.indexOf("head"),a=s.indexOf("neck"),o=e.geometry.attributes,l=o.position,c=o.skinIndex,h=o.skinWeight,u=at();e.updateWorldMatrix(!0,!0),u.setFromMatrixPosition(e.skeleton.boneInverses[r].clone().invert());let f=Math.cos(t[7])*100,d=Math.sin(t[7])*100,g=(v,m)=>Zi(dt(1+v/m,0,1));for(let v=0;v<l.count;v++){let m=[0,0,0,0],p=[0,0,0,0],_=-1,M=-1;for(let O=0;O<4;O++)m[O]=h.getComponent(v,O),p[O]=c.getComponent(v,O),m[O]>.02&&p[O]==r&&(_=O),p[O]==a&&m[O]>0&&(M=O);if(_<0)continue;let x=(l.getZ(v)-u.z)*f+(l.getX(v)-u.x)*d,R=(l.getY(v)-u.y)*100,w=t[1]+(t[3]-t[1])*(x-t[0])/(t[2]-t[0]),T=Math.min(g(R-w,t[4]),g(x-t[5],t[6]),g(6-Math.abs(l.getX(v)-u.x)*100,1.5)),A=(l.getX(v)-u.x)*100,S=(l.getZ(v)-u.z)*100,y=i=="zanror"?dt((Math.hypot((A-.3)/4.8,(S-.2)/5.1)-1)/.08,0,1)*dt((4-R)/1.2,0,1)*dt((3.2-x)/1.2,0,1):0,C=Math.max(m[_],T)*(1-y);if(Math.abs(C-m[_])<.004)continue;let F=1-m[_];if(F<.01&&y>.01)m[_?0:1]=1-C,c.setComponent(v,_?0:1,s.indexOf("chest"));else for(let O=0;O<4;O++)O!=_&&(m[O]*=(1-C)/Math.max(F,.004));m[_]=0;let z=255;for(let O=0;O<4;O++)if(O!=_){let Z=Math.min(z,Math.round(m[O]*255));h.array[v*4+O]=Z,z-=Z}h.array[v*4+_]=z}h.needsUpdate=c.needsUpdate=!0}async function sc(i,e){if(la[i])return;let t=self.createImageBitmap;self.createImageBitmap=void 0;let n;try{n=await new Wn().parseAsync(e,"")}finally{self.createImageBitmap=t}let s=n.asset.extras,r=[],a;n.scene.traverse(l=>{if(l.isSkinnedMesh&&(a=l),l.isMesh)for(let c of["map","normalMap","roughnessMap","aoMap","metalnessMap"])l.material[c]&&!r.includes(l.material[c])&&(l.material[c].anisotropy=4,r.push(l.material[c]))}),aM(i,a);let o=await Promise.all(s.lod.map(l=>n.parser.getDependency("accessor",l)));a.geometry.computeBoundingBox(),la[i]={id:i,src:n,tex:r,ix:o,F:Um[i],h:iM[i],x:s,dos:0};{let l=a.geometry.attributes.position,c=[];for(let h=0;h<l.count;h+=7)l.getY(h)>.5&&c.push(l.getZ(h));c.sort((h,u)=>h-u),la[i].dos=-c[Math.floor(c.length*.06)]}}var Ef=i=>{for(let e in la)if(!i.includes(e))for(let t of la[e].tex)t.dispose()},Rf={t:{value:0}},zm=i=>Rf.t.value+=i;function oM(i,e,t){i=i.clone(),i.side=vt,i.shadowSide=yn,i.normalScale.set(1.1,1.1),i.aoMapIntensity=1.15,i.roughness=1.12,i.metalness=1,i.userData.fl={value:new et(0,0,0,0)},i.userData.ki={value:0},i.userData.pm={value:at(9,9,9)},i.userData.pd={value:at(9,9,9)},i.userData.mu={};let n=e.lave,s=e.ki;return i.onBeforeCompile=r=>{r.uniforms.uT=Rf.t,r.uniforms.uFl=i.userData.fl,r.uniforms.uKi=i.userData.ki,r.uniforms.uPm=i.userData.pm,r.uniforms.uPd=i.userData.pd,Object.assign(r.uniforms,i.userData.mu),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`+Yl).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;
#ifdef USE_SKINNING
transformed=muscle(position);
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uT,uKi;uniform vec4 uFl;uniform vec3 uPm,uPd;`+(t?"vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}float crk(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}":"")).replace("#include <map_fragment>",`#include <map_fragment>
vec3 bc=diffuseColor.rgb;`+(t?"float lu=dot(bc,vec3(.4,.4,.2));diffuseColor.rgb=mix(vec3(lu),bc,.35)*vec3(.30,.27,.28);":"diffuseColor.rgb*=1.12;")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(n?"float lv=smoothstep(.16,.62,bc.r-1.5*bc.b)*smoothstep(.12,.17,abs(vO.x))*step(vO.y,.70)*step(.30,vO.y);float pl=.72+.28*sin(uT*1.9+vO.y*22.+vO.z*13.);totalEmissiveRadiance+=mix(vec3(1.,.20,.02),vec3(1.,.55,.12),lv)*lv*pl*(2.6+uKi*7.);":"")+(s?"float km=1.-smoothstep(.06,.105,min(distance(vO,uPm),distance(vO,uPd)));float kf=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.6);totalEmissiveRadiance+=vec3(1.,.66,.14)*km*(.10+uKi)*(.40+2.2*kf);":"")+(t?"float pu=.75+.25*sin(uT*2.3+vO.y*9.);float ck=crk(vO*vec3(13.,11.,13.)+h3(floor(vO*40.))*.05);float ms=smoothstep(.30,.65,h3(floor(vO*5.)+.5).x*.4+crk(vO*4.7+3.)*.9);ck=smoothstep(.075,.0,ck)*ms*smoothstep(.02,.10,lu);totalEmissiveRadiance+=vec3(1.,.13,.03)*ck*pu*4.5;":"")+"totalEmissiveRadiance+=uFl.rgb*uFl.a*(bc*2.+.12);")},i.customProgramCacheKey=()=>["cr",!!n,!!s,!!t].join(),i}var km=(i,e)=>`varying vec3 vN,vV,vO;${i}
#include <common>
#include <skinning_pars_vertex>
void main(){vO=position;
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
${e}
#include <skinning_vertex>
vec4 mv=modelViewMatrix*vec4(transformed,1.);vN=normalize(normalMatrix*objectNormal);vV=mv.xyz;gl_Position=projectionMatrix*mv;}`,lM=i=>new rt({transparent:!0,depthWrite:!1,blending:Nt,uniforms:{c:{value:new xe(i)},a:{value:0}},vertexShader:km("",""),fragmentShader:"varying vec3 vN,vV,vO;uniform vec3 c;uniform float a;void main(){float f=1.-abs(dot(normalize(vV),normalize(vN)));gl_FragColor=vec4(c*(.03+.62*f*f)*a,1.);}"}),Pm=(i,e,t)=>new rt({transparent:!0,depthWrite:!1,blending:Nt,uniforms:{uT:Rf.t,k:i,...t&&{A:t.pm,B:t.pd}},vertexShader:km((t?"uniform vec3 A,B;":"")+"uniform float uT;uniform float k;varying float vM;float w3(vec3 p){return sin(p.x*31.+p.z*17.)*sin(p.y*37.-uT*5.)*sin(p.z*29.+p.x*11.+uT*2.);}",`vM=${t?"1.-smoothstep(.055,.10,min(distance(position,A),distance(position,B)))":"smoothstep(.17,.215,abs(position.x))*smoothstep(.34,.40,position.y)*(1.-smoothstep(.60,.70,position.y))"};float fl=.5+.5*w3(position*1.7);transformed+=objectNormal*vM*(${e.toFixed(3)}*(1.+.5*k))*(.45+fl);transformed.y+=vM*${e.toFixed(3)}*fl*1.3;`),fragmentShader:`varying vec3 vN,vV,vO;varying float vM;uniform float uT,k;float h1(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(vM<.02)discard;float f=abs(dot(normalize(vV),normalize(vN)));vec3 q=vO*vec3(34.,20.,34.)-vec3(0.,uT*1.5,0.);float n=ns(q)*.62+ns(q*2.3-vec3(0.,uT*1.1,0.))*.38;float a=vM*smoothstep(.40,.80,n)*smoothstep(.02,.55,f)*(1.-.55*smoothstep(.6,1.,f));gl_FragColor=vec4(${t?"mix(vec3(1.,.50,.05),vec3(1.,.80,.30),smoothstep(.55,.85,n))*a*(.30+1.5*k)":"mix(vec3(1.,.16,.02),vec3(1.,.62,.18),smoothstep(.55,.85,n))*a*(.55+1.1*k)"},1.);}`}),cM=at(0,-1,0),Im=-.3,Dm=.17,nc=class{constructor(e){let t=this.id=e.replace(/_n$/,""),n=this.M=la[t],s=this.F=n.F;this.look=e,this.dark=e.endsWith("_n"),this.h=n.h,this.r=s.r,this.o={h:this.h,float:0},this.g=new Pt,this.rig=new Pt,this.g.add(this.rig),this.rig.scale.setScalar(this.h),t=="depouille"&&(this.pal=[16719668,11538474,16738888]);let r=Jr(n.src.scene);this.rig.add(r),this.b={},r.traverse(c=>{c.isBone&&(this.b[c.name]=c),c.isMesh&&(c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.material=this.mat||=oM(c.material,s,this.dark),c.isSkinnedMesh?this.mesh=c:this.baton=c)}),this.mesh.geometry=this.mesh.geometry.clone(),this.g.userData.lod={mesh:this.mesh,full:this.mesh.geometry.index,ix:n.ix,sp:[],open:!1},this.g.updateMatrixWorld(!0);let a=this.rig.matrixWorld.clone().invert();this.J={},this.rest={};for(let c in this.b)this.J[c]=this.b[c].getWorldPosition(at()).applyMatrix4(a),this.rest[c]=this.b[c].position.clone();if(s.ki){let c=this.mat.userData;if(c.pm.value.copy(this.J.handL).add(at(-.01,-.045,-.01)),c.pd.value.copy(this.J.handR).add(at(0,.01,.01)),!this.dark){let h=this.mesh.geometry.clone();h.setIndex(n.ix[1]);for(let u of[.008,.02]){let f=new Ws(h,Pm(c.ki,u,c));f.frustumCulled=!1,f.renderOrder=3,this.mesh.parent.add(f),f.bind(this.mesh.skeleton,this.mesh.bindMatrix)}}}if(s.lave&&!this.dark){let c=this.mat.userData.ki,h=this.mesh.geometry.clone();h.setIndex(n.ix[1]);for(let u of[.01,.024]){let f=new Ws(h,Pm(c,u));f.frustumCulled=!1,f.renderOrder=3,this.mesh.parent.add(f),f.bind(this.mesh.skeleton,this.mesh.bindMatrix)}}if(this.baton){this.b.handR.add(this.baton),this.baton.position.copy(this.J.handR).negate();let c=this.baton.geometry.attributes.position,h=at(),u=at(),f=at(),d=1e9,g=-1e9,v=0,m=0;this.baton.updateMatrix();for(let p=0;p<c.count;p++){let _=c.getY(p);d=Math.min(d,_),g=Math.max(g,_)}for(let p=0;p<c.count;p++)h.fromBufferAttribute(c,p),h.y<d+(g-d)*.06&&(u.add(h),v++),h.y>this.J.handR.y-.06&&h.y<this.J.handR.y+.06&&(f.add(h),m++);u.divideScalar(v),f.divideScalar(m||1),u.y=d,this.cn={bas:u,axe:f.clone().sub(u).normalize(),on:0}}let o=this.J;this.limb={R:["armR","foreR","handR"],L:["armL","foreL","handL"],FL:["legL","shinL","footL"],FR:["legR","shinR","footR"]},this.len={},this.pole={},this.nor={};for(let c in this.limb){let[h,u,f]=this.limb[c],d=o[h],g=o[u],v=o[f];this.len[c]=[d.distanceTo(g),g.distanceTo(v)];let m=v.clone().sub(d).normalize(),p=g.clone().sub(d);p.addScaledVector(m,-p.dot(m));let _=c[0]=="F"?at(0,0,1):at(c=="L"?.25:-.25,-.2,-1),M=p.length()/(this.len[c][0]+this.len[c][1]);if(M<.1&&p.normalize().multiplyScalar(M).add(_.multiplyScalar(.1-M)),p.normalize(),c[0]=="F"&&p.z<.8){let x=at(c=="FL"?.3:-.3,0,1).normalize();p.lerp(x,dt((.8-p.z)*1.4,0,.9)),p.addScaledVector(m,-p.dot(m))}this.pole[c]=p.normalize(),this.nor[c]=at().crossVectors(m,this.pole[c]),this.nor[c].normalize()}this.AL={R:this.len.R[0]+this.len.R[1],L:this.len.L[0]+this.len.L[1]};let l=c=>{let h=o["hand"+c].clone().sub(o["arm"+c]).divideScalar(this.AL[c]);return[h.x*(c=="L"?1:-1),h.y,h.z]};this.rR=l("R"),this.rL=l("L"),this.bout={R:at(...n.x.boutR),L:at(...n.x.boutL)},this.jam=Math.min(o.legL.y,o.legR.y),this.po=(o.armR.z+this.AL.R+.13)*this.h*.95+this.bout.R.length()*this.h*(["korrak","brise","cisaille","depouille"].includes(t)?.55:.45),this.q0={};for(let c of["R","L"])this.q0[c]=this.ik(c,o["hand"+c].clone(),this.pole[c]).clone().invert();this.ep={},this.ax={};for(let[c,h]of[["R",-1],["L",1]])this.ep[c]=new ea(o["hand"+c].clone().sub(o["arm"+c]),this.pole[c],h),this.ax[c]=o["hand"+c].clone().sub(o["fore"+c]).normalize();this.so=new ta(1/s.lourd**.35),this.mu=new na(o,sM[t]??1,rM[t]?.35:1),Object.assign(this.mat.userData.mu,this.mu.u),this.fo={R:at(),L:at()},this.fv={R:at(),L:at()},this.tal={FL:0,FR:0},this.gr=Math.random()*40,this.fx=0,this.P={rest:this.pose_({}),garde:this.pose_(s.garde)},this.GA=s.garde;for(let c in Cm)this.P[c]=this.pose_({...Cm[c]});this.K={},this.c=Float32Array.from(this.P.rest),this.g_=Float32Array.from(this.c),this.ox=new Float32Array($n),this.ov=new Float32Array($n),this.pc=Float32Array.from(this.c),this.cv=new Float32Array($n),this.w=10,this.t=Math.random()*9,this.name="plante",this.src={p:"rest"},this.run=0,this.ph=0,this.z=0,this.zv=0,this.zt=0,this.wS={x:0,vx:0,z:0,vz:0,px:0,pz:0},this.ti={},this.kiT=0,this.trail=null,this.sn=0,this.jy=0}pose_(e){let t=new Float32Array($n),n=e==this.F.garde||!this.P?{}:this.F.garde,s=(l,c)=>e[l]??n[l]??c,r=this.jam/.46,a=s("hip",[0,0,0]),o=e.gen||0;t.set([a[0],a[1]*r-o*this.jam*.5,a[2]*r],sa),t[ra+1]=s("hy",0),t.set(s("sp",[0,0,0]),li),t.set(s("hd",[0,0]),Es);{let l=s("R",this.rR);this.F.ki&&e.R&&(l=[dt(l[0],.06,.34),dt(l[1],-.62,.3),dt(l[2],.34,.82)]),this.F.ep&&e.R&&l[1]>.3&&(l=[Math.max(l[0],.46),.3+(l[1]-.3)*.5,Math.max(l[2],-.05)]),t.set(l,oa)}t.set(s("rR",[0,0,0]),wm);{let l=s("L",this.rL);this.F.ki&&e.L&&(l=[Math.min(l[0],.26),Math.min(l[1],.3),Math.max(l[2],.22)]),this.F.bou&&e.L&&(l=[.13+.12*l[0],-.74+.1*l[1],.3+.5*l[2]]),t.set(l,co)}return t.set(s("rL",[0,0,0]),Tm),t.set(s("fL",[0,0,0,0]).map((l,c)=>c==3?l:l*r),tc),t.set(s("fR",[0,0,0,0]).map((l,c)=>c==3?l:l*r),lo),o&&(t[lo+2]-=.2*o*r,t[lo+3]=1*o,t[lo+1]+=.03*o,t[tc+2]+=.1*o*r),t[Sf]=e.eR||0,t[Am]=e.eL||0,t[Em]=e.gt||0,t[aa]=e.gy||0,t[wf]=e.gz||0,t[Tf]=e.pl||0,t[ra+2]=e.hz||0,t}cle(e){return typeof e=="string"?this.P[e]:this.K_?.get(e)||((this.K_||=new Map).set(e,this.pose_(e)),this.K_.get(e))}tour(){let e=Math.round(this.c[aa]/(2*Math.PI))*2*Math.PI;return e&&(this.c[aa]-=e,this.pc[aa]-=e),this}to(e,t=11){this.tour(),this.src=e,this.w=t,this.sample(this.g_,0);for(let n=0;n<$n;n++)this.ox[n]=this.c[n]-this.g_[n],this.ov[n]=dt(this.cv[n],-7,7)*.7}sample(e,t){let n=this.src;if(n.p){e.set(this.P[n.p]);return}let s,r,a;if(n.g){let o=an[n.g];if(n.ph=="w"){n.u=Math.min(1,n.u+t/n.d);let _=o.w,M=o.tt||=[0,..._.map(R=>R[0])],x=[n.de,..._.map(R=>this.cle(R[1]))];{let R=-1,w;for(let T=0;T<$n;T++){ho[T]!=R&&(R=ho[T],w=ql(M,n.u**(.86+.34*R)));let A=x[w[0]],S=x[w[0]+1];T==oa||T==co?(mf(e,T,A,S,w[1]),T+=2):e[T]=A[T]+(S[T]-A[T])*w[1]}}if(n.u>.8){let R=(n.u-.8)*.05;e[oa+1]+=Math.sin(this.t*57)*R,e[co+1]+=Math.sin(this.t*49)*R}return}n.t+=t;let l=o.s,c=l.findIndex(_=>_[0]==1&&!0),h=o.ty=="cri"?-1:c,u=this.cle(o.w[o.w.length-1][1]),f=0,d=0,g=_=>h<0?l[_][0]:_<=h?l[_][0]*n.lead:n.lead+l[_][0];for(;d<l.length-1&&n.t>g(d);)u=this.cle(l[d][1]),f=g(d),d++;let v=this.cle(l[d][1]),m=dt((n.t-f)/Math.max(.001,g(d)-f),0,1),p=d==l.length-1;if(Lm(e,u,v,d<=h?d?_=>m**(.9+.25*_):_=>m**(.95+.85*_):p?_=>Zi(dt(m*1.28-.28*_,0,1)):_=>{let M=1-(1-m)**(2.4-.5*_);return M+(Zi(m)-M)*.45}),o.ty=="cri"){let _=Math.sin(Math.PI*dt(n.t/1.5,0,1))*.02;e[Es]+=Math.sin(this.t*63)*_*1.4,e[li]+=Math.sin(this.t*51)*_}if(o.saut){let _=n.lead*1,M=dt(n.t/(_+.22),0,1);this.jy=Math.sin(Math.PI*M)*o.saut}n.t>=g(l.length-1)&&(n.end=!0);return}if(n.k){n.t+=t;let o=n.k,l=0;for(;l<o.length-2&&n.t>=o[l+1][0];)l++;let c=this.cle(o[l][1]),h=this.cle(o[l+1][1]),u=dt((n.t-o[l][0])/(o[l+1][0]-o[l][0]),0,1),f=o[l+1][2];Lm(e,c,h,f?()=>u**f:d=>Zi(dt(u*1.2-.2*d,0,1))),n.t>=o[o.length-1][0]&&!n.hold&&(n.end=!0)}}appui(e,t,n){let s=this.baton,r=this.cn,a=this.J.handR;if(n>.85&&!r.on?(r.on=1,this.onPlante?.(this.g.localToWorld(at(Im*this.h,.04,Dm*this.h)))):n<.3&&(r.on=0),n<.001){s.quaternion.identity(),s.position.copy(a).negate();return}let o=at(Im*this.h,0,Dm*this.h).sub(this.rig.position).applyQuaternion(this.rig.quaternion.clone().invert()).divideScalar(this.h),l=this.mp("handR"),c=l.clone().sub(o).normalize(),h=t.clone().multiply(e),u=Mi().setFromUnitVectors(r.axe.clone().applyQuaternion(h),c);e.copy(t.clone().invert().multiply(Mi().slerp(u,n)).multiply(h)),so(e,this.ax.R,80,66);let f=t.clone().multiply(e),d=f.clone().invert(),g=Mi().setFromUnitVectors(r.axe.clone().applyQuaternion(f),c),v=d.clone().multiply(g).multiply(f),m=o.sub(l).applyQuaternion(d).sub(r.bas.clone().applyQuaternion(v));s.quaternion.identity().slerp(v,n),s.position.copy(a).negate().lerp(m,n)}kick(e,t,n=0){let s=this.ov;s[li]+=e,s[li+1]+=t,s[sa+2]+=n*.5,s[Es]-=e*.6}pose(e,t=600,n){if(e=="rage"?this.apres=n:this.rg=null,this.dead&&e!="dead"&&e!="idle!")return;let s=t/1e3,r=this.name;if(e=="idle!"&&(this.dead=!1,e="idle"),this.cut=0,this.jy=0,e=="windup"||e=="cast"){let a=an[n]?n:e!="cast"&&this.F.ki?"zuki":e=="cast"?n=="rire"?this.F.ki?"ki":"cri":n=="sol"?"marteau":"sort":"direct";this.to({g:a,ph:"w",u:0,d:s,t:0,de:Float32Array.from(this.tour().c)},dt(6/s,8,15)),this.ox.fill(0),this.kiT=1}else if(e=="strike"||e=="release"){let a=this.src;(!a.g||a.ph!="w")&&this.to(a={g:"direct",ph:"w",u:1,d:.1,t:0,de:Float32Array.from(this.tour().c)},16),a.ph="s",a.t=0,a.lead=this.F.ki?Math.min(n||(an[a.g].pi?.085:.06),.17):n||.12;let o=an[a.g].ty;o=="cri"?this.onRoar?.(1.6):o!="sort"&&o!="jet"&&(this.cut=a.lead+.16)}else if(e=="parry")r=="parry"?this.kick(-2.6,.6,-1):this.to({p:"parade"},24);else if(e=="dodge")this.to({k:[[0,"esquive"],[.28,"esquive"],[.7,"garde"]],t:0},20),this.zt=-.85,this.zT=.36;else if(e=="hit")this.sn^=1,this.to({k:[[0,this.sn?"touA":"touB"],[.1,this.sn?"touA":"touB"],[.62,"garde"]],t:0},26),this.kick(-2.2,this.sn?1.3:-1.3,-.8),this.zv-=1.3;else if(e=="broken")this.to({p:"genou"},7);else if(e=="plante")this.to({p:"rest"},5);else if(e=="dead")this.dead=!0,this.to({k:[[0,"touA"],[.12,"touA"],[.62,"chute"],[.95,"chute"],[1.42,"gisant",1.9]],t:0,hold:1},14);else if(e=="win")this.to({g:this.F.ki?"ki":"cri",ph:"w",u:0,d:.6,t:0,de:Float32Array.from(this.tour().c)},9),this.cri=.62;else if(e=="rage")this.rg={i:0,t:0,on:0,L:this.F.ki?[["zuki",.28,.06],["rond",.3,.08],["uraken",.24,.06],["retourne",.42,.1]]:[["marteau",.55,.13]]};else if(e=="idle"){let a=this.src;if((a.g&&a.ph=="s"||a.k&&!a.hold)&&!a.end){this.name=e;return}this.to({p:"garde"},r=="plante"||r=="broken"?5:8)}this.so.effort({strike:.22,release:.18,hit:.25,dodge:.15,rage:.5,parry:.08}[e]||0),this.name=e}libere(){for(let e of this.fan||[])e.o.removeFromParent();this.fan=null}prepare(){let e=this.g.parent;if(e&&this.F.ki&&!this.fan){let t=this.mesh.geometry.clone();t.setIndex(this.M.ix[1]),this.fan=[];for(let n=0;n<6;n++){let s=new Pt,r=new Pt,a=Jr(this.M.src.scene),o={},l=lM(this.F.trC);r.scale.setScalar(this.h),s.add(r),r.add(a);let c;a.traverse(h=>{h.isBone&&(o[h.name]=h),h.isMesh&&(h.castShadow=h.receiveShadow=!1,h.frustumCulled=!1,h.material=l,h.isSkinnedMesh?h.geometry=t:c=h)}),c&&(o.handR.add(c),c.position.copy(this.baton.position)),s.visible=!1,e.add(s),this.fan.push({o:s,r,b:o,m:l,u:0})}}this.id=="goliath"&&(this.essai=3),e&&this.fan&&this.ombre(this.g.position.x,this.g.position.z,.06)}ombre(e,t,n=1){if(this.fan||this.prepare(),!this.fan)return;let s=this.fan[this.fi=((this.fi??-1)+1)%this.fan.length];s.u=n,s.k=n,s.o.visible=!0,s.o.position.set(e,this.g.position.y,t),s.o.rotation.copy(this.g.rotation),s.r.position.copy(this.rig.position),s.r.rotation.copy(this.rig.rotation);for(let r in s.b){let a=this.b[r],o=s.b[r];o.position.copy(a.position),o.quaternion.copy(a.quaternion),o.scale.copy(a.scale)}}eclair(e,t,n=.085){let s=this.g.position;this.move=this.bo=null,this.ec={x0:s.x,z0:s.z,x:e,z:t,t:0,d:n,n:0},this.ombre(s.x,s.z),this.onEclair?.(s.x,s.z,e,t)}enchaine(e){let t=this.rg;if(this.name!="rage"){this.rg=null;return}let n=t.L[t.i];if(t.on||(t.on=1,this.to({g:n[0],ph:"w",u:0,d:n[1],t:0,de:Float32Array.from(this.tour().c)},14),this.kiT=1),t.t+=e,t.on==1&&t.t>=n[1]){t.on=2;let s=this.src;s.ph="s",s.t=0,s.lead=n[2],this.cut=n[2]+.16,this.onFrappe?.(0,t.i)}t.on==2&&t.t>=n[1]+n[2]&&(t.on=3,this.onFrappe?.(1,t.i)),t.on==3&&t.t>=n[1]+n[2]+.16&&(t.i<t.L.length-1?(t.i++,t.t=0,t.on=0):t.t>=n[1]+n[2]+.75&&(this.rg=null,this.pose(this.apres=="plante"?"idle":this.apres||"idle")))}snap(e){if(this.src={p:e=="plante"?"rest":this.P[e]?e:"garde"},e.includes(":")){let[t,n,s]=e.split(":");this.src={g:t,ph:n,u:+s,t:+s,d:1e9,lead:.12,de:this.P.garde}}this.sample(this.g_,0),this.c.set(this.g_),this.pc.set(this.c),this.ox.fill(0),this.ov.fill(0),this.cv.fill(0),this.name=e,this.run=0,this.move=null}goto(e,t,n){if(this.F.ki&&Math.hypot(e-this.g.position.x,t-this.g.position.z)>.7)return this.eclair(e,t);this.move={x0:this.g.position.x,z0:this.g.position.z,x:e,z:t,t:0,d:n/1e3}}bond(e,t,n){if(this.F.ki)return this.eclair(e,t);let s=this.g.position;this.bo={x0:s.x,z0:s.z,x:e,z:t,t:0,a:.22,v:.4,l:0},this.move=null,this.ov[li]+=1}mid(e,t=.6){let n=t==.6?.58:t;return e.copy(this.g.position).setY(Math.max(.3,this.h*n))}tete(e){return this.b.head.localToWorld(e.set(0,.055,.02))}main(e="R"){return e=="L"||an[this.src.g]?.g?"L":"R"}tip(e,t=.8){let n=["sort","bouclier"].includes(this.src.g)?"L":this.main();return e.copy(this.bout[n]).multiplyScalar(t),this.b["hand"+n].localToWorld(e)}flash(e=16777215,t=1){this.fc=new xe(e),this.fs=t}mq(e){let t=Mi(),n=[];for(;e&&e.isBone;)n.push(e),e=e.parent;for(let s of n.reverse())t.multiply(s.quaternion);return t}mp(e){let t=at(),n=this.b[e];for(;n&&n.isBone;)t.applyQuaternion(n.quaternion).add(n.position),n=n.parent;return t}ik(e,t,n){let[s,r]=this.limb[e],a=this.J,o=this.b[s],l=this.b[r],[c,h]=this.len[e],u=this.limb[e][2],f=this.mp(s),d=this.mq(o.parent),g=t.clone().sub(f),v=c+h,m=g.length()/v,p=v*(m<.9?Math.max(e[0]=="F"?.37:.3,m):.9+.092*(1-Math.exp(-(m-.9)/.092)));g.normalize();let _=dt((c*c+p*p-h*h)/(2*c*p),-1,1),M=n.clone().addScaledVector(g,-n.dot(g)).normalize(),x=f.clone().addScaledVector(g,c*_).addScaledVector(M,c*Math.sqrt(1-_*_)),R=f.clone().addScaledVector(g,p),w=a[r].clone().sub(a[s]),T=a[u].clone().sub(a[r]),A=this.nor[e],S=at().crossVectors(g,M),y=x.clone().sub(f),C=R.sub(x),F=ec(y,S).multiply(ec(w,A).invert()),z=ec(C,S).multiply(ec(T,A).invert());return o.quaternion.copy(d.invert().multiply(F)),l.quaternion.copy(F.clone().invert().multiply(z)),z}update(e){if(this.cut>0&&e>.008){let t=Math.min(6,Math.ceil(e/.007));for(let n=0;n<t;n++)this.step(e/t)}else this.step(e)}step(e){if(this.t+=e,this.rg&&this.enchaine(e),this.cri>0&&(this.cri-=e)<=0&&this.name=="win"){let N=this.src;N.ph="s",N.t=0,N.lead=.1,this.onRoar?.(1.6)}let{c:t,g_:n,ox:s,ov:r,cv:a,pc:o,b:l,J:c,F:h}=this,u=Math.min(e,.033),f=!this.dead;this.sample(n,e),this.src.end&&(this.src.end=!1,f&&!this.rg&&(["strike","release","hit","dodge","win"].includes(this.name)&&(this.name="idle"),this.jy=0,this.to({p:"garde"},7)));let d=this.w,g=Math.max(1,Math.ceil(u/.009)),v=u/g;for(let N=0;N<g;N++)for(let he=0;he<$n;he++){let ve=d*Nm[he];r[he]+=(-ve*ve*s[he]-1.75*ve*r[he])*v,s[he]+=r[he]*v}for(let N=0;N<$n;N++)t[N]=n[N]+s[N],e>1e-5&&(a[N]+=((t[N]-o[N])/e-a[N])*.5,o[N]=t[N]);this.zT>0&&(this.zT-=e)<=0&&(this.zt=0);{let N=this.zt<this.z?12:7.5;this.zv+=(N*N*(this.zt-this.z)-2*N*this.zv)*u,this.z+=this.zv*u}let m=0;if(this.move){let N=this.move,he=this.g.position,ve=he.x,pe=he.z;N.t=Math.min(N.d,N.t+e);let Ce=N.t/N.d,B=Ce*Ce*Ce*(Ce*(6*Ce-15)+10)*.45+Zi(Ce)*.55;he.x=N.x0+(N.x-N.x0)*B,he.z=N.z0+(N.z-N.z0)*B;let it=he.x-ve,Re=he.z-pe,ke=Math.hypot(it,Re);e>1e-5&&(m=ke/e),this.sens=it*Math.sin(this.g.rotation.y)+Re*Math.cos(this.g.rotation.y)>=0?1:-1,this.ph+=ke/(this.jam*this.h*2.3)*this.sens,N.t>=N.d&&(this.move=null)}if(this.ec){let N=this.ec,he=this.g.position;N.t=Math.min(N.d,N.t+e);let ve=N.t/N.d,pe=ve*ve*(3-2*ve);for(he.x=N.x0+(N.x-N.x0)*pe,he.z=N.z0+(N.z-N.z0)*pe;N.n<3&&ve>(N.n+1)/4;){N.n++;let Ce=N.n/4;this.ombre(N.x0+(N.x-N.x0)*Ce,N.z0+(N.z-N.z0)*Ce,.55+Ce*.4)}ve>=1&&(this.ec=null)}if(this.fan)for(let N of this.fan)N.u>0&&(N.u-=e*3.4,N.m.uniforms.a.value=Math.max(0,N.u)**1.6,N.o.visible=N.u>0);let p=0,_=0,M=0,x=0;if(this.bo){let N=this.bo,he=this.g.position;N.t+=e;let ve=dt((N.t-N.a)/N.v,0,1),pe=N.t-N.a-N.v,Ce=dt(pe/.34,0,1),B=ve<1?.86*(ve*.82+.18*(1-(1-ve)**2)):.86+.14*(1-(1-Ce)**3);he.x=N.x0+(N.x-N.x0)*B,he.z=N.z0+(N.z-N.z0)*B,p=4*ve*(1-ve)*.2,x=Math.sin(Math.PI*ve);let it=Zi(dt(N.t/N.a,0,1))*(1-Zi(dt((N.t-N.a)/.1,0,1))),Re=pe>-.05?Math.exp(-Math.max(0,pe)*4.6)*Math.cos(Math.max(0,pe)*6)*Zi(dt((pe+.05)/.13,0,1)):0;_=.07*it+.09*Re,M=.26*it-.12*x+.32*Re,!N.l&&N.t>=N.a&&(N.l=1,this.onSaut?.(0)),N.l==1&&pe>=0&&(N.l=2,this.onSaut?.(1)),pe>.95&&(this.bo=null)}this.run+=(dt(m/2.4,0,1)-this.run)*(1-Math.exp(-(m?15:10)*u));let R=this.run,w=this.t,T=this.jam,A=f?1:0,S=1/h.lourd**.5,y=this.so.pas(u,A),C=y.a,F=y.b,z=this.gr,O=jn(w*1.05*S,z)*A,Z=jn(w*.9*S,z+9)*A,k=(1-R)*(this.src.p=="garde"?1:.35),J=h.bete?1:0,I=this.ph*Math.PI*2,q=(N,he)=>{let ve=((this.ph+he)%1+1)%1;if(ve<.42)return[0,0,(.5-ve/.42)*1.05*T,0];let pe=(ve-.42)/.58;return[0,Math.sin(Math.PI*pe)**1.2*.36*T,(-.5+Zi(pe))*1.05*T,.9*Math.sin(Math.PI*pe)*(1-pe*1.2)]},H=t[Em],ne=dt(-H/1.5,0,1);this.rig.rotation.set(H,t[aa],0,"YXZ"),this.rig.position.set(0,this.jy*(this.h/2.2)+p*1.6+ne**2*(this.M.dos*.78)*this.h,this.z+(ne*.34+t[wf])*this.h);let ye=_i(t[ra]+M*.2,t[ra+1]+Math.sin(I)*.16*R+O*.05*k,t[ra+2]-O*.022*k),Se=_i(t[li]+M+.26*R*(this.sens||1)-C*.02+J*.03*Math.sin(w*2.3)*k,t[li+1]-Math.sin(I)*.26*R-O*.03*k,t[li+2]+O*.026*k);l.hips.position.copy(c.hips).add(at(t[sa]+O*.015*k,t[sa+1]-.006*(1+Z)*k*(T/.46)-_-(.02+.022*Math.cos(I*2))*R*(T/.46)+C*.0035-.02*J*k*(1+Math.sin(w*2.3))*.5,t[sa+2]+Z*.007*k)),l.hips.quaternion.copy(ye);let K=Mi().slerp(Se,.5);l.spine.quaternion.copy(K),l.chest.quaternion.copy(K.clone().invert().multiply(Se)).multiply(_i(-C*.03,0,0));{let N=t[Es+1];t[Es+1]=As(N,1.15)}let fe=_i(t[Es]-.2*R*(this.sens||1)-M*.5+C*.03+Z*.018*k,t[Es+1]-(Fm[this.id]?.[7]||0)+jn(w*.7,z+3)*.06*k,-O*.02*k+J*Math.sin(w*1.1)*.1*k),de=Mi().slerp(fe,.45);l.neck.quaternion.copy(de),l.head.quaternion.copy(de.clone().invert().multiply(fe));for(let[N,he,ve,pe]of[["FL",tc,1,0],["FR",lo,-1,.5]]){let Ce=q(N,pe),B=c[this.limb[N][2]],it=(c.footL.z+c.footR.z)/2,Re=at(B.x+ve*t[he]*(1-R)-B.x*.25*R,B.y+t[he+1]*(1-R)+Ce[1]*R+x*.05,(B.z+t[he+2])*(1-R)+(it+Ce[2])*R),ke=t[he+3]*(1-R)+Ce[3]*R+x*.4;ke>0&&(Re.y+=Math.sin(Math.min(1.2,ke))*.075*(T/.46)),Re.y+=Math.sin(Math.min(.8,this.tal[N]))*.085*(T/.46);{let Fe=Mi().slerp(ye,.6),P=Re.clone().sub(this.mp(this.limb[N][0])).applyQuaternion(Fe.clone().invert()).normalize();this.ik(N,Re,this.pole[N].clone().lerp(at(ve*.2,0,1),.25+.5*R).applyQuaternion(Mi().setFromUnitVectors(cM,P)).applyQuaternion(Fe))}let Ne=this.limb[N][2],ct=Xl(l[Ne].quaternion.copy(this.mq(l[Ne].parent).invert()).multiply(_i(0,t[ra+1]*.25,0)).multiply(_i(ke,0,0)));this.tal[N]+=(Math.max(0,ct)-this.tal[N])*(1-Math.exp(-22*u))}let le=this.mq(l.chest),Te=le.clone().invert();for(let[N,he,ve,pe,Ce]of[["R",oa,wm,Sf,-1],["L",co,Tm,Am,1]]){let B=l["clav"+N];B.quaternion.identity();let it=this.AL[N],Re=at(Ce*t[he],t[he+1]+C*.016+jn(w,z+he)*.012*k+.03*R,t[he+2]+jn(w*.8,z+he+5)*.01*k);if(R>.01){let ie=Math.sin(I)*Ce;Re.z+=(-ie*.42+.12)*R,Re.y+=Math.abs(ie)*.1*R}Re.x*=Ce,dm(Re),Re.x*=Ce;let ke=this.mp("arm"+N),Ne=this.mp("clav"+N),ct=Re.length(),Fe=dt(Re.y/Math.max(.3,ct),-1,1);{let ie=at(0,Fe>0?Fe*.22:Fe*.04,dt(Re.z-.3,0,1)*.16).multiplyScalar(it*.55).add(at(0,C*.01+.004*this.fx,-C*.004)),De=ke.clone().sub(Ne).applyQuaternion(Te),be=De.clone().add(ie);B.quaternion.setFromUnitVectors(De.normalize(),be.normalize())}let P=this.ep[N].pole(Re,As(t[pe]*.6,.7)).applyQuaternion(le),E=this.mp("arm"+N).add(Re.multiplyScalar(it).applyQuaternion(le)),j=this.ik(N,E,P),ae=at(t[ve],t[ve+1]*Ce,t[ve+2]*Ce),ue=le;if(N=="R"&&this.baton){let ie=at(0,0,1).applyQuaternion(le);ue=le.clone().slerp(_i(0,Math.atan2(ie.x,ie.z),0),.85)}l["hand"+N].quaternion.copy(j.clone().invert().multiply(ue).multiply(_i(ae.x,ae.y,ae.z)).multiply(Te).multiply(j).multiply(this.q0[N]));{let ie=Te.clone().multiply(j),De=this.pf||={},be=l["hand"+N].quaternion,Ee=this.fo[N],Je=this.fv[N];if(De[N]&&u>1e-4){let re=De[N].clone().invert().multiply(ie),Le=(re.w<0?-2:2)/u*-.022,We=dt(re.x*Le,-.5,.5),Ye=dt(re.y*Le,-.5,.5),Ie=dt(re.z*Le,-.5,.5),st=Math.max(1,Math.ceil(u/.008)),G=u/st;for(let _e=0;_e<st;_e++)Je.x+=(700*(We-Ee.x)-38*Je.x)*G,Je.y+=(700*(Ye-Ee.y)-38*Je.y)*G,Je.z+=(700*(Ie-Ee.z)-38*Je.z)*G,Ee.addScaledVector(Je,G)}De[N]=ie,be.premultiply(_i(Ee.x,Ee.y,Ee.z)),so(be,this.ax[N],75,N=="R"&&this.baton?60:50),N=="R"&&this.cn&&this.appui(be,j,dt(t[Tf],0,1))}}{let N=this.src,he=N.g?N.ph=="w"?.35+.65*N.u:N.t<.35?1:.3:this.name=="parry"?.9:.12;this.fx+=((f?he:0)-this.fx)*(1-Math.exp(-10*u)),this.mu.pas(l,y,this.fx,u)}{let N=this.wS,he=l.hips.position.x*this.h+t[li+1]*.4,ve=this.g.position.x*(this.g.rotation.y>0?1:-1)+this.z+(t[sa+2]+t[li]*.3)*this.h;if(u>1e-4){let Ce=dt((he-N.px)/u,-8,8),B=dt((ve-N.pz)/u,-8,8);N.vx+=(-70*N.x-7*N.vx-18*Ce)*u,N.vz+=(-70*N.z-7*N.vz-18*B)*u,N.x=dt(N.x+N.vx*u,-1,1),N.z=dt(N.z+N.vz*u,-1,1),N.px=he,N.pz=ve}let pe=(Ce,B,it,Re)=>{if(!l[Ce])return;let ke=this.mq(l[B]).invert(),Ne=at(0,-1,0).applyAxisAngle(at(1,0,0),-H).applyQuaternion(ke),ct=Math.atan2(Ne.z,-Ne.y)*Re+N.z*.75+Math.sin(w*1.4+it)*.025,Fe=Math.atan2(Ne.x,-Ne.y)*Re+N.x*.5+Math.sin(w*1.1)*.015;if(it>0){let E=-.12;for(let j of"LR"){let ae=this.mp("shin"+j).sub(this.mp("leg"+j)).applyQuaternion(ke),ue=c["shin"+j].clone().sub(c["leg"+j]);E=Math.max(E,(Math.atan2(ae.z,-ae.y)-Math.atan2(ue.z,-ue.y))*.7-.03)}ct=Math.max(ct,E)}else ct=Math.min(ct,Ce=="cape2"?.12:.06);let P=this.ti[Ce]||={a:0,z:0};P.a+=(ct-P.a)*(1-Math.exp(-14*u)),P.z+=(Fe-P.z)*(1-Math.exp(-12*u)),l[Ce].quaternion.copy(_i(-P.a,0,P.z))};pe("cape1",l.cape1?.parent.name||"chest",-1,.75),pe("cape2","cape1",-1,.4),pe("pagne","hips",1,.8),pe("pagne2","hips",-1,.8)}if(this.id=="goliath"){let N=this.src.g=="jet"&&this.src.ph=="w"&&this.src.u>.32;if((N||this.essai)&&!this.roc){let he=new Gr(.072,1),ve=he.attributes.position;for(let pe=0;pe<ve.count;pe++){let Ce=1+.2*Math.sin(ve.getX(pe)*60+ve.getY(pe)*40);ve.setXYZ(pe,ve.getX(pe)*Ce,ve.getY(pe)*Ce*.85,ve.getZ(pe)*Ce)}he.computeVertexNormals(),this.roc=new $e(he,new pn({color:6972506,roughness:.95,flatShading:!0})),this.roc.castShadow=!0,this.b.handR.add(this.roc),this.roc.position.copy(this.bout.R).multiplyScalar(.62)}this.roc&&(this.roc.visible=N||this.essai>0),this.essai>0&&this.essai--}if(h.lave&&this.trail&&f&&(this.brai=(this.brai||0)-u)<0){this.brai=.09-.05*this.kiT;let N=Math.random()<.5?"R":"L",he=this.b["fore"+N].localToWorld(at((Math.random()-.5)*.09,-Math.random()*.2,(Math.random()-.5)*.09));this.trail.burst(he,Math.random()<.5?16742944:16756816,1,.22,.75,-.5,.85)}if(this.vise){let N=.1+.07*Math.sin(w*5);this.mat.userData.fl.value.set(1,.72,.28,N),this.vz=1}else this.vz&&(this.vz=0,this.mat.userData.fl.value.w=0);this.fs>0&&(this.fs-=e*4.5,this.mat.userData.fl.value.set(this.fc.r,this.fc.g,this.fc.b,Math.max(0,this.fs)*.5));{let N=this.src.g?1:0;this.kiT=N?1:0;let he=this.mat.userData.ki;if(h.ki){let ve=N&&an[this.src.g].pi||"M";if(ve!=this.kp)if(this.kiT=0,he.value<.12){this.kp=ve;let pe=this.mat.userData.pm.value;ve=="M"?pe.copy(this.J.handL).add(at(-.01,-.045,-.01)):pe.copy(this.J["foot"+ve]).add(at(0,-.012,.035))}else he.value*=Math.exp(-26*u)}he.value+=(this.kiT-he.value)*(1-Math.exp(-7*u))}if(this.cut>0&&(this.cut-=e,this.trail)){this.g.updateMatrixWorld(!0);let N=this.main(),he=an[this.src.g]?.ty,ve=l["hand"+N];if(an[this.src.g]?.pi){let pe=l["foot"+an[this.src.g].pi];this.trail.tm.material.uniforms.c.value.set(h.trC),this.trail.add(pe.localToWorld(at(0,-.04,.02)),pe.localToWorld(at(0,.05,.1)))}else{this.trail.tm.material.uniforms.c.value.set(h.trC);let pe=this.bout[N];this.trail.add(ve.localToWorld(pe.clone().multiplyScalar(he=="poing"?.2:.25)),ve.localToWorld(pe.clone().multiplyScalar(he=="poing"?1.15:.95)))}}}};var $=i=>document.getElementById(i),we=(i=0,e=0,t=0)=>new D(i,e,t),po=i=>1+Math.floor(Math.random()*i),rc=i=>i[po(i.length)-1],Ji=(i,e,t)=>Math.max(e,Math.min(t,i));var Qi={a:{n:"Aventurier",d:"Fen\xEAtres larges et rep\xE8re visuel sur chaque coup ennemi. Id\xE9al pour commencer.",dodge:430,parry:230,dmg:.9,hp:1,ring:1},v:{n:"V\xE9t\xE9ran",d:"Pas de rep\xE8re : lis les gestes de l'ennemi.",dodge:300,parry:150,dmg:1.4,hp:1.3},l:{n:"L\xE9gende",d:"Parades tr\xE8s serr\xE9es. Trois ou quatre erreurs suffisent \xE0 perdre un h\xE9ros.",dodge:210,parry:100,dmg:2,hp:1.55}},Un={tranchant:16756848,contondant:16756848,perforant:16756848,feu:16738852,froid:9428223,foudre:12570879,radiant:16768906,n\u00E9crotique:7336128,force:16740272,ki:16762181,sang:16722492},Lf=[{id:"soin",n:"Potion de soin",q:3,d:"Rend 40 PV \xE0 un alli\xE9"},{id:"pa",n:"Potion d'\xE9ther",q:2,d:"Rend 5 PA \xE0 un alli\xE9"},{id:"vie",n:"Plume de ph\xE9nix",q:1,d:"Rel\xE8ve un alli\xE9 avec la moiti\xE9 de ses PV"}],ac={zanror:{rig:1,n:"Zanror, chef des Goliaths",hp:300,ca:16,spd:98,brk:115,boss:1,weak:["froid"],res:["feu"],p2t:"Ses gantelets d\xE9bordent de lave. La terre tremble.",at:[{n:"Poing de lave",k:"melee",el:"feu",dice:[2,8,9],at:[1350],gs:["direct"]},{n:"Une-deux du chef",k:"melee",el:"contondant",dice:[2,6,7],at:[1100,1800],gs:["directG","crochet"]},{n:"Poings jumeaux",k:"melee",el:"contondant",dice:[3,8,8],at:[1900],gs:["marteau"]},{n:"Secousse",k:"zone",el:"feu",dice:[2,8,6],at:[1550],all:1,gs:["marteau"]}],at2:[{n:"D\xE9luge de poings",k:"melee",el:"feu",dice:[2,6,6],at:[950,1450,1950,3e3],gs:["directG","direct","crochetG","uppercut"]},{n:"\xC9crasement",k:"melee",el:"contondant",dice:[3,8,10],at:[2350],gs:["marteau"]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,6],at:[1350,2550],all:1,gs:["marteau","marteau"]}]},crevard:{rig:1,n:"Crevard",hp:74,ca:13,spd:108,brk:42,weak:["feu","radiant"],res:["n\xE9crotique"],at:[{n:"Coup de griffes",k:"melee",el:"tranchant",dice:[2,6,5],at:[1e3],gs:["griffe"]},{n:"Lac\xE9ration",k:"melee",el:"tranchant",dice:[1,8,5],at:[850,1400],gs:["griffeG","griffe"]},{n:"Bond carnassier",k:"melee",el:"tranchant",dice:[2,8,6],at:[1650],gs:["bond"]}]},depouille:{rig:1,mage:1,n:"D\xE9pouille",hp:98,ca:14,spd:100,brk:55,weak:["radiant"],res:["n\xE9crotique","froid"],at:[{n:"Trait de sang",k:"proj",ge:"tir",gs:["sort"],el:"sang",dice:[2,6,6],at:[1250]},{n:"Double mal\xE9fice",k:"proj",ge:"orbe",gs:["sort","sort"],el:"sang",dice:[2,6,4],at:[1100,1950]},{n:"Dague rituelle",k:"melee",el:"perforant",dice:[2,8,6],at:[1150],gs:["estoc"]},{n:"Cercle de sang",k:"zone",ge:"sol",gs:["rituel"],el:"sang",dice:[2,6,5],at:[1600],all:1}]},goliath:{rig:1,n:"Goliath",hp:82,ca:13,spd:98,brk:48,weak:["froid"],res:["contondant"],at:[{n:"Jet de pierre",k:"proj",roc:1,el:"contondant",dice:[2,6,6],at:[1500],gs:["jet"]},{n:"Deux cailloux",k:"proj",roc:1,el:"contondant",dice:[2,6,3],at:[1350,2350],gs:["jet","jet"]},{n:"Rocher",k:"proj",roc:2,el:"contondant",dice:[2,8,8],at:[2050],gs:["jet"]}]},korrak:{rig:1,n:"Korrak",hp:150,ca:15,spd:96,brk:80,weak:["froid","force"],res:["contondant"],at:[{n:"Marteau de guerre",k:"melee",el:"contondant",dice:[2,8,7],at:[1400],gs:["taille"]},{n:"Moisson",k:"melee",el:"tranchant",dice:[2,6,5],at:[1100,1850],gs:["fauche","revers"]},{n:"Onde du colosse",k:"zone",el:"contondant",dice:[2,6,6],at:[1700],all:1,gs:["taille"]}]},brise:{rig:1,n:"Brise-faille",hp:92,ca:16,spd:94,brk:60,weak:["foudre","force"],res:["tranchant"],at:[{n:"Coup de masse",k:"melee",el:"contondant",dice:[2,6,6],at:[1250],gs:["taille"]},{n:"Bouclier et masse",k:"melee",el:"contondant",dice:[1,8,5],at:[900,1700],gs:["bouclier","fauche"]},{n:"Brise-cr\xE2ne",k:"melee",el:"contondant",dice:[2,8,8],at:[2e3],gs:["taille"]}]},cisaille:{rig:1,n:"Cisaille",hp:145,ca:15,spd:106,brk:75,weak:["foudre","radiant"],res:["perforant"],at:[{n:"Bras-lame",k:"melee",el:"tranchant",dice:[2,8,6],at:[1050],gs:["fauche"]},{n:"Taille crois\xE9e",k:"melee",el:"tranchant",dice:[2,6,4],at:[900,1350],gs:["fauche","revers"]},{n:"Moulinet",k:"melee",el:"tranchant",dice:[1,8,5],at:[900,1300,2300],gs:["revers","fauche","estoc"]}]}},es={hero:null,heros:{tuskhan:{id:"tuskhan",rig:1,n:"Tuskhan",r:"Barbare",hp:150,ca:16,spd:100,fiche:["Combattant de m\xEAl\xE9e","Il charge, puis abat son \xE9p\xE9e \xE0 deux mains. Chaque coup fend le sol.","\xC9p\xE9e lourde"],sk:[{n:"Fendoir",c:0,g:1,el:"tranchant",dice:[2,8,6],hits:1,br:14,k:"melee",gv:[["taille"],["remonte"],["fauche"]],d:"1 coup tranchant, rend 1 PA"},{n:"Tourbillon",c:3,el:"tranchant",dice:[1,8,6],hits:3,br:14,k:"melee",gs:["tourb1","tourb2","tourb3"],d:"3 coups en tournoyant"},{n:"Fracas",c:4,el:"tranchant",dice:[4,10,20],hits:1,br:40,k:"melee",gs:["marteau"],ms:1250,lourd:1,d:"1 coup \xE9norme sur la t\xEAte"},{n:"Barrissement",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne, d\xE9g\xE2ts +, 2 tours"},{n:"Carnage",c:6,el:"tranchant",dice:[2,8,8],hits:4,br:16,k:"melee",gs:["taille","remonte","tourb1","marteau"],d:"4 coups encha\xEEn\xE9s"}]},felipe:{id:"felipe",rig:1,mage:1,n:"Felipe",r:"Magicien",hp:150,ca:16,spd:100,fiche:["Lanceur de sorts, \xE0 distance","Il ne va jamais au contact : son b\xE2ton fait pleuvoir orbes et \xE9toiles.","B\xE2ton magique"],sk:[{n:"Trait sucr\xE9",c:0,g:1,el:"force",dice:[2,8,6],hits:1,br:14,k:"sort",ge:"tir",d:"1 projectile de force, rend 1 PA"},{n:"Double spirale",c:3,el:"froid",dice:[2,8,7],hits:2,br:20,k:"sort",ge:"orbe",d:"2 orbes de givre qui contournent la cible"},{n:"Fou rire",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne et augmente les d\xE9g\xE2ts, 2 tours"},{n:"Pluie d'\xE9toiles",c:6,el:"radiant",dice:[2,8,8],hits:4,br:16,k:"sort",ge:"ciel",d:"4 \xE9toiles tomb\xE9es du ciel"}]},karu:{id:"karu",rig:1,n:"Karu",r:"Moine",hp:150,ca:16,spd:102,fiche:["Arts martiaux et Ki","B\xE2ton en main, il frappe autant du poing que du pied. Son Ki le rend presque invisible quand il bouge.","Poings et pieds"],sk:[{n:"Frappe de jade",c:0,g:1,el:"ki",dice:[2,8,6],hits:1,br:14,k:"melee",gv:[["zuki"],["front"],["uraken"],["rond"],["tranche"],["pied"],["teisho"],["balai"]],d:"Un poing puis un pied, rend 1 PA"},{n:"Poing et talon",c:3,el:"ki",dice:[2,8,7],hits:2,br:20,k:"melee",gv:[["uraken","rond"],["teisho","retourne"],["zuki","pied"]],d:"2 coups encha\xEEn\xE9s"},{n:"Souffle int\xE9rieur",c:2,buff:"rage",heal:[3,8,6],all:1,k:"aid",d:"Soigne et augmente les d\xE9g\xE2ts, 2 tours"},{n:"Cent frappes",c:6,el:"ki",dice:[2,8,5],hits:5,br:14,k:"melee",gv:[["zuki","front","tranche","retourne","vol"],["balai","teisho","rond","uraken","vol"]],d:"5 coups, poings et pieds"}]}}};ac.reflet={rig:1,n:"Le Reflet",hp:210,ca:15,spd:100,brk:80,boss:1,weak:[],res:[],at:[{n:"Fendoir de cendre",k:"melee",el:"tranchant",dice:[2,6,7],at:[1250],gv:[["taille"],["marteau"],["fauche"]]},{n:"Tourbillon",k:"melee",el:"tranchant",dice:[2,6,5],at:[1050,1800],gs:["tourb1","tourb3"]},{n:"Frappe tellurique",k:"zone",el:"feu",dice:[2,8,6],at:[1500],all:1}],at2:[{n:"Trois entailles",k:"melee",el:"tranchant",dice:[2,6,5],at:[950,1500,2550]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,5],at:[1300,2400],all:1}]};var hM={look:"felipe_n",mage:1,at:[{n:"Trait de cendre",k:"proj",ge:"tir",el:"feu",dice:[2,6,7],at:[1250]},{n:"Spirale de braise",k:"proj",ge:"orbe",el:"feu",dice:[2,6,5],at:[1100,1900]},{n:"Dalle ardente",k:"zone",ge:"sol",el:"feu",dice:[2,8,6],at:[1500],all:1}],at2:[{n:"Trois astres noirs",k:"proj",ge:"ciel",el:"feu",dice:[2,6,5],at:[1050,1700,2850]},{n:"Double brasier",k:"zone",ge:"sol",el:"feu",dice:[2,8,5],at:[1300,2500],all:1}]},uM={look:"karu_n",at:[{n:"Frappe de cendre",k:"melee",el:"feu",dice:[2,6,7],at:[1200],gv:[["front"],["zuki"],["rond"],["uraken"],["pied"],["tranche"]]},{n:"Poing et talon",k:"melee",el:"feu",dice:[2,6,5],at:[1e3,1700],gv:[["uraken","rond"],["teisho","retourne"]]},{n:"Onde de braise",k:"zone",el:"feu",dice:[2,8,6],at:[1500],all:1,gs:["marteau"]}],at2:[{n:"Cinq tisons",k:"melee",el:"feu",dice:[2,6,4],at:[850,1250,1650,2750],gs:["zuki","rond","teisho","vol"]},{n:"Double s\xE9isme",k:"zone",el:"feu",dice:[2,8,5],at:[1300,2400],all:1,gs:["marteau","marteau"]}]},fM=i=>b.hero=="felipe"?{...i,...hM}:b.hero=="karu"?{...i,...uM}:{...i,look:"tuskhan_n"},Pf=(i,e)=>e.gv?e.gv[(i.gi||={})[e.n]=((i.gi[e.n]??-1)+1)%e.gv.length]:e.gs,gc={aventure:{n:"Aventure",d:"Cinq combats \xE0 la suite, jusqu'\xE0 Zanror. Les blessures restent, chaque victoire donne un bonus."},duel:{n:"Arcade 1 contre 1",d:"Choisis ton h\xE9ros et ton adversaire."},trio:{n:"Arcade 3 contre 3",d:"Tuskhan, Felipe et Karu ensemble, contre le groupe de ton choix."}},Js={zanror:{n:"Zanror",d:"Boss. Le chef des Goliaths, un colosse aux gantelets de lave.",titre:"Zanror",t:"Le chef des Goliaths te toise de toute sa hauteur.",go:"Affronter Zanror",w:"Zanror est \xE0 terre"},reflet:{n:"Le Reflet",d:"Une copie calcin\xE9e de ton propre h\xE9ros.",titre:"Le Reflet",t:"Quelque chose de br\xFBl\xE9 porte ton visage.",go:"Combattre le Reflet",w:"Le Reflet est bris\xE9"}},oc=[{k:"depouilles",n:"Les d\xE9pouilles",f:["crevard","depouille","crevard"],t:"Deux crevards et la d\xE9pouille qui les m\xE8ne."},{k:"goliaths",n:"Les goliaths",f:["goliath","korrak","goliath"],t:"Deux goliaths lapident, Korrak ach\xE8ve."},{k:"forgeliers",n:"Les forgeliers",f:["brise","cisaille","brise"],t:"Deux brise-failles ouvrent la voie \xE0 la Cisaille."}],zf={hasard:{n:"Al\xE9atoire",d:"Un groupe diff\xE9rent \xE0 chaque combat."},depouilles:{n:"D\xE9pouilles",d:"Une d\xE9pouille et deux crevards."},forgeliers:{n:"Forgeliers",d:"Une cisaille et deux brise-failles."},goliaths:{n:"Goliaths",d:"Korrak et deux goliaths."}},Mo=["felipe","tuskhan","karu"],qm={rage:"Rage",garde:"B\xE9ni",givre:"Givr\xE9",br\u00FBlure:"En feu"},V=new Gl($("c")),b={t:0,speed:1,slow:1,hs:0,timers:[],heroes:[],foes:[],models:{},dif:"a",items:{},sel:0,run:0,press:null,snd:!0},wt=rm(V,b,we);V.calm=matchMedia("(prefers-reduced-motion:reduce)").matches;var gt={};try{gt=JSON.parse(localStorage.valmorne||"{}")}catch{}var cn=i=>{Object.assign(gt,i);try{localStorage.valmorne=JSON.stringify(gt)}catch{}};gt.difv||cn({dif:"a",difv:1});b.dif=Qi[gt.dif]?gt.dif:"a";var Ge=i=>new Promise(e=>{let t=b.run;b.timers.push({at:b.t+i,r:()=>t==b.run&&e()})}),If=performance.now();function Xm(i){requestAnimationFrame(Xm);let e=Math.min(.05,(i-If)/1e3);if(If=i,pM(),b.pause)return;let t=e*b.speed*b.slow;b.hs>0?(b.hs-=e*1e3,t*=.05):b.smT>0&&(b.smT-=e*1e3,t*=b.smF),b.t+=t*1e3;let n=b.timers.filter(s=>s.at<=b.t);n.length&&(b.timers=b.timers.filter(s=>s.at>b.t),n.sort((s,r)=>s.at-r.at).forEach(s=>s.r()));for(let s of[...b.heroes,...b.foes])s.a.update(t);if(V.setFig(b.heroes,b.foes),ym(t),zm(t),dM(),V.sujets(),mM(t),b.duel)for(let s of[...b.heroes,...b.foes])s.a.M?.mage&&ln.veille(s,t);V.update(t,e),gM(),PM(e),b.q&&Km()}V.sujets=()=>{let i=$("title").hidden&&$("end").hidden&&!b.intro?new Set([b.cur,b.vis,...b.vises||[]].filter(Boolean)):[];V.suj=[...i].map(e=>({x:e.a.g.position.x,z:e.a.g.position.z,h:e.hp>0?e.a.h:1,r:e.a.h*.17}))};function dM(){let i=[...b.heroes,...b.foes];if(!b.trio||b.intro||!$("title").hidden||!$("end").hidden){for(let a of i)a.a.g.visible=!0;return}let e=V.cam.position,t=V.look,n=we().copy(t).sub(e),s=n.length(),r=b.menu;n.divideScalar(s||1);for(let a of i){let o=we().copy(a.a.g.position).setY(a.hp>0?a.a.h*.55:.3).sub(e),l=o.dot(n),c=Math.sqrt(Math.max(0,o.lengthSq()-l*l)),h=a.a.h*.42+.1,u=b.vis===a||b.cur===a||b.vises?.includes(a)||b.menu&&a.foe,f=r&&!a.foe&&a!=b.cur||!u&&(l>0&&l<s*.92&&c<(a.gene?h+.35:h)*(b.menu&&!a.foe?1.5:1)||o.length()<(b.menu?1.5:(a.gene?3.8:3.3)+(a.id=="karu"?1.3:0)));a.gene=f,a.a.g.visible=!f}}b.hero=es.heros[gt.hero]?gt.hero:"tuskhan";gt.modv||cn({mode:"aventure",modv:1});b.mode=gc[gt.mode]?gt.mode:"aventure";b.av=null;var hi=i=>df(b.av,i),hc=()=>cn({av:b.av});b.adv=Js[gt.adv]?gt.adv:"zanror";b.gr=zf[gt.gr]?gt.gr:"hasard";b.duel=!0;var fo={mus:gt.mus??.8,sfx:gt.sfx??1},ns=sm(b,fo),Ue=ns.S,Si=()=>ns.start(),ln=am(V,b,we,Ue),pM=()=>ns.tick({mode:$("title").hidden?b.zik?"combat":"fin":"titre",menu:b.menu,phase2:b.foes.some(i=>i.p2),pause:b.pause}),Sn=(i,e="")=>{$("log").firstChild.textContent=i,$("log").lastChild.textContent=e};function wn(i,e,t=""){let[n,s]=V.proj(i),r=document.createElement("div");r.className="fl "+t,r.textContent=e,r.style.left=Ji(n+(Math.random()-.5)*40,50,V.w-50)+"px",r.style.top=Ji(s,90,V.h-60)+"px",$("pops").append(r),setTimeout(()=>r.remove(),1150)}var Ym=i=>{V.calm||$("white").animate([{opacity:i},{opacity:0}],260)},Zt=i=>i.filter(e=>e.hp>0),jm=i=>{let e=b.foes[i];!b.menu||!(e?.hp>0)||(b.sel=i,Ue.ui(),Nn(),e.a.flash?.(16765562,.8),V.wave(we(e.a.g.position.x,.06,e.a.g.position.z),16762976,1.7,.4))};addEventListener("click",i=>{if(!b.trio||!b.menu||b.pause||!$("title").hidden||!$("end").hidden||i.target.closest("button,#menu,#tools,#img,#choix,#party"))return;let e=-1,t=1e9;b.foes.forEach((n,s)=>{if(n.hp<=0)return;let[r,a]=V.proj(n.a.mid(we(),1)),[,o]=V.proj(n.a.mid(we(),0)),l=Math.hypot(i.clientX-r,i.clientY-Ji(i.clientY,a,o));l<t&&(t=l,e=s)}),e>=0&&t<Math.max(60,V.w*.11)&&jm(e)});var on;function mM(i){let e=b.trio&&b.menu&&!b.pause&&$("title").hidden,t=Zt(b.foes).length;if(b.foes.forEach((o,l)=>o.a.vise=e&&l==b.sel),!e||!b.foes.length){on&&(on.g.visible=!1);return}if(!on){let o=(f,d)=>new Dt({color:new xe(d).multiplyScalar(2.2),transparent:!0,opacity:f,side:vt,depthWrite:!1,blending:Nt}),l=new Pt,c=new $e(new qs(.86,.94,64),o(.9,16758848)),h=new Pt;c.rotation.x=-Math.PI/2;for(let f=0;f<4;f++){let d=new $e(new Hr(.13,3),o(.95,16762976));d.rotation.x=-Math.PI/2,d.rotation.z=-f*Math.PI/2+Math.PI,d.position.set(Math.cos(f*Math.PI/2)*1.08,0,Math.sin(f*Math.PI/2)*1.08),h.add(d)}let u=new $e(new vs(.9,.9,1,48,1,!0),new rt({transparent:!0,side:vt,depthWrite:!1,blending:Nt,vertexShader:"varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){float a=pow(1.-y,3.)*.38;gl_FragColor=vec4(vec3(1.,.66,.22)*a,1.);}"}));u.position.y=.5,l.add(c,h,u),l.position.y=.05,on={g:l,a:c,b:h,x:0,z:0},V.s.add(l)}let n=b.foes[b.sel],s=n.a.g.position,r=on.g.visible?1-Math.exp(-14*i):1;on.g.visible=!0,on.x+=(s.x-on.x)*r,on.z+=(s.z-on.z)*r,on.g.position.set(on.x,.05,on.z);let a=Math.max(.8,n.a.r_*1.75);on.g.scale.set(a,1,a),on.b.rotation.y+=i*.9,on.a.material.opacity=.7+.25*Math.sin(b.t*.005)}function Nn(){for(let t of[...b.heroes,...b.foes])t.a?.so&&(t.a.so.fat=t.hp>0?Math.max(0,.75-t.hp/t.max*1.5):0);$("party").innerHTML=b.heroes.map(t=>`<div class="card ${b.cur==t?"on":""} ${t.hp<=0?"ko":""}"><img alt="" src="${t.img}"><b>${t.n}</b><em>${t.hp} / ${t.max}</em><span class="bar" style="grid-column:1/-1"><u style="width:${t.hp/t.max*100}%"></u></span><span class="pa" aria-label="${t.pa} PA">${Array.from({length:9},(n,s)=>`<s class="${s<t.pa?"f":""}"></s>`).join("")}</span><small>${t.hp<=0?"\xC0 terre":`<span>${t.pa} PA </span>`+Om(t)}</small></div>`).join("");let i=$("foes");i.children.length!=b.foes.length&&(i.innerHTML=b.foes.map((t,n)=>`<button data-i="${n}"><i></i><span class="bar"><u></u></span><span class="bar b"><u></u></span><small></small></button>`).join(""),i.querySelectorAll("button").forEach(t=>t.onclick=()=>jm(+t.dataset.i))),b.foes[b.sel]?.hp>0||(b.sel=Math.max(0,b.foes.findIndex(t=>t.hp>0))),b.foes.forEach((t,n)=>{let s=i.children[n];s.hidden=t.hp<=0,s.className=n==b.sel&&b.menu&&b.trio?"sel":"",s.children[0].textContent=t.n,s.children[1].firstChild.style.width=t.hp/t.max*100+"%",s.children[2].firstChild.style.width=t.brk/t.d.brk*100+"%",s.children[3].textContent=[t.broken?"Rupture !":"",Om(t),t.seen.size?"Craint : "+[...t.seen].join(", "):""].filter(Boolean).join(" \xB7 ")});let e=vM(6);$("order").innerHTML=e.map(t=>`<img class="${t.foe?"e":""}" alt="${t.n}" src="${t.img}">`).join("")}var Om=i=>Object.keys(i.st).map(e=>`${qm[e]} ${i.st[e]}`).join(", "),lc=we();function gM(){let i=[],e=V.w<560,t=e||V.h<500;if(b.trio&&b.menu){let n=b.foes.map((a,o)=>[o,V.proj(a.a.mid(lc,1.13))[0]]).sort((a,o)=>a[1]-o[1]),s=e?116:t?Math.min(120,V.w*.18):184;for(let a=0;a<6;a++)for(let o=0;o<2;o++){let l=n[o+1][1]-n[o][1];l<s&&(n[o][1]-=(s-l)/2,n[o+1][1]+=(s-l)/2)}let r=Math.max(0,s/2-n[0][1])-Math.max(0,n[2][1]+s/2-(t&&!e?V.w*.635-8:V.w));for(let[a,o]of n)b.foes[a].lx=o+r}b.foes.forEach((n,s)=>{let r=$("foes").children[s];if(!r)return;if(!b.trio){r.style.cssText="opacity:1";return}n.a.mid(lc,1.13);let[a,o,l]=V.proj(lc);b.menu&&(a=n.lx??a),r.style.left=Ji(a,t?62:90,V.w-(t?62:90))+"px";let c=parseFloat(r.style.left),h=Ji(o,V.h<500?136:e?178:150,V.h-120);for(let u=0;u<2;u++)for(let f of i)Math.abs(f[0]-c)<(t?118:180)&&Math.abs(f[1]-h)<38&&(h=f[1]+40);i.push([c,h]),r.style.top=h+"px",r.style.opacity=b.intro||!l||b.cur?.foe||!b.menu&&(n!=b.vis||a<-10||a>V.w+10)?0:b.q?.25:1})}var $m=i=>i.d.spd*(i.st.givre?.55:1);function vM(i){let e=[...Zt(b.heroes),...Zt(b.foes)].map(n=>({u:n,av:n.av})),t=b.cur?[b.cur]:[];for(;t.length<i&&e.length;){e.sort((s,r)=>s.av-r.av);let n=e[0];t.push(n.u),n.av+=1e4/$m(n.u)}return t}function Zm(i,e){return new Promise(t=>{b.q={u:i,at:b.t+e,ms:e,run:b.run,res:t},$("qte").hidden=!1,Km()})}function Km(){let i=b.q;if(i.run!=b.run){b.q=null;return}let[e,t]=V.proj(i.u.a.mid(lc));b.duel&&(e=Ji(e,V.w*.16,V.w*.84),t=Ji(t,V.h*.3,V.h*.66)),$("qte").style.transform=`translate(${e}px,${t}px)`;let n=(i.at-b.t)/i.ms;if($("qte").lastElementChild.style.scale=Math.max(.35,1+n*2.6),b.auto&&b.t>=i.at+i.off)return uc();b.t>i.at+170&&uc(!0)}function uc(i){let e=b.q;if(!e)return;let t=Math.abs(b.t-e.at);if(!i&&b.t<e.at-e.ms*.75)return;b.q=null,$("qte").hidden=!0;let n=i||t>170?"rat\xE9":t<=62?"parfait":"bon";Ue[n=="parfait"?"perf":n=="bon"?"good":"bad"](),n=="parfait"&&b.av&&b.av.prf++,e.res(n)}var fc=i=>{let e=i[2];for(let t=0;t<i[0];t++)e+=po(i[1]);return e};function dc(i,e,t,n,s){let r=e.a.mid(we()),a=po(20),o=po(20),l=n=="parfait"?Math.max(a,o):n=="rat\xE9"?Math.min(a,o):a,c=l+7,h=l==20||s,u=h||l>1&&c>=e.d.ca;e.broken&&(u=!0);let f=fc(t.dice)+(h?fc([t.dice[0],t.dice[1],0]):0),d=e.d.weak.includes(t.el),g=e.d.res.includes(t.el);f*=(u?1:.5)*(d?1.5:g?.5:1)*(e.broken?1.4:1)*(i.st.rage?1.3:1)*(1+hi("dmg"))*(s?1+hi("rip"):1)*(t.part||1),f=Math.max(1,Math.round(f)),d&&e.seen.add(t.el),e.hp=Math.max(0,e.hp-f),Sn(s?"Contre-attaque":t.n,`${n=="parfait"?"Avantage. ":n=="rat\xE9"?"D\xE9savantage. ":""}d20 : ${l} + 7 contre CA ${e.d.ca}, ${h?"critique":u?"touch\xE9":"\xE9raflure"}. ${f} d\xE9g\xE2ts (${t.el}${d?", faiblesse":g?", r\xE9sistance":""})`),wn(r,f,h?"big gold":d?"big":""),h&&!s&&wn(r.clone().add(we(0,.5,0)),"Critique","gold"),V.burst(r,Un[t.el],h?46:26,h?6:4.4),V.light(r,Un[t.el],34),t.k=="melee"||s?V.slash(r,Un[t.el],1.2+e.a.h*.22):V.wave(r,Un[t.el],1.6,.35,!1),V.shake=h?.16:.075,b.hs=h?130:65,Ue.hit(),e.a.flash(Un[t.el],t.el=="ki"?.35:1),e.a.pose(e.broken?"broken":"hit"),e.broken||(e.brk=Math.max(0,e.brk-t.br*(d?1.6:1)*(n=="rat\xE9"?.5:1)*(1+hi("rup"))*(t.part||1)),!e.brk&&e.hp&&(e.broken=!0,Ue.brk(),Ym(.5),V.wave(e.a.g.position.clone().setY(.1),15984845,4),wn(r.clone().add(we(0,.7,0)),"Rupture !","big"),e.a.pose("broken"))),t.st&&u&&e.hp&&(e.st[t.st]=2),e.hp||kf(e),Nn()}function kf(i){i.st={},i.a.pose("dead"),i.a.J&&setTimeout(()=>{V.puff(i.a.g.position.clone().setY(.15),14,1.6),V.shake=.12,Ue.hit()},1250),i.foe&&(Ue.brk(),V.burst(i.a.mid(we(),.4),15984845,40,3,2,3,1.1))}var ci=i=>{i.hp>0&&i.a.pose(i.broken?"broken":"idle")};function Cf(i,e){i.hp=Math.min(i.max,i.hp+e),wn(i.a.mid(we(),.9),"+"+e,"heal");let t=i.a.g.position.clone().setY(.1);V.wave(t,12185792,1.5,.8),V.burst(t.setY(.5),12185792,24,1.2,1.6,-1,1)}function Df(i,e){let t=b.run;for(let n=0;n<6;n++)b.timers.push({at:b.t+60+n*75,r:()=>{if(t!=b.run)return;let s=i.a.g.position;V.puff(we(s.x-.3*e,.08,s.z+(n%2?.25:-.25)),3,.55),V.streaks(we(s.x,0,s.z),we(e,0,0),9),Ue.step()}})}var pc=(i,e)=>(i.po??1.7)+(e.r_??.45);function Uf(i,e,t,n,s){let r=uo(i.a.look||"")?Af(s):"sol";if(r=="sol")return xM(e,t,n*(i.a.h>3?1.35:1));let a=e.a.mid(we(),s?.startsWith("balai")?.22:.62),o=i.a.F.trC;if(a.x+=.35*t,V.radC.copy(a),V.rad=Math.max(V.rad,.1*n),V.punch(4.5*n,.03*n,.1*n*(i.a.F.lourd||1)),b.hs=Math.max(b.hs,80+40*n),r=="griffe"||r=="lame"){for(let l=0;l<(r=="lame"?1:3);l++){let c=V.sprite(o,.5),h=s?.endsWith("G")||s=="revers"?-.7:.7;c.position.copy(a).add(we(0,(l-1)*.2,.3)),c.material.rotation=h,V.fx.push({t:0,d:.2,f:u=>{c.scale.set((r=="lame"?3.2:1.9)*(1-u*.3),.07*(1-u),1),c.material.opacity=1-u},e:()=>V.rends(c)})}V.burst(a,16765104,20,5,.6,7,.4),Ue.hit();return}V.wave(a,o,(i.a.F.ki?.95:1.7)*n,.3,!1),V.burst(a,o,Math.round(38*n),6,.8,5,.5),V.light(a,o,i.a.F.ki?12:50),V.puff(we(e.a.g.position.x,.15,e.a.g.position.z),5,.9),i.a.F.ki?(V.wave(we(a.x,.06,a.z),o,2.4*n,.45),V.streaks(we(a.x,.4,a.z),we(-t,0,0),10),Ue.boum(.55*n)):Ue.slam(.7*n)}function xM(i,e,t){let n=i.a.g.position;V.slam(we(n.x+.62*e,0,n.z+.12),t),Ue.slam(t),b.hs=Math.max(b.hs,95+45*t)}function yM(i,e){let t=[...b.heroes,...b.foes].find(r=>r.a==i);if(!t)return;let n=t.foe?-1:1,s=i.g.position;wt.roar(t,n,e),i.M.id=="felipe"?Ue.rire(e,t.foe):i.M.id=="karu"&&!t.foe?Ue.bell():Ue.trumpet(e,t.foe),V.wave(we(s.x,.06,s.z),i.F?.trC||16756848,8,.9),V.puff(we(s.x+.6*n,.12,s.z),16,1.9);for(let r=1;r<9;r++)b.timers.push({at:b.t+r*e*95,r:()=>{V.shake=Math.max(V.shake,.075*(1-r/10)),V.rad=Math.max(V.rad,.09*(1-r/10))}});for(let r of t.foe?b.heroes:b.foes)r.hp>0&&r.a.kick?.(-1.6,.4,-1.1)}var Rs=-3.2,Of=3.2;function _M(i){let e=i.a.g.position;if(!b.trio)return wt.menu(i,b.foes[0]);wt.menu3(i)}function MM(){V.shot([-1.2,2.9,9.2],[0,1.25,0],4)}function bM(i){return new Promise(e=>{b.menu=!0,$("menu").hidden=!1;let t="a",n=a=>{b.menu=!1,$("menu").hidden=!0,Ue.ui(),e(a)},s=(a,o,l)=>{$("acts").className="",$("acts").innerHTML=`<b>${a}</b>`+o.map((c,h)=>`<button data-i="${h}"><span>${c.n}</span><q>${c.hp} / ${c.max} PV</q></button>`).join("")+'<button data-i="x">Retour</button>',$("acts").querySelectorAll("button").forEach(c=>c.onclick=()=>c.dataset.i=="x"?r():l(o[c.dataset.i]))},r=()=>{$("tabA").setAttribute("aria-pressed",t=="a"),$("tabO").setAttribute("aria-pressed",t=="o"),$("acts").className=t=="a"&&i.d.sk.length>4?"cinq":"",$("acts").innerHTML=(t=="a"?i.d.sk:Lf).map((a,o)=>`<button data-i="${o}" ${(t=="a"?a.c>i.pa:!b.items[a.id])?"disabled":""}><span>${a.n}</span><q>${t=="a"?a.c?a.c+" PA":"+1 PA":"\xD7 "+b.items[a.id]}</q><small>${a.d}</small></button>`).join(""),$("acts").querySelectorAll("button").forEach(a=>a.onclick=()=>{Ue.ui();let o=(t=="a"?i.d.sk:Lf)[a.dataset.i];if(t=="a")o.heal&&!o.all?s("Soigner qui ?",Zt(b.heroes),l=>n({s:o,t:l})):n({s:o,t:b.foes[b.sel]});else{let l=o.id=="vie"?b.heroes.filter(c=>c.hp<=0):Zt(b.heroes);if(!l.length){Sn("Personne \xE0 relever");return}s(o.n+" pour qui ?",l,c=>n({it:o,t:c}))}})};$("tabA").onclick=()=>{t="a",r()},$("tabO").onclick=()=>{t="o",r()},r(),Nn(),b.pick=n})}var Bm={tir:300,orbe:430,ciel:380};async function Jm(i,e,t,n,s){i.a.pose("release"),await Ge(t=="ciel"?90:75),ln.lance(i.a,e.a.mid(we(),t=="ciel"?.5:.58),Bm[t],t,n,s),await Ge(Bm[t])}async function SM(i,e,t){for(let n=0;n<t.hits&&!(e.hp<=0);n++){let s=n?Math.max(560,760-n*60):1e3;i.a.pose("cast",s,t.ge),ln.charge(i.a,s,n==t.hits-1?1.15:1),wt.sort(i,e,n,s,t.ge);let r=await Zm(e,s),a=r=="parfait"?1.2:r=="rat\xE9"?.7:1;wn(i.a.mid(we(),1.1),r[0].toUpperCase()+r.slice(1),r=="parfait"?"gold":r=="bon"?"t":"bad"),wt.vol(i,e,n,t.ge),await Jm(i,e,t.ge,n,a),dc(i,e,t,r),ln.boum(i.a,e.a.mid(we(),.55),n+({orbe:1,ciel:2}[t.ge]||0),a,t.ge=="ciel"||a>1),b.hs=Math.max(b.hs,70+50*a),await Ge(t.hits>1?330:300)}await Ge(520),ci(i),wt.apres(i),await Ge(420),ci(i),b.foes.forEach(ci)}async function wM(i){b.trio&&(i.dom=i.a.g.position.clone(),i.pas=[-2.35,i.dom.z*.42],i.a.g.position.x=Math.max(i.dom.x,-3.1),i.a.goto(i.pas[0],i.pas[1],620),i.id=="tuskhan"&&i.a.pose("plante")),_M(i),Sn(`Au tour ${/^[AEIOUYÉ]/.test(i.n)?"d'":"de "}${i.n}`,i.d.r),Nn(),b.auto?.menu(i);let{s:e,t,it:n}=await bM(i);if(b.vis=t,n){b.items[n.id]--,i.a.pose("cast"),Sn(n.n),await Ge(450),Ue.heal(),n.id=="soin"&&Cf(t,40),n.id=="pa"&&(t.pa=Math.min(9,t.pa+5),wn(t.a.mid(we()),"+5 PA","gold")),n.id=="vie"&&(t.a.pose("idle!"),Cf(t,Math.round(t.max/2)),t.av=60),Nn(),await Ge(700),ci(i);return}if(i.pa=Math.min(9,i.pa-e.c+(e.g||0)),Sn(e.n),Nn(),e.k=="aid"){b.duel?wt.inhale(i,1):V.shot([.6,2,i.a.g.position.z*.4+3.4],[Rs,1.1,0],4),i.a.pose("cast",700,"rire"),b.duel?i.d.mage?ln.charge(i.a,800,.8):Ue.inhale():Ue.cast(),await Ge(b.duel?880:700),i.a.pose("release"),Ue.heal();for(let f of e.all?Zt(b.heroes):[t])e.heal&&Cf(f,fc(e.heal)),e.buff&&(f.st[e.buff]=f==i?3:2,wn(f.a.mid(we(),1.1),qm[e.buff],"gold"),V.wave(f.a.g.position.clone().setY(.1),16765562,1.6,.7));Nn(),await Ge(b.duel?1550:850),ci(i),b.duel&&await Ge(350);return}let s=()=>e.area?Zt(b.foes):e.tous?[t,...Zt(b.foes).filter(f=>f!=t)]:[t],r=(b.trio?i.dom:i.a.g.position).clone(),a=t.a.g.position;if(b.duel&&e.k=="sort")return SM(i,t,e);let o=Pf(i,e),l=!!i.a.F?.ki&&e.k=="melee",c=pc(i.a,t.a),h=[0,.75,-.6,.45,0],u=(f,d)=>{let g=ic(o?.[f])?-Math.abs(h[f%5])*.6:h[f%5];i.a.g.rotation.y=Math.PI/2+g,i.a.eclair(a.x-Math.cos(g)*d,a.z+Math.sin(g)*d,.07)};if(l)wt.dash(i,t),Df(i,1),i.a.pose("windup",240,o[0]),await Ge(240),u(0,c+1.15),await Ge(150);else if(e.k=="melee"){let f=a.x-pc(i.a,t.a);b.duel?(wt.dash(i,t),Df(i,1)):V.shot([f-2.6,1.75,a.z+4.3],[f+.5,1.15,a.z],5),i.a.goto(f,a.z,b.duel?540:330),Ue.swing(),await Ge(b.duel?500:360)}else V.shot([-3.6,2.2,r.z*.5+5.4],[1.7,1.3,a.z*.5],4),await Ge(260);for(let f=0;f<e.hits&&!(t.hp<=0&&!e.area);f++){let d=l?f?430:640:e.ms||(f?Math.max(430,620-f*40):860);l&&f&&u(f,c+1.15);let g=o?.[f];i.a.pose(e.k=="melee"?"windup":"cast",l?d*.5:d,g),i.a.F?.ki&&Ue.charge(d/1e3),e.k!="melee"&&Ue.cast(),b.duel&&wt.wind(i,t,f,d);let v=await Zm(t,d);if(l&&u(f,c*.96+(ic(g)?.5:0)),i.a.pose(e.k=="melee"?"strike":"release"),Ue.swing(),b.duel&&wt.hit(i,t,f,v=="parfait"||f==e.hits-1&&e.hits>2),wn(i.a.mid(we(),1.1),v[0].toUpperCase()+v.slice(1),v=="parfait"?"gold":v=="bon"?"t":"bad"),e.k=="proj"){let m=i.a.tip(we());for(let p of s())V.shoot(m,p.a.mid(we()),Un[e.el],260,.5,e.area?1.8:1);await Ge(270),e.area&&V.wave(we(Of,.1,0),Un[e.el],5,.6)}else if(e.k=="bolt"){let m=t.a.mid(we());V.bolt(e.el=="radiant"?m.clone().add(we(.2,7,0)):i.a.tip(we()),m,Un[e.el]),Ue.parry(),await Ge(40)}else await Ge(l?75:b.duel?120:60);for(let m of s())dc(i,m,m!=t&&e.tous?{...e,part:e.tous}:e,v);b.duel&&Uf(i,t,-1,(v=="parfait"?1.15:v=="rat\xE9"?.6:.85)*(e.lourd?1.7:1),g),e.lourd&&(b.hs=Math.max(b.hs,190),V.shake=.22,await Ge(420)),await Ge(l?ic(g)?290:150:e.hits>1?b.duel?260:190:260)}await Ge(420),e.k=="melee"&&(i.a.pose("idle"),b.duel&&(await Ge(120),wt.back(i)),i.a.bond?(i.a.bond(r.x,r.z,980),l&&(i.a.g.rotation.y=Math.PI/2),await Ge(l?420:960)):(i.a.goto(r.x,r.z,380),await Ge(300))),ci(i),b.foes.forEach(ci)}function mo(i){if(!b.def||b.t<b.lock)return;Si(),b.press={k:i,t:b.t},b.lock=b.t+420;let e=$(i=="dodge"?"bD":"bP");e.classList.add("down","lock"),setTimeout(()=>e.classList.remove("down"),110);let t=b.run;b.timers.push({at:b.lock,r:()=>e.classList.remove("lock")});for(let n of b.def)n.a.pose(i);if(i=="parry"&&b.duel)for(let n of b.def)n.d.mage&&ln.bouclier(n);i=="dodge"&&Ue.dodge(),b.timers.push({at:b.t+330,r:()=>t==b.run&&b.def?.forEach(n=>n.hp>0&&n.a.name==i&&n.a.pose("idle"))})}async function TM(i){let e=Qi[b.dif],t=1,n=i.p2?i.d.at2:i.d.at,s=rc(n);s==i.lastA&&(s=rc(n)),i.lastA=s;let r=Zt(b.heroes),a=rc(r);b.vis=a,b.vises=s.all?r:null;let o=b.def=s.all?r:[a],l=a.a.g.position,c=i.a.g.position.clone();b.press=null,b.lock=0,Sn(s.n,s.all?"Tout le groupe est vis\xE9":`${a.n} est vis\xE9`),$("game").classList.add("defending"),$("def").hidden=!1,Nn(),s.k=="melee"?(b.duel?(wt.foeRun(a,i),Df(i,-1)):V.shot([l.x-3.1,2.05,l.z+2.5],[l.x+1.7,1+i.a.h*.16,l.z],4.5),i.a.goto(l.x+pc(i.a,a.a),l.z,620)):V.shot([-6.6,2.5,3.3],[1.6,1.35,0],4),await Ge(b.duel?600:560);let h=!gt.appris;h&&(b.slow=.5,Sn("Regarde son geste","Touche Parade ou Esquive juste avant que le coup ne porte"));let u=Pf(i,s),f=b.t,d=0;b.auto?.def(s.at.map(v=>f+v),e,t);for(let v=0;v<s.at.length;v++){let m=f+s.at[v],p=m-b.t,_=s.k=="melee"?b.duel?170:130:s.k=="proj"?430:190,M=s.k=="melee",x=u?.[v]||s.ge;if(i.a.pose(M?"windup":"cast",p-(M?0:_),x),i.d.mage&&!M?ln.charge(i.a,Math.max(200,p-_),1+v*.1):M||Ue.cast(),b.duel&&wt.foeWind(a,i,v,p,!M),e.ring||h){let S=b.run;for(let y of o)y.hp>0&&b.timers.push({at:Math.max(b.t,m-480),r:()=>{S==b.run&&V.fx.push(AM(y))}})}if(await Ge(Math.max(0,p-_)),M&&(V.burst(i.a.tip(we()),16777215,9,1.4,0,0,.22),V.light(i.a.tip(we()),16773840,12),Ue.warn()),i.a.pose(M?"strike":"release",0,M?.17:.19),Ue.swing(),b.duel&&M&&wt.foeHit(a,v,i),i.d.mage&&s.k=="proj"?(ln.lance(i.a,a.a.mid(we(),.55),_,s.ge,v),Ue.warn()):s.roc?(V.caillou(i.a.b.handR.getWorldPosition(we()),a.a.mid(we(),.6),_,s.roc),Ue.swing()):s.k=="proj"&&V.shoot(i.a.tip(we()),a.a.mid(we()),Un[s.el],_,.35,s.at.length==1?1.9:1),s.k=="zone"&&(Ue.warn(),V.wave(i.a.g.position.clone().setY(.06),Un[s.el],9,_/1e3*1.35),V.puff(i.a.g.position.clone().setY(.2).add(we(-1,0,0)),12,1.5),V.shake=.12),await Ge(Math.max(0,m-b.t)),b.duel&&s.k=="zone"){let S=i.a.g.position;if(i.d.mage){for(let y of o)ln.colonne(i.a,y.a.g.position,1.1);Ue.boum(1.2)}V.slam(we(S.x-(i.d.mage?.8:1.5),0,S.z),i.d.mage?.8:1.5),Ue.slam()}await Ge(35);let R=b.press?m-b.press.t:1e9,w=b.press?.k,T=R>=-45,A=w=="parry"&&T&&R<=e.parry*t*(1+hi("par"))?"parry":w=="dodge"&&T&&R<=e.dodge*t?"dodge":"";if(A&&(b.press=null,b.lock=0,$("bD").classList.remove("lock"),$("bP").classList.remove("lock")),a.a.M?.mage&&b.duel&&w=="parry"&&ln.bouclier(a,A=="parry"),i.d.mage&&s.k=="proj"&&!A&&ln.boum(i.a,a.a.mid(we(),.55),v,.9),s.roc&&!A&&(Ue.slam(.5+s.roc*.2),V.punch(4,.03,.09)),A=="parry"){if(M)i.a.kick?.(-3.4,-1.6,-1.3);else if(i.d.mage&&s.k=="proj"){let S=we(a.a.g.position.x+3.5,5+Math.random()*2,-3+Math.random()*6);ln.lance({dark:!0,g:a.a.g,tip:y=>y.copy(a.a.mid(we(),.58)).add(we(1,0,0))},S,380,"tir",v,.7)}d++,Ue.parry(),Ym(.14),b.hs=120,V.shake=.09,b.duel&&wt.parry(a)}else b.duel&&M&&((!A||Af(x)=="sol"||!i.a.F)&&Uf(i,a,1,A?1:.8,x),A&&wt.dodge(a));for(let S of o)if(S.hp>0){let y=S.a.mid(we());if(A=="parry"){if(S.pa=Math.min(9,S.pa+1),b.av){b.av.par++;let F=hi("soif");F&&S.hp<S.max&&(S.hp=Math.min(S.max,S.hp+F),wn(y.clone().add(we(0,.3,0)),"+"+F,"heal"))}S.a.pose("parry");let C=y.clone().add(we(.5,.1,0));V.burst(C,16758896,70,6,.5,7,.5),V.wave(C,16758896,b.duel?.62:1.5,.22,!1),V.light(C,16769704,45),wn(y.clone().add(we(0,.7,0)),"Parade","gold")}else if(A)S.a.pose("dodge"),wn(y.clone().add(we(0,.7,0)),"Esquive","t");else{let C=Math.max(1,Math.round(fc(s.dice)*e.dmg*(b.trio?1.35:1)*(S.st.garde?.65:1)*(1-hi("res"))));S.hp=Math.max(0,S.hp-C),wn(y,C,"big bad"),V.burst(y,Un[s.el]==16756848?14172974:Un[s.el],30,4),V.shake=.15,b.hs=80,Ue.hit(),S.a.flash(14172974),S.a.pose("hit"),s.drain&&(i.hp=Math.min(i.max,i.hp+C),wn(i.a.mid(we()),"+"+C,"heal")),S.hp||(kf(S),Sn(`${S.n} tombe`))}}if(!A&&w&&R<500&&R>0&&Sn("Trop t\xF4t","Attends que le coup parte vraiment"),Nn(),await Ge(120),!Zt(o).length)break}b.slow=1,h&&cn({appris:1}),b.def=null,$("def").hidden=!0,$("game").classList.remove("defending");let g=Zt(o).includes(a)?a:Zt(o)[0];if(g?.d.mage&&b.duel&&d==s.at.length&&i.hp>0)Sn("Contre-sort !"),await Ge(160),g.a.pose("cast",480,"tir"),ln.charge(g.a,480,1.2),wt.sort(g,i,0,480,"tir"),await Ge(490),wt.vol(g,i,0,"tir"),await Jm(g,i,"tir",2,1.25),dc(g,i,{n:"Contre-sort",dice:[2,10,6],el:"force",br:16,k:"sort"},"bon",!0),ln.boum(g.a,i.a.mid(we(),.55),2,1.2,!0),await Ge(800),ci(g);else if(g&&d==s.at.length&&i.hp>0){Sn("Contre-attaque !");let v=g.a.F?.ki?Pf(g,{n:"contre",gv:["retourne","uraken","pied","teisho"]}):"crochet";await Ge(180);let m=i.a.g.position,p=g.a.g.position.clone();V.shot([p.x+1,1.5,p.z+4.2],[(p.x+m.x)/2+.4,1.2,(p.z+m.z)/2],9),b.duel&&wt.counter(g,i,420),g.a.pose("windup",420,v),s.k!="melee"&&g.a.goto(m.x-pc(g.a,i.a),m.z,420),await Ge(b.duel?440:320),g.a.pose("strike"),Ue.swing(),b.duel&&wt.hit(g,i,0,!0),await Ge(b.duel?120:60),dc(g,i,{n:"Contre-attaque",dice:[2,10,6],el:g.d.sk[0].el,br:16,k:"melee"},"bon",!0),Uf(g,i,-1,1.25,v),await Ge(b.duel?520:650),g.a.bond?(g.a.pose("idle"),await Ge(100),wt.back(g),g.a.bond(p.x,p.z,980),await Ge(420)):g.a.goto(p.x,p.z,300)}else await Ge(280);i.hp>0&&(i.a.pose("idle"),b.duel?(await Ge(120),s.k=="melee"&&(i.a.bond(c.x,c.z,980),wt.foeBack(a,i))):i.a.goto(c.x,c.z,460)),b.heroes.forEach(ci),await Ge(b.duel?s.k=="melee"?1e3:300:460),ci(i),b.vises=null}function AM(i){let e=V.prends("anneau");return{t:0,d:.48,f:t=>{i.a.mid(e.position),e.lookAt(V.cam.position),e.scale.setScalar(2-t*1.45),e.material.opacity=.35+t*.65},e:()=>V.rends(e)}}function Nf(i,e,t,n){let s=i.look||i.id,r=uo(s)?new nc(s):new oo(s);r.r_=r.F?r.F.r*.72:.45,r.trail=V,r.onPlante=l=>{V.puff(l,4,.5),Ue.step()},r.onTour=l=>{let c=r.g.position;V.puff(we(c.x,.1,c.z),3,.8),V.wave(we(c.x,1.05,c.z),16756848,2.3,.32),Ue.swing()},r.onEclair=(l,c,h,u)=>{let f=r.F.trC,d=Math.hypot(h-l,u-c);d<.5||(V.puff(we(l,.12,c),5,.9),V.burst(we(l,1,c),f,14,2,.4,1,.4),V.burst(we(h,1,u),f,10,2.5,.3,1,.3),d>1.8&&V.streaks(we((l+h)/2,1,(c+u)/2),we((h-l)/d,0,(u-c)/d),12),V.rad=Math.max(V.rad,.05),Ue.swing())},r.pose("plante"),r.onFrappe=(l,c,h)=>{if(r.M.mage)return ln.parade({a:r,foe:e},l,c,h);if(l<0)return;let u=r.tip(we(),.55),f=e?-1:1,d=.8+c*.3;if(!l){Ue.swing();return}if(r.F?.ki){let m=r.g.position,p=we(m.x+(.95+c*.12)*f,1.15,m.z+.1);V.wave(p,r.F.trC,.45+c*.15,.3,!1),V.burst(p,r.F.trC,18+c*14,4+c,.4,3,.5),V.light(p,r.F.trC,9),V.punch(2+c*1.3,.015,.04+c*.02),c==3?(V.wave(we(m.x,.06,m.z),r.F.trC,6,.8),Ue.boum(.9),b.hs=90):Ue.hit();return}let g=r.g.position,v=we(g.x+1.35*f,0,g.z+(c==2?0:c?-.2:.2));V.slam(v,d),Ue.slam(d),V.shake=Math.max(V.shake,.1+c*.05),b.hs=Math.max(b.hs,60+c*45)},r.onSaut=l=>{let c=r.g.position,h=r.F?.lourd||1;V.puff(we(c.x,.1,c.z),l?12:6,(l?1.15:.8)*h),l?(V.shake=Math.max(V.shake,.085*h),V.punch(-2.2,.012,.05),Ue.land()):(Ue.step(),Ue.swing())},r.onRoar=l=>yM(r,l),r.g.rotation.y=e?-Math.PI/2:Math.PI/2,r.g.position.set(e?Of+(n>1&&t==1?.7:0):Rs-(n>1&&t==1?0:n>1?.35:0),0,(t-(n-1)/2)*(e?2.7:2.5)),V.s.add(r.g),r.prepare?.();let a=Math.round(i.hp*(e?Qi[b.dif].hp*(n>1?1.2:1)*(b.F?.pv||1):1))+(e?0:hi("pvm")),o=e||!b.av?a:Ji(b.av.hp[i.id]??a,1,a);return{d:i,id:i.id,n:i.n,foe:e,a:r,hp:o,max:a,pa:e?2:Math.min(9,2+hi("pa")),st:{},brk:i.brk,seen:new Set,av:1e4/i.spd*(.6+Math.random()*.1)}}function Qm(){for(let i of[...b.heroes,...b.foes])V.s.remove(i.a.g),i.a.libere?.();b.heroes=[],b.foes=[],$("foes").innerHTML=""}function EM(i=[]){Qm();{let e=(b.trio?Mo:[b.hero]).map(t=>es.heros[t]);b.heroes=e.map((t,n)=>Nf(hm(b.av,t),!1,n,e.length))}b.foes=i.map((e,t)=>Nf({...e=="reflet"?fM({...ac[e],look:e}):{...ac[e],look:e},id:e,n:ac[e].n+(i.filter(n=>n==e).length>1?t?" II":" I":"")},!0,t,i.length))}var RM=i=>`<p>${Mo.map(e=>{let t=es.heros[e],n=t.hp+df(i,"pvm");return`${t.n} ${Math.min(n,i.hp[e]??n)} PV`}).join(", ")}.${i.bon.length?` Bonus : ${[...new Set(i.bon)].map(e=>Dn[e].n+(ff(i,e)>1?" \xD72":"")).join(", ")}.`:""}</p>`;function Bf(){ui||(b.av=eo(gt.av)||uf(yo()),hc(),go())}function go(){let i=b.av,e=Mn[i.i];if(i.gain)return Vm("Choisis un bonus",`${Mn[i.i-1].w}. ${Mn[i.i-1].s}`,i.gain.map(t=>({n:Dn[t].n,d:Dn[t].d,e:{survie:"Survie",force:"Combat",tech:"Technique"}[Dn[t].g],f:()=>{e0(t),go()}})));if(e.duel)return Vm(e.n,`${e.f[0]=="zanror"?"Zanror":"Le Reflet"} se bat seul \xE0 seul. Qui envoies-tu ?`,Mo.map(t=>{let n=es.heros[t],s=n.hp+hi("pvm"),r=Math.min(s,i.hp[t]??s);return{n:n.n,d:n.fiche[0],e:`${r} / ${s} PV`,v:r/s,f:()=>{b.hero=t,Ff(e)}}}));Ff(e)}function e0(i){let e=b.av,t=Dn[i],n=s=>es.heros[s].hp+hi("pvm");e.bon.push(i),e.gain=null;for(let s of Mo)t.pvm&&(e.hp[s]=Math.min(n(s),(e.hp[s]??n(s))+t.pvm)),t.go=="festin"&&(e.hp[s]=Math.min(n(s),Math.round((e.hp[s]??n(s))+n(s)/2)));t.go=="besace"&&(e.items.soin=(e.items.soin||0)+2,e.items.pa=(e.items.pa||0)+1),t.go&&e.bon.pop(),hc(),Ue.heal()}function Vm(i,e,t){["title","game"].forEach(s=>$(s).hidden=!0),$("tQ").hidden=!0;let n=$("end");n.hidden=!1,n.querySelector("h2").textContent=i,n.querySelector("p").textContent=e,$("gain").hidden=!1,$("gain").innerHTML=t.map((s,r)=>`<button data-i="${r}"><small>${s.e}</small><b>${s.n}</b>${s.v===void 0?"":`<span class="bar"><u style="width:${s.v*100}%"></u></span>`}<span>${s.d}</span></button>`).join(""),$("gain").querySelectorAll("button").forEach(s=>s.onclick=()=>{ui||(Si(),Ue.ui(),t[s.dataset.i].f())}),$("endb").innerHTML="<button>Accueil</button>",$("endb").firstChild.onclick=()=>ts()}async function Ff(i){if(ui)return;ui=!0;let e={...i,av:1},t=i.f.filter((a,o)=>i.f.indexOf(a)==o&&uo(a)&&!b.lus.has(a)),n=i.lieu!=V.id,s=ri[i.lieu],r=V.id;!t.length&&!n?vo(e):await qf(`\xC9tape ${b.av.i+1} : ${i.n}`,`${s.n}. ${i.t}`,a=>yc([...n?s.files:[],...t.map(o=>[o+".glb",i0[o]])],a),async()=>{n&&await _o(i.lieu);for(let a of t)await sc(a,await Ls[a+".glb"].arrayBuffer()),delete Ls[a+".glb"],b.lus.add(a)},async a=>{if(!a)return void vo(e);(V.id!=r||!V.arena)&&await _o(r)}).catch(()=>ts()),ui=!1}function CM(i){let e=b.av,t=Mn[e.i],n=(s,r)=>`${s} ${r}${s>1?"s":""}`;if(e.tps+=b.t-b.t0,!i)return e.chu++,hc(),$("end").querySelector("h2").textContent=b.trio?"La guilde est tomb\xE9e":`${b.heroes[0].n} est tomb\xE9`,$("end").querySelector("p").textContent=`La route s'arr\xEAte \xE0 l'\xE9tape ${e.i+1}, mais rien n'est perdu : tu repars au d\xE9but de ce combat, avec la m\xEAme vie et les m\xEAmes objets.`,[["R\xE9essayer ce combat",()=>go(),"go"],["Retour \xE0 l'accueil",()=>ts()]];for(let s of b.heroes)e.hp[s.id]=s.hp;if(e.items={...b.items},e.i==Mn.length-1){let s=Math.round(e.tps/6e4);return cn({av:null,finies:(gt.finies||0)+1}),$("end").querySelector("h2").textContent="La guilde a vaincu",$("end").querySelector("p").textContent=`Zanror est \xE0 terre, le col est libre. ${n(Math.max(1,s),"minute")} de combat, ${n(e.par,"parade")}, ${e.prf} coup${e.prf>1?"s":""} parfait${e.prf>1?"s":""}, ${e.chu?n(e.chu,"d\xE9faite"):"aucune d\xE9faite"}, en difficult\xE9 ${Qi[b.dif].n}.`,[["Nouvelle aventure",()=>Bf(),"go"],["Retour \xE0 l'accueil",()=>ts()]]}for(let s of Mo){let r=es.heros[s].hp+hi("pvm"),a=e.hp[s]??r;e.hp[s]=Math.min(r,Math.round(a>0?a+r*om:r*lm))}return e.i++,e.gain=cm(e),hc(),go(),null}async function Vf(){if(ui)return;let i;if(b.mode=="trio"){let e=oc.filter(t=>t!=b.grp);i=b.grp=oc.find(t=>t.k==b.gr)||rc(b.grp?e:oc)}else i={...Js[b.adv],n:Js[b.adv].titre,f:[b.adv]};await Hf(i)}async function Hf(i){ui=!0;let e=[...new Set(i.f)].filter(uo),t=e.filter(n=>!b.lus.has(n));t.length?await qf(i.n,i.t,async n=>{await yc(t.map(s=>[s+".glb",i0[s]]),n)},async()=>{for(let n of t)await sc(n,await Ls[n+".glb"].arrayBuffer()),delete Ls[n+".glb"],b.lus.add(n)},n=>{n||vo(i)}).catch(()=>{}):vo(i),ui=!1}async function vo(i){b.run++,b.timers=[],b.q=null,b.def=null,b.menu=!1,b.slow=1,b.cur=null,b.vis=b.vises=null,b.intro=!0,b.F=i,i.av?b.items={...b.av.items}:b.av=null,b.t0=b.t,b.trio=i.f.length>1;let e=b.run;["title","end","menu","def","qte"].forEach(n=>$(n).hidden=!0),$("game").classList.remove("defending"),$("game").hidden=!1,$("tQ").hidden=!1,V.mood(!1),$("game").classList.toggle("duel",!b.trio),EM(i.f);let t={};for(let n of[...b.heroes,...b.foes])n.a.update(.016),n.img=t[n.id]??=V.portrait(n.a);if(b.zik=!0,vm(b.trio?"*":b.hero),Ef([...i.f,...b.heroes.map(n=>n.id)]),Nn(),Sn(i.n,i.t),Ue.bell(),b.trio)V.cine([{t:0,p:[1,.5,4.6],l:[3.4,1.2,2.2],f:40,r:-.05},{t:2.6,p:[.6,1.1,-1.6],l:[3.6,1.35,-1.2],f:38,r:.03,e:"lin"}],{cut:!0,k:9}),await Ge(1500),b.foes.forEach((n,s)=>b.timers.push({at:b.t+s*220,r:()=>n.a.pose("idle")})),await Ge(1100),V.cine([{t:0,p:[-.6,.6,-3.4],l:[Rs,1.3,-1.6],f:42,r:.04},{t:2.3,p:[-.2,1,3],l:[Rs,1.35,1],f:38,r:-.02,e:"lin"}],{cut:!0,k:9}),b.heroes.forEach((n,s)=>b.timers.push({at:b.t+200+s*380,r:()=>{n.a.pose("idle"),n.a.kick?.(-1.4,.5,-.6),Ue.step()}})),await Ge(2300),V.cine([{t:1.2,p:[-1,2.3,9.6],l:[.2,1.1,0],f:42,r:0}],{k:4}),await Ge(1300);else{let n=b.foes[0],s=b.heroes[0],r=n.a.h/2.35;V.cine([{t:0,p:[3.2-2*r,.3,1.5*r],l:[3.1,.7*r,0],f:34,r:-.06},{t:2,p:[3.2-2.15*r,1.05*(r>1.2?.8:1),1.75*r],l:[3.2,1.75*r,0],f:34,r:.02}],{cut:!0,k:9}),await Ge(r>1.2?1500:1900),n.d.boss&&r>1.2&&(n.a.pose("win"),await Ge(2300)),n.a.pose("idle");let a=s.a.h/2.35;V.cine([{t:0,p:[-.6,.7,2.2],l:[Rs,1.4*a,0],f:40,r:.04},{t:.8,p:[-1.15,.8,1.35],l:[Rs+.1,1.7*a,0],f:32,r:-.04}],{cut:!0,k:9}),s.a.pose("rage"),wt.rage(s),await Ge(3e3),V.cine([{t:1.3,p:[-.4,1,6.2*Math.max(1,r*.85)],l:[.1,1.3,0],f:40,r:0}],{k:4}),await Ge(1300)}for(b.intro=!1;;){let n=[...Zt(b.heroes),...Zt(b.foes)];if(!Zt(b.heroes).length)return Hm(!1);if(!Zt(b.foes).length)return Hm(!0);n.sort((a,o)=>a.av-o.av);let s=n[0],r=s.av;if(n.forEach(a=>a.av-=r),s.av=1e4/$m(s),b.cur=s,Nn(),s.st.br\u00FBlure){let a=po(8)+5;s.hp=Math.max(0,s.hp-a),wn(s.a.mid(we()),a,""),V.burst(s.a.mid(we()),Un.feu,24,2,1.5,0),s.hp||kf(s),Nn(),await Ge(450)}if(s.hp>0){s.broken?(MM(),Sn(`${s.n} reprend ses esprits`),await Ge(900),s.broken=!1,s.brk=s.d.brk,ci(s)):s.foe?(s.d.at2&&!s.p2&&s.hp<=s.max/2&&(s.p2=!0,V.mood(!0),b.duel?(s.a.pose("win"),wt.inhale(s,-1),Ue.inhale()):(V.shot([.4,1.2,1.4],[3.2,1.9,0],3),s.a.pose("cast",900)),Sn(s.n,s.d.p2t||"La braise sous sa peau se r\xE9veille. Le ciel saigne."),Ue.bell(),Ue.brk(),V.wave(we(Of,.1,0),16734792,9,1.4),V.shake=.2,await Ge(b.duel?2700:1900),b.duel&&(s.a.pose("idle"),await Ge(500))),await TM(s)):await wM(s),b.trio&&e==b.run&&s.hp>0&&s.dom&&s.a.g.position.distanceTo(s.dom)>.3&&(s.a.goto(s.dom.x,s.dom.z,420),await Ge(200));for(let a in s.st)--s.st[a]||delete s.st[a]}if(e!=b.run)return;b.cur=null,b.vis=null,Nn(),await Ge(120)}}async function Hm(i){let e=Zt(b.heroes)[0]||b.heroes[0];b.vis=e,b.heroes.forEach((a,o)=>{a.hp>0&&b.timers.push({at:b.t+(a==e?0:300+o*200),r:()=>a.a.pose(i?"rage":"idle",0,"plante")})}),b.zik=!1,V.mood(!1),i?wt.rage(e):(Ue.defaite(),wt.lose(e)),await Ge(i?3300:2600),i&&(b.trio?V.cine([{t:1.4,p:[1.6,1,1.2],l:[Rs,1.3,0],f:44,r:.02},{t:9,p:[2.2,1.5,-.6],l:[Rs,1.2,0],f:42,r:0,e:"lin"}],{k:4}):wt.win(e),Ue.victoire()),$("game").hidden=!0,$("end").hidden=!1,$("tQ").hidden=!0;let t=$("end");t.querySelector("h2").textContent=i?b.trio?"Victoire de la guilde":b.F.w:b.trio?"La guilde est tomb\xE9e":`${b.heroes[0].n} est tomb\xE9`,$("endb").innerHTML="",$("gain").hidden=!0;let n=(a,o,l="")=>{let c=document.createElement("button");c.textContent=a,c.className=l,c.onclick=()=>{Si(),o()},$("endb").append(c)},s=b.F,r=()=>{b.items=yo(),Hf(s)};if(s.av)CM(i)?.forEach(o=>n(...o));else if(i){let a=Zt(b.heroes).length;t.querySelector("p").textContent=b.trio?`${s.n} : groupe vaincu avec ${a} h\xE9ros debout, en difficult\xE9 ${Qi[b.dif].n}.`:`${b.heroes[0].n} reste seul debout, en difficult\xE9 ${Qi[b.dif].n}.`,b.trio&&b.gr=="hasard"?n("Autre groupe",()=>{b.items=yo(),Vf()},"go"):n("Rejouer",r,"go"),n("Retour \xE0 l'accueil",()=>ts())}else t.querySelector("p").textContent="Les parades rendent des PA et d\xE9clenchent une contre-attaque si tu pares toute la s\xE9rie. Quand le rythme te surprend, pr\xE9f\xE8re l'esquive.",n("Recommencer",r,"go"),n("Retour \xE0 l'accueil",()=>ts());b.ended?.(i)}var t0=["karu","tuskhan","felipe"],bi=[[-2.25,-1.55,.3],[-.35,-1.35,-.02],[1.55,-1.45,-.32]],Ki={x:0,y:0},Gf=()=>b.mode!="duel";function bo(i){if(Gf()){let s=V.w<V.h;return V.shot(s?[-.35,1.5,9.6]:[-1.3,1.15,6.7],s?[-.35,.35,-1]:[-1.55,1.12,-1],2.6,i)}let e=V.w<V.h,[t,n]=bi[t0.indexOf(b.hero)];V.shot(e?[t-.15,1.35,6.4]:[t-.75,.95,4.7],e?[t,.62,n+.4]:[t-.62,1.16,n+.4],2.6,i)}function vc(){if(b.mode=="aventure"){let r=eo(gt.av),a=r?.i||0,o=Mn[a];$("fiche").innerHTML=`<p class="ty"><b>${r?`\xC9tape ${a+1} sur ${Mn.length}`:"La route de Zanror"}</b><span>${r?o.n+", "+ri[o.lieu].n:"Karu, Tuskhan et Felipe"}</span></p><div class="etp" role="img" aria-label="${a} \xE9tapes franchies sur ${Mn.length}">${Mn.map((l,c)=>`<s class="${c<a?"f":r&&c==a?"c":""}"></s>`).join("")}</div>${r?RM(r):`<p>${gc.aventure.d}</p>`}`;return}if(b.mode=="trio"){$("fiche").innerHTML='<p class="ty"><b>La guilde au complet</b><span>Karu, Tuskhan et Felipe</span></p><p>Tu joues les trois h\xE9ros tour \xE0 tour, contre le groupe de ton choix.</p>';return}let i=es.heros[b.hero],[e,t,n]=i.fiche;$("cuN").textContent=i.n,$("fiche").innerHTML=`<p class="ty"><b>${i.r}</b><span>${e}</span></p><p>${t}</p><p class="st"><span>${i.hp} PV</span><span>CA ${i.ca}</span><span>${n}</span></p>`;let s=$("fiche");s.style.animation="none",s.offsetWidth,s.style.animation=""}function LM(i){i==b.hero||$("title").hidden||Gf()||(b.hero=i,cn({hero:i}),Ue.ui(),vc(),bo(),b.heroes.forEach((e,t)=>{let n=e.id==i;e.a.goto(bi[t][0],bi[t][1]+(n?.5:0),620),n&&(e.d.mage?(ln.charge(e.a,700,.9),e.a.kick(-.6,.3,0)):e.a.kick(-1.5,.5,0),V.wave(we(bi[t][0],.05,bi[t][1]+.4),16762995,1.7,.8),Ue.step())}))}function PM(i){let e=!$("title").hidden&&!$("load")&&b.mode=="duel"&&b.heroes.length==3,t=$("curs");if(t.hidden==e&&(t.hidden=!e),!e){Ki.k=null;return}let n=b.heroes.find(l=>l.id==b.hero),s=n.a.g.position,[r,a]=V.proj(we(s.x,n.a.h*1.04,s.z)),o=Ki.k?1-Math.exp(-11*i):1;Ki.k=1,Ki.x+=(r-Ki.x)*o,Ki.y+=(a-Ki.y)*o,t.style.transform=`translate(${Ki.x.toFixed(1)}px,${Math.max(74,Ki.y).toFixed(1)}px)`}function ts(){b.run++,b.timers=[],b.q=null,b.def=null,b.cur=null,b.slow=1,b.pause=!1,["end","game"].forEach(i=>$(i).hidden=!0),$("title").hidden=!1,$("tQ").hidden=!0,$("start").hidden=!1,b.menu=!1,b.vis=b.vises=null,b.intro=!1,V.mood(!1),b.trio=!1,b.av=null,b.F=null,b.hero=es.heros[gt.hero]?gt.hero:"tuskhan",Qm(),Ef(["karu"]),b.heroes=t0.map(i=>Nf(es.heros[i],!1,0,1)),b.heroes.forEach((i,e)=>{let t=i.a;t.g.position.set(bi[e][0],0,bi[e][1]+(i.id==b.hero&&b.mode=="duel"?.5:0)),t.g.rotation.y=bi[e][2],t.snap("plante")}),bo(!0),vc(),xo()}var n0=()=>{$("difN").textContent=Qi[b.dif].n},cc=null,xc=()=>{if(!cc)return;$("choix").hidden=!0;let i=$(cc);cc=null,i.setAttribute("aria-expanded",!1),i.focus({preventScroll:!0})},ca=(i,e,t,n,s)=>{Si(),Ue.ui(),$("img").hidden||$("tI").onclick(),cc=i,$(i).setAttribute("aria-expanded",!0),$("chT").textContent=e,$("chL").innerHTML=t.map(([r,a,o,l])=>`<button data-k="${r}" aria-pressed="${r==n}">${l?`<img alt="" src="${l}">`:""}<b>${a}</b><span>${o}</span></button>`).join(""),$("chL").querySelectorAll("button").forEach(r=>r.onclick=()=>{xc(),s(r.dataset.k)}),$("choix").hidden=!1,$("chL").querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})},i0={zanror:3.5,crevard:1.9,depouille:1.7,goliath:2.2,korrak:3.7,brise:2.1,cisaille:2.3};b.lus=new Set(["karu"]);var xo=()=>{$("modeN").textContent=gc[b.mode].n;let i=b.mode=="aventure",e=i&&eo(gt.av);$("bAdv").hidden=$("bLieu").hidden=i,$("bNew").hidden=!e,$("advN").textContent=b.mode=="trio"?zf[b.gr].n:Js[b.adv].n,$("play").textContent=i?e?"Reprendre la route":"Partir \xE0 l'aventure":b.mode=="trio"?"Lancer le 3 contre 3":Js[b.adv].go};$("bMode").onclick=()=>ca("bMode","Mode de jeu",Object.entries(gc).map(([i,e])=>[i,e.n,e.d,`./mode_${i}.jpg`]),b.mode,i=>{b.mode=i,cn({mode:i}),xo(),vc(),bo(),b.heroes.forEach((e,t)=>e.a.goto(bi[t][0],bi[t][1]+(e.id==b.hero&&i=="duel"?.5:0),500))});$("bAdv").onclick=()=>b.mode=="trio"?ca("bAdv","Groupe adverse",Object.entries(zf).map(([i,e])=>[i,e.n,e.d,`./gr_${i}.jpg`]),b.gr,i=>{b.gr=i,cn({gr:i}),xo()}):ca("bAdv","Adversaire",Object.entries(Js).map(([i,e])=>[i,e.n,e.d,`./adv_${i}.jpg`]),b.adv,i=>{b.adv=i,cn({adv:i}),xo()});$("bNew").onclick=()=>ca("bNew","Recommencer du d\xE9but ?",[["non","Garder ma progression",`Reprendre \xE0 l'\xE9tape ${(gt.av?.i||0)+1} sur ${Mn.length}.`],["oui","Nouvelle aventure","La progression et les bonus actuels sont effac\xE9s."]],"",i=>{i=="oui"&&(cn({av:null}),xo(),vc())});$("bDif").onclick=()=>ca("bDif","Difficult\xE9",Object.entries(Qi).map(([i,e])=>[i,e.n,e.d]),b.dif,i=>{b.dif=i,cn({dif:i}),n0(),Ue.ui()});$("bLieu").onclick=()=>ca("bLieu","Lieu du combat",Object.entries(ri).map(([i,e])=>[i,e.n,e.d,`./vig_${i}.jpg`]),V.id,i=>s0(i));$("chX").onclick=xc;$("choix").onclick=i=>{i.target==$("choix")&&xc()};addEventListener("keydown",i=>{i.key=="Escape"&&xc()});var yo=()=>Object.fromEntries(Lf.map(i=>[i.id,i.q]));$("title").addEventListener("click",i=>{if(i.target.closest("button")||b.heroes.length!=3||Gf())return;let e=null,t=1e9;for(let n of b.heroes){let s=n.a.g.position,[r,a]=V.proj(we(s.x,n.a.h,s.z)),[,o]=V.proj(we(s.x,0,s.z)),l=o-a,c=Math.abs(i.clientX-r);c<l*.36&&i.clientY>a-90&&i.clientY<o+20&&c<t&&(t=c,e=n)}e&&LM(e.id)});addEventListener("resize",()=>{$("title").hidden||bo(!0)});$("play").onclick=()=>{if(Si(),b.mode=="aventure")return Bf();b.items=yo(),Vf()};$("tS").onclick=()=>{Si(),b.snd=!b.snd,ns.vol(),$("tS").textContent=b.snd?"Activ\xE9":"Coup\xE9",$("tS").setAttribute("aria-pressed",b.snd)};var Gm=[["exp","Exposition",50,160],["mb","Flou de mouvement",0,200],["bloom","Bloom",0,250],["vol","Lumi\xE8re volum\xE9trique",0,250],["ref","Reflets",0,200]],IM=[["auto","Auto"],["0","Maximale"],["2","Moyenne"],["4","L\xE9g\xE8re"]];if(gt.img&&gt.imgv==2)for(let i in V.opt)i in gt.img&&(V.opt[i]=gt.img[i]);var Wf=()=>{Qa[V.opt.look]||(V.opt.look="clair"),V.opt.q!="auto"&&(V.lv=Ji(+V.opt.q||0,0,4)),V.setLook(),V.size()};function mc(){$("looks").innerHTML=Object.entries(Qa).map(([e,t])=>`<button class="ch" data-k="${e}" aria-pressed="${e==V.opt.look}">${t.n}</button>`).join(""),$("qual").innerHTML=IM.map(([e,t])=>`<button class="ch" data-k="${e}" aria-pressed="${e==V.opt.q}">${t}</button>`).join(""),$("sli").innerHTML=Gm.map(([e,t,n,s])=>`<label>${t}<input id="i_${e}" type="range" min="${n}" max="${s}" value="${V.opt[e]*100}"></label>`).join(""),$("vols").innerHTML=[["mus","Musique"],["sfx","Effets"]].map(([e,t])=>`<label>${t}<input id="v_${e}" type="range" min="0" max="120" value="${fo[e]*100}"></label>`).join("");for(let e of["mus","sfx"])$("v_"+e).oninput=t=>{fo[e]=t.target.value/100,ns.vol()},$("v_"+e).onchange=()=>{cn({[e]:fo[e]}),e=="sfx"&&Ue.parry()};let i=()=>{cn({img:{...V.opt},imgv:2}),Wf()};$("looks").querySelectorAll("button").forEach(e=>e.onclick=()=>{V.opt.look=e.dataset.k,i(),mc()}),$("qual").querySelectorAll("button").forEach(e=>e.onclick=()=>{V.opt.q=e.dataset.k,e.dataset.k=="auto"&&(V.lv=2,V.cap=0,V.qt=V.t+3),i(),mc()});for(let[e]of Gm)$("i_"+e).oninput=t=>{V.opt[e]=t.target.value/100,V.setLook()},$("i_"+e).onchange=i}Wf();$("tI").onclick=()=>{let i=$("img").hidden;$("img").hidden=!i,$("tI").setAttribute("aria-pressed",i),i&&mc()};$("iX").onclick=()=>$("tI").onclick();$("iR").onclick=()=>{Object.assign(V.opt,{look:"clair",mb:1,bloom:1,vol:1,ref:1,exp:1,q:"0"}),V.lv=0,V.cap=0,Object.assign(fo,{mus:.8,sfx:1}),ns.vol(),cn({img:null,mus:.8,sfx:1}),Wf(),mc()};setInterval(()=>{$("img").hidden||($("fps").textContent=`${Math.min(120,Math.round(1/Math.max(.008,V.ft||.016)))} images par seconde, palier ${V.lv+1} sur 5`)},500);$("tQ").onclick=()=>{b.pause=!0,$("end").hidden=!1,$("game").hidden=!0,$("tQ").hidden=!0,$("end").querySelector("h2").textContent="Pause",$("end").querySelector("p").textContent=b.av?"Si tu quittes, tu reprendras au d\xE9but de ce combat.":"Si tu quittes, ce combat est abandonn\xE9.",$("gain").hidden=!0,$("endb").innerHTML='<button class="go">Continuer</button><button>Quitter</button>';let[i,e]=$("endb").children;i.onclick=()=>{$("end").hidden=!0,$("game").hidden=!1,$("tQ").hidden=!1,If=performance.now(),b.pause=!1},e.onclick=()=>ts()};addEventListener("pointerdown",Si,!0);addEventListener("touchend",Si,!0);$("bD").addEventListener("pointerdown",i=>{i.preventDefault(),mo("dodge")});$("bP").addEventListener("pointerdown",i=>{i.preventDefault(),mo("parry")});addEventListener("pointerdown",i=>{b.q&&!i.target.closest("#tools,#img")&&(Si(),uc())});addEventListener("keydown",i=>{if(i.repeat)return;let e=i.key.toLowerCase();(e=="q"||e=="a")&&mo("dodge"),e=="e"&&mo("parry"),e==" "&&b.q&&(i.preventDefault(),uc())});for(let i of["gesturestart","dblclick"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("visibilitychange",()=>{document.hidden&&!$("game").hidden&&$("tQ").onclick()});$("c").addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()});var Ls={},yc=async(i,e)=>Object.assign(Ls,await im(i.filter(t=>!Ls[t[0]]),e)),ui=!1,DM=()=>{$("lieuN").textContent=ri[V.id].n,$("lieuI").src=`./vig_${V.id}.jpg`},_o=async i=>{await V.build(Ls,i),ns.amb(ri[i].amb),DM()};async function qf(i,e,t,n,s){let r=$("voile"),a=$("vt"),o=c=>new Promise(h=>setTimeout(h,c));$("vn").textContent=i,a.textContent=e,$("vb").style.width=0,r.hidden=!1,r.offsetWidth,r.classList.add("on");let l=!1;try{await Promise.all([t(c=>{$("vb").style.width=c*100+"%"}),o(420)]),$("vb").style.width="100%",await o(30),await n(),l=!0}catch(c){console.error(c),a.textContent="Le chargement n'a pas abouti. V\xE9rifie la connexion et r\xE9essaie.",await s?.(c),await o(2200)}if(l&&s?.(),await o(450),r.classList.remove("on"),await o(420),r.hidden=!0,!l)throw Error("chargement")}async function s0(i){if(ui||i==V.id)return;ui=!0,Ue.ui();let e=ri[i],t=V.id;await qf(e.n,e.d,n=>yc(e.files,n),async()=>{await _o(i),cn({lieu:i})},async n=>{n&&(V.id!=t||!V.arena)&&await _o(t),$("title").hidden||bo(!0)}).catch(()=>{}),ui=!1}var Wm=0;V.onGlace=i=>{V.t<Wm||(Wm=V.t+9+Math.random()*9,Ue.glace(i*.55))};var UM=i=>{$("wait").textContent=`Chargement, ${Math.round(i*100)} %`,$("lb").style.width=i*100+"%"},r0=b.mode=="aventure"?Mn[eo(gt.av)?.i||0].lieu:ri[gt.lieu]?gt.lieu:"sanct";await yc([...nm,...ri[r0].files],UM);$("wait").textContent="Pr\xEAt";$("lb").style.width="100%";await window.introFini;$("wait").textContent="Pr\xE9paration de la sc\xE8ne\u2026";await new Promise(i=>setTimeout(i,30));await _o(r0);var Cs=i=>Ls[i].arrayBuffer();gm(await Cs("anims.bin"));await _f("tuskhan",await Cs("tuskhan.glb"),await Cs("lod.bin"),await Cs("main.glb"));await _f("felipe",await Cs("felipe.glb"),await Cs("lod_f.bin"),await Cs("main_f.glb"),{h:2.2,sl0:.036,sl1:.4,tk:.3,sg:1,dG:we(0,.02,.03),bide:[.205,.19,.235],rouge:0,mage:1,fx:bf});await sc("karu",await Cs("karu.glb"));n0();ts();requestAnimationFrame(Xm);introPret().then(()=>{Si(),$("intro").classList.add("fin"),setTimeout(()=>$("intro").remove(),1200)});ns.load();window.valmorne={G:b,st:V,title:ts,Tuskhan:oo,battle:vo,press:mo,DIFF:Qi,newItems:yo,store:cn,SON:ns,lieu:s0,combattre:Hf,GROUPES:oc,ADV:Js,lancer:Vf,route:Bf,suite:go,prendre:e0,partir:Ff,ETAPES:Mn};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
