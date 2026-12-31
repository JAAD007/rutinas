// Junta lo que llega del Atajo, de Registro y de esta app en una sola vista. Sin acceso a la página: se puede probar aparte.
const nsh=(v,ent)=>{v=String(v??"").trim().replace(/\s/g,"");if(!v)return null;if(ent)v=v.replace(/[.,](?=\d{3}(\D|$))/g,"");else if(/^\d{1,3}(\.\d{3})+,/.test(v))v=v.replace(/\./g,"");v=Number(v.replace(",","."));return Number.isFinite(v)&&v>=0?v:null};
const fsh=v=>{v=String(v??"").trim();let m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v);if(m)return`${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`;m=/^(\d{4})-(\d\d)-(\d\d)/.exec(v);return m?m[0]:null};
// Hoja Diario, columnas A:I. p peso, c cintura, pr proteína, gr grasa, ch carbohidratos, k kcal, s pasos, z sueño
const CDZ={p:[35,250],c:[50,200],pr:[1,600],gr:[1,400],ch:[1,1200],k:[1,9000],s:[1,100000],z:[1,16]};
function leeDiario(V,hoy){const R=new Map();for(const x of V||[]){const f=fsh(x[0]);if(!f||f>hoy)continue;const e={f},v={p:nsh(x[1]),c:nsh(x[2]),pr:nsh(x[3]),gr:nsh(x[4]),ch:nsh(x[5]),k:nsh(x[6],true),s:nsh(x[7],true),z:nsh(x[8])};if(!v.k&&v.pr&&v.gr&&v.ch)v.k=Math.round(v.pr*4+v.gr*9+v.ch*4);
  for(const q in CDZ)if(v[q]!==null&&v[q]>=CDZ[q][0]&&v[q]<=CDZ[q][1])e[q]=v[q];if(Object.keys(e).length>1)R.set(f,{...R.get(f),...e})}return[...R.values()].sort((a,b)=>a.f<b.f?-1:1).slice(-200)}
// Hoja Registro, columnas A:L: una fila por ejercicio. De cada uno se guarda su mejor serie como fuerza máxima estimada (Epley)
function leeEntrenos(V,hoy){const M=new Map();for(const x of V||[]){const f=fsh(x[0]),n=String(x[2]||"").replace(/^\[[A-Z]\]\s*/,"").trim().slice(0,60);if(!f||f>hoy||!n)continue;let e=0,s=0;for(let i=3;i<11;i+=2){const w=nsh(x[i])||0,r=nsh(x[i+1]);if(!r||r>100)continue;s++;e=Math.max(e,w?w*(1+Math.min(r,20)/30):r)}
  if(!s)continue;if(!M.has(f))M.set(f,{f,n:0,x:[]});const d=M.get(f);d.n+=s;d.x.push([n,Math.round(e*10)/10])}return[...M.values()].sort((a,b)=>a.f<b.f?-1:1).slice(-40)}
// Fuerza: la última vez contra la primera de los últimos 28 días. Cuenta desde que empezó la rutina completa
const REINICIO="2026-12-28";
function fuerza(en,hoy){const H=dnum(hoy),M=new Map();for(const d of en||[])if(d.f>=REINICIO&&dnum(d.f)>H-29&&d.f<=hoy)for(const[n,e]of d.x)(M.get(n)||M.set(n,[]).get(n)).push([d.f,e]);let sube=0,baja=0,n=0;for(const L of M.values()){if(L.length<2||!L[0][1])continue;n++;const c=L.at(-1)[1]/L[0][1]-1;if(c>=.01)sube++;else if(c<=-.03)baja++}
 return{n,sube,baja,v:n<4?null:baja/n>=.5?"baja":sube/n>=.5?"sube":"igual"}}
