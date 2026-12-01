import{mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from"fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const V="#VALUE!",D="#DIV/0!",R="#REF!",N="#NAME?",A="#N/A",U="#NUM!",K="#CIRC!";
const E=c=>{throw{e:c}},isE=v=>v&&typeof v=="object"&&"e"in v;
const fin=x=>x>-1/0&&x<1/0?x:E(U);
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){let i=0,c;const nx=()=>{RX.lastIndex=i;c=RX.exec(s);i=RX.lastIndex};
const op=v=>c?.[5]==v;
const lv={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function P(p){let x=c,a;nx();
if(x[1]!==undefined)a=["l",+x[1]];
else if(x[2]!==undefined)a=["l",x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]!==undefined){let q=x[3].replaceAll("$","").split(":"),A=cc(q[0]),B;a=q.length<2?["r",A[0],A[1]]:(B=cc(q[1]),["g",Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])])}
else if(x[4]!==undefined){let w=x[4].toUpperCase();if(op("(")){nx();let z=[];if(!op(")")){z.push(P(1));for(;op(",");z.push(P(1)))nx()}nx();a=["f",w,z]}else a=w=="TRUE"||w=="FALSE"?["l",w=="TRUE"]:["x",w]}
else if(x[5]=="("){a=P(1);nx()}
else a=["n",x[5],P(6)];
for(;c&&c[5]!==undefined;){let o=c[5];if(o=="%")nx(),a=["p",a];else{if(!(lv[o]>=p))break;nx();a=["b",o,a,P(lv[o]+1)]}}return a}
nx();return P(1)}
function W(s){
let C=new Map();
for(let l of s.trim().split("\n")){let[f,d]=l.split("\t"),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,n:f,f:d[0]=="="};
if(x.f)x.a=ps(d.slice(1));else x.v=d[0]=="'"?d.slice(1):d=="TRUE"?true:d=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(d)?+d:d;
C.set(r*32+c,x)}
let Fs=[...C.values()].filter(x=>x.f);
function w(n,s){if(n[0]=="r"){let y=C.get(n[2]*32+n[1]);y?.f&&s.add(y);return}if(n[0]=="g"){for(let y of Fs)if(y.c>=n[1]&y.c<=n[3]&y.r>=n[2]&y.r<=n[4])s.add(y);return}for(let a of n)Array.isArray(a)&&w(a,s)}
for(let x of Fs){let s=new Set();w(x.a,s);x.d=[...s]}
let Y=new Set();
for(let x of Fs){let s=new Set([x]),q=[...x.d],h=0;for(;q.length;){let y=q.pop();if(y==x){h=1;break}s.has(y)||(s.add(y),q.push(...y.d))}if(h)Y.add(x)}
const g=(c,r)=>{let x=C.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(Y.has(x))E(K);if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}x.v??=0}if(isE(x.v))throw x.v;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nN=v=>{if(typeof v=="string"){let m=NT.exec(v);return m?+m[1]/(m[2]=="%"?100:1):E(V)}return+v};
const nT=v=>typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":v===0?"0":""+ +v.toPrecision(15);
const nB=v=>{if(typeof v=="string"){let u=v.toUpperCase();return u=="TRUE"?true:u=="FALSE"?false:E(V)}return!!v};
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const cp=(a,b)=>{if(a===null)a=rk(b)?rk(b)==1?"":false:0;if(b===null)b=rk(a)?rk(a)==1?"":false:0;let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]=="g"?n:n[0]=="r"?["g",n[1],n[2],n[1],n[2]]:null;
const cl=(q,t)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{o.push(g(c,r))}catch(e){if(t)throw e;o.push(e)}}return o};
const nm=a=>{let o=[];for(let x of a){let q=rc(x);for(let v of q?cl(q,1):[nN(ev(x))])typeof v=="number"&&o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||isE(x)||rk(x)!==rk(v))continue;let o=cp(x,v);if(!o&&!t)return k;if(t&&(t==1?o<=0:o>=0))f=k;else if(t)break;}return f};
const ia=(a,i)=>Math.trunc(nN(ev(a[i])));
const ag=(a,f)=>f(nm(a));
function sd(a,l){if(a.length<1|a.length>2)E(V);let t=nT(ev(a[0]));let n=a.length==2?ia(a,1):1;if(n<0)E(V);return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(a,k){if(a.length!=1)E(V);let n=nN(ev(a[0]));if((n=Math.floor(n))<61|n>2958465)E(U);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>ag(a,x=>fin(x.reduce((s,n)=>s+n,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,n)=>s+n,0)/x.length):E(D)),
MIN:a=>ag(a,x=>x.reduce((m,n)=>n<m?n:m,x[0]??0)),MAX:a=>ag(a,x=>x.reduce((m,n)=>n>m?n:m,x[0]??0)),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cl(q,0))n+=typeof v=="number";continue}let v;try{v=ev(x)}catch(e){continue}n+=typeof v=="number"|typeof v=="boolean"|(typeof v=="string"&&NT.test(v))}return n},
IF:a=>{if(a.length<2|a.length>3)E(V);let c=nB(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3|a.length>4)E(V);let v=ev(a[0]);if(v===null)E(A);let q=rc(a[1]);if(!q)E(V);let c=ia(a,2);if(c<1)E(V);if(c>q[3]-q[1]+1)E(R);let k=lk(v,cl(["g",q[1],q[2],q[1],q[4]],0),a.length==4?nB(ev(a[3])):1);return k<0?E(A):g(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2|a.length>3)E(V);let q=rc(a[0]);if(!q)E(V);let r=ia(a,1);let c=a.length==3?ia(a,2):1;if(a.length<3&q[2]==q[4]&q[3]>q[1]){c=r;r=1}if(r<1|c<1)E(V);if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)E(R);return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2|a.length>3)E(V);let v=ev(a[0]);if(v===null)E(A);let q=rc(a[1]);if(!q)E(V);let t=a.length==3?Math.sign(ia(a,2)):1;if(q[2]!=q[4]&q[1]!=q[3])E(A);let k=lk(v,cl(q,0),t);return k<0?E(A):k+1},
CONCAT:a=>{let s="";for(let x of a){let q=rc(x);for(let v of q?cl(q,1):[ev(x)])s+=nT(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)E(V);return nT(ev(a[0])).length},
DATE:a=>{if(a.length!=3)E(V);let p=[];for(let i=0;i<3;i++)p.push(ia(a,i));if(p[0]<1900|p[0]>9999)E(U);let t=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return t>=61&t<=2958465?t:E(U)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){if(o=="&")return nT(a)+nT(b);if(o[0]=="="|o[0]=="<"|o[0]==">"){let c=cp(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}let x=nN(a),y=nN(b);if(o=="/")return y==0?E(D):fin(x/y);if(o=="^"){if(x==0)return y==0?E(U):y<0?E(D):0;return fin(Math.pow(x,y))}return fin(o=="+"?x+y:o=="-"?x-y:x*y)}
function ev(n){let k=n[0];if(k=="l")return n[1];if(k=="r")return g(n[1],n[2]);if(k=="g"|k=="x")E(k=="g"?V:N);if(k=="n"){let v=ev(n[2]);return n[1]=="+"?v:-nN(v)}if(k=="p")return nN(ev(n[1]))/100;if(k=="f")return F[n[1]]?F[n[1]](n[2]):E(N);return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>typeof v=="number"?""+(v||0):typeof v=="string"?JSON.stringify(v):isE(v)?v.e:v?"TRUE":"FALSE";
return Fs.map(x=>{let v;try{v=g(x.c,x.r)}catch(e){v=e}return x.n+"\t"+fm(v)+"\n"}).join("")}
for(let d of rd(I)){let i=I+"/"+d,o=O+"/"+d;md(o,{recursive:true});wf(o+"/values.txt",W(rf(i+"/workbook.txt","utf8")))}
