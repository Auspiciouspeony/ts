import fs from'node:fs';
process.umask(18);
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',fl=Math.floor;
const _V='#VALUE!',_D='#DIV/0!',_R='#REF!',_A='#N/A',_U='#NUM!',_M='#NAME?',_C='#CIRC!';
const er=v=>typeof v=='string'&&v[0]==='#',EP2=Date.UTC(1899,11,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)(?![\w(])|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let m;
const N=v=>typeof v=='number'?v:v===null?0:er(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v),m?m[2]?+m[1]/100:+m[1]:_V);
const T=v=>typeof v=='string'?v:v===null?'':er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:er(v)?v:v===null?0:typeof v=='number'?v!==0:(m=v.toUpperCase(),m[0]==='T'?1:m[0]==='F'?0:_V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?typeof w=='number'?0:typeof w=='string'?'':!1:v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function parse(s){
 s=s.replaceAll('$','');
 const ts=[],rs=[];let i=0;
 TK.lastIndex=0;
 while(TK.lastIndex<s.length){const x=TK.exec(s);if(!x)break;ts.push(x)}
 const op=v=>ts[i]&&ts[i][5]===v;
 const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const[p,q=p]=t[3].split(':').map(at),R={c1:p[0],r1:p[1],c2:q[0],r2:q[1]};rs.push(R);return['g',R,p===q]}
  if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['m',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
  const e=cmp();return i++,e;
 };
 const un=()=>{let a=op('-')|op('+')?['n',ts[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a};
 const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
 return[cmp(),rs];
}
function wb(text){
 const cells=new Map(),rf=[];
 for(const line of text.trim().split('\n')){
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
  if(s[0]==='='){const y=parse(s.slice(1));x.a=y[0];x.g=y[1];rf.push([ref,c,r])}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cells.set(r*32+c,x);
 }
 const get=(c,r)=>{const x=cells.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(x.b|x.g.some(q=>c>=q.c1&&c<=q.c2&&r>=q.r1&&r<=q.r2))return _C;if(!('v'in x)){x.b=1;x.v=ev(x.a)??0;x.b=0}return x.v};
 const all=(q,e=q.c2)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=e;c++)o.push(get(c,r));return o};
 const RQ=a=>a[0]==='g'?a[1]:null;
 const nums=a=>{const o=[];for(const n of a){const q=RQ(n);for(const v of q?all(q):[N(ev(n))]){if(er(v))return v;if(typeof v=='number')o.push(v)}}return o};
 const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null|er(x)|rk(x)!==rk(v))continue;const o=ord(x,v);if(o*t<=0){if(t===0){if(o===0)return k}else f=k}else if(t)break}return f};
 const W=v=>er(v)?v:Math.trunc(v);
 const AG=(a,f)=>{const x=nums(a);return er(x)?x:f(x)};
 const ext=(x,h)=>{let m=x[0]||0;for(const y of x)if(h?y>m:y<m)m=y;return m};
 const side=(a,l)=>{const t=T(ev(a[0]));if(er(t))return t;const n=a.length===2?W(N(ev(a[1]))):1;if(er(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const part=(a,k)=>{let n=N(ev(a[0]));if(er(n))return n;const d=new Date(EP2+fl(n)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const F={
  SUM:a=>AG(a,x=>x.reduce((s,y)=>s+y,0)),
  AVERAGE:a=>AG(a,x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:_D),
  MIN:a=>AG(a,x=>ext(x,0)),
  MAX:a=>AG(a,x=>ext(x,1)),
  COUNT:a=>{let n=0;for(const x of a){const q=RQ(x);if(q){for(const v of all(q))if(typeof v=='number')n++}else{const v=ev(x);if(v!==null&&!er(N(v)))n++}}return n},
  IF:a=>{const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
  VLOOKUP:a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return _A;const q=RQ(a[1]);if(!q)return _V;const c=W(N(ev(a[2])));if(er(c))return c;const p=a.length===4?B(ev(a[3])):1;if(er(p))return p;if(c<1|c>q.c2-q.c1+1)return c<1?_V:_R;const k=look(v,all(q,q.c1),p?1:0);return k<0?_A:get(q.c1+c-1,q.r1+k)},
  INDEX:a=>{const q=RQ(a[0]);if(!q)return _V;let r=W(N(ev(a[1])));if(er(r))return r;let c=1;if(a.length===3){c=W(N(ev(a[2])));if(er(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1|c<1|r>q.r2-q.r1+1|c>q.c2-q.c1+1)return r<1|c<1?_V:_R;return get(q.c1+c-1,q.r1+r-1)},
  MATCH:a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return _A;const q=RQ(a[1]);if(!q)return _V;let t=1;if(a.length===3){t=W(N(ev(a[2])));if(er(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return _A;const k=look(v,all(q),t);return k<0?_A:k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=RQ(x);for(const v of q?all(q):[ev(x)]){const t=T(v);if(er(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),
  RIGHT:a=>side(a,0),
  LEN:a=>{const t=T(ev(a[0]));return er(t)?t:t.length},
  DATE:a=>{const p=a.map(x=>W(N(ev(x))));const e=p.find(er);if(e)return e;if(p[0]<1900|p[0]>9999)return _U;const t=p[0]*12+p[1]-1,yy=fl(t/12);return(Date.UTC(yy,t-yy*12,p[2])-EP2)/864e5},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)
 };
 function ev(n){
  const[k,a,b,c]=n;
  if(k==='l')return a;
  if(k==='g')return b?get(a.c1,a.r1):_V;
  if(k==='m')return a==='TRUE'?!0:a==='FALSE'?!1:_M;
  if(k==='n'){if(a==='+')return ev(b);const x=N(ev(b));return er(x)?x:x===0?0:-x}
  if(k==='p'){const x=N(ev(a));return er(x)?x:x/100}
  if(k==='f')return F[a]?F[a](b):_M;
  const x=ev(b),y=ev(c);
  if(a==='&'){const s=T(x),t=T(y);return er(s)?s:er(t)?t:s+t}
  if('><=<'.includes(a[0])){if(er(x))return x;if(er(y))return y;const o=ord(x,y);return o<0?a[0]==='<':o>0?a[0]==='>'||a==='<>' :a==='='||a==='<='||a==='>='}
  const u=N(x);if(er(u))return u;const v=N(y);if(er(v))return v;
  if(a==='^'){if(u===0)return v===0?_U:v<0?_D:0;const p=u**v;return isFinite(p)?p:_U}
  return a==='+'?u+v:a==='-'?u-v:a==='*'?u*v:v===0?_D:u/v;
 }
 const fmt=v=>er(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
 return rf.map(([f,c,r])=>f+'\t'+fmt(get(c,r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
 fs.mkdirSync(O+'/'+id,{recursive:!0});
 fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