const FILAS=[["p","Peso"],["k","Comida"],["s","Pasos"],["z","Sueño"],["e","Entreno"]];
function consolida(s,r,q,hoy){const H=dnum(hoy),dias=Array.from({length:7},(_,i)=>dfec(H-6+i)),dz=new Map((s.dz||[]).map(z=>[z.f,z])),en=new Set((s.en||[]).map(z=>z.f)),pe=new Set(pesajes(s).map(z=>z.f)),hay=(k,f)=>k==="p"?pe.has(f):k==="e"?en.has(f):!!(dz.get(f)&&dz.get(f)[k]);
 // Comida y pasos: los 7 días completos antes de hoy, porque el día va a medias. Es el mismo promedio que muestra Registro
 const pr=(k,hasta)=>{const v=Array.from({length:7},(_,i)=>dfec(dnum(hasta)-6+i)).map(f=>dz.get(f)&&dz.get(f)[k]).filter(x=>x!=null);return{n:v.length,v:v.length?v.reduce((a,b)=>a+b)/v.length:null}},ay=dfec(H-1),K=pr("k",ay),Pr=pr("pr",ay),Gr=pr("gr",ay),Ch=pr("ch",ay),Pa=pr("s",ay),Z=pr("z",hoy),ses=dias.filter(f=>en.has(f)).length,fz=fuerza(s.en,hoy),mp=consolida.meta&&consolida.meta()||s.mp||(s.d.edad>=60?6000:8000),n=x=>Math.round(x).toLocaleString("es-MX"),e=(m,ok)=>m.n<3?"":ok?"ok":"ojo",sem=(m)=>m.n?`${m.n} ${m.n===1?"día":"días"}`:"";
 const T=[{k:"k",t:"Calorías",v:K.v===null?null:n(K.v),u:"kcal",m:`Meta ${n(r.kcal)}`,d:sem(K),e:e(K,Math.abs(K.v-r.kcal)<=r.kcal*.1)},{k:"pr",t:"Proteína",v:Pr.v===null?null:n(Pr.v),u:"g",m:`Meta ${q.p} g`,d:sem(Pr),e:e(Pr,Pr.v>=q.p*.9)},{k:"gr",t:"Grasa",v:Gr.v===null?null:n(Gr.v),u:"g",m:`Meta ${q.g} g`,d:sem(Gr),e:""},{k:"ch",t:"Carbos",v:Ch.v===null?null:n(Ch.v),u:"g",m:`Meta ${q.c} g`,d:sem(Ch),e:""},
  {k:"e",t:"Entrenos",v:(s.en||[]).length?String(ses):null,u:`de ${s.d.pd}`,m:"últimos 7 días",d:"",e:(s.en||[]).length?ses>=s.d.pd-1?"ok":"ojo":""},{k:"f",t:"Fuerza",v:fz.v?{sube:"Sube",igual:"Igual",baja:"Baja"}[fz.v]:null,u:"",m:fz.n?`${fz.sube} suben, ${fz.baja} bajan de ${fz.n}`:"faltan entrenamientos",d:"",e:fz.v?fz.v==="baja"?"ojo":"ok":""},
  {k:"s",t:"Pasos",v:Pa.v===null?null:n(Math.round(Pa.v/10)*10),u:"",m:`Meta ${n(mp)}`,d:sem(Pa),e:e(Pa,Pa.v>=mp*.95)},{k:"z",t:"Sueño",v:Z.v===null?null:(Math.round(Z.v*10)/10).toLocaleString("es-MX"),u:"h",m:"Meta 7 h",d:sem(Z),e:e(Z,Z.v>=7)}];
 const falta=[];if(!dias.some(f=>hay("k",f)))falta.push("comida");if(!dias.some(f=>hay("s",f)))falta.push("pasos");if(!dias.some(f=>hay("z",f)))falta.push("sueño");if(!dias.some(f=>en.has(f)))falta.push("entrenos");
 // Lo que se mide solo sustituye a lo que se contesta a mano
 const ck=s.ck&&H-dnum(s.ck.f)<=9?{...s.ck}:{f:hoy};if(fz.v)ck.fza=fz.v;const S2={...s,ck,d:{...s.d,sueno:Z.n>=3?Z.v:s.d.sueno,pasos:Pa.n>=3?Math.round(Pa.v):s.d.pasos}};
 // Semana de calendario, de lunes a domingo. El día 0 de dnum fue jueves
 const lu=H-(H+3)%7,S7=Array.from({length:7},(_,i)=>dfec(lu+i));
 return{dias,sem:S7,filas:FILAS.map(([k,t])=>({k,t,x:S7.map(f=>hay(k,f))})),pend:FILAS.filter(([k])=>k!=="e"&&!hay(k,hoy)).map(x=>x[1].toLowerCase()),T,falta,cuida:T.filter(x=>x.e==="ojo").map(x=>x.t.toLowerCase()),fz,S2}}
// Con 7 días o más, los pasos y el sueño del Diario sustituyen a los escritos a mano
function habitos(s,hoy){const H=dnum(hoy),L=(s.dz||[]).filter(z=>dnum(z.f)>H-15&&z.f<hoy),o={};for(const[k,q,paso,dif]of[["s","pasos",500,1000],["z","sueno",.5,.5]]){const v=L.map(z=>z[k]).filter(x=>x!=null);if(v.length<7)continue;const m=Math.round(v.reduce((a,b)=>a+b)/v.length/paso)*paso;if(Math.abs(m-s.d[q])>=dif)o[q]=k==="z"?Math.min(11,Math.max(4,m)):Math.min(25000,Math.max(1000,m))}return o}
if(typeof module!=="undefined")module.exports={leeDiario,leeEntrenos,fuerza,consolida,habitos,nsh,fsh};
