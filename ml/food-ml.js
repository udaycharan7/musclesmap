(()=>{var J$=Object.create;var af=Object.defineProperty;var tN=Object.getOwnPropertyDescriptor;var eN=Object.getOwnPropertyNames;var oN=Object.getPrototypeOf,rN=Object.prototype.hasOwnProperty;var Xe=(o,t)=>()=>{try{return t||o((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},de=(o,t)=>{for(var e in t)af(o,e,{get:t[e],enumerable:!0})},nN=(o,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of eN(t))!rN.call(o,n)&&n!==e&&af(o,n,{get:()=>t[n],enumerable:!(r=tN(t,n))||r.enumerable});return o};var cf=(o,t,e)=>(e=o!=null?J$(oN(o)):{},nN(t||!o||!o.__esModule?af(e,"default",{value:o,enumerable:!0}):e,o));var bg=Xe((TG,xg)=>{xg.exports=Wt;var je=null;try{je=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Wt(o,t,e){this.low=o|0,this.high=t|0,this.unsigned=!!e}Wt.prototype.__isLong__;Object.defineProperty(Wt.prototype,"__isLong__",{value:!0});function Oe(o){return(o&&o.__isLong__)===!0}Wt.isLong=Oe;var cg={},lg={};function Oi(o,t){var e,r,n;return t?(o>>>=0,(n=0<=o&&o<256)&&(r=lg[o],r)?r:(e=Gt(o,(o|0)<0?-1:0,!0),n&&(lg[o]=e),e)):(o|=0,(n=-128<=o&&o<128)&&(r=cg[o],r)?r:(e=Gt(o,o<0?-1:0,!1),n&&(cg[o]=e),e))}Wt.fromInt=Oi;function Ye(o,t){if(isNaN(o))return t?Pi:Ze;if(t){if(o<0)return Pi;if(o>=fg)return gg}else{if(o<=-pg)return Pe;if(o+1>=pg)return hg}return o<0?Ye(-o,t).neg():Gt(o%Da|0,o/Da|0,t)}Wt.fromNumber=Ye;function Gt(o,t,e){return new Wt(o,t,e)}Wt.fromBits=Gt;var Ml=Math.pow;function yf(o,t,e){if(o.length===0)throw Error("empty string");if(o==="NaN"||o==="Infinity"||o==="+Infinity"||o==="-Infinity")return Ze;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var r;if((r=o.indexOf("-"))>0)throw Error("interior hyphen");if(r===0)return yf(o.substring(1),t,e).neg();for(var n=Ye(Ml(e,8)),s=Ze,i=0;i<o.length;i+=8){var a=Math.min(8,o.length-i),c=parseInt(o.substring(i,i+a),e);if(a<8){var l=Ye(Ml(e,a));s=s.mul(l).add(Ye(c))}else s=s.mul(n),s=s.add(Ye(c))}return s.unsigned=t,s}Wt.fromString=yf;function co(o,t){return typeof o=="number"?Ye(o,t):typeof o=="string"?yf(o,t):Gt(o.low,o.high,typeof t=="boolean"?t:o.unsigned)}Wt.fromValue=co;var ug=65536,LN=1<<24,Da=ug*ug,fg=Da*Da,pg=fg/2,mg=Oi(LN),Ze=Oi(0);Wt.ZERO=Ze;var Pi=Oi(0,!0);Wt.UZERO=Pi;var Fa=Oi(1);Wt.ONE=Fa;var dg=Oi(1,!0);Wt.UONE=dg;var bf=Oi(-1);Wt.NEG_ONE=bf;var hg=Gt(-1,2147483647,!1);Wt.MAX_VALUE=hg;var gg=Gt(-1,-1,!0);Wt.MAX_UNSIGNED_VALUE=gg;var Pe=Gt(0,-2147483648,!1);Wt.MIN_VALUE=Pe;var Q=Wt.prototype;Q.toInt=function(){return this.unsigned?this.low>>>0:this.low};Q.toNumber=function(){return this.unsigned?(this.high>>>0)*Da+(this.low>>>0):this.high*Da+(this.low>>>0)};Q.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Pe)){var e=Ye(t),r=this.div(e),n=r.mul(e).sub(this);return r.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Ye(Ml(t,6),this.unsigned),i=this,a="";;){var c=i.div(s),l=i.sub(c.mul(s)).toInt()>>>0,u=l.toString(t);if(i=c,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};Q.getHighBits=function(){return this.high};Q.getHighBitsUnsigned=function(){return this.high>>>0};Q.getLowBits=function(){return this.low};Q.getLowBitsUnsigned=function(){return this.low>>>0};Q.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Pe)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};Q.isZero=function(){return this.high===0&&this.low===0};Q.eqz=Q.isZero;Q.isNegative=function(){return!this.unsigned&&this.high<0};Q.isPositive=function(){return this.unsigned||this.high>=0};Q.isOdd=function(){return(this.low&1)===1};Q.isEven=function(){return(this.low&1)===0};Q.equals=function(t){return Oe(t)||(t=co(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};Q.eq=Q.equals;Q.notEquals=function(t){return!this.eq(t)};Q.neq=Q.notEquals;Q.ne=Q.notEquals;Q.lessThan=function(t){return this.comp(t)<0};Q.lt=Q.lessThan;Q.lessThanOrEqual=function(t){return this.comp(t)<=0};Q.lte=Q.lessThanOrEqual;Q.le=Q.lessThanOrEqual;Q.greaterThan=function(t){return this.comp(t)>0};Q.gt=Q.greaterThan;Q.greaterThanOrEqual=function(t){return this.comp(t)>=0};Q.gte=Q.greaterThanOrEqual;Q.ge=Q.greaterThanOrEqual;Q.compare=function(t){if(Oe(t)||(t=co(t)),this.eq(t))return 0;var e=this.isNegative(),r=t.isNegative();return e&&!r?-1:!e&&r?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};Q.comp=Q.compare;Q.negate=function(){return!this.unsigned&&this.eq(Pe)?Pe:this.not().add(Fa)};Q.neg=Q.negate;Q.add=function(t){Oe(t)||(t=co(t));var e=this.high>>>16,r=this.high&65535,n=this.low>>>16,s=this.low&65535,i=t.high>>>16,a=t.high&65535,c=t.low>>>16,l=t.low&65535,u=0,p=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+c,p+=m>>>16,m&=65535,p+=r+a,u+=p>>>16,p&=65535,u+=e+i,u&=65535,Gt(m<<16|f,u<<16|p,this.unsigned)};Q.subtract=function(t){return Oe(t)||(t=co(t)),this.add(t.neg())};Q.sub=Q.subtract;Q.multiply=function(t){if(this.isZero())return Ze;if(Oe(t)||(t=co(t)),je){var e=je.mul(this.low,this.high,t.low,t.high);return Gt(e,je.get_high(),this.unsigned)}if(t.isZero())return Ze;if(this.eq(Pe))return t.isOdd()?Pe:Ze;if(t.eq(Pe))return this.isOdd()?Pe:Ze;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(mg)&&t.lt(mg))return Ye(this.toNumber()*t.toNumber(),this.unsigned);var r=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=t.high>>>16,c=t.high&65535,l=t.low>>>16,u=t.low&65535,p=0,m=0,f=0,d=0;return d+=i*u,f+=d>>>16,d&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=i*l,m+=f>>>16,f&=65535,m+=n*u,p+=m>>>16,m&=65535,m+=s*l,p+=m>>>16,m&=65535,m+=i*c,p+=m>>>16,m&=65535,p+=r*u+n*l+s*c+i*a,p&=65535,Gt(f<<16|d,p<<16|m,this.unsigned)};Q.mul=Q.multiply;Q.divide=function(t){if(Oe(t)||(t=co(t)),t.isZero())throw Error("division by zero");if(je){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?je.div_u:je.div_s)(this.low,this.high,t.low,t.high);return Gt(e,je.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Pi:Ze;var r,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Pi;if(t.gt(this.shru(1)))return dg;s=Pi}else{if(this.eq(Pe)){if(t.eq(Fa)||t.eq(bf))return Pe;if(t.eq(Pe))return Fa;var i=this.shr(1);return r=i.div(t).shl(1),r.eq(Ze)?t.isNegative()?Fa:bf:(n=this.sub(t.mul(r)),s=r.add(n.div(t)),s)}else if(t.eq(Pe))return this.unsigned?Pi:Ze;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Ze}for(n=this;n.gte(t);){r=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var a=Math.ceil(Math.log(r)/Math.LN2),c=a<=48?1:Ml(2,a-48),l=Ye(r),u=l.mul(t);u.isNegative()||u.gt(n);)r-=c,l=Ye(r,this.unsigned),u=l.mul(t);l.isZero()&&(l=Fa),s=s.add(l),n=n.sub(u)}return s};Q.div=Q.divide;Q.modulo=function(t){if(Oe(t)||(t=co(t)),je){var e=(this.unsigned?je.rem_u:je.rem_s)(this.low,this.high,t.low,t.high);return Gt(e,je.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};Q.mod=Q.modulo;Q.rem=Q.modulo;Q.not=function(){return Gt(~this.low,~this.high,this.unsigned)};Q.and=function(t){return Oe(t)||(t=co(t)),Gt(this.low&t.low,this.high&t.high,this.unsigned)};Q.or=function(t){return Oe(t)||(t=co(t)),Gt(this.low|t.low,this.high|t.high,this.unsigned)};Q.xor=function(t){return Oe(t)||(t=co(t)),Gt(this.low^t.low,this.high^t.high,this.unsigned)};Q.shiftLeft=function(t){return Oe(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Gt(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Gt(0,this.low<<t-32,this.unsigned)};Q.shl=Q.shiftLeft;Q.shiftRight=function(t){return Oe(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Gt(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Gt(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};Q.shr=Q.shiftRight;Q.shiftRightUnsigned=function(t){if(Oe(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var r=this.low;return Gt(r>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Gt(e,0,this.unsigned):Gt(e>>>t-32,0,this.unsigned)};Q.shru=Q.shiftRightUnsigned;Q.shr_u=Q.shiftRightUnsigned;Q.toSigned=function(){return this.unsigned?Gt(this.low,this.high,!1):this};Q.toUnsigned=function(){return this.unsigned?this:Gt(this.low,this.high,!0)};Q.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};Q.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};Q.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Wt.fromBytes=function(t,e,r){return r?Wt.fromBytesLE(t,e):Wt.fromBytesBE(t,e)};Wt.fromBytesLE=function(t,e){return new Wt(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Wt.fromBytesBE=function(t,e){return new Wt(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var rx=Xe(()=>{});var nx=Xe(()=>{});var Pb=Xe((_b,Jf)=>{(function(o,t,e){function r(a){var c=this,l=i();c.next=function(){var u=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=u-(c.c=u|0)},c.c=1,c.s0=l(" "),c.s1=l(" "),c.s2=l(" "),c.s0-=l(a),c.s0<0&&(c.s0+=1),c.s1-=l(a),c.s1<0&&(c.s1+=1),c.s2-=l(a),c.s2<0&&(c.s2+=1),l=null}function n(a,c){return c.c=a.c,c.s0=a.s0,c.s1=a.s1,c.s2=a.s2,c}function s(a,c){var l=new r(a),u=c&&c.state,p=l.next;return p.int32=function(){return l.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,l),p.state=function(){return n(l,{})}),p}function i(){var a=4022871197,c=function(l){l=String(l);for(var u=0;u<l.length;u++){a+=l.charCodeAt(u);var p=.02519603282416938*a;a=p>>>0,p-=a,p*=a,a=p>>>0,p-=a,a+=p*4294967296}return(a>>>0)*23283064365386963e-26};return c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(_b,typeof Jf=="object"&&Jf,typeof define=="function"&&define)});var Mb=Xe((Ob,td)=>{(function(o,t,e){function r(i){var a=this,c="";a.x=0,a.y=0,a.z=0,a.w=0,a.next=function(){var u=a.x^a.x<<11;return a.x=a.y,a.y=a.z,a.z=a.w,a.w^=a.w>>>19^u^u>>>8},i===(i|0)?a.x=i:c+=i;for(var l=0;l<c.length+64;l++)a.x^=c.charCodeAt(l)|0,a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a}function s(i,a){var c=new r(i),l=a&&a.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Ob,typeof td=="object"&&td,typeof define=="function"&&define)});var Bb=Xe((Lb,ed)=>{(function(o,t,e){function r(i){var a=this,c="";a.next=function(){var u=a.x^a.x>>>2;return a.x=a.y,a.y=a.z,a.z=a.w,a.w=a.v,(a.d=a.d+362437|0)+(a.v=a.v^a.v<<4^(u^u<<1))|0},a.x=0,a.y=0,a.z=0,a.w=0,a.v=0,i===(i|0)?a.x=i:c+=i;for(var l=0;l<c.length+64;l++)a.x^=c.charCodeAt(l)|0,l==c.length&&(a.d=a.x<<10^a.x>>>4),a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a.v=i.v,a.d=i.d,a}function s(i,a){var c=new r(i),l=a&&a.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(Lb,typeof ed=="object"&&ed,typeof define=="function"&&define)});var Wb=Xe((Vb,od)=>{(function(o,t,e){function r(i){var a=this;a.next=function(){var l=a.x,u=a.i,p,m,f;return p=l[u],p^=p>>>7,m=p^p<<24,p=l[u+1&7],m^=p^p>>>10,p=l[u+3&7],m^=p^p>>>3,p=l[u+4&7],m^=p^p<<7,p=l[u+7&7],p=p^p<<13,m^=p^p<<9,l[u]=m,a.i=u+1&7,m};function c(l,u){var p,m,f=[];if(u===(u|0))m=f[0]=u;else for(u=""+u,p=0;p<u.length;++p)f[p&7]=f[p&7]<<15^u.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],l.x=f,l.i=0,p=256;p>0;--p)l.next()}c(a,i)}function n(i,a){return a.x=i.x.slice(),a.i=i.i,a}function s(i,a){i==null&&(i=+new Date);var c=new r(i),l=a&&a.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.x&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(Vb,typeof od=="object"&&od,typeof define=="function"&&define)});var Ub=Xe((Gb,rd)=>{(function(o,t,e){function r(i){var a=this;a.next=function(){var l=a.w,u=a.X,p=a.i,m,f;return a.w=l=l+1640531527|0,f=u[p+34&127],m=u[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=u[p]=f^m,a.i=p,f+(l^l>>>16)|0};function c(l,u){var p,m,f,d,g,h=[],x=128;for(u===(u|0)?(m=u,u=null):(u=u+"\0",m=0,x=Math.max(x,u.length)),f=0,d=-32;d<x;++d)u&&(m^=u.charCodeAt((d+32)%u.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,p=h[d&127]^=m+g,f=p==0?f+1:0);for(f>=128&&(h[(u&&u.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],p=h[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,h[f]=m^p;l.w=g,l.X=h,l.i=f}c(a,i)}function n(i,a){return a.i=i.i,a.w=i.w,a.X=i.X.slice(),a}function s(i,a){i==null&&(i=+new Date);var c=new r(i),l=a&&a.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.X&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(Gb,typeof rd=="object"&&rd,typeof define=="function"&&define)});var Hb=Xe((zb,nd)=>{(function(o,t,e){function r(i){var a=this,c="";a.next=function(){var u=a.b,p=a.c,m=a.d,f=a.a;return u=u<<25^u>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-u|0,a.b=u=u<<20^u>>>12^p,a.c=p=p-m|0,a.d=m<<16^p>>>16^f,a.a=f-u|0},a.a=0,a.b=0,a.c=-1640531527,a.d=1367130551,i===Math.floor(i)?(a.a=i/4294967296|0,a.b=i|0):c+=i;for(var l=0;l<c.length+20;l++)a.b^=c.charCodeAt(l)|0,a.next()}function n(i,a){return a.a=i.a,a.b=i.b,a.c=i.c,a.d=i.d,a}function s(i,a){var c=new r(i),l=a&&a.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(zb,typeof nd=="object"&&nd,typeof define=="function"&&define)});var Kb=Xe(()=>{});var Xb=Xe((qb,Su)=>{(function(o,t,e){var r=256,n=6,s=52,i="random",a=e.pow(r,n),c=e.pow(2,s),l=c*2,u=r-1,p;function m(w,I,$){var N=[];I=I==!0?{entropy:!0}:I||{};var E=h(g(I.entropy?[w,C(t)]:w==null?x():w,3),N),R=new f(N),F=function(){for(var D=R.g(n),_=a,O=0;D<c;)D=(D+O)*r,_*=r,O=R.g(1);for(;D>=l;)D/=2,_/=2,O>>>=1;return(D+O)/_};return F.int32=function(){return R.g(4)|0},F.quick=function(){return R.g(4)/4294967296},F.double=F,h(C(R.S),t),(I.pass||$||function(D,_,O,M){return M&&(M.S&&d(M,R),D.state=function(){return d(R,{})}),O?(e[i]=D,_):D})(F,E,"global"in I?I.global:this==e,I.state)}function f(w){var I,$=w.length,N=this,E=0,R=N.i=N.j=0,F=N.S=[];for($||(w=[$++]);E<r;)F[E]=E++;for(E=0;E<r;E++)F[E]=F[R=u&R+w[E%$]+(I=F[E])],F[R]=I;(N.g=function(D){for(var _,O=0,M=N.i,B=N.j,L=N.S;D--;)_=L[M=u&M+1],O=O*r+L[u&(L[M]=L[B=u&B+_])+(L[B]=_)];return N.i=M,N.j=B,O})(r)}function d(w,I){return I.i=w.i,I.j=w.j,I.S=w.S.slice(),I}function g(w,I){var $=[],N=typeof w,E;if(I&&N=="object")for(E in w)try{$.push(g(w[E],I-1))}catch{}return $.length?$:N=="string"?w:w+"\0"}function h(w,I){for(var $=w+"",N,E=0;E<$.length;)I[u&E]=u&(N^=I[u&E]*19)+$.charCodeAt(E++);return C(I)}function x(){try{var w;return p&&(w=p.randomBytes)?w=w(r):(w=new Uint8Array(r),(o.crypto||o.msCrypto).getRandomValues(w)),C(w)}catch{var I=o.navigator,$=I&&I.plugins;return[+new Date,o,$,o.screen,C(t)]}}function C(w){return String.fromCharCode.apply(0,w)}if(h(e.random(),t),typeof Su=="object"&&Su.exports){Su.exports=m;try{p=Kb()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+i]=m})(typeof self!="undefined"?self:qb,[],Math)});var sd=Xe((KJ,jb)=>{var wA=Pb(),vA=Mb(),IA=Bb(),SA=Wb(),TA=Ub(),kA=Hb(),Xi=Xb();Xi.alea=wA;Xi.xor128=vA;Xi.xorwow=IA;Xi.xorshift7=SA;Xi.xor4096=TA;Xi.tychei=kA;jb.exports=Xi});var qu={};de(qu,{Abs:()=>Hn,Acos:()=>br,Acosh:()=>yr,AdadeltaOptimizer:()=>Nn,AdagradOptimizer:()=>En,AdamOptimizer:()=>Rn,AdamaxOptimizer:()=>An,Add:()=>Ho,AddN:()=>Kn,All:()=>Ca,Any:()=>wa,ArgMax:()=>qn,ArgMin:()=>Xn,Asin:()=>Cr,Asinh:()=>wr,Atan:()=>vr,Atan2:()=>Sr,Atanh:()=>Ir,AvgPool:()=>jn,AvgPool3D:()=>Yn,AvgPool3DGrad:()=>Nc,AvgPoolGrad:()=>$c,BatchMatMul:()=>Zn,BatchToSpaceND:()=>Qn,Bincount:()=>Jn,BitwiseAnd:()=>Tr,BroadcastArgs:()=>ts,BroadcastTo:()=>kN,Cast:()=>Ko,Ceil:()=>kr,ClipByValue:()=>$r,Complex:()=>es,ComplexAbs:()=>os,Concat:()=>rs,Conv2D:()=>ns,Conv2DBackpropFilter:()=>ss,Conv2DBackpropInput:()=>is,Conv3D:()=>as,Conv3DBackpropFilterV2:()=>Ec,Conv3DBackpropInputV2:()=>cs,Cos:()=>ls,Cosh:()=>Nr,CropAndResize:()=>ms,Cumprod:()=>us,Cumsum:()=>ps,DataStorage:()=>hr,DenseBincount:()=>fs,DepthToSpace:()=>ds,DepthwiseConv2dNative:()=>hs,DepthwiseConv2dNativeBackpropFilter:()=>gs,DepthwiseConv2dNativeBackpropInput:()=>xs,Diag:()=>bs,Dilation2D:()=>ys,Dilation2DBackpropFilter:()=>_l,Dilation2DBackpropInput:()=>Dl,Draw:()=>va,ENV:()=>Fl,Einsum:()=>Cs,Elu:()=>ws,EluGrad:()=>Rc,Environment:()=>ya,Equal:()=>Rr,Erf:()=>vs,Exp:()=>Is,ExpandDims:()=>Ss,Expm1:()=>Ar,FFT:()=>Ia,Fill:()=>Ts,FlipLeftRight:()=>ks,Floor:()=>Fr,FloorDiv:()=>Dr,FromPixels:()=>Ea,FusedBatchNorm:()=>$s,FusedConv2D:()=>mn,FusedDepthwiseConv2D:()=>fn,GatherNd:()=>Es,GatherV2:()=>Ns,Greater:()=>_r,GreaterEqual:()=>Pr,IFFT:()=>Rs,Identity:()=>qo,Imag:()=>As,IsFinite:()=>Or,IsInf:()=>Mr,IsNan:()=>Lr,KernelBackend:()=>yo,LRN:()=>Sa,LRNGrad:()=>Ac,LeakyRelu:()=>Fs,Less:()=>Br,LessEqual:()=>Vr,LinSpace:()=>Ds,Log:()=>_s,Log1p:()=>Wr,LogSoftmax:()=>NN,LogicalAnd:()=>Gr,LogicalNot:()=>Ur,LogicalOr:()=>zr,LogicalXor:()=>$N,LowerBound:()=>EN,MatrixBandPart:()=>RN,Max:()=>Ta,MaxPool:()=>Ps,MaxPool3D:()=>Os,MaxPool3DGrad:()=>Dc,MaxPoolGrad:()=>Fc,MaxPoolWithArgmax:()=>Ms,Maximum:()=>Hr,Mean:()=>Ls,Min:()=>ka,Minimum:()=>Kr,MirrorPad:()=>Bs,Mod:()=>Vs,MomentumOptimizer:()=>Fn,Multinomial:()=>Ws,Multiply:()=>qr,Neg:()=>$a,NonMaxSuppressionV3:()=>Gs,NonMaxSuppressionV4:()=>Us,NonMaxSuppressionV5:()=>zs,NotEqual:()=>Xr,OP_SCOPE_SUFFIX:()=>Pf,OneHot:()=>Ks,OnesLike:()=>Hs,Optimizer:()=>Ie,OptimizerConstructors:()=>Qa,Pack:()=>qs,PadV2:()=>Xs,Pool:()=>AN,Pow:()=>js,Prelu:()=>Ys,Prod:()=>Zs,RMSPropOptimizer:()=>Dn,RaggedGather:()=>Qs,RaggedRange:()=>Js,RaggedTensorToTensor:()=>ti,Range:()=>ei,Rank:()=>Wl,Real:()=>oi,RealDiv:()=>Er,Reciprocal:()=>jr,Reduction:()=>Ut,Relu:()=>Yr,Relu6:()=>Zr,Reshape:()=>ri,ResizeBilinear:()=>si,ResizeBilinearGrad:()=>Pc,ResizeNearestNeighbor:()=>ni,ResizeNearestNeighborGrad:()=>_c,Reverse:()=>ii,RotateWithOffset:()=>Di,Round:()=>Qr,Rsqrt:()=>Jr,SGDOptimizer:()=>Po,ScatterNd:()=>ai,SearchSorted:()=>li,Select:()=>ui,Selu:()=>tn,Sigmoid:()=>rn,Sign:()=>on,Sin:()=>mi,Sinh:()=>en,Slice:()=>pi,Softmax:()=>hi,Softplus:()=>nn,SpaceToBatchND:()=>fi,SparseFillEmptyRows:()=>gi,SparseReshape:()=>xi,SparseSegmentMean:()=>bi,SparseSegmentSum:()=>yi,SparseToDense:()=>Ci,SplitV:()=>di,Sqrt:()=>sn,Square:()=>Oc,SquaredDifference:()=>an,StaticRegexReplace:()=>cn,Step:()=>un,StridedSlice:()=>wi,StringNGrams:()=>vi,StringSplit:()=>Ii,StringToHashBucketFast:()=>Si,Sub:()=>Ti,Sum:()=>Na,Tan:()=>ki,Tanh:()=>ln,Tensor:()=>At,TensorBuffer:()=>vt,TensorScatterUpdate:()=>ci,Tile:()=>Xo,TopK:()=>$i,Transform:()=>Ni,Transpose:()=>jo,Unique:()=>Ei,Unpack:()=>Ri,UnsortedSegmentSum:()=>Ai,UpperBound:()=>FN,Variable:()=>Io,ZerosLike:()=>Fi,_FusedMatMul:()=>pn,abs:()=>ae,acos:()=>sx,acosh:()=>ix,add:()=>nt,addN:()=>ax,all:()=>cx,any:()=>lx,argMax:()=>ux,argMin:()=>px,asin:()=>mx,asinh:()=>fx,atan:()=>dx,atan2:()=>hx,atanh:()=>gx,avgPool:()=>Jl,avgPool3d:()=>yx,backend:()=>Bf,backend_util:()=>S,basicLSTMCell:()=>Cx,batchNorm:()=>yn,batchNorm2d:()=>vx,batchNorm3d:()=>Ix,batchNorm4d:()=>Sx,batchToSpaceND:()=>tu,bincount:()=>eu,bitwiseAnd:()=>Tx,booleanMaskAsync:()=>NF,broadcastArgs:()=>kx,broadcastTo:()=>Cn,broadcast_util:()=>mo,browser:()=>Td,buffer:()=>et,cast:()=>xt,ceil:()=>$x,clipByValue:()=>Nx,clone:()=>Qe,complex:()=>Ne,concat:()=>Yt,concat1d:()=>Ex,concat2d:()=>Rx,concat3d:()=>Ax,concat4d:()=>Fx,conv1d:()=>Dx,conv2d:()=>wn,conv2dTranspose:()=>_x,conv3d:()=>Px,conv3dTranspose:()=>Mx,copyRegisteredKernels:()=>MN,cos:()=>Lx,cosh:()=>Bx,cosineWindow:()=>el,cumprod:()=>Vx,cumsum:()=>Wx,customGrad:()=>ve,denseBincount:()=>Gx,deprecationWarn:()=>Dg,depthToSpace:()=>Ux,depthwiseConv2d:()=>Wa,device_util:()=>Yo,diag:()=>zx,dilation2d:()=>Hx,disableDeprecationWarnings:()=>cE,dispose:()=>Qt,disposeVariables:()=>lE,div:()=>Ct,divNoNan:()=>qx,dot:()=>Xx,dropout:()=>VF,einsum:()=>vn,elu:()=>su,enableDebugMode:()=>aE,enableProdMode:()=>iE,enclosingPowerOfTwo:()=>pd,engine:()=>ze,ensureShape:()=>jx,env:()=>A,equal:()=>nu,erf:()=>Yx,euclideanNorm:()=>Jx,exp:()=>Je,expandDims:()=>fo,expm1:()=>tb,eye:()=>iu,fft:()=>za,fill:()=>Ao,findBackend:()=>dE,findBackendFactory:()=>hE,floor:()=>au,floorDiv:()=>Ql,fused:()=>md,gather:()=>cu,gatherND:()=>LF,gather_util:()=>kd,getBackend:()=>Lf,getGradient:()=>Pl,getKernel:()=>_i,getKernelsForBackend:()=>Lc,grad:()=>ib,grads:()=>ab,greater:()=>zi,greaterEqual:()=>lu,ifft:()=>Yi,imag:()=>Sn,image:()=>zD,inTopKAsync:()=>GF,io:()=>Id,irfft:()=>Au,isFinite:()=>eb,isInf:()=>ob,isNaN:()=>rb,keep:()=>Of,kernel_impls:()=>ue,leakyRelu:()=>uu,less:()=>Zc,lessEqual:()=>Ga,linalg:()=>HD,linspace:()=>nb,localResponseNormalization:()=>sb,log:()=>or,log1p:()=>pu,logSigmoid:()=>ub,logSoftmax:()=>pb,logSumExp:()=>hu,logicalAnd:()=>Hi,logicalNot:()=>gu,logicalOr:()=>xu,logicalXor:()=>mb,losses:()=>KD,lowerBound:()=>fb,matMul:()=>It,math:()=>Sd,max:()=>Fo,maxPool:()=>yu,maxPool3d:()=>db,maxPoolWithArgmax:()=>hb,maximum:()=>Cu,mean:()=>Ki,memory:()=>uE,meshgrid:()=>gb,min:()=>Yc,minimum:()=>qi,mirrorPad:()=>xb,mod:()=>bb,moments:()=>yb,movingAverage:()=>AF,mul:()=>K,multiRNNCell:()=>Cb,multinomial:()=>wb,neg:()=>xe,nextFrame:()=>Hu,norm:()=>Ui,notEqual:()=>wu,oneHot:()=>Jc,ones:()=>Do,onesLike:()=>vb,op:()=>v,outerProduct:()=>Ib,pad:()=>_o,pad1d:()=>Sb,pad2d:()=>Tb,pad3d:()=>kb,pad4d:()=>$b,pool:()=>Nb,pow:()=>er,prelu:()=>Iu,print:()=>Zl,prod:()=>Eb,profile:()=>pE,raggedGather:()=>Rb,raggedRange:()=>Ab,raggedTensorToTensor:()=>Fb,rand:()=>Db,randomGamma:()=>Qb,randomNormal:()=>Nu,randomStandardNormal:()=>Jb,randomUniform:()=>Ua,randomUniformInt:()=>t0,range:()=>Tn,ready:()=>Mf,real:()=>rr,reciprocal:()=>e0,registerBackend:()=>Hc,registerGradient:()=>_N,registerKernel:()=>Aa,relu:()=>kn,relu6:()=>Eu,removeBackend:()=>fE,reshape:()=>P,reverse:()=>Ke,reverse1d:()=>o0,reverse2d:()=>r0,reverse3d:()=>n0,reverse4d:()=>s0,rfft:()=>Ha,round:()=>Ru,rsqrt:()=>i0,scalar:()=>mt,scatterND:()=>DF,scatter_util:()=>tl,searchSorted:()=>Qc,selu:()=>a0,separableConv2d:()=>c0,serialization:()=>gd,setBackend:()=>Hl,setPlatform:()=>gE,setdiff1dAsync:()=>l0,sigmoid:()=>Ro,sign:()=>u0,signal:()=>UD,sin:()=>p0,sinh:()=>m0,slice:()=>Tt,slice1d:()=>f0,slice2d:()=>d0,slice3d:()=>h0,slice4d:()=>g0,slice_util:()=>oe,softmax:()=>x0,softplus:()=>du,spaceToBatchND:()=>vu,sparse:()=>qD,sparseToDense:()=>OF,spectral:()=>GD,split:()=>nr,sqrt:()=>Ee,square:()=>ce,squaredDifference:()=>Fu,squeeze:()=>Ka,stack:()=>sr,step:()=>Du,stridedSlice:()=>b0,string:()=>XD,sub:()=>ct,sum:()=>kt,sumOutType:()=>gn,tan:()=>y0,tanh:()=>jc,tensor:()=>So,tensor1d:()=>le,tensor2d:()=>$n,tensor3d:()=>qa,tensor4d:()=>C0,tensor5d:()=>w0,tensor6d:()=>v0,tensorScatterUpdate:()=>S0,tensor_util:()=>Rf,test_util:()=>ld,tidy:()=>Et,tile:()=>In,time:()=>mE,topk:()=>T0,train:()=>k_,transpose:()=>Ya,truncatedNormal:()=>k0,unique:()=>$0,unregisterGradient:()=>ON,unregisterKernel:()=>PN,unsortedSegmentSum:()=>N0,unstack:()=>ja,upcastType:()=>jt,upperBound:()=>E0,util:()=>b,valueAndGrad:()=>cb,valueAndGrads:()=>lb,variable:()=>R0,variableGrads:()=>mu,version_core:()=>Xy,where:()=>He,whereAsync:()=>Pu,zeros:()=>Me,zerosLike:()=>ee});var hr=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},yo=class{refCount(t){return _e("refCount")}incRef(t){return _e("incRef")}timerAvailable(){return!0}time(t){return _e("time")}read(t){return _e("read")}readSync(t){return _e("readSync")}readToGPU(t,e){return _e("readToGPU")}numDataIds(){return _e("numDataIds")}disposeData(t,e){return _e("disposeData")}write(t,e,r){return _e("write")}move(t,e,r,n,s){return _e("move")}createTensorFromGPUData(t,e,r){return _e("createTensorFromGPUData")}memory(){return _e("memory")}floatPrecision(){return _e("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return _e("dispose")}};function _e(o){throw new Error(`'${o}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function eg(o){let t=o.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Rl(o,t,e)}function sN(o,t){if(o.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${o.length}Second array length was ${t.length}`);let e=o.length,r=0;for(;e>0;)r=Math.random()*e|0,e--,Rl(o,e,r),Rl(t,e,r)}function ha(o,t,e){return Math.max(o,Math.min(t,e))}function iN(o){return o%2===0?o:o+1}function Rl(o,t,e){let r=o[t];o[t]=o[e],o[e]=r}function aN(o){let t=0;for(let e=0;e<o.length;e++)t+=o[e];return t}function cN(o,t){let e=Math.random();return t*e+(1-e)*o}function lN(o,t){let e=0;for(let r=0;r<o.length;r++){let n=Number(o[r])-Number(t[r]);e+=n*n}return e}function k(o,t){if(!o)throw new Error(typeof t=="string"?t:t())}function Dt(o,t,e=""){k(Se(o,t),()=>e+` Shapes ${o} and ${t} must match`)}function Ue(o){k(o!=null,()=>"The input to the tensor constructor must be a non-null value.")}function dt(o){if(o.length===0)return 1;let t=o[0];for(let e=1;e<o.length;e++)t*=o[e];return t}function uN(o){return o.length===0}function lf(o,t){if(o===t)return!0;if(o==null||t==null||o.length!==t.length)return!1;for(let e=0;e<o.length;e++)if(o[e]!==null&&t[e]!==null&&o[e]!==t[e])return!1;return!0}function Se(o,t){if(o===t)return!0;if(o==null||t==null||o.length!==t.length)return!1;for(let e=0;e<o.length;e++)if(o[e]!==t[e])return!1;return!0}function zo(o){return o%1===0}function pN(o){if(Math.tanh!=null)return Math.tanh(o);if(o===1/0)return 1;if(o===-1/0)return-1;{let t=Math.exp(2*o);return(t-1)/(t+1)}}function mN(o){let t=Math.ceil(Math.sqrt(o));return[t,Math.ceil(o/t)]}function fN(o){let t=new Uint32Array(o);for(let e=0;e<o;++e)t[e]=e;return eg(t),t}function Un(o,t){return t<=o.length?o:o+" ".repeat(t-o.length)}function dN(o,t=n=>0,e,r){return new Promise((n,s)=>{let i=0,a=()=>{if(o()){n();return}i++;let c=t(i);if(e!=null&&i>=e){s();return}r!=null?r(a,c):setTimeout(a,c)};a()})}function hN(o,t){let e=1,r=-1;for(let s=0;s<o.length;++s)if(o[s]>=0)e*=o[s];else if(o[s]===-1){if(r!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${r} and dim ${s}`);r=s}else if(o[s]<0)throw Error(`Shapes can not be < 0. Found ${o[s]} at dim ${s}`);if(r===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${o}`);return o}if(e===0)throw Error(`Cannot infer the missing size in [${o}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=o.slice();return n[r]=t/e,n}function gr(o,t){let e=t.length;return o=o==null?t.map((r,n)=>n):[].concat(o),k(o.every(r=>r>=-e&&r<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${o}`),k(o.every(r=>zo(r)),()=>`All values in axis param must be integers but got axis ${o}`),o.map(r=>r<0?e+r:r)}function uf(o,t){let e=[],r=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:gr(t,o).sort(),i=0;for(let a=0;a<o.length;++a){if(s!=null){if(s[i]===a&&o[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${o[a]}' is not 1`);(s[i]==null||s[i]>a)&&o[a]===1&&(e.push(o[a]),r.push(a)),s[i]<=a&&i++}o[a]!==1&&(e.push(o[a]),r.push(a))}return{newShape:e,keptDims:r}}function pf(o,t){return Al(o,t)}function Al(o,t){let e=null;if(o==null||o==="float32")e=new Float32Array(t);else if(o==="int32")e=new Int32Array(t);else if(o==="bool")e=new Uint8Array(t);else if(o==="string")e=new Array(t);else throw new Error(`Unknown data type ${o}`);return e}function mf(o,t){for(let e=0;e<o.length;e++){let r=o[e];if(isNaN(r)||!isFinite(r))throw Error(`A tensor of type ${t} being uploaded contains ${r}.`)}}function ff(o){return o==="bool"||o==="complex64"||o==="float32"||o==="int32"||o==="string"}function gN(o,t){return!(t==="complex64"||t==="float32"&&o!=="complex64"||t==="int32"&&o!=="float32"&&o!=="complex64"||t==="bool"&&o==="bool")}function ga(o){if(o==="float32"||o==="int32")return 4;if(o==="complex64")return 8;if(o==="bool")return 1;throw new Error(`Unknown dtype ${o}`)}function df(o){if(o==null)return 0;let t=0;return o.forEach(e=>t+=e.length),t}function ao(o){return typeof o=="string"||o instanceof String}function og(o){return typeof o=="boolean"}function rg(o){return typeof o=="number"}function xr(o){return Array.isArray(o)?xr(o[0]):o instanceof Float32Array?"float32":o instanceof Int32Array||o instanceof Uint8Array||o instanceof Uint8ClampedArray?"int32":rg(o)?"float32":ao(o)?"string":og(o)?"bool":"float32"}function Co(o){return!!(o&&o.constructor&&o.call&&o.apply)}function xa(o,t){for(let e=t;e<o;++e)if(o%e===0)return e;return o}function wo(o){let t=o.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=o[t-1];for(let r=t-3;r>=0;--r)e[r]=e[r+1]*o[r+1];return e}function ng(o,t,e,r=!1){let n=new Array;if(t.length===1){let s=t[0]*(r?2:1);for(let i=0;i<s;i++)n[i]=e[o+i]}else{let s=t[0],i=t.slice(1),a=i.reduce((c,l)=>c*l)*(r?2:1);for(let c=0;c<s;c++)n[c]=ng(o+c*a,i,e,r)}return n}function Gn(o,t,e=!1){if(o.length===0)return t[0];let r=o.reduce((n,s)=>n*s)*(e?2:1);if(r===0)return[];if(r!==t.length)throw new Error(`[${o}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return ng(0,o,t,e)}function xN(o,t){if(Array.isArray(o))return o;if(t==="float32")return o instanceof Float32Array?o:new Float32Array(o);if(t==="int32")return o instanceof Int32Array?o:new Int32Array(o);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(o));throw new Error(`Unknown dtype ${t}`)}function Tc(o,t){let e=ba(o,t);for(let r=0;r<e.length;r++)e[r]=1;return e}function ba(o,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(o);if(t==="int32")return new Int32Array(o);if(t==="bool")return new Uint8Array(o);throw new Error(`Unknown data type ${t}`)}function bN(o,t){let e=o.reduce((r,n)=>r*n,1);if(t==null||t==="float32")return Gn(o,new Float32Array(e));if(t==="int32")return Gn(o,new Int32Array(e));if(t==="bool")return Gn(o,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Mt(o){o.forEach(t=>{k(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${o}].`)})}function yN(o,t,e){if(t===0)return 0;if(t===1)return o[0];let r=o[o.length-1];for(let n=0;n<o.length-1;++n)r+=e[n]*o[n];return r}function CN(o,t,e){if(t===0)return[];if(t===1)return[o];let r=new Array(t);for(let n=0;n<r.length-1;++n)r[n]=Math.floor(o/e[n]),o-=r[n]*e[n];return r[r.length-1]=o,r}function zn(o){return o&&o.then&&typeof o.then=="function"}var sg="tfjsflags",ya=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=vN,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,r){if(this.flagRegistry[t]={evaluationFn:e,setHook:r},this.urlFlags[t]!=null){let n=this.urlFlags[t];A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(zn(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global=="undefined"||typeof this.global.location=="undefined"||typeof this.global.location.search=="undefined")return;let t=this.getQueryParams(this.global.location.search);sg in t&&t[sg].split(",").forEach(r=>{let[n,s]=r.split(":");this.urlFlags[n]=SN(n,s)})}};function vN(o){let t={};return o.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...r)=>(IN(t,r[0],r[1]),r.join("="))),t}function IN(o,t,e){o[decodeURIComponent(t)]=decodeURIComponent(e||"")}function SN(o,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function A(){return Fl}var Fl=null;function ig(o){Fl=o}var hf;function gf(){if(hf==null){let o;if(typeof window!="undefined")o=window;else if(typeof global!="undefined")o=global;else if(typeof process!="undefined")o=process;else if(typeof self!="undefined")o=self;else throw new Error("Could not find a global object");hf=o}return hf}function TN(){let o=gf();return o._tfGlobals==null&&(o._tfGlobals=new Map),o._tfGlobals}function kc(o,t){let e=TN();if(e.has(o))return e.get(o);{let r=t();return e.set(o,r),e.get(o)}}var Hn="Abs",br="Acos",yr="Acosh",Ho="Add",Kn="AddN",Ca="All",wa="Any",qn="ArgMax",Xn="ArgMin",Cr="Asin",wr="Asinh",vr="Atan",Ir="Atanh",Sr="Atan2",jn="AvgPool",$c="AvgPoolGrad",Yn="AvgPool3D",Nc="AvgPool3DGrad",Zn="BatchMatMul",Qn="BatchToSpaceND",Jn="Bincount",Tr="BitwiseAnd",kN="BroadcastTo",ts="BroadcastArgs",Ko="Cast",kr="Ceil",$r="ClipByValue",es="Complex",os="ComplexAbs",rs="Concat",ns="Conv2D",ss="Conv2DBackpropFilter",is="Conv2DBackpropInput",as="Conv3D",Ec="Conv3DBackpropFilterV2",cs="Conv3DBackpropInputV2",ls="Cos",Nr="Cosh",us="Cumprod",ps="Cumsum",ms="CropAndResize",fs="DenseBincount",ds="DepthToSpace",hs="DepthwiseConv2dNative",gs="DepthwiseConv2dNativeBackpropFilter",xs="DepthwiseConv2dNativeBackpropInput",bs="Diag",ys="Dilation2D",Dl="Dilation2DBackpropInput",_l="Dilation2DBackpropFilter",va="Draw",Er="RealDiv",Cs="Einsum",ws="Elu",Rc="EluGrad",vs="Erf",Rr="Equal",Is="Exp",Ss="ExpandDims",Ar="Expm1",Ia="FFT",Ts="Fill",ks="FlipLeftRight",Fr="Floor",Dr="FloorDiv",$s="FusedBatchNorm",Ns="GatherV2",Es="GatherNd",_r="Greater",Pr="GreaterEqual",qo="Identity",Rs="IFFT",As="Imag",Or="IsFinite",Mr="IsInf",Lr="IsNan",Fs="LeakyRelu",Br="Less",Vr="LessEqual",Ds="LinSpace",_s="Log",Wr="Log1p",Gr="LogicalAnd",Ur="LogicalNot",zr="LogicalOr",$N="LogicalXor",NN="LogSoftmax",EN="LowerBound",Sa="LRN",Ac="LRNGrad",RN="MatrixBandPart",Ta="Max",Hr="Maximum",Ps="MaxPool",Fc="MaxPoolGrad",Os="MaxPool3D",Dc="MaxPool3DGrad",Ms="MaxPoolWithArgmax",Ls="Mean",ka="Min",Kr="Minimum",Bs="MirrorPad",Vs="Mod",Ws="Multinomial",qr="Multiply",$a="Neg",Xr="NotEqual",Gs="NonMaxSuppressionV3",Us="NonMaxSuppressionV4",zs="NonMaxSuppressionV5",Hs="OnesLike",Ks="OneHot",qs="Pack",Xs="PadV2",AN="Pool",js="Pow",Ys="Prelu",Zs="Prod",Qs="RaggedGather",Js="RaggedRange",ti="RaggedTensorToTensor",ei="Range",oi="Real",jr="Reciprocal",Yr="Relu",ri="Reshape",ni="ResizeNearestNeighbor",_c="ResizeNearestNeighborGrad",si="ResizeBilinear",Pc="ResizeBilinearGrad",Zr="Relu6",ii="Reverse",Qr="Round",Jr="Rsqrt",ai="ScatterNd",ci="TensorScatterUpdate",li="SearchSorted",ui="Select",tn="Selu",pi="Slice",mi="Sin",en="Sinh",on="Sign",rn="Sigmoid",nn="Softplus",sn="Sqrt",Na="Sum",fi="SpaceToBatchND",di="SplitV",hi="Softmax",gi="SparseFillEmptyRows",xi="SparseReshape",bi="SparseSegmentMean",yi="SparseSegmentSum",Ci="SparseToDense",an="SquaredDifference",Oc="Square",cn="StaticRegexReplace",wi="StridedSlice",vi="StringNGrams",Ii="StringSplit",Si="StringToHashBucketFast",Ti="Sub",ki="Tan",ln="Tanh",Xo="Tile",$i="TopK",Ni="Transform",jo="Transpose",Ei="Unique",Ri="Unpack",Ai="UnsortedSegmentSum",FN="UpperBound",Fi="ZerosLike",un="Step",Ea="FromPixels",Di="RotateWithOffset",pn="_FusedMatMul",mn="FusedConv2D",fn="FusedDepthwiseConv2D";function vo(...o){A().getBool("IS_TEST")||A().getBool("PROD")||console.warn(...o)}function DN(...o){A().getBool("IS_TEST")||A().getBool("PROD")||console.log(...o)}var Ra=kc("kernelRegistry",()=>new Map),Mc=kc("gradRegistry",()=>new Map);function _i(o,t){let e=xf(o,t);return Ra.get(e)}function Pl(o){return Mc.get(o)}function Lc(o){let t=Ra.entries(),e=[];for(;;){let{done:r,value:n}=t.next();if(r)break;let[s,i]=n,[a]=s.split("_");a===o&&e.push(i)}return e}function Aa(o){let{kernelName:t,backendName:e}=o,r=xf(t,e);Ra.has(r)&&vo(`The kernel '${t}' for backend '${e}' is already registered`),Ra.set(r,o)}function _N(o){let{kernelName:t}=o;Mc.has(t)&&A().getBool("DEBUG")&&vo(`Overriding the gradient for '${t}'`),Mc.set(t,o)}function PN(o,t){let e=xf(o,t);if(!Ra.has(e))throw new Error(`The kernel '${o}' for backend '${t}' is not registered`);Ra.delete(e)}function ON(o){if(!Mc.has(o))throw new Error(`The gradient '${o}' for backend is not registered`);Mc.delete(o)}function MN(o,t){Lc(o).forEach(r=>{let n=Object.assign({},r,{backendName:t});Aa(n)})}function xf(o,t){return`${t}_${o}`}var b={};de(b,{arraysEqual:()=>Se,arraysEqualWithNull:()=>lf,assert:()=>k,assertNonNegativeIntegerDimensions:()=>Mt,assertNonNull:()=>Ue,assertShapesMatch:()=>Dt,bytesFromStringArray:()=>df,bytesPerElement:()=>ga,checkConversionForErrors:()=>mf,clamp:()=>ha,computeStrides:()=>wo,convertBackendValuesAndArrayBuffer:()=>xN,createScalarValue:()=>zN,createShuffledIndices:()=>fN,decodeString:()=>Pa,distSquared:()=>lN,encodeString:()=>hn,fetch:()=>KN,fingerPrint64:()=>UN,flatten:()=>lo,getArrayFromDType:()=>Al,getTypedArrayFromDType:()=>pf,hasEncodingLoss:()=>gN,hexToLong:()=>Bc,indexToLoc:()=>CN,inferDtype:()=>xr,inferFromImplicitShape:()=>hN,isBoolean:()=>og,isFunction:()=>Co,isInt:()=>zo,isNumber:()=>rg,isPromise:()=>zn,isScalarShape:()=>uN,isString:()=>ao,isTypedArray:()=>Xt,isValidDtype:()=>ff,locToIndex:()=>yN,makeOnesTypedArray:()=>Tc,makeZerosNestedTypedArray:()=>bN,makeZerosTypedArray:()=>ba,nearestDivisor:()=>xa,nearestLargerEven:()=>iN,now:()=>Bi,parseAxisParam:()=>gr,randUniform:()=>cN,repeatedTry:()=>dN,rightPad:()=>Un,shuffle:()=>eg,shuffleCombo:()=>sN,sizeFromShape:()=>dt,sizeToSquarishShape:()=>mN,squeezeShape:()=>uf,sum:()=>aN,swap:()=>Rl,tanh:()=>pN,toNestedArray:()=>Gn,toTypedArray:()=>_a});function Ol(o){return o instanceof Float32Array||o instanceof Int32Array||o instanceof Uint8Array||o instanceof Uint8ClampedArray}var wf=cf(bg());var Li=wf.default||wf;function Bc(o){return Li.fromString(o,!0,16)}var Cg=Bc("c3a5c85c97cb3127"),Mi=Bc("b492b66fbe98f273"),Te=Bc("9ae16a3b2f90404f");function Cf(o){return o.xor(o.shru(47))}function wg(o,t,e){let r=o.slice(t,t+e);return Li.fromBytes(Array.from(r),!0,!0)}function Lt(o,t){return wg(o,t,8)}function yg(o,t){return wg(o,t,4)}function ie(o,t){return t===0?o:o.shru(t).or(o.shl(64-t))}function dn(o,t,e=Bc("9ddfea08eb382d69")){let r=o.xor(t).mul(e);r=r.xor(r.shru(47));let n=t.xor(r).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function BN(o,t,e,r,n,s){n=n.add(o),s=ie(s.add(n).add(r),21);let i=n;return n=n.add(t),n=n.add(e),s=s.add(ie(n,44)),[n.add(r),s.add(i)]}function Ll(o,t,e,r){return BN(Lt(o,t),Lt(o,t+8),Lt(o,t+16),Lt(o,t+24),e,r)}function VN(o,t=o.length){if(t>=8){let e=Te.add(t*2),r=Lt(o,0).add(Te),n=Lt(o,t-8),s=ie(n,37).mul(e).add(r),i=ie(r,25).add(n).mul(e);return dn(s,i,e)}if(t>=4){let e=Te.add(t*2),r=yg(o,0);return dn(r.shl(3).add(t),yg(o,t-4),e)}if(t>0){let e=o[0],r=o[t>>1],n=o[t-1],s=e+(r<<8),i=t+(n<<2);return Cf(Te.mul(s).xor(Cg.mul(i))).mul(Te)}return Te}function WN(o,t=o.length){let e=Te.add(t*2),r=Lt(o,0).mul(Mi),n=Lt(o,8),s=Lt(o,t-8).mul(e),i=Lt(o,t-16).mul(Te);return dn(ie(r.add(n),43).add(ie(s,30)).add(i),r.add(ie(n.add(Te),18)).add(s),e)}function GN(o,t=o.length){let e=Te.add(t*2),r=Lt(o,0).mul(Te),n=Lt(o,8),s=Lt(o,t-8).mul(e),i=Lt(o,t-16).mul(Te),a=ie(r.add(n),43).add(ie(s,30)).add(i),c=dn(a,r.add(ie(n.add(Te),18)).add(s),e),l=Lt(o,16).mul(e),u=Lt(o,24),p=a.add(Lt(o,t-32)).mul(e),m=c.add(Lt(o,t-24)).mul(e);return dn(ie(l.add(u),43).add(ie(p,30)).add(m),l.add(ie(u.add(r),18)).add(p),e)}function UN(o,t=o.length){let e=Li.fromNumber(81,!0);if(t<=32)return t<=16?VN(o,t):WN(o,t);if(t<=64)return GN(o,t);let r=e,n=e.mul(Mi).add(113),s=Cf(n.mul(Te).add(113)).mul(Te),i=[Li.UZERO,Li.UZERO],a=[Li.UZERO,Li.UZERO];r=r.mul(Te).add(Lt(o,0));let c=0,l=(t-1>>6)*64,u=l+(t-1&63)-63;do r=ie(r.add(n).add(i[0]).add(Lt(o,c+8)),37).mul(Mi),n=ie(n.add(i[1]).add(Lt(o,c+48)),42).mul(Mi),r=r.xor(a[1]),n=n.add(i[0]).add(Lt(o,c+40)),s=ie(s.add(a[0]),33).mul(Mi),i=Ll(o,c,i[1].mul(Mi),r.add(a[0])),a=Ll(o,c+32,s.add(a[1]),n.add(Lt(o,c+16))),[s,r]=[r,s],c+=64;while(c!==l);let p=Mi.add(s.and(255).shl(1));return c=u,a[0]=a[0].add(t-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),r=ie(r.add(n).add(i[0]).add(Lt(o,c+8)),37).mul(p),n=ie(n.add(i[1]).add(Lt(o,c+48)),42).mul(p),r=r.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(Lt(o,c+40))),s=ie(s.add(a[0]),33).mul(p),i=Ll(o,c,i[1].mul(p),r.add(a[0])),a=Ll(o,c+32,s.add(a[1]),n.add(Lt(o,c+16))),[s,r]=[r,s],dn(dn(i[0],a[0],p).add(Cf(n).mul(Cg)).add(s),dn(i[1],a[1],p).add(r),p)}function zN(o,t){return t==="string"?hn(o):_a([o],t)}function HN(o,t){return o instanceof Float32Array&&t==="float32"||o instanceof Int32Array&&t==="int32"||o instanceof Uint8Array&&t==="bool"}function _a(o,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(o)&&(o=lo(o)),A().getBool("DEBUG")&&mf(o,t),HN(o,t))return o;if(t==null||t==="float32"||t==="complex64")return new Float32Array(o);if(t==="int32")return new Int32Array(o);if(t==="bool"){let e=new Uint8Array(o.length);for(let r=0;r<e.length;++r)Math.round(o[r])!==0&&(e[r]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Bi(){return A().platform.now()}function KN(o,t){return A().platform.fetch(o,t)}function hn(o,t="utf-8"){return t=t||"utf-8",A().platform.encode(o,t)}function Pa(o,t="utf-8"){return t=t||"utf-8",A().platform.decode(o,t)}function Xt(o){return A().platform.isTypedArray!=null?A().platform.isTypedArray(o):Ol(o)}function lo(o,t=[],e=!1){if(t==null&&(t=[]),typeof o=="boolean"||typeof o=="number"||typeof o=="string"||zn(o)||o==null||Xt(o)&&e)t.push(o);else if(Array.isArray(o)||Xt(o))for(let r=0;r<o.length;++r)lo(o[r],t,e);else{let r=-1;for(let n of Object.keys(o))/^([1-9]+[0-9]*|0)$/.test(n)&&(r=Math.max(r,Number(n)));for(let n=0;n<=r;n++)lo(o[n],t,e)}return t}var Bl=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new vf)}profileKernel(t,e,r){let n,s=()=>{n=r()},i,a=Bi();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();i=Promise.resolve({kernelMs:Bi()-a})}if(A().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let u=n[l];u.data().then(p=>{qN(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:i.then(l=>l.kernelMs),extraInfo:i.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:r,timeMs:n,inputs:s,extraInfo:i}=t;r.forEach(a=>{Promise.all([a.data(),n,i]).then(c=>{this.logger.logKernelProfile(e,a,c[0],c[1],s,c[2])})})}};function qN(o,t,e){if(t!=="float32")return!1;for(let r=0;r<o.length;r++){let n=o[r];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var vf=class{logKernelProfile(t,e,r,n,s,i){let a=typeof n=="number"?Un(`${n}ms`,9):n.error,c=Un(t,25),l=e.rank,u=e.size,p=Un(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${c}	%c${a}	%c${l}D ${p}	%c${u}	%c${m}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function vg(o,t,e){let r={},n={};for(let c=0;c<t.length;c++)r[t[c].id]=!0;for(let c=0;c<o.length;c++){let l=o[c],u=l.inputs;for(let p in u){let m=u[p],f=!1;for(let d=0;d<t.length;d++)if(r[m.id]){l.outputs.forEach(g=>r[g.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let i={};for(let c=o.length-1;c>=0;c--){let l=o[c],u=l.inputs;for(let p=0;p<l.outputs.length;p++)if(s[l.outputs[p].id]){for(let m in u)s[u[m].id]=!0,i[l.id]=!0;break}}let a=[];for(let c=0;c<o.length;c++){let l=o[c];if(n[l.id]&&i[l.id]){let u={};for(let m in l.inputs){let f=l.inputs[m];r[f.id]&&(u[m]=f)}let p=Object.assign({},l);p.inputs=u,p.outputs=l.outputs,a.push(p)}}return a}function Ig(o,t,e,r){for(let n=t.length-1;n>=0;n--){let s=t[n],i=[];if(s.outputs.forEach(c=>{let l=o[c.id];l!=null?i.push(l):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let c in s.inputs){if(!(c in a))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(a)}.`);let l=e(()=>a[c]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${l.dtype}'`);let u=s.inputs[c];if(!Se(l.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${l.shape}', which does not match the shape of the input '${u.shape}'`);if(o[u.id]==null)o[u.id]=l;else{let p=o[u.id];o[u.id]=r(p,l),p.dispose()}}}}var Sg=20,Vc=3,If=7;function Tg(o,t,e,r){let n=wo(t),s=XN(o,t,e,n),i=t.length,a=Vl(o,t,e,n,s),c=["Tensor"];return r&&(c.push(`  dtype: ${e}`),c.push(`  rank: ${i}`),c.push(`  shape: [${t}]`),c.push("  values:")),c.push(a.map(l=>"    "+l).join(`
`)),c.join(`
`)}function XN(o,t,e,r){let n=dt(t),s=r[r.length-1],i=new Array(s).fill(0),a=t.length,c=e==="complex64"?Gc(o):o;if(a>1)for(let l=0;l<n/s;l++){let u=l*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],Wc(c[u+p],0,e).length)}return i}function Wc(o,t,e){let r;return Array.isArray(o)?r=`${parseFloat(o[0].toFixed(If))} + ${parseFloat(o[1].toFixed(If))}j`:ao(o)?r=`'${o}'`:e==="bool"?r=kg(o):r=parseFloat(o.toFixed(If)).toString(),Un(r,t)}function kg(o){return o===0?"false":"true"}function Vl(o,t,e,r,n,s=!0){let i=e==="complex64"?2:1,a=t[0],c=t.length;if(c===0){if(e==="complex64"){let g=Gc(o);return[Wc(g[0],0,e)]}return e==="bool"?[kg(o[0])]:[o[0].toString()]}if(c===1){if(a>Sg){let h=Vc*i,x=Array.from(o.slice(0,h)),C=Array.from(o.slice((a-Vc)*i,a*i));return e==="complex64"&&(x=Gc(x),C=Gc(C)),["["+x.map((w,I)=>Wc(w,n[I],e)).join(", ")+", ..., "+C.map((w,I)=>Wc(w,n[a-Vc+I],e)).join(", ")+"]"]}return["["+(e==="complex64"?Gc(o):Array.from(o)).map((h,x)=>Wc(h,n[x],e)).join(", ")+"]"]}let l=t.slice(1),u=r.slice(1),p=r[0]*i,m=[];if(a>Sg){for(let g=0;g<Vc;g++){let h=g*p,x=h+p;m.push(...Vl(o.slice(h,x),l,e,u,n,!1))}m.push("...");for(let g=a-Vc;g<a;g++){let h=g*p,x=h+p;m.push(...Vl(o.slice(h,x),l,e,u,n,g===a-1))}}else for(let g=0;g<a;g++){let h=g*p,x=h+p;m.push(...Vl(o.slice(h,x),l,e,u,n,g===a-1))}let f=c===2?",":"";m[0]="["+(a>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<c;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function Gc(o){let t=[];for(let e=0;e<o.length;e+=2)t.push([o[e],o[e+1]]);return t}var vt=class{constructor(t,e,r){if(this.dtype=e,this.shape=t.slice(),this.size=dt(t),r!=null){let n=r.length;k(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=r||Al(e,this.size),this.strides=wo(t)}set(t,...e){e.length===0&&(e=[0]),k(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let r=this.locToIndex(e);this.values[r]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let r=t[t.length-1];for(let n=0;n<t.length-1;++n)r+=this.strides[n]*t[n];return this.values[r]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let r=0;r<t.length-1;++r)e+=this.strides[r]*t[r];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let r=0;r<e.length-1;++r)e[r]=Math.floor(t/this.strides[r]),t-=e[r]*this.strides[r];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return uo().makeTensor(this.values,this.shape,this.dtype)}},uo=null,Oa=null,jN=null;function $g(o){uo=o}function Ng(o){Oa=o}function Eg(o){jN=o}var At=class{constructor(t,e,r,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=dt(t),this.strides=wo(t),this.dataId=r,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Oa.buffer(this.shape,this.dtype,t)}bufferSync(){return Oa.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return Gn(this.shape,t,this.dtype==="complex64")}arraySync(){return Gn(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=uo().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(r=>Pa(r))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),uo().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=uo().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Pa(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await uo().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),uo().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Oa.print(this,t)}clone(){return this.throwIfDisposed(),Oa.clone(this)}toString(t=!1){let e=this.dataSync();return Tg(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Oa.cast(this,t)}variable(t=!0,e,r){return this.throwIfDisposed(),uo().makeVariable(this,t,e,r)}};Object.defineProperty(At,Symbol.hasInstance,{value:o=>!!o&&o.data!=null&&o.dataSync!=null&&o.throwIfDisposed!=null});function Sf(){return kc("Tensor",()=>At)}Sf();var Io=class extends At{constructor(t,e,r,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=r}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Se(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);uo().disposeTensor(this),this.dataId=t.dataId,uo().incRef(this,null)}dispose(){uo().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Io,Symbol.hasInstance,{value:o=>o instanceof At&&o.assign!=null&&o.assign instanceof Function});var Rf={};de(Rf,{assertTypesMatch:()=>Ef,getTensorsInContainer:()=>Uc,isTensorInList:()=>ZN,makeTypesMatch:()=>ft});var Wl;(function(o){o.R0="R0",o.R1="R1",o.R2="R2",o.R3="R3",o.R4="R4",o.R5="R5",o.R6="R6"})(Wl||(Wl={}));var Tf;(function(o){o.float32="float32",o.int32="int32",o.bool="int32",o.complex64="complex64"})(Tf||(Tf={}));var kf;(function(o){o.float32="float32",o.int32="int32",o.bool="bool",o.complex64="complex64"})(kf||(kf={}));var $f;(function(o){o.float32="float32",o.int32="float32",o.bool="float32",o.complex64="complex64"})($f||($f={}));var Nf;(function(o){o.float32="complex64",o.int32="complex64",o.bool="complex64",o.complex64="complex64"})(Nf||(Nf={}));var YN={float32:$f,int32:Tf,bool:kf,complex64:Nf};function jt(o,t){if(o==="string"||t==="string"){if(o==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${o} with ${t}`)}return YN[o][t]}function gn(o){return jt(o,"int32")}function Gl(o){return o!=null&&typeof o=="object"&&"texture"in o&&o.texture instanceof WebGLTexture}function Ul(o){return typeof GPUBuffer!="undefined"&&o!=null&&typeof o=="object"&&"buffer"in o&&o.buffer instanceof GPUBuffer}function ft(o,t){if(o.dtype===t.dtype)return[o,t];let e=jt(o.dtype,t.dtype);return[o.cast(e),t.cast(e)]}function Ef(o,t){k(o.dtype===t.dtype,()=>`The dtypes of the first(${o.dtype}) and second(${t.dtype}) input must match`)}function ZN(o,t){return t.some(e=>e.id===o.id)}function Uc(o){let t=[];return Rg(o,t,new Set),t}function Rg(o,t,e){if(o==null)return;if(o instanceof At){t.push(o);return}if(!QN(o))return;let r=o;for(let n in r){let s=r[n];e.has(s)||(e.add(s),Rg(s,t,e))}}function QN(o){return Array.isArray(o)||typeof o=="object"}function Af(o){return o.kernelName!=null}var zl=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},zc=class o{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new zl}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let r=t[e];if(await this.initializeBackend(r).success){await this.setBackend(r);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,r=1){return t in this.registryFactory?(vo(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:r},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:r}=this.initializeBackend(t);if(!(r?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Bl(this.backendInstance),!0}setupRegisteredKernels(){Lc(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Lc(t).forEach(r=>{r.disposeFunc!=null&&r.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let r=e.factory();if(r&&!(r instanceof yo)&&typeof r.then=="function"){let n=++this.pendingBackendInitId,s=r.then(i=>n<this.pendingBackendInitId?!1:(this.registry[t]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,vo(`Initialization of backend ${t} failed`),vo(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=r,{success:!0,asyncInit:!1}}catch(r){return vo(`Initialization of backend ${t} failed`),vo(r.stack||r.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let r=t[e],{success:n,asyncInit:s}=this.initializeBackend(r);if(s||n)return{name:r,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let r=this.state.tensorInfo.get(e),n=r.backend,s=this.readSync(e),i=n.refCount(e);n.disposeData(e,!0),r.backend=t,t.move(e,s,r.shape,r.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let r=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");r=t}let n;return this.scopedRun(()=>this.startScope(r),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,r){t();try{let n=r();return e(),n}catch(n){throw e(),n}}nextTensorId(){return o.nextTensorId++}nextVariableId(){return o.nextVariableId++}clone(t){let e=T.runKernel(qo,{x:t}),r={x:t},n=i=>({x:()=>{let a="float32",c={x:i},l={dtype:a};return T.runKernel(Ko,c,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,r,[e],n,s,{}),e}runKernel(t,e,r){if(this.backendName==null&&this.backend,!(_i(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:r})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,r){let n=this.backend.numDataIds(),s=0;r.forEach(c=>{s+=c.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-e-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${t}'`)}runKernelFunc(t){let e,r=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let c,l=Af(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Af(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=_i(d,this.backendName);k(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),a=()=>{let C=this.backend.numDataIds();c=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let w=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,C,w);let I=w.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(n){let $=this.getTensorsForGradient(d,g,I);r=this.saveTensorsForBackwardMode($)}return I}}else{let{forwardFunc:d}=t,g=h=>{n&&(r=h.map(x=>this.keep(this.clone(x))))};a=()=>{let h=this.backend.numDataIds();c=this.tidy(()=>d(this.backend,g));let x=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,h,x),x}}let{inputs:u,attrs:p}=t,m=Af(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=a():(f=this.profiler.profileKernel(l,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,u,e,m,r,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(c)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(r=>this.keep(this.clone(r)))}getTensorsForGradient(t,e,r){let n=Pl(t);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?(k(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(e).map(l=>e[l])):a=s.map(l=>e[l]);let c=r.filter((l,u)=>i[u]);return a.concat(c)}return[]}makeTensor(t,e,r,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");r=r||"float32",n=n||this.backend;let s=t;r==="string"&&ao(t[0])&&(s=t.map(c=>hn(c)));let i=n.write(s,e,r),a=new At(e,r,i,this.nextTensorId());if(this.trackTensor(a,n),r==="string"){let c=this.state.tensorInfo.get(i),l=df(s);this.state.numBytes+=l-c.bytes,c.bytes=l}return a}makeTensorFromDataId(t,e,r,n){r=r||"float32";let s={dataId:t,shape:e,dtype:r};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:r,shape:n,dtype:s}=t,i=new At(n,s,r,this.nextTensorId());return this.trackTensor(i,e),i}makeVariable(t,e=!0,r,n){r=r||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Io(t,e,r,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let r=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(r=t.size*ga(t.dtype)),this.state.numBytes+=r,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:r})),t instanceof Io||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let r=t.size*ga(t.dtype);this.state.numBytes-=r}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,r=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-r;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,r,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:r,saved:s},c=Pl(t);c!=null&&(n=c.gradFunc),n!=null&&(a.gradient=l=>(l=l.map((u,p)=>{if(u==null){let m=r[p],f=ba(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(l.length>1?l:l[0],s,i))),this.state.activeTape.push(a)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Uc(t),r=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!r.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,r,n=!1){if(k(e.length>0,()=>"gradients() received an empty list of xs."),r!=null&&r.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${r.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));k(s instanceof At,()=>"The result y returned by f() must be a tensor.");let i=vg(this.state.activeTape,e,s);if(!n&&i.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=r==null?JN(s.shape):r,Ig(a,i,l=>this.tidy(l),tE);let c=e.map(l=>a[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let u of l.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(t){return k(Co(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{k(e.every(a=>a instanceof At),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let r,n={};e.forEach((a,c)=>{n[c]=a});let s=(a,c)=>(r=t(...e,c),k(r.value instanceof At,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),k(Co(r.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),r.value),i=(a,c)=>{let l=r.gradFunc(a,c),u=Array.isArray(l)?l:[l];k(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),k(u.every(m=>m instanceof At),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Bi(),r=await this.backend.time(t);return r.wallMs=Bi()-e,r}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new zl;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};zc.nextTensorId=0;zc.nextVariableId=0;function JN(o){let t=Tc(dt(o),"float32");return T.makeTensor(t,o,"float32")}function Ff(){let o=gf();if(o._tfengine==null){let t=new ya(o);o._tfengine=new zc(t)}return ig(o._tfengine.ENV),$g(()=>o._tfengine),o._tfengine}var T=Ff();function tE(o,t){let e={a:o,b:t};return T.runKernel("Add",e)}var Yo={};de(Yo,{isBrowser:()=>_f,isMobile:()=>rE,mockIsMobile:()=>oE});function eE(){return typeof navigator!="undefined"&&navigator!=null}var Df;function oE(o){Df=o}function rE(o){if(Df!==void 0)return Df;if(o||eE()){if(o||(o=navigator),o.product==="ReactNative")return!0;let t=o.userAgent||o.vendor||(typeof window!="undefined"?window.opera:"");if(!t){let e=o;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function _f(){return typeof window!="undefined"&&window.document!=null||typeof WorkerGlobalScope!="undefined"}var $e=A();$e.registerFlag("DEBUG",()=>!1,o=>{o&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});$e.registerFlag("IS_BROWSER",()=>_f());$e.registerFlag("IS_NODE",()=>typeof process!="undefined"&&typeof process.versions!="undefined"&&typeof process.versions.node!="undefined");$e.registerFlag("IS_CHROME",()=>typeof navigator!="undefined"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));$e.registerFlag("IS_SAFARI",()=>typeof navigator!="undefined"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));$e.registerFlag("PROD",()=>!1);$e.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>$e.getBool("DEBUG"));$e.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);$e.registerFlag("IS_TEST",()=>!1);$e.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>$e.getBool("DEBUG"));$e.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);$e.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);$e.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function he(o,t){let e=o;if(Xt(o))return t==="string"?[]:[o.length];if(Gl(o)){let n=o.channels||"RGBA";return[o.height,o.width*n.length]}else if(Ul(o))return[o.buffer.size/(t==null?4:ga(t))];if(!Array.isArray(o))return[];let r=[];for(;Array.isArray(e)||Xt(e)&&t!=="string";)r.push(e.length),e=e[0];return Array.isArray(o)&&A().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Fg(o,r,[]),r}function Fg(o,t,e){if(e=e||[],!Array.isArray(o)&&!Xt(o)){k(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}k(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${o.length} elements`),k(o.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${o.length} elements`);let r=t.slice(1);for(let n=0;n<o.length;++n)Fg(o[n],r,e.concat(n))}function Ag(o,t,e,r){if(o!=="string_or_numeric"){if(o==null)throw new Error("Expected dtype cannot be null.");if(o!=="numeric"&&o!==t||o==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${r}' must be ${o} tensor, but got ${t} tensor`)}}function y(o,t,e,r="numeric"){if(o instanceof Sf())return Ag(r,o.dtype,t,e),o;let n=xr(o);if(n!=="string"&&["bool","int32","float32"].indexOf(r)>=0&&(n=r),Ag(r,n,t,e),o==null||!Xt(o)&&!Array.isArray(o)&&typeof o!="number"&&typeof o!="boolean"&&typeof o!="string"){let c=o==null?"null":o.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${c}'`)}let s=he(o,n);!Xt(o)&&!Array.isArray(o)&&(o=[o]);let a=n!=="string"?_a(o,n):lo(o,[],!0);return T.makeTensor(a,s,n)}function Zo(o,t,e,r="numeric"){if(!Array.isArray(o))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return o.map((s,i)=>y(s,`${t}[${i}]`,e,r))}var Pf="__op";function v(o){let t=Object.keys(o);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],r=o[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Pf;let n=(...s)=>{T.startScope(e);try{let i=r(...s);return zn(i)&&console.error("Cannot return a Promise inside of tidy."),T.endScope(i),i}catch(i){throw T.endScope(null),i}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function nE(o,t){let e=y(o,"real","complex"),r=y(t,"imag","complex");Dt(e.shape,r.shape,`real and imag shapes, ${e.shape} and ${r.shape}, must match in call to tf.complex().`);let n={real:e,imag:r};return T.runKernel(es,n)}var Ne=v({complex_:nE});function ke(o,t,e,r){if(r==null)r=xr(o);else if(r==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Ul(o)||Gl(o)){if(r!=="float32"&&r!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${r}.`);return T.backend.createTensorFromGPUData(o,t||e,r)}if(!Xt(o)&&!Array.isArray(o)&&typeof o!="number"&&typeof o!="boolean"&&typeof o!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Mt(t);let n=dt(t),s=dt(e);k(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<e.length;++i){let a=e[i],c=i===e.length-1?a!==dt(t.slice(i)):!0;k(e[i]===t[i]||!c,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Xt(o)&&!Array.isArray(o)&&(o=[o]),t=t||e,o=r!=="string"?_a(o,r):lo(o,[],!0),T.makeTensor(o,t,r)}function So(o,t,e){let r=he(o,e);return ke(o,t,r,e)}var Qo={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var ge=class o{static join(t){return new o(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(r=>Xt(r)?r.buffer:r),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let r=0;r<t.length;r++){let n=t[r];r!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let r=this.findShardForByte(t);if(r===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let c=r;c<this.shards.length;c++){let l=this.shards[c],p=t+a-l.start,m=a,d=Math.min(e,l.end)-l.start,g=new Uint8Array(l.buffer,p,d-p);if(i.set(g,m),a+=g.length,e<l.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let r=sE(this.shards,e);return r===-1?-1:(this.previousShardIndex=r,this.previousShardIndex)}};function sE(o,t){let e=0,r=o.length;for(;e<=r;){let n=Math.floor((r-e)/2)+e,s=t(o[n]);if(s===0)return n;s<0?r=n:e=n+1}return-1}function iE(){A().set("PROD",!0)}function aE(){A().set("DEBUG",!0)}function cE(){A().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function Dg(o){A().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(o+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Eg(Dg);function lE(){T.disposeVariables()}function ze(){return T}function uE(){return T.memory()}function pE(o){return T.profile(o)}function Et(o,t){return T.tidy(o,t)}function Qt(o){Uc(o).forEach(e=>e.dispose())}function Of(o){return T.keep(o)}function mE(o){return T.time(o)}function Hl(o){return T.setBackend(o)}function Mf(){return T.ready()}function Lf(){return T.backendName}function fE(o){T.removeBackend(o)}function dE(o){return T.findBackend(o)}function hE(o){return T.findBackendFactory(o)}function Hc(o,t,e=1){return T.registerBackend(o,t,e)}function Bf(){return T.backend}function gE(o,t){A().setPlatform(o,t)}var xn=4;async function Og(o,t){let e=[],r=[],n=Array.isArray(o)?o.map(i=>i.name):Object.keys(o);for(let i=0;i<n.length;++i){let a=n[i],c=Array.isArray(o)?o[i].tensor:o[a];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${a}': ${c.dtype}`);let l={name:a,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){let u=new Promise(async p=>{let m=await c.bytes(),f=m.reduce((h,x)=>h+x.length,0)+xn*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],C=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(C,g),g+=xn,d.set(x,g),g+=x.length}p(d)});r.push(u)}else r.push(c.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(r);return{data:yE(s),specs:e}}function Kl(o,t){let e=new ge(o),r={},n=0;for(let s of t){let i=xE(s,(a,c)=>e.slice(n+a,n+c));r[s.name]=Mg(s,e.slice(n,n+i)),n+=i}return r}function xE(o,t){let e=dt(o.shape),r;if("quantization"in o){let n=o.quantization;r=Qo[n.dtype]}else if(o.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=xn+new Uint32Array(t(n,n+xn))[0];return n}else r=Qo[o.dtype];return e*r}async function bE(o,t){let e=dt(o.shape),r;if("quantization"in o){let n=o.quantization;r=Qo[n.dtype]}else if(o.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=xn+new Uint32Array(await t(n,n+xn))[0];return n}else r=Qo[o.dtype];return e*r}function Mg(o,t){let e=o.name,r=o.dtype,n=o.shape,s=dt(n),i,a=0;if("quantization"in o){let c=o.quantization;if(c.dtype==="uint8"||c.dtype==="uint16"){if(!("min"in c&&"scale"in c))throw new Error(`Weight ${o.name} with quantization ${c.dtype} doesn't have corresponding metadata min and scale.`)}else if(c.dtype==="float16"){if(r!=="float32")throw new Error(`Weight ${o.name} is quantized with ${c.dtype} which only supports weights of type float32 not ${r}.`)}else throw new Error(`Weight ${o.name} has unknown quantization dtype ${c.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let l=Qo[c.dtype],u=c.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(r==="float32")if(c.dtype==="uint8"||c.dtype==="uint16"){i=new Float32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];i[p]=m*c.scale+c.min}}else if(c.dtype==="float16")i=IE()(u);else throw new Error(`Unsupported quantization type ${c.dtype} for weight type float32.`);else if(r==="int32"){if(c.dtype!=="uint8"&&c.dtype!=="uint16")throw new Error(`Unsupported quantization type ${c.dtype} for weight type int32.`);i=new Int32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];i[p]=Math.round(m*c.scale+c.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${r}`);a+=s*l}else if(r==="string"){let c=dt(o.shape);i=[];for(let l=0;l<c;l++){let u=new Uint32Array(t.slice(a,a+xn))[0];a+=xn;let p=new Uint8Array(t.slice(a,a+u));i.push(p),a+=u}}else{let c=Qo[r];if(r==="float32")i=new Float32Array(t);else if(r==="int32")i=new Int32Array(t);else if(r==="bool")i=new Uint8Array(t);else if(r==="complex64"){i=new Float32Array(t);let l=new Float32Array(i.length/2),u=new Float32Array(i.length/2);for(let d=0;d<l.length;d++)l[d]=i[d*2],u[d]=i[d*2+1];let p=So(l,n,"float32"),m=So(u,n,"float32"),f=Ne(p,m);return p.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${e}': ${r}`);a+=s*c}return So(i,n,r)}async function _g(o,t,e){let r=new Uint8Array(t);for(;r.byteLength<e;){let{done:n,value:s}=await o.read();if(n&&s==null){let a=e-r.byteLength;throw new Error(`Reader is done but ${a} bytes are still expected`)}let i=new Uint8Array(r.length+s.byteLength);i.set(r,0),i.set(new Uint8Array(s),r.length),r=i}return r.buffer}async function Lg(o,t){let e={},r=o.getReader(),n=new ArrayBuffer(0);for(let s of t){let i=await bE(s,async(l,u)=>(n=await _g(r,n,u),n.slice(l,u)));n=await _g(r,n,i);let a=n.slice(0,i);n=n.slice(i);let c=Mg(s,a);if(e[s.name]=c,Lf()==="webgpu"){let l=Bf();"uploadToGPU"in l&&dt(c.shape)>=A().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&l.uploadToGPU(c.dataId)}}return e}function yE(o){if(o===null)throw new Error(`Invalid input value: ${JSON.stringify(o)}`);let t=0,e=[];o.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let r=new Uint8Array(t),n=0;return e.forEach(s=>{r.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),r.buffer}var Vf=typeof Buffer!="undefined"&&(typeof Blob=="undefined"||typeof atob=="undefined"||typeof btoa=="undefined");function Pg(o){return Vf?Buffer.byteLength(o,"utf8"):new Blob([o]).size}function Bg(o){if(Vf)return Buffer.from(o).toString("base64");let t=new Uint8Array(o),e="";for(let r=0,n=t.length;r<n;r++)e+=String.fromCharCode(t[r]);return btoa(e)}function Vg(o){if(Vf){let r=Buffer.from(o,"base64");return r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength)}let t=atob(o),e=new Uint8Array(t.length);for(let r=0;r<t.length;++r)e.set([t.charCodeAt(r)],r);return e.buffer}function Wg(o){return ge.join(o)}function Wf(o){for(o=o.trim();o.endsWith("/");)o=o.slice(0,o.length-1);let e=o.split("/");return e[e.length-1]}function ql(o,t){let e={modelTopology:o.modelTopology,format:o.format,generatedBy:o.generatedBy,convertedBy:o.convertedBy,weightsManifest:t};return o.signature!=null&&(e.signature=o.signature),o.userDefinedMetadata!=null&&(e.userDefinedMetadata=o.userDefinedMetadata),o.modelInitializer!=null&&(e.modelInitializer=o.modelInitializer),o.initializerSignature!=null&&(e.initializerSignature=o.initializerSignature),o.trainingConfig!=null&&(e.trainingConfig=o.trainingConfig),e}function Gf(o,t,e){let r={modelTopology:o.modelTopology,format:o.format,generatedBy:o.generatedBy,convertedBy:o.convertedBy};if(o.trainingConfig!=null&&(r.trainingConfig=o.trainingConfig),o.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");r.weightSpecs=t,r.weightData=e}return o.signature!=null&&(r.signature=o.signature),o.userDefinedMetadata!=null&&(r.userDefinedMetadata=o.userDefinedMetadata),o.modelInitializer!=null&&(r.modelInitializer=o.modelInitializer),o.initializerSignature!=null&&(r.initializerSignature=o.initializerSignature),r}async function Ma(o,t){let e,r;return o.weightsManifest!=null&&([e,r]=await t(o.weightsManifest)),Gf(o,e,r)}function To(o){if(o.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:o.modelTopology==null?0:Pg(JSON.stringify(o.modelTopology)),weightSpecsBytes:o.weightSpecs==null?0:Pg(JSON.stringify(o.weightSpecs)),weightDataBytes:o.weightData==null?0:new ge(o.weightData).byteLength}}function Kc(o){let t=[];for(let e of o)t.push(...e.weights);return t}function CE(){let o=e=>{let r=e<<13,n=0;for(;(r&8388608)===0;)n-=8388608,r<<=1;return r&=-8388609,n+=947912704,r|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=o(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function wE(){let o=new Uint32Array(64);o[0]=0,o[31]=1199570944,o[32]=2147483648,o[63]=3347054592;for(let t=1;t<31;t++)o[t]=t<<23;for(let t=33;t<63;t++)o[t]=2147483648+(t-32<<23);return o}function vE(){let o=new Uint32Array(64);for(let t=0;t<64;t++)o[t]=1024;return o[0]=o[32]=0,o}function IE(){let o=CE(),t=wE(),e=vE();return r=>{let n=new ArrayBuffer(4*r.length),s=new Uint32Array(n);for(let i=0;i<r.length;i++){let a=r[i],c=o[e[a>>10]+(a&1023)]+t[a>>10];s[i]=c}return new Float32Array(n)}}var ne=class o{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return o.instance==null&&(o.instance=new o),o.instance}static registerSaveRouter(t){o.getInstance().saveRouters.push(t)}static registerLoadRouter(t){o.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return o.getHandlers(t,"save")}static getLoadHandlers(t,e){return o.getHandlers(t,"load",e)}static getHandlers(t,e,r){let n=[];return(e==="load"?o.getInstance().loadRouters:o.getInstance().saveRouters).forEach(i=>{let a=i(t,r);a!==null&&n.push(a)}),n}},Gg=o=>ne.registerSaveRouter(o),Ug=o=>ne.registerLoadRouter(o),zg=o=>ne.getSaveHandlers(o),Hg=(o,t)=>ne.getLoadHandlers(o,t);var Uf="tensorflowjs",zf=1,Vi="models_store",bn="model_info_store";function Kg(){if(!A().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let o=typeof window=="undefined"?self:window,t=o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB||o.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function Hf(o){let t=o.result;t.createObjectStore(Vi,{keyPath:"modelPath"}),t.createObjectStore(bn,{keyPath:"modelPath"})}var ko=class{constructor(t){if(this.indexedDB=Kg(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((r,n)=>{let s=this.indexedDB.open(Uf,zf);s.onupgradeneeded=()=>Hf(s),s.onsuccess=()=>{let i=s.result;if(e==null){let a=i.transaction(Vi,"readonly"),l=a.objectStore(Vi).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));r(l.result.modelArtifacts)},l.onerror=u=>(i.close(),n(l.error)),a.oncomplete=()=>i.close()}else{e.weightData=ge.join(e.weightData);let a=To(e),c=i.transaction(bn,"readwrite"),l=c.objectStore(bn),u;try{u=l.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(m){return n(m)}let p;u.onsuccess=()=>{p=i.transaction(Vi,"readwrite");let m=p.objectStore(Vi),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:a})}catch(d){return n(d)}f.onsuccess=()=>r({modelArtifactsInfo:a}),f.onerror=d=>{l=c.objectStore(bn);let g=l.delete(this.modelPath);g.onsuccess=()=>(i.close(),n(f.error)),g.onerror=h=>(i.close(),n(f.error))}},u.onerror=m=>(i.close(),n(u.error)),c.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};ko.URL_SCHEME="indexeddb://";var qg=o=>A().getBool("IS_BROWSER")&&!Array.isArray(o)&&o.startsWith(ko.URL_SCHEME)?SE(o.slice(ko.URL_SCHEME.length)):null;ne.registerSaveRouter(qg);ne.registerLoadRouter(qg);function SE(o){return new ko(o)}function TE(o){return o.startsWith(ko.URL_SCHEME)?o.slice(ko.URL_SCHEME.length):o}var Xl=class{constructor(){this.indexedDB=Kg()}async listModels(){return new Promise((t,e)=>{let r=this.indexedDB.open(Uf,zf);r.onupgradeneeded=()=>Hf(r),r.onsuccess=()=>{let n=r.result,s=n.transaction(bn,"readonly"),a=s.objectStore(bn).getAll();a.onsuccess=()=>{let c={};for(let l of a.result)c[l.modelPath]=l.modelArtifactsInfo;t(c)},a.onerror=c=>(n.close(),e(a.error)),s.oncomplete=()=>n.close()},r.onerror=n=>e(r.error)})}async removeModel(t){return t=TE(t),new Promise((e,r)=>{let n=this.indexedDB.open(Uf,zf);n.onupgradeneeded=()=>Hf(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(bn,"readwrite"),a=i.objectStore(bn),c=a.get(t),l;c.onsuccess=()=>{if(c.result==null)return s.close(),r(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=a.delete(t),p=()=>{l=s.transaction(Vi,"readwrite");let f=l.objectStore(Vi).delete(t);f.onsuccess=()=>e(c.result.modelArtifactsInfo),f.onerror=d=>r(c.error)};u.onsuccess=p,u.onerror=m=>(p(),s.close(),r(c.error))}},c.onerror=u=>(s.close(),r(c.error)),i.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>r(n.error)})}};var Jo="/",La="tensorflowjs_models",Xg="info",kE="model_topology",$E="weight_specs",NE="weight_data",EE="model_metadata";function jg(o){return{info:[La,o,Xg].join(Jo),topology:[La,o,kE].join(Jo),weightSpecs:[La,o,$E].join(Jo),weightData:[La,o,NE].join(Jo),modelMetadata:[La,o,EE].join(Jo)}}function Yg(o){for(let t of Object.values(o))window.localStorage.removeItem(t)}function RE(o){let t=o.split(Jo);if(t.length<3)throw new Error(`Invalid key format: ${o}`);return t.slice(1,t.length-1).join(Jo)}function AE(o){return o.startsWith($o.URL_SCHEME)?o.slice($o.URL_SCHEME.length):o}var $o=class{constructor(t){if(!A().getBool("IS_BROWSER")||typeof window=="undefined"||typeof window.localStorage=="undefined")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=jg(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),r=JSON.stringify(t.weightSpecs),n=To(t),s=ge.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,r),this.LS.setItem(this.keys.weightData,Bg(s));let i={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw Yg(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},r=JSON.parse(this.LS.getItem(this.keys.topology));if(r==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=r;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);e.format=a.format,e.generatedBy=a.generatedBy,e.convertedBy=a.convertedBy,a.signature!=null&&(e.signature=a.signature),a.userDefinedMetadata!=null&&(e.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(e.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(e.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(e.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=Vg(i),e}};$o.URL_SCHEME="localstorage://";var Zg=o=>A().getBool("IS_BROWSER")&&!Array.isArray(o)&&o.startsWith($o.URL_SCHEME)?FE(o.slice($o.URL_SCHEME.length)):null;ne.registerSaveRouter(Zg);ne.registerLoadRouter(Zg);function FE(o){return new $o(o)}var jl=class{constructor(){k(A().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),k(typeof window=="undefined"||typeof window.localStorage!="undefined",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=La+Jo,r=Jo+Xg;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(r)){let i=RE(s);t[i]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=AE(t);let e=jg(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let r=JSON.parse(this.LS.getItem(e.info));return Yg(e),r}};var Ba="://",po=class o{constructor(){this.managers={}}static getInstance(){return o.instance==null&&(o.instance=new o),o.instance}static registerManager(t,e){k(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Ba)&&(t=t.slice(0,t.indexOf(Ba))),k(t.length>0,()=>"scheme must not be an empty string.");let r=o.getInstance();k(r.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),r.managers[t]=e}static getManager(t){let e=o.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(o.getInstance().managers)}};function Yl(o){if(o.indexOf(Ba)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${po.getSchemes().join(",")}`);return{scheme:o.split(Ba)[0],path:o.split(Ba)[1]}}async function Qg(o,t,e=!1){k(o!==t,()=>`Old path and new path are the same: '${o}'`);let r=ne.getLoadHandlers(o);k(r.length>0,()=>`Copying failed because no load handler is found for source URL ${o}.`),k(r.length<2,()=>`Copying failed because more than one (${r.length}) load handlers for source URL ${o}.`);let n=r[0],s=ne.getSaveHandlers(t);k(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),k(s.length<2,()=>`Copying failed because more than one (${r.length}) save handlers for destination URL ${t}.`);let i=s[0],a=Yl(o).scheme,c=Yl(o).path,l=a===Yl(o).scheme,u=await n.load();e&&l&&await po.getManager(a).removeModel(c);let p=await i.save(u);return e&&!l&&await po.getManager(a).removeModel(c),p.modelArtifactsInfo}async function Jg(){let o=po.getSchemes(),t={};for(let e of o){let r=await po.getManager(e).listModels();for(let n in r){let s=e+Ba+n;t[s]=r[n]}}return t}async function tx(o){let t=Yl(o);return po.getManager(t.scheme).removeModel(t.path)}async function ex(o,t){return Qg(o,t,!1)}async function ox(o,t){return Qg(o,t,!0)}var Kf=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window=="undefined"||!A().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",r=>{if(r.source===window&&r.data.name===this.messageName){r.stopPropagation();let n=this.functionRefs[r.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return Ol(t)}};if(A().get("IS_BROWSER")){A().setPlatform("browser",new Kf);try{po.registerManager($o.URL_SCHEME,new jl)}catch{}try{po.registerManager(ko.URL_SCHEME,new Xl)}catch{}}var DE={importFetch:()=>rx()},qf;var Xf=class{constructor(){this.util=nx(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return A().global.fetch!=null?A().global.fetch(t,e):(qf==null&&(qf=DE.importFetch()),qf(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};A().get("IS_NODE")&&!A().get("IS_BROWSER")&&A().setPlatform("node",new Xf);function et(o,t="float32",e){return t=t||"float32",Mt(o),new vt(o,t,e)}function _E(o,t){let e=y(o,"x","cast");if(!ff(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let r={x:e},n={dtype:t};return T.runKernel(Ko,r,n)}var xt=v({cast_:_E});function PE(o){let e={x:y(o,"x","clone","string_or_numeric")};return T.runKernel(qo,e)}var Qe=v({clone_:PE});function Zl(o,t=!1){console.log(o.toString(t))}Ff();var OE={buffer:et,cast:xt,clone:Qe,print:Zl};Ng(OE);function ME(o,t){let e=y(o,"a","add"),r=y(t,"b","add");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel("Add",n)}var nt=v({add_:ME});function LE(o,t){let e=y(o,"a","floorDiv"),r=y(t,"b","floorDiv");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel(Dr,n)}var Ql=v({floorDiv_:LE});function BE(o,t){let e=y(o,"a","div"),r=y(t,"b","div");if([e,r]=ft(e,r),e.dtype==="int32"&&r.dtype==="int32")return Ql(e,r);let n={a:e,b:r},s={};return T.runKernel(Er,n,s)}var Ct=v({div_:BE});function VE(o,t){let e=y(o,"a","mul"),r=y(t,"b","mul");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel(qr,n)}var K=v({mul_:VE});function WE(o){let t=y(o,"x","abs");if(t.dtype==="complex64"){let e={x:t};return T.runKernel(os,e)}else{let e={x:t};return T.runKernel("Abs",e)}}var ae=v({abs_:WE});function GE(o){let e={x:y(o,"x","acos")};return T.runKernel(br,e)}var sx=v({acos_:GE});function UE(o){let e={x:y(o,"x","acosh")};return T.runKernel(yr,e)}var ix=v({acosh_:UE});function zE(o){k(Array.isArray(o),()=>"The argument passed to tf.addN() must be a list of tensors"),k(o.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${o.length}`);let t=o.map((n,s)=>y(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Se(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let r=t;return T.runKernel(Kn,r)}var ax=v({addN_:zE});function HE(o,t=null,e=!1){let n={x:y(o,"x","all","bool")},s={axis:t,keepDims:e};return T.runKernel("All",n,s)}var cx=v({all_:HE});function KE(o,t=null,e=!1){let n={x:y(o,"x","any","bool")},s={axis:t,keepDims:e};return T.runKernel("Any",n,s)}var lx=v({any_:KE});function qE(o,t=0){let r={x:y(o,"x","argMax")},n={axis:t};return T.runKernel(qn,r,n)}var ux=v({argMax_:qE});function XE(o,t=0){let r={x:y(o,"x","argMin")},n={axis:t};return T.runKernel(Xn,r,n)}var px=v({argMin_:XE});function jE(o){let e={x:y(o,"x","asin")};return T.runKernel(Cr,e)}var mx=v({asin_:jE});function YE(o){let e={x:y(o,"x","asinh")};return T.runKernel(wr,e)}var fx=v({asinh_:YE});function ZE(o){let e={x:y(o,"x","atan")};return T.runKernel(vr,e)}var dx=v({atan_:ZE});function QE(o,t){let e=y(o,"a","atan2"),r=y(t,"b","atan2");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel(Sr,n)}var hx=v({atan2_:QE});function JE(o){let e={x:y(o,"x","atanh")};return T.runKernel(Ir,e)}var gx=v({atanh_:JE});function t2(o,t,e,r,n="NHWC",s){let i=o[3],a=[...t,i],c=bx(n);return Gi(o,a,e,s,r,null,null,c)}function Yf(o,t,e,r,n,s,i="channelsLast"){let[a,c]=qc(t),l;if(i==="channelsLast")l=[a,c,o[3],o[3]];else if(i==="channelsFirst")l=[a,c,o[1],o[1]];else throw new Error(`Unknown dataFormat ${i}`);return Gi(o,l,e,r,n,s,!1,i)}function e2(o,t,e,r,n,s,i="NDHWC"){let[a,c,l]=jf(t),u,p;if(i==="NDHWC")p="channelsLast",u=[a,c,l,o[4],o[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,c,l,o[1],o[1]];else throw new Error(`Unknown dataFormat ${i}`);return xx(o,u,e,r,n,!1,p,s)}function Gi(o,t,e,r,n,s,i=!1,a="channelsLast"){let[c,l,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[c,l,u,p]=o;else if(a==="channelsFirst")[c,p,l,u]=o;else throw new Error(`Unknown dataFormat ${a}`);let[m,f,,d]=t,[g,h]=qc(e),[x,C]=qc(r),w=Va(m,x),I=Va(f,C),{padInfo:$,outHeight:N,outWidth:E}=n2(n,l,u,g,h,w,I,s,a),R=i?d*p:d,F;return a==="channelsFirst"?F=[c,R,N,E]:a==="channelsLast"&&(F=[c,N,E,R]),{batchSize:c,dataFormat:a,inHeight:l,inWidth:u,inChannels:p,outHeight:N,outWidth:E,outChannels:R,padInfo:$,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:w,effectiveFilterWidth:I,dilationHeight:x,dilationWidth:C,inShape:o,outShape:F,filterShape:t}}function xx(o,t,e,r,n,s=!1,i="channelsLast",a){let[c,l,u,p,m]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[c,l,u,p,m]=o;else if(i==="channelsFirst")[c,m,l,u,p]=o;else throw new Error(`Unknown dataFormat ${i}`);let[f,d,g,,h]=t,[x,C,w]=jf(e),[I,$,N]=jf(r),E=Va(f,I),R=Va(d,$),F=Va(g,N),{padInfo:D,outDepth:_,outHeight:O,outWidth:M}=s2(n,l,u,p,x,C,w,E,R,F,a),B=s?h*m:h,L;return i==="channelsFirst"?L=[c,B,_,O,M]:i==="channelsLast"&&(L=[c,_,O,M,B]),{batchSize:c,dataFormat:i,inDepth:l,inHeight:u,inWidth:p,inChannels:m,outDepth:_,outHeight:O,outWidth:M,outChannels:B,padInfo:D,strideDepth:x,strideHeight:C,strideWidth:w,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:E,effectiveFilterHeight:R,effectiveFilterWidth:F,dilationDepth:I,dilationHeight:$,dilationWidth:N,inShape:o,outShape:L,filterShape:t}}function o2(o,t,e,r,n){r==null&&(r=Zf(o,t,e));let s=o[0],i=o[1],a=Xc((s-t+2*r)/e+1,n),c=Xc((i-t+2*r)/e+1,n);return[a,c]}function r2(o,t,e,r,n,s){n==null&&(n=Zf(o,t[0],r[0]));let i=[0,0,0,e];for(let a=0;a<3;a++)o[a]+2*n>=t[a]&&(i[a]=Xc((o[a]-t[a]+2*n)/r[a]+1,s));return i}function Zf(o,t,e,r=1){let n=Va(t,r);return Math.floor((o[0]*(e-1)-e+n)/2)}function qc(o){return typeof o=="number"?[o,o,o]:o.length===2?[o[0],o[1],1]:o}function jf(o){return typeof o=="number"?[o,o,o]:o}function Va(o,t){return t<=1?o:o+(o-1)*(t-1)}function n2(o,t,e,r,n,s,i,a,c){let l,u,p;if(typeof o=="number"){l={top:o,bottom:o,left:o,right:o,type:o===0?"VALID":"NUMBER"};let f=o2([t,e],s,r,o,a);u=f[0],p=f[1]}else if(o==="same"){u=Math.ceil(t/r),p=Math.ceil(e/n);let m=Math.max(0,(u-1)*r+s-t),f=Math.max(0,(p-1)*n+i-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;l={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(o==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/r),p=Math.ceil((e-i+1)/n);else if(typeof o=="object"){let m=c==="channelsLast"?o[1][0]:o[2][0],f=c==="channelsLast"?o[1][1]:o[2][1],d=c==="channelsLast"?o[2][0]:o[3][0],g=c==="channelsLast"?o[2][1]:o[3][1];l={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},u=Xc((t-s+m+f)/r+1,a),p=Xc((e-i+d+g)/n+1,a)}else throw Error(`Unknown padding parameter: ${o}`);return{padInfo:l,outHeight:u,outWidth:p}}function s2(o,t,e,r,n,s,i,a,c,l,u){let p,m,f,d;if(o==="valid"&&(o=0),typeof o=="number"){p={top:o,bottom:o,left:o,right:o,front:o,back:o,type:o===0?"VALID":"NUMBER"};let h=r2([t,e,r,1],[a,c,l],1,[n,s,i],o,u);m=h[0],f=h[1],d=h[2]}else if(o==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(r/i);let g=(m-1)*n+a-t,h=(f-1)*s+c-e,x=(d-1)*i+l-r,C=Math.floor(g/2),w=g-C,I=Math.floor(h/2),$=h-I,N=Math.floor(x/2),E=x-N;p={top:I,bottom:$,left:N,right:E,front:C,back:w,type:"SAME"}}else throw Error(`Unknown padding parameter: ${o}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function Xc(o,t){if(!t)return Math.trunc(o);switch(t){case"round":return Math.round(o);case"ceil":return Math.ceil(o);case"floor":return Math.floor(o);default:throw new Error(`Unknown roundingMode ${t}`)}}function Wi(o){let[t,e,r]=qc(o);return t===1&&e===1&&r===1}function we(o,t){return Wi(o)||Wi(t)}function No(o){return qc(o).every(t=>t>0)}function bx(o){if(o==="NHWC")return"channelsLast";if(o==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${o}`)}function Jt(o,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${o}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")k(zo(t),()=>`Error in ${o}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(r=>{r.forEach(n=>{k(zo(n),()=>`Error in ${o}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${o}: Unknown padding parameter: ${t}`)}}function i2(o,t){let r={x:y(o,"x","reshape","string_or_numeric")},n={shape:t};return T.runKernel(ri,r,n)}var P=v({reshape_:i2});function a2(o,t,e,r,n){let s=y(o,"x","avgPool","float32"),i=1;k(we(e,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`);let a=s,c=!1;s.rank===3&&(c=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),k(a.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${a.rank}.`),Jt("avgPool",r,n);let l={x:a},u={filterSize:t,strides:e,pad:r,dimRoundingMode:n},p=T.runKernel(jn,l,u);return p=xt(p,s.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Jl=v({avgPool_:a2});function c2(o,t,e,r,n,s="NDHWC"){let i=y(o,"x","avgPool3d","float32"),a=i,c=!1;i.rank===4&&(c=!0,a=P(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(a.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${a.rank}.`),k(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),k(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),Jt("avgPool3d",r,n);let l={x:a},u={filterSize:t,strides:e,pad:r,dimRoundingMode:n,dataFormat:s},p=T.runKernel(Yn,l,u);return p=xt(p,a.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var yx=v({avgPool3d_:c2});function l2(o,t=0){k(o.length>=1,()=>"Pass at least one tensor to concat");let e=Zo(o,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Qe(e[0]);let r=e,n={axis:t};return T.runKernel(rs,r,n)}var Yt=v({concat_:l2});function u2(o,t,e=!1,r=!1){let n=y(o,"a","matMul"),s=y(t,"b","matMul");[n,s]=ft(n,s);let i={a:n,b:s},a={transposeA:e,transposeB:r};return T.runKernel(Zn,i,a)}var It=v({matMul_:u2});function p2(o){let e={x:y(o,"x","sigmoid","float32")};return T.runKernel(rn,e)}var Ro=v({sigmoid_:p2});function m2(o,t,e){let r=y(o,"x","slice","string_or_numeric");if(r.rank===0)throw new Error("Slicing scalar is not possible");let n={x:r},s={begin:t,size:e};return T.runKernel(pi,n,s)}var Tt=v({slice_:m2});function f2(o){let e={x:y(o,"x","tanh","float32")};return T.runKernel(ln,e)}var jc=v({tanh_:f2});function d2(o,t,e,r,n,s){let i=y(o,"forgetBias","basicLSTMCell"),a=y(t,"lstmKernel","basicLSTMCell"),c=y(e,"lstmBias","basicLSTMCell"),l=y(r,"data","basicLSTMCell"),u=y(n,"c","basicLSTMCell"),p=y(s,"h","basicLSTMCell"),m=Yt([l,p],1),f=It(m,a),d=nt(f,c),g=d.shape[0],h=d.shape[1]/4,x=[g,h],C=Tt(d,[0,0],x),w=Tt(d,[0,h],x),I=Tt(d,[0,h*2],x),$=Tt(d,[0,h*3],x),N=nt(K(Ro(C),jc(w)),K(u,Ro(nt(i,I)))),E=K(jc(N),Ro($));return[N,E]}var Cx=v({basicLSTMCell_:d2});function h2(o,t,e){let r=y(o,"x","batchToSpaceND"),n=t.reduce((a,c)=>a*c);k(r.rank>=1+t.length,()=>`input rank is ${r.rank} but should be > than blockShape.length ${t.length}`),k(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),k(r.shape[0]%n===0,()=>`input tensor batch is ${r.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:r},i={blockShape:t,crops:e};return T.runKernel(Qn,s,i)}var tu=v({batchToSpaceND_:h2});function wx(o){let t;return o.rank===0||o.rank===1?t=P(o,[1,1,1,o.size]):o.rank===2?t=P(o,[1,1,o.shape[0],o.shape[1]]):o.rank===3?t=P(o,[1,o.shape[0],o.shape[1],o.shape[2]]):t=o,t}function g2(o,t,e,r,n,s){s==null&&(s=.001);let i=y(o,"x","batchNorm"),a=y(t,"mean","batchNorm"),c=y(e,"variance","batchNorm"),l;n!=null&&(l=y(n,"scale","batchNorm"));let u;r!=null&&(u=y(r,"offset","batchNorm")),k(a.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),k(u==null||a.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),k(l==null||a.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:wx(i),scale:l,offset:u,mean:a,variance:c},f={varianceEpsilon:s},d=T.runKernel($s,m,f);return P(d,i.shape)}var yn=v({batchNorm_:g2});function x2(o,t,e,r,n,s){let i=y(o,"x","batchNorm"),a=y(t,"mean","batchNorm"),c=y(e,"variance","batchNorm"),l;n!=null&&(l=y(n,"scale","batchNorm"));let u;return r!=null&&(u=y(r,"offset","batchNorm")),k(i.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${i.rank}.`),k(a.rank===2||a.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${a.rank}.`),k(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),l!=null&&k(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),yn(i,a,c,u,l,s)}var vx=v({batchNorm2d_:x2});function b2(o,t,e,r,n,s){let i=y(o,"x","batchNorm"),a=y(t,"mean","batchNorm"),c=y(e,"variance","batchNorm"),l;n!=null&&(l=y(n,"scale","batchNorm"));let u;return r!=null&&(u=y(r,"offset","batchNorm")),k(i.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${i.rank}.`),k(a.rank===3||a.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${a.rank}.`),k(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),l!=null&&k(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),yn(i,a,c,u,l,s)}var Ix=v({batchNorm3d_:b2});function y2(o,t,e,r,n,s){let i=y(o,"x","batchNorm"),a=y(t,"mean","batchNorm"),c=y(e,"variance","batchNorm"),l;n!=null&&(l=y(n,"scale","batchNorm"));let u;return r!=null&&(u=y(r,"offset","batchNorm")),k(i.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${i.rank}.`),k(a.rank===4||a.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${a.rank}.`),k(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),l!=null&&k(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),yn(i,a,c,u,l,s)}var Sx=v({batchNorm4d_:y2});function C2(o,t,e){let r=y(o,"x","bincount"),n=y(t,"weights","bincount");k(r.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${r.dtype}`),k(e>=0,()=>`size must be non-negative, but got ${e}.`),k(n.size===r.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${r.shape}, weights shape: ${n.shape}.`);let s={x:r,weights:n},i={size:e};return T.runKernel(Jn,s,i)}var eu=v({bincount_:C2});function w2(o,t){let e=y(o,"x","bitwiseAnd"),r=y(t,"y","bitwiseAnd");if(!Se(e.shape,r.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${e.shape}, y: ${r.shape}`);if(e.dtype!=="int32"||r.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${e.dtype} and type of y: ${r.dtype}`);let n={a:e,b:r};return T.runKernel(Tr,n)}var Tx=v({bitwiseAnd_:w2});function v2(o,t){let e=y(o,"s0","broadcastArgs","int32"),r=y(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(r.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${r.rank}`);let n={s0:e,s1:r};return T.runKernel(ts,n)}var kx=v({broadcastArgs_:v2});function I2(o,t){let e=y(o,"broadcastTo","x"),r=e.shape;if(Mt(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=P(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${r}] cannot be broadcast to [${t}].`);if(s.map((l,u)=>l>1?u:-1).filter(l=>l>=0).length===0)return Qe(e);let a={x:e},c={reps:s};return T.runKernel(Xo,a,c)}var Cn=v({broadcastTo_:I2});function S2(o){let e={x:y(o,"x","ceil","float32")};return T.runKernel(kr,e)}var $x=v({ceil_:S2});function Ao(o,t,e){Mt(o),e=e||xr(t);let r={shape:o,value:t,dtype:e};return T.runKernel(Ts,{},r)}function T2(o,t,e){let r=y(o,"x","clipByValue");if(k(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Ao(r.shape,t,r.dtype);let n={x:r},s={clipValueMin:t,clipValueMax:e};return T.runKernel($r,n,s)}var Nx=v({clipByValue_:T2});function k2(o){return Yt(o,0)}var Ex=v({concat1d_:k2});function $2(o,t){return Yt(o,t)}var Rx=v({concat2d_:$2});function N2(o,t){return Yt(o,t)}var Ax=v({concat3d_:N2});function E2(o,t){return Yt(o,t)}var Fx=v({concat4d_:E2});function R2(o,t,e,r,n="NHWC",s=[1,1],i){let a=y(o,"x","conv2d","float32"),c=y(t,"filter","conv2d","float32"),l=a,u=!1;a.rank===3&&(u=!0,l=P(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),k(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),Jt("conv2d",r,i);let p=n==="NHWC"?l.shape[3]:l.shape[1];k(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),k(we(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),k(No(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),k(No(e),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:l,filter:c},f={strides:e,pad:r,dataFormat:n,dilations:s,dimRoundingMode:i},d=T.runKernel(ns,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var wn=v({conv2d_:R2});function A2(o,t,e,r,n="NWC",s=1,i){let a=y(o,"x","conv1d"),c=y(t,"filter","conv1d"),l=a,u=!1;a.rank===2&&(u=!0,l=P(a,[1,a.shape[0],a.shape[1]])),k(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),k(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),Jt("conv1d",r,i),k(l.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${c.shape[1]}.`),k(we(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),k(No(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),k(No(e),()=>"Error in conv1D: Stride should be larger than 0."),k(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=P(c,[1,c.shape[0],c.shape[1],c.shape[2]]),m=P(l,[l.shape[0],1,l.shape[1],l.shape[2]]),h=wn(m,p,[1,e],r,"NHWC",[1,s],i);return u?P(h,[h.shape[2],h.shape[3]]):P(h,[h.shape[0],h.shape[2],h.shape[3]])}var Dx=v({conv1d_:A2});function F2(o,t,e,r,n,s="NHWC",i){k(o.length===t.rank,()=>`Length of inShape (${o.length}) and rank of dy (${t.rank}) must match`);let a=o,c=t,l=!1;t.rank===3&&(l=!0,c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),a=[1,o[0],o[1],o[2]]),k(a.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${a.length}.`),k(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),k(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?a[3]:a[1],p=s==="NHWC"?c.shape[3]:c.shape[1];k(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),k(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),Jt("conv2dDerInput",n,i);let m={dy:c,filter:e},f={strides:r,pad:n,dataFormat:s,dimRoundingMode:i,inputShape:a},d=T.runKernel(is,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var ou=v({conv2DBackpropInput_:F2});function D2(o,t,e,r,n,s){let i=y(o,"x","conv2dTranspose"),a=y(t,"filter","conv2dTranspose");return ou(e,i,a,r,n,"NHWC",s)}var _x=v({conv2dTranspose_:D2});function _2(o,t,e,r,n="NDHWC",s=[1,1,1]){let i=y(o,"x","conv3d"),a=y(t,"filter","conv3d"),c=i,l=!1;i.rank===4&&(l=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),k(a.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${a.rank}.`),k(c.shape[4]===a.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${a.shape[3]}.`),k(we(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),k(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),k(No(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),k(No(e),()=>"Error in conv3D: Strides should be larger than 0.");let u={x:c,filter:a},p={strides:e,pad:r,dataFormat:n,dilations:s},m=T.runKernel(as,u,p);return l?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Px=v({conv3d_:_2});function P2(o,t,e,r,n){k(o.length===t.rank,()=>`Length of inShape (${o.length}) and rank of dy (${t.rank}) must match`);let s=o,i=t,a=!1;t.rank===4&&(a=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,o[0],o[1],o[2],o[3]]);let c=s[4],l=i.shape[4];k(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),k(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),k(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),k(c===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[3]}.`),k(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let u={dy:i,filter:e},p={pad:n,strides:r,inputShape:s},m=T.runKernel(cs,u,p);return a?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Ox=v({conv3DBackpropInput_:P2});function O2(o,t,e,r,n){let s=y(o,"x","conv3dTranspose"),i=y(t,"filter","conv3dTranspose");return Ox(e,s,i,r,n)}var Mx=v({conv3dTranspose_:O2});function M2(o){let e={x:y(o,"x","cos","float32")};return T.runKernel("Cos",e)}var Lx=v({cos_:M2});function L2(o){let e={x:y(o,"x","cosh","float32")};return T.runKernel(Nr,e)}var Bx=v({cosh_:L2});function B2(o,t=0,e=!1,r=!1){let s={x:y(o,"x","cumprod")},i={axis:t,exclusive:e,reverse:r};return T.runKernel(us,s,i)}var Vx=v({cumprod_:B2});function V2(o,t=0,e=!1,r=!1){let s={x:y(o,"x","cumsum")},i={axis:t,exclusive:e,reverse:r};return T.runKernel(ps,s,i)}var Wx=v({cumsum_:V2});function W2(o,t,e,r=!1){let n=y(o,"x","denseBincount"),s=y(t,"weights","denseBincount");k(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),k(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),k(e>=0,()=>`size must be non-negative, but got ${e}.`),k(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let i={x:n,weights:s},a={size:e,binaryOutput:r};return T.runKernel(fs,i,a)}var Gx=v({denseBincount_:W2});function G2(o,t,e="NHWC"){let r=y(o,"x","depthToSpace","float32"),n=e==="NHWC"?r.shape[1]:r.shape[2],s=e==="NHWC"?r.shape[2]:r.shape[3],i=e==="NHWC"?r.shape[3]:r.shape[1];k(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),k(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${r.shape}`),k(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${r.shape}`),k(i%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${i} for depthToSpace with input shape ${r.shape}`);let a={x:r},c={blockSize:t,dataFormat:e};return T.runKernel(ds,a,c)}var Ux=v({depthToSpace_:G2});function U2(o,t,e,r,n="NHWC",s=[1,1],i){let a=y(o,"x","depthwiseConv2d","float32"),c=y(t,"filter","depthwiseConv2d","float32"),l=a,u=!1;a.rank===3&&(u=!0,l=P(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),k(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let p=n==="NHWC"?l.shape[3]:l.shape[1];k(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),Jt("depthwiseConv2d",r,i);let m={x:l,filter:c},f={strides:e,pad:r,dataFormat:n,dilations:s,dimRoundingMode:i},d=T.runKernel(hs,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Wa=v({depthwiseConv2d_:U2});function z2(o){let e={x:y(o,"x","diag")};return T.runKernel(bs,e)}var zx=v({diag_:z2});function H2(o,t,e,r,n=[1,1],s="NHWC"){let i=y(o,"x","dilation2d"),a=y(t,"filter","dilation2d");k(i.rank===3||i.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${i.rank}.`),k(a.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${a.rank}.`),k(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=i,l=!1;i.rank===3&&(c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=!0),k(c.shape[3]===a.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${c.shape[3]} vs ${a.shape[2]}`);let u={x:c,filter:a},p={strides:e,pad:r,dilations:n},m=T.runKernel(ys,u,p);return l?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Hx=v({dilation2d_:H2});var mo={};de(mo,{assertAndGetBroadcastShape:()=>St,getBroadcastDims:()=>Kx,getReductionAxes:()=>ru});function Kx(o,t){let e=o.length,r=[];for(let n=0;n<e;n++){let s=e-1-n,i=o[s]||1;(t[t.length-1-n]||1)>1&&i===1&&r.unshift(s)}return r}function ru(o,t){let e=[];for(let r=0;r<t.length;r++){let n=o[o.length-r-1],s=t.length-r-1,i=t[s];(n==null||n===1&&i>1)&&e.unshift(s)}return e}function St(o,t){let e=Math.max(o.length,t.length),r=new Array(e);for(let n=0;n<e;n++){let s=o[o.length-n-1];s==null&&(s=1);let i=t[t.length-n-1];if(i==null&&(i=1),s===1)r[e-n-1]=i;else if(i===1)r[e-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${o} and ${t}.`;throw Error(a)}else r[e-n-1]=s}return r}function K2(o,t){let e=y(o,"a","equal","string_or_numeric"),r=y(t,"b","equal","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Rr,n)}var nu=v({equal_:K2});function q2(o,t,e){let r=y(t,"a","where"),n=y(e,"b","where"),s=y(o,"condition","where","bool"),i=St(St(s.shape,r.shape),n.shape),a=Cn(s,i),c=Cn(r,i),l=Cn(n,i),u={condition:a,t:c,e:l};return T.runKernel(ui,u)}var He=v({where_:q2});function X2(o){let e={x:y(o,"x","zerosLike")};return T.runKernel(Fi,e)}var ee=v({zerosLike_:X2});function j2(o,t){let e=y(o,"a","div"),r=y(t,"b","div");[e,r]=ft(e,r);let n=Ct(e,r),s=ee(n),i=nu(r,s);return He(i,s,n)}var qx=v({divNoNan_:j2});function Y2(o,t){let e=y(o,"t1","dot"),r=y(t,"t2","dot");k((e.rank===1||e.rank===2)&&(r.rank===1||r.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${r.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=r.rank===1?r.size:r.shape[0];if(k(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&r.rank===1){let i=P(e,[1,-1]),a=P(r,[-1,1]),c=It(i,a);return P(c,[])}else if(e.rank===1&&r.rank===2){let i=P(e,[1,-1]),a=P(r,[r.shape[0],r.shape[1]]),c=It(i,a);return P(c,[c.size])}else if(e.rank===2&&r.rank===1){let i=P(r,[-1,1]),a=It(e,i);return P(a,[a.size])}else{let i=P(r,[r.shape[0],r.shape[1]]);return It(e,i)}}var Xx=v({dot_:Y2});function Z2(o,...t){let e=t.map((n,s)=>y(n,`tensors${s}`,"einsum")),r={equation:o};return T.runKernel(Cs,e,r)}var vn=v({einsum_:Z2});function Q2(o){let e={x:y(o,"x","elu","float32")};return T.runKernel("Elu",e)}var su=v({elu_:Q2});function J2(o,t){let e=y(o,"x","ensureShape","string_or_numeric");if(!lf(e.shape,t))throw new Error(`EnsureShape: Shape of tensor ${e.shape} is not compatible with expected shape ${t}`);return o}var jx=v({ensureShape_:J2});function tR(o){let t=y(o,"x","erf");k(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=xt(t,"float32"));let e={x:t};return T.runKernel("Erf",e)}var Yx=v({erf_:tR});function Qf(o,t){for(let e=0;e<o.length;++e)if(o[o.length-e-1]!==t-1-e)return!1;return!0}function Zx(o,t,e){let r=o.length+t.length,n=[],s=0,i=0;for(let a=0;a<r;a++)e.indexOf(a)===-1?n.push(o[s++]):n.push(t[i++]);return n}function eR(o,t){let e=[],r=o.length;for(let s=0;s<r;s++)t.indexOf(s)===-1&&e.push(o[s]);let n=t.map(s=>o[s]);return[e,n]}function tr(o,t){let e=t.map(r=>1);return Zx(o,e,t)}function oR(o,t,e){k(Qf(t,e),()=>`${o} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function rR(o,t){if(Qf(o,t))return null;let e=[];for(let r=0;r<t;++r)o.indexOf(r)===-1&&e.push(r);return o.forEach(r=>e.push(r)),e}function nR(o){return o.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function sR(o,t){let e=[];for(let r=t-o;r<t;++r)e.push(r);return e}function aR(o,t=null,e=!1){let n={x:y(o,"x","max")},s={reductionIndices:t,keepDims:e};return T.runKernel("Max",n,s)}var Fo=v({max_:aR});function cR(o,t=null,e=!1){let n={x:y(o,"x","min")},s={axis:t,keepDims:e};return T.runKernel("Min",n,s)}var Yc=v({min_:cR});function lR(o,t){let e=y(o,"base","pow"),r=y(t,"exp","pow");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel("Pow",n)}var er=v({pow_:lR});function mt(o,t){if((Xt(o)&&t!=="string"||Array.isArray(o))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Xt(o)&&!(o instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return ke(o,[],[],t)}function uR(o){let e={x:y(o,"x","sqrt","float32")};return T.runKernel(sn,e)}var Ee=v({sqrt_:uR});function pR(o){let t=y(o,"x","square"),e={};return T.runKernel("Square",{x:t},e)}var ce=v({square_:pR});function mR(o,t=null,e=!1){let r=y(o,"x","sum");r.dtype==="bool"&&(r=xt(r,"int32"));let n={x:r},s={axis:t,keepDims:e};return T.runKernel("Sum",n,s)}var kt=v({sum_:mR});function fR(o,t="euclidean",e=null,r=!1){o=y(o,"x","norm");let n=Qx(o,t,e),s=n.shape;if(r){let i=gr(e,o.shape);s=tr(n.shape,i)}return P(n,s)}function Qx(o,t,e=null){if(o.rank===0)return ae(o);if(o.rank!==1&&e===null)return Qx(P(o,[-1]),t,e);if(o.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return kt(ae(o),e);if(t===1/0)return Fo(ae(o),e);if(t===-1/0)return Yc(ae(o),e);if(t==="euclidean"||t===2)return Ee(kt(er(ae(o),mt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Fo(kt(ae(o),e[0]),e[1]-1);if(t===1/0)return Fo(kt(ae(o),e[1]),e[0]);if(t===-1/0)return Yc(kt(ae(o),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Ee(kt(ce(o),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Ui=v({norm_:fR});function dR(o,t=null,e=!1){return Ui(o,"euclidean",t,e)}var Jx=v({euclideanNorm_:dR});function hR(o){let e={x:y(o,"x","exp")};return T.runKernel("Exp",e)}var Je=v({exp_:hR});function gR(o,t=0){let e=y(o,"x","expandDims","string_or_numeric");k(t<=e.rank,()=>"Axis must be <= rank of the tensor");let r={input:e},n={dim:t};return T.runKernel(Ss,r,n)}var fo=v({expandDims_:gR});function xR(o){let e={x:y(o,"x","expm1")};return T.runKernel(Ar,e)}var tb=v({expm1_:xR});function bR(o,t){let e=y(o,"x","tile","string_or_numeric");k(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let r={x:e},n={reps:t};return T.runKernel(Xo,r,n)}var In=v({tile_:bR});function yR(o,t,e,r="float32"){t==null&&(t=o);let n=et([o,t],r),s=o<=t?o:t;for(let a=0;a<s;++a)n.set(1,a,a);let i=P(n.toTensor(),[o,t]);if(e==null)return i;if(e.length===1)return In(fo(i,0),[e[0],1,1]);if(e.length===2)return In(fo(fo(i,0),0),[e[0],e[1],1,1]);if(e.length===3)return In(fo(fo(fo(i,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var iu=v({eye_:yR});function CR(o){let e={x:y(o,"x","floor","float32")};return T.runKernel(Fr,e)}var au=v({floor_:CR});function wR(o,t,e=0,r=0){let n=y(o,"x","gather"),s=y(t,"indices","gather","int32"),i={x:n,indices:s},a={axis:e,batchDims:r};return T.runKernel(Ns,i,a)}var cu=v({gather_:wR});function vR(o,t){let e=y(o,"a","greater","string_or_numeric"),r=y(t,"b","greater","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(_r,n)}var zi=v({greater_:vR});function IR(o,t){let e=y(o,"a","greaterEqual","string_or_numeric"),r=y(t,"b","greaterEqual","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Pr,n)}var lu=v({greaterEqual_:IR});function SR(o){let e={input:y(o,"input","imag")};return T.runKernel(As,e)}var Sn=v({imag_:SR});function TR(o){let e={x:y(o,"x","isFinite")};return T.runKernel(Or,e)}var eb=v({isFinite_:TR});function kR(o){let e={x:y(o,"x","isInf")};return T.runKernel(Mr,e)}var ob=v({isInf_:kR});function $R(o){let e={x:y(o,"x","isNaN")};return T.runKernel(Lr,e)}var rb=v({isNaN_:$R});function NR(o,t=.2){let r={x:y(o,"x","leakyRelu")},n={alpha:t};return T.runKernel(Fs,r,n)}var uu=v({leakyRelu_:NR});function ER(o,t){let e=y(o,"a","less","string_or_numeric"),r=y(t,"b","less","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Br,n)}var Zc=v({less_:ER});function RR(o,t){let e=y(o,"a","lessEqual","string_or_numeric"),r=y(t,"b","lessEqual","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Vr,n)}var Ga=v({lessEqual_:RR});function nb(o,t,e){if(e<=0)throw new Error("The number of values should be positive.");let r={start:o,stop:t,num:e};return T.runKernel(Ds,{},r)}function AR(o,t=5,e=1,r=1,n=.5){let s=y(o,"x","localResponseNormalization");k(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),k(zo(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let i=s,a=!1;s.rank===3&&(a=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let c={x:i},l={depthRadius:t,bias:e,alpha:r,beta:n},u=T.runKernel("LRN",c,l);return a?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var sb=v({localResponseNormalization_:AR});function FR(o){let e={x:y(o,"x","log","float32")};return T.runKernel("Log",e)}var or=v({log_:FR});function DR(o){let e={x:y(o,"x","log1p")};return T.runKernel(Wr,e)}var pu=v({log1p_:DR});function ib(o){return k(Co(o),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let r=y(t,"x","tf.grad","string_or_numeric"),n=e!=null?y(e,"dy","tf.grad"):null;return T.tidy(()=>{let{value:s,grads:i}=T.gradients(()=>o(r),[r],n);return n!=null&&Dt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),fu(i),i[0]})}}function ab(o){return k(Co(o),()=>"The f passed in grads(f) must be a function"),(t,e)=>{k(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let r=Zo(t,"args","tf.grads","string_or_numeric"),n=e!=null?y(e,"dy","tf.grads"):null;return T.tidy(()=>{let{value:s,grads:i}=T.gradients(()=>o(...r),r,n);return n!=null&&Dt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),fu(i),i})}}function cb(o){return k(Co(o),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{k(t instanceof At,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),k(e==null||e instanceof At,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:r,value:n}=T.gradients(()=>o(t),[t],e);return fu(r),{grad:r[0],value:n}}}function lb(o){return k(Co(o),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{k(Array.isArray(t)&&t.every(n=>n instanceof At),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),k(e==null||e instanceof At,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let r=T.gradients(()=>o(...t),t,e);return e!=null&&Dt(r.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),fu(r.grads),r}}function mu(o,t){k(Co(o),()=>"The f passed in variableGrads(f) must be a function"),k(t==null||Array.isArray(t)&&t.every(l=>l instanceof Io),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let l in T.registeredVariables)t.push(T.registeredVariables[l])}let r=e?t.filter(l=>!l.trainable):null,n=t.length;t=t.filter(l=>l.trainable),k(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=T.gradients(o,t,null,s);k(a.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),k(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let c={};return t.forEach((l,u)=>{a[u]!=null&&(c[l.name]=a[u])}),r!=null&&r.forEach(l=>c[l.name]=null),{value:i,grads:c}}function ve(o){return T.customGrad(o)}function fu(o){if(o.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function _R(o){let e={x:y(o,"x","neg")};return T.runKernel("Neg",e)}var xe=v({neg_:_R});function PR(o){let e={x:y(o,"x","softplus")};return T.runKernel(nn,e)}var du=v({softplus_:PR});function OR(o){let t=y(o,"x","logSigmoid");return ve(r=>({value:xe(du(xe(r))),gradFunc:i=>K(i,Ro(xe(r)))}))(t)}var ub=v({logSigmoid_:OR});function MR(o,t){let e=y(o,"a","sub"),r=y(t,"b","sub");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel("Sub",n)}var ct=v({sub_:MR});function LR(o,t=-1){let e=y(o,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return ve((n,s)=>{let a=Fo(n,t,!0),c=ct(n,a),l=ct(xt(c,"float32"),or(kt(Je(c),t,!0)));return s([l]),{value:l,gradFunc:(p,m)=>{let[f]=m,d=!0,g=Je(f);return ct(p,K(kt(p,t,d),g))}}})(e)}var pb=v({logSoftmax_:LR});function BR(o,t=null,e=!1){let r=y(o,"x","logSumExp"),n=gr(t,r.shape),s=Fo(r,n,!0),i=ct(r,s),a=Je(i),c=kt(a,n),l=or(c),u=nt(P(s,l.shape),l);if(e){let p=tr(u.shape,n);return P(u,p)}return u}var hu=v({logSumExp_:BR});function VR(o,t){let e=y(o,"a","logicalAnd","bool"),r=y(t,"b","logicalAnd","bool");St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Gr,n)}var Hi=v({logicalAnd_:VR});function WR(o){let e={x:y(o,"x","logicalNot","bool")};return T.runKernel(Ur,e)}var gu=v({logicalNot_:WR});function GR(o,t){let e=y(o,"a","logicalOr","bool"),r=y(t,"b","logicalOr","bool");St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(zr,n)}var xu=v({logicalOr_:GR});function UR(o,t){let e=y(o,"a","logicalXor","bool"),r=y(t,"b","logicalXor","bool");return St(e.shape,r.shape),Hi(xu(o,t),gu(Hi(o,t)))}var mb=v({logicalXor_:UR});var bu=2147483648;function zR(o,t,e="left"){let r=y(o,"sortedSequence","searchSorted"),n=y(t,"values","searchSorted"),s=r.shape[r.shape.length-1],i=n.shape[n.shape.length-1],a=P(r,[-1,s]),c=P(n,[-1,i]);if(a.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(a.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(dt(c.shape)>=bu)throw new Error(`values tensor size must less than ${bu}`);if(a.shape[1]>=bu)throw new Error(`trailing dim_size must less than ${bu} for int32 output type, was ${a.shape[1]}`);let l={sortedSequence:a,values:c},u={side:e};return T.runKernel(li,l,u)}var Qc=v({searchSorted_:zR});function fb(o,t){return Qc(o,t,"left")}function HR(o,t,e,r,n){let s=y(o,"x","maxPool"),i=1,a=s,c=!1;s.rank===3&&(c=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),k(a.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.rank}.`),k(we(e,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`),Jt("maxPool",r,n);let l={x:a},u={filterSize:t,strides:e,pad:r,dimRoundingMode:n},p=T.runKernel(Ps,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var yu=v({maxPool_:HR});function KR(o,t=[1,1,1],e,r,n,s="NDHWC"){let i=y(o,"x","maxPool3d"),a=i,c=!1;i.rank===4&&(c=!0,a=P(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(a.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${a.rank}.`),k(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("maxPool3d",r,n);let l={x:a},u={filterSize:t,strides:e,pad:r,dimRoundingMode:n,dataFormat:s},p=T.runKernel(Os,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var db=v({maxPool3d_:KR});function qR(o,t,e,r,n=!1){let i={x:y(o,"x","maxPoolWithArgmax")},a={filterSize:t,strides:e,pad:r,includeBatchInIndex:n},c=T.runKernel(Ms,i,a);return{result:c[0],indexes:c[1]}}var hb=v({maxPoolWithArgmax_:qR});function XR(o,t){let e=y(o,"a","maximum"),r=y(t,"b","maximum");[e,r]=ft(e,r),e.dtype==="bool"&&(e=xt(e,"int32"),r=xt(r,"int32")),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Hr,n)}var Cu=v({maximum_:XR});function jR(o,t=null,e=!1){let n={x:y(o,"x","mean")},s={axis:t,keepDims:e};return T.runKernel(Ls,n,s)}var Ki=v({mean_:jR});function Me(o,t="float32"){if(Mt(o),t==="complex64"){let r=Me(o,"float32"),n=Me(o,"float32");return Ne(r,n)}let e=ba(dt(o),t);return T.makeTensor(e,o,t)}function Do(o,t="float32"){if(Mt(o),t==="complex64"){let r=Do(o,"float32"),n=Me(o,"float32");return Ne(r,n)}let e=Tc(dt(o),t);return T.makeTensor(e,o,t)}function gb(o,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(o===void 0)return[];let r=y(o,"x","meshgrid",o instanceof At?o.dtype:"float32");if(t===void 0)return[r];let n=y(t,"y","meshgrid",t instanceof At?t.dtype:"float32"),s=dt(r.shape),i=dt(n.shape);return e==="xy"?(r=P(r,[1,-1]),n=P(n,[-1,1]),[It(Do([i,1],r.dtype),r),It(n,Do([1,s],n.dtype))]):(r=P(r,[-1,1]),n=P(n,[1,-1]),[It(r,Do([1,i],r.dtype)),It(Do([s,1],n.dtype),n)])}function YR(o,t){let e=y(o,"a","minimum"),r=y(t,"b","minimum");[e,r]=ft(e,r),e.dtype==="bool"&&(e=xt(e,"int32"),r=xt(r,"int32")),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Kr,n)}var qi=v({minimum_:YR});function ZR(o,t,e){k(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let r=y(o,"x","mirrorPad");if(r.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");k(t.length===r.rank,()=>`Padding doesn't match input. Must be ${r.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let a=0;a<r.rank;a++)k(t[a].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),k(t[a][0]>=0&&t[a][0]<=r.shape[a]-n&&t[a][1]>=0&&t[a][1]<=r.shape[a]-n,()=>`Padding in dimension ${a} cannot be greater than or equal to ${r.shape[a]-n} or less than 0 for input of shape ${r.shape}`);let s={paddings:t,mode:e},i={x:r};return T.runKernel(Bs,i,s)}var xb=v({mirrorPad_:ZR});function QR(o,t){let e=y(o,"a","mod"),r=y(t,"b","mod");[e,r]=ft(e,r);let n={a:e,b:r};return T.runKernel("Mod",n)}var bb=v({mod_:QR});function JR(o,t=null,e=!1){o=y(o,"x","moments");let r=gr(t,o.shape),n=Ki(o,r,e),s=n.shape;e||(s=tr(n.shape,r));let i=ce(ct(xt(o,"float32"),P(n,s))),a=Ki(i,r,e);return{mean:n,variance:a}}var yb=v({moments_:JR});function tA(o,t,e,r){let n=y(t,"data","multiRNNCell"),s=Zo(e,"c","multiRNNCell"),i=Zo(r,"h","multiRNNCell"),a=n,c=[];for(let p=0;p<o.length;p++){let m=o[p](a,s[p],i[p]);c.push(m[0]),c.push(m[1]),a=m[1]}let l=[],u=[];for(let p=0;p<c.length;p+=2)l.push(c[p]),u.push(c[p+1]);return[l,u]}var Cb=v({multiRNNCell_:tA});function eA(o,t,e,r=!1){let n=y(o,"logits","multinomial"),s=n.size,i=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(i>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${i}`);e=e||Math.random();let c={logits:i===1?P(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:r},u=T.runKernel(Ws,c,l);return i===1?P(u,[u.size]):u}var wb=v({multinomial_:eA});function oA(o,t){let e=y(o,"a","notEqual","string_or_numeric"),r=y(t,"b","notEqual","string_or_numeric");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r};return T.runKernel(Xr,n)}var wu=v({notEqual_:oA});function rA(o,t,e=1,r=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let i={indices:y(o,"indices","oneHot","int32")},a={dtype:n,depth:t,onValue:e,offValue:r};return T.runKernel(Ks,i,a)}var Jc=v({oneHot_:rA});function nA(o){let e={x:y(o,"x","onesLike")};return T.runKernel(Hs,e)}var vb=v({onesLike_:nA});function sA(o,t){let e=y(o,"v1","outerProduct"),r=y(t,"v2","outerProduct");k(e.rank===1&&r.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${r.rank}.`);let n=P(e,[-1,1]),s=P(r,[1,-1]);return It(n,s)}var Ib=v({outerProduct_:sA});function iA(o,t,e=0){let r=y(o,"x","pad");if(r.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:r};return T.runKernel(Xs,s,n)}var _o=v({pad_:iA});function aA(o,t,e=0){return k(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),_o(o,[t],e)}var Sb=v({pad1d_:aA});function cA(o,t,e=0){return k(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_o(o,t,e)}var Tb=v({pad2d_:cA});function lA(o,t,e=0){return k(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_o(o,t,e)}var kb=v({pad3d_:lA});function uA(o,t,e=0){return k(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),_o(o,t,e)}var $b=v({pad4d_:uA});function pA(o,t,e){let r=y(o,"x","spaceToBatchND");k(r.rank>=1+t.length,()=>`input rank ${r.rank} should be > than [blockShape] ${t.length}`),k(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),k(r.shape.reduce((i,a,c)=>c>0&&c<=t.length?i&&(a+e[c-1][0]+e[c-1][1])%t[c-1]===0:i,!0),()=>`input spatial dimensions ${r.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:r},s={blockShape:t,paddings:e};return T.runKernel(fi,n,s)}var vu=v({spaceToBatchND_:pA});function mA(o,t,e,r,n,s,i){n==null&&(n=[1,1]),s==null&&(s=1),r===0&&(r="valid");let a=y(o,"x","maxPool"),c=a,l=!1;a.rank===3&&(l=!0,c=P(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(we(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=Yf(c.shape,t,s,n,r),p=[u.dilationHeight,u.dilationWidth],m;r==="same"?m=dA([u.filterHeight,u.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,g]=fA([u.inHeight,u.inWidth],p,m),h=f?r:"valid",x=f?c:vu(c,p,d),w=(e==="avg"?()=>Jl(x,t,s,h,i):()=>yu(x,t,s,h,i))(),I=f?w:tu(w,p,g);return l?P(I,[I.shape[1],I.shape[2],I.shape[3]]):I}function fA(o,t,e){let r=e.map(u=>u[0]),n=e.map(u=>u[1]),s=o.concat(r,n),i=t.map((u,p)=>(u-s[p]%u)%u),a=n.map((u,p)=>u+i[p]),c=t.map((u,p)=>[r[p],a[p]]),l=t.map((u,p)=>[0,i[p]]);return[c,l]}function dA(o,t){let r=o.map((i,a)=>i+(i-1)*(t[a]-1)).map(i=>i-1),n=r.map(i=>Math.floor(i/2)),s=r.map((i,a)=>i-n[a]);return r.map((i,a)=>[n[a],s[a]])}var Nb=v({pool_:mA});function hA(o,t){let e=y(o,"x","prelu"),r=y(t,"alpha","prelu"),n={x:e,alpha:r};return T.runKernel(Ys,n)}var Iu=v({prelu_:hA});function gA(o,t=null,e=!1){let r=y(o,"x","prod");r.dtype==="bool"&&(r=xt(r,"int32"));let n={x:r},s={axis:t,keepDims:e};return T.runKernel(Zs,n,s)}var Eb=v({prod_:gA});function xA(o,t,e,r){let n=o.map((u,p)=>y(u,`tensors${p}`,"raggedGather","int32")),s=y(t,"paramsDenseValues","raggedGather"),i=y(e,"indices","raggedGather","int32"),a={paramsNestedSplits:n,paramsDenseValues:s,indices:i},c={outputRaggedRank:r},l=T.runKernel(Qs,a,c);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var Rb=v({raggedGather_:xA});function bA(o,t,e){let r=y(o,"starts","raggedRange"),n=y(t,"limits","raggedRange",r.dtype),s=y(e,"deltas","raggedRange",r.dtype),i={starts:r,limits:n,deltas:s},a=T.runKernel(Js,i);return{rtNestedSplits:a[0],rtDenseValues:a[1]}}var Ab=v({raggedRange_:bA});function yA(o,t,e,r,n){let s=y(o,"shape","raggedTensorToTensor","int32"),i=y(t,"values","raggedTensorToTensor"),a=y(e,"defaultValue","raggedTensorToTensor",i.dtype),c=r.map((p,m)=>y(p,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:i,defaultValue:a,rowPartitionTensors:c},u={rowPartitionTypes:n};return T.runKernel(ti,l,u)}var Fb=v({raggedTensorToTensor_:yA});function CA(o,t,e){Mt(o);let r=dt(o),n=null;if(e==null||e==="float32")n=new Float32Array(r);else if(e==="int32")n=new Int32Array(r);else if(e==="bool")n=new Uint8Array(r);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<r;s++)n[s]=t();return T.makeTensor(n,o,e)}var Db=v({rand_:CA});var $u=cf(sd());var ld={};de(ld,{TEST_EPSILON_FLOAT16:()=>Yb,createVideoElement:()=>_A,encodeStrings:()=>Zb,expectArrayBuffersEqual:()=>DA,expectArraysClose:()=>NA,expectArraysEqual:()=>RA,expectNumbersClose:()=>AA,expectPromiseToFail:()=>EA,expectValuesInRange:()=>FA,play:()=>PA,testEpsilon:()=>ad});var $A=.001,Yb=.1;function NA(o,t,e){return e==null&&(e=ad()),id(o,t,(r,n)=>cd(r,n,e))}function ad(){return T.backend.floatPrecision()===32?$A:Yb}function id(o,t,e){let r=!0;if((Xt(o)||Xt(t))&&(r=!1),Xt(o)&&Xt(t)&&(r=!0),r){let i=o.constructor.name,a=t.constructor.name;if(i!==a)throw new Error(`Arrays are of different type. Actual: ${i}. Expected: ${a}`)}if(Array.isArray(o)&&Array.isArray(t)){let i=he(o),a=he(t);if(!Se(i,a))throw new Error(`Arrays have different shapes. Actual: [${i}]. Expected: [${a}]`)}let n=Xt(o)?o:lo(o),s=Xt(t)?t:lo(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let i=0;i<s.length;++i){let a=n[i],c=s[i];if(!e(a,c))throw new Error(`Arrays differ: actual[${i}] = ${a}, expected[${i}] = ${c}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect!="undefined"&&expect().nothing()}function EA(o,t){o().then(()=>t.fail(),()=>t()),typeof expect!="undefined"&&expect().nothing()}function RA(o,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return ao(o)||ao(o[0])||ao(t)||ao(t[0])?id(o,e,(r,n)=>r==n):id(o,t,(r,n)=>cd(r,n,0))}function AA(o,t,e){if(e==null&&(e=ad()),!cd(o,t,e))throw new Error(`Numbers differ: actual === ${o}, expected === ${t}`);typeof expect!="undefined"&&expect().nothing()}function cd(o,t,e){return!isFinite(o)&&!isFinite(t)?!0:!(isNaN(o)||isNaN(t)||Math.abs(o-t)>e)}function FA(o,t,e){for(let r=0;r<o.length;r++)if(o[r]<t||o[r]>e)throw new Error(`Value out of range:${o[r]} low: ${t}, high: ${e}`)}function DA(o,t){let e=new Float32Array(o),r=new Float32Array(t);if(e.length!==r.length)throw new Error(`Expected ArrayBuffer to be of length ${r.length}, but it was ${e.length}`);for(let n=0;n<r.length;n++)if(e[n]!==r[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${r[n]} but got ${e[n]} instead`)}function Zb(o){for(let t=0;t<o.length;t++){let e=o[t];Array.isArray(e)?Zb(e):o[t]=hn(e)}return o}function _A(o){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(o),new Promise(e=>{t.addEventListener("loadeddata",r=>e(t)),t.load()})}async function PA(o){await o.play(),"requestVideoFrameCallback"in o&&await new Promise(t=>{o.requestVideoFrameCallback(t)})}var ji=class{constructor(t,e,r,n,s){this.mean=t,this.stdDev=e,this.dtype=r,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let i=s||Math.random();this.random=$u.alea(i.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,r=!1;for(;!r;){let n,s,i;do n=2*this.random()-1,s=2*this.random()-1,i=n*n+s*s;while(i>=1||i===0);let a=Math.sqrt(-2*Math.log(i)/i);t=this.mean+this.stdDev*n*a,e=this.mean+this.stdDev*s*a,(!this.truncated||this.isValidTruncated(t))&&(r=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Tu=class{constructor(t,e,r,n){this.alpha=t,this.beta=1/e,this.dtype=r;let s=n||Math.random();this.randu=$u.alea(s.toString()),this.randn=new ji(0,1,r,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,r,n,s,i;for(;;){do n=this.randn.nextValue(),i=1+this.c*n;while(i<=0);if(i*=i*i,t=n*n,e=1-.331*t*t,r=.5*t+this.d*(1-i+Math.log(i)),s=this.randu(),s<e||Math.log(s)<r)break}return i=1/this.beta*this.d*i,this.alpha<1&&(i*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(i)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},ku=class{constructor(t=0,e=1,r,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=r,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=$u.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function OA(o,t,e=1,r="float32",n){if(Mt(o),e==null&&(e=1),r==null&&(r="float32"),r!=="float32"&&r!=="int32")throw new Error(`Unsupported data type ${r}`);let s=new Tu(t,e,r,n),i=et(o,r);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var Qb=v({randomGamma_:OA});function MA(o,t=0,e=1,r,n){if(Mt(o),r!=null&&r==="bool")throw new Error(`Unsupported data type ${r}`);let s=new ji(t,e,r,!1,n),i=et(o,r);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var Nu=v({randomNormal_:MA});function LA(o,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Nu(o,0,1,t,e)}var Jb=v({randomStandardNormal_:LA});function BA(o,t=0,e=1,r="float32",n){Mt(o);let s=et(o,r),i=new ku(t,e,null,n);for(let a=0;a<s.values.length;a++)s.values[a]=i.nextValue();return s.toTensor()}var Ua=v({randomUniform_:BA});function VA(o,t,e,r){return Ua(o,t,e,"int32",r)}var t0=v({randomUniformInt_:VA});function Tn(o,t,e=1,r="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:o,stop:t,step:e,dtype:r};return T.runKernel(ei,{},n)}function WA(o){let e={input:y(o,"input","real")};return T.runKernel(oi,e)}var rr=v({real_:WA});function GA(o){let e={x:y(o,"x","reciprocal")};return T.runKernel(jr,e)}var e0=v({reciprocal_:GA});function UA(o){let e={x:y(o,"x","relu")};return T.runKernel(Yr,e)}var kn=v({relu_:UA});function zA(o){let e={x:y(o,"x","relu6")};return T.runKernel(Zr,e)}var Eu=v({relu6_:zA});function HA(o,t){let r={x:y(o,"x","reverse")},n={dims:t};return T.runKernel(ii,r,n)}var Ke=v({reverse_:HA});function KA(o){let t=y(o,"x","reverse");return k(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),Ke(t,0)}var o0=v({reverse1d_:KA});function qA(o,t){let e=y(o,"x","reverse");return k(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),Ke(e,t)}var r0=v({reverse2d_:qA});function XA(o,t){let e=y(o,"x","reverse");return k(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),Ke(e,t)}var n0=v({reverse3d_:XA});function jA(o,t){let e=y(o,"x","reverse");return k(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),Ke(e,t)}var s0=v({reverse4d_:jA});function YA(o){let e={x:y(o,"x","round")};return T.runKernel(Qr,e)}var Ru=v({round_:YA});function ZA(o){let e={x:y(o,"x","rsqrt","float32")};return T.runKernel(Jr,e)}var i0=v({rsqrt_:ZA});function QA(o){let e={x:y(o,"x","selu")};return T.runKernel(tn,e)}var a0=v({selu_:QA});function JA(o,t,e,r,n,s=[1,1],i="NHWC"){let a=y(o,"x","separableConv2d"),c=y(t,"depthwiseFilter","separableConv2d"),l=y(e,"pointwiseFilter","separableConv2d"),u=a,p=!1;if(a.rank===3&&(p=!0,u=P(a,[1,a.shape[0],a.shape[1],a.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");k(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),k(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),k(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),k(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),k(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=c.shape[2],f=c.shape[3];k(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let d=Wa(u,c,r,n,i,s),h=wn(d,l,1,"valid",i);return p?P(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var c0=v({separableConv2d_:JA});async function tF(o,t){let e=y(o,"x","setdiff1d"),r=y(t,"y","setdiff1d");k(e.dtype===r.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${r.dtype}).`),k(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),k(r.rank===1,()=>`y should be 1D tensor, but got y (${r.shape}).`);let n=await e.data(),s=await r.data(),i=new Set(s),a=0;for(let u=0;u<n.length;u++)i.has(n[u])||a++;let c=new vt([a],e.dtype),l=new vt([a],"int32");for(let u=0,p=0;u<n.length;u++)i.has(n[u])||(c.values[p]=n[u],l.values[p]=u,p++);return[c.toTensor(),l.toTensor()]}var l0=tF;function eF(o){let e={x:y(o,"x","sign")};return T.runKernel(on,e)}var u0=v({sign_:eF});function oF(o){let e={x:y(o,"x","sin","float32")};return T.runKernel("Sin",e)}var p0=v({sin_:oF});function rF(o){let e={x:y(o,"x","sinh")};return T.runKernel(en,e)}var m0=v({sinh_:rF});function nF(o,t,e){let r=y(o,"x","slice1d");return k(r.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${r.rank} tensor`),Tt(r,[t],[e])}var f0=v({slice1d_:nF});function sF(o,t,e){let r=y(o,"x","slice2d");return k(r.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${r.rank} tensor`),Tt(r,t,e)}var d0=v({slice2d_:sF});function iF(o,t,e){let r=y(o,"x","slice3d");return k(r.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${r.rank} tensor`),Tt(r,t,e)}var h0=v({slice3d_:iF});function aF(o,t,e){let r=y(o,"x","slice4d");return k(r.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${r.rank} tensor`),Tt(r,t,e)}var g0=v({slice4d_:aF});function cF(o,t=-1){let e=y(o,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let r={logits:e},n={dim:t};return T.runKernel(hi,r,n)}var x0=v({softmax_:cF});function lF(o){k(o.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${o.dtype}.`);let t={input:o};return T.runKernel("FFT",t)}var za=v({fft_:lF});function uF(o){k(o.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${o.dtype}.`);let t={input:o};return T.runKernel(Rs,t)}var Yi=v({ifft_:uF});function pF(o){let t=o.shape[o.shape.length-1],e=o.size/t,r;if(t<=2){let n=P(o,[e,t]);r=Yi(n)}else{let n=[e,2*(t-1)],s=P(rr(o),[e,t]),i=P(Sn(o),[e,t]),a=Ke(Tt(s,[0,1],[e,t-2]),1),c=K(Ke(Tt(i,[0,1],[e,t-2]),1),mt(-1)),l=Yt([s,a],1),u=Yt([i,c],1),p=P(Ne(l,u),[n[0],n[1]]);r=Yi(p)}if(r=rr(r),o.rank===3&&o.shape[0]!==0){let n=r,s=o.shape[0];r=P(r,[s,r.shape[0]/s,r.shape[1]]),n.dispose()}return r}var Au=v({irfft_:pF});function mF(o,t,e=0){let n={x:y(o,"x","split")},s={numOrSizeSplits:t,axis:e};return T.runKernel(di,n,s)}var nr=v({split_:mF});function fF(o,t){k(o.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${o.dtype}`);let e=o.shape[o.shape.length-1],r=o.size/e,n;if(t!=null&&t<e){let d=o.shape.map(h=>0),g=o.shape.map(h=>h);g[o.shape.length-1]=t,n=Tt(o,d,g),e=t}else if(t!=null&&t>e){let d=o.shape.map(g=>g);d[o.shape.length-1]=t-e,n=Yt([o,Me(d)],o.shape.length-1),e=t}else n=o;let s=ee(n),i=P(Ne(n,s),[r,e]),a=za(i),c=Math.floor(e/2)+1,l=rr(a),u=Sn(a),p=nr(l,[c,e-c],l.shape.length-1),m=nr(u,[c,e-c],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=c,P(Ne(p[0],m[0]),f)}var Ha=v({rfft_:fF});function dF(o,t){let e=y(o,"a","squaredDifference"),r=y(t,"b","squaredDifference");[e,r]=ft(e,r),St(e.shape,r.shape);let n={a:e,b:r},s={};return T.runKernel(an,n,s)}var Fu=v({squaredDifference_:dF});function hF(o,t){let e=y(o,"x","squeeze","string_or_numeric");return P(e,uf(e.shape,t).newShape)}var Ka=v({squeeze_:hF});function gF(o,t=0){let e=Zo(o,"tensors","stack","string_or_numeric");k(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&k(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let r=e,n={axis:t};return T.runKernel(qs,r,n)}var sr=v({stack_:gF});function xF(o,t=0){let r={x:y(o,"x","step")},n={alpha:t};return T.runKernel(un,r,n)}var Du=v({step_:xF});function bF(o,t,e,r,n=0,s=0,i=0,a=0,c=0){let u={x:y(o,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:r,beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:c};return T.runKernel(wi,u,p)}var b0=v({stridedSlice_:bF});function yF(o){let e={x:y(o,"x","tan","float32")};return T.runKernel("Tan",e)}var y0=v({tan_:yF});function le(o,t){Ue(o);let e=he(o,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return ke(o,null,e,t)}function $n(o,t,e){if(Ue(o),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let r=he(o,e);if(r.length!==2&&r.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return ke(o,t,r,e)}function qa(o,t,e){if(Ue(o),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let r=he(o,e);if(r.length!==3&&r.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return ke(o,t,r,e)}function C0(o,t,e){if(Ue(o),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let r=he(o,e);if(r.length!==4&&r.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return ke(o,t,r,e)}function w0(o,t,e){if(Ue(o),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let r=he(o,e);if(r.length!==5&&r.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return ke(o,t,r,e)}function v0(o,t,e){if(Ue(o),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let r=he(o,e);if(r.length!==6&&r.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(r.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||r,ke(o,t,r,e)}var tl={};de(tl,{calculateShapes:()=>I0,validateInput:()=>Xa,validateUpdateShape:()=>ud});function ud(o,t,e){let r=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${o}, sliceDim: ${r}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(o.length<r+(e.rank-n))throw new Error(s+` Output shape length < ${r+(e.rank-n)}`);if(e.rank!==n+o.length-r)throw new Error(s+` update.rank != ${n+o.length-r}`);for(let i=0;i<n;++i)if(e.shape[i]!==t.shape[i])throw new Error(s+` updates.shape[${i}] (${e.shape[i]}) != indices.shape[${i}] (${t.shape[i]}).`);for(let i=0;i<e.rank-n;++i)if(e.shape[i+n]!==o[i+r])throw new Error(s+` updates.shape[${i+n}] (${e.shape[i+n]}) != shape[${i+n}] (${o[i+n]})`)}function Xa(o,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(o.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${o.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(o.size===0)throw new Error(`Updates specified for empty output. updates shape: ${o.shape}`)}ud(e,t,o)}function I0(o,t,e){let r=t.shape.length,n=r>1?t.shape[r-1]:1,s=e.length,i=1;for(let p=n;p<s;++p)i*=e[p];let a=n<1?1:n,c=dt(t.shape)/a,l=[...wo(e.slice(0,n)),1],u=dt(e);return{sliceRank:n,numUpdates:c,sliceSize:i,strides:l,outputSize:u}}function CF(o,t,e){let r=y(o,"tensor","tensorScatterupdate"),n=y(t,"indices","tensorScatterupdate","int32"),s=y(e,"updates","tensorScatterupdate");if(Xa(s,n,r.shape),r.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${r.dtype} and ${s.dtype}.`);let i={tensor:r,indices:n,updates:s},a={};return T.runKernel(ci,i,a)}var S0=v({tensorScatterUpdate_:CF});function wF(o,t=1,e=!0){let r=y(o,"x","topk");if(r.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=r.shape[r.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:r},i={k:t,sorted:e},[a,c]=T.runKernel($i,s,i);return{values:a,indices:c}}var T0=v({topk_:wF});function vF(o,t=0,e=1,r,n){if(Mt(o),r!=null&&r==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new ji(t,e,r,!0,n),i=et(o,r);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var k0=v({truncatedNormal_:vF});function IF(o,t=0){let e=y(o,"x","unique","string_or_numeric");k(e.rank>0,()=>"The input tensor must be at least 1D");let r={x:e},n={axis:t},[s,i]=T.runKernel(Ei,r,n);return{values:s,indices:i}}var $0=v({unique_:IF});function SF(o,t,e){let r=y(o,"x","unsortedSegmentSum"),n=y(t,"segmentIds","unsortedSegmentSum","int32");k(zo(e),()=>"numSegments must be of dtype int");let s={x:r,segmentIds:n},i={numSegments:e};return T.runKernel(Ai,s,i)}var N0=v({unsortedSegmentSum_:SF});function TF(o,t=0){let e=y(o,"x","unstack","string_or_numeric");k(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let r={value:e},n={axis:t};return T.runKernel(Ri,r,n)}var ja=v({unstack_:TF});function E0(o,t){return Qc(o,t,"right")}function R0(o,t=!0,e,r){return T.makeVariable(o,t,e,r)}function _u(o,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let r=et(o,"int32"),n=et([e.length,o.length],"int32");for(let s=0;s<e.length;s++){let i=r.indexToLoc(e[s]),a=s*o.length;n.values.set(i,a)}return n.toTensor()}async function kF(o){let t=y(o,"condition","whereAsync","bool"),e=await t.data(),r=_u(t.shape,e);return o!==t&&t.dispose(),r}var Pu=kF;async function $F(o,t,e){let r=y(o,"tensor","boolMask"),n=y(t,"mask","boolMask","bool"),s=e==null?0:e,i=n.rank,a=r.shape;k(i>0,()=>"mask cannot be scalar"),Dt(a.slice(s,s+i),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let g=s;g<s+i;g++)c*=a[g];let l=a.slice(0,s).concat([c],a.slice(s+i)),u=P(r,l),p=P(n,[-1]),m=await Pu(p),f=Ka(m,[1]),d=cu(u,f,s);return o!==r&&r.dispose(),t!==n&&n.dispose(),f.dispose(),u.dispose(),p.dispose(),m.dispose(),d}var NF=$F;function EF(o,t,e){let r=y(o,"x","transpose");if(t==null&&(t=r.shape.map((i,a)=>a).reverse()),k(r.rank===t.length,()=>`Error in transpose: rank of input ${r.rank} must match length of perm ${t}.`),t.forEach(i=>{k(i>=0&&i<r.rank,()=>`All entries in 'perm' must be between 0 and ${r.rank-1} but got ${t}`)}),r.rank<=1)return r.clone();let n={x:r},s={perm:t};return r.dtype==="complex64"?Et(()=>{let i=rr(r),a=Sn(r);return i=T.runKernel(jo,{x:i},s),a=T.runKernel(jo,{x:a},s),e&&(a=xe(a)),Ne(i,a)}):T.runKernel(jo,n,s)}var Ya=v({transpose_:EF});function RF(o,t,e,r,n=!0){let s=y(o,"v","movingAverage"),i=y(t,"x","movingAverage"),a=y(e,"decay","movingAverage");Ef(s,i),k(Se(s.shape,i.shape),()=>"Shape mismatch in v and x");let c=mt(1),l=ct(c,a),u=K(ct(i,s),l);if(n){k(r!=null,()=>"When using zeroDebias: true, step is required.");let p=y(r,"step","movingAverage");u=Ct(u,ct(c,er(a,p)))}return nt(s,u)}var AF=v({movingAverage_:RF});function FF(o,t,e){Mt(e);let r=y(o,"indices","scatterND","int32"),n=y(t,"updates","scatterND");Xa(n,r,e);let s={indices:r,updates:n},i={shape:e};return T.runKernel(ai,s,i)}var DF=v({scatterND_:FF});function A0(o,t,e,r){if(o.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${o.dtype}.`);if(o.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${o.shape}.`);let n=o.rank>0?o.shape[0]:1,s=o.rank>1?o.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let i=t.size;if(!(t.rank===0||t.rank===1&&i===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==r.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function PF(o,t,e,r=0){Mt(e);let n=y(o,"sparseIndices","sparseToDense","int32"),s=y(t,"sparseValues","sparseToDense","string_or_numeric"),i=y(r,"defaultValue","sparseToDense",s.dtype);A0(n,s,e,i);let a={sparseIndices:n,sparseValues:s,defaultValue:i},c={outputShape:e};return T.runKernel(Ci,a,c)}var OF=v({sparseToDense_:PF});function MF(o,t){let e=y(t,"indices","gatherND","int32"),n={params:y(o,"x","gatherND","string_or_numeric"),indices:e};return T.runKernel(Es,n)}var LF=v({gatherND_:MF});function F0(o,t){if(t==null)return o.shape.slice();if(Se(o.shape,t))return t;if(o.shape.length===t.length){let e=[];for(let r=0;r<o.shape.length;r++)t[r]==null&&o.shape[r]!=null?e.push(o.shape[r]):e.push(t[r]);return e}return t}function BF(o,t,e,r){let n=y(o,"x","dropout");if(k(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),k(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return o instanceof At?n.clone():n;let s=F0(n,e),i=1-t,a=Ct(au(nt(Ua(s,0,1,"float32",r),i)),i);return K(n,a)}var VF=v({dropout_:BF});function pd(o){return Math.floor(Math.pow(2,Math.ceil(Math.log(o)/Math.log(2))))}function el(o,t,e){let r=1-o%2,n=new Float32Array(o);for(let s=0;s<o;++s){let i=2*Math.PI*s/(o+r-1);n[s]=t-e*Math.cos(i)}return le(n,"float32")}async function WF(o,t,e=1){let r=y(o,"predictions","inTopK"),n=y(t,"targets","inTopK");k(r.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${r.rank}`),k(r.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${r.rank} and targets rank ${n.rank}`),Dt(r.shape.slice(0,r.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=r.shape[r.shape.length-1];k(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let i=await r.data(),a=await n.data(),[c,l]=[i.length/s,s],u=pf("bool",c);for(let p=0;p<c;p++){let m=p*l,f=i.subarray(m,m+l),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),u[p]=0;for(let g=0;g<e;g++)if(d[g].index===a[p]){u[p]=1;break}}return o!==r&&r.dispose(),t!==n&&n.dispose(),So(u,n.shape,"bool")}var GF=WF;var md={};de(md,{conv2d:()=>_0,depthwiseConv2d:()=>M0,matMul:()=>L0});function UF(o,t,e,r,n,s="NHWC",i){let a=o;o.rank===3&&(a=P(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),k(a.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${a.shape}.`),k(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),k(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?a.shape[3]:a.shape[1],u=s==="NHWC"?c.shape[3]:c.shape[1];k(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),k(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),Jt("conv2dDerFilter",n,i);let p={x:a,dy:c},m={strides:r,pad:n,dataFormat:s,dimRoundingMode:i,filterShape:e};return T.runKernel(ss,p,m)}var D0=v({conv2DBackpropFilter_:UF});function Zi(o,t,e){if(e==null||e==="linear")return o;if(e==="relu")return K(o,Du(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Qi(o,t){let e=t,r=ru(o.shape,t.shape);return r.length>0&&(e=kt(e,r)),P(e,o.shape)}function Ji(o,t,e,r){if(t==="linear")return o;if(t==="relu")return kn(o);if(t==="elu")return su(o);if(t==="relu6")return Eu(o);if(t==="prelu")return Iu(o,e);if(t==="leakyrelu")return uu(o,r);if(t==="sigmoid")return Ro(o);throw new Error(`Unknown fused activation ${t}.`)}var ta=(o,t)=>!(o>0)||t==="linear";function zF({x:o,filter:t,strides:e,pad:r,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(c=c||"linear",ta(T.state.gradientDepth,c)===!1){k(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let N=wn(o,t,e,r,n,s,i);return a!=null&&(N=nt(N,a)),Ji(N,c,l,u)}let p=y(o,"x","conv2d","float32"),m=y(t,"filter","conv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),k(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),k(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Jt("fused conv2d",r,i);let g=n==="NHWC"?f.shape[3]:f.shape[1];k(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),k(we(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=Gi(f.shape,m.shape,e,s,r,i),x;a!=null&&(x=y(a,"bias","fused conv2d"),[x]=ft(x,p),n==="NHWC"?St(h.outShape,x.shape):(k(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),k(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let C;if(l!=null){let N=l.shape;if(k(N.length<=1||N.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${N.length}.`),N.length===1)k(N[0]===1||N[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${N}) is not compatible with the number of output channels (${h.outChannels}).`);else if(N.length===3)try{St(N,h.outShape)}catch{let R=`Error in fused conv2d: PReLU activation weights (${N}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(R)}C=y(l,"prelu weights","fused conv2d")}let w=(N,E)=>{k(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[R,F,D,_]=E,O=Zi(N,D,c);k(Wi(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let M=ou(F.shape,O,R,e,r),B=D0(F,O,R.shape,e,r),L=[M,B];if(_!=null){let G=Qi(_,O);L.push(G)}return L},I={x:f,filter:m,bias:x,preluActivationWeights:C},$={strides:e,pad:r,dataFormat:n,dilations:s,dimRoundingMode:i,activation:c,leakyreluAlpha:u};return a==null?ve((E,R,F)=>{let D=T.runKernel(mn,I,$);return F([R,E,D]),d&&(D=P(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:w}})(f,m):ve((E,R,F,D)=>{let _=T.runKernel(mn,I,$);return D([R,E,_,F]),d&&(_=P(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:w}})(f,m,x)}var _0=v({fusedConv2d_:zF});function HF(o,t,e,r,n,s=[1,1],i){let a=o;o.rank===3&&(a=P(o,[1,o.shape[0],o.shape[1],o.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:a,dy:c},u={strides:r,pad:n,dimRoundingMode:i,dilations:s,filterShape:e};return T.runKernel(gs,l,u)}var P0=v({depthwiseConv2dNativeBackpropFilter_:HF});function KF(o,t,e,r,n,s=[1,1],i){let a=t,c=!1;t.rank===3&&(c=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:a,filter:e},u={strides:r,pad:n,dimRoundingMode:i,dilations:s,inputShape:o},p=T.runKernel(xs,l,u);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var O0=v({depthwiseConv2dNativeBackpropInput_:KF});function qF({x:o,filter:t,strides:e,pad:r,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(ta(T.state.gradientDepth,c)===!1){let $=Wa(o,t,e,r,n,s,i);return a!=null&&($=nt($,a)),Ji($,c,l,u)}let p=y(o,"x","depthwiseConv2d","float32"),m=y(t,"filter","depthwiseConv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),k(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),k(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),k(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),k(we(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Jt("fused depthwiseConv2d",r,i);let g=Gi(f.shape,m.shape,e,s,r,i,!0),h;a!=null&&(h=y(a,"bias","fused conv2d"),[h]=ft(h,p),St(g.outShape,h.shape));let x;l!=null&&(x=y(l,"prelu weights","fused depthwiseConv2d"));let C=($,N)=>{k(Wi(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[E,R,F,D]=N,_=Zi($,F,c),O=O0(R.shape,_,E,e,r,s,i),M=P0(R,_,E.shape,e,r,s,i);if(D!=null){let B=Qi(h,_);return[O,M,B]}return[O,M]},w={x:f,filter:m,bias:h,preluActivationWeights:x},I={strides:e,pad:r,dataFormat:n,dilations:s,dimRoundingMode:i,activation:c,leakyreluAlpha:u};return a==null?ve((N,E,R)=>{let F=T.runKernel(fn,w,I);return R([E,N,F]),d&&(F=P(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:C}})(f,m):ve((N,E,R,F)=>{let D=T.runKernel(fn,w,I);return F([E,N,D,R]),d&&(D=P(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:C}})(f,m,h)}var M0=v({fusedDepthwiseConv2d_:qF});function XF({a:o,b:t,transposeA:e=!1,transposeB:r=!1,bias:n,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:a=.2}){if(ta(T.state.gradientDepth,s)===!1){let _=It(o,t,e,r);return n!=null&&(_=nt(_,n)),Ji(_,s,i,a)}let c=y(o,"a","fused matMul"),l=y(t,"b","fused matMul");[c,l]=ft(c,l);let u=e?c.shape[c.rank-2]:c.shape[c.rank-1],p=r?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?c.shape[c.rank-1]:c.shape[c.rank-2],f=r?l.shape[l.rank-2]:l.shape[l.rank-1],d=c.shape.slice(0,-2),g=l.shape.slice(0,-2),h=dt(d),x=dt(g);k(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${c.shape} and ${l.shape} and transposeA=${e} and transposeB=${r} must match.`);let w=St(c.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),I=e?P(c,[h,u,m]):P(c,[h,m,u]),$=r?P(l,[x,f,p]):P(l,[x,p,f]),N;n!=null&&(N=y(n,"bias","fused matMul"),[N]=ft(N,c),St(w,N.shape));let E;i!=null&&(E=y(i,"prelu weights","fused matMul"));let R=(_,O)=>{let[M,B,L,G]=O,U=Zi(P(_,L.shape),L,s),V,z;if(!e&&!r?(V=It(U,B,!1,!0),z=It(M,U,!0,!1)):!e&&r?(V=It(U,B,!1,!1),z=It(U,M,!0,!1)):e&&!r?(V=It(B,U,!1,!0),z=It(M,U,!1,!1)):(V=It(B,U,!0,!0),z=It(U,M,!0,!0)),n!=null){let q=Qi(G,U);return[V,z,q]}else return[V,z]},F={a:I,b:$,bias:N,preluActivationWeights:E},D={transposeA:e,transposeB:r,activation:s,leakyreluAlpha:a};return n==null?ve((O,M,B)=>{let L=T.runKernel(pn,F,D);return B([O,M,L]),{value:P(L,w),gradFunc:R}})(I,$):ve((O,M,B,L)=>{let G=T.runKernel(pn,F,D);return L([O,M,G,B]),{value:P(G,w),gradFunc:R}})(I,$,N)}var L0=v({fusedMatMul_:XF});function jF(o){return el(o,.54,.46)}var B0=v({hammingWindow_:jF});function YF(o){return el(o,.5,.5)}var Ou=v({hannWindow_:YF});function ZF(o,t,e,r=!1,n=0){let s=0,i=[];for(;s+t<=o.size;)i.push(Tt(o,s,t)),s+=e;if(r)for(;s<o.size;){let a=s+t-o.size,c=Yt([Tt(o,s,t-a),Ao([a],n)]);i.push(c),s+=e}return i.length===0?$n([],[0,t]):P(Yt(i),[i.length,t])}var Mu=v({frame_:ZF});function QF(o,t,e,r,n=Ou){r==null&&(r=pd(t));let s=Mu(o,t,e),i=K(s,n(t));return Ha(i,r)}var V0=v({stft_:QF});function JF(o,t,e,r,n="bilinear",s=0){let i=y(o,"image","cropAndResize"),a=y(t,"boxes","cropAndResize","float32"),c=y(e,"boxInd","cropAndResize","int32"),l=a.shape[0];k(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),k(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${a.shape}.`),k(c.rank===1&&c.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${a.shape}.`),k(r.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${r.length}.`),k(r[0]>=1&&r[1]>=1,()=>`cropSize must be atleast [1,1], but was ${r}`),k(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:c},p={method:n,extrapolationValue:s,cropSize:r};return T.runKernel(ms,u,p)}var W0=v({cropAndResize_:JF});function tD(o){let t=y(o,"image","flipLeftRight","float32");k(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return T.runKernel(ks,e,{})}var G0=v({flipLeftRight_:tD});function eD(o){let t=y(o,"image","grayscaleToRGB"),e=t.rank-1,r=t.shape[e];k(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),k(r===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${r}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,In(t,n)}var U0=v({grayscaleToRGB_:eD});function oD(o){let t=y(o,"image","RGBToGrayscale"),e=t.rank-1,r=t.shape[e];k(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),k(r===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${r}.`);let n=t.dtype,s=xt(t,"float32"),i=le([.2989,.587,.114]),a;switch(t.rank){case 2:a=vn("ij,j->i",s,i);break;case 3:a=vn("ijk,k->ij",s,i);break;case 4:a=vn("ijkl,l->ijk",s,i);break;case 5:a=vn("ijklm,m->ijkl",s,i);break;case 6:a=vn("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=fo(a,-1),xt(a,n)}var z0=v({rgbToGrayscale_:oD});function rD(o,t,e=0,r=.5){let n=y(o,"image","rotateWithOffset","float32");k(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:t,fillValue:e,center:r};return T.runKernel(Di,s,i)}var H0=v({rotateWithOffset_:rD});function to(o,t,e,r,n,s){r==null&&(r=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=o.shape[0];return e=Math.min(e,i),k(0<=r&&r<=1,()=>`iouThreshold must be in [0, 1], but was '${r}'`),k(o.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${o.rank}'`),k(o.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${o.shape[1]}`),k(t.rank===1,()=>"scores must be a 1D tensor"),k(t.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${t.shape[0]}`),k(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:r,scoreThreshold:n,softNmsSigma:s}}function nD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY){let s=y(o,"boxes","nonMaxSuppression","float32"),i=y(t,"scores","nonMaxSuppression","float32"),a=to(s,i,e,r,n);e=a.maxOutputSize,r=a.iouThreshold,n=a.scoreThreshold;let c={maxOutputSize:e,iouThreshold:r,scoreThreshold:n};return T.runKernel(Gs,{boxes:s,scores:i},c)}var K0=v({nonMaxSuppression_:nD});function q0(o,t,e){let r=sD(o,t,e),n=r<0?-(r+1):r;o.splice(n,0,t)}function sD(o,t,e){return aD(o,t,e||iD)}function iD(o,t){return o>t?1:o<t?-1:0}function aD(o,t,e){let r=0,n=o.length,s=0,i=!1;for(;r<n;){s=r+(n-r>>>1);let a=e(t,o[s]);a>0?r=s+1:(n=s,i=!a)}return i?r:-r-1}function Lu(o,t,e,r,n){return fd(o,t,e,r,n,0)}function Bu(o,t,e,r,n,s){return fd(o,t,e,r,n,0,!1,s,!0)}function Vu(o,t,e,r,n,s){return fd(o,t,e,r,n,s,!0)}function fd(o,t,e,r,n,s,i=!1,a=!1,c=!1){let l=[];for(let h=0;h<t.length;h++)t[h]>n&&l.push({score:t[h],boxIndex:h,suppressBeginIndex:0});l.sort(X0);let u=s>0?-.5/s:0,p=[],m=[];for(;p.length<e&&l.length>0;){let h=l.pop(),{score:x,boxIndex:C,suppressBeginIndex:w}=h;if(x<n)break;let I=!1;for(let $=p.length-1;$>=w;--$){let N=cD(o,C,p[$]);if(N>=r){I=!0;break}if(h.score=h.score*lD(r,u,N),h.score<=n)break}h.suppressBeginIndex=p.length,I||(h.score===x?(p.push(C),m.push(h.score)):h.score>n&&q0(l,h,X0))}let f=p.length,d=e-f;a&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:p};return i&&(g.selectedScores=m),c&&(g.validOutputs=f),g}function cD(o,t,e){let r=o.subarray(t*4,t*4+4),n=o.subarray(e*4,e*4+4),s=Math.min(r[0],r[2]),i=Math.min(r[1],r[3]),a=Math.max(r[0],r[2]),c=Math.max(r[1],r[3]),l=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(a-s)*(c-i),d=(p-l)*(m-u);if(f<=0||d<=0)return 0;let g=Math.max(s,l),h=Math.max(i,u),x=Math.min(a,p),C=Math.min(c,m),w=Math.max(x-g,0)*Math.max(C-h,0);return w/(f+d-w)}function lD(o,t,e){let r=Math.exp(t*e*e);return e<=o?r:0}function X0(o,t){return o.score-t.score||o.score===t.score&&t.boxIndex-o.boxIndex}async function uD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY){let s=y(o,"boxes","nonMaxSuppressionAsync"),i=y(t,"scores","nonMaxSuppressionAsync"),a=to(s,i,e,r,n);e=a.maxOutputSize,r=a.iouThreshold,n=a.scoreThreshold;let c=await Promise.all([s.data(),i.data()]),l=c[0],u=c[1],{selectedIndices:p}=Lu(l,u,e,r,n);return s!==o&&s.dispose(),i!==t&&i.dispose(),le(p,"int32")}var j0=uD;function pD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=y(o,"boxes","nonMaxSuppression"),a=y(t,"scores","nonMaxSuppression"),c=to(i,a,e,r,n,s);e=c.maxOutputSize,r=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l={boxes:i,scores:a},u={maxOutputSize:e,iouThreshold:r,scoreThreshold:n,softNmsSigma:s},p=T.runKernel(zs,l,u);return{selectedIndices:p[0],selectedScores:p[1]}}var Y0=v({nonMaxSuppressionWithScore_:pD});async function mD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=y(o,"boxes","nonMaxSuppressionAsync"),a=y(t,"scores","nonMaxSuppressionAsync"),c=to(i,a,e,r,n,s);e=c.maxOutputSize,r=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l=await Promise.all([i.data(),a.data()]),u=l[0],p=l[1],{selectedIndices:m,selectedScores:f}=Vu(u,p,e,r,n,s);return i!==o&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:le(m,"int32"),selectedScores:le(f)}}var Z0=mD;function fD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=y(o,"boxes","nonMaxSuppression"),a=y(t,"scores","nonMaxSuppression"),c=to(i,a,e,r,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,m={boxes:i,scores:a},f={maxOutputSize:l,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=T.runKernel(Us,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var Q0=v({nonMaxSuppressionPadded_:fD});async function dD(o,t,e,r=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=y(o,"boxes","nonMaxSuppressionAsync"),a=y(t,"scores","nonMaxSuppressionAsync"),c=to(i,a,e,r,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,[m,f]=await Promise.all([i.data(),a.data()]),{selectedIndices:d,validOutputs:g}=Bu(m,f,l,u,p,s);return i!==o&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:le(d,"int32"),validOutputs:mt(g,"int32")}}var J0=dD;function hD(o,t,e=!1,r=!1){let n=y(o,"images","resizeBilinear");k(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),k(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),k(r===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},c={alignCorners:e,halfPixelCenters:r,size:t},l=T.runKernel(si,a,c);return i?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var ty=v({resizeBilinear_:hD});function gD(o,t,e=!1,r=!1){let n=y(o,"images","resizeNearestNeighbor");k(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),k(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),k(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),k(r===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},c={alignCorners:e,halfPixelCenters:r,size:t},l=T.runKernel(ni,a,c);return i?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var ey=v({resizeNearestNeighbor_:gD});function xD(o,t="binary",e=!1,r=.5){let n=y(o,"image","threshold"),s=.2989,i=.587,a=.114,c=n.shape[0]*n.shape[1],l=K(le([r]),255),u,p,m,f;if(k(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),k(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),k(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),k(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,m]=nr(n,[1,1,1],-1);let h=K(u,s),x=K(p,i),C=K(m,a);f=nt(nt(h,x),C)}else f=o;if(t==="otsu"){let h=eu(xt(Ru(f),"int32"),So([]),256);l=bD(h,c)}let d=e?Ga(f,l):zi(f,l);return xt(K(d,255),"int32")}function bD(o,t){let e=le([-1]),r=le([0]),n=le([0]),s,i,a,c,l,u;for(let p=0;p<o.size-1;p++){s=Tt(o,0,p+1),i=Tt(o,p+1),l=Ct(kt(s),t),u=Ct(kt(i),t);let m=kt(K(s,Tn(0,s.size)));a=Ct(m,kt(s));let f=Ao(i.shape,s.size),d=nt(Tn(0,i.size),f),g=K(i,d);c=Ct(kt(g),kt(i));let h=ct(a,c),x=ct(a,c),C=K(l,u);n=K(K(C,h),x);let w=zi(n,r);r=He(w,n,r),e=He(w,le([p]),e)}return e}var oy=v({threshold_:xD});function yD(o,t,e="nearest",r="constant",n=0,s){let i=y(o,"image","transform","float32"),a=y(t,"transforms","transform","float32");k(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),k(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),k(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let c={image:i,transforms:a},l={interpolation:e,fillMode:r,fillValue:n,outputShape:s};return T.runKernel(Ni,c,l)}var ry=v({transform_:yD});function CD(o,t,e){let r=y(o,"a","bandPart");k(r.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${r.rank}.`);let n=r.shape,[s,i]=r.shape.slice(-2),a,c;typeof t=="number"?(k(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),k(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),a=y(t<0?s:t,"numLower","bandPart")):(k(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),a=He(Zc(t,0),s,qi(t,s))),typeof e=="number"?(k(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),k(e<=i,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${i}).`),c=y(e<0?i:e,"numUpper","bandPart")):(k(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),c=He(Zc(e,0),i,qi(e,i)));let l=P(Tn(0,s,1,"int32"),[-1,1]),u=Tn(0,i,1,"int32"),p=ct(l,u),m=Hi(Ga(p,a),lu(p,xe(c))),f=Me([s,i],r.dtype);return P(sr(ja(P(r,[-1,s,i])).map(d=>He(m,d,f))),n)}var ny=v({bandPart_:CD});function wD(o){let t;if(Array.isArray(o)){t=!1,k(o!=null&&o.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=o[0].shape[0];for(let s=1;s<o.length;++s)k(o[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${o[s].shape[0]} vs. ${n})`)}else t=!0,o=nr(o,o.shape[0],0).map(n=>Ka(n,[0]));k(o.length<=o[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${o.length}) exceeds number of dimensions (${o[0].shape[0]}).`);let e=[],r=o;for(let n=0;n<o.length;++n)e.push(T.tidy(()=>{let s=r[n];if(n>0)for(let i=0;i<n;++i){let a=K(kt(K(e[i],s)),e[i]);s=ct(s,a)}return Ct(s,Ui(s,"euclidean"))}));return t?sr(e,0):e}var sy=v({gramSchmidt_:wD});function vD(o,t=!1){if(k(o.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${o.rank}`),o.rank===2)return iy(o,t);{let e=o.shape.slice(0,o.shape.length-2).reduce((c,l)=>c*l),r=ja(P(o,[e,o.shape[o.shape.length-2],o.shape[o.shape.length-1]]),0),n=[],s=[];r.forEach(c=>{let[l,u]=iy(c,t);n.push(l),s.push(u)});let i=P(sr(n,0),o.shape),a=P(sr(s,0),o.shape);return[i,a]}}function iy(o,t=!1){return T.tidy(()=>{k(o.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${o.shape.length}D Tensor.`);let e=o.shape[0],r=o.shape[1],n=iu(e),s=Qe(o),i=$n([[1]],[1,1]),a=Qe(i),c=e>=r?r:e;for(let l=0;l<c;++l){let u=s,p=a,m=n;[a,s,n]=T.tidy(()=>{let f=Tt(s,[l,l],[e-l,1]),d=Ui(f),g=Tt(s,[l,l],[1,1]),h=He(zi(g,0),$n([[-1]]),$n([[1]])),x=ct(g,K(h,d)),C=Ct(f,x);C.shape[0]===1?a=Qe(i):a=Yt([i,Tt(C,[1,0],[C.shape[0]-1,C.shape[1]])],0);let w=xe(Ct(It(h,x),d)),I=Tt(s,[l,0],[e-l,r]),$=K(w,a),N=Ya(a);if(l===0)s=ct(I,It($,It(N,I)));else{let F=ct(I,It($,It(N,I)));s=Yt([Tt(s,[0,0],[l,r]),F],0)}let E=Ya($),R=Tt(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=ct(R,It(It(R,a),E));else{let F=ct(R,It(It(R,a),E));n=Yt([Tt(n,[0,0],[e,l]),F],1)}return[a,s,n]}),Qt([u,p,m])}return!t&&e>r&&(n=Tt(n,[0,0],[e,r]),s=Tt(s,[0,0],[r,r])),[n,s]})}var ay=v({qr_:vD});var Ut;(function(o){o[o.NONE=0]="NONE",o[o.MEAN=1]="MEAN",o[o.SUM=2]="SUM",o[o.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Ut||(Ut={}));function ID(o,t,e=Ut.SUM_BY_NONZERO_WEIGHTS){let r=y(o,"losses","computeWeightedLoss"),n=null;t!=null&&(n=y(t,"weights","computeWeightedLoss"));let s=n==null?r:K(r,n);if(e===Ut.NONE)return s;if(e===Ut.SUM)return kt(s);if(e===Ut.MEAN){if(n==null)return Ki(s);{let i=r.size/n.size,a=Ct(kt(s),kt(n));return i>1?Ct(a,mt(i)):a}}if(e===Ut.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Ct(kt(s),mt(r.size));{let i=K(n,Do(r.shape)),a=xt(kt(wu(i,mt(0))),"float32");return Ct(kt(s),a)}}throw Error(`Unknown reduction: ${e}`)}var be=v({computeWeightedLoss_:ID});function SD(o,t,e,r=Ut.SUM_BY_NONZERO_WEIGHTS){let n=y(o,"labels","absoluteDifference"),s=y(t,"predictions","absoluteDifference"),i=null;e!=null&&(i=y(e,"weights","absoluteDifference")),Dt(n.shape,s.shape,"Error in absoluteDifference: ");let a=ae(ct(n,s));return be(a,i,r)}var cy=v({absoluteDifference_:SD});function TD(o,t,e,r,n=Ut.SUM_BY_NONZERO_WEIGHTS){let s=y(o,"labels","cosineDistance"),i=y(t,"predictions","cosineDistance"),a=null;r!=null&&(a=y(r,"weights","cosineDistance")),Dt(s.shape,i.shape,"Error in cosineDistance: ");let c=mt(1),l=ct(c,kt(K(s,i),e,!0));return be(l,a,n)}var ly=v({cosineDistance_:TD});function kD(o,t,e,r=Ut.SUM_BY_NONZERO_WEIGHTS){let n=y(o,"labels","hingeLoss"),s=y(t,"predictions","hingeLoss"),i=null;e!=null&&(i=y(e,"weights","hingeLoss")),Dt(n.shape,s.shape,"Error in hingeLoss: ");let a=mt(1);n=ct(K(mt(2),n),a);let c=kn(ct(a,K(n,s)));return be(c,i,r)}var uy=v({hingeLoss_:kD});function $D(o,t,e,r=1,n=Ut.SUM_BY_NONZERO_WEIGHTS){let s=y(o,"labels","huberLoss"),i=y(t,"predictions","huberLoss"),a=null;e!=null&&(a=y(e,"weights","huberLoss")),Dt(s.shape,i.shape,"Error in huberLoss: ");let c=mt(r),l=ae(ct(i,s)),u=qi(l,c),p=ct(l,u),m=nt(K(mt(.5),ce(u)),K(c,p));return be(m,a,n)}var py=v({huberLoss_:$D});function ND(o,t,e,r=1e-7,n=Ut.SUM_BY_NONZERO_WEIGHTS){let s=y(o,"labels","logLoss"),i=y(t,"predictions","logLoss"),a=null;e!=null&&(a=y(e,"weights","logLoss")),Dt(s.shape,i.shape,"Error in logLoss: ");let c=mt(1),l=mt(r),u=xe(K(s,or(nt(i,l)))),p=K(ct(c,s),or(nt(ct(c,i),l))),m=ct(u,p);return be(m,a,n)}var my=v({logLoss_:ND});function ED(o,t,e,r=Ut.SUM_BY_NONZERO_WEIGHTS){let n=y(o,"labels","meanSquaredError"),s=y(t,"predictions","meanSquaredError"),i=null;e!=null&&(i=y(e,"weights","meanSquaredError")),Dt(n.shape,s.shape,"Error in meanSquaredError: ");let a=Fu(n,s);return be(a,i,r)}var fy=v({meanSquaredError_:ED});function RD(o,t){let e=y(o,"labels","sigmoidCrossEntropyWithLogits"),r=y(t,"logits","sigmoidCrossEntropyWithLogits");Dt(e.shape,r.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=kn(r),s=K(r,e),i=pu(Je(xe(ae(r))));return nt(ct(n,s),i)}function AD(o,t,e,r=0,n=Ut.SUM_BY_NONZERO_WEIGHTS){let s=y(o,"multiClassLabels","sigmoidCrossEntropy"),i=y(t,"logits","sigmoidCrossEntropy"),a=null;if(e!=null&&(a=y(e,"weights","sigmoidCrossEntropy")),Dt(s.shape,i.shape,"Error in sigmoidCrossEntropy: "),r>0){let l=mt(r),u=mt(1),p=mt(.5);s=nt(K(s,ct(u,l)),K(p,l))}let c=RD(s,i);return be(c,a,n)}var dy=v({sigmoidCrossEntropy_:AD});function FD(o,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return ve((n,s,i)=>{let c=hu(s,[e],!0),l=ct(xt(s,"float32"),c);i([n,l]);let u=xe(K(l,n));return{value:kt(u,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=tr(f.shape,[e]);return[K(P(f,x),ct(xt(g,"float32"),Je(h))),K(P(f,x),ct(Je(h),xt(g,"float32")))]}}})(o,t)}function DD(o,t,e,r=0,n=Ut.SUM_BY_NONZERO_WEIGHTS){let s=y(o,"onehotLabels","softmaxCrossEntropy"),i=y(t,"logits","softmaxCrossEntropy"),a=null;if(e!=null&&(a=y(e,"weights","softmaxCrossEntropy")),Dt(s.shape,i.shape,"Error in softmaxCrossEntropy: "),r>0){let l=mt(r),u=mt(1),p=mt(s.shape[1]);s=nt(K(s,ct(u,l)),Ct(l,p))}let c=FD(s,i);return be(c,a,n)}var hy=v({softmaxCrossEntropy_:DD});function _D(o,t,e,r){let n=y(o,"indices","sparseFillEmptyRows","int32"),s=y(t,"values","sparseFillEmptyRows"),i=y(e,"denseShape","sparseFillEmptyRows","int32"),a=y(r,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(i.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${i.shape}`);if(a.rank!==0)throw new Error(`Default value should be a scalar but received shape ${a.shape}`);let c={indices:n,values:s,denseShape:i,defaultValue:a},l=T.runKernel(gi,c);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var gy=v({sparseFillEmptyRows_:_D});function PD(o,t,e){let r=y(o,"inputIndices","sparseReshape","int32"),n=y(t,"inputShape","sparseReshape","int32"),s=y(e,"newShape","sparseReshape","int32");if(r.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${r.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let i={inputIndices:r,inputShape:n,newShape:s},a=T.runKernel(xi,i);return{outputIndices:a[0],outputShape:a[1]}}var xy=v({sparseReshape_:PD});function OD(o,t,e){let r=y(o,"data","sparseSegmentMean"),n=y(t,"indices","sparseSegmentMean","int32"),s=y(e,"segmentIds","sparseSegmentMean","int32");if(r.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let i={data:r,indices:n,segmentIds:s};return T.runKernel(bi,i)}var by=v({sparseSegmentMean_:OD});function MD(o,t,e){let r=y(o,"data","sparseSegmentSum"),n=y(t,"indices","sparseSegmentSum","int32"),s=y(e,"segmentIds","sparseSegmentSum","int32");if(r.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let i={data:r,indices:n,segmentIds:s};return T.runKernel(yi,i)}var yy=v({sparseSegmentSum_:MD});function LD(o,t,e,r,n,s,i,a){let c=y(o,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);let l=y(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let u={separator:e,nGramWidths:r,leftPad:n,rightPad:s,padWidth:i,preserveShortSequences:a},p={data:c,dataSplits:l},m=T.runKernel(vi,p,u);return{nGrams:m[0],nGramsSplits:m[1]}}var Cy=v({stringNGrams_:LD});function BD(o,t,e=!0){let r=y(o,"input","stringSplit","string"),n=y(t,"delimiter","stringSplit","string");if(r.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${r.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},i={input:r,delimiter:n},a=T.runKernel(Ii,i,s);return{indices:a[0],values:a[1],shape:a[2]}}var wy=v({stringSplit_:BD});function VD(o,t){let e=y(o,"input","stringToHashBucketFast","string"),r={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return T.runKernel(Si,n,r)}var vy=v({stringToHashBucketFast_:VD});function WD(o,t,e,r=!0){let n=y(o,"input","staticRegexReplace","string"),s={pattern:t,rewrite:e,replaceGlobal:r};return T.runKernel(cn,{x:n},s)}var Iy=v({staticRegexReplace_:WD});var GD={fft:za,ifft:Yi,rfft:Ha,irfft:Au},UD={hammingWindow:B0,hannWindow:Ou,frame:Mu,stft:V0},zD={flipLeftRight:G0,grayscaleToRGB:U0,resizeNearestNeighbor:ey,resizeBilinear:ty,rgbToGrayscale:z0,rotateWithOffset:H0,cropAndResize:W0,nonMaxSuppression:K0,nonMaxSuppressionAsync:j0,nonMaxSuppressionWithScore:Y0,nonMaxSuppressionWithScoreAsync:Z0,nonMaxSuppressionPadded:Q0,nonMaxSuppressionPaddedAsync:J0,threshold:oy,transform:ry},HD={bandPart:ny,gramSchmidt:sy,qr:ay},KD={absoluteDifference:cy,computeWeightedLoss:be,cosineDistance:ly,hingeLoss:uy,huberLoss:py,logLoss:my,meanSquaredError:fy,sigmoidCrossEntropy:dy,softmaxCrossEntropy:hy},qD={sparseFillEmptyRows:gy,sparseReshape:xy,sparseSegmentMean:by,sparseSegmentSum:yy},XD={stringNGrams:Cy,stringSplit:wy,stringToHashBucketFast:vy,staticRegexReplace:Iy};var gd={};de(gd,{Serializable:()=>ol,SerializationMap:()=>Wu,getRegisteredName:()=>YD,registerClass:()=>hd});var jD=new Map,dd=new Map,ol=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},Wu=class o{constructor(){this.classNameMap={}}static getMap(){return o.instance==null&&(o.instance=new o),o.instance}static register(t){o.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function hd(o,t,e){k(o.className!=null,()=>"Class being registered does not have the static className property defined."),k(typeof o.className=="string",()=>"className is required to be a string, but got type "+typeof o.className),k(o.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t=="undefined"&&(t="Custom"),typeof e=="undefined"&&(e=o.className);let r=e,n=t+">"+r;return Wu.register(o),jD.set(n,o),dd.set(o,n),o}function YD(o){return dd.has(o)?dd.get(o):o.className}var Ie=class extends ol{minimize(t,e=!1,r){let{value:n,grads:s}=this.computeGradients(t,r);if(r!=null){let i=r.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return Qt(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return mu(t,e)}dispose(){this.iterations_!=null&&Qt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:mt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Ie,Symbol.hasInstance,{value:o=>o.minimize!=null&&o.computeGradients!=null&&o.applyGradients!=null});var Nn=class extends Ie{static get className(){return"Adadelta"}constructor(t,e,r=null){super(),this.learningRate=t,this.rho=e,this.epsilon=r,this.accumulatedGrads=[],this.accumulatedUpdates=[],r==null&&(this.epsilon=T.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,n)=>{let s=T.registeredVariables[r],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${r}/accum_grad`,variable:Et(()=>ee(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${r}/accum_var`,variable:Et(()=>ee(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[r];if(a==null)return;let c=this.accumulatedGrads[n].variable,l=this.accumulatedUpdates[n].variable;Et(()=>{let u=nt(K(c,this.rho),K(ce(a),1-this.rho)),p=K(Ct(Ee(nt(l,this.epsilon)),Ee(nt(c,this.epsilon))),a),m=nt(K(l,this.rho),K(ce(p),1-this.rho));c.assign(u),l.assign(m);let f=nt(K(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Qt(this.accumulatedGrads.map(t=>t.variable)),Qt(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,r=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(r)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var En=class extends Ie{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,n)=>{let s=T.registeredVariables[r];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${r}/accumulator`,variable:Et(()=>Ao(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(t)?t[n].tensor:t[r];if(i==null)return;let a=this.accumulatedGrads[n].variable;Et(()=>{let c=nt(a,ce(i));a.assign(c);let l=nt(K(Ct(i,Ee(nt(c,T.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Qt(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(r=>({originalName:r.name,variable:r.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var Rn=class extends Ie{static get className(){return"Adam"}constructor(t,e,r,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=r,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],Et(()=>{this.accBeta1=mt(e).variable(),this.accBeta2=mt(r).variable()}),n==null&&(this.epsilon=T.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(r=>r.name):Object.keys(t);Et(()=>{let r=ct(1,this.accBeta1),n=ct(1,this.accBeta2);e.forEach((s,i)=>{let a=T.registeredVariables[s],c=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:Et(()=>ee(a).variable(c))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:Et(()=>ee(a).variable(c))});let l=Array.isArray(t)?t[i].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,m=nt(K(u,this.beta1),K(l,1-this.beta1)),f=nt(K(p,this.beta2),K(ce(l),1-this.beta2)),d=Ct(m,r),g=Ct(f,n);u.assign(m),p.assign(f);let h=nt(K(Ct(d,nt(Ee(g),this.epsilon)),-this.learningRate),a);a.assign(h)}),this.accBeta1.assign(K(this.accBeta1,this.beta1)),this.accBeta2.assign(K(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Qt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Qt(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),Et(()=>{this.accBeta1.assign(er(this.beta1,this.iterations_+1)),this.accBeta2.assign(er(this.beta2,this.iterations_+1))});let e=t.length/2,r=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(r)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var An=class extends Ie{static get className(){return"Adamax"}constructor(t,e,r,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=r,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],Et(()=>{this.iteration=mt(0).variable(),this.accBeta1=mt(e).variable()}),n==null&&(this.epsilon=T.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(r=>r.name):Object.keys(t);Et(()=>{let r=ct(1,this.accBeta1),n=Ct(-this.learningRate,nt(K(this.iteration,this.decay),1));e.forEach((s,i)=>{let a=T.registeredVariables[s],c=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:ee(a).variable(c)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:ee(a).variable(c)});let l=Array.isArray(t)?t[i].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,m=nt(K(u,this.beta1),K(l,1-this.beta1)),f=K(p,this.beta2),d=ae(l),g=Cu(f,d);u.assign(m),p.assign(g);let h=nt(K(Ct(n,r),Ct(m,nt(g,this.epsilon))),a);a.assign(h)}),this.iteration.assign(nt(this.iteration,1)),this.accBeta1.assign(K(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Qt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Qt(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var Po=class extends Ie{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,n)=>{let s=Array.isArray(t)?t[n].tensor:t[r];if(s==null)return;let i=T.registeredVariables[r];Et(()=>{let a=nt(K(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Of(mt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var Fn=class extends Po{static get className(){return"Momentum"}constructor(t,e,r=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=r,this.accumulations=[],this.m=mt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,n)=>{let s=T.registeredVariables[r];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${r}/momentum`,variable:Et(()=>ee(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(t)?t[n].tensor:t[r];a!=null&&Et(()=>{let c,l=nt(K(this.m,i),a);this.useNesterov?c=nt(K(this.c,nt(a,K(l,this.m))),s):c=nt(K(this.c,l),s),i.assign(l),s.assign(c)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Qt(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(r=>({originalName:r.name,variable:r.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var Dn=class extends Ie{static get className(){return"RMSProp"}constructor(t,e=.9,r=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=r,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=T.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(r=>r.name):Object.keys(t)).forEach((r,n)=>{let s=T.registeredVariables[r],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${r}/rms`,variable:Et(()=>ee(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${r}/momentum`,variable:Et(()=>ee(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${r}/mg`,variable:Et(()=>ee(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[r];if(a==null)return;let c=this.accumulatedMeanSquares[n].variable,l=this.accumulatedMoments[n].variable;Et(()=>{let u=nt(K(c,this.decay),K(ce(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,m=nt(K(p,this.decay),K(a,1-this.decay)),f=Ct(K(a,this.learningRate),Ee(ct(u,nt(ce(m),this.epsilon)))),d=nt(K(l,this.momentum),f);c.assign(u),p.assign(m),l.assign(d);let g=ct(s,d);s.assign(g)}else{let p=nt(K(c,this.decay),K(ce(a),1-this.decay)),m=nt(K(l,this.momentum),Ct(K(a,this.learningRate),Ee(nt(p,this.epsilon))));c.assign(p),l.assign(m);let f=ct(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Qt(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Qt(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Qt(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,r=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(r)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(r)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(r)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var ZD=[Nn,En,Rn,An,Fn,Dn,Po];function Sy(){for(let o of ZD)hd(o)}var Id={};de(Id,{CompositeArrayBuffer:()=>ge,browserFiles:()=>ky,browserHTTPRequest:()=>Ry,concatenateArrayBuffers:()=>Wg,copyModel:()=>ex,decodeWeights:()=>Kl,decodeWeightsStream:()=>Lg,encodeWeights:()=>Og,fromMemory:()=>Ay,fromMemorySync:()=>vd,getLoadHandlers:()=>Hg,getModelArtifactsForJSON:()=>Ma,getModelArtifactsForJSONSync:()=>Gf,getModelArtifactsInfoForJSON:()=>To,getSaveHandlers:()=>zg,getWeightSpecs:()=>Kc,http:()=>Uu,isHTTPScheme:()=>Gu,listModels:()=>Jg,loadWeights:()=>Ny,moveModel:()=>ox,registerLoadRouter:()=>Ug,registerSaveRouter:()=>Gg,removeModel:()=>tx,weightsLoaderFactory:()=>Cd,withSaveHandler:()=>Fy,withSaveHandlerSync:()=>Dy});var QD="model",JD=".json",t_=".weights.bin";function Ty(o){return new Promise(t=>setTimeout(t)).then(o)}var Za=class o{constructor(t){if(!A().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(o.URL_SCHEME)&&(t=t.slice(o.URL_SCHEME.length)),(t==null||t.length===0)&&(t=QD),this.modelJsonFileName=t+JD,this.weightDataFileName=t+t_}async save(t){if(typeof document=="undefined")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=ge.join(t.weightData),r=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=ql(t,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await Ty(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let c=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;c.download=this.weightDataFileName,c.href=r,await Ty(()=>c.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:To(t)}}}};Za.URL_SCHEME="downloads://";var xd=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let r=new FileReader;r.onload=n=>{let s=JSON.parse(n.target.result),i=s.modelTopology;if(i==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:i});return}let c=Ma(s,l=>this.loadWeights(l));t(c)},r.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),r.readAsText(this.jsonFile)})}loadWeights(t){let e=[],r=[];for(let i of t)e.push(...i.weights),r.push(...i.paths);let n=this.checkManifestAndWeightFiles(t),s=r.map(i=>this.loadWeightsFile(i,n[i]));return Promise.all(s).then(i=>[e,i])}loadWeightsFile(t,e){return new Promise((r,n)=>{let s=new FileReader;s.onload=i=>{let a=i.target.result;r(a)},s.onerror=i=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],r=this.weightsFiles.map(s=>Wf(s.name)),n={};for(let s of t)s.paths.forEach(i=>{let a=Wf(i);if(e.indexOf(a)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${a}'`);if(e.push(a),r.indexOf(a)===-1)throw new Error(`Weight file with basename '${a}' is not provided.`);n[i]=this.weightsFiles[r.indexOf(a)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},e_=o=>A().getBool("IS_BROWSER")&&!Array.isArray(o)&&o.startsWith(Za.URL_SCHEME)?o_(o.slice(Za.URL_SCHEME.length)):null;ne.registerSaveRouter(e_);function o_(o="model"){return new Za(o)}function ky(o){return new xd(o)}function bd(o,t,e,r){i(o),e=e==null?0:e,r=r==null?1:r,a(e,r);let n=0,s=c=>(c.then(l=>{let u=e+ ++n/o.length*(r-e);return t(u),l}),c);function i(c){k(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function a(c,l){k(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),k(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),k(l>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${l}`)}return Promise.all(o.map(s))}async function yd(o,t){t==null&&(t={});let e=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,r=o.map(p=>e(p,t.requestInit,{isBinary:!0})),a=(t.onProgress==null?await Promise.all(r):await bd(r,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(a):await bd(a,t.onProgress,.5,1)}function $y(o,t){var e;let r=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async i=>{for(var a;n<o.length;){s||(s=(await r(o[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:c,value:l}=await s.read();if(c){n++,s=void 0,(a=t.onProgress)===null||a===void 0||a.call(t,n/o.length);continue}i.enqueue(l);return}i.close()}})}async function Ny(o,t="",e,r){return Cd(i=>yd(i,{requestInit:r}))(o,t,e)}function Cd(o){return async(t,e="",r)=>{let n=t.map(()=>!1),s={},i=r!=null?r.map(()=>!1):[],a=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,C=Qo[x]*dt(h.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:C})};r!=null?r.forEach((I,$)=>{I===h.name&&(w(),i[$]=!0)}):w(),a.push(h.name),g+=C})}),!i.every(f=>f)){let f=r.filter((d,g)=>!i[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${a.join(", ")}.`)}let c=n.reduce((f,d,g)=>(d&&f.push(g),f),[]),l=[];c.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;l.push(g)})});let u=await o(l),p={},m=0;return c.forEach(f=>{let d=t[f].paths.length,g=new ge(u.slice(m,m+d));s[f].forEach(x=>{let C=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),w=Kl(C,[x.manifestEntry]);for(let I in w)p[I]=w[I]}),m+=d}),p}}var r_="application/octet-stream",n_="application/json",rl=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(k(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=A().platform.fetch,k(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&k(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let r=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=ql(t,r);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:n_}),"model.json"),t.weightData!=null){let i=ge.join(t.weightData);e.body.append("model.weights.bin",new Blob([i],{type:r_}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:To(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let r=e.modelTopology,n=e.weightsManifest;if(r==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Ma(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),r=Kc(t.weightsManifest),n=()=>$y(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:r,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[r,n]=s_(e),s=this.weightPathPrefix||r,i=[],a=[];for(let c of t)for(let l of c.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(l)):i.push(s+l+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(t){let e=await this.getWeightUrls(t),r=Kc(t),n=await yd(e,this.loadOptions);return[r,n]}};rl.URL_SCHEME_REGEX=/^https?:\/\//;function s_(o){let t=o.lastIndexOf("/"),e=o.lastIndexOf("?"),r=o.substring(0,t),n=e>t?o.substring(e):"";return[r+"/",n]}function Gu(o){return o.match(rl.URL_SCHEME_REGEX)!=null}var Ey=(o,t)=>{if(typeof fetch=="undefined"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(o)?e=o.every(r=>Gu(r)):e=Gu(o),e)return Uu(o,t)}return null};ne.registerSaveRouter(Ey);ne.registerLoadRouter(Ey);function Uu(o,t){return new rl(o,t)}function Ry(o,t){return Uu(o,t)}var nl=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},zu=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},wd=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Ay(o,t,e,r){let n=arguments;return new wd(vd(...n))}function vd(o,t,e,r){return arguments.length===1?o.modelTopology!=null||o.weightSpecs!=null?new nl(o):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new nl({modelTopology:o})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new nl({modelTopology:o,weightSpecs:t,weightData:e,trainingConfig:r}))}function Fy(o){return new zu(o)}function Dy(o){return new zu(o)}var Sd={};de(Sd,{confusionMatrix:()=>_y});function i_(o,t,e){let r=y(o,"labels","confusionMatrix"),n=y(t,"predictions","confusionMatrix");k(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),k(r.rank===1,()=>`Expected the rank of labels to be 1, but got ${r.rank}`),k(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),k(r.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${r.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),k(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=Jc(xt(r,"int32"),e),i=Jc(xt(n,"int32"),e),a=Ya(s),c=It(a,i);return xt(c,"int32")}var _y=v({confusionMatrix_:i_});var Td={};de(Td,{draw:()=>d_,fromPixels:()=>h_,fromPixelsAsync:()=>p_,toPixels:()=>f_});var ea,Py=!1;function Oy(o,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(o==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,r=!1,n=!1,s=!1,i=!1,a=!1;if(o.data instanceof Uint8Array)e=!0;else if(typeof ImageData!="undefined"&&o instanceof ImageData)r=!0;else if(typeof HTMLVideoElement!="undefined"&&o instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement!="undefined"&&o instanceof HTMLImageElement)s=!0;else if(o.getContext!=null)i=!0;else if(typeof ImageBitmap!="undefined"&&o instanceof ImageBitmap)a=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${o.constructor.name}`);if(_i(Ea,T.backendName)!=null){let d={pixels:o},g={numChannels:t};return T.runKernel(Ea,d,g)}let[l,u]=n?[o.videoWidth,o.videoHeight]:[o.width,o.height],p;if(i)p=o.getContext("2d").getImageData(0,0,l,u).data;else if(r||e)p=o.data;else if(s||n||a){if(ea==null)if(typeof document=="undefined")if(typeof OffscreenCanvas!="undefined"&&typeof OffscreenCanvasRenderingContext2D!="undefined")ea=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ea=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ea.canvas.width=l,ea.canvas.height=u,ea.drawImage(o,0,0,l,u),p=ea.getImageData(0,0,l,u).data}let m;if(t===4)m=new Int32Array(p);else{let d=l*u;m=new Int32Array(d*t);for(let g=0;g<d;g++)for(let h=0;h<t;++h)m[g*t+h]=p[g*4+h]}return qa(m,[u,l,t],"int32")}function a_(o){return o!=null&&o.data instanceof Uint8Array}function c_(){return typeof window!="undefined"&&typeof ImageBitmap!="undefined"&&window.hasOwnProperty("createImageBitmap")}function l_(o){return o!=null&&o.width!==0&&o.height!==0}function u_(o){return c_()&&!(o instanceof ImageBitmap)&&l_(o)&&!a_(o)}async function p_(o,t=3){let e=null;if(A().getBool("WRAP_TO_IMAGEBITMAP")&&u_(o)){let r;try{r=await createImageBitmap(o,{premultiplyAlpha:"none"})}catch{r=null}r!=null&&r.width===o.width&&r.height===o.height?e=r:e=o}else e=o;return Oy(e,t)}function My(o){if(o.rank!==2&&o.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${o.rank}.`);let t=o.rank===2?1:o.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(o.dtype!=="float32"&&o.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${o.dtype}. Please use float32 or int32 tensors.`)}function m_(o){let t=(o==null?void 0:o.alpha)||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function f_(o,t){let e=y(o,"img","toPixels");if(!(o instanceof At)){let l=e;e=xt(l,"int32"),l.dispose()}My(e);let[r,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],i=await e.data(),a=e.dtype==="float32"?255:1,c=new Uint8ClampedArray(n*r*4);for(let l=0;l<r*n;++l){let u=[0,0,0,255];for(let m=0;m<s;m++){let f=i[l*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(u[0]=f*a,u[1]=f*a,u[2]=f*a):u[m]=f*a}let p=l*4;c[p+0]=Math.round(u[0]),c[p+1]=Math.round(u[1]),c[p+2]=Math.round(u[2]),c[p+3]=Math.round(u[3])}if(t!=null){Py||_i(va,T.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),Py=!0),t.width=n,t.height=r;let l=t.getContext("2d"),u=new ImageData(c,n,r);l.putImageData(u,0,0)}return e!==o&&e.dispose(),c}function d_(o,t,e){let r=y(o,"img","draw");if(!(o instanceof At)){let i=r;r=xt(i,"int32"),i.dispose()}My(r),m_(e==null?void 0:e.imageOptions);let n={image:r},s={canvas:t,options:e};T.runKernel(va,n,s)}var h_=v({fromPixels_:Oy});var kd={};de(kd,{prepareAndValidate:()=>Ly});function Ly(o,t){let e=o.shape.length,r=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(r<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${r}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[r-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[r-1]} vs. ${e}`);if(dt(o.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${o.shape}.`);let n=t.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=o.shape,c=n.slice();c.pop();let l=1;for(let p=s;p<e;++p)l*=a[p],c.push(a[p]);let u=[...wo(o.shape).map(p=>p/l),1].slice(0,s);return[c,i,l,u]}var oe={};de(oe,{assertParamsValid:()=>x_,computeFlatOffset:()=>v_,computeOutShape:()=>y_,getNormalizedAxes:()=>C_,isSliceContinous:()=>w_,maskToAxes:()=>b_,parseSliceParams:()=>I_,sliceInfo:()=>S_,startForAxis:()=>Ky,startIndicesWithElidedDims:()=>Uy,stopForAxis:()=>qy,stopIndicesWithElidedDims:()=>zy,stridesForAxis:()=>Hy,stridesWithElidedDims:()=>Vy});var $d=-2,g_=-1;function x_(o,t,e){let r=o.shape.length;k(r===t.length,()=>`Error in slice${r}D: Length of begin ${t} must match the rank of the array (${r}).`),k(r===e.length,()=>`Error in slice${r}D: Length of size ${e} must match the rank of the array (${r}).`);for(let n=0;n<r;++n)k(t[n]+e[n]<=o.shape[n],()=>`Error in slice${r}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${o.shape[n]})`)}function b_(o){let t=[],e=0;for(;o>0;)o&1&&t.push(e),o/=2,e++;return t}function y_(o,t,e){let r=[];for(let n=0;n<o.length;n++)r[n]=Math.ceil((t[n]-o[n])/e[n]);return r}function Vy(o,t,e,r){let n=[...o];for(let s=n.length;s<r.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function Wy(o,t,e){return e<=o?e:e-(t-1)}function Gy(o,t){let e=[];for(let r=0;r<o;r++)e.push(t+r);return e}function C_(o,t,e,r,n,s,i,a,c){let l=o.length,u=new Array(l),p=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],d=e+1;u=Uy(i,f,d,r,o),p=zy(a,f,d,n,o),m=Vy(s,f,d,o)}else for(let f=0;f<l;f++)u[f]=Ky(i,r,s,o,f,c),p[f]=qy(a,n,s,o,f,c),m[f]=Hy(s,f,c);return{begin:u,end:p,strides:m}}function Uy(o,t,e,r,n){let s=[...n],i=Gy(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let c=Wy(t,e,a),l=r[c];o&1<<c&&(l=0),s[a]=l}return s}function zy(o,t,e,r,n){let s=[...n],i=Gy(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let c=Wy(t,e,a),l=r[c];o&1<<c&&(l=Number.MAX_SAFE_INTEGER),s[a]=l}for(let a=0;a<s.length;a++){let c=n[a];s[a]<0&&(s[a]+=c),s[a]=ha(0,s[a],n[a])}return s}function Hy(o,t,e){let r=o[t];return(e&1<<t||r==null)&&(r=1),r}function Ky(o,t,e,r,n,s){let i=t[n],a=e[n]||1;(o&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let c=r[n];return i<0&&(i+=c),i=ha(0,i,c-1),i}function qy(o,t,e,r,n,s){let i=t[n],a=e[n]||1;(o&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let c=r[n];return i<0&&(i+=c),a>0?i=ha(0,i,c):i=ha(-1,i,c-1),i}function w_(o,t,e){let r=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){r=n;break}for(let n=r+1;n<e.length;n++)if(t[n]>0||e[n]!==o[n])return!1;return!0}function v_(o,t){let e=o.length>0?o[o.length-1]:1;for(let r=0;r<o.length-1;r++)e+=o[r]*t[r];return e}function I_(o,t,e){let r,n=o.shape.length;typeof t=="number"?r=[t,...new Array(n-1).fill(0)]:t.length<n?r=t.concat(new Array(n-t.length).fill(0)):r=t.slice(),r.forEach(i=>{k(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((i,a)=>i>=0?i:(k(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),o.shape[a]-r[a])),[r,s]}function S_(o,t,e,r,n,s,i,a,c){let l;if(r==null?(l=new Array(t.length),l.fill(1)):l=r,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:c};for(let w=0;w<p.dims;w++)u&&(1<<w&a)!==0&&p.numAddAxisAfterEllipsis++,1<<w&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:o.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};T_(p,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let w=0;w<o.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let I=!!(m.shrinkAxisMask&1<<w),$=o[w];if($===-1){h.push(I?1:-1);continue}let N=[m.beginMask&1<<w,m.endMask&1<<w],E=[m.strides[w]>0?0:-1,m.strides[w]>0?$:$-1];if(I&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[w]===1;let R=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(I){let O=m.begin[w]<0?$+m.begin[w]:m.begin[w];if(m.begin[w]=O,m.end[w]=m.begin[w]+1,O<0||O>=$)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=By(m.begin[w],0,m.strides[w],$,N,E),m.end[w]=By(m.end[w],1,m.strides[w],$,N,E);let _=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===$;f=f&&_,d=d&&(w===0&&m.strides[w]===1||_)}else f=f&&m.strides[w]===1&&R,d=d&&(w===0&&m.strides[w]===1||R);let F,D=!1;if(m.beginValid&&m.endValid?(F=m.end[w]-m.begin[w],D=!0):I?(F=1,D=!0):R&&$>=0&&(m.strides[w]<0?F=-$:F=$,D=!0),D){let _;F===0||F<0!=m.strides[w]<0?_=0:_=Math.trunc(F/m.strides[w])+(F%m.strides[w]!==0?1:0),h.push(_)}else h.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let I=m.finalShapeGatherIndices[w];I>=0?x.push(h[I]):I===$d&&x.push(1)}return{finalShapeSparse:x.filter((w,I)=>m.finalShapeGatherIndices[I]!==$d),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function T_(o,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=o.begin!=null,t.endValid=o.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let r=0;r<o.dims;r++)if(1<<r&o.ellipsisMask){let n=Math.min(t.dims-(o.dims-r)+1+o.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=r}else if(1<<r&o.newAxisMask)t.finalShapeGatherIndices.push($d),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);o.begin!=null&&(t.begin[e]=o.begin[r]),o.end!=null&&(t.end[e]=o.end[r]),t.strides[e]=o.strides[r],o.beginMask&1<<r&&(t.beginMask|=1<<e),o.endMask&1<<r&&(t.endMask|=1<<e),o.shrinkAxisMask&1<<r?(t.finalShapeGatherIndices.push(g_),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(r)),t.inputShapeGatherIndicesSparse[e]=r,e++}}function By(o,t,e,r,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let i=o<0?r+o:o;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var Xy="4.22.0";var Qa=class{static sgd(t){return new Po(t)}static momentum(t,e,r=!1){return new Fn(t,e,r)}static rmsprop(t,e=.9,r=0,n=null,s=!1){return new Dn(t,e,r,n,s)}static adam(t=.001,e=.9,r=.999,n=null){return new Rn(t,e,r,n)}static adadelta(t=.001,e=.95,r=null){return new Nn(t,e,r)}static adamax(t=.002,e=.9,r=.999,n=null,s=0){return new An(t,e,r,n,s)}static adagrad(t,e=.1){return new En(t,e)}};var k_=Qa;var $_=typeof requestAnimationFrame!="undefined"?requestAnimationFrame:typeof setImmediate!="undefined"?setImmediate:o=>o();function Hu(){return new Promise(o=>$_(()=>o()))}var S={};de(S,{ERF_A1:()=>z_,ERF_A2:()=>H_,ERF_A3:()=>K_,ERF_A4:()=>q_,ERF_A5:()=>X_,ERF_P:()=>U_,PARALLELIZE_THRESHOLD:()=>Ku,RowPartitionType:()=>Oo,SELU_SCALE:()=>G_,SELU_SCALEALPHA:()=>W_,applyActivation:()=>Ji,assertAndGetBroadcastShape:()=>St,assertAxesAreInnerMostDims:()=>oR,assertParamsConsistent:()=>N_,assignToTypedArray:()=>tP,axesAreInnerMostDims:()=>Qf,calculateShapes:()=>I0,checkEinsumDimSizes:()=>iP,checkPadOnDimRoundingMode:()=>Jt,combineLocations:()=>Zx,combineRaggedTensorToTensorShapes:()=>R_,complexWithEvenIndex:()=>Z_,complexWithOddIndex:()=>Q_,computeConv2DInfo:()=>Gi,computeConv3DInfo:()=>xx,computeDefaultPad:()=>Zf,computeDilation2DInfo:()=>t2,computeOptimalWindowSize:()=>__,computeOutAndReduceShapes:()=>eR,computeOutShape:()=>E_,computePool2DInfo:()=>Yf,computePool3DInfo:()=>e2,convertConv2DDataFormat:()=>bx,decodeEinsumEquation:()=>nP,eitherStridesOrDilationsAreOne:()=>we,expandShapeToKeepDim:()=>tr,exponent:()=>oP,exponents:()=>eP,fromStringArrayToUint8:()=>$P,fromUint8ToStringArray:()=>kP,getAxesPermutation:()=>rR,getBroadcastDims:()=>Kx,getComplexWithIndex:()=>J_,getEinsumComputePath:()=>aP,getEinsumPermutation:()=>sP,getFusedBiasGradient:()=>Qi,getFusedDyActivation:()=>Zi,getImageCenter:()=>P_,getInnerMostAxes:()=>sR,getPermuted:()=>M_,getRaggedRank:()=>F_,getReductionAxes:()=>ru,getReshaped:()=>O_,getReshapedPermuted:()=>L_,getRowPartitionTypesHelper:()=>A_,getSliceBeginCoords:()=>B_,getSliceSize:()=>V_,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>pP,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>mP,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>fP,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>gP,getSparseReshapeInputOutputMismatchErrorMessage:()=>bP,getSparseReshapeInputOutputMultipleErrorMessage:()=>xP,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>dP,getSparseReshapeNegativeOutputDimErrorMessage:()=>hP,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>vP,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>yP,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>CP,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>wP,getUndoAxesPermutation:()=>nR,isIdentityPermutation:()=>cP,log:()=>DN,mergeRealAndImagArrays:()=>j_,prepareAndValidate:()=>Ly,prepareSplitSize:()=>uP,segment_util:()=>Ed,shouldFuse:()=>ta,slice_util:()=>oe,splitRealAndImagArrays:()=>Y_,stridesOrDilationsArePositive:()=>No,tupleValuesAreOne:()=>Wi,upcastType:()=>jt,validateDefaultValueShape:()=>D_,validateInput:()=>Xa,validateUpdateShape:()=>ud,warn:()=>vo});function N_(o,t){let e=o[0].length;o.forEach((n,s)=>{k(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),k(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let r=o[0];o.forEach((n,s)=>{for(let i=0;i<e;i++)k(i===t||n[i]===r[i],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${r}) along the non-concatenated axis ${s}.`)})}function E_(o,t){let e=o[0].slice();for(let r=1;r<o.length;r++)e[t]+=o[r][t];return e}var Oo;(function(o){o[o.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",o[o.VALUE_ROWIDS=1]="VALUE_ROWIDS",o[o.ROW_LENGTHS=2]="ROW_LENGTHS",o[o.ROW_SPLITS=3]="ROW_SPLITS",o[o.ROW_LIMITS=4]="ROW_LIMITS",o[o.ROW_STARTS=5]="ROW_STARTS"})(Oo||(Oo={}));function R_(o,t,e){let r=new Array;if(e==null&&t==null)return r;if(t==null)for(;r.length<o+e.length;)r.push(-1);else r=t.slice();if(e==null)return r;if(o+e.length!==r.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${o+e.length}, but shape.rank = ${r.length}`);for(let n=1;n<e.length;++n){let s=e[n],i=r[r.length-e.length+n],a=r[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+o}] = ${s} but shape[${n+o}] = ${a}`)}else r[i]=s}return r}function A_(o){let t={FIRST_DIM_SIZE:Oo.FIRST_DIM_SIZE,VALUE_ROWIDS:Oo.VALUE_ROWIDS,ROW_LENGTHS:Oo.ROW_LENGTHS,ROW_SPLITS:Oo.ROW_SPLITS,ROW_LIMITS:Oo.ROW_LIMITS,ROW_STARTS:Oo.ROW_STARTS},e=[];for(let r of o)if(r in t)e.push(t[r]);else break;return e}function F_(o){return o.length===0?0:o[0]===Oo.FIRST_DIM_SIZE?o.length-1:o.length}function D_(o,t){if(o==null||t==null)return;let e=o.length,r=t.length;if(e>=r)throw new Error(`defaultValue.shape=${o} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${r})`);for(let n=0;n<Math.min(e,r-1);++n){let s=o[n],i=t[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${o}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-o.length}] = ${s} but ragged tensor input.flatValues.shape[${n-o.length}] = ${i}`)}}var Ku=30;function __(o){return o<=Ku?o:xa(o,Math.floor(Math.sqrt(o)))}function P_(o,t,e){let r=e*(typeof o=="number"?o:o[0]),n=t*(typeof o=="number"?o:o[1]);return[r,n]}function O_(o,t,e,r=!0){let n=[];if(r)n=n.concat(t.slice(0)),n.push(o[0]/e),n=n.concat(o.slice(1));else{n=n.concat(o[0]);let s=t.length;for(let i=0;i<s;++i)n=n.concat([o[i+1]/t[i],t[i]]);n=n.concat(o.slice(s+1))}return n}function M_(o,t,e=!0){let r=[];if(e){r.push(t);for(let n=t+1;n<o;++n)n<=2*t?(r.push(n),r.push(n-(t+1))):r.push(n)}else{let n=[],s=[];for(let i=1;i<o;++i)i>=t*2+1||i%2===1?s.push(i):n.push(i);r.push(...n),r.push(0),r.push(...s)}return r}function L_(o,t,e,r=!0){let n=[];r?n.push(o[0]/e):n.push(o[0]*e);for(let s=1;s<o.length;++s)s<=t.length?r?n.push(t[s-1]*o[s]):n.push(o[s]/t[s-1]):n.push(o[s]);return n}function B_(o,t){let e=[0];for(let r=0;r<t;++r)e.push(o[r][0]);return e}function V_(o,t,e){let r=o.slice(0,1);for(let n=0;n<e;++n)r.push(o[n+1]-t[n][0]-t[n][1]);return r}var W_=1.7580993408473768,G_=1.0507009873554805;var U_=.3275911,z_=.254829592,H_=-.284496736,K_=1.421413741,q_=-1.453152027,X_=1.061405429;function j_(o,t){if(o.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${o.length}, imag: ${t.length}.`);let e=new Float32Array(o.length*2);for(let r=0;r<e.length;r+=2)e[r]=o[r/2],e[r+1]=t[r/2];return e}function Y_(o){let t=new Float32Array(o.length/2),e=new Float32Array(o.length/2);for(let r=0;r<o.length;r+=2)t[r/2]=o[r],e[r/2]=o[r+1];return{real:t,imag:e}}function Z_(o){let t=Math.ceil(o.length/4),e=new Float32Array(t),r=new Float32Array(t);for(let n=0;n<o.length;n+=4)e[Math.floor(n/4)]=o[n],r[Math.floor(n/4)]=o[n+1];return{real:e,imag:r}}function Q_(o){let t=Math.floor(o.length/4),e=new Float32Array(t),r=new Float32Array(t);for(let n=2;n<o.length;n+=4)e[Math.floor(n/4)]=o[n],r[Math.floor(n/4)]=o[n+1];return{real:e,imag:r}}function J_(o,t){let e=o[t*2],r=o[t*2+1];return{real:e,imag:r}}function tP(o,t,e,r){o[r*2]=t,o[r*2+1]=e}function eP(o,t){let e=new Float32Array(o/2),r=new Float32Array(o/2);for(let n=0;n<Math.ceil(o/2);n++){let s=(t?2:-2)*Math.PI*(n/o);e[n]=Math.cos(s),r[n]=Math.sin(s)}return{real:e,imag:r}}function oP(o,t,e){let r=(e?2:-2)*Math.PI*(o/t),n=Math.cos(r),s=Math.sin(r);return{real:n,imag:s}}var Nd="->",rP=/->/g,jy=",",Yy="...";function nP(o,t){o=o.replace(/\s/g,"");let e=(o.length-o.replace(rP,"").length)/Nd.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Nd}").`);let[r,n]=o.split(Nd);k(r.indexOf(Yy)===-1,()=>`The ellipsis notation ("${Yy}") is not supported yet.`);let s=r.split(jy),i=s.length;if(t!==i)throw new Error(`Expected ${i} input tensors, received ${t}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);a.indexOf(f)===-1&&a.push(f)}for(let m=0;m<r.length;++m){let f=r[m];a.indexOf(f)===-1&&f!==jy&&a.push(f)}let c=new Array(s.length);for(let m=0;m<i;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);c[m]=[];for(let f=0;f<s[m].length;++f)c[m].push(a.indexOf(s[m][f]))}let l=a.length,u=n.length,p=[];for(let m=u;m<l;++m)p.push(m);return{allDims:a,summedDims:p,idDims:c}}function sP(o,t){let e=new Array(o);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let r=[];for(let n=0;n<o;++n)e[n]===-1&&r.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:r}}function iP(o,t,e){let r=new Array(o);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let i=0;i<t[n].length;++i)r[t[n][i]]===void 0?r[t[n][i]]=s[i]:k(r[t[n][i]]===s[i],()=>`Expected dimension ${r[t[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function aP(o,t){let e=o,r=[],n=0;o.length===0&&e.push(-1),n=o.length+1;for(let i=0;i<n;++i)r.push([]);let s=[];for(let i=0;i<e.length;++i){let a=e[i],c=lP(t,a);for(let l of c)s.indexOf(l)===-1&&(r[i].push(l),s.push(l))}return{path:e,steps:r}}function cP(o){return o.every((t,e)=>t===e)}function lP(o,t){let e=[];for(let r=0;r<o.length;++r)(o[r].length===0||o[r].indexOf(t)!==-1||t===-1)&&e.push(r);return e}function uP(o,t,e=0){let r=[];if(typeof t=="number")k(o.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),r=new Array(t).fill(o.shape[e]/t);else{let n=t.reduce((i,a)=>(a===-1&&(i+=1),i),0);k(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let i=t.reduce((a,c)=>c>0?a+c:a);t[s]=o.shape[e]-i}k(o.shape[e]===t.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),r=t}return r}function pP(o){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${o}`}function mP(o,t){return`indices(${o}, 0) is invalid: ${t} < 0`}function fP(o,t,e){return`indices(${o}, 0) is invalid: ${t} >= ${e}`}function dP(o,t){return`only one output dimension may be -1, not both ${o} and ${t}`}function hP(o,t){return`size ${o} must be non-negative, not ${t}`}function gP(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function xP(o,t){let e=dt(o),r=dt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${r}. inputShape=${o} outputShape= ${t}`}function bP(o,t){let e=dt(o),r=dt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${r}. inputShape=${o} outputShape=${t}`}function yP(){return"segment ids must be >= 0"}function CP(){return"segment ids are not increasing"}function wP(o,t){return`Segment id ${o} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function vP(o,t,e){return`Bad: indices[${o}] == ${t} out of range [0, ${e})`}var Ed={};de(Ed,{collectGatherOpShapeInfo:()=>TP,computeOutShape:()=>SP,segOpComputeOptimalWindowSize:()=>IP});function IP(o,t){let e=!1,r;for(o<=Ku?(r=o,e=!0):r=xa(o,Math.floor(Math.sqrt(o)));!e;)r>t||r===o?e=!0:r=xa(o,r+1);return r}function SP(o,t,e){let r=[],n=o.length;for(let s=0;s<n;s++)s!==t?r.push(o[s]):r.push(e);return r}function TP(o,t,e,r){let n=t.shape.length,s=o.shape.length;if(r!==0&&(r<-n||r>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${r}`);if(r<0&&(r+=n),r>s)throw new Error(`batchDims (${r}) must be less than rank(x) (
    ${s}).`);if(e<r)throw new Error(`batchDims (${r}) must be less than or equal to axis (${e}).`);for(let p=0;p<r;++p)if(o.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${o.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let i=o.shape[e],a=[],c=1,l=1,u=1;for(let p=0;p<r;++p)a.push(o.shape[p]),c*=o.shape[p];for(let p=r;p<e;p++)a.push(o.shape[p]),l*=o.shape[p];for(let p=r;p<n;p++)a.push(t.shape[p]);for(let p=e+1;p<s;p++)a.push(o.shape[p]),u*=o.shape[p];return{batchSize:c,sliceSize:u,outerSize:l,dimSize:i,outputShape:a}}function kP(o){try{return o.map(t=>Pa(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function $P(o){return o.map(t=>hn(t))}var ue={};de(ue,{nonMaxSuppressionV3Impl:()=>Lu,nonMaxSuppressionV4Impl:()=>Bu,nonMaxSuppressionV5Impl:()=>Vu,whereImpl:()=>_u});Sy();var oa={},Xu={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Zy(o,t){oa[o]=t}function Le(o,t){if(!(o in oa)||t!=null){let r=EP(o,t);if(r!==null)oa[o]=r;else return console.log("Could not get context for WebGL version",o),null}let e=oa[o];return e==null||e.isContextLost()?(delete oa[o],Le(o)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),oa[o])}function NP(o){if(!A().getBool("IS_SAFARI")&&typeof OffscreenCanvas!="undefined"&&o===2)return new OffscreenCanvas(300,150);if(typeof document!="undefined")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function EP(o,t){if(o!==1&&o!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t==null?NP(o):t;return e.addEventListener("webglcontextlost",r=>{r.preventDefault(),delete oa[o]},!1),A().getBool("SOFTWARE_WEBGL_ENABLED")&&(Xu.failIfMajorPerformanceCaveat=!1),o===1?e.getContext("webgl",Xu)||e.getContext("experimental-webgl",Xu):e.getContext("webgl2",Xu)}var _n;(function(o){o[o.DENSE=0]="DENSE",o[o.SHARED_BATCH=1]="SHARED_BATCH"})(_n||(_n={}));var ye;(function(o){o[o.RENDER=0]="RENDER",o[o.UPLOAD=1]="UPLOAD",o[o.PIXELS=2]="PIXELS",o[o.DOWNLOAD=3]="DOWNLOAD"})(ye||(ye={}));var pe;(function(o){o[o.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",o[o.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",o[o.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",o[o.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",o[o.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(pe||(pe={}));function ra(o,t){return[t,o]}function Qy(o,t){return o*t}function sl(o){let t=b.sizeFromShape(o),e=Math.ceil(t/4);return b.sizeToSquarishShape(e)}function Mo(o,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(o/2))]}function Jy(o,t){let[e,r]=Mo(o,t);return e*r*4}function il(o,t){let e=o,r,n,s,i,a,c,l,u,p,m;return A().getNumber("WEBGL_VERSION")===2?(r=e.R32F,n=e.R16F,s=e.RGBA16F,i=e.RGBA32F,a=e.RED,l=4,u=1,p=e.HALF_FLOAT,m=e.FLOAT,c=e.RGBA8):(r=o.RGBA,n=o.RGBA,s=o.RGBA,i=e.RGBA,a=o.RGBA,l=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,m=o.FLOAT,c=o.RGBA),{internalFormatFloat:r,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:c,downloadUnpackNumChannels:l,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:m}}function tt(o,t){let e=t();return A().getBool("DEBUG")&&RP(o),e}function RP(o){let t=o.getError();if(t!==o.NO_ERROR)throw new Error("WebGL Error: "+DP(o,t))}var AP=596e-10,FP=65504;function tC(o){return!!(A().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||o===0||AP<Math.abs(o)&&Math.abs(o)<FP)}function DP(o,t){switch(t){case o.NO_ERROR:return"NO_ERROR";case o.INVALID_ENUM:return"INVALID_ENUM";case o.INVALID_VALUE:return"INVALID_VALUE";case o.INVALID_OPERATION:return"INVALID_OPERATION";case o.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case o.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case o.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function al(o,t){return ir(o,()=>o.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function eC(o,t){let e=ir(o,()=>o.createShader(o.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(tt(o,()=>o.shaderSource(e,t)),tt(o,()=>o.compileShader(e)),o.getShaderParameter(e,o.COMPILE_STATUS)===!1)throw console.log(o.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function oC(o,t){let e=ir(o,()=>o.createShader(o.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(tt(o,()=>o.shaderSource(e,t)),tt(o,()=>o.compileShader(e)),A().get("ENGINE_COMPILE_ONLY"))return e;if(o.getShaderParameter(e,o.COMPILE_STATUS)===!1)throw _d(t,o.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var _P=/ERROR: [0-9]+:([0-9]+):/g;function _d(o,t){let e=_P.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(o);return}let r=+e[1],n=o.split(`
`),s=n.length.toString().length+2,i=n.map((p,m)=>b.rightPad((m+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let c=i.slice(0,r-1),l=i.slice(r-1,r),u=i.slice(r);console.log(c.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(l[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function rC(o){return ir(o,()=>o.createProgram(),"Unable to create WebGLProgram.")}function nC(o,t){if(tt(o,()=>o.linkProgram(t)),!A().get("ENGINE_COMPILE_ONLY")&&o.getProgramParameter(t,o.LINK_STATUS)===!1)throw console.log(o.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function Yu(o,t){if(tt(o,()=>o.validateProgram(t)),o.getProgramParameter(t,o.VALIDATE_STATUS)===!1)throw console.log(o.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function sC(o,t){let e=ir(o,()=>o.createBuffer(),"Unable to create WebGLBuffer");return tt(o,()=>o.bindBuffer(o.ARRAY_BUFFER,e)),tt(o,()=>o.bufferData(o.ARRAY_BUFFER,t,o.STATIC_DRAW)),e}function iC(o,t){let e=ir(o,()=>o.createBuffer(),"Unable to create WebGLBuffer");return tt(o,()=>o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e)),tt(o,()=>o.bufferData(o.ELEMENT_ARRAY_BUFFER,t,o.STATIC_DRAW)),e}function aC(o){return ir(o,()=>o.createTexture(),"Unable to create WebGLTexture.")}function cC(o,t){let e=A().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(o<=0||t<=0){let r=`[${o}x${t}]`;throw new Error("Requested texture size "+r+" is invalid.")}if(o>e||t>e){let r=`[${o}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+r+" greater than WebGL maximum on this browser / GPU "+n+".")}}function lC(o){return ir(o,()=>o.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Pd(o,t,e,r,n,s,i){let a=o.getAttribLocation(t,e);return a===-1?!1:(tt(o,()=>o.bindBuffer(o.ARRAY_BUFFER,r)),tt(o,()=>o.vertexAttribPointer(a,n,o.FLOAT,!1,s,i)),tt(o,()=>o.enableVertexAttribArray(a)),!0)}function PP(o,t,e){MP(o,e),tt(o,()=>o.activeTexture(o.TEXTURE0+e)),tt(o,()=>o.bindTexture(o.TEXTURE_2D,t))}function uC(o,t,e){return ir(o,()=>o.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function pC(o,t,e){return o.getUniformLocation(t,e)}function mC(o,t,e,r){tt(o,()=>PP(o,t,r)),tt(o,()=>o.uniform1i(e,r))}function Zu(o,t,e){tt(o,()=>o.bindFramebuffer(o.FRAMEBUFFER,e)),tt(o,()=>o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,t,0))}function Od(o,t){tt(o,()=>o.bindFramebuffer(o.FRAMEBUFFER,t)),tt(o,()=>o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,null,0))}function cl(o){let t=o.checkFramebufferStatus(o.FRAMEBUFFER);if(t!==o.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+OP(o,t))}function OP(o,t){switch(t){case o.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case o.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case o.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case o.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function ir(o,t,e){let r=tt(o,()=>t());if(r==null)throw new Error(e);return r}function MP(o,t){let e=o.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,r=t+o.TEXTURE0;if(r<o.TEXTURE0||r>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Pn(o,t=2){return b.sizeFromShape(o.slice(0,o.length-t))}function On(o){if(o.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[o.length>1?o[o.length-2]:1,o[o.length-1]]}function ll(o){let t=[1,1,1];return o.length===0||o.length===1&&o[0]===1||(t=[Pn(o),...On(o)]),t}function fC(o,t=!1){let e=A().getNumber("WEBGL_MAX_TEXTURE_SIZE"),r=A().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");r===1/0&&A().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(r=e/2),t&&(e=e*2,r=r*2,o=o.map((a,c)=>c>=o.length-2?b.nearestLargerEven(o[c]):o[c]),o.length===1&&(o=[2,o[0]])),o.length!==2&&(o=b.squeezeShape(o).newShape);let n=b.sizeFromShape(o),s=null;o.length<=1&&n<=e?s=[1,n]:o.length===2&&o[0]<=e&&o[1]<=e?s=o:o.length===3&&o[0]*o[1]<=e&&o[2]<=e?s=[o[0]*o[1],o[2]]:o.length===3&&o[0]<=e&&o[1]*o[2]<=e?s=[o[0],o[1]*o[2]]:o.length===4&&o[0]*o[1]*o[2]<=e&&o[3]<=e?s=[o[0]*o[1]*o[2],o[3]]:o.length===4&&o[0]<=e&&o[1]*o[2]*o[3]<=e&&(s=[o[0],o[1]*o[2]*o[3]]);let i=s!=null&&Math.max(...s)>r&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||i)if(t){let a=Pn(o),c=2,l=2;o.length&&([c,l]=On(o)),n=a*(c/2)*(l/2),s=b.sizeToSquarishShape(n).map(u=>u*2)}else s=b.sizeToSquarishShape(n);return s}function ju(o){return o%2===0}function na(o,t){if(o=o.slice(-2),t=t.slice(-2),b.arraysEqual(o,t)||!o.length||!t.length||o[0]===0||o[1]===0||t[0]===0||t[1]===0)return!0;if(o.length!==t.length){let e=o[o.length-1],r=t[t.length-1];if(e===r||ju(e)&&ju(r)&&(o[0]===1||t[0]===1))return!0}return o[1]===t[1]&&ju(o[0])&&ju(t[0])}var Ad,Fd;function dC(o){if(Ad==null){let t=Le(o);Ad=t.getParameter(t.MAX_TEXTURE_SIZE)}return Ad}function hC(o){if(Fd==null){let t=Le(o);Fd=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,Fd)}function gC(o){if(o===0)return 0;let t,e=Le(o);return qe(e,"EXT_disjoint_timer_query_webgl2")&&o===2?t=2:qe(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function qe(o,t){return o.getExtension(t)!=null}function Md(o){try{if(Le(o)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function xC(o){if(o===0)return!1;let t=Le(o);if(o===1){if(!qe(t,"OES_texture_float"))return!1}else if(!qe(t,"EXT_color_buffer_float"))return!1;return Dd(t)}function bC(o){if(o===0)return!1;let t=Le(o);if(o===1){if(!qe(t,"OES_texture_float")||!qe(t,"WEBGL_color_buffer_float"))return!1}else{if(qe(t,"EXT_color_buffer_float"))return Dd(t);let r="EXT_color_buffer_half_float";if(qe(t,r)){let n=t.getExtension(r);return LP(t,n)}return!1}return Dd(t)}function Dd(o){let t=il(o),e=o.createTexture();o.bindTexture(o.TEXTURE_2D,e),o.texImage2D(o.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0);let i=o.checkFramebufferStatus(o.FRAMEBUFFER)===o.FRAMEBUFFER_COMPLETE;return o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteTexture(e),o.deleteFramebuffer(s),i}function LP(o,t){let e=il(o,t),r=o.createTexture();o.bindTexture(o.TEXTURE_2D,r),o.texImage2D(o.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let i=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r,0);let a=o.checkFramebufferStatus(o.FRAMEBUFFER)===o.FRAMEBUFFER_COMPLETE;return o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteTexture(r),o.deleteFramebuffer(i),a}function yC(o){return o!==2?!1:Le(o).fenceSync!=null}function Lo(o,t){Array.isArray(o)||(o=[o]),o.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var st=A();st.registerFlag("HAS_WEBGL",()=>st.getNumber("WEBGL_VERSION")>0);st.registerFlag("WEBGL_VERSION",()=>Md(2)?2:Md(1)?1:0);st.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);st.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>st.get("WEBGL_VERSION")===2);st.registerFlag("WEBGL_CPU_FORWARD",()=>!0);st.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);st.registerFlag("WEBGL_PACK",()=>st.getBool("HAS_WEBGL"));st.registerFlag("WEBGL_PACK_NORMALIZATION",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_CLIP",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_REDUCE",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_LAZILY_UNPACK",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_CONV_IM2COL",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>dC(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>hC(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let o=st.getNumber("WEBGL_VERSION");return o===0?0:gC(o)});st.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>st.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Yo.isMobile());st.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>xC(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>st.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:st.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));st.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>bC(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_FENCE_API_ENABLED",()=>yC(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>st.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);st.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,o=>{if(typeof o!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${o}.`);if(o<0&&o!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${o}.`)});st.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Yo.isMobile()?1:-1,o=>{if(typeof o!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${o}.`);if(o<0&&o!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${o}.`)});st.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);st.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);st.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);st.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);st.registerFlag("WEBGL_EXP_CONV",()=>!1);st.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>st.getBool("IS_TEST"));st.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);st.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);st.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);st.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Bt(){let o,t,e,r,n,s,i,a,c,l;return A().getNumber("WEBGL_VERSION")===2?(o="#version 300 es",t="in",e="out",r="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=A().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",c="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(o="",t="attribute",e="varying",r="varying",n="texture2D",s="gl_FragColor",i="",a=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:o,attribute:t,varyingVs:e,varyingFs:r,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:c,defineRound:l}}function ho(o,t,e="index"){let r=b.computeStrides(t);return r.map((n,s)=>{let i=`int ${o[s]} = ${e} / ${n}`,a=s===r.length-1?`int ${o[s+1]} = ${e} - ${o[s]} * ${n}`:`index -= ${o[s]} * ${n}`;return`${i}; ${a};`}).join("")}function sa(o,t,e="index"){let r=b.computeStrides(t);return r.map((n,s)=>{let i=`int ${o[s]} = ${e} / outShapeStrides[${s}]`,a=s===r.length-1?`int ${o[s+1]} = ${e} - ${o[s]} * outShapeStrides[${s}]`:`index -= ${o[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function BP(o,t){let e=o.length,r=o.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=r[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${r[s+1]})`;return n}function CC(o,t,e="index"){let r=o.map((s,i)=>i),n=BP(r,t);return n.map((s,i)=>{let a=`int ${o[i]} = ${e} / ${n[i]}`,c=i===n.length-1?`int ${o[i+1]} = ${e} - ${o[i]} * ${n[i]}`:`index -= ${o[i]} * ${n[i]}`;return`${a}; ${c};`}).join("")}function Ja(o){let t=b.computeStrides(o).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function tc(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Ju=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:wC}=S;function vC(o,t,e){let r=[];if(o.forEach(f=>{let d=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?r.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(r.push(`uniform sampler2D ${f.name};`),r.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=tp(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:r.push(`uniform int ${f.name}Shape;`);break;case 2:r.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:r.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:r.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}r.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:r.push("uniform int outShape;");break;case 2:r.push("uniform ivec2 outShape;"),r.push("uniform int outShapeStrides;");break;case 3:r.push("uniform ivec3 outShape;"),r.push("uniform ivec2 outShapeStrides;");break;case 4:r.push("uniform ivec4 outShape;"),r.push("uniform ivec3 outShapeStrides;");break;default:break}r.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{r.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=r.join(`
`),s=o.map(f=>VP(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),i=t.texShape,a=Bt(),c=UP(a),l,u,p=KP(a);return t.isPacked?(l=WP(t.logicalShape,i,e.enableShapeUniforms),u=HP(a)):(l=GP(t.logicalShape,i,e.enableShapeUniforms),u=zP(a)),e.packedInputs&&(p+=YP),[p,c,u,n,l,s,e.userCode].join(`
`)}function oc(o,t=!1){let e=o.shapeInfo.logicalShape;switch(e.length){case 0:return cO(o,t);case 1:return uO(o,t);case 2:return mO(o,t);case 3:return dO(o,t);case 4:return gO(o,t);case 5:return xO(o);case 6:return bO(o);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function IC(o,t){switch(o.shapeInfo.logicalShape.length){case 0:return aO(o);case 1:return lO(o,t);case 2:return pO(o,t);case 3:return fO(o,t);default:return hO(o,t)}}function VP(o,t,e=!1,r){let n="";e?n+=IC(o,r):n+=oc(o,r);let s=o.shapeInfo.logicalShape,i=t.logicalShape;return s.length<=i.length&&(e?n+=yO(o,t):n+=CO(o,t)),n}function WP(o,t,e){switch(o.length){case 0:return SC();case 1:return ZP(o,t,e);case 2:return sO(o,t,e);case 3:return JP(o,t,e);default:return eO(o,t,e)}}function GP(o,t,e){switch(o.length){case 0:return SC();case 1:return QP(o,t,e);case 2:return iO(o,t,e);case 3:return tO(o,t,e);case 4:return oO(o,t,e);case 5:return rO(o,t);case 6:return nO(o,t);default:throw new Error(`${o.length}-D output sampling is not yet supported`)}}function UP(o){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${o.texture2D}(textureSampler, uv).r;
    }
  `}function zP(o){return`
    void setOutput(float val) {
      ${o.output} = vec4(val, 0, 0, 0);
    }
  `}function HP(o){return`
    void setOutput(vec4 val) {
      ${o.output} = val;
    }
  `}function KP(o){return`${o.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${o.varyingFs} vec2 resultUV;
    ${o.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${o.defineSpecialNaN}
    ${o.defineSpecialInf}
    ${o.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${qP}
    ${XP}
    ${jP}
  `}var qP=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,XP=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,jP=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,YP=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function SC(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function ZP(o,t,e){let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return r[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${r[1]}.0);
      }
    `:r[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${r[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      return 2 * (resTexRC.x * ${r[1]} + resTexRC.y);
    }
  `}function QP(o,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function JP(o,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(o[2]/2),s=n*Math.ceil(o[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function tO(o,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${sa(["r","c","d"],o)}
    return ivec3(r, c, d);
  }
`;let r=ho(["r","c","d"],o);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec3(r, c, d);
    }
  `}function eO(o,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(o[o.length-1]/2),s=n*Math.ceil(o[o.length-2]/2),i=s,a="",c="b, r, c";for(let l=2;l<o.length-1;l++)i*=o[o.length-l-1],a=`
      int b${l} = index / ${i};
      index -= b${l} * ${i};
    `+a,c=`b${l}, `+c;return`
    ivec${o.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      ${a}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${o.length}(${c});
    }
  `}function oO(o,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${sa(["r","c","d","d2"],o)}
      return ivec4(r, c, d, d2);
    }
  `;let r=ho(["r","c","d","d2"],o);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec4(r, c, d, d2);
    }
  `}function rO(o,t){let e=ho(["r","c","d","d2","d3"],o);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function nO(o,t){let e=ho(["r","c","d","d2","d3","d4"],o);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function sO(o,t,e){let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(o,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${r[0]}, ${r[1]}));
      }
    `;let n=Math.ceil(o[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));

      int index = resTexRC.x * ${r[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function iO(o,t,e){return b.arraysEqual(o,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:o[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:o[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${o[1]};
      int c = index - r * ${o[1]};
      return ivec2(r, c);
    }
  `}function ia(o){return`offset${o}`}function aO(o){let t=o.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),r=Bt();return`
    vec4 ${e}() {
      return ${r.texture2D}(${t}, halfCR);
    }
  `}function cO(o,t){let e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1);if(o.shapeInfo.isUniform)return`float ${r}() {return ${e};}`;let[n,s]=o.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${r}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=ia(e);if(t)return`
    float ${r}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${i});
      return sampleTexture(${e}, uv);
    }
  `;let[a,c]=o.shapeInfo.texShape;return`
    float ${r}() {
      vec2 uv = uvFromFlat(${a}, ${c}, ${i});
      return sampleTexture(${e}, uv);
    }
  `}function lO(o,t){let e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),n=o.shapeInfo.texShape,s=Bt();if(t)return`
    vec4 ${r}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let i=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${r}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function uO(o,t){let e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1);if(o.shapeInfo.isUniform)return`
      float ${r}(int index) {
        ${rc(o)}
      }
    `;let n=o.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${r}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=ia(e);return i===1?t?`
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${a});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${a});
      return sampleTexture(${e}, uv);
    }
  `}function pO(o,t){let e=o.shapeInfo.logicalShape,r=o.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),s=o.shapeInfo.texShape,i=s[0],a=s[1],c=Bt();if(s!=null&&b.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);

        return ${c.texture2D}(${r}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${a}.0, ${i}.0);

        return ${c.texture2D}(${r}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${r}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${l[0]}, ${l[1]}, row, col);
      return ${c.texture2D}(${r}, uv);
    }
  `}function mO(o,t){let e=o.shapeInfo.logicalShape,r=o.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),s=o.shapeInfo.texShape;if(s!=null&&b.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${r}, uv);
    }
  `}let{newShape:i,keptDims:a}=b.squeezeShape(e),c=i;if(c.length<e.length){let m=nc(o,c),f=["row","col"];return`
      ${oc(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${sc(f,a)});
      }
    `}if(o.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${rc(o)}
      }
    `;let l=s[0],u=s[1],p=ia(r);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${r}TexShape[0]));
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${r}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${r}TexShape[1]), 0.5);
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${r}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${r}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
        return sampleTexture(${r}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${l}, ${u}, index);
    return sampleTexture(${r}, uv);
  }
`}function fO(o,t){let e=o.shapeInfo.logicalShape,r=o.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),s=o.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=nc(o,m),g=["b","row","col"];return`
        ${IC(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${sc(g,f)});
        }
      `}let a=Bt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${a.texture2D}(${r}, uv);
    }
  `;let c=i[0],l=i[1],u=Math.ceil(e[2]/2),p=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${l}, ${p}, ${u}, b, row, col);
      return ${a.texture2D}(${r}, uv);
    }
  `}function dO(o,t){let e=o.shapeInfo.logicalShape,r=o.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),s=e[1]*e[2],i=e[2],{newShape:a,keptDims:c}=b.squeezeShape(e),l=a;if(l.length<e.length){let g=nc(o,l),h=["row","col","depth"];return`
        ${oc(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${sc(h,c)});
        }
      `}if(o.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${rc(o)}
      }
    `;let u=o.shapeInfo.texShape,p=u[0],m=u[1],f=o.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${r}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${r}, uv);
        }
      `;if(m===i&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${r}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${r}, uv);
    }
  `;let d=ia(r);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${r}Shape[1] * ${r}Shape[2];
      int stride1 = ${r}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
      return sampleTexture(${r}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${r}, uv);
      }
  `}function hO(o,t){let e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Bt();if(t)return`
    vec4 ${r}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=o.shapeInfo.logicalShape,i=s.length,a=o.shapeInfo.texShape,c=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],l=c[0],u=c[1],p=Math.ceil(s[i-1]/2),m=p*Math.ceil(s[i-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<i-1;g++)f=`int b${g}, `+f,m*=s[i-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${r}(${f}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function gO(o,t){let e=o.shapeInfo.logicalShape,r=o.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),s=e[3],i=e[2]*s,a=e[1]*i,{newShape:c,keptDims:l}=b.squeezeShape(e);if(c.length<e.length){let C=nc(o,c),w=["row","col","depth","depth2"];return`
      ${oc(C,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${sc(w,l)});
      }
    `}if(o.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${rc(o)}
      }
    `;let u=o.shapeInfo.flatOffset,p=o.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${r}Shape[3];`,g=`int stride1 = ${r}Shape[2] * stride2;`,h=`int stride0 = ${r}Shape[1] * stride1;`;if(f===a&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${r}, uv);
      }
    `;if(f===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${r}Shape[1] * ${r}Shape[2], ${r}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${r}, uv);
      }
    `;let x=ia(r);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index + ${x});
      return sampleTexture(${r}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${r}, uv);
    }
  `}function xO(o){let t=o.shapeInfo.logicalShape,e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,i=t[2]*s,a=t[1]*i,{newShape:c,keptDims:l}=b.squeezeShape(t);if(c.length<t.length){let g=nc(o,c),h=["row","col","depth","depth2","depth3"];return`
      ${oc(g)}
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        return ${r}(${sc(h,l)});
      }
    `}if(o.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${rc(o)}
      }
    `;let u=o.shapeInfo.flatOffset,p=o.shapeInfo.texShape,m=p[0],f=p[1];if(f===a&&u==null)return`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=ia(e);return`
    float ${r}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function bO(o){let t=o.shapeInfo.logicalShape,e=o.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(t);if(n.length<t.length){let h=nc(o,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${oc(h)}
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${r}(${sc(x,s)});
      }
    `}let i=t[5],a=t[4]*i,c=t[3]*a,l=t[2]*c,u=t[1]*l;if(o.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${l}, ${c}, ${a})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${rc(o)}
      }
    `;let p=o.shapeInfo.flatOffset,m=o.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&p==null)return`
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${c}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===i&&p==null)return`
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=ia(e);return`
    float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${l} + depth * ${c} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function rc(o){let t=o.name,e=b.sizeFromShape(o.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function yO(o,t){let e=o.name,r=e.charAt(0).toUpperCase()+e.slice(1),n="get"+r+"AtOutCoords",s=o.shapeInfo.logicalShape.length,i=t.logicalShape.length,a=wC(o.shapeInfo.logicalShape,t.logicalShape),c=ut(i),l=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(C=>`coords.${p[C+l]} = 0;`).join(`
`);let m="";i<2&&s>0?m="coords":m=o.shapeInfo.logicalShape.map((C,w)=>`coords.${p[w+l]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(o.shapeInfo.logicalShape)===1,x=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)i===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(a.length){let C=s-2,w=s-1;a.indexOf(C)>-1&&a.indexOf(w)>-1?f="return vec4(outputValue.x);":a.indexOf(C)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(w)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${c} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${r}(${m});
      ${f}
    }
  `}function CO(o,t){let e=o.name,r=e.charAt(0).toUpperCase()+e.slice(1),n="get"+r+"AtOutCoords",s=t.texShape,i=o.shapeInfo.texShape,a=o.shapeInfo.logicalShape.length,c=t.logicalShape.length;if(!o.shapeInfo.isUniform&&a===c&&o.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=ut(c),u=wC(o.shapeInfo.logicalShape,t.logicalShape),p=c-a,m,f=["x","y","z","w","u","v"];a===0?m="":c<2&&u.length>=1?m="coords = 0;":m=u.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let d="";return c<2&&a>0?d="coords":d=o.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+p]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${r}(${d});
    }
  `}function ut(o){if(o<=1)return"int";if(o===2)return"ivec2";if(o===3)return"ivec3";if(o===4)return"ivec4";if(o===5)return"ivec5";if(o===6)return"ivec6";throw Error(`GPU for rank ${o} is not yet supported`)}function tp(o,t,e){let{newShape:r,keptDims:n}=b.squeezeShape(t),s=t.length,i=o&&s===3&&t[0]===1,a=i?t.slice(1):r,c=!o&&s>1&&!b.arraysEqual(t,e)&&r.length<s||i;return{useSqueezeShape:c,uniformShape:c?a:t,keptDims:n}}function nc(o,t){let e=JSON.parse(JSON.stringify(o));return e.shapeInfo.logicalShape=t,e}function sc(o,t){return t.map(e=>o[e]).join(", ")}function kC(o,t,e,r){let n=e.map((u,p)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),i={logicalShape:r.shape,texShape:r.texData.texShape,isUniform:!1,isPacked:r.texData.isPacked,flatOffset:null},a=vC(n,i,t),c=oC(o.gl,a),l=o.createProgram(c);return A().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:c,source:a,webGLProgram:l,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(o.buildVao(l),Object.assign({program:t,fragmentShader:c,source:a,webGLProgram:l,inShapeInfos:s,outShapeInfo:i},Ld(o,t,l)))}function Ld(o,t,e){let r=[],n=[],s,i,a,c=null,l=null;l=o.getUniformLocation(e,"NAN",!1),A().getNumber("WEBGL_VERSION")===1&&(c=o.getUniformLocation(e,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let m={name:p,uniform:o.getUniformLocation(e,p,u),offset:o.getUniformLocation(e,`offset${p}`,u)};t.enableShapeUniforms&&(m.shape=o.getUniformLocation(e,`${p}Shape`,u),m.texShape=o.getUniformLocation(e,`${p}TexShape`,u)),r.push(m)}if(t.enableShapeUniforms&&(s=o.getUniformLocation(e,"outShape",u),a=o.getUniformLocation(e,"outShapeStrides",u),i=o.getUniformLocation(e,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(o.getUniformLocation(e,p.name,u));return{variablesLocations:r,customUniformLocations:n,infLoc:c,nanLoc:l,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function TC(o,t){if(o.length!==t.length)throw Error(`Binary was compiled with ${o.length} inputs, but was executed with ${t.length} inputs`);o.forEach((e,r)=>{let n=e.logicalShape,s=t[r],i=s.shape;if(!b.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(e.isUniform&&s.isUniform)return;let a=e.texShape,c=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(a,c))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${c} must match`)})}function $C(o,t,e,r,n){t.program.enableShapeUniforms||(TC(t.inShapeInfos,e),TC([t.outShapeInfo],[r]));let s=r.texData.texture,i=r.texData.texShape;r.texData.isPacked?o.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):o.setOutputMatrixTexture(s.texture,i[0],i[1]),o.setProgram(t.webGLProgram),o.bindVertexArray(t.webGLProgram.vao),A().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&o.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&o.gl.uniform1f(t.nanLoc,NaN);for(let c=0;c<e.length;++c){let l=e[c],{uniform:u,offset:p,shape:m,texShape:f}=t.variablesLocations[c];if(m){let{uniformShape:d}=tp(t.program.packedInputs,l.shape,l.texData.texShape);switch(d.length){case 1:o.gl.uniform1iv(m,new Int32Array(d));break;case 2:o.gl.uniform2iv(m,new Int32Array(d));break;case 3:o.gl.uniform3iv(m,new Int32Array(d));break;case 4:o.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&o.gl.uniform2i(f,l.texData.texShape[0],l.texData.texShape[1]),u!=null){if(l.isUniform){if(b.sizeFromShape(l.shape)<2)o.gl.uniform1f(u,l.uniformValues[0]);else{let d=l.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),o.gl.uniform1fv(u,d)}continue}l.texData.slice!=null&&p!=null&&o.gl.uniform1i(p,l.texData.slice.flatOffset),o.setInputMatrixTexture(l.texData.texture.texture,u,c)}}let a=t.outShapeLocation;if(a)switch(r.shape.length){case 1:o.gl.uniform1iv(a,new Int32Array(r.shape));break;case 2:o.gl.uniform2iv(a,new Int32Array(r.shape));break;case 3:o.gl.uniform3iv(a,new Int32Array(r.shape));break;case 4:o.gl.uniform4iv(a,new Int32Array(r.shape));break;default:break}if(t.outShapeStridesLocation){let c=b.computeStrides(r.shape);switch(r.shape.length){case 2:o.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(c));break;case 3:o.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(c));break;case 4:o.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(c));break;default:break}}if(t.outTexShapeLocation&&o.gl.uniform2i(t.outTexShapeLocation,r.texData.texShape[0],r.texData.texShape[1]),t.program.customUniforms&&n)for(let c=0;c<t.program.customUniforms.length;++c){let l=t.program.customUniforms[c],u=t.customUniformLocations[c],p=n[c];if(l.type==="float")o.gl.uniform1fv(u,p);else if(l.type==="vec2")o.gl.uniform2fv(u,p);else if(l.type==="vec3")o.gl.uniform3fv(u,p);else if(l.type==="vec4")o.gl.uniform4fv(u,p);else if(l.type==="int")o.gl.uniform1iv(u,p);else if(l.type==="ivec2")o.gl.uniform2iv(u,p);else if(l.type==="ivec3")o.gl.uniform3iv(u,p);else if(l.type==="ivec4")o.gl.uniform4iv(u,p);else throw Error(`uniform type ${l.type} is not supported yet.`)}o.executeProgram()}function NC(o,t,e){let r="";t.concat(e).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(o.enableShapeUniforms&&!i.isUniform){let c=i.texData.texShape,{useSqueezeShape:l,uniformShape:u,keptDims:p}=tp(o.packedInputs,i.shape,c),m="",f="",d="";if(u.length===1&&o.packedInputs){let $=[Math.ceil(c[0]/2),Math.ceil(c[1]/2)];m=`${$[0]>1}_${$[1]>1}`}else if(u.length===2&&!o.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!o.packedInputs){let $=b.computeStrides(u);d=`${$[0]===c[1]}_${$[$.length-1]===c[1]}`}let g=i.shape.length,h=u.length===2&&b.arraysEqual(i.shape,c),x=b.sizeFromShape(i.shape)===1,C=S.getBroadcastDims(i.shape,e.shape),w=!o.packedInputs&&g===e.shape.length&&b.arraysEqual(c,e.texData.texShape),I=o.packedInputs||u.length>2?"":`${c[0]>1}_${c[1]>1}`;r+=`${g}_${w}_${l?p:""}_${u.length}_${x}_${C}_${h}_${m}_${f}_${d}_${I}_${a}`}else{let c=i.isUniform?"uniform":i.texData.texShape;r+=`${i.shape}_${c}_${a}`}});let n=o.userCode,s=o.constructor.name;return s+="_"+r+"_"+n+`${A().getNumber("WEBGL_VERSION")}`,s}function Nt(o){return A().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&o<=4}var ep=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=_n.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Bt();this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?sa(["r","c","d"],t):ho(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var op=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=_n.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Bt();this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?sa(["r","c","d"],t):ho(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var rp=class{constructor(t){this.variableNames=["A"],this.outTexUsage=ye.DOWNLOAD;let e=Bt();this.outputShape=t,this.userCode=`
      ${Ju}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var np=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=ye.DOWNLOAD;let e=Bt();this.outputShape=t,this.userCode=`
      ${Ju}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var IO={R:0,G:1,B:2,A:3},ul=class{constructor(t,e=!1,r="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=Bt();this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<r.length;a++){let c=r[a];i+=`
          if(offset == ${a}) {
            result = values[${IO[c]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?tc():Ja(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${r.length});

        flatIndex = idiv(flatIndex, ${r.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${i}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var sp=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let r=Bt();this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let c=i*2+a;n+=`
          localCoords = coords;
          if(localCoords[2] + ${a} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${a};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${r.texture2D}(A, uv);

            if (offset == 0) {
              result[${c}] = values[0];
            } else if (offset == 1) {
              result[${c}] = values[1];
            } else if (offset == 2) {
              result[${c}] = values[2];
            } else {
              result[${c}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?tc():Ja(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${r.output} = ${s};
        }
    `}};function EC(o){let t=Bt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return eC(o,e)}function RC(o){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return sC(o,t)}function AC(o){let t=new Uint16Array([0,1,2,2,1,3]);return iC(o,t)}function pl(o,t,e,r,n,s){cC(t,e);let i=aC(o),a=o.TEXTURE_2D;return tt(o,()=>o.bindTexture(a,i)),tt(o,()=>o.texParameteri(a,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE)),tt(o,()=>o.texParameteri(a,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)),tt(o,()=>o.texParameteri(a,o.TEXTURE_MIN_FILTER,o.NEAREST)),tt(o,()=>o.texParameteri(a,o.TEXTURE_MAG_FILTER,o.NEAREST)),A().getNumber("WEBGL_VERSION")===1?tt(o,()=>o.texImage2D(a,0,r,t,e,0,n,s,null)):tt(o,()=>o.texStorage2D(a,1,r,t,e)),tt(o,()=>o.bindTexture(o.TEXTURE_2D,null)),{texture:i,texShape:[e,t]}}function Bd(o){return o.internalFormatFloat}function FC(o,t,e,r){let[n,s]=ra(t,e);return pl(o,n,s,Bd(r),r.textureFormatFloat,o.FLOAT)}function Vd(o){return o.internalFormatHalfFloat}function DC(o,t,e,r){let[n,s]=ra(t,e);return pl(o,n,s,Vd(r),r.textureFormatFloat,r.textureTypeHalfFloat)}function Wd(o){return o.downloadTextureFormat}function _C(o,t,e,r){let[n,s]=ra(t,e);return pl(o,n,s,Wd(r),o.RGBA,o.UNSIGNED_BYTE)}function Gd(o){return o.internalFormatPackedFloat}function PC(o,t,e,r){let[n,s]=Mo(t,e);return pl(o,n,s,Gd(r),o.RGBA,o.FLOAT)}function Ud(o){return o.internalFormatPackedHalfFloat}function OC(o,t,e,r){let[n,s]=Mo(t,e);return pl(o,n,s,Ud(r),o.RGBA,r.textureTypeHalfFloat)}function MC(o,t,e){return tt(o,()=>o.bindBuffer(o.ARRAY_BUFFER,e)),Pd(o,t,"clipSpacePos",e,3,20,0)&&Pd(o,t,"uv",e,2,20,12)}function LC(o,t,e,r,n,s){tt(o,()=>o.bindTexture(o.TEXTURE_2D,t));let i,a,c;n instanceof Uint8Array?(i=new Uint8Array(e*r*4),a=o.UNSIGNED_BYTE,c=o.RGBA):(i=new Float32Array(e*r*4),a=o.FLOAT,c=s.internalFormatPackedFloat),i.set(n),A().getNumber("WEBGL_VERSION")===2?tt(o,()=>o.texSubImage2D(o.TEXTURE_2D,0,0,0,e,r,o.RGBA,a,i)):tt(o,()=>o.texImage2D(o.TEXTURE_2D,0,c,e,r,0,o.RGBA,a,i)),tt(o,()=>o.bindTexture(o.TEXTURE_2D,null))}function BC(o,t,e){tt(o,()=>o.bindTexture(o.TEXTURE_2D,t)),e.data instanceof Uint8Array?A().getNumber("WEBGL_VERSION")===2?tt(o,()=>o.texSubImage2D(o.TEXTURE_2D,0,0,0,e.width,e.height,o.RGBA,o.UNSIGNED_BYTE,e.data)):tt(o,()=>o.texImage2D(o.TEXTURE_2D,0,o.RGBA,e.width,e.height,0,o.RGBA,o.UNSIGNED_BYTE,e.data)):A().getNumber("WEBGL_VERSION")===2?tt(o,()=>o.texSubImage2D(o.TEXTURE_2D,0,0,0,o.RGBA,o.UNSIGNED_BYTE,e)):tt(o,()=>o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e)),tt(o,()=>o.bindTexture(o.TEXTURE_2D,null))}function VC(o,t,e,r){let n=o.createBuffer();tt(o,()=>o.bindBuffer(o.PIXEL_PACK_BUFFER,n));let a=4*4*t*e;return tt(o,()=>o.bufferData(o.PIXEL_PACK_BUFFER,a,o.STREAM_READ)),tt(o,()=>o.readPixels(0,0,e,t,o.RGBA,o.FLOAT,0)),tt(o,()=>o.bindBuffer(o.PIXEL_PACK_BUFFER,null)),n}function WC(o,t,e){let r=o,n=new Float32Array(e);return r.bindBuffer(r.PIXEL_PACK_BUFFER,t),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,n),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),n}function GC(o,t,e,r){let[n,s]=ra(t,e),i=4,a=new Uint8Array(Qy(t*e,i));return tt(o,()=>o.readPixels(0,0,n,s,r.downloadTextureFormat,o.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function UC(o,t,e,r,n,s,i,a){let c=o,l=new Float32Array(Jy(s,i));return c.bindBuffer(c.PIXEL_PACK_BUFFER,t),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,l),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),l}function zC(o,t,e){let r=new Float32Array(t*e*4);return tt(o,()=>o.readPixels(0,0,e,t,o.RGBA,o.FLOAT,r)),r}var ic=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=A().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,Zy(e,t)):this.gl=Le(e),t=this.gl,A().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>tt(s,()=>s.createVertexArray()),this.bindVertexArray=i=>tt(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>tt(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>tt(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>tt(t,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>tt(t,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>tt(t,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>tt(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let r="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),A().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=al(this.gl,s),qe(this.gl,i))this.textureHalfFloatExtension=al(this.gl,i);else if(A().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(r),qe(this.gl,n))this.colorBufferHalfFloatExtension=al(this.gl,n);else if(A().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(r="EXT_color_buffer_float",qe(this.gl,r))this.colorBufferFloatExtension=this.gl.getExtension(r);else if(qe(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=RC(this.gl),this.indexBuffer=AC(this.gl),this.framebuffer=lC(this.gl),this.textureConfig=il(this.gl,this.textureHalfFloatExtension)}get debug(){return A().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;tt(t,()=>t.finish()),tt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),tt(t,()=>t.deleteFramebuffer(this.framebuffer)),tt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),tt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),tt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),FC(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),DC(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),_C(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),BC(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,r,n){this.throwIfDisposed(),LC(this.gl,t,e,r,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),OC(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),PC(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(Od(this.gl,this.framebuffer),this.outputTexture=null),tt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,r){return this.downloadMatrixDriver(t,()=>GC(this.gl,e,r,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,r,n,s,i){return UC(this.gl,t,e,r,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return WC(this.gl,t,e)}createBufferFromTexture(t,e,r){this.bindTextureToFrameBuffer(t);let n=VC(this.gl,e,r,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,r;if(A().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),r=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},e=s}else A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),r=()=>this.isQueryAvailable(e,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):r=()=>!0;return{query:e,isFencePassed:r}}downloadMatrixFromPackedTexture(t,e,r){return this.downloadMatrixDriver(t,()=>zC(this.gl,e,r))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=EC(e));let r=rC(e);tt(e,()=>e.attachShader(r,this.vertexShader)),tt(e,()=>e.attachShader(r,t)),nC(e,r);let n=Object.assign(r,{vao:this.createVertexArray()});return this.debug&&Yu(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;tt(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),MC(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(tt(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&Yu(this.gl,this.program),tt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,r=!0){return this.throwIfDisposed(),r?uC(this.gl,t,e):pC(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),tt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,r){this.throwIfDisposed(),this.throwIfNoProgram(),mC(this.gl,t,e,r)}setOutputMatrixTexture(t,e,r){this.setOutputMatrixTextureDriver(t,r,e)}setOutputPackedMatrixTexture(t,e,r){this.throwIfDisposed();let[n,s]=Mo(e,r);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,r,n){this.setOutputMatrixWriteRegionDriver(r,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,r,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Yu(this.gl,this.program),cl(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}tt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),tt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=al(this.gl,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let r=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=r.createQuery();return r.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,r=this.getQueryTimerExtensionWebGL2();e.endQuery(r.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let r=this.gl;return r.getQueryParameter(t,r.QUERY_RESULT)/1e6}else{let r=this.getQueryTimerExtensionWebGL1();return r.getQueryObjectEXT(t,r.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let r=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=r.getQueryParameter(t,r.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let r=this.getQueryTimerExtensionWebGL1(),n=r.getQueryObjectEXT(t,r.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(r.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=TO(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:r}=this.itemsToPoll[e];r()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let r;"setTimeoutCustom"in A().platform&&(r=A().platform.setTimeoutCustom.bind(A().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,r)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Zu(this.gl,t,this.framebuffer),this.debug&&cl(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Zu(this.gl,this.outputTexture,this.framebuffer),this.debug&&cl(this.gl)):Od(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let r=e();return this.unbindTextureToFrameBuffer(),r}setOutputMatrixTextureDriver(t,e,r){this.throwIfDisposed();let n=this.gl;Zu(n,t,this.framebuffer),this.debug&&cl(n),this.outputTexture=t,tt(n,()=>n.viewport(0,0,e,r)),tt(n,()=>n.scissor(0,0,e,r))}setOutputMatrixWriteRegionDriver(t,e,r,n){this.throwIfDisposed(),tt(this.gl,()=>this.gl.scissor(t,e,r,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function TO(o){let t=0;for(;t<o.length&&o[t]();++t);return t-1}var Ch={};de(Ch,{addImpl:()=>Kd,bincountImpl:()=>lc,bincountReduceImpl:()=>ip,bitwiseAndImpl:()=>qd,castImpl:()=>Hd,ceilImpl:()=>Xd,concatImpl:()=>ap,equalImpl:()=>jd,expImpl:()=>Zd,expm1Impl:()=>Jd,floorDivImpl:()=>eh,floorImpl:()=>th,gatherNdImpl:()=>cp,gatherV2Impl:()=>lp,greaterEqualImpl:()=>rh,greaterImpl:()=>oh,lessEqualImpl:()=>sh,lessImpl:()=>nh,linSpaceImpl:()=>up,logImpl:()=>ih,maxImpl:()=>pp,maximumImpl:()=>ah,minimumImpl:()=>ch,multiplyImpl:()=>ml,negImpl:()=>lh,notEqualImpl:()=>uh,prodImpl:()=>ph,raggedGatherImpl:()=>mp,raggedRangeImpl:()=>fp,raggedTensorToTensorImpl:()=>dp,rangeImpl:()=>hp,rsqrtImpl:()=>fh,scatterImpl:()=>go,sigmoidImpl:()=>ww,simpleAbsImpl:()=>zd,sliceImpl:()=>hh,sparseFillEmptyRowsImpl:()=>gp,sparseReshapeImpl:()=>xp,sparseSegmentReductionImpl:()=>pc,sqrtImpl:()=>Sw,squaredDifferenceImpl:()=>gh,staticRegexReplaceImpl:()=>xh,stridedSliceImpl:()=>bp,stringNGramsImpl:()=>yp,stringSplitImpl:()=>Cp,stringToHashBucketFastImpl:()=>wp,subImpl:()=>yh,tileImpl:()=>vp,topKImpl:()=>Ip,transposeImpl:()=>uc,uniqueImpl:()=>Sp});function W(o,t){Array.isArray(o)||(o=[o]),o.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function zd(o){let t=new Float32Array(o.length);for(let e=0;e<o.length;++e)t[e]=Math.abs(o[e]);return t}var kO=o=>{let{x:t}=o.inputs,e=o.backend;W(t,"abs");let r=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return r=zd(n),e.makeOutput(r,t.shape,t.dtype)},HC={kernelName:"Abs",backendName:"cpu",kernelFunc:kO};function ht(o){return(t,e,r,n,s)=>{let i=S.assertAndGetBroadcastShape(t,e),a=i.length,c=b.computeStrides(i),l=b.sizeFromShape(i),u=b.getTypedArrayFromDType(s,l),p=t.length,m=e.length,f=b.computeStrides(t),d=b.computeStrides(e),g=S.getBroadcastDims(t,i),h=S.getBroadcastDims(e,i);if(g.length+h.length===0)for(let x=0;x<u.length;++x)u[x]=o(r[x%r.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let C=b.indexToLoc(x,a,c),w=C.slice(-p);g.forEach(E=>w[E]=0);let I=b.locToIndex(w,p,f),$=C.slice(-m);h.forEach(E=>$[E]=0);let N=b.locToIndex($,m,d);u[x]=o(r[I],n[N])}return[u,i]}}function re(o){let{inputs:t,backend:e}=o,{real:r,imag:n}=t,s=e.data.get(r.dataId).values,i=e.data.get(n.dataId).values,a=e.makeTensorInfo(r.shape,"complex64"),c=e.data.get(a.dataId);return c.complexTensorInfos={real:e.makeTensorInfo(r.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",i)},a}var KC={kernelName:es,backendName:"cpu",kernelFunc:re};function ac(o,t,e="float32"){if(e==="complex64"){let n=ac(o,t,"float32"),s=ac(o,t,"float32");return re({inputs:{real:n,imag:s},backend:o})}let r=b.makeZerosTypedArray(b.sizeFromShape(t),e);return o.makeTensorInfo(t,e,r)}function Ce(o){let{inputs:t,backend:e}=o,{x:r}=t;return e.incRef(r.dataId),{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}var qC={kernelName:qo,backendName:"cpu",kernelFunc:Ce};function eo(o){let{inputs:t,backend:e}=o,{input:r}=t,n=e.data.get(r.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var XC={kernelName:oi,backendName:"cpu",kernelFunc:eo};function Hd(o,t,e,r){if(r==="int32"){let n=Int32Array.from(o);return[t,"int32",n]}if(r==="bool"){let n=b.toTypedArray([0],e),[s,i]=ht((a,c)=>a!==c?1:0)(t,[],o,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${r}`)}function oo(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{dtype:s}=r;if(s==="complex64"){if(n.dtype==="complex64")return Ce({inputs:{x:n},backend:e});let u=ac(e,n.shape,n.dtype),p=oo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=re({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let u=eo({inputs:{input:n},backend:e}),p=oo({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!b.hasEncodingLoss(n.dtype,s)){let u=Ce({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=e.data.get(n.dataId).values,[a,c,l]=Hd(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,c,l)}var jC={kernelName:Ko,backendName:"cpu",kernelFunc:oo};function wt(o,t,e,r){return e==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,c=s;W([i,a],o);let l=c.data.get(i.dataId).values,u=c.data.get(a.dataId).values,p=i.dtype==="string"?S.fromUint8ToStringArray(l):l,m=i.dtype==="string"?S.fromUint8ToStringArray(u):u,f=r||i.dtype,[d,g]=t(i.shape,a.shape,p,m,f);return c.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,c=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let l=oo({inputs:{x:i},backend:c,attrs:{dtype:"complex64"}}),u=c.data.get(l.dataId),p=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=c.data.get(p.dataId).values,d=c.data.get(m.dataId).values,g=oo({inputs:{x:a},backend:c,attrs:{dtype:"complex64"}}),h=c.data.get(g.dataId),x=h.complexTensorInfos.real,C=h.complexTensorInfos.imag,w=c.data.get(x.dataId).values,I=c.data.get(C.dataId).values,[$,N,E]=e(i.shape,a.shape,f,d,w,I),R=c.makeTensorInfo(E,"float32",$),F=c.makeTensorInfo(E,"float32",N),D=re({inputs:{real:R,imag:F},backend:c});return c.disposeIntermediateTensorInfo(l),c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(R),c.disposeIntermediateTensorInfo(F),D}else{let l=c.data.get(i.dataId).values,u=c.data.get(a.dataId).values,p=r||i.dtype,[m,f]=t(i.shape,a.shape,l,u,p);return c.makeTensorInfo(f,p,m)}}}function cc(o){return(t,e,r,n,s,i)=>{let a=S.assertAndGetBroadcastShape(t,e),c=b.sizeFromShape(a),l=a.length,u=b.computeStrides(a),p=b.getTypedArrayFromDType("float32",c),m=b.getTypedArrayFromDType("float32",c),f=S.getBroadcastDims(t,a),d=S.getBroadcastDims(e,a),g=S.mergeRealAndImagArrays(r,n),h=S.mergeRealAndImagArrays(s,i),x=t.length,C=b.computeStrides(t),w=e.length,I=b.computeStrides(e);if(f.length+d.length===0)for(let $=0;$<p.length;$++){let N=$%g.length,E=$%h.length,R=o(g[N*2],g[N*2+1],h[E*2],h[E*2+1]);p[$]=R.real,m[$]=R.imag}else for(let $=0;$<p.length;$++){let N=b.indexToLoc($,l,u),E=N.slice(-x);f.forEach(O=>E[O]=0);let R=b.locToIndex(E,x,C),F=N.slice(-w);d.forEach(O=>F[O]=0);let D=b.locToIndex(F,w,I),_=o(g[R*2],g[R*2+1],h[D*2],h[D*2+1]);p[$]=_.real,m[$]=_.imag}return[p,m,a]}}var Kd=ht(((o,t)=>o+t)),$O=cc(((o,t,e,r)=>({real:o+e,imag:t+r}))),Bo=wt("Add",Kd,$O),YC={kernelName:"Add",backendName:"cpu",kernelFunc:Bo};function lc(o,t,e,r,n){let s=b.sizeFromShape(r),i=b.makeZerosTypedArray(n,e);for(let a=0;a<o.length;a++){let c=o[a];if(c<0)throw new Error("Input x must be non-negative!");c>=n||(s>0?i[c]+=t[a]:i[c]+=1)}return i}function ip(o,t,e,r=!1){let n=o.shape[0],s=o.shape[1],i=et([n,e],t.dtype);for(let a=0;a<n;a++)for(let c=0;c<s;c++){let l=o.get(a,c);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(r?i.set(1,a,l):t.size>0?i.set(i.get(a,l)+t.get(a,c),a,l):i.set(i.get(a,l)+1,a,l))}return i}var qd=ht(((o,t)=>o&t)),NO=wt(Tr,qd),ZC={kernelName:Tr,backendName:"cpu",kernelFunc:NO};function se(o){return(t,e,r)=>{let n=b.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=o(t[s],r);return n}}function it(o,t,e){let r=se(t);return Re(o,r,e)}function Re(o,t,e){return({inputs:r,attrs:n,backend:s})=>{let{x:i}=r;W(i,o);let a=s,c=a.data.get(i.dataId).values,l;if(i.dtype==="string"){if(!Array.isArray(c))throw new Error("String tensor's value was not an instance of Array");l=S.fromUint8ToStringArray(c)}else l=c;let u=e||i.dtype,p=t(l,u,n);return a.makeTensorInfo(i.shape,u,p)}}var Xd=se(o=>Math.ceil(o)),EO=Re(kr,Xd),QC={kernelName:kr,backendName:"cpu",kernelFunc:EO};function ap(o,t,e,r){let n=b.getArrayFromDType(e,b.sizeFromShape(t));if(r&&e!=="string"){let s=0;o.forEach(i=>{let a=b.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;o.forEach(i=>{let a=e==="string"?S.fromUint8ToStringArray(i.vals):i.vals,c=0;for(let l=0;l<i.shape[0];++l){let u=l*t[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[c++]}s+=i.shape[1]})}return n}var jd=ht((o,t)=>o===t?1:0),Yd=wt(Rr,jd,null,"bool"),JC={kernelName:Rr,backendName:"cpu",kernelFunc:Yd};var Zd=se(o=>Math.exp(o)),Qd=Re("Exp",Zd,"float32"),tw={kernelName:"Exp",backendName:"cpu",kernelFunc:Qd};var Jd=se(o=>Math.expm1(o)),RO=Re(Ar,Jd),ew={kernelName:Ar,backendName:"cpu",kernelFunc:RO};var th=se(o=>Math.floor(o)),AO=Re(Fr,th),ow={kernelName:Fr,backendName:"cpu",kernelFunc:AO};var eh=ht((o,t)=>Math.floor(o/t)),FO=wt(Dr,eh,null,"int32"),rw={kernelName:Dr,backendName:"cpu",kernelFunc:FO};function cp(o,t,e,r,n,s,i,a,c){let l=et([r,s],e);for(let u=0;u<r;u++){let p=[],m=0;for(let f=0;f<n;f++){let d=o[u*n+f];m+=d*i[f],p.push(d)}if(m<0||m>=c/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let f=0;f<s;f++)l.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}function lp(o,t,e){let r=et(e,o.dtype);for(let n=0;n<r.size;++n){let i=r.indexToLoc(n).slice(),a=i[0],c=i[2],l=t.locToIndex([a,c]);i[2]=t.values[l];let u=o.locToIndex(i);0<=u&&u<o.values.length&&(r.values[n]=o.values[u])}return r}var oh=ht((o,t)=>o>t?1:0),DO=wt(_r,oh,null,"bool"),nw={kernelName:_r,backendName:"cpu",kernelFunc:DO};var rh=ht((o,t)=>o>=t?1:0),_O=wt(Pr,rh,null,"bool"),sw={kernelName:Pr,backendName:"cpu",kernelFunc:_O};var nh=ht((o,t)=>o<t?1:0),PO=wt(Br,nh,null,"bool"),iw={kernelName:Br,backendName:"cpu",kernelFunc:PO};var sh=ht((o,t)=>o<=t?1:0),OO=wt(Vr,sh,null,"bool"),aw={kernelName:Vr,backendName:"cpu",kernelFunc:OO};function up(o,t,e){let r=(t-o)/(e-1),n=b.makeZerosTypedArray(e,"float32");n[0]=o;for(let s=1;s<n.length;s++)n[s]=n[s-1]+r;return n}var ih=se(o=>Math.log(o)),MO=Re("Log",ih),cw={kernelName:"Log",backendName:"cpu",kernelFunc:MO};function pp(o,t,e,r){let n=b.getTypedArrayFromDType(r,b.sizeFromShape(e));for(let s=0;s<n.length;++s){let i=s*t,a=o[i];for(let c=0;c<t;++c){let l=o[i+c];(Number.isNaN(l)||l>a)&&(a=l)}n[s]=a}return n}var ah=ht(((o,t)=>Math.max(o,t))),LO=wt(Hr,ah),lw={kernelName:Hr,backendName:"cpu",kernelFunc:LO};var ch=ht(((o,t)=>Math.min(o,t))),BO=wt(Kr,ch),uw={kernelName:Kr,backendName:"cpu",kernelFunc:BO};var ml=ht(((o,t)=>o*t)),VO=cc(((o,t,e,r)=>({real:o*e-t*r,imag:o*r+t*e}))),aa=wt(qr,ml,VO),pw={kernelName:qr,backendName:"cpu",kernelFunc:aa};function lh(o,t,e){let r=b.createScalarValue(-1,e);return ml([],t,r,o,e)}function WO(o){let{inputs:t,backend:e}=o,{x:r}=t;W(r,"neg");let n=e.data.get(r.dataId).values,[s,i]=lh(n,r.shape,r.dtype);return e.makeTensorInfo(i,r.dtype,s)}var mw={kernelName:"Neg",backendName:"cpu",kernelFunc:WO};var uh=ht(((o,t)=>o!==t?1:0)),GO=wt(Xr,uh,null,"bool"),fw={kernelName:Xr,backendName:"cpu",kernelFunc:GO};function uc(o,t,e,r,n){let s=t.length,i=b.sizeFromShape(t),a=b.computeStrides(t),c=b.computeStrides(n),l=b.getTypedArrayFromDType(e,b.sizeFromShape(n));for(let u=0;u<i;++u){let p=b.indexToLoc(u,s,a),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[r[d]];let f=b.locToIndex(m,s,c);l[f]=o[u]}return l}function Vt(o){let{inputs:t,attrs:e,backend:r}=o,{x:n}=t,{perm:s}=e;W(n,"transpose");let i=n.shape.length,a=new Array(i);for(let p=0;p<a.length;p++)a[p]=n.shape[s[p]];let c=r.data.get(n.dataId).values,l=uc(c,n.shape,n.dtype,s,a);return{dataId:r.write(l,a,n.dtype),shape:a,dtype:n.dtype}}var dw={kernelName:jo,backendName:"cpu",kernelFunc:Vt};function ph(o,t,e,r){let[n,s]=S.computeOutAndReduceShapes(o,r),i=jt(t,"int32"),a=b.makeZerosTypedArray(b.sizeFromShape(n),i),c=b.sizeFromShape(s);for(let l=0;l<a.length;++l){let u=l*c,p=1;for(let m=0;m<c;++m)p*=e[u+m];a[l]=p}return{outVals:a,outShape:n,outDtype:i}}function UO(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;W(n,"prod");let a=n.shape.length,c=b.parseAxisParam(s,n.shape),l=S.getAxesPermutation(c,a),u=c,p=n,m=[];l!=null&&(p=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(p),u=S.getInnerMostAxes(u.length,a));let f=e.data.get(p.dataId).values,{outVals:d,outShape:g,outDtype:h}=ph(p.shape,p.dtype,f,u),x=g;return i&&(x=S.expandShapeToKeepDim(g,c)),m.forEach(C=>e.disposeIntermediateTensorInfo(C)),e.makeTensorInfo(x,h,d)}var hw={kernelName:Zs,backendName:"cpu",kernelFunc:UO};function zO(o,t,e){o.forEach((r,n)=>{if(r<0||r>=e){let s=b.indexToLoc(n,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${r} is not in [0, ${e})`)}})}function HO(o,t){for(let e=0;e<o.length;++e){let r=o[e],n=e===o.length-1?t:o[e+1].length;if(r.length===0)throw new Error("Ragged splits may not be empty");if(r[0]<0)throw new Error("Ragged splits must be non-negative");if(r[r.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<r.length;++s)if(r[s-1]>r[s])throw new Error("Ragged splits must be sorted in ascending order")}}function KO(o,t,e,r){let n=[],s=0,i=t.length-1+e.length,a=new Array(i).fill(null).map(()=>[0]);HO(e,r);let c=1;for(let l=0;l<t.length-1;++l){c*=t[l];let u=t[l+1];for(let p=1;p<c+1;++p)a[l].push(p*u)}for(let l=0;l<o.length;++l){let u=o[l],p=o[l]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=a[d],h=g[g.length-1]-f[u];for(let x=u;x<p;++x)a[d].push(f[x+1]+h)}u=f[u],p=f[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function qO(o){let t=[];for(let e=0;e<o.length;++e){let r=o[e].length,n=b.getArrayFromDType("int32",r);t.push(n),o[e].forEach((s,i)=>n[i]=s)}return t}function gw(o,t){let e=o.slice(0,t);for(;e.length<t;)e.push(1);for(let r=t;r<o.length;r++)e[t-1]*=o[r];return e}function XO(o,t,e,r,n,s){let i=gw(t,2)[1],a=gw(s,2)[1],c=0;for(let l of e)for(let u=l[0];u<l[1];++u){for(let p=0;p<r;++p)n[c*a+p]=o[u*i+p];++c}}function jO(o,t,e,r,n){let s=t.slice();s[0]=n;let i=b.getArrayFromDType(e,b.sizeFromShape(s)),a=o.length,c=a===0?0:a/t[0];return XO(o,t,r,c,i,s),[i,s]}function mp(o,t,e,r,n,s,i,a){if(o.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let c=t[0][0]-1;if(zO(s,i,c),r.length===0)throw new Error("params.rank must be nonzero");let l=r[0],{outSplits:u,valueSlices:p,numValues:m}=KO(s,i,o,l),f=qO(u),d=jO(e,r,n,p,m);return[f,d[0],d[1]]}var xw=2147483647;function fp(o,t,e,r,n,s,i){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=t.length===0,c=n.length===0,l=i.length===0,u=[];a||u.push(t[0]),c||u.push(n[0]),l||u.push(i[0]);for(let h=1;h<u.length;++h)if(u[h]!==u[h-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],m=b.getArrayFromDType("int32",p+1);m[0]=0;for(let h=0;h<p;++h){let x=a?o[0]:o[h],C=c?r[0]:r[h],w=l?s[0]:s[h];if(w===0)throw new Error("Requires delta != 0");let I;if(w>0&&C<x||w<0&&C>x)I=0;else if(I=Math.ceil(Math.abs((C-x)/w)),I>xw)throw new Error(`Requires ((limit - start) / delta) <= ${xw}`);m[h+1]=m[h]+I}let f=m[p],d=b.getArrayFromDType(e,f),g=0;for(let h=0;h<p;++h){let x=m[h+1]-m[h],C=a?o[0]:o[h],w=l?s[0]:s[h];for(let I=0;I<x;++I)d[g++]=C,C+=w}return[m,d]}var ro=S.RowPartitionType,mh=class o{constructor(t,e,r,n,s,i,a,c,l,u){this.shape=t,this.shapeShape=e,this.values=r,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=c,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=S.getRowPartitionTypesHelper(u),this.raggedRank=S.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===ro.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===ro.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case ro.VALUE_ROWIDS:return o.getMaxWidthValueRowID(e);case ro.ROW_SPLITS:return o.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${ro[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let r=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>r&&(r=s)}return r}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let r=0,n=t[0],s=0;for(let i=1;i<e;++i){let a=t[i];a!==n&&(n=a,s=Math.max(i-r,s),r=i)}return Math.max(e-r,s)}tensorShapeFromTensor(t,e,r=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return yw(t,r)}calculateOutputSize(t){let e=this.valuesShape,r=this.defaultValueShape;S.validateDefaultValueShape(r,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=S.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);i[0]<0&&(i[0]=t);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(t,e,r){let n=Math.min(t,r),s=[],i=0;for(let a=0;a<n;++a,i+=e)s.push(i);for(let a=n;a<t;++a)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,r,n){let s=t.length,i=[];for(let a=0;a<s-1;++a){let c=t[a+1]-t[a],l=Math.min(n,c),u=e[a];u===-1&&(l=0);for(let p=0;p<l;++p)i.push(u),u+=r;for(let p=0;p<c-l;++p)i.push(-1)}if(s>0&&i.length!==t[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(t,e,r,n){let s=t.length,i=[];if(s===0)return[];let a=0,c=t[0];if(c>=e.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${e.length}`);let l=e[c];i.push(l);for(let u=1;u<s;++u){let p=t[u];if(p===c)l>=0&&(++a,a<n?l+=r:l=-1);else{if(a=0,c=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);l=e[p]}i.push(l)}if(i.length!==t.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(t,e,r,n){let s=this.getRowPartitionTensor(t),i=this.getRowPartitionTypeByDimension(t);switch(i){case ro.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,r,n);case ro.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,r,n);default:throw new Error(`Unsupported partition type: ${ro[i]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case ro.FIRST_DIM_SIZE:return t[0];case ro.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case ro.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${ro[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),r=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let c=n.length-2;c>=0;--c)n[c]=n[c+1]*r[c+1];let s=yw(r,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*r[0]>0){let c=this.calculateFirstParentOutputIndex(e,n[0],r[0]);for(let l=1;l<=this.raggedRank;++l)c=this.calculateOutputIndex(l-1,c,n[l],r[l]);this.setOutput(this.raggedRank,c,i,s)}return[s,i]}setOutput(t,e,r,n){if(r.length===0)return;let s=this.values,i=r,a=n.slice();a=a.slice(t+1);let c=b.sizeFromShape(a),l=e.length,u=this.defaultValue;if(u.length!==c&&u.length!==1){let d=this.defaultValueShape;Et(()=>{let g=P(u,d);u=Cn(g,a).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=l;++d){let g=d<l?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(p*c),x=i.subarray(m*c),C=(f-m)*c;bw(x,h,C)}if(d>=l){let h=r.length;g=Math.floor(h/c)}if(g>f)if(this.defaultValue.length===1)i.subarray(f*c,g*c).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=i.slice(f*c);bw(h,u,c),++f}g<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function bw(o,t,e){for(let r=0;r<e;r++)o[r]=t[r]}function yw(o,t){let e=[];for(let r of o){if(r<0){if(!t)throw new Error(`Dimension ${r} must be >= 0`);if(r<-1)throw new Error(`Dimension ${r} must be >= -1`);r=-1}e.push(r)}return e}function dp(o,t,e,r,n,s,i,a,c,l){return new mh(o,t,e,r,n,s,i,a,c,l).compute()}function hp(o,t,e,r){let n=o===t,s=o<t&&e<0,i=t<o&&e>1;if(n||s||i)return b.makeZerosTypedArray(0,r);let a=Math.abs(Math.ceil((t-o)/e)),c=b.makeZerosTypedArray(a,r);t<o&&e===1&&(e=-1),c[0]=o;for(let l=1;l<c.length;l++)c[l]=c[l-1]+e;return c}var fh=se(o=>1/Math.sqrt(o)),YO=Re(Jr,fh),Cw={kernelName:Jr,backendName:"cpu",kernelFunc:YO};function go(o,t,e,r,n,s,i,a,c,l){let u=[r/n,n],p=o.values,m=t.values;if(r===0)return et(e,t.dtype);let f=c instanceof vt?c:et(u,t.dtype);typeof c=="string"||typeof c=="number"?f.values.fill(c):typeof c=="boolean"&&f.values.fill(+c);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<i;x++){let C=p[d*i+x];g.push(C),h+=C*a[x]}if(h<0||h>=r/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)l?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var ww=se(o=>1/(1+Math.exp(-o))),dh=it(rn,o=>1/(1+Math.exp(-o))),vw={kernelName:rn,backendName:"cpu",kernelFunc:dh};function hh(o,t,e,r,n){let s=oe.isSliceContinous(r,t,e),i=b.sizeFromShape(e),a=b.computeStrides(r);if(s){let p=oe.computeFlatOffset(t,a);return n==="string"?o.slice(p,p+i):o.subarray(p,p+i)}let c=n==="string"?S.fromUint8ToStringArray(o):o,l=et(r,n,c),u=et(e,n);for(let p=0;p<u.size;++p){let m=u.indexToLoc(p),f=m.map((d,g)=>d+t[g]);u.set(l.get(...f),...m)}return n==="string"?S.fromStringArrayToUint8(u.values):u.values}function no(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{begin:s,size:i}=r;W(n,"slice");let[a,c]=oe.parseSliceParams(n,s,i);oe.assertParamsValid(n,a,c);let l=e.data.get(n.dataId).values,u=hh(l,a,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,u)}var Iw={kernelName:pi,backendName:"cpu",kernelFunc:no};function gp(o,t,e,r,n,s,i){let a=t[0],c=s[0],l=new Array(c),u=new Array(a),p=t[1];if(c===0){if(a!==0)throw new Error(S.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let h=b.getArrayFromDType(e,0),x=b.getArrayFromDType(n,0);return[h,[0,p],x,l,u]}let m=!0,f=0,d=new Array(c).fill(0);for(let h=0;h<a;++h){let x=o[h*p];if(x<0)throw new Error(S.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=c)throw new Error(S.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,c));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<c;++h){let x=d[h]===0;l[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=o,x=r;for(let C=0;C<a;++C)u[C]=C;return[h,[a,p],x,l,u]}else{let h=d[c-1],x=b.getArrayFromDType(e,h*p),C=b.getArrayFromDType(n,h),w=new Array(c).fill(0);for(let I=0;I<a;++I){let $=o[I*p],N=w[$],E=($===0?0:d[$-1])+N;w[$]++;for(let R=0;R<p;++R)x[E*p+R]=o[I*p+R];C[E]=r[I],u[I]=E}for(let I=0;I<c;++I)if(w[I]===0){let N=I===0?0:d[I-1];x[N*p+0]=I;for(let E=1;E<p;++E)x[N*p+E]=0;C[N]=i}return[x,[h,p],C,l,u]}}function xp(o,t,e,r,n){let s=b.sizeFromShape(r),i=t[0],a=n.length,c=[],l=1,u=-1;for(let h=0;h<a;++h){let x=n[h];if(x===-1){if(u!==-1)throw new Error(S.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,h));u=h,c.push(1)}else{if(x<0)throw new Error(S.getSparseReshapeNegativeOutputDimErrorMessage(h,x));l*=x,c.push(x)}}if(u!==-1){if(l<=0)throw new Error(S.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/l);if(l*h!==s)throw new Error(S.getSparseReshapeInputOutputMultipleErrorMessage(r,c));c[u]=h}if(b.sizeFromShape(c)!==s)throw new Error(S.getSparseReshapeInputOutputMismatchErrorMessage(r,c));let m=r.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*r[h+1]}let d=[];if(a>0){d[a-1]=1;for(let h=a-2;h>=0;--h)d[h]=d[h+1]*c[h+1]}let g=b.getArrayFromDType(e,i*a);for(let h=0;h<i;++h){let x=0;for(let C=0;C<m;++C)x+=o[h*m+C]*f[C];for(let C=0;C<a;++C)g[h*a+C]=Math.trunc(x/d[C]),x%=d[C]}return[g,[i,a],c]}function pc(o,t,e,r,n,s=!1,i=0){let a=r.length,c=[t[0],o.length/t[0]],l=c[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((w,I)=>w*I,1),d=b.getArrayFromDType(e,f);if(a===0)return p>0&&d.fill(i),[d,m];if(p<=0)throw new Error(S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,C=n[g];for(;;){let w=0;if(h<a){if(w=n[h],C===w){++h;continue}if(C>=w)throw new Error(S.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(C<0||C>=p)throw new Error(S.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(C,p));C>x&&d.fill(i,x*l,C*l);for(let I=g;I<h;++I){let $=r[I];if($<0||$>=c[0])throw new Error(S.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I,r[I],c[0]));for(let N=0;N<l;N++)d[C*l+N]+=o[$*l+N]}if(s)for(let I=0;I<l;I++)d[C*l+I]/=h-g;if(g=h,++h,x=C+1,C=w,h>a)break}return x<p&&d.fill(i,x*l,p*l),[d,m]}var Sw=se(o=>Math.sqrt(o)),ZO=it(sn,o=>Math.sqrt(o)),Tw={kernelName:sn,backendName:"cpu",kernelFunc:ZO};var gh=ht(((o,t)=>{let e=o-t;return e*e})),QO=wt(an,gh),kw={kernelName:an,backendName:"cpu",kernelFunc:QO};var xh=se((o,t)=>{let{pattern:e,replaceGlobal:r,rewrite:n}=t;return o.replace(new RegExp(e,r?"g":""),n)}),JO=Re(cn,xh),$w={kernelName:cn,backendName:"cpu",kernelFunc:JO};function bp(o,t,e,r){let n=et(o,t.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let c=0;c<a.length;c++)a[c]=i[c]*e[c]+r[c];n.set(t.get(...a),...i)}return n}var bh=class{constructor(t,e,r,n,s,i){this.separator=b.encodeString(t),this.nGramWidths=e,this.leftPad=b.encodeString(r),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let r=this.getPadWidth(e);return Math.max(0,t+2*r-e+1)}createNGrams(t,e,r,n,s,i){for(let a=0;a<s;++a){let c=this.getPadWidth(i),l=Math.max(0,c-a),u=Math.max(0,c-(s-(a+1))),p=i-(l+u),m=e+(l>0?0:a-c),f=0;f+=l*this.leftPad.length;for(let C=0;C<p;++C)f+=t[m+C].length;f+=u*this.rightPad.length;let d=l+u+p-1;f+=d*this.separator.length,r[n+a]=new Uint8Array(f);let g=r[n+a],h=0,x=C=>C.forEach(w=>g[h++]=w);for(let C=0;C<l;++C)x(this.leftPad),x(this.separator);for(let C=0;C<p-1;++C)x(t[m+C]),x(this.separator);if(p>0){x(t[m+p-1]);for(let C=0;C<u;++C)x(this.separator),x(this.rightPad)}else{for(let C=0;C<u-1;++C)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let r=t.length,n=e.length;if(n>0){let c=e[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let l=1;l<n;++l){let u=e[l]>=c;if(u=u&&e[l]<=r,!u)throw new Error(`Invalid split value ${e[l]}, must be in [${c}, ${r}]`);c=e[l]}if(c!==r)throw new Error(`Last split value must be data size. Expected ${r}, got ${c}`)}let s=n-1,i=b.getArrayFromDType("int32",n);if(r===0||n===0){let c=new Array(r);for(let l=0;l<=s;++l)i[l]=0;return[c,i]}i[0]=0;for(let c=1;c<=s;++c){let l=e[c]-e[c-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(l,p)}),this.preserveShort&&l>0&&u===0&&(u=1),i[c]=i[c-1]+u}let a=new Array(i[s]);for(let c=0;c<s;++c){let l=e[c],u=i[c];if(this.nGramWidths.forEach(p=>{let m=e[c+1]-e[c],f=this.getNumNGrams(m,p);this.createNGrams(t,l,a,u,f,p),u+=f}),this.preserveShort&&u===i[c]){let p=e[c+1]-e[c];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,l,a,u,1,m)}}return[a,i]}};function yp(o,t,e,r,n,s,i,a){return new bh(e,r,n,s,i,a).compute(o,t)}function tM(o,t,e,r){if(!o.length)return;if(t.length===0){for(let s=0;s<o.length;++s)r.push(o.subarray(s,s+1));return}if(t.length===1){let s=t[0],i=o.indexOf(s);for(;i!==-1;){let a=o.subarray(0,i);(!e||a.length!==0)&&r.push(a),o=o.subarray(i+1),i=o.indexOf(s)}(!e||o.length!==0)&&r.push(o);return}let n=0;for(let s=0;s<o.length+1;s++)if(s===o.length||t.indexOf(o[s])!==-1){let i=o.subarray(n,s);(!e||i.length!==0)&&r.push(i),n=s+1}}function Cp(o,t,e){let r=o.length,n=[],s=0,i=0,a=new Array(r);for(let m=0;m<r;++m){let f=n.length;tM(o[m],t,e,n);let d=n.length-f;a[m]=d,s+=d,i=Math.max(i,d)}let c=b.getArrayFromDType("int32",s*2),l=new Array(s),u=[r,i],p=0;for(let m=0;m<r;++m)for(let f=0;f<a[m];++f)c[p*2]=m,c[p*2+1]=f,l[p]=n[p],++p;return[c,l,u]}function wp(o,t){let e=b.getArrayFromDType("int32",o.length);for(let r=0;r<o.length;++r)e[r]=b.fingerPrint64(o[r]).modulo(t).getLowBitsUnsigned();return e}var yh=ht(((o,t)=>o-t)),eM=cc(((o,t,e,r)=>({real:o-e,imag:t-r}))),fl=wt("Sub",yh,eM),Nw={kernelName:"Sub",backendName:"cpu",kernelFunc:fl};function vp(o,t){let e=new Array(o.rank);for(let n=0;n<e.length;n++)e[n]=o.shape[n]*t[n];let r=et(e,o.dtype);for(let n=0;n<r.values.length;++n){let s=r.indexToLoc(n),i=new Array(o.rank);for(let c=0;c<i.length;c++)i[c]=s[c]%o.shape[c];let a=o.locToIndex(i);r.values[n]=o.values[a]}return r}var dl=(o,t)=>{let e=t.value-o.value;return e===0?o.index-t.index:e};function Ew(o,t,e=0,r=o.length-1){for(;r>e;){if(r-e>600){let a=r-e+1,c=t-e+1,l=Math.log(a),u=.5*Math.exp(2*l/3),p=.5*Math.sqrt(l*u*(a-u)/a)*Math.sign(c-a/2),m=Math.max(e,Math.floor(t-c*u/a+p)),f=Math.min(r,Math.floor(t+(a-c)*u/a+p));Ew(o,t,m,f)}let n=o[t],s=e,i=r;for(b.swap(o,e,t),dl(o[r],n)>0&&b.swap(o,e,r);s<i;){for(b.swap(o,s,i),s++,i--;dl(o[s],n)<0;)s=s+1;for(;dl(o[i],n)>0;)i=i-1}dl(o[e],n)===0?b.swap(o,e,i):(i=i+1,b.swap(o,i,r)),i<=t&&(e=i+1),t<=i&&(r=i-1)}}function Ip(o,t,e,r,n){let s=t[t.length-1],[i,a]=[o.length/s,s],c=b.getTypedArrayFromDType(e,i*r),l=b.getTypedArrayFromDType("int32",i*r);for(let p=0;p<i;p++){let m=p*a,f=o.subarray(m,m+a),d=new Array(f.length);f.forEach((C,w)=>d[w]={value:C,index:w}),r<d.length&&(Ew(d,r),d=d.slice(0,r)),n&&d.sort(dl);let g=p*r,h=c.subarray(g,g+r),x=l.subarray(g,g+r);for(let C=0;C<r;C++)h[C]=d[C].value,x[C]=d[C].index}let u=t.slice();return u[u.length-1]=r,[et(u,e,c),et(u,"int32",l)]}function Sp(o,t,e,r){let n=b.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let i=new Map,a=new Int32Array(e[n]),c=new vt(s,r,o),l=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let g;if(u)g=o[d].toString();else{let x=[];for(let C=0;C<s[0];C++)for(let w=0;w<s[2];w++)x.push(c.get(C,d,w));g=x.join(",")}let h=i.get(g);if(h!=null)a[d]=h;else{let x=i.size;i.set(g,x),a[d]=x,l.push(d)}}let p=s.slice();p[1]=i.size;let m=new vt(p,r);l.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(c.get(h,d,x),h,g,x)});let f=e.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:a}}var{addImpl:Rw,bincountImpl:Tp,bincountReduceImpl:Aw,bitwiseAndImpl:Fw,castImpl:Dw,ceilImpl:_w,concatImpl:Pw,equalImpl:Ow,expImpl:Mw,expm1Impl:Lw,floorImpl:Bw,gatherNdImpl:Vw,gatherV2Impl:Ww,greaterImpl:Gw,greaterEqualImpl:Uw,lessImpl:zw,lessEqualImpl:Hw,linSpaceImpl:Kw,logImpl:qw,maxImpl:Xw,maximumImpl:jw,minimumImpl:Yw,multiplyImpl:Zw,negImpl:Qw,notEqualImpl:Jw,prodImpl:tv,raggedGatherImpl:ev,raggedRangeImpl:ov,raggedTensorToTensorImpl:rv,rangeImpl:nv,rsqrtImpl:sv,scatterImpl:iv,sigmoidImpl:av,simpleAbsImpl:kp,sliceImpl:cv,sparseFillEmptyRowsImpl:lv,sparseReshapeImpl:uv,sparseSegmentReductionImpl:$p,sqrtImpl:pv,staticRegexReplaceImpl:mv,stridedSliceImpl:fv,stringNGramsImpl:dv,stringSplitImpl:hv,stringToHashBucketFastImpl:gv,subImpl:xv,tileImpl:bv,topKImpl:yv,transposeImpl:ca,uniqueImpl:Cv}=Ch;function wh(o,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${o}.${e}`)}function Ht(o,t){return t===1?[o]:wh(o,t)}function wv(o,t){if(o===1)return"rc";let e="";for(let r=0;r<o;r++)e+=t[r],r<o-1&&(e+=",");return e}var Np=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Nt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=Ht("rc",this.rank),r=ut(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),i=this.getOutput(e);this.userCode=`
        void main() {
          ${r} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let r=0;r<=1;r++)for(let n=0;n<=1;n++){let s=`${r===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${t[t.length-1-i]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let r=this.rank-2;r<this.rank;r++)e+=`${t[r]} >= ${this.enableShapeUniforms?`outShape[${r}]`:this.outputShape[r]}`,r<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),r=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${r};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var mc=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length);let r="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),r+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${oM(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?tc():Ja(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${r}

        setOutput(result);
      }
    `}};function oM(o,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?CC(["r","c","d"],"inputShape"):ho(["r","c","d"],o)}
      return ivec3(r, c, d);
    }
  `}var Ep=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,r){let n=Iv(e,r),s=Sv(t,n,r);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=vv(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,r);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let c=this.freeTextures[s].pop();return this.usedTextures[s].push(c),c}let a;return n===pe.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===pe.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===pe.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===pe.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===pe.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(t,e,r,n){if(this.freeTextures==null)return;let s=Iv(r,n),i=Sv(e,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=vv(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),c=A().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");c!==-1&&this._numBytesAllocated>c?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(t),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let l=this.usedTextures[i],u=l&&l.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l[u]=l[l.length-1],l.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function rM(o,t){let e=o;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===o.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function vv(o,t,e,r,n){let s=nM(t,r),i;if(n){let[c,l]=Mo(o[0],o[1]);i=c*l}else{let[c,l]=ra(o[0],o[1]);i=c*l}let a=rM(e,s);return i*a}function nM(o,t){switch(o){case pe.PACKED_2X2_FLOAT32:return Gd(t);case pe.PACKED_2X2_FLOAT16:return Ud(t);case pe.UNPACKED_FLOAT32:return Bd(t);case pe.UNPACKED_FLOAT16:return Vd(t);case pe.PACKED_4X1_UNSIGNED_BYTE:return Wd(t);default:throw new Error(`Unknown physical texture type ${o}`)}}function sM(o){return A().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?o?pe.PACKED_2X2_FLOAT32:pe.UNPACKED_FLOAT32:o?pe.PACKED_2X2_FLOAT16:pe.UNPACKED_FLOAT16}function Iv(o,t){if(o===ye.UPLOAD)return pe.PACKED_2X2_FLOAT32;if(o===ye.RENDER||o==null)return sM(t);if(o===ye.DOWNLOAD||o===ye.PIXELS)return pe.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${o}`)}function Sv(o,t,e){return`${o[0]}_${o[1]}_${t}_${e}`}var me=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},te="if (isnan(x)) return x;",Tv="return x;",vh="return abs(x);";var kv="return (x >= 0.0) ? x : (exp(x) - 1.0);",$v=te+`
  return (x < 0.0) ? 0.0 : x;
`,Nv=te+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Vo="return x;",Ev="return 1.0 / (1.0 + exp(-1.0 * x));";var Av="return x;",Fv=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,Dv=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,_v=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Pv="return 1.0 / (1.0 + exp(-1.0 * x));",Ae=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Rp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length);let e=t.length,r=Ht("rc",e),n=ut(e),s=wv(e,r),i=r.slice(-2),a=e<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var aM=ue.whereImpl,cM=1e-7,lM=1e-4,Ap={};function uM(o){return o in Ap||(Ap[o]={}),Ap[o]}var pM=A().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),mM=600;function fM(){return A().global.screen==null?1024:A().global.screen.height*A().global.screen.width*window.devicePixelRatio*mM/1024/1024}var hl=class o extends yo{nextDataId(){return o.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!A().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof ic)e=t;else{let r=Le(A().getNumber("WEBGL_VERSION"),t);e=new ic(r)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let r=Le(A().getNumber("WEBGL_VERSION"));e=new ic(r),this.binaryCache=uM(A().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Ep(this.gpgpu),this.numMBBeforeWarning=fM(),this.texData=new hr(this,ze())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,r,n,s,i){let a=this.makeTensorInfo(e,r),c=this.texData.get(a.dataId);c.isPacked=!1,c.texture={texture:t,texShape:[n,s]},c.texShape=[n,s];let l=ll(e),u=new ul(l,!1,i),p=this.runWebGLProgram(u,[a],r,[[n,s]]);return p.shape=e,c.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(t,e,r){if((A().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||A().getBool("DEBUG"))&&this.checkNumericalProblems(t),r==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:r,values:t,usage:ye.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,r,n,s){if(A().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:r,dtype:n,values:e,usage:ye.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:r,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:c}=e;if(i!=null){let m;c?m=new Ae(a,Vo):m=new me(a,Vo);let f=this.runWebGLProgram(m,[{dataId:t,shape:a,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(r!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return r;let l=this.activeTimers!=null,u;l&&(u=b.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=S.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=b.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:r,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:c}=e;if(s!=null){let d;c?d=new Ae(n,Vo):d=new me(n,Vo);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:i}],i),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(r!=null)return this.convertAndCacheOnCPU(t);if(A().getBool("DEBUG")&&!A().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&A().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,u;if(i!=="complex64"&&A().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);l=this.gpgpu.createBufferFromTexture(d.texture.texture,...sl(n))}this.pendingRead.set(t,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let d=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),g=d[0],h=d[1];p=S.mergeRealAndImagArrays(g,h)}else if(l==null)p=this.getValuesFromTexture(t);else{let d=b.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(l,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),l!=null){let d=this.gpgpu.gl;tt(d,()=>d.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&ze().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let r=this.texData.get(t),{values:n,shape:s,slice:i,dtype:a,isPacked:c,texture:l}=r;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let f;c?f=new Ae(s,Vo):f=new me(s,Vo);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:a}],a),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=ze().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let r=e.map(n=>b.decodeString(n));return et(t.shape,t.dtype,r)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let r=t[e];if(!tC(r))throw A().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${r} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${r} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:r,isPacked:n}=this.texData.get(t),s=b.sizeFromShape(e);if(A().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...sl(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let i=A().getBool("WEBGL_PACK")&&n===!0,a=i?ll(e):e,c=i?new np(a):new rp(a),l=this.runWebGLProgram(c,[{shape:a,dtype:r,dataId:t}],"float32"),u=this.texData.get(l.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),p}timerAvailable(){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,r=[],n=!1;this.programTimersStack==null?(this.programTimersStack=r,n=!0):this.activeTimers.push(r),this.activeTimers=r,t();let s=b.flatten(this.activeTimers.map(c=>c.query)).filter(c=>c!=null),i=b.flatten(this.activeTimers.map(c=>c.name)).filter(c=>c!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let c=await Promise.all(s);a.kernelMs=b.sum(c),a.getExtraProfileInfo=()=>c.map((l,u)=>({name:i[u],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(A().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:r}=this.texData.get(t);return r!=null&&(this.disposeData(r.real.dataId,e),this.disposeData(r.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:r,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(t),c=a&&a.origDataId||t,l=this.dataRefCount.get(c);l>1?this.dataRefCount.set(c,l-1):(this.dataRefCount.delete(c),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,r),this.textureManager.releaseTexture(e,n,s,i)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=pM){return A().getBool("WEBGL_CPU_FORWARD")&&t.every(r=>this.texData.get(r.dataId).texture==null&&b.sizeFromShape(r.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){S.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return aM(t.shape,e)}packedUnaryOp(t,e,r){let n=new Ae(t.shape,e),s=this.compileAndRun(n,[t],r);return ze().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=kp(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(A().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,vh,t.dtype);let e=new me(t.shape,vh),r=this.compileAndRun(e,[t]);return ze().makeTensorFromTensorInfo(r)}makeTensorInfo(t,e,r){let n;if(e==="string"&&r!=null&&r.length>0&&b.isString(r[0])){let s=r.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(r,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,r){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,r),this)}unpackTensor(t){let e=new Rp(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Np(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let r=[Pn(t.shape),...On(t.shape)],n={dtype:t.dtype,shape:r,dataId:t.dataId},s=[Pn(e),...On(e)],i=new mc(s,r),a=!0,c=[r],l=this.runWebGLProgram(i,[n],t.dtype,c,a);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let r=this.texData.get(t),{isPacked:n,shape:s,dtype:i}=r;if(e!=null){let m=b.sizeFromShape(s),f=e[0]*e[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=ll(s),c;n?c=new op(a):c=new ep(a);let l=!0,u=[e!=null?e:sl(a)],p=this.runWebGLProgram(c,[{shape:a,dtype:i,dataId:t}],i,u,l,e);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,r,n,s=!1,i){let a=this.makeTensorInfo(t.outputShape,r),c=this.texData.get(a.dataId);if(t.packedOutput&&(c.isPacked=!0),t.outPackingScheme===_n.DENSE){let x=i!=null?i:sl(t.outputShape);c.texShape=x.map(C=>C*2)}if(t.outTexUsage!=null&&(c.usage=t.outTexUsage),b.sizeFromShape(a.shape)===0)return c.values=b.getTypedArrayFromDType(a.dtype,0),a;let l=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let C=this.texData.get(x.dataId);if(C.texture==null){if(!t.packedInputs&&b.sizeFromShape(x.shape)<=A().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:C.values};t.packedInputs&&(C.isPacked=!0,C.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!C.isPacked!=!!t.packedInputs)x=C.isPacked?this.unpackTensor(x):this.packTensor(x),l.push(x),C=this.texData.get(x.dataId);else if(C.isPacked&&!na(C.shape,x.shape)){let w=x,I=x.shape;x.shape=C.shape,x=this.packedReshape(x,I),l.push(x),C=this.texData.get(x.dataId),w.shape=I}return{shape:x.shape,texData:C,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:c,isUniform:!1},m=NC(t,u,p),f=this.getAndSaveBinary(m,()=>kC(this.gpgpu,t,u,p)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),A().get("ENGINE_COMPILE_ONLY")||$C(this.gpgpu,f,u,p,n),l.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=A().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=b.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!A().getBool("WEBGL_LAZILY_UNPACK")&&c.isPacked&&s===!1){let x=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),x}return a}compileAndRun(t,e,r,n,s=!1){return r=r||e[0].dtype,this.runWebGLProgram(t,e,r,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(A().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement!="undefined"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=Et(()=>{if(!A().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=A().getBool("DEBUG");A().set("DEBUG",!1);let e=this.abs(mt(1e-8)).dataSync()[0];if(A().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?cM:lM}uploadToGPU(t){let e=this.texData.get(t),{shape:r,dtype:n,values:s,texture:i,usage:a,isPacked:c}=e;if(i!=null)return;let l=this.activeTimers!=null,u;l&&(u=b.now());let p=e.texShape;if(p==null&&(p=fC(r,c),e.texShape=p),s!=null){let m=ll(r),f,d=p[1],g=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(c||!h)&&([d,g]=Mo(p[0],p[1])),c?f=new sp(m,h):f=new ul(m,h);let x=h?[g,d]:p,C=this.makeTensorInfo(x,n),w=this.texData.get(C.dataId);h?w.usage=ye.PIXELS:w.usage=ye.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(C.dataId),d,g,s);let I=[[g,d]],N=this.runWebGLProgram(f,[C],n,I,!0),E=this.texData.get(N.dataId);e.texShape=E.texShape,e.isPacked=E.isPacked,e.usage=E.usage,A().get("ENGINE_COMPILE_ONLY")?this.disposeData(N.dataId):(e.texture=E.texture,e.values=null,this.texData.delete(N.dataId)),this.disposeIntermediateTensorInfo(C),l&&(this.uploadWaitMs+=b.now()-u)}else{let m=this.acquireTexture(p,a,n,c);e.texture=m}}convertAndCacheOnCPU(t,e){let r=this.texData.get(t),{dtype:n}=r;return e!=null&&(r.values=dM(e,n)),r.values}acquireTexture(t,e,r,n){if(this.numBytesInGPU+=this.computeBytes(t,r),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*b.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let r=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(r)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await Hu(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(_d(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:r,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:c}=Ld(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=r,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=i,t.outShapeStridesLocation=a,t.outTexShapeLocation=c}}createTensorFromGPUData(t,e,r){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=t,c=ze().backend;if(!c.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let l=c.writeTexture(n,e,r,s,i,a);return ze().makeTensorFromDataId(l,e,r,c)}};hl.nextDataId=0;function dM(o,t){if(t==="float32"||t==="complex64")return o;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(o.length):new Uint8Array(o.length);for(let r=0;r<e.length;++r)e[r]=Math.round(o[r]);return e}else throw new Error(`Unknown dtype ${t}`)}Yo.isBrowser()&&Hc("webgl",()=>new hl,2);var fc=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Fe=class{constructor(t,e,r){this.variableNames=["A","B"],this.outputShape=S.assertAndGetBroadcastShape(e,r),this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Ve=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Be=class{constructor(t,e,r,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=S.assertAndGetBroadcastShape(e,r);let s=this.outputShape.length;this.enableShapeUniforms=Nt(s);let i="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${ut(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let c=Ht("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function Kt(o){let{inputs:t,backend:e}=o,{x:r}=t;return e.incRef(r.dataId),{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}var Ov={kernelName:qo,backendName:"webgl",kernelFunc:Kt};function De(o){let{inputs:t,backend:e}=o,{real:r,imag:n}=t,s=e.makeTensorInfo(r.shape,"complex64"),i=e.texData.get(s.dataId),a=Kt({inputs:{x:r},backend:e}),c=Kt({inputs:{x:n},backend:e});return i.complexTensorInfos={real:a,imag:c},s}var Mv={kernelName:es,backendName:"webgl",kernelFunc:De};var Ih="return (a < 0.) ? b * a : a;",Sh=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function hM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{alpha:s}=r,i=e.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),a=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(Sh,n.shape,i.shape):new Fe(Ih,n.shape,i.shape),c=e.runWebGLProgram(a,[n,i],"float32");return e.disposeIntermediateTensorInfo(i),c}var Lv={kernelName:Fs,backendName:"webgl",kernelFunc:hM};var Th="return (a < 0.) ? b * a : a;",kh=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function gM(o){let{inputs:t,backend:e}=o,{x:r,alpha:n}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(kh,r.shape,n.shape):new Fe(Th,r.shape,n.shape);return e.runWebGLProgram(s,[r,n],"float32")}var Bv={kernelName:Ys,backendName:"webgl",kernelFunc:gM};var so="if (isnan(x)) return x;";function rt({opSnippet:o,packedOpSnippet:t,cpuKernelImpl:e,dtype:r}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,c=r||i.dtype;if(a.shouldExecuteOnCPU([i])&&e!=null){let p=a.texData.get(i.dataId),m=e(p.values,c);return a.makeTensorInfo(i.shape,c,m)}let l=A().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return l?u=new Ae(i.shape,t):u=new me(i.shape,o),a.runWebGLProgram(u,[i],c)}}function $t({opSnippet:o,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:r=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:c,b:l}=i,u=a;if(r&&c.dtype==="complex64"){let d=u.texData.get(c.dataId),g=u.texData.get(l.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(w=>{let[I,$]=w,N={dataId:I.dataId,dtype:I.dtype,shape:c.shape},E={dataId:$.dataId,dtype:$.dtype,shape:l.shape},R=new Fe(o,c.shape,l.shape);return u.runWebGLProgram(R,[N,E],jt(I.dtype,$.dtype))}),C=De({inputs:{real:h,imag:x},backend:u});return u.disposeIntermediateTensorInfo(h),u.disposeIntermediateTensorInfo(x),C}let p=s||jt(c.dtype,l.dtype);if((c.dtype==="string"||l.dtype==="string"||u.shouldExecuteOnCPU([c,l]))&&n!=null){let d=u.texData.get(c.dataId).values,g=u.texData.get(l.dataId).values,h=c.dtype==="string"?S.fromUint8ToStringArray(d):d,x=c.dtype==="string"?S.fromUint8ToStringArray(g):g,[C,w]=n(c.shape,l.shape,h,x,p),I=u.makeTensorInfo(w,p),$=u.texData.get(I.dataId);return $.values=C,I}let m=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new Be(t,c.shape,l.shape,e):f=new Fe(o,c.shape,l.shape),u.runWebGLProgram(f,[c,l],p)}}function ar(o,t=!1){if(o==="linear")return t?Av:Tv;if(o==="relu")return t?Dv:$v;if(o==="elu")return t?Fv:kv;if(o==="relu6")return t?_v:Nv;if(o==="prelu")return t?kh:Th;if(o==="leakyrelu")return t?Sh:Ih;if(o==="sigmoid")return t?Pv:Ev;throw new Error(`Activation ${o} has not been implemented for the WebGL backend.`)}var dc=class{constructor(t,e,r,n=!1,s=!1,i=!1,a=null,c=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=r,this.enableShapeUniforms=Nt(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";a&&(c?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:l?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:h=`vec4 activation(vec4 x) {
          ${a}
        }`,x="result = activation(result);");let C=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),c&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let w="rc.x",I="rc.x";t[0]<e[0]?w=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(I=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${w};
        int batchB = ${I};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${C}

        ${x}

        setOutput(result);
      }
    `}};var $h={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},gl=class{constructor(t,e,r){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=S.assertAndGetBroadcastShape(e,r),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var Vv="return a * b;";function xl(o){let{inputs:t,backend:e}=o,{a:r,b:n}=t,s=S.upcastType(r.dtype,n.dtype);if(r.dtype==="complex64"){let a=e.texData.get(r.dataId),c=e.texData.get(n.dataId),l=new gl($h.REAL,r.shape,n.shape),u=new gl($h.IMAG,r.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:r.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:r.shape},{dataId:c.complexTensorInfos.real.dataId,dtype:c.complexTensorInfos.real.dtype,shape:n.shape},{dataId:c.complexTensorInfos.imag.dataId,dtype:c.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=De({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([r,n])){let a=e.texData.get(r.dataId),c=e.texData.get(n.dataId),[l,u]=Zw(r.shape,n.shape,a.values,c.values,s),p=e.makeTensorInfo(u,s),m=e.texData.get(p.dataId);return m.values=l,p}let i;return A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Be(Vv,r.shape,n.shape):i=new Fe(Vv,r.shape,n.shape),e.runWebGLProgram(i,[r,n],s)}var Wv={kernelName:qr,backendName:"webgl",kernelFunc:xl};function Gv(o,t,e){let r=[Pn(o.shape),...On(o.shape)],n={dtype:o.dtype,shape:r,dataId:o.dataId},s=[Pn(t),...On(t)],i=new mc(s,r),a=!0,c=[r],l=e.runWebGLProgram(i,[n],o.dtype,c,a);return{dataId:l.dataId,shape:t,dtype:l.dtype}}function H(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{shape:s}=r,i=e,a=b.sizeFromShape(n.shape),c=b.inferFromImplicitShape(s,a),l=b.sizeFromShape(c);b.assert(a===l,()=>`The new shape (${c}) has ${l} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!na(n.shape,c)&&!(u.texture!==null&&na(u.shape,c))?Gv(n,c,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:c,dtype:n.dtype})}var Uv={kernelName:ri,backendName:"webgl",kernelFunc:H};var bl=class{constructor(t,e){this.variableNames=["x"];let{windowSize:r,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a=Math.floor(r/4)*4,c=r%4,l="sumValue += dot(values, ones);";if(e!=null){let p=1/e;l=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%r>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${r};

        float sumValue = 0.0;

        for (int i = 0; i < ${a}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${a};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}};var Fp=class{constructor(t,e){this.variableNames=["x"];let{windowSize:r,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a="0.0",c="";e==="prod"?a="1.0":e==="min"?(a="1.0 / 1e-20",c="min"):e==="max"&&(a="-1.0 / 1e-20",c="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let u=Math.floor(r/4)*4,p=r%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${c}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${c}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(a="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(a="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%r>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${r};

        vec4 minMaxValue = vec4(${a});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function bM(o){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:o[1],r=S.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:r,outSize:Math.ceil(e/r)})}return t}function We(o,t,e,r){let n=bM(o.shape),s=o;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:c,outSize:l}=n[i],u,p;e==="mean"?u=i===0?new bl({windowSize:c,inSize:a,batchSize:o.shape[0],outSize:l},a):new bl({windowSize:c,inSize:a,batchSize:o.shape[0],outSize:l}):u=new Fp({windowSize:c,inSize:a,batchSize:o.shape[0],outSize:l},e),p=s,s=r.runWebGLProgram(u,[s],t),p.dataId!==o.dataId&&r.disposeIntermediateTensorInfo(p)}return s}var Dp=class{constructor(t,e){this.variableNames=["A"];let r=new Array(t.length);for(let i=0;i<r.length;i++)r[i]=t[e[i]];this.outputShape=r,this.rank=r.length;let n=ut(this.rank),s=yM(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function yM(o){let t=o.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],r=new Array(t);for(let n=0;n<o.length;n++)r[o[n]]=e[n];return r.join()}var _p=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let r=new Array(t.length);for(let u=0;u<r.length;u++)r[u]=t[e[u]];if(this.outputShape=r,this.rank=r.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=ut(this.rank),s=wh("rc",this.rank),i=new Array(this.rank);for(let u=0;u<e.length;u++)i[e[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,c=`++${s[this.rank-1]} < ${r[this.rank-1]}`,l=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${c}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${r[this.rank-2]}) {
        result[2] = ${l};
        if(${c}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}};function Mn(o,t,e){let r=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new _p(o.shape,t):new Dp(o.shape,t);return e.runWebGLProgram(r,[o],o.dtype)}function zv(o,t,e,r){let n=t,s=o.shape.length,i=b.parseAxisParam(n,o.shape),a=i,c=S.getAxesPermutation(a,s),l=c!=null,u=o;l&&(u=Mn(o,c,r),a=S.getInnerMostAxes(a.length,s)),S.assertAxesAreInnerMostDims("sum",a,s);let[p,m]=S.computeOutAndReduceShapes(u.shape,a),f=p;e&&(f=S.expandShapeToKeepDim(p,i));let d=b.sizeFromShape(m),h=b.sizeFromShape(o.shape)/d,x=H({inputs:{x:u},attrs:{shape:[h,d]},backend:r}),C=gn(o.dtype),w=We(x,C,"sum",r),I=H({inputs:{x:w},attrs:{shape:f},backend:r});return r.disposeIntermediateTensorInfo(x),r.disposeIntermediateTensorInfo(w),l&&r.disposeIntermediateTensorInfo(u),I}function la(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;return zv(n,s,i,e)}var Hv={kernelName:"Sum",backendName:"webgl",kernelFunc:la};function _t(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{perm:s}=r,i=e,a=n.shape.length,c=new Array(a);for(let u=0;u<c.length;u++)c[u]=n.shape[s[u]];let l;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,m=ca(p,n.shape,n.dtype,s,c);l=i.makeTensorInfo(c,n.dtype);let f=i.texData.get(l.dataId);f.values=m}else l=Mn(n,s,i);return l}var Kv={kernelName:jo,backendName:"webgl",kernelFunc:_t};var Nh=1e3;function ua({a:o,b:t,transposeA:e,transposeB:r,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:c=null}){let l=o.shape.length,u=t.shape.length,p=e?o.shape[l-2]:o.shape[l-1],m=r?t.shape[u-1]:t.shape[u-2],f=e?o.shape[l-1]:o.shape[l-2],d=r?t.shape[u-2]:t.shape[u-1],g=o.shape.slice(0,-2),h=t.shape.slice(0,-2),x=b.sizeFromShape(g),C=b.sizeFromShape(h),I=mo.assertAndGetBroadcastShape(o.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);b.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${o.shape} and ${t.shape} and transposeA=${e} and transposeB=${r} must match.`);let $=e?[x,p,f]:[x,f,p],N=r?[C,d,m]:[C,m,d],E=H({inputs:{x:o},backend:n,attrs:{shape:$}}),R=H({inputs:{x:t},backend:n,attrs:{shape:N}}),F=[E,R],D=Math.max(x,C),_=e?E.shape[1]:E.shape[2],O=s!=null,M=i!=null,B=c==="leakyrelu",L=c!=null?ar(c,!0):null,G=O||M||B||L!=null,U;if((f===1||d===1)&&_>Nh&&G===!1){let z=E,q=R;e&&(z=_t({inputs:{x:E},backend:n,attrs:{perm:[0,2,1]}}),F.push(z)),r&&(q=_t({inputs:{x:R},backend:n,attrs:{perm:[0,2,1]}}),F.push(q));let X=d!==1,Z=d===1,j=z;X&&(j=H({inputs:{x:z},backend:n,attrs:{shape:[D,_,1]}}),F.push(j));let J=d===1?2:1,Y=q;Z&&(Y=H({inputs:{x:q},backend:n,attrs:{shape:[D,1,_]}}),F.push(Y));let ot=xl({inputs:{a:j,b:Y},backend:n});U=la({inputs:{x:ot},backend:n,attrs:{axis:J,keepDims:!0}}),F.push(ot)}else{let z=jt(o.dtype,t.dtype),q=new dc($,N,[D,f,d],e,r,O,L,M,B),X=[E,R];if(s!=null&&X.push(s),M&&X.push(i),B){let Z=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));X.push(Z),F.push(Z)}U=n.runWebGLProgram(q,X,z)}let V=H({inputs:{x:U},backend:n,attrs:{shape:I}});F.push(U);for(let z of F)n.disposeIntermediateTensorInfo(z);return V}function CM(o){let{inputs:t,backend:e,attrs:r}=o,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=r;return ua({a:n,b:s,transposeA:c,transposeB:l,backend:e,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var qv={kernelName:pn,backendName:"webgl",kernelFunc:CM};var Xv="return abs(x);";function wM(o){let{inputs:t,backend:e}=o,{x:r}=t;if(e.shouldExecuteOnCPU([r])&&r.dtype!=="complex64"){let s=e.texData.get(r.dataId),i=kp(s.values);return e.makeTensorInfo(r.shape,r.dtype,i)}let n;return A().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ae(r.shape,Xv):n=new me(r.shape,Xv),e.runWebGLProgram(n,[r],r.dtype)}var jv={kernelName:"Abs",backendName:"webgl",kernelFunc:wM};var vM=te+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,IM=rt({opSnippet:vM}),Yv={kernelName:br,backendName:"webgl",kernelFunc:IM};var SM=te+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,TM=rt({opSnippet:SM}),Zv={kernelName:yr,backendName:"webgl",kernelFunc:TM};var Qv="return a + b;",kM=$t({opSnippet:Qv,packedOpSnippet:Qv,supportsComplex:!0,cpuKernelImpl:Rw}),Jv={kernelName:"Add",backendName:"webgl",kernelFunc:kM};var Pp=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let r=[];this.variableNames.forEach(s=>{r.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${r.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Op=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let r=[];this.variableNames.forEach(s=>{r.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${r.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Mp(o){let{inputs:t,backend:e}=o,r=t;if(r.length===1)return Kt({inputs:{x:r[0]},backend:e});if(r.length>A().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let c=Math.floor(r.length/2),l=Mp({inputs:r.slice(0,c),backend:e}),u=Mp({inputs:r.slice(c),backend:e});return Mp({inputs:[l,u],backend:e})}let n=r.map(c=>c.dtype).reduce((c,l)=>jt(c,l)),s=r.map(c=>c.shape),a=A().getBool("WEBGL_PACK")?new Op(r[0].shape,s):new Pp(r[0].shape,s);return e.runWebGLProgram(a,r,n)}var tI={kernelName:Kn,backendName:"webgl",kernelFunc:Mp};function $M(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r,a=n.shape.length,c=b.parseAxisParam(s,n.shape),l=c,u=S.getAxesPermutation(l,a),p=n;u!=null&&(p=_t({inputs:{x:n},backend:e,attrs:{perm:u}}),l=S.getInnerMostAxes(l.length,a)),S.assertAxesAreInnerMostDims("all",l,a);let[m,f]=S.computeOutAndReduceShapes(p.shape,l),d=b.sizeFromShape(f),g=H({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=We(g,g.dtype,"all",e),x;if(i){let C=S.expandShapeToKeepDim(m,c);x=H({inputs:{x:h},backend:e,attrs:{shape:C}})}else x=H({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var eI={kernelName:"All",backendName:"webgl",kernelFunc:$M};function NM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r,a=n.shape.length,c=b.parseAxisParam(s,n.shape),l=c,u=S.getAxesPermutation(l,a),p=n;u!=null&&(p=_t({inputs:{x:n},backend:e,attrs:{perm:u}}),l=S.getInnerMostAxes(l.length,a)),S.assertAxesAreInnerMostDims("any",l,a);let[m,f]=S.computeOutAndReduceShapes(p.shape,l),d=b.sizeFromShape(f),g=H({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=We(g,g.dtype,"any",e),x;if(i){let C=S.expandShapeToKeepDim(m,c);x=H({inputs:{x:h},backend:e,attrs:{shape:C}})}else x=H({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var oI={kernelName:"Any",backendName:"webgl",kernelFunc:NM};var Lp=class{constructor(t,e,r){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=t;r||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=e==="max"?">":"<",c=r?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${c};
          float candidate = getA(batch, inIdx);
          if (candidate ${a} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Bp=class{constructor(t,e,r,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${r.charAt(0).toUpperCase()+r.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],i=Math.ceil(s/e);this.outputShape=t.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,c=a.length,l=ut(c),u=Ht("coords",c),p,m;if(i===1){m=c+1;let R=ut(m);p=`
        ${R} sourceLocR = ${R}(${u.join()}, 0);
        ++${u[c-1]};
        ${R} sourceLocG = ${R}(${u.join()}, 0);
        ++${u[c-2]};
        ${R} sourceLocA = ${R}(${u.join()}, 0);
        --${u[c-1]};
        ${R} sourceLocB = ${R}(${u.join()}, 0);
        --${u[c-2]};`}else m=c,p=`
        ${l} sourceLocR = coords;
        ++${u[c-1]};
        ${l} sourceLocG = coords;
        ++${u[c-2]};
        ${l} sourceLocA = coords;
        --${u[c-1]};
        ${l} sourceLocB = coords;
        --${u[c-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(R=>"int "+R),h=Ht("sourceLocR",m-1).concat("inIdx.r"),x=Ht("sourceLocG",m-1).concat("inIdx.g"),C=Ht("sourceLocB",m-1).concat("inIdx.b"),w=Ht("sourceLocA",m-1).concat("inIdx.a"),I=r==="max"?"greaterThan":"lessThan",$=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${C.join()}),
                             getBestIndicesAChannel(${w.join()})));`,N=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${C.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,E=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${E}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${u[c-1]} < ${a[c-1]-1};
        bool hasNextRow = ${u[c-2]} < ${a[c-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${N};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${N};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${I}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function rI(o,t,e,r=null){let n=t.shape[0],s=t.shape[1];r!=null&&(n=r.shape[0],s=r.shape[1]);let i=S.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},c=new Lp(a,e,r==null),l=[t];r!=null&&l.push(r);let u=o.runWebGLProgram(c,l,"int32");if(u.shape[1]===1)return u;let p=rI(o,t,e,u);return o.disposeIntermediateTensorInfo(u),p}function nI(o,t,e,r=null){let n=r!=null?r.shape:t.shape,s=n[n.length-1],i=S.computeOptimalWindowSize(s),a=new Bp(n,i,e,r==null),c=r==null?[t]:[t,r],l=o.runWebGLProgram(a,c,"int32");if(l.shape.length===t.shape.length){let u=nI(o,t,e,l);return o.disposeIntermediateTensorInfo(l),u}return l}function Vp(o,t,e,r){let n=[e];if(S.assertAxesAreInnerMostDims("arg"+r.charAt(0).toUpperCase()+r.slice(1),n,t.shape.length),!A().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],i=o.texData.get(t.dataId),a=i!==null&&i.isPacked,c=t;a&&(c=o.unpackTensor(t),s.push(c));let[l,u]=S.computeOutAndReduceShapes(c.shape,n),p=b.sizeFromShape(u),m=H({inputs:{x:c},backend:o,attrs:{shape:[-1,p]}});s.push(m);let f=rI(o,m,r);s.push(f);let d=H({inputs:{x:f},backend:o,attrs:{shape:l}});return s.forEach(g=>o.disposeIntermediateTensorInfo(g)),d}return nI(o,t,r)}function EM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s}=r,i=b.parseAxisParam(s,n.shape),a=S.getAxesPermutation(i,n.shape.length),c=n,l=[];a!=null&&(c=_t({inputs:{x:n},backend:e,attrs:{perm:a}}),l.push(c),i=S.getInnerMostAxes(i.length,c.shape.length)),S.assertAxesAreInnerMostDims("argMax",[i[0]],c.shape.length);let u=Vp(e,c,i[0],"max");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var sI={kernelName:qn,backendName:"webgl",kernelFunc:EM};function RM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s}=r,i=b.parseAxisParam(s,n.shape),a=S.getAxesPermutation(i,n.shape.length),c=n,l=[];a!=null&&(c=_t({inputs:{x:n},backend:e,attrs:{perm:a}}),l.push(c),i=S.getInnerMostAxes(i.length,c.shape.length)),S.assertAxesAreInnerMostDims("argMin",[i[0]],c.shape.length);let u=Vp(e,c,i[0],"min");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var iI={kernelName:Xn,backendName:"webgl",kernelFunc:RM};var AM=te+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,FM=rt({opSnippet:AM}),aI={kernelName:Cr,backendName:"webgl",kernelFunc:FM};var DM=te+"return log(x + sqrt(x * x + 1.0));",_M=rt({opSnippet:DM}),cI={kernelName:wr,backendName:"webgl",kernelFunc:_M};var PM=te+`
  return atan(x);
`,OM=rt({opSnippet:PM}),lI={kernelName:vr,backendName:"webgl",kernelFunc:OM};var MM=fc+`
  return atan(a, b);
`,LM=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ve+`
  return result;
`,BM=$t({opSnippet:MM,packedOpSnippet:LM}),uI={kernelName:Sr,backendName:"webgl",kernelFunc:BM};var VM=te+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,WM=rt({opSnippet:VM}),pI={kernelName:Ir,backendName:"webgl",kernelFunc:WM};var xo=class{constructor(t,e,r,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&r)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideHeight,c=t.strideWidth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,C="0.0";if(g||(C="-1.0 / 1e-20"),r){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${c});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",I=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(I="avgValue / max(count, 1.0)");let $=Math.floor(i/4)*4,N=i%4,E=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${c});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${C};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${C});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${E}
          }

          int xC = xCCorner + ${$};
          if (${N===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${N===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${N===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${E}
          }
        }
        setOutput(${I});
      }
    `}},Ln=class{constructor(t,e,r,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&r)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideDepth,c=t.strideHeight,l=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,C=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",I="0.0";if(w||(I="-1.0 / 1e-20"),r){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${c}, ${l});
        const ivec3 pads = ivec3(${h}, ${x}, ${C});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",N=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(N="avgValue / max(count, 1.0)");let E=Math.floor(i/4)*4,R=i%4,F=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${c}, ${l});
      const ivec3 pads = ivec3(${h}, ${x}, ${C});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${E}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${E};
            if (${R===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${R===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${R===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${F}
            }
          }
        }
        setOutput(${N});
      }
    `}};function GM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t;Lo(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:c}=r,l=1;b.assert(S.eitherStridesOrDilationsAreOne(i,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${l}'`);let u=S.computePool2DInfo(n.shape,s,i,l,a,c);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return Kt({inputs:{x:n},backend:e});let p=new xo(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var mI={kernelName:jn,backendName:"webgl",kernelFunc:GM};function UM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:c,dataFormat:l}=r,u=[1,1,1],p=S.computePool3DInfo(n.shape,s,i,u,a,c,l),m=new Ln(p,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var fI={kernelName:Yn,backendName:"webgl",kernelFunc:UM};var Wp=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,r=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dilationHeight,a=t.dilationWidth,c=t.effectiveFilterHeight,l=t.effectiveFilterWidth,u=c-1-t.padInfo.top,p=l-1-t.padInfo.left,m=1/(e*r);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${c};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${a}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Gp=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,r=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=p-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*r*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function zM(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,i=s,{filterSize:a,strides:c,pad:l,dimRoundingMode:u}=r,p=[1,1,1],m=S.computePool3DInfo(i.shape,a,c,p,l,u),f=new Gp(m);return e.runWebGLProgram(f,[n],i.dtype)}var dI={kernelName:Nc,backendName:"webgl",kernelFunc:zM};function HM(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,i=s;Lo([n,s],"avgPoolGrad");let{filterSize:a,strides:c,pad:l}=r,u=S.computePool2DInfo(i.shape,a,c,1,l),p=new Wp(u);return e.runWebGLProgram(p,[n],i.dtype)}var hI={kernelName:$c,backendName:"webgl",kernelFunc:HM};function KM(o){let{inputs:t,backend:e,attrs:r}=o,{a:n,b:s}=t,{transposeA:i,transposeB:a}=r;return ua({a:n,b:s,transposeA:i,transposeB:a,backend:e})}var gI={kernelName:Zn,backendName:"webgl",kernelFunc:KM};var Up=class{constructor(t,e,r,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],S.assertAndGetBroadcastShape(t,e),S.assertAndGetBroadcastShape(t,r);let a="0.0";n!=null&&(S.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let c="1.0";s!=null&&(S.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${c};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var zp=class{constructor(t,e,r,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],S.assertAndGetBroadcastShape(t,e),S.assertAndGetBroadcastShape(t,r);let a="vec4(0.0)";n!=null&&(S.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let c="vec4(1.0)";s!=null&&(S.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${c};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var qM=({inputs:o,backend:t,attrs:e})=>{let{x:r,mean:n,variance:s,offset:i,scale:a}=o;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:c}=e;c==null&&(c=.001);let l=[r,n,s],u=null;i!=null&&(u=i.shape,l.push(i));let p=null;a!=null&&(p=a.shape,l.push(a));let m=A().getBool("WEBGL_PACK_NORMALIZATION")?new zp(r.shape,n.shape,s.shape,u,p,c):new Up(r.shape,n.shape,s.shape,u,p,c);return t.runWebGLProgram(m,l,l[0].dtype)},xI={kernelName:$s,backendName:"webgl",kernelFunc:qM};var Hp=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=ut(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let r=XM(this.rank),n,s=t.map((i,a)=>`sourceLoc.${Eh[a]} = start[${a}] + coords.${Eh[a]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${r}));
      }
    `}},Eh=["x","y","z","w","u","v"];function XM(o){if(o===1)return"sourceLoc";if(o<=6)return Eh.slice(0,o).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${o} is not yet supported`)}var Kp=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=ut(this.rank),r=Ht("coords",this.rank),n=Ht("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
      result.x = ${i};
      if (++${r[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${i};
        --${n[this.rank-1]};
      }
    `,c=this.rank===1?"":`
      --${r[this.rank-1]};
      if (++${r[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${i};
        if (++${r[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${i};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${r[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${a}
        ${c}
        setOutput(result);
      }
    `}};function jM(o,t,e,r){let n=r.texData.get(o.dataId),s=r.makeTensorInfo(e,o.dtype),i=r.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=e,i.dtype=o.dtype;let a=oe.computeFlatOffset(t,b.computeStrides(o.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||o.dataId};let c=r.dataRefCount.get(i.slice.origDataId)||1;return r.dataRefCount.set(i.slice.origDataId,c+1),s}function bo(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{begin:s,size:i}=r,[a,c]=oe.parseSliceParams(n,s,i);if(oe.assertParamsValid(n,a,c),b.sizeFromShape(c)===0)return e.makeTensorInfo(c,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),m=cv(p.values,a,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),u=oe.isSliceContinous(n.shape,a,c);if(l||!u){let p=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Kp(c):new Hp(c),m=[a];return e.runWebGLProgram(p,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),jM(n,a,c,e)}var bI={kernelName:pi,backendName:"webgl",kernelFunc:bo};var YM=o=>{let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockShape:s,crops:i}=r;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((C,w)=>C*w),c=S.getReshaped(n.shape,s,a),l=S.getPermuted(c.length,s.length),u=S.getReshapedPermuted(n.shape,s,a),p=S.getSliceBeginCoords(i,s.length),m=S.getSliceSize(u,i,s.length),f=[],d=H({inputs:{x:n},backend:e,attrs:{shape:c}}),g=_t({inputs:{x:d},backend:e,attrs:{perm:l}}),h=H({inputs:{x:g},backend:e,attrs:{shape:u}}),x=bo({inputs:{x:h},backend:e,attrs:{begin:p,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(C=>e.disposeIntermediateTensorInfo(C)),x},yI={kernelName:Qn,backendName:"webgl",kernelFunc:YM};function ZM(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,weights:s}=t,{size:i}=r,a=e.readSync(n.dataId),c=e.readSync(s.dataId),l=Tp(a,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,l)}var CI={kernelName:Jn,backendName:"webgl",kernelFunc:ZM};var QM=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,JM=`
  return float(int(a.r) & int(b.r));
`;function t3(o){let{inputs:t,backend:e}=o,{a:r,b:n}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=A().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([r,n])||i===1){let c=e.texData.get(r.dataId).values,l=e.texData.get(n.dataId).values,[u,p]=Fw(r.shape,n.shape,c,l,r.dtype),m=e.makeTensorInfo(p,r.dtype),f=e.texData.get(m.dataId);return f.values=u,m}let a;return s?a=new Be(QM,r.shape,n.shape,!1):a=new Fe(JM,r.shape,n.shape),e.runWebGLProgram(a,[r,n],r.dtype)}var wI={kernelName:Tr,backendName:"webgl",kernelFunc:t3};function e3(o){let{inputs:t,backend:e}=o,{s0:r,s1:n}=t,s=e.readSync(r.dataId),i=e.readSync(n.dataId),a=S.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var vI={kernelName:ts,backendName:"webgl",kernelFunc:e3};var o3="return float(a != b);",Rh=$t({opSnippet:o3,cpuKernelImpl:Jw,dtype:"bool"}),II={kernelName:Xr,backendName:"webgl",kernelFunc:Rh};function cr(o){let{inputs:t,backend:e}=o,{input:r}=t,n=e.texData.get(r.dataId);return Kt({inputs:{x:n.complexTensorInfos.real},backend:e})}var SI={kernelName:oi,backendName:"webgl",kernelFunc:cr};var r3="return float(int(x));";function TI(o,t){let e=new me(o.shape,r3),r=t.runWebGLProgram(e,[o],"int32");return{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}function Ah(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{dtype:s}=r;if(s==="complex64"){if(n.dtype==="complex64")return Kt({inputs:{x:n},backend:e});let i=Me(n.shape),a=Ah({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),c=De({inputs:{real:a,imag:i},backend:e});return i.dispose(),e.disposeIntermediateTensorInfo(a),c}if(n.dtype==="complex64"){let i=cr({inputs:{input:n},backend:e}),a=Ah({inputs:{x:i},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(i),a}if(!b.hasEncodingLoss(n.dtype,s)){let i=Kt({inputs:{x:n},backend:e});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let i=e.texData.get(n.dataId).values,[a,c,l]=Dw(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,c,l)}if(s==="int32")return TI(n,e);if(s==="bool"){let i=e.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),c=Rh({inputs:{a:n,b:i},backend:e});return e.disposeIntermediateTensorInfo(i),c}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var kI={kernelName:Ko,backendName:"webgl",kernelFunc:Ah};var $I="return ceil(x);",n3=rt({opSnippet:$I,packedOpSnippet:$I,cpuKernelImpl:_w}),NI={kernelName:kr,backendName:"webgl",kernelFunc:n3};var qp=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Xp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function s3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{clipValueMin:s,clipValueMax:i}=r,a;A().getBool("WEBGL_PACK_CLIP")?a=new Xp(n.shape):a=new qp(n.shape);let c=[[s],[i]];return e.runWebGLProgram(a,[n],n.dtype,c)}var EI={kernelName:$r,backendName:"webgl",kernelFunc:s3};var jp=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function RI(o,t){return{dataId:t.dataId,dtype:t.dtype,shape:o.shape}}function i3(o){let{inputs:t,backend:e}=o,{x:r}=t,n=e.texData.get(r.dataId),s=new jp(r.shape),i=[RI(r,n.complexTensorInfos.real),RI(r,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,i,i[0].dtype)}var AI={kernelName:os,backendName:"webgl",kernelFunc:i3};var Yp=class{constructor(t){this.outputShape=[],this.outputShape=S.computeOutShape(t,1),this.variableNames=t.map((i,a)=>`T${a}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let i=1;i<e.length;i++)e[i]=e[i-1]+t[i][1];let r=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<e.length;i++){let a=e[i-1];r.push(`else if (yC < ${e[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=e.length,s=e[e.length-1];r.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${r.join(`
        `)}
      }
    `}};var Qp=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=S.computeOutShape(t,e);let r=this.outputShape,n=r.length,s=ut(n),i=Ht("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let c=new Array(t.length-1);c[0]=t[0][e];for(let g=1;g<c.length;g++)c[g]=c[g-1]+t[g][e];let l=a[e],u=a.slice(-2),p=a.join(),m=`if (${l} < ${c[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let g=1;g<c.length;g++){let h=c[g-1];m+=`
        if (${l} < ${c[g]}  && ${l} >= ${c[g-1]}) {
          return getChannel(
            getT${g}(${Zp(a,l,h)}),
            vec2(${Zp(u,l,h)}));
        }`}let f=c.length,d=c[c.length-1];m+=`
        return getChannel(
          getT${f}(${Zp(a,l,d)}),
          vec2(${Zp(u,l,d)}));`,this.userCode=`
      float getValue(${a.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[n-1]} = ${i[n-1]} + 1;
        if (${i[n-1]} < ${r[n-1]}) {
          result.g = getValue(${i});
        }

        ${i[n-2]} = ${i[n-2]} + 1;
        if (${i[n-2]} < ${r[n-2]}) {
          result.a = getValue(${i});
        }

        ${i[n-1]} = ${i[n-1]} - 1;
        if (${i[n-2]} < ${r[n-2]} &&
            ${i[n-1]} < ${r[n-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function Zp(o,t,e){let r=o.indexOf(t);return o.map((s,i)=>i===r?`${s} - ${e}`:s).join()}function pa(o){let{inputs:t,backend:e}=o,{input:r}=t,n=e.texData.get(r.dataId);return Kt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var FI={kernelName:As,backendName:"webgl",kernelFunc:pa};function hc(o,t,e){let r=o[0].dtype;if(r==="complex64"){let f=o.map(C=>cr({inputs:{input:C},backend:e})),d=o.map(C=>pa({inputs:{input:C},backend:e})),g=hc(f,t,e),h=hc(d,t,e),x=De({inputs:{real:g,imag:h},backend:e});return f.forEach(C=>e.disposeIntermediateTensorInfo(C)),d.forEach(C=>e.disposeIntermediateTensorInfo(C)),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),x}let n=e.shouldExecuteOnCPU(o);if(r==="string"&&(n=!0),n){let f=o.map(I=>{let N=[-1,b.sizeFromShape(I.shape.slice(t))];return H({inputs:{x:I},backend:e,attrs:{shape:N}})}),d=f.map(I=>({vals:e.readSync(I.dataId),shape:I.shape})),g=S.computeOutShape(f.map(I=>I.shape),1),h=f[0].shape[0]===1,x=Pw(d,g,r,h),C=S.computeOutShape(o.map(I=>I.shape),t),w=e.makeTensorInfo(C,r,x);return f.forEach(I=>e.disposeIntermediateTensorInfo(I)),w}let s=o.filter(f=>b.sizeFromShape(f.shape)>0),i=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=i?new me(o[0].shape,Vo):new Ae(o[0].shape,Vo);return e.runWebGLProgram(f,o,r)}let a=A().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let f=[];for(let g=0;g<s.length;g+=a){let h=s.slice(g,g+a);f.push(hc(h,t,e))}let d=hc(f,t,e);for(let g of f)e.disposeIntermediateTensorInfo(g);return d}if(i){let f=new Qp(s.map(d=>d.shape),t);return e.runWebGLProgram(f,s,r)}let{tensors2D:c,outShape:l}=a3(s,t,e),u=new Yp(c.map(f=>f.shape)),p=e.runWebGLProgram(u,c,r);c.forEach(f=>e.disposeIntermediateTensorInfo(f));let m=H({inputs:{x:p},attrs:{shape:l},backend:e});return e.disposeIntermediateTensorInfo(p),m}function a3(o,t,e){let r=S.computeOutShape(o.map(s=>s.shape),t);return{tensors2D:o.map(s=>H({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:r}}function Fh(o){let{inputs:t,backend:e,attrs:r}=o,{axis:n}=r,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(l=>l.shape);S.assertParamsConsistent(i,s);let a=S.computeOutShape(t.map(l=>l.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let c=t.filter(l=>b.sizeFromShape(l.shape)>0);return c.length===1?Kt({inputs:{x:c[0]},backend:e}):hc(c,s,e)}var DI={kernelName:rs,backendName:"webgl",kernelFunc:Fh};var gc=class{constructor(t,e=!1,r=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let i=t.padInfo.top,a=t.padInfo.left,c=t.strideHeight,l=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,C=h?2:3,w=h?3:1,I="",$="";r&&(n?I=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${r}
        }`:s?I=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${r}
        }`:I=`
          float activation(float x) {
            ${r}
          }
        `,$="result = activation(result);");let N=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${I}

      const ivec2 strides = ivec2(${c}, ${l});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${C}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${N}
        ${$}
        setOutput(result);
      }
    `}},Jp=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,r=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${a});
      const ivec3 pads = ivec3(${e}, ${r}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${c};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var xc=class{constructor(t,e=!1,r=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=t.padInfo.left,a=t.strideWidth,c=t.dilationWidth,l=t.filterHeight,u=t.filterWidth,p=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<u;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<u;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*c};
           `,a===1){if(x<u&&(i%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,c===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let C=i%2===0?b.nearestLargerEven(c):c;c%2===0&&i%2===1||c%2!==0&&i%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${C};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,c>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):C===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${C};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(i%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";r&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${r}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${r}
         }`:f=`vec4 activation(vec4 x) {
           ${r}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var tm=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Nt(this.outputShape.length);let{dataFormat:r}=e,n=Bt(),s=r==="channelsLast",i=s?1:2,a=s?2:3,c=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)l+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${c}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${a}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}};function em(o,t){let e=o.length;return e>=3?t?[...o.slice(0,-3),o[e-3]*o[e-2],o[e-1]]:[...o.slice(0,-3),o[e-3],o[e-2]*o[e-1]]:!t&&e===1&&o[0]>1?[o[0],1]:null}function om({x:o,filter:t,convInfo:e,backend:r,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let c=o.shape,l=r.texData.get(o.dataId),u=e.inChannels,p=c[0]*c[1]*c[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let I=em(s.shape,f);I!=null&&(s=H({inputs:{x:s},backend:r,attrs:{shape:I}}),x.push(s))}if(n!=null){let I=em(n.shape,f);I!=null&&(n=H({inputs:{x:n},backend:r,attrs:{shape:I}}),x.push(n))}if(!((p===1||m===1)&&u>Nh)&&l.isPacked&&f&&l.texture!=null&&c[2]%2!==0&&b.arraysEqual(l.shape.slice(-3),c.slice(-3))){let I=c[0]*c[1]*(c[2]+1),$={dataId:o.dataId,shape:[1,I,e.inChannels],dtype:o.dtype},N=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,b.assert(na(l.shape,$.shape),()=>`packed reshape ${l.shape} to ${$.shape} isn't free`);let E=H({inputs:{x:t},backend:r,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(E);let R=ua({a:$,b:E,backend:r,transposeA:d,transposeB:g,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),F=r.texData.get(R.dataId);b.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=N,F.shape=e.outShape,h=Kt({inputs:{x:R},backend:r}),h.shape=e.outShape,x.push(R)}else{let I=e.outHeight*e.outWidth,$=H({inputs:{x:o},backend:r,attrs:{shape:f?[e.batchSize,I,e.inChannels]:[e.batchSize,e.inChannels,I]}}),N=H({inputs:{x:t},backend:r,attrs:{shape:[1,e.inChannels,e.outChannels]}}),E=ua({a:f?$:N,b:f?N:$,transposeA:!f,transposeB:g,backend:r,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});h=H({inputs:{x:E},backend:r,attrs:{shape:e.outShape}}),x.push($),x.push(N),x.push(E)}for(let I of x)r.disposeIntermediateTensorInfo(I);return h}function rm({x:o,filter:t,convInfo:e,backend:r,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:c,filterHeight:l,inChannels:u,outWidth:p,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=c*l*u,h=m*p,x=[e.batchSize,g,h],C=!0,w=!1,I=[];if(s!=null){let V=em(s.shape,d);V!=null&&(s=H({inputs:{x:s},backend:r,attrs:{shape:V}}),I.push(s))}if(n!=null){let V=em(n.shape,d);V!=null&&(n=H({inputs:{x:n},backend:r,attrs:{shape:V}}),I.push(n))}let $=H({inputs:{x:t},backend:r,attrs:{shape:[1,g,b.sizeFromShape(t.shape)/g]}});I.push($);let N=new tm(x,e),E=[o.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],R=r.runWebGLProgram(N,[o],"float32",E),F=H({inputs:{x:R},backend:r,attrs:{shape:x}});I.push(R),I.push(F);let D=n!=null,_=s!=null,O=a==="leakyrelu",M=a?ar(a,!0):null,B=new dc(d?F.shape:$.shape,d?$.shape:F.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],C,w,D,M,_,O),L=d?[F,$]:[$,F];if(n&&L.push(n),_&&L.push(s),O){let V=r.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));L.push(V),I.push(V)}let G=r.runWebGLProgram(B,L,"float32"),U=H({inputs:{x:G},backend:r,attrs:{shape:e.outShape}});I.push(G);for(let V of I)r.disposeIntermediateTensorInfo(V);return U}function c3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:c,dilations:l,dimRoundingMode:u}=r,p=S.convertConv2DDataFormat(c),m=S.computeConv2DInfo(n.shape,s.shape,i,l,a,u,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=om({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&p==="channelsLast"&&A().getBool("WEBGL_EXP_CONV")){let g=new xc(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",h)}else if(A().getBool("WEBGL_CONV_IM2COL"))f=rm({x:n,filter:s,convInfo:m,backend:e});else{let g=new gc(m);f=e.runWebGLProgram(g,[n,s],"float32")}let d=H({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var _I={kernelName:ns,backendName:"webgl",kernelFunc:c3};var nm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,r=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${r} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},sm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,r=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dataFormat==="channelsLast",a=e-1-t.padInfo.top,c=r-1-t.padInfo.left,l=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${r}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${r} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},im=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,r=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,i=t.padInfo.top,a=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${r} - ${i};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${a};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},am=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,r=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,c=e-1-t.padInfo.front,l=r-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${l}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${r}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${r} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function l3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:c,dimRoundingMode:l,filterShape:u}=r,p=S.convertConv2DDataFormat(c),m=S.computeConv2DInfo(n.shape,u,i,1,a,l,!1,p),f=new nm(m);return e.runWebGLProgram(f,[n,s],"float32")}var PI={kernelName:ss,backendName:"webgl",kernelFunc:l3};var cm=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Nt(this.outputShape.length);let e=t.filterHeight,r=t.filterWidth,n=e-1-t.padInfo.top,s=r-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${r}; wC++) {
            int wCPerm = ${r} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function u3(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:c,dataFormat:l,dimRoundingMode:u}=r,p=S.convertConv2DDataFormat(l),m=S.computeConv2DInfo(i,s.shape,a,1,c,u,!1,p);if(A().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new cm(m);return e.runWebGLProgram(d,[n,s],"float32",f)}else{let f=new sm(m);return e.runWebGLProgram(f,[n,s],"float32")}}var OI={kernelName:is,backendName:"webgl",kernelFunc:u3};function p3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dilations:c}=r,l=S.computeConv3DInfo(n.shape,s.shape,i,c,a),u=new Jp(l);return e.runWebGLProgram(u,[n,s],"float32")}var MI={kernelName:as,backendName:"webgl",kernelFunc:p3};function m3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:c}=r,l=S.computeConv3DInfo(n.shape,c,i,1,a),u=new im(l);return e.runWebGLProgram(u,[n,s],"float32")}var LI={kernelName:Ec,backendName:"webgl",kernelFunc:m3};function f3(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:c}=r,l=S.computeConv3DInfo(c,s.shape,a,1,i),u=new am(l);return e.runWebGLProgram(u,[n,s],"float32")}var BI={kernelName:cs,backendName:"webgl",kernelFunc:f3};var d3=so+`
  return cos(x);
`,h3=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Ve}
  return result;
`,g3=rt({opSnippet:d3,packedOpSnippet:h3}),VI={kernelName:"Cos",backendName:"webgl",kernelFunc:g3};var x3=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,b3=rt({opSnippet:x3}),WI={kernelName:Nr,backendName:"webgl",kernelFunc:b3};var lm=class{constructor(t,e,r,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,c,l]=t,[u]=e,[p,m]=r;this.outputShape=[u,p,m,l];let f=n==="bilinear"?1:0,[d,g]=[`${a-1}.0`,`${c-1}.0`],[h,x,C]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,I,$]=m>1?[`${(c-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${I};

        float in_y = ${C};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var y3=o=>{let{inputs:t,backend:e,attrs:r}=o,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:c,extrapolationValue:l}=r,u=new lm(n.shape,s.shape,a,c,l);return e.runWebGLProgram(u,[n,s,i],"float32")},GI={kernelName:ms,backendName:"webgl",kernelFunc:y3};var ma;(function(o){o.Prod="*",o.Sum="+"})(ma||(ma={}));var yl=class{constructor(t,e,r,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===ma.Prod?"1.0":"0.0",a=r?i:`getX(${UI(s,"coords",this.op)})`,c=this.outputShape[this.outputShape.length-1],l="",u="";r?(l=n?`end != ${c-1}`:"end != 0",u=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${c}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ut(s)} coords = getOutputCoords();
        int end = ${zI(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${u};
          ${zI(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${UI(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function UI(o,t,e){if(o===1)return`${t}`;if(o===2)return`${t}.x, ${t}.y`;if(o===3)return`${t}.x, ${t}.y, ${t}.z`;if(o===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${o} is not yet supported`)}function zI(o,t,e){if(o===1)return`${t}`;if(o===2)return`${t}.y`;if(o===3)return`${t}.z`;if(o===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${o} is not yet supported`)}function um(o,t,e,r,n,s){let i=t.shape.length,a=S.getAxesPermutation([r],i),c=t;a!=null&&(c=_t({inputs:{x:t},backend:e,attrs:{perm:a}}));let l=S.getInnerMostAxes(1,i)[0];if(l!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${r}`);let u=c.shape[l],p=Kt({inputs:{x:c},backend:e});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new yl(o,c.shape,!1,s),d=[[m]],g=p;p=e.runWebGLProgram(f,[p],p.dtype,d),e.disposeIntermediateTensorInfo(g)}if(n){let m=new yl(o,c.shape,n,s),f=p;p=e.runWebGLProgram(m,[p],p.dtype),e.disposeIntermediateTensorInfo(f)}if(a!=null){let m=S.getUndoAxesPermutation(a),f=_t({inputs:{x:p},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(c),f}return p}function C3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,exclusive:i,reverse:a}=r;return um(ma.Prod,n,e,s,i,a)}var HI={kernelName:us,backendName:"webgl",kernelFunc:C3};function w3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,exclusive:i,reverse:a}=r;return um(ma.Sum,n,e,s,i,a)}var KI={kernelName:ps,backendName:"webgl",kernelFunc:w3};function v3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,weights:s}=t,{size:i,binaryOutput:a}=r;if(n.shape.length===1){let c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=Tp(c,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=Aw(c,l,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var qI={kernelName:fs,backendName:"webgl",kernelFunc:v3};var pm=class{constructor(t,e,r){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=r,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function I3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockSize:s,dataFormat:i}=r,a=n.shape[0],c=i==="NHWC"?n.shape[1]:n.shape[2],l=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=c*s,m=l*s,f=u/(s*s),d=i==="NHWC"?[a,p,m,f]:[a,f,p,m],g=new pm(d,s,i);return e.runWebGLProgram(g,[n],n.dtype)}var XI={kernelName:ds,backendName:"webgl",kernelFunc:I3};var bc=class{constructor(t,e=!1,r=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=t.filterHeight,a=t.filterWidth,c=t.outChannels/t.inChannels,l="",u="";r&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${r}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${r}
        }`:l=`
          float activation(float x) {
            ${r}
          }
        `,u="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${c};
        int q = d2 - d1 * ${c};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${a}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var yc=class{constructor(t,e=!1,r=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=t.outChannels/t.inChannels,a=t.padInfo.left,c=t.strideWidth,l=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let C=x*2;if(f+=`
          xC = xCCorner + ${C*l};
          `,c===1){if(C<p&&(a%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }
              `,l===1&&C>0?f+=`
                xC${C} = vec4(xTexelC${C-2}.zw, xTexelC${C}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${C} = vec4(previous.zw, xTexelC${C}.xy);
                  } else {
                    xC${C} = vec4(0.0, 0.0, xTexelC${C}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xC${C} = xTexelC${C};
                `,C+1<p)){let w=a%2===0?b.nearestLargerEven(l):l;l%2===0&&a%2===1||l%2!==0&&a%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                    xTexelC${C+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${C+1}.zw = vec2(0.0);
                    }
                    xTexelC${C+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${C+1} = vec4(previous.zw, xTexelC${C+1}.xy);
                    } else {
                     xC${C+1} = vec4(0.0, 0.0, xTexelC${C+1}.xy);
                    }
                    `:f+=`
                    xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.xy);
                    `):w===1?f+=`
                    xC${C+1} = xTexelC${C};
                    `:f+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                      xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${C+1}.zw = vec2(0.0);
                      }
                      xTexelC${C+1}Ready = 1;
                    }

                    xC${C+1} = xTexelC${C+1};
                    `}}else C<p&&(a%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.0);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
              `,C+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${C+1} = vec4(xTexelC${C+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(
                  xTexelC${C}.xy, xTexelC${C+1}.xy);
              `,C+1<p&&(f+=`
                  xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
                `)));C<p&&(f+=`
            wTexel = getW(r, ${C}, d1, q);
            dotProd += xC${C} * vec4(wTexel.xz, wTexel.xz);
          `,C+1<p&&(f+=`
              wTexel = getW(r, ${C+1}, d1, q);
              dotProd += xC${C+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";r&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${r}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${r}
        }`:d=`vec4 activation(vec4 x) {
          ${r}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function S3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dilations:c,dimRoundingMode:l}=r,u=c;u==null&&(u=[1,1]),b.assert(S.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=S.computeConv2DInfo(n.shape,s.shape,i,u,a,l,!0),m;A().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new yc(p):m=new bc(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var jI={kernelName:hs,backendName:"webgl",kernelFunc:S3};var mm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,r=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${r} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},fm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,r=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=e-1-t.padInfo.top,a=r-1-t.padInfo.left,c=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${r}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${r} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${c}; dm++) {
              int d2 = d1 * ${c} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function T3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,dilations:a,pad:c,dimRoundingMode:l,filterShape:u}=r,p=S.computeConv2DInfo(n.shape,u,i,a,c,l,!0),m=new mm(p);return e.runWebGLProgram(m,[n,s],"float32")}var YI={kernelName:gs,backendName:"webgl",kernelFunc:T3};function k3(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:c,dimRoundingMode:l,inputShape:u}=r,p=S.computeConv2DInfo(u,s.shape,i,a,c,l,!0),m=new fm(p);return e.runWebGLProgram(m,[n,s],"float32")}var ZI={kernelName:xs,backendName:"webgl",kernelFunc:k3};var dm=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function $3(o){let{inputs:t,backend:e}=o,{x:r}=t,n=[...r.shape,...r.shape],s=b.sizeFromShape(r.shape),i=H({inputs:{x:r},backend:e,attrs:{shape:[s]}}),a=new dm(s),c=e.runWebGLProgram(a,[i],i.dtype),l=H({inputs:{x:c},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),l}var QI={kernelName:bs,backendName:"webgl",kernelFunc:$3};var hm=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:r,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:c,dilationHeight:l,dilationWidth:u}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${a}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${c}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${r}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function N3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dilations:c}=r,l=S.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",c),u,p=new hm(l);u=e.runWebGLProgram(p,[n,s],"float32");let m=H({inputs:{x:u},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(u),m}var JI={kernelName:ys,backendName:"webgl",kernelFunc:N3};function E3(o){let{inputs:t,backend:e,attrs:r}=o,{equation:n}=r,s=t,{allDims:i,summedDims:a,idDims:c}=S.decodeEinsumEquation(n,s.length);S.checkEinsumDimSizes(i.length,c,s);let{path:l,steps:u}=S.getEinsumComputePath(a,c),p=u.length,m=null,f=i.length,d=[];for(let g=0;g<p;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:C}=S.getEinsumPermutation(f,c[h]),w;S.isIdentityPermutation(x)?w=s[h]:(w=_t({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let $=0;$<C.length;++$)I.splice(C[$],0,1);b.arraysEqual(w.shape,I)||(w=H({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=xl({inputs:{a:w,b:m},backend:e}),d.push(m))}g<p-1&&(l[g]>=0&&(m=la({inputs:{x:m},backend:e,attrs:{axis:l[g]-(i.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var tS={kernelName:Cs,backendName:"webgl",kernelFunc:E3};var R3="return (x >= 0.0) ? x : (exp(x) - 1.0);",A3=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,F3=rt({opSnippet:R3,packedOpSnippet:A3}),eS={kernelName:"Elu",backendName:"webgl",kernelFunc:F3};var D3="return (b >= 0.0) ? a : a * (b + 1.0);",_3=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,P3=o=>{let{inputs:t,backend:e}=o,{dy:r,y:n}=t,s=A().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(_3,r.shape,n.shape):new Fe(D3,r.shape,n.shape);return e.runWebGLProgram(s,[r,n],r.dtype)},oS={kernelName:Rc,backendName:"webgl",kernelFunc:P3};var O3=`
  return vec4(equal(a, b));
`,M3="return float(a == b);",L3=$t({opSnippet:M3,packedOpSnippet:O3,dtype:"bool",cpuKernelImpl:Ow}),rS={kernelName:Rr,backendName:"webgl",kernelFunc:L3};var B3=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${S.ERF_P};
  float a1 = ${S.ERF_A1};
  float a2 = ${S.ERF_A2};
  float a3 = ${S.ERF_A3};
  float a4 = ${S.ERF_A4};
  float a5 = ${S.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,V3=rt({opSnippet:B3}),nS={kernelName:"Erf",backendName:"webgl",kernelFunc:V3};var W3=so+`
  return exp(x);
`,G3=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Dh=rt({opSnippet:W3,packedOpSnippet:G3,cpuKernelImpl:Mw,dtype:"float32"}),sS={kernelName:"Exp",backendName:"webgl",kernelFunc:Dh};function gm(o){let{inputs:t,attrs:e,backend:r}=o,{dim:n}=e,{input:s}=t,i=s.shape.length,a=s.shape.slice(),c=n;return n<0&&(b.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),c=i+n+1),a.splice(c,0,1),H({inputs:{x:s},backend:r,attrs:{shape:a}})}var iS={kernelName:Ss,backendName:"webgl",kernelFunc:gm};var aS="return exp(x) - 1.0;",U3=rt({opSnippet:aS,packedOpSnippet:aS,cpuKernelImpl:Lw}),cS={kernelName:Ar,backendName:"webgl",kernelFunc:U3};var Cl=class{constructor(t,e,r){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=r?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=r?`${n}.0`:"1.0",a;if(t==="real")a="return real * expR - imag * expI;";else if(t==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${a}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function xm(o,t,e){let r=e.texData.get(o.dataId),n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=H({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),c=a.shape,l=new Cl("real",c,t),u=new Cl("imag",c,t),p=[{dataId:r.complexTensorInfos.real.dataId,dtype:r.complexTensorInfos.real.dtype,shape:c},{dataId:r.complexTensorInfos.imag.dataId,dtype:r.complexTensorInfos.imag.dtype,shape:c}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=De({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=H({inputs:{x:d},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(d),g}function z3(o){let{inputs:t,backend:e}=o,{input:r}=t;return xm(r,!1,e)}var lS={kernelName:"FFT",backendName:"webgl",kernelFunc:z3};var bm=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function lr(o){let{backend:t,attrs:e}=o,{shape:r,value:n}=e,{dtype:s}=e;if(s=s||b.inferDtype(n),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(r));return i.fill(n),t.makeTensorInfo(r,s,i)}else{let i=new bm(r,n),a=[[n]];return t.runWebGLProgram(i,[],s,a)}}var uS={kernelName:Ts,backendName:"webgl",kernelFunc:lr};var ym=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var pS={kernelName:ks,backendName:"webgl",kernelFunc:({inputs:o,backend:t})=>{let{image:e}=o,r=t,n=new ym(e.shape);return r.runWebGLProgram(n,[e],e.dtype)}};var mS="return floor(x);",H3=rt({opSnippet:mS,packedOpSnippet:mS,cpuKernelImpl:Bw}),fS={kernelName:Fr,backendName:"webgl",kernelFunc:H3};var K3=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,q3=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,X3=$t({opSnippet:K3,packedOpSnippet:q3,dtype:"int32"}),dS={kernelName:Dr,backendName:"webgl",kernelFunc:X3};var Cm=class{constructor(t){this.variableNames=["A"];let e=Bt(),[r,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${r}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var wm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=Bt(),[r,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${r}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var hS={kernelName:Ea,backendName:"webgl",kernelFunc:j3},Cc,_h=A().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function j3(o){let{inputs:t,backend:e,attrs:r}=o,{pixels:n}=t,{numChannels:s}=r,i=typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement,[c,l]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[l,c],p=[l,c,s];if(a||i){let g=A().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Cc==null||g!==_h)&&(_h=g,Cc=document.createElement("canvas").getContext("2d",{willReadFrequently:_h})),Cc.canvas.width=c,Cc.canvas.height=l,Cc.drawImage(n,0,0,c,l),n=Cc.canvas}let m=e.makeTensorInfo(u,"int32");e.texData.get(m.dataId).usage=ye.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=A().getBool("WEBGL_PACK")?new wm(p):new Cm(p),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function Y3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=r,g=S.convertConv2DDataFormat(u),h=S.computeConv2DInfo(n.shape,s.shape,c,p,l,m,!1,g),x,C=[],w=i!=null,I=a!=null,$=f==="leakyrelu",N=()=>{let R=[n,s],F=(D,_)=>{if(_==="NCHW"&&D.shape.length===1&&D.shape[0]!==1){let O=H({inputs:{x:D},backend:e,attrs:{shape:[D.shape[0],1,1]}});return C.push(O),O}return D};if(w&&R.push(F(i,u)),I&&R.push(F(a,u)),$){let D=e.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));R.push(D),C.push(D)}return R};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=om({x:n,filter:s,convInfo:h,backend:e,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&A().getBool("WEBGL_EXP_CONV")){let R=f?ar(f,!0):null,F=new xc(h,w,R,I,$),D=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],_=N();x=e.runWebGLProgram(F,_,"float32",D)}else if(A().getBool("WEBGL_CONV_IM2COL"))x=rm({x:n,filter:s,convInfo:h,backend:e,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:d});else{let R=f?ar(f,!1):null,F=new gc(h,w,R,I,$),D=N();x=e.runWebGLProgram(F,D,"float32")}let E=H({inputs:{x},backend:e,attrs:{shape:h.outShape}});return C.push(x),C.forEach(R=>e.disposeIntermediateTensorInfo(R)),E}var gS={kernelName:mn,backendName:"webgl",kernelFunc:Y3};function Z3(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:c,pad:l,dilations:u,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=r,d=[],g=u;g==null&&(g=[1,1]),b.assert(S.eitherStridesOrDilationsAreOne(c,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${g}'`);let h=S.computeConv2DInfo(n.shape,s.shape,c,g,l,p,!0),x=A().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,C=m?ar(m,x):null,w=[n,s],I=i!=null,$=a!=null,N=m==="leakyrelu";if(I&&w.push(i),$&&w.push(a),N){let D=e.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));w.push(D),d.push(D)}let E;x?E=new yc(h,I,C,$,N):E=new bc(h,I,C,$,N);let R=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],F=e.runWebGLProgram(E,w,"float32",R);return d.forEach(D=>e.disposeIntermediateTensorInfo(D)),F}var xS={kernelName:fn,backendName:"webgl",kernelFunc:Z3};var vm=class{constructor(t,e,r,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=r;let s=ut(r.length),i=`
    int index;`;for(let a=0;a<this.sliceDim;a++)i+=`
          index = round(getIndices(coords[0], ${a}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[a]};
          flattenIndex += index * ${this.strides[a]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function Q3(o){let{inputs:t,backend:e}=o,{params:r,indices:n}=t,s=n.shape,i=s[s.length-1],a=b.sizeFromShape(r.shape),[c,l,u,p]=S.prepareAndValidate(r,n),m=H({inputs:{x:n},backend:e,attrs:{shape:[l,i]}}),f=H({inputs:{x:r},backend:e,attrs:{shape:[b.sizeFromShape(r.shape)/u,u]}});if(e.shouldExecuteOnCPU([r,n])||r.dtype==="string"){let x=e.readSync(n.dataId),C=e.bufferSync(r),w=Vw(x,C,r.dtype,l,i,u,p,r.shape,a);return e.makeTensorInfo(c,r.dtype,w.values)}let d=new vm(i,p,[l,u],r.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=H({inputs:{x:g},backend:e,attrs:{shape:c}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var bS={kernelName:Es,backendName:"webgl",kernelFunc:Q3};var Im=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let r=ut(this.rank),n=J3(t,2);this.userCode=`
      void main() {
        ${r} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function J3(o,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],r=[];for(let n=0;n<o.length;n++)n===2?r.push("index"):r.push(`${e[n]}`);return r.join()}function Ph(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,indices:s}=t,{axis:i,batchDims:a}=r,c=b.parseAxisParam(i,n.shape)[0];if(A().get("DEBUG")){let C=e.readSync(s.dataId),w=n.shape[c];for(let I=0;I<C.length;++I){let $=C[I];b.assert($<=w-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${w-1}]`)}}let l=S.segment_util.collectGatherOpShapeInfo(n,s,c,a),u=b.sizeFromShape(s.shape),p=[],m=H({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=H({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,u/l.batchSize]}});p.push(m),p.push(f);let d=[l.batchSize,l.outerSize,u/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let C=e.bufferSync(f),w=e.bufferSync(m),I=Ww(w,C,d);return p.forEach($=>e.disposeIntermediateTensorInfo($)),e.makeTensorInfo(l.outputShape,I.dtype,I.values)}let g=new Im(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);p.push(h);let x=H({inputs:{x:h},backend:e,attrs:{shape:l.outputShape}});return p.forEach(C=>e.disposeIntermediateTensorInfo(C)),x}var yS={kernelName:Ns,backendName:"webgl",kernelFunc:Ph};var tL="return float(a > b);",eL=`
  return vec4(greaterThan(a, b));
`,oL=$t({opSnippet:tL,packedOpSnippet:eL,cpuKernelImpl:Gw,dtype:"bool"}),CS={kernelName:_r,backendName:"webgl",kernelFunc:oL};var rL="return float(a >= b);",nL=`
  return vec4(greaterThanEqual(a, b));
`,sL=$t({opSnippet:rL,packedOpSnippet:nL,dtype:"bool",cpuKernelImpl:Uw}),wS={kernelName:Pr,backendName:"webgl",kernelFunc:sL};function iL(o){let{inputs:t,backend:e}=o,{input:r}=t;return xm(r,!0,e)}var vS={kernelName:Rs,backendName:"webgl",kernelFunc:iL};var aL="return float(!isnan(x) && !isinf(x));",cL=rt({opSnippet:aL,dtype:"bool"}),IS={kernelName:Or,backendName:"webgl",kernelFunc:cL};var lL="return float(isinf(x));",uL=rt({opSnippet:lL,dtype:"bool"}),SS={kernelName:Mr,backendName:"webgl",kernelFunc:uL};var pL="return float(isnan(x));",mL=rt({opSnippet:pL,dtype:"bool"}),TS={kernelName:Lr,backendName:"webgl",kernelFunc:mL};var fL="return float(a < b);",dL=`
  return vec4(lessThan(a, b));
`,hL=$t({opSnippet:fL,packedOpSnippet:dL,cpuKernelImpl:zw,dtype:"bool"}),kS={kernelName:Br,backendName:"webgl",kernelFunc:hL};var gL="return float(a <= b);",xL=`
  return vec4(lessThanEqual(a, b));
`,bL=$t({opSnippet:gL,packedOpSnippet:xL,cpuKernelImpl:Hw,dtype:"bool"}),$S={kernelName:Vr,backendName:"webgl",kernelFunc:bL};function yL(o){let{backend:t,attrs:e}=o,{start:r,stop:n,num:s}=e,i=Kw(r,n,s);return t.makeTensorInfo([i.length],"float32",i)}var NS={kernelName:Ds,backendName:"webgl",kernelFunc:yL};var CL=so+`
  return x < 0.0 ? 0./0. : log(x);
`,wL=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,vL=rt({opSnippet:CL,packedOpSnippet:wL,cpuKernelImpl:qw}),ES={kernelName:"Log",backendName:"webgl",kernelFunc:vL};var IL=so+`
  return log(1.0 + x);
`,SL=rt({opSnippet:IL}),RS={kernelName:Wr,backendName:"webgl",kernelFunc:SL};var TL="return float(a >= 1.0 && b >= 1.0);",kL=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,$L=$t({opSnippet:TL,packedOpSnippet:kL,dtype:"bool"}),AS={kernelName:Gr,backendName:"webgl",kernelFunc:$L};var NL="return float(!(x >= 1.0));",EL=rt({opSnippet:NL}),FS={kernelName:Ur,backendName:"webgl",kernelFunc:EL};var RL="return float(a >= 1.0 || b >= 1.0);",AL=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,FL=$t({opSnippet:RL,packedOpSnippet:AL,dtype:"bool"}),DS={kernelName:zr,backendName:"webgl",kernelFunc:FL};var Sm=class{constructor(t,e,r,n,s){this.variableNames=["x"],this.outputShape=[];let i=e,a=t[3]-1;this.outputShape=t;let c,l=`float(${r}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${c};
        setOutput(val);
      }
    `}};var Tm=class{constructor(t,e,r,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=e,a=t[3]-1;this.outputShape=t;let c,l=`float(${r}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${c};
        setOutput(result);
      }
    `}};var DL=o=>{let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:c}=r,l=A().getBool("WEBGL_PACK_NORMALIZATION")?new Tm(n.shape,s,i,a,c):new Sm(n.shape,s,i,a,c);return e.runWebGLProgram(l,[n],n.dtype)},_S={kernelName:"LRN",backendName:"webgl",kernelFunc:DL};var km=class{constructor(t,e,r,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=r,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${r});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var _L=o=>{let{inputs:t,backend:e,attrs:r}=o,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:c,alpha:l,beta:u}=r,p=new km(n.shape,a,c,l,u);return e.runWebGLProgram(p,[n,s,i],n.dtype)},PS={kernelName:Ac,backendName:"webgl",kernelFunc:_L};function OS(o,t,e,r){let n=b.sizeFromShape(t),i=b.sizeFromShape(o.shape)/n,a=H({inputs:{x:o},attrs:{shape:[i,n]},backend:r}),c=We(a,o.dtype,"max",r),l=H({inputs:{x:c},attrs:{shape:e},backend:r});return r.disposeIntermediateTensorInfo(a),r.disposeIntermediateTensorInfo(c),l}function Oh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{reductionIndices:s,keepDims:i}=r,a=n.shape.length,c=b.parseAxisParam(s,n.shape),l=c,u=S.getAxesPermutation(l,a),p=u!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let w=e.texData.get(f.dataId).values,I=new Array(a);for(let E=0;E<I.length;E++)I[E]=n.shape[u[E]];let $=ca(w,n.shape,n.dtype,u,I);f=e.makeTensorInfo(I,n.dtype);let N=e.texData.get(f.dataId);N.values=$}else f=Mn(n,u,e);l=S.getInnerMostAxes(l.length,a)}S.assertAxesAreInnerMostDims("max",l,a);let[d,g]=S.computeOutAndReduceShapes(f.shape,l),h=d;i&&(h=S.expandShapeToKeepDim(d,c));let x;if(m){let w=e.texData.get(f.dataId).values,I=Xw(w,b.sizeFromShape(g),h,n.dtype);x=e.makeTensorInfo(h,n.dtype);let $=e.texData.get(x.dataId);$.values=I}else x=OS(f,g,h,e);return p&&e.disposeIntermediateTensorInfo(f),x}var MS={kernelName:"Max",backendName:"webgl",kernelFunc:Oh};var PL=fc+`
  return max(a, b);
`,OL=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ve+`
  return result;
`,ML=$t({opSnippet:PL,packedOpSnippet:OL,cpuKernelImpl:jw}),LS={kernelName:Hr,backendName:"webgl",kernelFunc:ML};function LL(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t;Lo(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:c}=r,l=1;b.assert(S.eitherStridesOrDilationsAreOne(i,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${l}'`);let u=S.computePool2DInfo(n.shape,s,i,l,a,c);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return Kt({inputs:{x:n},backend:e});let p=new xo(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var BS={kernelName:Ps,backendName:"webgl",kernelFunc:LL};function BL(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{filterSize:s,strides:i,pad:a,dataFormat:c,dimRoundingMode:l}=r,u=[1,1,1],p=S.computePool3DInfo(n.shape,s,i,u,a,l,c),m=new Ln(p,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var VS={kernelName:Os,backendName:"webgl",kernelFunc:BL};var $m=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,r=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,i=t.effectiveFilterWidth,a=s-1-t.padInfo.top,c=i-1-t.padInfo.left,l=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${r}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Nm=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,r=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,i=t.dilationHeight,a=t.dilationWidth,c=t.effectiveFilterDepth,l=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=c-1-t.padInfo.front,m=l-1-t.padInfo.top,f=u-1-t.padInfo.left,d=c*l*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${r}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${a}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function VL(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,i=s,{filterSize:a,strides:c,pad:l,dimRoundingMode:u}=r,p=[1,1,1],m=S.computePool3DInfo(i.shape,a,c,p,l,u),f=new Ln(m,"max",!0),d=e.runWebGLProgram(f,[i],i.dtype),g=new Nm(m),h=e.runWebGLProgram(g,[n,d],i.dtype);return e.disposeIntermediateTensorInfo(d),h}var WS={kernelName:Dc,backendName:"webgl",kernelFunc:VL};function WL(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s,output:i}=t,a=s;Lo([s,i],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=r,m=S.computePool2DInfo(a.shape,c,l,1,u,p),f=!0,d=new xo(m,"max",f),g=e.runWebGLProgram(d,[a],a.dtype),h=new $m(m),x=e.runWebGLProgram(h,[n,g],a.dtype);return e.disposeIntermediateTensorInfo(g),x}var GS={kernelName:Fc,backendName:"webgl",kernelFunc:WL};function US(o,t,e,r){let n=new xo(e,"max",!1),s=r.runWebGLProgram(n,[o],"float32");n=new xo(e,"max",!0,!0,t);let i=r.runWebGLProgram(n,[o],"float32");return[s,i]}var zS={kernelName:Ms,backendName:"webgl",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{x:r}=o,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,c=e;b.assert(r.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${r.shape.length}.`);let l=[1,1];b.assert(S.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let u=S.computePool2DInfo(r.shape,n,s,l,i),[p,m]=US(r,a,u,c);return[p,m]}};function HS(o,t,e,r){let n=b.sizeFromShape(t),i=b.sizeFromShape(o.shape)/n,a=H({inputs:{x:o},attrs:{shape:[i,n]},backend:r}),c=We(a,"float32","mean",r),l=H({inputs:{x:c},attrs:{shape:e},backend:r});return r.disposeIntermediateTensorInfo(a),r.disposeIntermediateTensorInfo(c),l}var KS={kernelName:Ls,backendName:"webgl",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{x:r}=o,{keepDims:n,axis:s}=t,i=e,a=r.shape.length,c=b.parseAxisParam(s,r.shape),l=c,u=S.getAxesPermutation(l,a),p=u!=null,m=i.shouldExecuteOnCPU([r]),f=[],d=r;if(p){if(m){let I=i.texData.get(d.dataId).values,$=new Array(a);for(let R=0;R<$.length;R++)$[R]=r.shape[u[R]];let N=ca(I,r.shape,r.dtype,u,$);d=i.makeTensorInfo($,r.dtype);let E=i.texData.get(d.dataId);E.values=N}else d=Mn(r,u,i);f.push(d),l=S.getInnerMostAxes(l.length,a)}S.assertAxesAreInnerMostDims("sum",l,a);let[g,h]=S.computeOutAndReduceShapes(d.shape,l),x=g;n&&(x=S.expandShapeToKeepDim(g,c));let C=HS(d,h,x,i);for(let w of f)i.disposeIntermediateTensorInfo(w);return C}};function GL(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r,a=n.shape.length,c=b.parseAxisParam(s,n.shape),l=c,u=S.getAxesPermutation(l,a),p=n;u!=null&&(p=_t({inputs:{x:n},backend:e,attrs:{perm:u}}),l=S.getInnerMostAxes(l.length,n.shape.length)),S.assertAxesAreInnerMostDims("min",l,a);let[m,f]=S.computeOutAndReduceShapes(p.shape,l),d=b.sizeFromShape(f),g=H({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=We(g,g.dtype,"min",e),x;if(i){let C=S.expandShapeToKeepDim(m,c);x=H({inputs:{x:h},backend:e,attrs:{shape:C}})}else x=H({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var qS={kernelName:"Min",backendName:"webgl",kernelFunc:GL};var UL=fc+`
  return min(a, b);
`,zL=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ve+`
  return result;
`,HL=$t({opSnippet:UL,packedOpSnippet:zL,cpuKernelImpl:Yw}),XS={kernelName:Kr,backendName:"webgl",kernelFunc:HL};var Em=class{constructor(t,e,r){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=ut(n),i=e.map(u=>u[0]).join(","),a=e.map((u,p)=>u[0]+t[p]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=r==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}};var Rm=class{constructor(t,e,r){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=ut(n),i=e.map(d=>d[0]).join(","),a=e.map((d,g)=>d[0]+t[g]).join(","),c=Ht("rc",n),l=Ht("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=r==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
        rc = outputLoc;
        ${c[n-2]} += 1;
        if(${c[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${l.join()}), ${p});
          ${c[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${l.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var KL=({inputs:o,backend:t,attrs:e})=>{let{x:r}=o,{paddings:n,mode:s}=e,i=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Rm(r.shape,n,s):new Em(r.shape,n,s);return t.runWebGLProgram(i,[r],r.dtype)},jS={kernelName:Bs,backendName:"webgl",kernelFunc:KL};var qL=`if (b == 0.0) return NAN;
  return mod(a, b);`,XL=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Ve+`
  return result;
`,jL=$t({opSnippet:qL,packedOpSnippet:XL}),YS={kernelName:"Mod",backendName:"webgl",kernelFunc:jL};var Am=class{constructor(t,e,r){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,r],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var YL=`
if (a == b) {
  return 1.0;
};
return a / b;`,ZL=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Mh=$t({opSnippet:YL,packedOpSnippet:ZL,checkOutOfBounds:!0}),ZS={kernelName:Er,backendName:"webgl",kernelFunc:Mh};var QS="return a - b;",Lh=$t({opSnippet:QS,packedOpSnippet:QS,supportsComplex:!0,cpuKernelImpl:xv}),JS={kernelName:"Sub",backendName:"webgl",kernelFunc:Lh};function Bh(o){let{inputs:t,backend:e,attrs:r}=o,{logits:n}=t,{dim:s}=r,i=b.parseAxisParam([s],n.shape),a=Oh({inputs:{x:n},backend:e,attrs:{reductionIndices:i,keepDims:!1}}),c=S.expandShapeToKeepDim(a.shape,i),l=H({inputs:{x:a},backend:e,attrs:{shape:c}}),u=Lh({inputs:{a:n,b:l},backend:e}),p=Dh({inputs:{x:u},backend:e}),m=la({inputs:{x:p},backend:e,attrs:{axis:i,keepDims:!1}}),f=H({inputs:{x:m},backend:e,attrs:{shape:c}}),d=Mh({inputs:{a:p,b:f},backend:e});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var t1={kernelName:hi,backendName:"webgl",kernelFunc:Bh};function QL(o){let{inputs:t,backend:e,attrs:r}=o,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=r,c=a?n:Bh({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=c.shape[0],u=c.shape[1],p=new Am(l,u,s),m=[[i]],f=e.runWebGLProgram(p,[c],"int32",m);return a||e.disposeIntermediateTensorInfo(c),f}var e1={kernelName:Ws,backendName:"webgl",kernelFunc:QL};var JL=te+`
  return -x;
`,tB=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function eB(o){let{inputs:t,backend:e}=o,{x:r}=t;if(e.shouldExecuteOnCPU([r])){let s=e.texData.get(r.dataId),[i,a]=Qw(s.values,r.shape,r.dtype);return e.makeTensorInfo(a,r.dtype,i)}let n;return A().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ae(r.shape,tB):n=new me(r.shape,JL),e.runWebGLProgram(n,[r],r.dtype)}var o1={kernelName:"Neg",backendName:"webgl",kernelFunc:eB};var oB=ue.nonMaxSuppressionV3Impl;function rB(o){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c}=r,l=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=oB(l,u,i,a,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var r1={kernelName:Gs,backendName:"webgl",kernelFunc:rB};var nB=ue.nonMaxSuppressionV4Impl;function sB(o){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c,padToMaxOutputSize:l}=r,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=nB(u,p,i,a,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var n1={kernelName:Us,backendName:"webgl",kernelFunc:sB};var iB=ue.nonMaxSuppressionV5Impl;function aB(o){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c,softNmsSigma:l}=r,u=e.readSync(n.dataId),p=e.readSync(s.dataId),m=i,f=a,d=c,g=l,{selectedIndices:h,selectedScores:x}=iB(u,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var s1={kernelName:zs,backendName:"webgl",kernelFunc:aB};var Fm=class{constructor(t,e,r,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${r}),
                      float(index == coords.y)));
      }
    `}};var cB=o=>{let{inputs:t,backend:e,attrs:r}=o,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:c}=r,l=b.sizeFromShape(n.shape),u=new Fm(l,i,a,c),p=H({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let f=[...n.shape,i],d=H({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},i1={kernelName:Ks,backendName:"webgl",kernelFunc:cB};function wl(o){let{inputs:t,backend:e}=o,{x:r}=t;if(r.dtype==="complex64"){let n=cr({inputs:{input:r},backend:e}),s=wl({inputs:{x:n},backend:e}),i=pa({inputs:{input:r},backend:e}),a=wl({inputs:{x:i},backend:e}),c=De({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),c}else return lr({attrs:{shape:r.shape,dtype:r.dtype,value:r.dtype==="string"?"":0},backend:e})}var a1={kernelName:Fi,backendName:"webgl",kernelFunc:wl};function c1(o){let{inputs:t,backend:e}=o,{x:r}=t;if(r.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(r.dtype==="complex64"){let n=cr({inputs:{input:r},backend:e}),s=c1({inputs:{x:n},backend:e}),i=pa({inputs:{input:r},backend:e}),a=wl({inputs:{x:i},backend:e}),c=De({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),c}else return lr({attrs:{shape:r.shape,dtype:r.dtype,value:1},backend:e})}var l1={kernelName:Hs,backendName:"webgl",kernelFunc:c1};function lB(o){let{inputs:t,backend:e,attrs:r}=o,{axis:n}=r;if(t.length===1)return gm({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],c=t.map(u=>{let p=gm({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),l=Fh({inputs:c,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var u1={kernelName:qs,backendName:"webgl",kernelFunc:lB};var Dm=class{constructor(t,e,r){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,u)=>l[0]+t[u]+l[1]);let n=t.length,s=ut(n),i=e.map(l=>l[0]).join(","),a=e.map((l,u)=>l[0]+t[u]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${c}));
        }
      }
    `}};var _m=class{constructor(t,e,r){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=ut(n),i=e.map(g=>g[0]).join(","),a=e.map((g,h)=>g[0]+t[h]).join(","),c=Ht("rc",n),l=Ht("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${c[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${c[n-2]} += 1;
       if(${c[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${c[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${l.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Vh=o=>{let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{paddings:s,constantValue:i}=r;if(b.sizeFromShape(n.shape)===0){let l=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return lr({backend:e,attrs:{shape:l,value:i,dtype:n.dtype}})}let a=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new _m(n.shape,s,i):new Dm(n.shape,s,i),c=[[i]];return e.runWebGLProgram(a,[n],n.dtype,c)},p1={kernelName:Xs,backendName:"webgl",kernelFunc:Vh};var uB=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,pB=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Ve+`
  return result;
`,mB=$t({opSnippet:uB,packedOpSnippet:pB}),m1={kernelName:"Pow",backendName:"webgl",kernelFunc:mB};function fB(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r,a=n.shape.length,c=[],l=b.parseAxisParam(s,n.shape),u=l,p=S.getAxesPermutation(u,a),m=n;p!=null&&(m=_t({inputs:{x:n},backend:e,attrs:{perm:p}}),u=S.getInnerMostAxes(u.length,a),c.push(m)),S.assertAxesAreInnerMostDims("prod",u,a);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=tv(m.shape,m.dtype,d,u);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=S.computeOutAndReduceShapes(m.shape,u),h=b.sizeFromShape(g),x=H({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),C=gn(n.dtype),w=We(x,C,"prod",e);f=H({inputs:{x:w},backend:e,attrs:{shape:d}}),c.push(x),c.push(w)}if(i){c.push(f);let d=S.expandShapeToKeepDim(f.shape,l);f=H({inputs:{x:f},backend:e,attrs:{shape:d}})}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var f1={kernelName:Zs,backendName:"webgl",kernelFunc:fB};function dB(o){let{inputs:t,backend:e,attrs:r}=o,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=r,c=n.map(x=>e.readSync(x.dataId)),l=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(i.dataId),[m,f,d]=ev(c,l,u,s.shape,s.dtype,p,i.shape,a),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var d1={kernelName:Qs,backendName:"webgl",kernelFunc:dB};function hB(o){let{inputs:t,backend:e}=o,{starts:r,limits:n,deltas:s}=t,i=e.readSync(r.dataId),a=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=ov(i,r.shape,r.dtype,a,n.shape,c,s.shape),p=e.makeTensorInfo([l.length],"int32",l),m=e.makeTensorInfo([u.length],r.dtype,u);return[p,m]}var h1={kernelName:Js,backendName:"webgl",kernelFunc:hB};function gB(o){let{inputs:t,backend:e,attrs:r}=o,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:c}=r,l=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(i.dataId),m=a.map(h=>e.readSync(h.dataId)),f=a.map(h=>h.shape),[d,g]=rv(l,n.shape,u,s.shape,s.dtype,p,i.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var g1={kernelName:ti,backendName:"webgl",kernelFunc:gB};var Wh=o=>{let{backend:t,attrs:e}=o,{start:r,stop:n,step:s,dtype:i}=e,a=nv(r,n,s,i);return t.makeTensorInfo([a.length],i,a)},x1={kernelName:ei,backendName:"webgl",kernelFunc:Wh};var xB="return 1.0 / x;",bB=rt({opSnippet:xB}),b1={kernelName:jr,backendName:"webgl",kernelFunc:bB};var yB=te+`
  return (x < 0.0) ? 0.0 : x;
`,CB=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,wB=rt({opSnippet:yB,packedOpSnippet:CB}),y1={kernelName:Yr,backendName:"webgl",kernelFunc:wB};var vB=te+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,IB=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,SB=rt({opSnippet:vB,packedOpSnippet:IB}),C1={kernelName:Zr,backendName:"webgl",kernelFunc:SB};var Pm=class{constructor(t,e,r,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,c,l]=t;this.outputShape=[i,e,r,l];let u=[n&&e>1?a-1:a,n&&r>1?c-1:c],p=[n&&e>1?e-1:e,n&&r>1?r-1:r],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Om=class{constructor(t,e,r,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,c,l]=t;this.outputShape=[i,e,r,l];let u=[n&&e>1?a-1:a,n&&r>1?c-1:c],p=[n&&e>1?e-1:e,n&&r>1?r-1:r],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${r-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function TB(o){let{inputs:t,backend:e,attrs:r}=o,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=r,[c,l]=a,u=A().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Om(n.shape,c,l,s,i):new Pm(n.shape,c,l,s,i);return e.runWebGLProgram(u,[n],"float32")}var w1={kernelName:si,backendName:"webgl",kernelFunc:TB};var Mm=class{constructor(t,e,r){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,c=[r&&i>1?n-1:n,r&&a>1?s-1:s],l=[r&&i>1?i-1:i,r&&a>1?a-1:a],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function kB(o){let{inputs:t,backend:e,attrs:r}=o,{images:n,dy:s}=t,{alignCorners:i}=r,a=new Mm(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var v1={kernelName:Pc,backendName:"webgl",kernelFunc:kB};var Lm=class{constructor(t,e,r,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,c,l]=t;this.outputShape=[i,e,r,l];let u=[n&&e>1?a-1:a,n&&r>1?c-1:c],p=[n&&e>1?e-1:e,n&&r>1?r-1:r],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Bm=class{constructor(t,e,r,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,c,l]=t;this.outputShape=[i,e,r,l];let u=[n&&e>1?a-1:a,n&&r>1?c-1:c],p=[n&&e>1?e-1:e,n&&r>1?r-1:r],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${r-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function $B(o){let{inputs:t,backend:e,attrs:r}=o,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=r,[c,l]=a,u=A().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Bm(n.shape,c,l,s,i):new Lm(n.shape,c,l,s,i);return e.runWebGLProgram(u,[n],n.dtype)}var I1={kernelName:ni,backendName:"webgl",kernelFunc:$B};var Vm=class{constructor(t,e,r){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,c=[r&&i>1?n-1:n,r&&a>1?s-1:s],l=[r&&i>1?i-1:i,r&&a>1?a-1:a],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float sourceFracRow =
              float(${c[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${c[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${r} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${r} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function NB(o){let{inputs:t,backend:e,attrs:r}=o,{images:n,dy:s}=t,{alignCorners:i}=r,a=new Vm(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var S1={kernelName:_c,backendName:"webgl",kernelFunc:NB};var Wm=class{constructor(t,e){this.variableNames=["x"];let r=t.length;if(r>4)throw new Error(`WebGL backend: Reverse of rank-${r} tensor is not yet supported`);if(this.outputShape=t,r===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=a=>e.indexOf(a)!==-1&&t[a]!==1?`${t[a]} - coords[${a}] - 1`:`coords[${a}]`,s=t.map((a,c)=>n(c)).join(","),i=ut(r);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Gm=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let r=t.length;if(r>4)throw new Error(`WebGL backend: Reverse of rank-${r} tensor is not yet supported`);this.outputShape=t;let n=Ht("rc",r),s=`${n[r-1]} + 1 < ${this.outputShape[r-1]}`,i=`${n[r-2]} + 1 < ${this.outputShape[r-2]}`,a=ut(r);r===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${a} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${c(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${i}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function c(d){return m(d)}function l(d){return d[r-1]="("+d[r-1]+" + 1)",m(d)}function u(d){return d[r-2]="("+d[r-2]+" + 1)",m(d)}function p(d){return d[r-1]="("+d[r-1]+" + 1)",d[r-2]="("+d[r-2]+" + 1)",m(d)}function m(d){let g=t.map((C,w)=>f(w,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function EB(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{dims:s}=r,i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return Kt({inputs:{x:n},backend:e});let c=A().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Gm(n.shape,a):new Wm(n.shape,a);return e.runWebGLProgram(c,[n],n.dtype)}var T1={kernelName:ii,backendName:"webgl",kernelFunc:EB};var Um=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let r=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${r}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var k1={kernelName:Di,backendName:"webgl",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{image:r}=o,{radians:n,fillValue:s,center:i}=t,a=e,c=new Um(r.shape,s),[l,u]=S.getImageCenter(i,r.shape[1],r.shape[2]),p=[[l,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(c,[r],r.dtype,p)}};var RB=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,AB=rt({opSnippet:RB}),$1={kernelName:Qr,backendName:"webgl",kernelFunc:AB};var FB="return inversesqrt(x);",DB=rt({opSnippet:FB,cpuKernelImpl:sv}),N1={kernelName:Jr,backendName:"webgl",kernelFunc:DB};var Bn=class{constructor(t,e,r,n,s,i,a=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let l=ut(s.length),u=ut(i.length),p="";r===1?p="i":r===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${l} strides = ${l}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var zm=class{constructor(t,e,r,n,s,i,a=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let l=ut(s.length),u=ut(i.length),p="";r===1?p="i":r===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides",C=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${l} strides = ${l}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${C};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function _B(o){let{inputs:t,backend:e,attrs:r}=o,{indices:n,updates:s}=t,{shape:i}=r,{sliceRank:a,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=S.calculateShapes(s,n,i),m=[p/l,l];if(p===0)return e.makeTensorInfo(i,n.dtype);let f=H({inputs:{x:n},backend:e,attrs:{shape:[c,a]}}),d=H({inputs:{x:s},backend:e,attrs:{shape:[c,l]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h;A().getBool("WEBGL_PACK")?h=new zm(c,a,f.shape.length,d.shape.length,u,m):h=new Bn(c,a,f.shape.length,d.shape.length,u,m);let x=e.runWebGLProgram(h,[d,f,g],d.dtype),C=H({inputs:{x},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),C}var E1={kernelName:ai,backendName:"webgl",kernelFunc:_B};var Hm=class{constructor(t,e,r,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,r];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,a=A().getNumber("WEBGL_VERSION")===2?s:i,c=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${c} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function PB(o){let{inputs:t,backend:e,attrs:r}=o,{sortedSequence:n,values:s}=t,{side:i}=r,a=new Hm(n.shape[0],n.shape[1],s.shape[1],i),c=[[n.shape[1]]];return e.runWebGLProgram(a,[n,s],"int32",c)}var R1={kernelName:li,backendName:"webgl",kernelFunc:PB};var Km=class{constructor(t,e,r){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(r>4)throw Error(`Where for rank ${r} is not yet supported`);if(r===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],c=[],l=[];for(let u=0;u<e.length;u++)l.push(`${a[u]}`),u<t&&c.push(`${a[u]}`);n=c.join(),s=l.join()}let i=ut(r);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function OB(o){let{inputs:t,backend:e}=o,{condition:r,t:n,e:s}=t,i=new Km(r.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(i,[r,n,s],jt(n.dtype,s.dtype))}var A1={kernelName:ui,backendName:"webgl",kernelFunc:OB};var MB=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${S.SELU_SCALEALPHA};
  float scale = ${S.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,LB=rt({opSnippet:MB}),F1={kernelName:tn,backendName:"webgl",kernelFunc:LB};var BB=so+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,VB=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,WB=rt({opSnippet:BB,packedOpSnippet:VB,cpuKernelImpl:av}),D1={kernelName:rn,backendName:"webgl",kernelFunc:WB};var GB=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,UB=rt({opSnippet:GB}),_1={kernelName:on,backendName:"webgl",kernelFunc:UB};var zB=so+`
  return sin(x);
`,HB=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Ve}
  return result;
`,KB=rt({opSnippet:zB,packedOpSnippet:HB}),P1={kernelName:"Sin",backendName:"webgl",kernelFunc:KB};var qB=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,XB=rt({opSnippet:qB}),O1={kernelName:en,backendName:"webgl",kernelFunc:XB};var jB=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,YB=rt({opSnippet:jB}),M1={kernelName:nn,backendName:"webgl",kernelFunc:YB};var ZB=o=>{let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockShape:s,paddings:i}=r;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((x,C)=>x*C),c=[[0,0]];c.push(...i);for(let x=1+s.length;x<n.shape.length;++x)c.push([0,0]);let l=[],u=Vh({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),p=S.getReshaped(u.shape,s,a,!1),m=S.getPermuted(p.length,s.length,!1),f=S.getReshapedPermuted(u.shape,s,a,!1),d=H({inputs:{x:u},backend:e,attrs:{shape:p}}),g=_t({inputs:{x:d},backend:e,attrs:{perm:m}}),h=H({inputs:{x:g},backend:e,attrs:{shape:f}});return l.push(u),l.push(d),l.push(g),l.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},L1={kernelName:fi,backendName:"webgl",kernelFunc:ZB};function QB(o){let{inputs:t,backend:e}=o,{indices:r,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(r.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${r.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.readSync(r.dataId),c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=e.readSync(i.dataId)[0],[p,m,f,d,g]=lv(a,r.shape,r.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,r.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],r.dtype,new Int32Array(g))]}var B1={kernelName:gi,backendName:"webgl",kernelFunc:QB};function JB(o){let{inputs:t,backend:e}=o,{inputIndices:r,inputShape:n,newShape:s}=t;if(r.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${r.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.readSync(n.dataId)),a=e.readSync(r.dataId),c=Array.from(e.readSync(s.dataId)),[l,u,p]=uv(a,r.shape,r.dtype,i,c);return[e.makeTensorInfo(u,r.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var V1={kernelName:xi,backendName:"webgl",kernelFunc:JB};function tV(o){let{inputs:t,backend:e}=o,{data:r,indices:n,segmentIds:s}=t;if(r.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=e.readSync(r.dataId),a=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=$p(i,r.shape,r.dtype,a,c,!0);return e.makeTensorInfo(u,r.dtype,l)}var W1={kernelName:bi,backendName:"webgl",kernelFunc:tV};function eV(o){let{inputs:t,backend:e}=o,{data:r,indices:n,segmentIds:s}=t;if(r.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=e.readSync(r.dataId),a=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=$p(i,r.shape,r.dtype,a,c);return e.makeTensorInfo(u,r.dtype,l)}var G1={kernelName:yi,backendName:"webgl",kernelFunc:eV};function oV(o){let{inputs:t,backend:e,attrs:r}=o,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=r,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=S.calculateShapes(s,n,a),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),C=e.bufferSync(s),w=b.decodeString(e.readSync(i.dataId)[0]),I=iv(x,C,a,m,u,l,c,p,w,f);return e.makeTensorInfo(a,I.dtype,I.values)}let d=new Bn(l,c,n.shape.length,s.shape.length,p,[m,1],f),g=e.runWebGLProgram(d,[s,n,i],s.dtype),h=H({inputs:{x:g},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(g),h}var U1={kernelName:Ci,backendName:"webgl",kernelFunc:oV};function rV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{numOrSizeSplits:s,axis:i}=r,a=b.parseAxisParam(i,n.shape)[0],c=S.prepareSplitSize(n,s,a),l=n.shape.length,u=new Array(l).fill(0),p=n.shape.slice();return c.map(m=>{let f=[...p];f[a]=m;let d=bo({inputs:{x:n},backend:e,attrs:{begin:u,size:f}});return u[a]+=m,d})}var z1={kernelName:di,backendName:"webgl",kernelFunc:rV};var H1="return sqrt(x);",nV=rt({opSnippet:H1,packedOpSnippet:H1,cpuKernelImpl:pv}),K1={kernelName:sn,backendName:"webgl",kernelFunc:nV};var sV="return x * x;",iV=rt({opSnippet:sV}),q1={kernelName:Oc,backendName:"webgl",kernelFunc:iV};var X1="return (a - b) * (a - b);",aV=$t({opSnippet:X1,packedOpSnippet:X1}),j1={kernelName:an,backendName:"webgl",kernelFunc:aV};function cV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),i=S.fromUint8ToStringArray(s),a=mv(i,"string",r);return e.makeTensorInfo(n.shape,"string",a)}var Y1={kernelName:cn,backendName:"webgl",kernelFunc:cV};function lV({inputs:o,attrs:t,backend:e}){let{x:r}=o,n=te+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new me(r.shape,n);return e.runWebGLProgram(s,[r],r.dtype)}var Z1={kernelName:un,backendName:"webgl",kernelFunc:lV};var qm=class{constructor(t,e,r){this.variableNames=["x"],this.outputShape=r;let n=r.length,s=ut(r.length),i=ut(r.length),a="";if(n===1)a="coords * strides + begin";else{let c=0;a=r.map((l,u)=>(c++,r.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${c-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function uV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{begin:s,end:i,strides:a,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=r,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:C,end:w,strides:I}=oe.sliceInfo(n.shape,s,i,a,c,l,u,p,m),$;if(g)$=H({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=oe.computeOutShape(C,w,I),R=bo({inputs:{x:n},backend:e,attrs:{begin:C,size:E}});$=H({inputs:{x:R},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(R)}else if(e.shouldExecuteOnCPU([n])){let R=e.readSync(n.dataId),F=et(n.shape,n.dtype,R),D=fv(f,F,I,C);$=e.makeTensorInfo(d,n.dtype,D.values)}else{let R=new qm(C,I,f);$=e.runWebGLProgram(R,[n],n.dtype)}let N=H({inputs:{x:$},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo($),N}var Q1={kernelName:wi,backendName:"webgl",kernelFunc:uV};function pV(o){let{inputs:t,backend:e,attrs:r}=o,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:c,preserveShortSequences:l}=r,{data:u,dataSplits:p}=t,m=e.readSync(u.dataId),f=e.readSync(p.dataId),[d,g]=dv(m,f,n,s,i,a,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var J1={kernelName:vi,backendName:"webgl",kernelFunc:pV};function mV(o){let{inputs:t,backend:e,attrs:r}=o,{skipEmpty:n}=r,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.readSync(s.dataId),c=e.readSync(i.dataId)[0],[l,u,p]=hv(a,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var tT={kernelName:Ii,backendName:"webgl",kernelFunc:mV};function fV(o){let{inputs:t,backend:e,attrs:r}=o,{numBuckets:n}=r,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.readSync(s.dataId),a=gv(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var eT={kernelName:Si,backendName:"webgl",kernelFunc:fV};var dV="return tan(x);",hV=rt({opSnippet:dV}),oT={kernelName:"Tan",backendName:"webgl",kernelFunc:hV};var gV=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,xV=rt({opSnippet:gV}),rT={kernelName:ln,backendName:"webgl",kernelFunc:xV};function bV(o){let{inputs:t,backend:e,attrs:r}=o,{tensor:n,indices:s,updates:i}=t,{}=r,{sliceRank:a,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=S.calculateShapes(i,s,n.shape),m=[p/l,l];if(p===0)return e.makeTensorInfo(n.shape,s.dtype);let f=H({inputs:{x:s},backend:e,attrs:{shape:[c,a]}}),d=H({inputs:{x:i},backend:e,attrs:{shape:[c,l]}}),g=H({inputs:{x:n},backend:e,attrs:{shape:m}}),h=new Bn(c,a,f.shape.length,d.shape.length,u,m,!1,!0),x=e.runWebGLProgram(h,[d,f,g],g.dtype),C=H({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),C}var nT={kernelName:ci,backendName:"webgl",kernelFunc:bV};var Xm=class{constructor(t,e){this.variableNames=["A"];let r=new Array(t.length);for(let i=0;i<r.length;i++)r[i]=t[i]*e[i];this.outputShape=r,this.rank=r.length;let n=ut(this.rank),s=yV(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function yV(o){let t=o.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${o[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],r=[];for(let n=0;n<o.length;n++)r.push(`imod(${e[n]}, ${o[n]})`);return r.join()}function Gh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{reps:s}=r;if(n.dtype==="string"||n.shape.length>5){let c=e.readSync(n.dataId),l=n.dtype==="string"?c.map(m=>b.decodeString(m)):c,u=et(n.shape,n.dtype,l),p=bv(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new Xm(n.shape,s);return e.runWebGLProgram(i,[n],n.dtype)}var sT={kernelName:Xo,backendName:"webgl",kernelFunc:Gh};var jm=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Ym=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function fa(o,t){t!==null&&o.disposeIntermediateTensorInfo(t)}function iT(o){let t=1;for(;t<o;)t*=2;return t}function CV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{k:s,sorted:i}=r,a=A().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),c=A().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,u=l[l.length-1];if(e.shouldExecuteOnCPU([n])||u<a||s>c){let D=e.readSync(n.dataId),[_,O]=yv(D,l,n.dtype,s,i);return[e.makeTensorInfo(_.shape,_.dtype,_.values),e.makeTensorInfo(O.shape,O.dtype,O.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(u===1)return[n,lr({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?e.unpackTensor(n):n,g=b.sizeFromShape(l)/u,h=H({inputs:{x:f},attrs:{shape:[g,u]},backend:e});m&&fa(e,f);let x=iT(s),C=iT(u),w=null,I=()=>w===null?[h,h]:[h,w],$=(D,_,O)=>{let M=I(),B=new jm(O),G=[[u],[w===null?1:0],[Number.NEGATIVE_INFINITY],[D],[_]],U=w;w=e.runWebGLProgram(B,M,"int32",G),fa(e,U)};for(let D=1;D<x;D*=2){let _=D*2;for(let O=D;O>=1;O/=2)$(_,O,[g,C])}for(let D=C;D>x;D/=2){let _=I(),O=new Ym([g,D/2]),B=[[u],[w===null?1:0],[x]],L=w;w=e.runWebGLProgram(O,_,"int32",B),fa(e,L);let G=x/2,U=G*2;for(let V=G;V>=1;V/=2)$(U,V,w.shape)}let N=w;w=bo({inputs:{x:w},backend:e,attrs:{begin:0,size:[g,s]}}),fa(e,N);let E=Ph({inputs:{x:h,indices:w},backend:e,attrs:{axis:1,batchDims:1}});fa(e,h);let R=l.slice(0,-1);R.push(s),N=w,w=H({inputs:{x:w},attrs:{shape:R},backend:e}),fa(e,N);let F=E;return E=H({inputs:{x:E},attrs:{shape:R},backend:e}),fa(e,F),[E,w]}var aT={kernelName:$i,backendName:"webgl",kernelFunc:CV};var Zm=class{constructor(t,e,r,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=r==="nearest"?1:2,c;switch(n){case"constant":c=1;break;case"reflect":c=2;break;case"wrap":c=3;break;case"nearest":c=4;break;default:c=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${c} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${a} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function wV(o){let{inputs:t,backend:e,attrs:r}=o,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:c,outputShape:l}=r,[u,p,m,f]=n.shape,[d,g]=l!=null?l:[p,m],h=[u,d,g,f],x=new Zm(p,m,i,a,c,h);return e.runWebGLProgram(x,[n,s],"float32")}var cT={kernelName:Ni,backendName:"webgl",kernelFunc:wV};function vV(o){let{inputs:t,attrs:e,backend:r}=o,{axis:n}=e,{x:s}=t;Lo(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=r.readSync(s.dataId),{outputValues:a,outputShape:c,indices:l}=Cv(i,n,s.shape,s.dtype);return[r.makeTensorInfo(c,s.dtype,a),r.makeTensorInfo([l.length],"int32",l)]}var lT={kernelName:Ei,backendName:"webgl",kernelFunc:vV};function IV(o){let{inputs:t,backend:e,attrs:r}=o,{value:n}=t,{axis:s}=r;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,c=n.shape[s],l=new Array(a-1),u=0;for(let g=0;g<a;g++)g!==s&&(l[u++]=i.shape[g]);let p=[],m=new Array(a).fill(0),f=i.shape.slice();f[s]=1;let d=new Array(c);for(let g=0;g<d.length;g++){m[s]=g;let h=bo({inputs:{x:i},backend:e,attrs:{begin:m,size:f}}),x=H({inputs:{x:h},backend:e,attrs:{shape:l}});d[g]=x,p.push(h)}return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var uT={kernelName:Ri,backendName:"webgl",kernelFunc:IV};var Qm=class{constructor(t,e){this.variableNames=["x","segmentIds"];let r=t.windowSize,n=t.batchSize,s=t.inSize,i=t.numSegments,a=i*Math.ceil(s/r);this.outputShape=[n,a];let c="0.0",l="sumValue",u=Math.floor(r/4)*4,p=r%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%r>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%r>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${c};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${r}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function SV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,segmentIds:s}=t,{numSegments:i}=r,a=n.shape.length,c=[],l=0,u=S.getAxesPermutation([l],a),p=n;u!=null&&(p=_t({inputs:{x:n},backend:e,attrs:{perm:u}}),c.push(p),l=S.getInnerMostAxes(1,a)[0]);let m=S.segment_util.computeOutShape(p.shape,l,i),f=b.sizeFromShape([p.shape[l]]),d=H({inputs:{x:p},backend:e,attrs:{shape:[-1,f]}});c.push(d);let g=gn(n.dtype),h=(I,$,N,E,R)=>{let F=I.shape[0],D=I.shape[1],_=S.segment_util.segOpComputeOptimalWindowSize(D,R),O={windowSize:_,inSize:D,batchSize:F,numSegments:R},M=new Qm(O,$),B=e.compileAndRun(M,[I,N],E);if(c.push(B),B.shape[1]===R)return B;let L=Wh({backend:e,attrs:{start:0,stop:R,step:1,dtype:"float32"}}),G=Gh({inputs:{x:L},backend:e,attrs:{reps:[D/_]}});return c.push(L),c.push(G),h(B,$,G,E,R)},x=h(d,"unsortedSegmentSum",s,g,i),C=H({inputs:{x},backend:e,attrs:{shape:m}}),w=C;if(u!=null){c.push(C);let I=S.getUndoAxesPermutation(u);w=_t({inputs:{x:w},backend:e,attrs:{perm:I}})}return c.forEach(I=>e.disposeIntermediateTensorInfo(I)),w}var pT={kernelName:Ai,backendName:"webgl",kernelFunc:SV};var TV=[qv,jv,Yv,Zv,Jv,tI,eI,oI,sI,iI,aI,cI,lI,uI,pI,mI,fI,dI,hI,gI,xI,yI,CI,wI,vI,kI,NI,EI,Mv,AI,DI,_I,PI,OI,MI,LI,BI,VI,WI,GI,HI,KI,qI,XI,jI,YI,ZI,QI,JI,tS,eS,oS,rS,nS,sS,iS,cS,lS,uS,pS,fS,dS,hS,gS,xS,bS,yS,CS,wS,Ov,vS,FI,IS,SS,TS,Lv,kS,$S,NS,ES,RS,AS,FS,DS,_S,PS,MS,LS,BS,VS,WS,GS,zS,KS,qS,XS,jS,YS,e1,Wv,o1,r1,n1,s1,II,i1,l1,u1,p1,m1,Bv,f1,d1,h1,g1,x1,SI,ZS,b1,y1,C1,Uv,w1,v1,I1,S1,T1,k1,$1,N1,E1,R1,A1,F1,D1,_1,P1,O1,bI,t1,M1,L1,B1,V1,W1,G1,U1,z1,K1,q1,j1,Y1,Z1,Q1,J1,tT,eT,JS,Hv,oT,rT,nT,sT,aT,cT,Kv,lT,uT,pT,a1];for(let o of TV)Aa(o);var kV=ue.whereImpl,vl=class o extends yo{nextDataId(){return o.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new hr(this,ze())}write(t,e,r){this.firstUse&&(this.firstUse=!1,A().get("IS_NODE")&&S.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:r,refCount:1}),n}makeTensorInfo(t,e,r){let n;if(e==="string"&&r!=null&&r.length>0&&b.isString(r[0])){let s=r.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(r,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,r,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:r}=this.data.get(t);if(e==="complex64"){let n=this.readSync(r.real.dataId),s=this.readSync(r.imag.dataId);return S.mergeRealAndImagArrays(n,s)}return b.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let r=e.map(n=>b.decodeString(n));return et(t.shape,t.dtype,r)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}makeOutput(t,e,r){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(e,r,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:r}=this.data.get(t);r!=null&&(this.disposeData(r.real.dataId,!0),this.disposeData(r.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=b.now();return t(),{kernelMs:b.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){W([t],"where");let e=this.readSync(t.dataId);return kV(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};vl.nextDataId=0;Hc("cpu",()=>new vl,1);var Uh=it("Elu",o=>o>=0?o:Math.exp(o)-1),mT={kernelName:"Elu",backendName:"cpu",kernelFunc:Uh};function zh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{alpha:s}=r;W([n],"leakyRelu");let i=b.sizeFromShape(n.shape),a=e.data.get(n.dataId).values,c=b.getTypedArrayFromDType("float32",i);for(let l=0;l<a.length;l++)c[l]=a[l]<0?s*a[l]:a[l];return e.makeTensorInfo(n.shape,"float32",c)}var fT={kernelName:Fs,backendName:"cpu",kernelFunc:zh};var $V=ht((o,t)=>o<0?t*o:o);function Hh(o){let{inputs:t,backend:e}=o,{x:r,alpha:n}=t;W([r,n],"prelu");let s=e.data.get(r.dataId).values,i=e.data.get(n.dataId).values,[a,c]=$V(r.shape,n.shape,s,i,"float32");return e.makeTensorInfo(c,"float32",a)}var dT={kernelName:Ys,backendName:"cpu",kernelFunc:Hh};var Kh=it(Yr,o=>Math.max(0,o)),hT={kernelName:Yr,backendName:"cpu",kernelFunc:Kh};var qh=it(Zr,o=>Math.min(Math.max(0,o),6)),gT={kernelName:Zr,backendName:"cpu",kernelFunc:qh};function da(o,t,e,r,n){if(e==="linear")return Ce({inputs:{x:t},backend:o});if(e==="relu")return Kh({inputs:{x:t},backend:o});if(e==="elu")return Uh({inputs:{x:t},backend:o});if(e==="relu6")return qh({inputs:{x:t},backend:o});if(e==="prelu")return Hh({inputs:{x:t,alpha:r},backend:o});if(e==="leakyrelu")return zh({inputs:{x:t},backend:o,attrs:{alpha:n}});if(e==="sigmoid")return dh({inputs:{x:t},backend:o});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function gt(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{shape:s}=r,i=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(s,i),c=b.sizeFromShape(a);b.assert(i===c,()=>`The new shape (${a}) has ${c} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let u=l.complexTensorInfos.real,p=l.complexTensorInfos.imag;u.shape=a,p.shape=a}return{dataId:n.dataId,shape:a,dtype:n.dtype}}var xT={kernelName:ri,backendName:"cpu",kernelFunc:gt};function Xh(o){let{inputs:t,backend:e,attrs:r}=o,{a:n,b:s}=t,{transposeA:i,transposeB:a}=r;W([n,s],"matMul");let c=n.shape.length,l=s.shape.length,u=i?n.shape[c-2]:n.shape[c-1],p=a?s.shape[l-1]:s.shape[l-2],m=i?n.shape[c-1]:n.shape[c-2],f=a?s.shape[l-2]:s.shape[l-1],d=n.shape.slice(0,-2),g=s.shape.slice(0,-2),h=b.sizeFromShape(d),x=b.sizeFromShape(g),w=mo.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);b.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${i} and transposeB=${a} must match.`);let I=i?[h,u,m]:[h,m,u],$=a?[x,f,p]:[x,p,f],N=gt({inputs:{x:n},backend:e,attrs:{shape:I}}),E=gt({inputs:{x:s},backend:e,attrs:{shape:$}}),R=i?N.shape[1]:N.shape[2],F=i?N.shape[2]:N.shape[1],D=a?E.shape[1]:E.shape[2],_=Math.max(h,x),O=e.data.get(N.dataId).values,M=e.data.get(E.dataId).values,B=b.computeStrides(N.shape),L=b.computeStrides(E.shape),[G,U,V]=i?[B[0],1,B[1]]:[B[0],B[1],1],[z,q,X]=a?[1,L[1],L[0]]:[L[1],1,L[0]],Z=F*D,j=et([_,F,D],N.dtype),J=j.values,Y=e.blockSize;for(let ot=0;ot<_;ot++){let at=ot%h,pt=ot%x;for(let lt=0;lt<F;lt+=Y){let bt=Math.min(lt+Y,F);for(let yt=0;yt<D;yt+=Y){let Rt=Math.min(yt+Y,D);for(let Pt=0;Pt<R;Pt+=Y){let Zt=Math.min(Pt+Y,R);for(let Ot=lt;Ot<bt;Ot++)for(let Ft=yt;Ft<Rt;Ft++){let qt=0;for(let zt=Pt;zt<Zt;zt++){let Go=O[at*G+Ot*U+zt*V],fe=M[zt*z+Ft*q+pt*X];qt+=Go*fe}J[ot*Z+(Ot*D+Ft)]+=qt}}}}}return e.disposeIntermediateTensorInfo(N),e.disposeIntermediateTensorInfo(E),e.makeTensorInfo(w,j.dtype,j.values)}var bT={kernelName:Zn,backendName:"cpu",kernelFunc:Xh};function NV(o){let{inputs:t,backend:e,attrs:r}=o,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=r,m,f,d,g=[];m=Xh({inputs:{a:n,b:s},attrs:{transposeA:c,transposeB:l},backend:e}),i&&(f=Bo({inputs:{a:m,b:i},backend:e}),g.push(m),m=f),u&&(d=da(e,m,u,a,p),g.push(m),m=d);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var yT={kernelName:pn,backendName:"cpu",kernelFunc:NV};var EV=it(br,o=>Math.acos(o)),CT={kernelName:br,backendName:"cpu",kernelFunc:EV};var RV=it(yr,o=>Math.acosh(o)),wT={kernelName:yr,backendName:"cpu",kernelFunc:RV};function AV(o){let{inputs:t,backend:e}=o,r=t;W(t,"addN");let n=r.map(a=>e.data.get(a.dataId).values),s=et(r[0].shape,r[0].dtype),i=s.values;for(let a=0;a<r.length;a++){let c=n[a];for(let l=0;l<i.length;l++)i[l]+=c[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var vT={kernelName:Kn,backendName:"cpu",kernelFunc:AV};function FV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;W(n,"all");let a=b.parseAxisParam(s,n.shape),c=a,l=S.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=S.getInnerMostAxes(c.length,n.shape.length)),S.assertAxesAreInnerMostDims("all",c,u.shape.length);let[p,m]=S.computeOutAndReduceShapes(u.shape,c),f=b.sizeFromShape(m),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let C=x*f,w=g[C];for(let I=0;I<f;++I){let $=g[C+I];w=w&&$}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(i){let x=S.expandShapeToKeepDim(p,a),C=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),C}return h}var IT={kernelName:"All",backendName:"cpu",kernelFunc:FV};function DV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;W(n,"any");let a=b.parseAxisParam(s,n.shape),c=a,l=S.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=S.getInnerMostAxes(c.length,n.shape.length)),S.assertAxesAreInnerMostDims("any",c,u.shape.length);let[p,m]=S.computeOutAndReduceShapes(u.shape,c),f=b.sizeFromShape(m),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let C=x*f,w=g[C];for(let I=0;I<f;++I){let $=g[C+I];w=w||$}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(i){let x=S.expandShapeToKeepDim(p,a),C=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),C}return h}var ST={kernelName:"Any",backendName:"cpu",kernelFunc:DV};function _V(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s}=r;W(n,"argMax");let i=b.parseAxisParam(s,n.shape),a=S.getAxesPermutation(i,n.shape.length),c=n,l=[];a!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:a}}),l.push(c),i=S.getInnerMostAxes(i.length,c.shape.length)),i=[i[0]],S.assertAxesAreInnerMostDims("argMax",i,c.shape.length);let[u,p]=S.computeOutAndReduceShapes(c.shape,i),m=b.sizeFromShape(u),f=b.makeZerosTypedArray(m,"int32"),d=b.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,C=g[x],w=0;for(let I=0;I<d;++I){let $=g[x+I];$>C&&(C=$,w=I)}f[h]=w}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var TT={kernelName:qn,backendName:"cpu",kernelFunc:_V};function PV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s}=r;W(n,"argMin");let i=b.parseAxisParam(s,n.shape),a=S.getAxesPermutation(i,n.shape.length),c=n,l=[];a!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:a}}),l.push(c),i=S.getInnerMostAxes(i.length,c.shape.length)),i=[i[0]],S.assertAxesAreInnerMostDims("argMin",i,c.shape.length);let[u,p]=S.computeOutAndReduceShapes(c.shape,i),m=b.sizeFromShape(u),f=b.makeZerosTypedArray(m,"int32"),d=b.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,C=g[x],w=0;for(let I=0;I<d;++I){let $=g[x+I];$<C&&(C=$,w=I)}f[h]=w}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var kT={kernelName:Xn,backendName:"cpu",kernelFunc:PV};var OV=it(Cr,o=>Math.asin(o)),$T={kernelName:Cr,backendName:"cpu",kernelFunc:OV};var MV=it(wr,o=>Math.asinh(o)),NT={kernelName:wr,backendName:"cpu",kernelFunc:MV};var LV=it(vr,o=>Math.atan(o)),ET={kernelName:vr,backendName:"cpu",kernelFunc:LV};var BV=ht((o,t)=>Math.atan2(o,t)),VV=wt(Sr,BV),RT={kernelName:Sr,backendName:"cpu",kernelFunc:VV};var WV=it(Ir,o=>Math.atanh(o)),AT={kernelName:Ir,backendName:"cpu",kernelFunc:WV};function wc(o,t,e,r,n,s){let i=n.strideHeight,a=n.strideWidth,c=n.dilationHeight,l=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=et(n.outShape,e),h=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],C=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let I=0;I<n.batchSize;++I){let $=I*x,N=I*r[0];for(let E=0;E<n.inChannels;++E)for(let R=0;R<n.outHeight;++R){let F=R*i-m,D=Math.max(0,F),_=Math.min(n.inHeight,u+F),O=$+R*C;for(let M=0;M<n.outWidth;++M){let B=M*a-f,L=Math.max(0,B),G=Math.min(n.inWidth,p+B),U=d,V=0,z=0;for(let X=D;X<_;X+=c){let Z=N+X*r[1];for(let j=L;j<G;j+=l){let J=Z+j*r[2],Y=o[J+E];s==="max"&&Y>U?U=Y:s==="avg"&&(V+=Y,z++)}if(isNaN(U))break}let q=O+M*w+E;h[q]=s==="avg"?V/z:U}}}return g}function Jm(o,t,e,r,n=!1,s=!1){let i=et(r.outShape,"int32"),a=r.strideHeight,c=r.strideWidth,l=r.dilationHeight,u=r.dilationWidth,p=r.effectiveFilterHeight,m=r.effectiveFilterWidth,f=r.padInfo.top,d=r.padInfo.left,g=et(t,e,o);for(let h=0;h<r.batchSize;++h)for(let x=0;x<r.inChannels;++x)for(let C=0;C<r.outHeight;++C){let w=C*a-f,I=w;for(;I<0;)I+=l;let $=Math.min(r.inHeight,p+w);for(let N=0;N<r.outWidth;++N){let E=N*c-d,R=E;for(;R<0;)R+=u;let F=Math.min(r.inWidth,m+E),D=Number.NEGATIVE_INFINITY,_=-1;for(let O=I;O<$;O+=l){let M=O-w;for(let B=R;B<F;B+=u){let L=B-E,G=g.get(h,O,B,x);G>D&&(D=G,n?_=s?((h*r.inHeight+O)*r.inWidth+B)*r.inChannels+x:(O*r.inWidth+B)*r.inChannels+x:_=M*m+L)}}i.set(_,h,C,N,x)}}return i}function tf(o,t,e,r,n,s){let i=n.strideDepth,a=n.strideHeight,c=n.strideWidth,l=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,g=n.padInfo.front,h=n.padInfo.top,x=n.padInfo.left,C=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=et(n.outShape,e),I=w.values,$=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],N=n.outShape[2]*n.outShape[3]*n.outShape[4],E=n.outShape[3]*n.outShape[4],R=n.outShape[4];for(let F=0;F<n.batchSize;++F){let D=F*$,_=F*r[0];for(let O=0;O<n.inChannels;++O)for(let M=0;M<n.outDepth;++M){let B=M*i-g,L=B;for(;L<0;)L+=l;let G=Math.min(n.inDepth,m+B),U=D+M*N;for(let V=0;V<n.outHeight;++V){let z=V*a-h,q=z;for(;q<0;)q+=u;let X=Math.min(n.inHeight,f+z),Z=U+V*E;for(let j=0;j<n.outWidth;++j){let J=j*c-x,Y=J;for(;Y<0;)Y+=p;let ot=Math.min(n.inWidth,d+J),at=Z+j*R,pt=C,lt=0,bt=0;for(let Rt=L;Rt<G;Rt+=l){let Pt=_+Rt*r[1];for(let Zt=q;Zt<X;Zt+=u){let Ot=Pt+Zt*r[2];for(let Ft=Y;Ft<ot;Ft+=p){let qt=Ot+Ft*r[3],zt=o[qt+O];if(s==="max"&&zt>pt?pt=zt:s==="avg"&&(lt+=zt,bt++),isNaN(pt))break}if(isNaN(pt))break}if(isNaN(pt))break}let yt=at+O;I[yt]=s==="avg"?lt/Math.max(bt,1):pt}}}}return w}function FT(o,t){let e=et(t.outShape,"int32"),r=t.strideDepth,n=t.strideHeight,s=t.strideWidth,i=t.dilationDepth,a=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let h=0;h<t.inChannels;++h)for(let x=0;x<t.outDepth;++x){let C=x*r-m,w=C;for(;w<0;)w+=i;let I=Math.min(t.inDepth,l+C);for(let $=0;$<t.outHeight;++$){let N=$*n-f,E=N;for(;E<0;)E+=a;let R=Math.min(t.inHeight,u+N);for(let F=0;F<t.outWidth;++F){let D=F*s-d,_=D;for(;_<0;)_+=c;let O=Math.min(t.inWidth,p+D),M=Number.NEGATIVE_INFINITY,B=-1;for(let L=w;L<I;L+=i){let G=L-C;for(let U=E;U<R;U+=a){let V=U-N;for(let z=_;z<O;z+=c){let q=z-D,X=o.get(g,L,U,z,h);X>=M&&(M=X,B=G*u*p+V*u+q)}}}e.set(B,g,x,$,F,h)}}}return e}function GV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t;W(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:c}=r,l=1;b.assert(S.eitherStridesOrDilationsAreOne(i,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${l}'`);let u=S.computePool2DInfo(n.shape,s,i,l,a,c),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=Ce({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=b.computeStrides(n.shape),d=wc(m,n.shape,n.dtype,f,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var DT={kernelName:jn,backendName:"cpu",kernelFunc:GV};function UV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:c,dataFormat:l}=r;W(n,"avgPool3d");let u=S.computePool3DInfo(n.shape,s,i,1,a,c,l),p=e.data.get(n.dataId).values,m=tf(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var _T={kernelName:Yn,backendName:"cpu",kernelFunc:UV};function zV(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:c,dimRoundingMode:l}=r;W([n,s],"avgPool3DGrad");let u=S.computePool3DInfo(s.shape,i,a,1,c,l),p=u.strideDepth,m=u.strideHeight,f=u.strideWidth,d=u.filterDepth,g=u.filterHeight,h=u.filterWidth,x=u.dilationDepth,C=u.dilationHeight,w=u.dilationWidth,I=u.effectiveFilterDepth,$=u.effectiveFilterHeight,N=u.effectiveFilterWidth,E=I-1-u.padInfo.front,R=N-1-u.padInfo.left,F=$-1-u.padInfo.top,D=et(s.shape,"float32"),_=1/(d*g*h),O=e.bufferSync(n);for(let M=0;M<u.batchSize;++M)for(let B=0;B<u.inChannels;++B)for(let L=0;L<u.inDepth;++L)for(let G=0;G<u.inHeight;++G)for(let U=0;U<u.inWidth;++U){let V=L-E,z=G-F,q=U-R,X=0;for(let Z=0;Z<I;Z+=x){let j=(V+Z)/p;if(!(j<0||j>=u.outDepth||Math.floor(j)!==j))for(let J=0;J<$;J+=C){let Y=(z+J)/m;if(!(Y<0||Y>=u.outHeight||Math.floor(Y)!==Y))for(let ot=0;ot<N;ot+=w){let at=(q+ot)/f;if(at<0||at>=u.outWidth||Math.floor(at)!==at)continue;let pt=O.get(M,j,Y,at,B);X+=pt}}}D.set(X*_,M,L,G,U,B)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var PT={kernelName:Nc,backendName:"cpu",kernelFunc:zV};function HV(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,i=s;W([n,s],"avgPoolGrad");let{filterSize:a,strides:c,pad:l}=r,u=S.computePool2DInfo(i.shape,a,c,1,l),p=u.strideHeight,m=u.strideWidth,f=u.filterHeight,d=u.filterWidth,g=u.dilationHeight,h=u.dilationWidth,x=u.effectiveFilterHeight,C=u.effectiveFilterWidth,w=C-1-u.padInfo.left,I=x-1-u.padInfo.top,$=et(i.shape,"float32"),N=1/(f*d),E=e.data.get(n.dataId).values,R=et(n.shape,"float32",E);for(let F=0;F<u.batchSize;++F)for(let D=0;D<u.inChannels;++D)for(let _=0;_<u.inHeight;++_)for(let O=0;O<u.inWidth;++O){let M=_-I,B=O-w,L=0;for(let G=0;G<x;G+=g){let U=(M+G)/p;if(!(U<0||U>=u.outHeight||Math.floor(U)!==U))for(let V=0;V<C;V+=h){let z=(B+V)/m;if(z<0||z>=u.outWidth||Math.floor(z)!==z)continue;let q=R.get(F,U,z,D);L+=q}}$.set(L*N,F,_,O,D)}return e.makeTensorInfo($.shape,$.dtype,$.values)}var OT={kernelName:$c,backendName:"cpu",kernelFunc:HV};function KV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,scale:s,offset:i,mean:a,variance:c}=t;b.assert(a.shape.length===c.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||a.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(s==null||a.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),W([n,a,c,s,i],"batchNorm");let{varianceEpsilon:l}=r;l==null&&(l=.001);let u=e.data.get(n.dataId).values,p=e.data.get(a.dataId).values,m=e.data.get(c.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=i?e.data.get(i.dataId).values:new Float32Array([0]),g=new Float32Array(u.length),h=d.length,x=f.length,C=m.length,w=p.length,I=0,$=0,N=0,E=0;for(let R=0;R<u.length;++R)g[R]=d[I++]+(u[R]-p[$++])*f[N++]/Math.sqrt(m[E++]+l),I>=h&&(I=0),$>=w&&($=0),N>=x&&(N=0),E>=C&&(E=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var MT={kernelName:$s,backendName:"cpu",kernelFunc:KV};function qV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockShape:s,crops:i}=r;W([n],"batchToSpaceND");let a=s.reduce((x,C)=>x*C),c=S.getReshaped(n.shape,s,a),l=S.getPermuted(c.length,s.length),u=S.getReshapedPermuted(n.shape,s,a),p=S.getSliceBeginCoords(i,s.length),m=S.getSliceSize(u,i,s.length),f=gt({inputs:{x:n},backend:e,attrs:{shape:c}}),d=Vt({inputs:{x:f},backend:e,attrs:{perm:l}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=no({inputs:{x:g},backend:e,attrs:{begin:p,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var LT={kernelName:Qn,backendName:"cpu",kernelFunc:qV};function XV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,weights:s}=t,{size:i}=r,a=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=lc(a,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,l)}var BT={kernelName:Jn,backendName:"cpu",kernelFunc:XV};function jV(o){let{inputs:t,backend:e}=o,{s0:r,s1:n}=t,s=e.data.get(r.dataId).values,i=e.data.get(n.dataId).values,a=S.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var VT={kernelName:ts,backendName:"cpu",kernelFunc:jV};var YV=it($r,(o,t)=>{let e=t;return o>e.clipValueMax?e.clipValueMax:o<e.clipValueMin?e.clipValueMin:o}),WT={kernelName:$r,backendName:"cpu",kernelFunc:YV};var ZV=o=>{let{x:t}=o.inputs,e=o.backend,r=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,i=n.complexTensorInfos.imag,a=e.data.get(s.dataId).values,c=e.data.get(i.dataId).values;for(let l=0;l<a.length;l++){let u=a[l],p=c[l];r[l]=Math.hypot(u,p)}return e.makeOutput(r,t.shape,"float32")},GT={kernelName:os,backendName:"cpu",kernelFunc:ZV};function Wo(o){let{inputs:t,backend:e}=o,{input:r}=t,n=e.data.get(r.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var UT={kernelName:As,backendName:"cpu",kernelFunc:Wo};function Vn(o){let{inputs:t,backend:e,attrs:r}=o,{axis:n}=r,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(g=>g.shape);S.assertParamsConsistent(i,s);let a=S.computeOutShape(t.map(g=>g.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let c=t.filter(g=>b.sizeFromShape(g.shape)>0);if(c.length===1)return Ce({inputs:{x:c[0]},backend:e});if(c[0].dtype==="complex64"){let g=c.map(I=>eo({inputs:{input:I},backend:e})),h=c.map(I=>Wo({inputs:{input:I},backend:e})),x=Vn({inputs:g,backend:e,attrs:{axis:s}}),C=Vn({inputs:h,backend:e,attrs:{axis:s}}),w=re({inputs:{real:x,imag:C},backend:e});return g.forEach(I=>e.disposeIntermediateTensorInfo(I)),h.forEach(I=>e.disposeIntermediateTensorInfo(I)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(C),w}let l=c.map(g=>{let x=[-1,b.sizeFromShape(g.shape.slice(s))];return gt({inputs:{x:g},backend:e,attrs:{shape:x}})}),u=l.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));a=S.computeOutShape(l.map(g=>g.shape),1);let p=l[0].shape[0]===1,m=ap(u,a,t[0].dtype,p),f=S.computeOutShape(c.map(g=>g.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var zT={kernelName:rs,backendName:"cpu",kernelFunc:Vn};function jh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:c,dilations:l,dimRoundingMode:u}=r;W([n,s],"conv2d");let p=S.convertConv2DDataFormat(c),m=S.computeConv2DInfo(n.shape,s.shape,i,l,a,u,!1,p),f=m.filterHeight,d=m.filterWidth,g=m.dilationHeight,h=m.dilationWidth,x=m.padInfo.left,C=m.padInfo.top,w=m.dataFormat==="channelsLast",I=new vt(m.outShape,n.dtype),$=b.computeStrides(n.shape),N=b.computeStrides(s.shape),E=$[0],R=w?$[1]:$[2],F=w?$[2]:1,D=w?1:$[1],_=I.strides[0],O=w?I.strides[1]:I.strides[2],M=w?I.strides[2]:1,B=w?1:I.strides[1],L=e.data.get(n.dataId).values,G=e.data.get(s.dataId).values,U=I.values;for(let V=0;V<m.batchSize;++V){let z=V*E,q=V*_;for(let X=0;X<m.outHeight;++X){let Z=q+X*O,j=X*m.strideHeight-C;for(let J=0;J<f;++J){let Y=j+J*g;if(Y<0||Y>=m.inHeight)continue;let ot=J*N[0],at=z+Y*R;for(let pt=0;pt<m.outWidth;++pt){let lt=Z+pt*M,bt=pt*m.strideWidth-x;for(let yt=0;yt<d;++yt){let Rt=bt+yt*h;if(Rt<0||Rt>=m.inWidth)continue;let Pt=ot+yt*N[1],Zt=at+Rt*F,Ot=Pt;for(let Ft=0;Ft<m.inChannels;++Ft){let qt=L[Zt+Ft*D];for(let zt=0;zt<m.outChannels;++zt)U[lt+zt*B]+=qt*G[Ot+zt];Ot+=m.outChannels}}}}}}return e.makeTensorInfo(I.shape,I.dtype,U)}var HT={kernelName:ns,backendName:"cpu",kernelFunc:jh};function QV(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:c,dimRoundingMode:l,filterShape:u}=r;W([n,s],"conv2dBackpropFilter");let p=S.convertConv2DDataFormat(c),m=S.computeConv2DInfo(n.shape,u,i,1,a,l,!1,p),{strideHeight:f,strideWidth:d,filterHeight:g,filterWidth:h}=m,x=m.dataFormat==="channelsLast",C=new vt(m.filterShape,"float32"),w=m.padInfo.left,I=m.padInfo.top,$=e.data.get(n.dataId).values,N=e.data.get(s.dataId).values,E=new vt(n.shape,n.dtype,$),R=new vt(s.shape,s.dtype,N);for(let F=0;F<g;++F){let D=Math.max(0,Math.ceil((I-F)/f)),_=Math.min(m.outHeight,(m.inHeight+I-F)/f);for(let O=0;O<h;++O){let M=Math.max(0,Math.ceil((w-O)/d)),B=Math.min(m.outWidth,(m.inWidth+w-O)/d);for(let L=0;L<m.inChannels;++L)for(let G=0;G<m.outChannels;++G){let U=0;for(let V=0;V<m.batchSize;++V)for(let z=D;z<_;++z){let q=F+z*f-I;for(let X=M;X<B;++X){let Z=O+X*d-w;x?U+=E.get(V,q,Z,L)*R.get(V,z,X,G):U+=E.get(V,L,q,Z)*R.get(V,G,z,X)}}C.set(U,F,O,L,G)}}}return e.makeTensorInfo(C.shape,C.dtype,C.values)}var KT={kernelName:ss,backendName:"cpu",kernelFunc:QV};function JV(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:c,dataFormat:l,dimRoundingMode:u}=r;W([n,s],"conv2dBackpropInput");let p=b.computeStrides(s.shape),m=b.computeStrides(n.shape),f=S.convertConv2DDataFormat(l),d=S.computeConv2DInfo(i,s.shape,a,1,c,u,!1,f),g=new vt(d.inShape,"float32"),h=g.values,x=e.data.get(n.dataId).values,C=e.data.get(s.dataId).values,[w,I,$]=p,{batchSize:N,filterHeight:E,filterWidth:R,inChannels:F,inHeight:D,inWidth:_,outChannels:O,outHeight:M,outWidth:B,strideHeight:L,strideWidth:G}=d;f=d.dataFormat;let U=E-1-d.padInfo.top,V=R-1-d.padInfo.left,z=f==="channelsLast",q=g.strides[0],X=z?g.strides[1]:g.strides[2],Z=z?g.strides[2]:1,j=z?1:g.strides[1],J=m[0],Y=z?m[1]:m[2],ot=z?m[2]:1,at=z?1:m[1];for(let pt=0;pt<N;++pt)for(let lt=0;lt<F;++lt)for(let bt=0;bt<D;++bt){let yt=bt-U,Rt=Math.max(0,Math.ceil(yt/L)),Pt=Math.min(M,(E+yt)/L);for(let Zt=0;Zt<_;++Zt){let Ot=Zt-V,Ft=Math.max(0,Math.ceil(Ot/G)),qt=Math.min(B,(R+Ot)/G),zt=0;for(let fe=Rt;fe<Pt;++fe){let pr=fe*L-yt;for(let Ge=Ft;Ge<qt;++Ge){let Wn=Ge*G-Ot,io=J*pt+Y*fe+ot*Ge,Uo=w*(E-1-pr)+I*(R-1-Wn)+$*lt;for(let mr=0;mr<O;++mr){let fr=x[io+at*mr],dr=C[Uo+mr];zt+=fr*dr}}}let Go=q*pt+X*bt+Z*Zt+j*lt;h[Go]=zt}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var qT={kernelName:is,backendName:"cpu",kernelFunc:JV};function tW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dilations:c}=r;W([n,s],"conv3d");let l=S.computeConv3DInfo(n.shape,s.shape,i,c,a),{filterDepth:u,filterHeight:p,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:g,padInfo:h}=l,x=h.front,C=h.left,w=h.top,I=new vt(l.outShape,n.dtype),$=e.data.get(n.dataId).values,N=e.data.get(s.dataId).values,E=I.values,R=b.computeStrides(n.shape),F=b.computeStrides(s.shape);for(let D=0;D<l.batchSize;++D){let _=D*R[0],O=D*I.strides[0];for(let M=0;M<l.outDepth;++M){let B=O+M*I.strides[1],L=M*l.strideDepth-x;for(let G=0;G<u;++G){let U=L+G*f;if(U<0||U>=l.inDepth)continue;let V=G*F[0],z=_+U*R[1];for(let q=0;q<l.outHeight;++q){let X=B+q*I.strides[2],Z=q*l.strideHeight-w;for(let j=0;j<p;++j){let J=Z+j*d;if(J<0||J>=l.inHeight)continue;let Y=V+j*F[1],ot=z+J*R[2];for(let at=0;at<l.outWidth;++at){let pt=X+at*l.outChannels,lt=at*l.strideWidth-C;for(let bt=0;bt<m;++bt){let yt=lt+bt*g;if(yt<0||yt>=l.inWidth)continue;let Rt=Y+bt*F[2],Pt=ot+yt*l.inChannels,Zt=Rt;for(let Ot=0;Ot<l.inChannels;++Ot){let Ft=$[Pt+Ot];for(let qt=0;qt<l.outChannels;++qt)E[pt+qt]+=Ft*N[Zt+qt];Zt+=l.outChannels}}}}}}}}return e.makeTensorInfo(I.shape,I.dtype,I.values)}var XT={kernelName:as,backendName:"cpu",kernelFunc:tW};function eW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:c}=r;W([n,s],"conv3dBackpropFilterV2");let l=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=S.computeConv3DInfo(n.shape,c,i,1,a),m=p.strideDepth,f=p.strideHeight,d=p.strideWidth,g=p.filterDepth,h=p.filterHeight,x=p.filterWidth,C=new vt(p.filterShape,"float32"),w=C.values,[I,$,N,E]=C.strides,R=e.data.get(s.dataId).values,[F,D,_,O]=u,M=e.data.get(n.dataId).values,[B,L,G,U]=l,V=p.padInfo.front,z=p.padInfo.left,q=p.padInfo.top;for(let X=0;X<g;++X){let Z=Math.max(0,Math.ceil((V-X)/m)),j=Math.min(p.outDepth,(p.inDepth+V-X)/m),J=X*I;for(let Y=0;Y<h;++Y){let ot=Math.max(0,Math.ceil((q-Y)/f)),at=Math.min(p.outHeight,(p.inHeight+q-Y)/f),pt=Y*$+J;for(let lt=0;lt<x;++lt){let bt=Math.max(0,Math.ceil((z-lt)/d)),yt=Math.min(p.outWidth,(p.inWidth+z-lt)/d),Rt=lt*N+pt;for(let Pt=0;Pt<p.inChannels;++Pt){let Zt=Pt*E+Rt;for(let Ot=0;Ot<p.outChannels;++Ot){let Ft=0;for(let qt=0;qt<p.batchSize;++qt){let zt=qt*B,Go=qt*F;for(let fe=Z;fe<j;++fe){let Ge=(X+fe*m-V)*L+zt,Wn=fe*D+Go;for(let io=ot;io<at;++io){let mr=(Y+io*f-q)*G+Ge,fr=io*_+Wn;for(let dr=bt;dr<yt;++dr){let nf=(lt+dr*d-z)*U+mr,sf=dr*O+fr;Ft+=M[nf+Pt]*R[sf+Ot]}}}}w[Zt+Ot]=Ft}}}}}return e.makeTensorInfo(C.shape,C.dtype,C.values)}var jT={kernelName:Ec,backendName:"cpu",kernelFunc:eW};function oW(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:c}=r;W([n],"conv3dBackpropInputV2");let l=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=S.computeConv3DInfo(c,s.shape,a,1,i),m=new vt(p.inShape,"float32"),f=m.values,[d,g,h,x]=m.strides,C=e.data.get(n.dataId).values,[w,I,$,N]=l,E=e.data.get(s.dataId).values,[R,F,D,_]=u,{batchSize:O,filterDepth:M,filterHeight:B,filterWidth:L,inChannels:G,inDepth:U,inHeight:V,inWidth:z,outChannels:q,outDepth:X,outHeight:Z,outWidth:j,strideDepth:J,strideHeight:Y,strideWidth:ot}=p,at=M-1-p.padInfo.front,pt=B-1-p.padInfo.top,lt=L-1-p.padInfo.left;for(let bt=0;bt<O;++bt)for(let yt=0;yt<G;++yt)for(let Rt=0;Rt<U;++Rt){let Pt=Rt-at,Zt=Math.max(0,Math.ceil(Pt/J)),Ot=Math.min(X,(M+Pt)/J);for(let Ft=0;Ft<V;++Ft){let qt=Ft-pt,zt=Math.max(0,Math.ceil(qt/Y)),Go=Math.min(Z,(B+qt)/Y);for(let fe=0;fe<z;++fe){let pr=fe-lt,Ge=Math.max(0,Math.ceil(pr/ot)),Wn=Math.min(j,(L+pr)/ot),io=0;for(let Uo=Zt;Uo<Ot;++Uo){let mr=Uo*J-Pt;for(let fr=zt;fr<Go;++fr){let dr=fr*Y-qt;for(let Sc=Ge;Sc<Wn;++Sc){let nf=Sc*ot-pr,sf=w*bt+I*Uo+$*fr+N*Sc,Y$=R*(M-1-mr)+F*(B-1-dr)+D*(L-1-nf)+_*yt;for(let El=0;El<q;++El){let Z$=C[sf+El],Q$=E[Y$+El];io+=Z$*Q$}}}}f[d*bt+g*Rt+h*Ft+x*fe+yt]=io}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var YT={kernelName:cs,backendName:"cpu",kernelFunc:oW};var rW=it("Cos",o=>Math.cos(o)),ZT={kernelName:"Cos",backendName:"cpu",kernelFunc:rW};var nW=it(Nr,o=>Math.cosh(o)),QT={kernelName:Nr,backendName:"cpu",kernelFunc:nW};function sW(o){let{inputs:t,backend:e,attrs:r}=o,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:c,extrapolationValue:l}=r,[u,p,m,f]=n.shape,d=s.shape[0],[g,h]=a,x=et([d,g,h,f],"float32"),C=e.data.get(s.dataId).values,w=e.data.get(i.dataId).values,I=e.data.get(n.dataId).values,$=b.computeStrides(n.shape),N=b.computeStrides(x.shape);for(let E=0;E<d;E++){let R=E*4,F=C[R],D=C[R+1],_=C[R+2],O=C[R+3],M=w[E];if(M>=u)continue;let B=g>1?(_-F)*(p-1)/(g-1):0,L=h>1?(O-D)*(m-1)/(h-1):0;for(let G=0;G<g;G++){let U=g>1?F*(p-1)+G*B:.5*(F+_)*(p-1);if(U<0||U>p-1){for(let V=0;V<h;V++)for(let z=0;z<f;z++){let q=z+V*N[2]+G*N[1]+E*N[0];x.values[q]=l}continue}if(c==="bilinear"){let V=Math.floor(U),z=Math.ceil(U),q=U-V;for(let X=0;X<h;X++){let Z=h>1?D*(m-1)+X*L:.5*(D+O)*(m-1);if(Z<0||Z>m-1){for(let ot=0;ot<f;ot++){let at=ot+X*N[2]+G*N[1]+E*N[0];x.values[at]=l}continue}let j=Math.floor(Z),J=Math.ceil(Z),Y=Z-j;for(let ot=0;ot<f;ot++){let at=ot+j*$[2]+V*$[1]+M*$[0],pt=I[at];at=ot+J*$[2]+V*$[1]+M*$[0];let lt=I[at];at=ot+j*$[2]+z*$[1]+M*$[0];let bt=I[at];at=ot+J*$[2]+z*$[1]+M*$[0];let yt=I[at],Rt=pt+(lt-pt)*Y,Pt=bt+(yt-bt)*Y;at=ot+X*N[2]+G*N[1]+E*N[0],x.values[at]=Rt+(Pt-Rt)*q}}}else for(let V=0;V<h;++V){let z=h>1?D*(m-1)+V*L:.5*(D+O)*(m-1);if(z<0||z>m-1){for(let Z=0;Z<f;Z++){let j=Z+V*N[2]+G*N[1]+E*N[0];x.values[j]=l}continue}let q=Math.round(z),X=Math.round(U);for(let Z=0;Z<f;Z++){let j=Z+q*$[2]+X*$[1]+M*$[0],J=Z+V*N[2]+G*N[1]+E*N[0];x.values[J]=I[j]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var JT={kernelName:ms,backendName:"cpu",kernelFunc:sW};function iW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,exclusive:i,reverse:a}=r;W(n,"cumprod");let c=S.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=S.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=jt(l.dtype,"int32"),m=b.makeOnesTypedArray(b.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=a?(x,C)=>x+d-C-1:(x,C)=>x+C;for(let x=0;x<f.length;x+=d)for(let C=0;C<d;C++){let w=g(x,C);if(C===0)m[w]=i?1:f[w];else{let I=g(x,C-1);m[w]=i?f[I]*m[I]:f[w]*m[I]}}let h=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=S.getUndoAxesPermutation(c),C=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),C}return h}var tk={kernelName:us,backendName:"cpu",kernelFunc:iW};function aW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,exclusive:i,reverse:a}=r;W(n,"cumsum");let c=S.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=S.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=jt(l.dtype,"int32"),m=b.makeZerosTypedArray(b.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=a?(x,C)=>x+d-C-1:(x,C)=>x+C;for(let x=0;x<f.length;x+=d)for(let C=0;C<d;C++){let w=g(x,C);if(C===0)m[w]=i?0:f[w];else{let I=g(x,C-1);m[w]=i?f[I]+m[I]:f[w]+m[I]}}let h=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=S.getUndoAxesPermutation(c),C=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),C}return h}var ek={kernelName:ps,backendName:"cpu",kernelFunc:aW};function cW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,weights:s}=t,{size:i,binaryOutput:a}=r;if(n.shape.length===1){let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=lc(c,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=ip(c,l,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var ok={kernelName:fs,backendName:"cpu",kernelFunc:cW};function lW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockSize:s,dataFormat:i}=r;b.assert(i==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let a=n.shape[0],c=n.shape[1],l=n.shape[2],u=n.shape[3],p=c*s,m=l*s,f=u/(s*s),d=e.data.get(n.dataId).values,g=new Float32Array(a*p*m*f),h=0;for(let x=0;x<a;++x)for(let C=0;C<p;++C){let w=Math.floor(C/s),I=C%s;for(let $=0;$<m;++$){let N=Math.floor($/s),E=$%s,R=(I*s+E)*f;for(let F=0;F<f;++F){let _=F+R+u*(N+l*(w+c*x));g[h++]=d[_]}}}return e.makeTensorInfo([a,p,m,f],n.dtype,g)}var rk={kernelName:ds,backendName:"cpu",kernelFunc:lW};function Yh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s}=t,{strides:i,pad:a,dilations:c,dimRoundingMode:l}=r;W([n,s],"depthwiseConv2DNative");let u=b.computeStrides(n.shape),p=b.computeStrides(s.shape),m=c;m==null&&(m=[1,1]),b.assert(S.eitherStridesOrDilationsAreOne(i,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${m}'`);let f=S.computeConv2DInfo(n.shape,s.shape,i,m,a,l,!0),{filterHeight:d,filterWidth:g,dilationHeight:h,dilationWidth:x,padInfo:C}=f,w=C.left,I=C.top,$=f.outChannels/f.inChannels,N=new vt(f.outShape,n.dtype),E=e.data.get(n.dataId).values,R=e.data.get(s.dataId).values,F=N.values;for(let D=0;D<f.batchSize;++D){let _=D*u[0],O=D*N.strides[0];for(let M=0;M<f.outHeight;++M){let B=O+M*N.strides[1],L=M*f.strideHeight-I;for(let G=0;G<d;++G){let U=L+G*h;if(U<0||U>=f.inHeight)continue;let V=G*p[0],z=_+U*u[1];for(let q=0;q<f.outWidth;++q){let X=B+q*N.strides[2],Z=q*f.strideWidth-w;for(let j=0;j<g;++j){let J=Z+j*x;if(J<0||J>=f.inWidth)continue;let Y=V+j*p[1],ot=z+J*f.inChannels,at=X,pt=Y;for(let lt=0;lt<f.inChannels;++lt){let bt=E[ot+lt];for(let yt=0;yt<$;++yt)F[at+yt]+=bt*R[pt+yt];at+=$,pt+=$}}}}}}return e.makeTensorInfo(N.shape,N.dtype,N.values)}var nk={kernelName:hs,backendName:"cpu",kernelFunc:Yh};function uW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,dy:s}=t,{strides:i,dilations:a,pad:c,dimRoundingMode:l,filterShape:u}=r;W([n,s],"depthwiseConv2dNativeBackpropFilter");let p=S.computeConv2DInfo(n.shape,u,i,a,c,l,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:g}=p,h=new vt(p.filterShape,"float32"),x=p.padInfo.left,C=p.padInfo.top,w=p.outChannels/p.inChannels,I=e.data.get(n.dataId).values,$=new vt(n.shape,n.dtype,I),N=e.data.get(s.dataId).values,E=new vt(s.shape,s.dtype,N);for(let R=0;R<d;++R){let F=Math.max(0,Math.ceil((C-R)/m)),D=Math.min(p.outHeight,(p.inHeight+C-R)/m);for(let _=0;_<g;++_){let O=Math.max(0,Math.ceil((x-_)/f)),M=Math.min(p.outWidth,(p.inWidth+x-_)/f);for(let B=0;B<p.outChannels;++B){let L=Math.trunc(B/w),G=B%w,U=0;for(let V=0;V<p.batchSize;++V)for(let z=F;z<D;++z){let q=R+z*m-C;for(let X=O;X<M;++X){let Z=_+X*f-x;U+=$.get(V,q,Z,L)*E.get(V,z,X,B)}}h.set(U,R,_,L,G)}}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var sk={kernelName:gs,backendName:"cpu",kernelFunc:uW};function pW(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:c,dimRoundingMode:l,inputShape:u}=r;W([n,s],"depthwiseConv2DNativeBackpropInput");let p=b.computeStrides(n.shape),m=b.computeStrides(s.shape),f=S.computeConv2DInfo(u,s.shape,i,a,c,l,!0),d=new vt(f.inShape,"float32"),g=d.values,[h,x,C]=d.strides,w=e.data.get(n.dataId).values,[I,$,N]=p,E=e.data.get(s.dataId).values,[R,F,D]=m,{batchSize:_,filterHeight:O,filterWidth:M,inChannels:B,inHeight:L,inWidth:G,outChannels:U,outHeight:V,outWidth:z,strideHeight:q,strideWidth:X}=f,Z=O-1-f.padInfo.top,j=M-1-f.padInfo.left,J=U/B;for(let Y=0;Y<_;++Y)for(let ot=0;ot<B;++ot)for(let at=0;at<L;++at){let pt=at-Z,lt=Math.max(0,Math.ceil(pt/q)),bt=Math.min(V,(O+pt)/q);for(let yt=0;yt<G;++yt){let Rt=yt-j,Pt=Math.max(0,Math.ceil(Rt/X)),Zt=Math.min(z,(M+Rt)/X),Ot=0;for(let Ft=lt;Ft<bt;++Ft){let qt=Ft*q-pt;for(let zt=Pt;zt<Zt;++zt){let Go=zt*X-Rt,fe=I*Y+$*Ft+N*zt,pr=R*(O-1-qt)+F*(M-1-Go)+D*ot;for(let Ge=0;Ge<J;++Ge){let Wn=ot*J+Ge,io=w[fe+Wn],Uo=E[pr+Ge];Ot+=io*Uo}}}g[h*Y+x*at+C*yt+ot]=Ot}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var ik={kernelName:xs,backendName:"cpu",kernelFunc:pW};function mW(o){let{inputs:t,backend:e}=o,{x:r}=t,n=b.sizeFromShape(r.shape),s=e.data.get(r.dataId).values,i=et([n,n],r.dtype),a=i.values;for(let l=0;l<s.length;l++)a[l*n+l]=s[l];let c=[...r.shape,...r.shape];return e.makeTensorInfo(c,i.dtype,i.values)}var ak={kernelName:bs,backendName:"cpu",kernelFunc:mW};var ck={kernelName:ys,backendName:"cpu",kernelFunc:({inputs:o,backend:t,attrs:e})=>{let{x:r,filter:n}=o,{strides:s,pad:i,dilations:a}=e,c=t,l=c.data.get(r.dataId).values,u=r.shape.length,p=c.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:g,inChannels:h,outHeight:x,outWidth:C,padInfo:w,strideHeight:I,strideWidth:$,filterHeight:N,filterWidth:E,dilationHeight:R,dilationWidth:F,outShape:D}=S.computeDilation2DInfo(r.shape,n.shape,s,i,"NHWC",a),_=b.sizeFromShape(D),O=D.length,M=b.getArrayFromDType(r.dtype,_);for(let L=0;L<f;++L)for(let G=0;G<x;++G){let U=G*I-w.top;for(let V=0;V<C;++V){let z=V*$-w.left;for(let q=0;q<h;++q){let X=Number.MIN_SAFE_INTEGER;for(let j=0;j<N;++j){let J=U+j*R;if(J>=0&&J<d)for(let Y=0;Y<E;++Y){let ot=z+Y*F;if(ot>=0&&ot<g){let at=b.locToIndex([L,J,ot,q],u,b.computeStrides(r.shape)),pt=b.locToIndex([j,Y,q],m,b.computeStrides(n.shape)),lt=l[at]+p[pt];lt>X&&(X=lt)}}}let Z=b.locToIndex([L,G,V,q],O,b.computeStrides(D));M[Z]=X}}}return{dataId:c.write(b.toTypedArray(M,r.dtype),D,r.dtype),shape:D,dtype:r.dtype}}};var lk={kernelName:_l,backendName:"cpu",kernelFunc:({inputs:o,backend:t,attrs:e})=>{let{x:r,filter:n,dy:s}=o,{strides:i,pad:a,dilations:c}=e,l=t,u=b.toNestedArray(r.shape,l.data.get(r.dataId).values),p=b.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:C,strideHeight:w,strideWidth:I,filterHeight:$,filterWidth:N,dilationHeight:E,dilationWidth:R,outShape:F}=S.computeDilation2DInfo(r.shape,n.shape,i,a,"NHWC",c);b.assert(s.rank===F.length,()=>`Error in ${_l}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let D=b.toNestedArray(F,l.data.get(s.dataId).values),_=b.makeZerosNestedTypedArray(n.shape,n.dtype);for(let M=0;M<m;++M)for(let B=0;B<h;++B){let L=B*w-C.top;for(let G=0;G<x;++G){let U=G*I-C.left;for(let V=0;V<g;++V){let z=Number.MIN_SAFE_INTEGER,q=0,X=0;for(let Z=0;Z<$;++Z){let j=L+Z*E;if(j>=0&&j<f)for(let J=0;J<N;++J){let Y=U+J*R;if(Y>=0&&Y<d){let ot=u[M][j][Y][V]+p[Z][J][V];ot>z&&(z=ot,q=Z,X=J)}}}_[q][X][V]+=D[M][B][G][V]}}}return{dataId:l.write(b.toTypedArray(_,r.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var uk={kernelName:Dl,backendName:"cpu",kernelFunc:({inputs:o,backend:t,attrs:e})=>{let{x:r,filter:n,dy:s}=o,{strides:i,pad:a,dilations:c}=e,l=t,u=b.toNestedArray(r.shape,l.data.get(r.dataId).values),p=b.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:C,strideHeight:w,strideWidth:I,filterHeight:$,filterWidth:N,dilationHeight:E,dilationWidth:R,outShape:F}=S.computeDilation2DInfo(r.shape,n.shape,i,a,"NHWC",c);b.assert(s.rank===F.length,()=>`Error in ${Dl}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let D=b.toNestedArray(F,l.data.get(s.dataId).values),_=b.makeZerosNestedTypedArray(r.shape,r.dtype);for(let M=0;M<m;++M)for(let B=0;B<h;++B){let L=B*w-C.top;for(let G=0;G<x;++G){let U=G*I-C.left;for(let V=0;V<g;++V){let z=Number.MIN_SAFE_INTEGER,q=L<0?0:L,X=U<0?0:U;for(let Z=0;Z<$;++Z){let j=L+Z*E;if(j>=0&&j<f)for(let J=0;J<N;++J){let Y=U+J*R;if(Y>=0&&Y<d){let ot=u[M][j][Y][V]+p[Z][J][V];ot>z&&(z=ot,q=j,X=Y)}}}_[M][q][X][V]+=D[M][B][G][V]}}}return{dataId:l.write(b.toTypedArray(_,r.dtype),r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}};function fW(o){let{inputs:t,backend:e,attrs:r}=o,{image:n}=t,{canvas:s,options:i}=r,{contextOptions:a,imageOptions:c}=i||{},l=(c==null?void 0:c.alpha)||1,u=(a==null?void 0:a.contextType)||"2d";if(u!=="2d")throw new Error(`Context type ${a.contextType} is not supported by the CPU backend.`);let p=s.getContext(u,(a==null?void 0:a.contextAttributes)||{});if(p==null)throw new Error(`Could not get the context with ${u} type.`);let[m,f]=n.shape.slice(0,2),d=n.shape.length===2?1:n.shape[2],g=e.data.get(n.dataId).values,h=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(f*m*4);for(let w=0;w<m*f;++w){let I=[0,0,0,255*l];for(let N=0;N<d;N++){let E=g[w*d+N];if(n.dtype==="float32"){if(E<0||E>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${E}.`)}else if(n.dtype==="int32"&&(E<0||E>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${E}.`);d===1?(I[0]=E*h,I[1]=E*h,I[2]=E*h):I[N]=E*h}let $=w*4;x[$+0]=Math.round(I[0]),x[$+1]=Math.round(I[1]),x[$+2]=Math.round(I[2]),x[$+3]=Math.round(I[3])}s.width=f,s.height=m;let C=new ImageData(x,f,m);return p.putImageData(C,0,0),n}var pk={kernelName:va,backendName:"cpu",kernelFunc:fW};function ur(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;W(n,"sum");let a;n.dtype==="bool"?a=oo({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):a=Ce({inputs:{x:n},backend:e});let c=a.shape.length,l=b.parseAxisParam(s,a.shape),u=S.getAxesPermutation(l,c),p=l,m=a;u!=null&&(m=Vt({inputs:{x:a},backend:e,attrs:{perm:u}}),p=S.getInnerMostAxes(p.length,c)),S.assertAxesAreInnerMostDims("sum",p,m.shape.length);let[f,d]=S.computeOutAndReduceShapes(m.shape,p),g=S.upcastType(m.dtype,"int32"),h=ac(e,f,g),x=b.sizeFromShape(d),C=e.data.get(h.dataId).values,w=e.data.get(m.dataId).values;for(let I=0;I<C.length;++I){let $=I*x,N=0;for(let E=0;E<x;++E)N+=w[$+E];C[I]=N}if(i){let I=S.expandShapeToKeepDim(h.shape,l),$=h;h=gt({inputs:{x:h},backend:e,attrs:{shape:I}}),e.disposeIntermediateTensorInfo($)}return e.disposeIntermediateTensorInfo(a),u!=null&&e.disposeIntermediateTensorInfo(m),h}var mk={kernelName:"Sum",backendName:"cpu",kernelFunc:ur};function dW(o){let{inputs:t,backend:e,attrs:r}=o,{equation:n}=r,s=t,{allDims:i,summedDims:a,idDims:c}=S.decodeEinsumEquation(n,s.length);S.checkEinsumDimSizes(i.length,c,s);let{path:l,steps:u}=S.getEinsumComputePath(a,c),p=u.length,m=null,f=i.length,d=[];for(let g=0;g<p;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:C}=S.getEinsumPermutation(f,c[h]),w;S.isIdentityPermutation(x)?w=s[h]:(w=Vt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let I=w.shape.slice();for(let $=0;$<C.length;++$)I.splice(C[$],0,1);b.arraysEqual(w.shape,I)||(w=gt({inputs:{x:w},backend:e,attrs:{shape:I}}),d.push(w)),m===null?m=w:(m=aa({inputs:{a:w,b:m},backend:e}),d.push(m))}g<p-1&&(l[g]>=0&&(m=ur({inputs:{x:m},backend:e,attrs:{axis:l[g]-(i.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var fk={kernelName:Cs,backendName:"cpu",kernelFunc:dW};function hW(o){let{inputs:t,backend:e}=o,{dy:r,y:n}=t;W([r,n],"eluGrad");let s=new Float32Array(b.sizeFromShape(n.shape)),i=e.data.get(n.dataId).values,a=e.data.get(r.dataId).values;for(let c=0;c<i.length;++c){let l=i[c];l>=0?s[c]=a[c]:s[c]=a[c]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var dk={kernelName:Rc,backendName:"cpu",kernelFunc:hW};var gW=S.ERF_P,xW=S.ERF_A1,bW=S.ERF_A2,yW=S.ERF_A3,CW=S.ERF_A4,wW=S.ERF_A5,vW=it("Erf",o=>{let t=Math.sign(o),e=Math.abs(o),r=1/(1+gW*e);return t*(1-((((wW*r+CW)*r+yW)*r+bW)*r+xW)*r*Math.exp(-e*e))}),hk={kernelName:"Erf",backendName:"cpu",kernelFunc:vW};function vc(o){let{inputs:t,backend:e,attrs:r}=o,{input:n}=t,{dim:s}=r,i=n.shape.length,a=n.shape.slice(),c=s;return s<0&&(b.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),c=i+s+1),a.splice(c,0,1),gt({inputs:{x:n},backend:e,attrs:{shape:a}})}var gk={kernelName:Ss,backendName:"cpu",kernelFunc:vc};var IW=ht((o,t)=>o/t),Il=wt(Er,IW),Sl={kernelName:Er,backendName:"cpu",kernelFunc:Il};function ef(o,t,e){let r=o.shape,n=r[0],s=r[1],i=e.data.get(o.dataId),a=i.complexTensorInfos.real,c=i.complexTensorInfos.imag,l=[n,s],u=b.sizeFromShape(l),p=b.getTypedArrayFromDType("float32",u),m=b.getTypedArrayFromDType("float32",u);for(let h=0;h<n;h++){let x=no({inputs:{x:a},backend:e,attrs:{begin:[h,0],size:[1,s]}}),C=no({inputs:{x:c},backend:e,attrs:{begin:[h,0],size:[1,s]}}),w=re({inputs:{real:x,imag:C},backend:e}),{real:I,imag:$}=SW(w,t,e),N=S.mergeRealAndImagArrays(I,$);for(let E=0;E<s;E++){let R=S.getComplexWithIndex(N,E);p[h*s+E]=R.real,m[h*s+E]=R.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(C),e.disposeIntermediateTensorInfo(w)}let f=e.makeTensorInfo(l,"float32",p),d=e.makeTensorInfo(l,"float32",m),g=re({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}function SW(o,t,e){let r=b.sizeFromShape(o.shape),n=e.data.get(o.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,i=e.data.get(n.complexTensorInfos.imag.dataId).values;if(TW(r)){let a=Zh(s,i,r,t,e),c=[o.shape[0],o.shape[1]];if(t){let l=e.makeTensorInfo(c,"float32",a.real),u=e.makeTensorInfo(c,"float32",a.imag),p=e.makeTensorInfo([],"float32",b.createScalarValue(r,"float32")),m=Ce({inputs:{x:p},backend:e}),f=Sl.kernelFunc({inputs:{a:l,b:p},backend:e}),d=Sl.kernelFunc({inputs:{a:u,b:m},backend:e}),g=e.data.get(f.dataId).values,h=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:g,imag:h}}return a}else{let a=S.mergeRealAndImagArrays(s,i),c=kW(a,r,t);return S.splitRealAndImagArrays(c)}}function TW(o){return(o&o-1)===0}function Zh(o,t,e,r,n){if(e===1)return{real:o,imag:t};let s=S.mergeRealAndImagArrays(o,t),i=e/2,a=S.complexWithEvenIndex(s),c=a.real,l=a.imag,u=[c.length],p=n.makeTensorInfo(u,"float32",c),m=n.makeTensorInfo(u,"float32",l),f=re({inputs:{real:p,imag:m},backend:n}),d=S.complexWithOddIndex(s),g=d.real,h=d.imag,x=[g.length],C=n.makeTensorInfo(x,"float32",g),w=n.makeTensorInfo(x,"float32",h),I=re({inputs:{real:C,imag:w},backend:n}),$=Zh(c,l,i,r,n),N=$.real,E=$.imag,R=[N.length],F=n.makeTensorInfo(R,"float32",N),D=n.makeTensorInfo(R,"float32",E),_=re({inputs:{real:F,imag:D},backend:n}),O=Zh(g,h,i,r,n),M=O.real,B=O.imag,L=[M.length],G=n.makeTensorInfo(L,"float32",M),U=n.makeTensorInfo(L,"float32",B),V=re({inputs:{real:G,imag:U},backend:n}),z=S.exponents(e,r),q=[z.real.length],X=n.makeTensorInfo(q,"float32",z.real),Z=n.makeTensorInfo(q,"float32",z.imag),j=re({inputs:{real:X,imag:Z},backend:n}),J=aa({inputs:{a:j,b:V},backend:n}),Y=Bo({inputs:{a:_,b:J},backend:n}),ot=fl({inputs:{a:_,b:J},backend:n}),at=eo({inputs:{input:Y},backend:n}),pt=eo({inputs:{input:ot},backend:n}),lt=Wo({inputs:{input:Y},backend:n}),bt=Wo({inputs:{input:ot},backend:n}),yt=Vn({inputs:[at,pt],backend:n,attrs:{axis:0}}),Rt=Vn({inputs:[lt,bt],backend:n,attrs:{axis:0}}),Pt=n.data.get(yt.dataId).values,Zt=n.data.get(Rt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(I),n.disposeIntermediateTensorInfo(F),n.disposeIntermediateTensorInfo(D),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(G),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(V),n.disposeIntermediateTensorInfo(X),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(J),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(ot),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(lt),n.disposeIntermediateTensorInfo(pt),n.disposeIntermediateTensorInfo(bt),n.disposeIntermediateTensorInfo(yt),n.disposeIntermediateTensorInfo(Rt),{real:Pt,imag:Zt}}function kW(o,t,e){let r=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,i=0;for(let a=0;a<t;a++){let c=S.exponent(n*a,t,e),l=S.getComplexWithIndex(o,a);s+=l.real*c.real-l.imag*c.imag,i+=l.real*c.imag+l.imag*c.real}e&&(s/=t,i/=t),S.assignToTypedArray(r,s,i,n)}return r}function $W(o){let{inputs:t,backend:e}=o,{input:r}=t,n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=gt({inputs:{x:r},backend:e,attrs:{shape:[i,s]}}),c=ef(a,!1,e),l=gt({inputs:{x:c},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),l}var xk={kernelName:"FFT",backendName:"cpu",kernelFunc:$W};function Tl(o){let{backend:t,attrs:e}=o,{shape:r,value:n,dtype:s}=e,i=s||b.inferDtype(n),a=b.getArrayFromDType(i,b.sizeFromShape(r));return NW(a,n,i),t.makeTensorInfo(r,i,a)}var bk={kernelName:Ts,backendName:"cpu",kernelFunc:Tl};function NW(o,t,e){o.fill(t)}var yk={kernelName:ks,backendName:"cpu",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{image:r}=o,n=e,s=b.getTypedArrayFromDType(r.dtype,b.sizeFromShape(r.shape)),[i,a,c,l]=r.shape,u=n.data.get(r.dataId).values;for(let m=0;m<i;m++){let f=m*c*a*l;for(let d=0;d<a;d++){let g=d*(c*l);for(let h=0;h<c;h++){let x=h*l;for(let C=0;C<l;C++){let w=Math.round(c-h-1),I=f+g+x+C,$=u[I];if(w>=0&&w<c){let N=w*l,E=f+g+N+C;$=u[E]}s[I]=$}}}}return{dataId:n.write(s,r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}};function EW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=r,g=jh({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(i){let h=g;if(u==="NCHW"&&i.shape.length===1&&i.shape[0]!==1){let x=gt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=Bo({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=Bo({inputs:{a:g,b:i},backend:e});e.disposeIntermediateTensorInfo(h)}if(f){let h=g;if(u==="NCHW"&&f==="prelu"&&a.shape.length===1&&a.shape[0]!==1){let x=gt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=da(e,g,f,x,d),e.disposeIntermediateTensorInfo(x)}else g=da(e,g,f,a,d);e.disposeIntermediateTensorInfo(h)}return g}var Ck={kernelName:mn,backendName:"cpu",kernelFunc:EW};function RW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=r,g=Yh({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(i){let h=g;g=Bo({inputs:{a:g,b:i},backend:e}),e.disposeIntermediateTensorInfo(h)}if(f){let h=g;g=da(e,g,f,a,d),e.disposeIntermediateTensorInfo(h)}return g}var wk={kernelName:fn,backendName:"cpu",kernelFunc:RW};function AW(o){let{inputs:t,backend:e}=o,{params:r,indices:n}=t,s=b.sizeFromShape(r.shape),i=n.shape,a=i[i.length-1],[c,l,u,p]=S.prepareAndValidate(r,n);if(l===0)return e.makeTensorInfo(c,r.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(r),d=cp(m,f,r.dtype,l,a,u,p,r.shape,s);return e.makeTensorInfo(c,r.dtype,d.values)}var vk={kernelName:Es,backendName:"cpu",kernelFunc:AW};function FW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,indices:s}=t,{axis:i,batchDims:a}=r;W([n,s],"gatherV2");let c=b.parseAxisParam(i,n.shape)[0],l=e.data.get(s.dataId).values,u=n.shape[c];for(let I=0;I<l.length;++I){let $=l[I];b.assert($<=u-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${u-1}]`)}let p=a;a==null&&(p=0);let m=b.sizeFromShape(s.shape),f=S.segment_util.collectGatherOpShapeInfo(n,s,c,p),d=gt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=gt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),h=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),C=e.bufferSync(d),w=lp(C,x,h);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,w.dtype,w.values)}var Ik={kernelName:Ns,backendName:"cpu",kernelFunc:FW};function DW(o){let{inputs:t,backend:e}=o,{input:r}=t,n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=gt({inputs:{x:r},backend:e,attrs:{shape:[i,s]}}),c=ef(a,!0,e),l=gt({inputs:{x:c},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),l}var Sk={kernelName:Rs,backendName:"cpu",kernelFunc:DW};var _W=it(Or,o=>Number.isFinite(o)?1:0,"bool"),Tk={kernelName:Or,backendName:"cpu",kernelFunc:_W};var PW=it(Mr,o=>Math.abs(o)===1/0?1:0,"bool"),kk={kernelName:Mr,backendName:"cpu",kernelFunc:PW};var OW=it(Lr,o=>Number.isNaN(o)?1:0,"bool"),$k={kernelName:Lr,backendName:"cpu",kernelFunc:OW};function MW(o){let{backend:t,attrs:e}=o,{start:r,stop:n,num:s}=e,i=up(r,n,s);return t.makeTensorInfo([i.length],"float32",i)}var Nk={kernelName:Ds,backendName:"cpu",kernelFunc:MW};var LW=it(Wr,o=>Math.log1p(o)),Ek={kernelName:Wr,backendName:"cpu",kernelFunc:LW};var BW=ht((o,t)=>o&&t),VW=wt(Gr,BW,null,"bool"),Rk={kernelName:Gr,backendName:"cpu",kernelFunc:VW};var WW=it(Ur,o=>o?0:1,"bool"),Ak={kernelName:Ur,backendName:"cpu",kernelFunc:WW};var GW=ht((o,t)=>o||t),UW=wt(zr,GW,null,"bool"),Fk={kernelName:zr,backendName:"cpu",kernelFunc:UW};function zW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:c}=r;W(n,"LRN");let l=n.shape[3],u=l-1,p=e.data.get(n.dataId).values,m=b.sizeFromShape(n.shape),f=new Float32Array(m);function d(g){let h=g%l,x=g-h+Math.max(0,h-s),C=g-h+Math.min(h+s,u),w=0;for(;x<=C;x++){let I=p[x];w+=I*I}return w}for(let g=0;g<m;g++){let h=d(g),x=p[g]*Math.pow(i+a*h,-c);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var Dk={kernelName:"LRN",backendName:"cpu",kernelFunc:zW};function HW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:c,alpha:l,beta:u}=r;W(i,"LRNGrad");let p=b.sizeFromShape(i.shape),m=i.shape[3],f=e.data.get(i.dataId).values,d=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,h=new Float32Array(p),x=p;for(let C=0;C<x;C++){let w=C%m,I=C-w+Math.max(0,w-a),$=C-w+Math.min(m,w+a+1),N=0;for(let E=I;E<$;E++)N+=Math.pow(d[E],2);N=l*N+c;for(let E=I;E<$;E++){let R=-2*l*u*d[E]*g[C]/N;C===E&&(R+=Math.pow(N,-u)),R*=f[C],h[E]+=R}}return e.makeTensorInfo(i.shape,n.dtype,h)}var _k={kernelName:Ac,backendName:"cpu",kernelFunc:HW};function Qh(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{reductionIndices:s,keepDims:i}=r,a=e,c=n.shape,l=c.length,u=b.parseAxisParam(s,c),p=u,m=S.getAxesPermutation(p,l),f=a.data.get(n.dataId).values;if(m!=null){let I=new Array(l);for(let $=0;$<I.length;$++)I[$]=c[m[$]];f=uc(f,c,n.dtype,m,I),p=S.getInnerMostAxes(p.length,l),c=I}W(n,"max"),S.assertAxesAreInnerMostDims("max",p,l);let[d,g]=S.computeOutAndReduceShapes(c,p),h=b.sizeFromShape(g),x=pp(f,h,d,n.dtype),C=a.write(x,d,n.dtype),w=d;return i&&(w=S.expandShapeToKeepDim(d,u)),{dataId:C,shape:w,dtype:n.dtype}}var Pk={kernelName:"Max",backendName:"cpu",kernelFunc:Qh};function KW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t;W(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:c}=r,l=1;b.assert(S.eitherStridesOrDilationsAreOne(i,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${l}'`);let u=S.computePool2DInfo(n.shape,s,i,l,a,c),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=Ce({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=b.computeStrides(n.shape),d=wc(m,n.shape,n.dtype,f,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var Ok={kernelName:Ps,backendName:"cpu",kernelFunc:KW};function qW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:c,dataFormat:l}=r;W(n,"maxPool3d");let u=S.computePool3DInfo(n.shape,s,i,1,a,c,l),p=e.data.get(n.dataId).values,m=tf(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var Mk={kernelName:Os,backendName:"cpu",kernelFunc:qW};function XW(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:c,dimRoundingMode:l}=r;W([n,s],"maxPool3DGrad");let u=S.computePool3DInfo(s.shape,i,a,1,c,l),p=e.bufferSync(s),m=FT(p,u),f=u.strideDepth,d=u.strideHeight,g=u.strideWidth,h=u.dilationDepth,x=u.dilationHeight,C=u.dilationWidth,w=u.effectiveFilterDepth,I=u.effectiveFilterHeight,$=u.effectiveFilterWidth,N=w-1-u.padInfo.front,E=$-1-u.padInfo.left,R=I-1-u.padInfo.top,F=et(s.shape,"float32"),D=e.bufferSync(n);for(let _=0;_<u.batchSize;++_)for(let O=0;O<u.inChannels;++O)for(let M=0;M<u.inDepth;++M)for(let B=0;B<u.inHeight;++B)for(let L=0;L<u.inWidth;++L){let G=M-N,U=B-R,V=L-E,z=0;for(let q=0;q<w;q+=h){let X=(G+q)/f;if(!(X<0||X>=u.outDepth||Math.floor(X)!==X))for(let Z=0;Z<I;Z+=x){let j=(U+Z)/d;if(!(j<0||j>=u.outHeight||Math.floor(j)!==j))for(let J=0;J<$;J+=C){let Y=(V+J)/g;if(Y<0||Y>=u.outWidth||Math.floor(Y)!==Y)continue;let ot=w*I*$-1-m.get(_,X,j,Y,O),at=q*I*$+Z*$+J,pt=ot===at?1:0;if(pt===0)continue;let lt=D.get(_,X,j,Y,O);z+=lt*pt}}}F.set(z,_,M,B,L,O)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var Lk={kernelName:Dc,backendName:"cpu",kernelFunc:XW};function jW(o){let{inputs:t,backend:e,attrs:r}=o,{dy:n,input:s,output:i}=t,a=s;W([s,i],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=r,m=S.computePool2DInfo(a.shape,c,l,1,u,p),f=e.data.get(a.dataId).values,d=et(m.outShape,a.dtype,Jm(f,a.shape,a.dtype,m).values),g=m.strideHeight,h=m.strideWidth,x=m.dilationHeight,C=m.dilationWidth,w=m.effectiveFilterHeight,I=m.effectiveFilterWidth,$=I-1-m.padInfo.left,N=w-1-m.padInfo.top,E=et(a.shape,"float32"),R=e.data.get(n.dataId).values,F=et(n.shape,"float32",R);for(let D=0;D<m.batchSize;++D)for(let _=0;_<m.inChannels;++_)for(let O=0;O<m.inHeight;++O)for(let M=0;M<m.inWidth;++M){let B=O-N,L=M-$,G=0;for(let U=0;U<w;U+=x){let V=(B+U)/g;if(!(V<0||V>=m.outHeight||Math.floor(V)!==V))for(let z=0;z<I;z+=C){let q=(L+z)/h;if(q<0||q>=m.outWidth||Math.floor(q)!==q)continue;let X=w*I-1-d.get(D,V,q,_),Z=U*I+z,j=X===Z?1:0;if(j===0)continue;let J=F.get(D,V,q,_);G+=J*j}}E.set(G,D,O,M,_)}return e.makeTensorInfo(E.shape,E.dtype,E.values)}var Bk={kernelName:Fc,backendName:"cpu",kernelFunc:jW};function Vk(o,t,e,r,n){let s=b.computeStrides(t),i=wc(o,t,e,s,n,"max"),a=Jm(o,t,e,n,!0,r);return[i.values,a.values]}var Wk={kernelName:Ms,backendName:"cpu",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{x:r}=o,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,c=e;W(r,"MaxPoolWithArgmax");let l=c.data.get(r.dataId).values,u=S.computePool2DInfo(r.shape,n,s,[1,1],i),[p,m]=Vk(l,r.shape,r.dtype,a,u),f=c.write(p,u.outShape,r.dtype),d=c.write(m,u.outShape,r.dtype);return[{dataId:f,shape:u.outShape,dtype:r.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};function YW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r,a=b.parseAxisParam(s,n.shape),l=S.computeOutAndReduceShapes(n.shape,a)[1],u=b.sizeFromShape(l),p=[],m=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(m);let f=oo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(f);let d=Il({inputs:{a:f,b:m},backend:e});p.push(d);let g=ur({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:i}});return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),g}var Gk={kernelName:Ls,backendName:"cpu",kernelFunc:YW};function ZW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{axis:s,keepDims:i}=r;W(n,"min");let a=b.parseAxisParam(s,n.shape),c=a,l=S.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=S.getInnerMostAxes(c.length,n.shape.length)),S.assertAxesAreInnerMostDims("min",c,u.shape.length);let[p,m]=S.computeOutAndReduceShapes(u.shape,c),f=b.sizeFromShape(m),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let C=x*f,w=g[C];for(let I=0;I<f;++I){let $=g[C+I];(Number.isNaN($)||$<w)&&(w=$)}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(i){let x=S.expandShapeToKeepDim(p,a),C=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),C}return h}var Uk={kernelName:"Min",backendName:"cpu",kernelFunc:ZW};function QW(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{paddings:s,mode:i}=r;W(n,"mirrorPad");let a=s.map((w,I)=>w[0]+n.shape[I]+w[1]),c=s.map(w=>w[0]),l=s.map((w,I)=>w[0]+n.shape[I]),u=i==="reflect"?0:1,p=e.data.get(n.dataId).values,m=n.shape.length,f=b.computeStrides(n.shape),d=b.sizeFromShape(a),g=a.length,h=b.computeStrides(a),x=b.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let I=b.indexToLoc(w,g,h);for(let N=0;N<g;N++)I[N]<c[N]?I[N]=c[N]*2-I[N]-u:I[N]>=l[N]&&(I[N]=(l[N]-1)*2-I[N]+u);I=I.map((N,E)=>N-c[E]);let $=b.locToIndex(I,m,f);x[w]=p[$]}return{dataId:e.write(x,a,n.dtype),shape:a,dtype:n.dtype}}var zk={kernelName:Bs,backendName:"cpu",kernelFunc:QW};var JW=ht(((o,t)=>{let e=o%t;return o<0&&t<0||o>=0&&t>=0?e:(e+t)%t})),t4=wt("Mod",JW),Hk={kernelName:"Mod",backendName:"cpu",kernelFunc:t4};var qk=cf(sd());function Jh(o){let{inputs:t,backend:e,attrs:r}=o,{logits:n}=t,{dim:s}=r,i=n.shape.length,a=s;if(a===-1&&(a=i-1),a!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${a}`);let c=b.parseAxisParam([a],n.shape),l=Qh({inputs:{x:n},backend:e,attrs:{reductionIndices:c,keepDims:!1}}),u=S.expandShapeToKeepDim(l.shape,c),p=gt({inputs:{x:l},backend:e,attrs:{shape:u}}),m=fl({inputs:{a:n,b:p},backend:e}),f=Qd({inputs:{x:m},backend:e}),d=ur({inputs:{x:f},backend:e,attrs:{axis:c,keepDims:!1}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=Il({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var Kk={kernelName:hi,backendName:"cpu",kernelFunc:Jh};function e4(o){let{inputs:t,backend:e,attrs:r}=o,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=r;W(n,"multinomial");let c=a?n:Jh({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=c.shape[0],u=c.shape[1],p=e.data.get(c.dataId).values,m=[l,s],f=b.makeZerosTypedArray(b.sizeFromShape(m),"int32");for(let d=0;d<l;++d){let g=d*u,h=new Float32Array(u-1);h[0]=p[g];for(let w=1;w<h.length;++w)h[w]=h[w-1]+p[g+w];let x=qk.alea(i.toString()),C=d*s;for(let w=0;w<s;++w){let I=x();f[C+w]=h.length;for(let $=0;$<h.length;$++)if(I<h[$]){f[C+w]=$;break}}}return a||e.disposeIntermediateTensorInfo(c),e.makeTensorInfo(m,"int32",f)}var Xk={kernelName:Ws,backendName:"cpu",kernelFunc:e4};var o4=ue.nonMaxSuppressionV3Impl;function r4(o){let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c}=r;W(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=o4(l,u,i,a,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var jk={kernelName:Gs,backendName:"cpu",kernelFunc:r4};var n4=ue.nonMaxSuppressionV4Impl;function s4(o){let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c,padToMaxOutputSize:l}=r;W(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=n4(u,p,i,a,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Yk={kernelName:Us,backendName:"cpu",kernelFunc:s4};var i4=ue.nonMaxSuppressionV5Impl;function a4(o){let{inputs:t,backend:e,attrs:r}=o,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:c,softNmsSigma:l}=r;W(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,m=i,f=a,d=c,g=l,{selectedIndices:h,selectedScores:x}=i4(u,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Zk={kernelName:zs,backendName:"cpu",kernelFunc:a4};function c4(o){let{inputs:t,backend:e,attrs:r}=o,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:c}=r;W(n,"oneHot");let l=b.sizeFromShape(n.shape),u=new Float32Array(l*i);u.fill(c);let p=e.data.get(n.dataId).values;for(let m=0;m<l;++m)p[m]>=0&&p[m]<i&&(u[m*i+p[m]]=a);return e.makeTensorInfo([...n.shape,i],s,u)}var Qk={kernelName:Ks,backendName:"cpu",kernelFunc:c4};function kl(o){let{inputs:t,backend:e}=o,{x:r}=t;if(r.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(r.dtype==="complex64"){let n=eo({inputs:{input:r},backend:e}),s=kl({inputs:{x:n},backend:e}),i=Wo({inputs:{input:r},backend:e}),a=kl({inputs:{x:i},backend:e}),c=re({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),c}else return Tl({backend:e,attrs:{shape:r.shape,value:0,dtype:r.dtype}})}var Jk={kernelName:Fi,backendName:"cpu",kernelFunc:kl};function t$(o){let{inputs:t,backend:e}=o,{x:r}=t;if(r.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(r.dtype==="complex64"){let n=eo({inputs:{input:r},backend:e}),s=t$({inputs:{x:n},backend:e}),i=Wo({inputs:{input:r},backend:e}),a=kl({inputs:{x:i},backend:e}),c=re({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),c}else return Tl({backend:e,attrs:{shape:r.shape,value:1,dtype:r.dtype}})}var e$={kernelName:Hs,backendName:"cpu",kernelFunc:t$};function tg(o){let{inputs:t,backend:e,attrs:r}=o,{axis:n}=r;if(t.length===1)return vc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],c=t.map(u=>{let p=vc({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),l=Vn({inputs:c,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var o$={kernelName:qs,backendName:"cpu",kernelFunc:tg};function l4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{paddings:s,constantValue:i}=r;W(n,"pad");let a=s.map((C,w)=>C[0]+n.shape[w]+C[1]),c=s.map(C=>C[0]),l=e.data.get(n.dataId).values,u=b.sizeFromShape(n.shape),p=n.shape.length,m=b.computeStrides(n.shape),f=b.sizeFromShape(a),d=a.length,g=b.computeStrides(a),h=b.getTypedArrayFromDType(n.dtype,f);i!==0&&h.fill(i);for(let C=0;C<u;C++){let I=b.indexToLoc(C,p,m).map((N,E)=>N+c[E]),$=b.locToIndex(I,d,g);h[$]=l[C]}return{dataId:e.write(h,a,n.dtype),shape:a,dtype:n.dtype}}var of={kernelName:Xs,backendName:"cpu",kernelFunc:l4};var u4=ht((o,t)=>Math.pow(o,t)),p4=wt("Pow",u4),r$={kernelName:"Pow",backendName:"cpu",kernelFunc:p4};function m4(o){let{inputs:t,backend:e,attrs:r}=o,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=r,c=n.map(x=>e.data.get(x.dataId).values),l=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,[m,f,d]=mp(c,l,u,s.shape,s.dtype,p,i.shape,a),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var n$={kernelName:Qs,backendName:"cpu",kernelFunc:m4};function f4(o){let{inputs:t,backend:e}=o,{starts:r,limits:n,deltas:s}=t,i=e.data.get(r.dataId).values,a=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=fp(i,r.shape,r.dtype,a,n.shape,c,s.shape),p=e.makeTensorInfo([l.length],"int32",l),m=e.makeTensorInfo([u.length],r.dtype,u);return[p,m]}var s$={kernelName:Js,backendName:"cpu",kernelFunc:f4};function d4(o){let{inputs:t,backend:e,attrs:r}=o,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:c}=r,l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,m=a.map(h=>e.data.get(h.dataId).values),f=a.map(h=>h.shape),[d,g]=dp(l,n.shape,u,s.shape,s.dtype,p,i.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var i$={kernelName:ti,backendName:"cpu",kernelFunc:d4};function h4(o){let{backend:t,attrs:e}=o,{start:r,stop:n,dtype:s,step:i}=e,a=hp(r,n,i,s);return t.makeTensorInfo([a.length],s,a)}var a$={kernelName:ei,backendName:"cpu",kernelFunc:h4};var g4=it(jr,o=>1/o),c$={kernelName:jr,backendName:"cpu",kernelFunc:g4};function x4(o){let{inputs:t,backend:e,attrs:r}=o,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=r;W(n,"resizeBilinear");let c=b.computeStrides(n.shape),[l,u]=a,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(b.sizeFromShape([p,l,u,d])),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],C=[s&&l>1?l-1:l,s&&u>1?u-1:u],w=0,I=x[0]/C[0],$=x[1]/C[1];for(let N=0;N<p;N++)for(let E=0;E<l;E++){let R;i?R=I*(E+.5)-.5:R=I*E;let F=Math.max(0,Math.floor(R)),D=R-F,_=Math.min(m-1,Math.ceil(R)),O=N*c[0]+F*c[1],M=N*c[0]+_*c[1];for(let B=0;B<u;B++){let L;i?L=$*(B+.5)-.5:L=$*B;let G=Math.max(0,Math.floor(L)),U=L-G,V=Math.min(f-1,Math.ceil(L)),z=O+G*c[2],q=M+G*c[2],X=O+V*c[2],Z=M+V*c[2];for(let j=0;j<d;j++){let J=g[z+j],Y=g[q+j],ot=g[X+j],at=g[Z+j],pt=J+(ot-J)*U,lt=Y+(at-Y)*U,bt=pt+(lt-pt)*D;h[w++]=bt}}}return e.makeTensorInfo([p,l,u,d],"float32",h)}var l$={kernelName:si,backendName:"cpu",kernelFunc:x4};function b4(o){let{inputs:t,backend:e,attrs:r}=o,{images:n,dy:s}=t,{alignCorners:i}=r;W([s,n],"resizeBilinearGrad");let a=b.computeStrides(n.shape),[c,l,u,p]=n.shape,[,m,f]=s.shape,d=new Float32Array(c*l*u*p),g=[i&&m>1?l-1:l,i&&f>1?u-1:u],h=[i&&m>1?m-1:m,i&&f>1?f-1:f],x=g[0]/h[0],C=g[1]/h[1],w=e.data.get(s.dataId).values,I=0;for(let $=0;$<c;$++){let N=$*a[0];for(let E=0;E<m;E++){let R=E*x,F=Math.floor(R),D=Math.min(Math.ceil(R),l-1),_=N+F*a[1],O=N+D*a[1],M=R-F,B=1-M;for(let L=0;L<f;L++){let G=L*C,U=Math.floor(G),V=Math.min(Math.ceil(G),u-1),z=G-U,q=1-z,X=_+U*a[2],Z=_+V*a[2],j=O+U*a[2],J=O+V*a[2],Y=B*q,ot=B*z,at=M*q,pt=M*z;for(let lt=0;lt<p;lt++){let bt=w[I++];d[X+lt]+=bt*Y,d[Z+lt]+=bt*ot,d[j+lt]+=bt*at,d[J+lt]+=bt*pt}}}}return e.makeTensorInfo([c,u,l,p],"float32",d)}var u$={kernelName:Pc,backendName:"cpu",kernelFunc:b4};function y4(o){let{inputs:t,backend:e,attrs:r}=o,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=r;W(n,"resizeNearestNeighbor");let c=b.computeStrides(n.shape),[l,u]=a,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(p*l*u*d),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],C=[s&&l>1?l-1:l,s&&u>1?u-1:u],w=x[0]/C[0],I=x[1]/C[1],$=0;for(let N=0;N<p;N++){let E=N*c[0];for(let R=0;R<l;R++){let F=i?w*(R+.5):w*R,D=Math.min(m-1,s?Math.round(F):Math.floor(F));i&&(D=Math.max(0,D));let _=E+D*c[1];for(let O=0;O<u;O++){let M=i?I*(O+.5):I*O,B=Math.min(f-1,s?Math.round(M):Math.floor(M));i&&(B=Math.max(0,B));let L=_+B*c[2];for(let G=0;G<d;G++){let U=g[L+G];h[$++]=U}}}}return e.makeTensorInfo([p,l,u,d],n.dtype,h)}var p$={kernelName:ni,backendName:"cpu",kernelFunc:y4};function C4(o){let{inputs:t,backend:e,attrs:r}=o,{images:n,dy:s}=t,{alignCorners:i}=r;W([s,n],"resizeNearestNeighborGrad");let a=b.computeStrides(n.shape),c=b.computeStrides(s.shape),[l,u,p,m]=n.shape,[,f,d]=s.shape,g=new Float32Array(l*u*p*m),h=e.data.get(s.dataId).values,x=[i&&f>1?u-1:u,i&&d>1?p-1:p],C=[i&&f>1?f-1:f,i&&d>1?d-1:d],w=x[0]/C[0],I=x[1]/C[1],$=1/w,N=1/I,E=Math.ceil($)*2+2,R=Math.ceil(N)*2+2;for(let F=0;F<l;F++){let D=F*a[0];for(let _=0;_<u;_++){let O=D+_*a[1],M=Math.floor(_*$),B=Math.floor(M-E/2);for(let L=0;L<p;L++){let G=O+L*a[2],U=Math.floor(L*N),V=Math.floor(U-R/2);for(let z=0;z<m;z++){let q=0;for(let X=0;X<E;X++){let Z=X+B;if(Z<0||Z>=f)continue;let j=D+Z*c[1],J=Z*w,Y=Math.min(u-1,i?Math.round(J):Math.floor(J));if(_===Y)for(let ot=0;ot<R;ot++){let at=ot+V;if(at<0||at>=d)continue;let pt=j+at*c[2],lt=at*I,bt=Math.min(p-1,i?Math.round(lt):Math.floor(lt));L===bt&&(q+=h[pt+z])}}g[G+z]=q}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var m$={kernelName:_c,backendName:"cpu",kernelFunc:C4};function w4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{dims:s}=r;W(n,"reverse");let i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return Ce({inputs:{x:n},backend:e});let c=new vt(n.shape,n.dtype),l=e.bufferSync(n);for(let u=0;u<c.size;u++){let p=c.indexToLoc(u),m=p.slice();a.forEach(f=>m[f]=n.shape[f]-1-m[f]),c.set(l.get(...m),...p)}return e.makeTensorInfo(c.shape,c.dtype,c.values)}var f$={kernelName:ii,backendName:"cpu",kernelFunc:w4};var d$={kernelName:Di,backendName:"cpu",kernelFunc:({inputs:o,attrs:t,backend:e})=>{let{image:r}=o,{radians:n,fillValue:s,center:i}=t,a=e,c=b.getTypedArrayFromDType(r.dtype,b.sizeFromShape(r.shape)),[l,u,p,m]=r.shape,[f,d]=S.getImageCenter(i,u,p),g=255,h=Math.sin(n),x=Math.cos(n),C=a.data.get(r.dataId).values;for(let I=0;I<l;I++){let $=I*p*u*m;for(let N=0;N<u;N++){let E=N*(p*m);for(let R=0;R<p;R++){let F=R*m;for(let D=0;D<m;D++){let _=[l,N,R,D],O=_[2],M=_[1],B=(O-f)*x-(M-d)*h,L=(O-f)*h+(M-d)*x;B=Math.round(B+f),L=Math.round(L+d);let G=s;if(typeof s!="number"&&(D===3?G=g:G=s[D]),B>=0&&B<p&&L>=0&&L<u){let V=L*(p*m),z=B*m,q=$+V+z+D;G=C[q]}let U=$+E+F+D;c[U]=G}}}}return{dataId:a.write(c,r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}};var v4=it(Qr,o=>{let t=Math.floor(o);return o-t<.5?Math.floor(o):o-t>.5?Math.ceil(o):t%2===0?t:t+1}),h$={kernelName:Qr,backendName:"cpu",kernelFunc:v4};function I4(o){let{inputs:t,backend:e,attrs:r}=o,{indices:n,updates:s}=t,{shape:i}=r,{sliceRank:a,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=S.calculateShapes(s,n,i),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),g=go(f,d,i,p,l,c,a,u,0,m);return e.makeTensorInfo(i,g.dtype,g.values)}var g$={kernelName:ai,backendName:"cpu",kernelFunc:I4};function S4(o,t){let e=0,r=o.length,n=0;for(;e<r;)n=Math.floor((e+r)/2),o[n]<t?e=n+1:r=n;return r}function T4(o,t){let e=0,r=o.length,n=0;for(;e<r;)n=Math.floor((e+r)/2),o[n]<=t?e=n+1:r=n;return r}function x$(o,t,e,r,n,s){let i=b.getArrayFromDType("int32",e*n);for(let a=0;a<e;++a){let c=o.slice(a*r,(a+1)*r),l=a*n;for(let u=0;u<n;++u)i[l+u]=s==="left"?S4(c,t[u+l]):T4(c,t[u+l])}return i}function k4(o){let{inputs:t,backend:e,attrs:r}=o,{sortedSequence:n,values:s}=t,{side:i}=r,a=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=x$(a,c,n.shape[0],n.shape[1],s.shape[1],i);return e.makeTensorInfo(s.shape,"int32",l)}var b$={kernelName:li,backendName:"cpu",kernelFunc:k4};function $4(o){let{inputs:t,backend:e}=o,{condition:r,t:n,e:s}=t;W([r,n,s],"select");let i=r.shape.length,a=e.data.get(r.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=jt(n.dtype,s.dtype),p=b.makeZerosTypedArray(b.sizeFromShape(n.shape),u),m=0,f=i===0||i>1||n.shape.length===1?1:b.sizeFromShape(n.shape.slice(1));for(let d=0;d<a.length;d++)for(let g=0;g<f;g++)a[d]===1?p[m++]=c[d]:p[m++]=l[d];return e.makeTensorInfo(n.shape,u,p)}var y$={kernelName:ui,backendName:"cpu",kernelFunc:$4};var N4=S.SELU_SCALEALPHA,E4=S.SELU_SCALE,R4=it(tn,o=>o>=0?E4*o:N4*(Math.exp(o)-1)),C$={kernelName:tn,backendName:"cpu",kernelFunc:R4};var A4=it(on,o=>o<0?-1:o>0?1:0),w$={kernelName:on,backendName:"cpu",kernelFunc:A4};var F4=it("Sin",o=>Math.sin(o)),v$={kernelName:"Sin",backendName:"cpu",kernelFunc:F4};var D4=it(en,o=>Math.sinh(o)),I$={kernelName:en,backendName:"cpu",kernelFunc:D4};var _4=11920928955078125e-23,S$=Math.log(_4)+2,P4=it(nn,o=>{let t=o>-S$,e=o<S$,r=Math.exp(o),n;return e?n=r:t?n=o:n=Math.log(1+r),n}),T$={kernelName:nn,backendName:"cpu",kernelFunc:P4};function O4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{blockShape:s,paddings:i}=r;W([n],"spaceToBatchND");let a=b.sizeFromShape(s),c=[[0,0]];c.push(...i);for(let N=1+s.length;N<n.shape.length;++N)c.push([0,0]);let l=of.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),u=S.getReshaped(l.shape,s,a,!1),p=S.getPermuted(u.length,s.length,!1),m=S.getReshapedPermuted(l.shape,s,a,!1),g=gt({inputs:{x:l},backend:e,attrs:{shape:u}}),C=Vt({inputs:{x:g},backend:e,attrs:{perm:p}}),$=gt({inputs:{x:C},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(C),$}var k$={kernelName:fi,backendName:"cpu",kernelFunc:O4};function M4(o){let{inputs:t,backend:e}=o,{indices:r,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(r.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${r.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.data.get(r.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=e.data.get(i.dataId).values[0],[p,m,f,d,g]=gp(a,r.shape,r.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,r.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],r.dtype,new Int32Array(g))]}var $$={kernelName:gi,backendName:"cpu",kernelFunc:M4};function L4(o){let{inputs:t,backend:e}=o,{inputIndices:r,inputShape:n,newShape:s}=t;if(r.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${r.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.data.get(n.dataId).values),a=e.data.get(r.dataId).values,c=Array.from(e.data.get(s.dataId).values),[l,u,p]=xp(a,r.shape,r.dtype,i,c);return[e.makeTensorInfo(u,r.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var N$={kernelName:xi,backendName:"cpu",kernelFunc:L4};function B4(o){let{inputs:t,backend:e}=o,{data:r,indices:n,segmentIds:s}=t;if(r.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(r.dataId).values,a=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=pc(i,r.shape,r.dtype,a,c,!0);return e.makeTensorInfo(u,r.dtype,l)}var E$={kernelName:bi,backendName:"cpu",kernelFunc:B4};function V4(o){let{inputs:t,backend:e}=o,{data:r,indices:n,segmentIds:s}=t;if(r.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(r.dataId).values,a=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=pc(i,r.shape,r.dtype,a,c);return e.makeTensorInfo(u,r.dtype,l)}var R$={kernelName:yi,backendName:"cpu",kernelFunc:V4};function W4(o){let{inputs:t,backend:e,attrs:r}=o,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=r,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=S.calculateShapes(s,n,a),f=!1,d=e.bufferSync(n),g;switch(s.dtype){case"bool":{let h=e.bufferSync(s),x=!!e.data.get(i.dataId).values[0];g=go(d,h,a,m,u,l,c,p,x,f);break}case"float32":{let h=e.bufferSync(s),x=e.data.get(i.dataId).values[0];g=go(d,h,a,m,u,l,c,p,x,f);break}case"int32":{let h=e.bufferSync(s),x=e.data.get(i.dataId).values[0];g=go(d,h,a,m,u,l,c,p,x,f);break}case"string":{let h=e.bufferSync(s),x=b.decodeString(e.data.get(i.dataId).values[0]);g=go(d,h,a,m,u,l,c,p,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(a,g.dtype,g.values)}var A$={kernelName:Ci,backendName:"cpu",kernelFunc:W4};function G4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{numOrSizeSplits:s,axis:i}=r,a=b.parseAxisParam(i,n.shape)[0],c=S.prepareSplitSize(n,s,a),l=new Array(n.shape.length).fill(0),u=n.shape.slice();return c.map(p=>{let m=[...u];m[a]=p;let f=no({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[a]+=p,f})}var F$={kernelName:di,backendName:"cpu",kernelFunc:G4};var D$={kernelName:Oc,backendName:"cpu",kernelFunc:({inputs:o,backend:t})=>{let{x:e}=o,r=t;W(e,"square");let n=r.data.get(e.dataId).values,s=new Float32Array(n.length);for(let a=0;a<n.length;++a){let c=n[a];s[a]=c*c}return{dataId:r.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var U4=it(un,(o,t)=>{let e=t;return isNaN(o)?NaN:o>0?1:e.alpha}),_$={kernelName:un,backendName:"cpu",kernelFunc:U4};function z4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{begin:s,end:i,strides:a,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=r;W(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:C,end:w,strides:I}=oe.sliceInfo(n.shape,s,i,a,c,l,u,p,m),$;if(g)$=gt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let N=oe.computeOutShape(C,w,I),E=no({inputs:{x:n},backend:e,attrs:{begin:C,size:N}});$=gt({inputs:{x:E},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(E)}else{let N=e.bufferSync(n),E=bp(f,N,I,C);$=e.makeTensorInfo(d,E.dtype,E.values)}return $}var P$={kernelName:wi,backendName:"cpu",kernelFunc:z4};function H4(o){let{inputs:t,backend:e,attrs:r}=o,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:c,preserveShortSequences:l}=r,{data:u,dataSplits:p}=t,m=e.data.get(u.dataId).values,f=e.data.get(p.dataId).values,[d,g]=yp(m,f,n,s,i,a,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var O$={kernelName:vi,backendName:"cpu",kernelFunc:H4};function K4(o){let{inputs:t,backend:e,attrs:r}=o,{skipEmpty:n}=r,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.data.get(s.dataId).values,c=e.data.get(i.dataId).values[0],[l,u,p]=Cp(a,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var M$={kernelName:Ii,backendName:"cpu",kernelFunc:K4};function q4(o){let{inputs:t,backend:e,attrs:r}=o,{numBuckets:n}=r,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.data.get(s.dataId).values,a=wp(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var L$={kernelName:Si,backendName:"cpu",kernelFunc:q4};var X4=it("Tan",o=>Math.tan(o)),B$={kernelName:"Tan",backendName:"cpu",kernelFunc:X4};var j4=it(ln,o=>Math.tanh(o)),V$={kernelName:ln,backendName:"cpu",kernelFunc:j4};function Y4(o){let{inputs:t,backend:e}=o,{tensor:r,indices:n,updates:s}=t,{sliceRank:i,numUpdates:a,sliceSize:c,strides:l,outputSize:u}=S.calculateShapes(s,n,r.shape),p=!1,m=e.bufferSync(n),f=e.bufferSync(s),d=e.bufferSync(r),g=go(m,f,r.shape,u,c,a,i,l,d,p);return e.makeTensorInfo(r.shape,g.dtype,g.values)}var W$={kernelName:ci,backendName:"cpu",kernelFunc:Y4};function Z4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{reps:s}=r;W(n,"tile");let i=vp(e.bufferSync(n),s);return e.makeTensorInfo(i.shape,i.dtype,i.values)}var G$={kernelName:Xo,backendName:"cpu",kernelFunc:Z4};function Q4(o){let{inputs:t,backend:e,attrs:r}=o,{x:n}=t,{k:s,sorted:i}=r;W(n,"topk");let a=e.data.get(n.dataId).values,[c,l]=Ip(a,n.shape,n.dtype,s,i);return[e.makeTensorInfo(c.shape,c.dtype,c.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var U$={kernelName:$i,backendName:"cpu",kernelFunc:Q4};function J4(o){let{inputs:t,attrs:e,backend:r}=o,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:c,outputShape:l}=e,[u,p,m,f]=n.shape,[d,g]=l!=null?l:[p,m],h=[u,d,g,f],x=b.computeStrides(n.shape),C=x[0],w=x[1],I=x[2],$=b.computeStrides(h),N=$[0],E=$[1],R=$[2],F=b.getTypedArrayFromDType(n.dtype,b.sizeFromShape(h));F.fill(c);let D=r.data.get(n.dataId).values,_=r.data.get(s.dataId).values;for(let M=0;M<u;++M){let B=s.shape[0]===1?_:_.subarray(M*8,M*8+8);for(let L=0;L<d;++L)for(let G=0;G<g;++G)for(let U=0;U<f;++U){let V,z=B[6]*G+B[7]*L+1;if(z===0)continue;let q=(B[0]*G+B[1]*L+B[2])/z,X=(B[3]*G+B[4]*L+B[5])/z,Z=z$(q,m,a),j=z$(X,p,a);switch(i){case"nearest":V=nG(D,p,m,C,w,I,M,j,Z,U,c);break;case"bilinear":V=sG(D,p,m,C,w,I,M,j,Z,U,c);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}let J=M*N+L*E+G*R+U;F[J]=V}return r.makeTensorInfo(h,n.dtype,F)}return{dataId:r.write(F,h,n.dtype),shape:n.shape,dtype:n.dtype}}var H$={kernelName:Ni,backendName:"cpu",kernelFunc:J4};function z$(o,t,e){switch(e){case"reflect":return tG(o,t);case"wrap":return eG(o,t);case"nearest":return rG(o,t);default:return oG(o,t)}}function tG(o,t){let e=o;if(e<0)if(t<=1)e=0;else{let r=2*t;e<r&&(e=r*Math.trunc(-e/r)+e),e=e<-t?e+r:-e-1}else if(e>t-1)if(t<=1)e=0;else{let r=2*t;e-=r*Math.trunc(e/r),e>=t&&(e=r-e-1)}return b.clamp(0,e,t-1)}function eG(o,t){let e=o;if(e<0)if(t<=1)e=0;else{let r=t-1;e+=t*(Math.trunc(-e/r)+1)}else if(e>t-1)if(t<=1)e=0;else{let r=t-1;e-=t*Math.trunc(e/r)}return b.clamp(0,e,t-1)}function oG(o,t){return o}function rG(o,t){return b.clamp(0,o,t-1)}function $l(o,t,e,r,n,s,i,a,c,l,u){let p=i*r+a*n+c*s+l;return 0<=a&&a<t&&0<=c&&c<e?o[p]:u}function nG(o,t,e,r,n,s,i,a,c,l,u){let p=Math.round(a),m=Math.round(c);return $l(o,t,e,r,n,s,i,p,m,l,u)}function sG(o,t,e,r,n,s,i,a,c,l,u){let p=Math.floor(a),m=Math.floor(c),f=p+1,d=m+1,g=(d-c)*$l(o,t,e,r,n,s,i,p,m,l,u)+(c-m)*$l(o,t,e,r,n,s,i,p,d,l,u),h=(d-c)*$l(o,t,e,r,n,s,i,f,m,l,u)+(c-m)*$l(o,t,e,r,n,s,i,f,d,l,u);return(f-a)*g+(a-p)*h}function iG(o){let{inputs:t,attrs:e,backend:r}=o,{axis:n}=e,{x:s}=t;W(s,"unique");let i=r.data.get(s.dataId).values,{outputValues:a,outputShape:c,indices:l}=Sp(i,n,s.shape,s.dtype);return[r.makeTensorInfo(c,s.dtype,a),r.makeTensorInfo([l.length],"int32",l)]}var K$={kernelName:Ei,backendName:"cpu",kernelFunc:iG};function aG(o){let{inputs:t,backend:e,attrs:r}=o,{value:n}=t,{axis:s}=r;s<0&&(s+=n.shape.length);let i=n.shape.length,a=n.shape[s],c=new Array(i-1),l=0;for(let f=0;f<i;f++)f!==s&&(c[l++]=n.shape[f]);let u=new Array(i).fill(0),p=n.shape.slice();p[s]=1;let m=new Array(a);for(let f=0;f<m.length;f++){u[s]=f;let d=no({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});m[f]=gt({inputs:{x:d},backend:e,attrs:{shape:c}}),e.disposeIntermediateTensorInfo(d)}return m}var q$={kernelName:Ri,backendName:"cpu",kernelFunc:aG};function cG(o){let{inputs:t,backend:e,attrs:r}=o,{x:n,segmentIds:s}=t,{numSegments:i}=r;W(n,"unsortedSegmentSum");let a=n.shape.length,c=s.shape.length,l=[],u=[],p=a-c,m=s;for(let d=0;d<p;++d){let g=vc({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=g,u.push(g)}for(let d=0;d<i;++d){let g=b.createScalarValue(d,"int32"),h=e.makeTensorInfo([],"int32",g),x=Yd({inputs:{a:h,b:m},backend:e}),C=oo({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=aa({inputs:{a:C,b:n},backend:e}),I=ur({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});l.push(I),u.push(h),u.push(x),u.push(C),u.push(w),u.push(I)}let f=tg({inputs:l,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var X$={kernelName:Ai,backendName:"cpu",kernelFunc:cG};var lG=[yT,HC,CT,wT,YC,vT,IT,ST,TT,kT,$T,NT,ET,RT,AT,DT,_T,PT,OT,bT,MT,LT,BT,ZC,VT,jC,QC,WT,KC,GT,zT,HT,KT,qT,XT,jT,YT,ZT,QT,JT,tk,ek,ok,rk,nk,sk,ik,ak,ck,lk,uk,pk,fk,mT,dk,JC,hk,tw,gk,ew,xk,bk,yk,ow,rw,Ck,wk,vk,Ik,nw,sw,qC,Sk,UT,Tk,kk,$k,fT,iw,aw,Nk,cw,Ek,Rk,Ak,Fk,Dk,_k,Pk,lw,Ok,Mk,Lk,Bk,Wk,Gk,Uk,uw,zk,Hk,Xk,pw,mw,jk,Yk,Zk,fw,Qk,e$,o$,of,r$,dT,hw,n$,s$,i$,a$,XC,Sl,c$,hT,gT,xT,l$,u$,p$,m$,f$,d$,h$,Cw,g$,b$,y$,C$,vw,w$,v$,I$,Iw,Kk,T$,k$,$$,N$,E$,R$,A$,F$,Tw,D$,kw,$w,_$,P$,O$,M$,L$,Nw,mk,B$,V$,W$,G$,U$,H$,dw,K$,q$,X$,Jk];for(let o of lG)Aa(o);async function j$(o,t,e){let r=t.map(i=>{let a=i.shape.reduce((m,f)=>m*f,1),c=i.t==="c"?i.shape[3]:i.shape[2],l=new Int8Array(e,i.w,a),u=new Float32Array(e,i.s,c),p=new Float32Array(a);for(let m=0;m<a;m++)p[m]=l[m]*u[m%c];return{t:i.t,st:i.stride,W:o.tensor4d(p,i.shape),B:o.tensor1d(new Float32Array(e,i.b,c).slice())}}),n=r.pop(),s=o.reshape(n.W,[n.W.shape[2],n.W.shape[3]]);return{classify(i){return o.tidy(()=>{let a=o.expandDims(o.div(o.sub(o.cast(i,"float32"),128),128),0);for(let c of r)a=c.t==="c"?o.conv2d(a,c.W,c.st,"same"):o.depthwiseConv2d(a,c.W,c.st,"same"),a=o.clipByValue(o.add(a,c.B),0,6);return a=o.mean(a,[1,2]),o.softmax(o.add(o.matMul(a,s),n.B)).dataSync()})}}}var rf=null,Ic=null,Nl=null;async function uG(o,t,e){let r=t.reduce((a,c)=>a+c[1],0),n=new Uint8Array(r),s=0,i=0;for(let[a,c]of t){let l=await fetch(o+a);if(!l.ok)throw new Error("model "+l.status);if(l.body&&l.body.getReader){let u=l.body.getReader(),p=s;for(;;){let{done:m,value:f}=await u.read();if(m)break;n.set(f,p),p+=f.length,i+=f.length,e&&e(Math.min(1,i/r))}if(p-s!==c)throw new Error("model size")}else{let u=new Uint8Array(await l.arrayBuffer());if(u.length!==c)throw new Error("model size");n.set(u,s),i+=c,e&&e(i/r)}s+=c}return n.buffer}async function pG(o,t){if(!rf){if(Nl)return Nl;Nl=(async()=>{try{await Hl("webgl"),await Mf()}catch{await Hl("cpu")}Ic=await(await fetch(o+"food-v2.json")).json();let e=await uG(o,Ic.parts,t);rf=await j$(qu,Ic.layers,e),rf.classify(Me([192,192,3],"int32"))})();try{await Nl}catch(e){throw Nl=null,e}}}function mG(o){let t=Math.min(o.width,o.height),e=document.createElement("canvas");e.width=e.height=192;let r=e.getContext("2d");r.imageSmoothingQuality="high",r.drawImage(o,(o.width-t)/2,(o.height-t)/2,t,t,0,0,192,192);let n=r.getImageData(0,0,192,192).data,s=new Int32Array(36864*3);for(let i=0,a=0;i<n.length;i+=4)s[a++]=n[i],s[a++]=n[i+1],s[a++]=n[i+2];return qa(s,[192,192,3],"int32")}async function fG(o){let t=mG(o),e=Array.from(rf.classify(t));t.dispose(),e[0]=0;let r=e.map((i,a)=>a).sort((i,a)=>e[a]-e[i]).slice(0,16),n={},s=[];for(let i of r){let a=Ic.labels[i];if(!a)continue;let c=Ic.foods[i]||[];n[a]||(n[a]={label:a,p:0,foods:c,approx:Ic.approx.includes(i)},s.push(n[a])),n[a].p+=e[i],!n[a].foods.length&&c.length&&(n[a].foods=c)}return s.sort((i,a)=>a.p-i.p),s}window.MMFood={load:pG,classify:fG};})();
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/add_n.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/basic_lstm_cell.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/diag.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/multinomial.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/rand.js:
@tensorflow/tfjs-core/dist/ops/random_gamma.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/reverse_1d.js:
@tensorflow/tfjs-core/dist/ops/reverse_2d.js:
@tensorflow/tfjs-core/dist/ops/reverse_3d.js:
@tensorflow/tfjs-core/dist/ops/reverse_4d.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/where_async.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/loss_ops_utils.js:
@tensorflow/tfjs-core/dist/ops/losses/absolute_difference.js:
@tensorflow/tfjs-core/dist/ops/losses/huber_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/log_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/mean_squared_error.js:
@tensorflow/tfjs-core/dist/ops/losses/sigmoid_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/losses/softmax_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-cpu/dist/base.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fused_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/All.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Any.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-cpu/dist/utils/pool_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fft_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Min.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Select.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-cpu/dist/index.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/test_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/linspace.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/max_pool_with_argmax.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/tensor5d.js:
@tensorflow/tfjs-core/dist/ops/tensor6d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/boolean_mask.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/moving_average.js:
@tensorflow/tfjs-core/dist/ops/scatter_nd.js:
@tensorflow/tfjs-core/dist/ops/sparse_to_dense.js:
@tensorflow/tfjs-core/dist/ops/gather_nd.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/ops/confusion_matrix.js:
@tensorflow/tfjs-core/dist/math.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer_constructors.js:
@tensorflow/tfjs-core/dist/train.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/signal_ops_util.js:
@tensorflow/tfjs-core/dist/ops/in_top_k.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/ops/signal/hamming_window.js:
@tensorflow/tfjs-core/dist/ops/signal/hann_window.js:
@tensorflow/tfjs-core/dist/ops/signal/frame.js:
@tensorflow/tfjs-core/dist/ops/signal/stft.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Square.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-core/dist/ops/bitwise_and.js:
@tensorflow/tfjs-core/dist/ops/ensure_shape.js:
@tensorflow/tfjs-core/dist/ops/random_uniform_int.js:
@tensorflow/tfjs-core/dist/ops/image/rgb_to_grayscale.js:
@tensorflow/tfjs-core/dist/ops/string/static_regex_replace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Draw.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_args.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/meshgrid.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_mean.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/string/string_n_grams.js:
@tensorflow/tfjs-core/dist/ops/string/string_split.js:
@tensorflow/tfjs-core/dist/ops/string/string_to_hash_bucket_fast.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-cpu/dist/backend_cpu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/setdiff1d_async.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/search_sorted.js:
@tensorflow/tfjs-core/dist/ops/lower_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_gather.js:
@tensorflow/tfjs-core/dist/ops/ragged_tensor_to_tensor.js:
@tensorflow/tfjs-core/dist/ops/random_standard_normal.js:
@tensorflow/tfjs-core/dist/ops/tensor_scatter_update.js:
@tensorflow/tfjs-core/dist/ops/upper_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TensorScatterUpdate.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/ragged_range.js:
@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/version.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Round.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Step.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
