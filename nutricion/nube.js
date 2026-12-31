// Sincroniza las tres apps entre tus aparatos con una hoja privada de tu Google Drive.
// Cada dato lleva el momento en que cambió y gana el más reciente. Sin internet todo sigue aquí y se sube después.
// Dentro de un cuadro se usa la de la página principal: así solo una habla con tu Drive
window.NUBE=window.DENTRO&&window.top.NUBE||(()=>{
// Las tres apps y el recetario usan la misma hoja, pero cada parte lleva su propia cuenta y no toca los datos de la otra
const SOA="nube-sombra",SOR="nube-sombra-rec",RECETARIO=false,CF="nube-jesus",SO=RECETARIO?SOR:SOA,CL="nube-clave",KS=RECETARIO?{c:"recetario-de-jesus",b:"recetario-bitacora"}:{r:"registro-jesus",n:"nutricion-jesus",u:"rutinas-jesus"},CODIGO="/** @OnlyCurrentDoc */\n// Guarda los datos de tus apps en esta hoja de cálculo. El permiso es solo para esta hoja.\n// La clave es tuya: quien la tenga puede ver y cambiar tus datos.\nconst CLAVE = '__CLAVE__';\n\nfunction doGet() { return responde_({ ok: false, e: 'abierto' }); }\n\nfunction doPost(e) {\n  let q;\n  try { q = JSON.parse(e.postData.contents); } catch (x) { return responde_({ ok: false, e: 'texto' }); }\n  if (!q || q.k !== CLAVE) return responde_({ ok: false, e: 'clave' });\n  const cerrojo = LockService.getScriptLock();\n  if (!cerrojo.tryLock(20000)) return responde_({ ok: false, e: 'ocupado' });\n  try { return responde_(junta_(q)); }\n  catch (x) { return responde_({ ok: false, e: 'hoja', d: String(x).slice(0, 200) }); }\n  finally { cerrojo.releaseLock(); }\n}\n\nfunction hoja_() {\n  const libro = SpreadsheetApp.getActiveSpreadsheet();\n  let h = libro.getSheetByName('datos');\n  if (h) return h;\n  h = libro.insertSheet('datos');\n  h.getRange(1, 1, h.getMaxRows(), 4).setNumberFormat('@');\n  h.getRange(1, 1, 2, 4).setValues([\n    ['No edites esta hoja: la usan tus apps', Utilities.getUuid(), '0', ''],\n    ['Dato', 'Momento', 'Versión', 'Valor']]);\n  h.setFrozenRows(2);\n  return h;\n}\n\n// Cada renglón es un dato con el momento en que cambió. Gana siempre el cambio más reciente.\nfunction junta_(q) {\n  const h = hoja_(), n = Math.max(0, h.getLastRow() - 2), ahora = Date.now();\n  const cab = h.getRange(1, 1, 1, 3).getValues()[0], id = String(cab[1]);\n  const filas = n ? h.getRange(3, 1, n, 4).getValues() : [], donde = {};\n  let rev = Number(cab[2]) || 0;\n  filas.forEach((f, i) => { donde[f[0]] = i; });\n  const desde = q.id === id ? Number(q.r) || 0 : 0, manda = {}, tocadas = {}, cambios = q.c || {}, grandes = [];\n  const nueva = rev + 1;\n  Object.keys(cambios).slice(0, 2000).forEach(p => {\n    if (!/^[rnu]\\/[\\w\\/.-]{1,110}$/.test(p)) return;\n    const t = Math.min(Number(cambios[p][0]) || 0, ahora + 60000), v = String(cambios[p][1]);\n    if (v.length > 49000) { grandes.push(p); return; }\n    const i = donde[p];\n    if (i === undefined) { donde[p] = filas.length; filas.push([p, String(t), String(nueva), v]); tocadas[donde[p]] = 1; rev = nueva; manda[p] = 1; return; }\n    const f = filas[i];\n    if (String(f[3]) === v && Number(f[1]) >= t) { manda[p] = 1; return; }\n    if (Number(f[1]) >= t) { manda[p] = 2; return; }\n    filas[i] = [p, String(t), String(nueva), v]; tocadas[i] = 1; rev = nueva; manda[p] = 1;\n  });\n  const T = Object.keys(tocadas).map(Number).sort((a, b) => a - b);\n  if (T.length) {\n    const falta = filas.length + 2 - h.getMaxRows();\n    if (falta > 0) { h.insertRowsAfter(h.getMaxRows(), falta + 300); h.getRange(1, 1, h.getMaxRows(), 4).setNumberFormat('@'); }\n    if (T.length > 25) h.getRange(3, 1, filas.length, 4).setValues(filas);\n    else T.forEach(i => h.getRange(i + 3, 1, 1, 4).setValues([filas[i]]));\n    h.getRange(1, 3).setValue(String(rev));\n    SpreadsheetApp.flush();\n  }\n  const c = {};\n  filas.forEach(f => { if (manda[f[0]] === 2 || (Number(f[2]) > desde && manda[f[0]] !== 1)) c[f[0]] = [Number(f[1]), String(f[3])]; });\n  return { ok: true, id: id, r: rev, h: ahora, c: c, g: grandes };\n}\n\nfunction responde_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }\n";
const FE=/^\d{4}-\d\d-\d\d$/,CAM=["peso","cintura","pasos","sueno","p","g","c","kcal"],ob=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{},num=v=>v!==null&&v!==""&&typeof v!=="boolean"&&Number.isFinite(+v)?+v:null;
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},pon=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
// Texto igual para datos iguales, sin importar el orden de los campos
const can=v=>Array.isArray(v)?"["+v.map(can).join(",")+"]":v&&typeof v==="object"?"{"+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+":"+can(v[k])).join(",")+"}":JSON.stringify(v===undefined?null:v);
const vacio=v=>v===null||v===undefined;

/* ---------- de cada app a datos sueltos y de regreso ---------- */
// El recetario viaja bajo u/rec/ porque el código que ya está publicado en Google solo acepta rutas que empiezan con r, n o u
const PRE={r:"r/",n:"n/",u:"u/",c:"u/rec/c/",b:"u/rec/b/"},esRec=p=>p.startsWith("u/rec/"),deQuien=p=>esRec(p)?p.startsWith(PRE.b)?"b":p.startsWith(PRE.c)?"c":"":p[0];
// Lo que se está cocinando y las preferencias. No viaja qué receta o paso está mirando cada aparato
const AJR=["ring","withRing","chickenPina","shankRing","birriaNight","pancake","gratin","barModes","ribCook","birriaMode","rebeMode","rollsMode","restMinutes","marinadeHours","pibilHours","chillHours","pizzaAll","lastChosenService","cutIndex","selectedBlend","portionMode","strength","chosenSalt","withBone","fields","smokeEgg","smokeGrams","smokeHours"];
const pizzas=o=>[0,1].map(i=>i===+!!o.rapid?{qty:(o.qty||[])[1],oven:(o.ovens||[])[1],iron:!!o.lodge}:(x=>({qty:x.qty,oven:x.oven,iron:!!x.iron}))(ob((o.pizzaState||[])[i])));
const TOC=/^\d+\/[\w-]+\/(true|false)$/;
const DES={
 r(o){const m={};for(const[f,d]of Object.entries(ob(o.dias))){if(!FE.test(f)||!d)continue;const a=ob(d.auto),b="r/d/"+f+"/";for(const c of CAM)if(num(d[c])!==null)m[b+c]=num(a[c])===null?[+d[c]]:[+d[c],+a[c]];
   if(Array.isArray(d.cardio)){const l=q=>d.cardio.filter(x=>x&&(x.de==="atajo")===q).map(x=>({t:x.t,m:x.m}));if(l(true).length)m[b+"cA"]=l(true);if(l(false).length)m[b+"cM"]=l(false)}if(a.de)m[b+"de"]=[a.de,a.via||"liga"]}
  for(const[i,s]of Object.entries(ob(o.sesiones)))if(/^\d{4}-\d\d-\d\d_[1-5]$/.test(i)&&s){const{sync,...q}=s;m["r/s/"+i]=q}
  const A=ob(o.ajustes);if(A.metas)m["r/a/metas"]=A.metas;if(A.ruta)m["r/a/ruta"]=A.ruta;for(const[k,v]of Object.entries(ob(A.cargas)))m["r/c/"+k]=v;return m},
 n(o){const S=ob(o.S),m={};for(const[k,v]of Object.entries(ob(S.d)))if(!vacio(v)&&v!=="")m["n/d/"+k]=v;for(const k of["m","x","pl","ck","mp"])if(!vacio(S[k])&&!(Array.isArray(S[k])&&!S[k].length))m["n/"+k]=S[k];
  for(const z of Array.isArray(S.h)?S.h:[])if(z&&FE.test(z.f)){const{f,...q}=z;m["n/h/"+f]=q}const M=lee("jesus-metas");if(M&&M.p>0)m["n/metas"]=M;return m},
 u(o){const m={};for(const[i,r]of Object.entries(ob(o.R)))if(/^[\w-]{1,60}$/.test(i)&&r&&Array.isArray(r.dias))m["u/"+i]=r;return m},
 c(o){const m={},P=PRE.c;if(o.v!==1||!Array.isArray(o.qty)||!Array.isArray(o.ovens))return m;for(const k of AJR)if(!vacio(o[k]))m[P+"a/"+k]=[o[k]];for(let i=0;i<o.qty.length;i++)if(i!==1&&i!==12&&o.qty[i]>0)m[P+"q/"+i]=o.qty[i];for(let i=0;i<o.ovens.length;i++)if(i!==1&&!vacio(o.ovens[i]))m[P+"h/"+i]=[o.ovens[i]];pizzas(o).forEach((z,i)=>{if(z.qty>0)m[P+"pz/"+i]=z});(o.cakeQty||[]).forEach((z,i)=>{if(z>0)m[P+"cq/"+i]=z});
  for(const x of Array.isArray(o.service)?o.service:[])if(Array.isArray(x)&&/^\w+$/.test(x[0]))m[P+"s/"+(typeof x[0]==="number"?"n":"t")+x[0]]=[x[1]];if((o.checks||[]).length)m[P+"i"]=[...o.checks].sort();
  for(const x of Array.isArray(o.books)?o.books:[]){const b=ob(x[1]);if(TOC.test(x[0]))m[P+"m/"+x[0]]={marks:[...(b.marks||[])].sort(),skips:[...(b.skips||[])].sort((a,b)=>a-b),at:b.at||0,sig:b.sig||"",ini:b.ini||0,fin:b.fin||{}}}
  for(const t of Array.isArray(o.timers)?o.timers:[])if(t&&TOC.test(t.k))m[P+"t/"+t.k+"/"+t.i+"-"+t.j]=t;if(o.active&&o.active.id)m[P+"en"]={id:o.active.id,total:o.active.total};return m},
 b(o){const m={};for(const[i,v]of Object.entries(ob(o.L)))if(/^[\w-]{4,40}$/.test(i)&&v)m[PRE.b+i]=v;return m}};
const cadL=L=>(Array.isArray(L)?L:[]).filter(x=>x&&num(x.m)>0).slice(0,12).map(x=>({t:String(x.t||"Otro").slice(0,40),m:Math.round(+x.m)}));
// Escribe en cada app solo los datos que llegaron. v en null significa que se borró
const REC={
 r(o,C){o=ob(o);const D=o.dias=ob(o.dias),S=o.sesiones=ob(o.sesiones),A=o.ajustes=ob(o.ajustes);
  for(const[p,v]of C){let x;if(x=/^r\/d\/(\d{4}-\d\d-\d\d)\/(\w+)$/.exec(p)){const f=x[1],c=x[2],d=D[f]={...ob(D[f]),sync:true},a=d.auto={...ob(d.auto)};
    if(CAM.includes(c)){if(v===null){delete d[c];delete a[c]}else if(Array.isArray(v)&&num(v[0])!==null&&+v[0]>=0){d[c]=+v[0];if(num(v[1])!==null)a[c]=+v[1];else delete a[c]}}
    else if(c==="cA"||c==="cM"){const s=c==="cA",L=ob(d).cardio||[],n=cadL(v).map(z=>({...z,de:s?"atajo":"mano"})),q=L.filter(z=>(z.de==="atajo")!==s);d.cardio=s?[...q,...n]:[...n,...q];if(!d.cardio.length)delete d.cardio}
    else if(c==="de"){if(v===null){delete a.de;delete a.via}else if(Array.isArray(v)){a.de=String(v[0]).slice(0,220);a.via=String(v[1]).slice(0,10)}}
    if(!Object.keys(a).length)delete d.auto;if(Object.keys(d).length<2)delete D[f]}
   else if(x=/^r\/s\/((\d{4}-\d\d-\d\d)_([1-5]))$/.exec(p)){if(v===null)delete S[x[1]];else if(Array.isArray(ob(v).ej))S[x[1]]={...v,fecha:x[2],d:+x[3],sync:true}}
   else if(p==="r/a/metas"){if(v===null)delete A.metas;else A.metas=ob(v)}
   else if(p==="r/a/ruta"){if(v===null)delete A.ruta;else if(FE.test(ob(v).f)&&num(v.w)>0&&num(v.g)>0)A.ruta={f:v.f,w:+v.w,g:+v.g,fm:num(v.fm)||10}}
   else if(x=/^r\/c\/([1-5]_\d+)$/.exec(p)){A.cargas=ob(A.cargas);if(v===null)delete A.cargas[x[1]];else if(Array.isArray(v))A.cargas[x[1]]=[num(v[0]),num(v[1])]}}return o},
 n(o,C){o=ob(o);const S=o.S=ob(o.S);S.d=ob(S.d);let h=new Map((Array.isArray(S.h)?S.h:[]).map(z=>[z.f,z]));
  for(const[p,v]of C){let x;if(x=/^n\/d\/(\w+)$/.exec(p)){if(v===null)delete S.d[x[1]];else S.d[x[1]]=v}else if(x=/^n\/h\/(\d{4}-\d\d-\d\d)$/.exec(p)){if(v===null)h.delete(x[1]);else h.set(x[1],{...ob(v),f:x[1]})}else if(p==="n/metas"){if(ob(v).p>0){pon("jesus-metas",{p:+v.p,g:+v.g,c:+v.c});setTimeout(()=>dispatchEvent(new StorageEvent("storage",{key:"jesus-metas"})),0)}}else if(x=/^n\/(m|x|pl|ck|mp)$/.exec(p)){if(v===null)delete S[x[1]];else S[x[1]]=v}}
  S.h=[...h.values()].sort((a,b)=>a.f<b.f?-1:1);S.mod=Math.max(Date.now(),(S.mod||0)+1);o.pend=0;return o},
 u(o,C){o=ob(o);const R=o.R=ob(o.R);o.pend=ob(o.pend);for(const[p,v]of C){const i=p.slice(2);if(v===null)delete R[i];else if(Array.isArray(ob(v).dias))R[i]=v;delete o.pend[i]}
  const U=Object.keys(R).filter(i=>R[i].uso).sort((a,b)=>(R[b].mod||0)-(R[a].mod||0)||(a<b?-1:1));for(const i of U.slice(1))R[i]={...R[i],uso:false};return o},
 // En el recetario un 0 significa que se borró
 c(o,C){o=ob(o);o.v=1;const P=PRE.c;if(!Array.isArray(o.qty))o.qty=[];if(!Array.isArray(o.ovens))o.ovens=[];const S=new Map(Array.isArray(o.service)?o.service:[]),B=new Map(Array.isArray(o.books)?o.books:[]),T=new Map((Array.isArray(o.timers)?o.timers:[]).map(t=>[t.k+"/"+t.i+"-"+t.j,t]));
  for(const[p,v]of C){const q=p.slice(P.length);let x;if(vacio(v))continue;if(x=/^(q|h|pz|cq)\/(\d{1,2})$/.exec(q)){const i=+x[2];if(v===0)continue;if(x[1]==="q"){if(i!==1&&i!==12)o.qty[i]=v}else if(x[1]==="h"){if(i!==1)o.ovens[i]=v[0]}
    else if(x[1]==="pz"){o.pizzaState=[0,1].map(k=>ob((o.pizzaState||[])[k]));o.pizzaState[i]={...o.pizzaState[i],...v};if(i===+!!o.rapid){o.qty[1]=v.qty;o.ovens[1]=v.oven;o.lodge=!!v.iron}}
    else{o.cakeQty=[0,1].map(k=>(o.cakeQty||[])[k]??1);o.cakeQty[i]=v;if(i===(o.panque===false?0:1))o.qty[12]=v}}
   else if(x=/^a\/(\w+)$/.exec(q)){if(AJR.includes(x[1])&&Array.isArray(v))o[x[1]]=v[0]}else if(x=/^s\/([nt])(\w+)$/.exec(q)){const k=x[1]==="n"?+x[2]:x[2];if(Array.isArray(v))S.set(k,v[0])}else if(q==="i")o.checks=Array.isArray(v)?v:[];
   else if(q.startsWith("m/")){const k=q.slice(2);if(v===0)B.delete(k);else{const l=ob(B.get(k));B.set(k,{page:l.page||0,...(l.cur===undefined?{}:{cur:l.cur}),...v})}}else if(q.startsWith("t/")){if(v===0)T.delete(q.slice(2));else T.set(q.slice(2),v)}
   else if(q==="en")o.active=v===0?null:o.active&&o.active.id===v.id?{...o.active,total:v.total}:{id:v.id,step:-1,total:v.total}}
  o.service=[...S];o.books=[...B];o.timers=[...T.values()];return o},
 b(o,C){o=ob(o);const L=o.L=ob(o.L);for(const[p,v]of C){const i=p.slice(PRE.b.length);if(vacio(v))continue;if(v===0)delete L[i];else L[i]=v}return o}};
const de=a=>{const o=lee(KS[a]);return o&&typeof o==="object"?DES[a](o):null};

/* ---------- la sombra: lo último que este aparato sabe que está en Drive ---------- */
const sombra=()=>{const s=lee(SO);return s&&s.s?s:null},cfg=()=>{const c=lee(CF);return c&&c.u&&c.k?c:null},hora=()=>Date.now()+((cfg()||{}).off||0);
let crudo={};const nota=()=>{for(const a in KS)crudo[a]=localStorage.getItem(KS[a])},distinto=()=>Object.keys(KS).some(a=>crudo[a]!==localStorage.getItem(KS[a]));
// Compara cada app con la sombra y marca lo que cambió aquí. Devuelve cuántos faltan por subir
function detecta(salta){const S=sombra();if(!S)return 0;const s=S.s,t0=hora();let n=0,hubo=false;
 for(const a in KS){const m=de(a),P=PRE[a],nada=a==="c"||a==="b"?"0":"null";
  if(!m){const C=Object.entries(s).filter(([p,e])=>p.startsWith(P)&&deQuien(p)===a&&e[1]!=="null"&&e[1]!==(esRec(p)?"0":"")).map(([p,e])=>[p,JSON.parse(e[1])]);if(C.length){pon(KS[a],REC[a]({},C));avisaApp(a)}continue}
  const marca=(p,v)=>{if(salta&&salta.test(p))return;const e=s[p];if(e?e[1]===v||e[1]==="null"&&v==="0":v===nada)return;s[p]=[Math.max(t0,e?e[0]+1:0),v,1];hubo=true};
  for(const p in m)marca(p,can(m[p]));for(const p in s)if(p.startsWith(P)&&deQuien(p)===a&&!(p in m)&&p!=="n/metas")marca(p,nada)}
 for(const p in s)if(s[p][2])n++;if(hubo)pon(SO,S);nota();return n}
const avisaApp=a=>dispatchEvent(new StorageEvent("storage",{key:KS[a]}));
// Pone aquí lo que llegó de Drive, salvo lo que cambió en este aparato después
function aplica(q,modo){const S=sombra()||{id:q.id,r:0,s:{}},s=S.s,por={},loc={};let cargas=false;for(const a in KS){loc[a]=de(a)||{};por[a]=[]}
 for(const[p,e]of Object.entries(q.c||{})){const a=deQuien(p),[t,v]=e,x=s[p];
  // Una versión anterior de las apps puede borrar el recetario porque no lo conoce. Si aquí está, se vuelve a subir
  if(esRec(p)&&v==="null"){if(!KS[a]||x&&x[0]>t)continue;s[p]=p in loc[a]?[t+1,can(loc[a][p]),1]:[t,v];continue}
  // Las metas van juntas: si aquí cambiaron los macros sin conocer todavía la meta de pasos, se conserva la que ya estaba en Drive
  if(p==="r/a/metas"&&x&&x[2]&&x[0]>=t){try{const lo=JSON.parse(x[1]),re=JSON.parse(v);if(lo&&re&&lo.pasos===undefined&&re.pasos>0){const j={...lo,pasos:re.pasos};s[p]=[x[0]+1,can(j),1];por.r.push([p,j])}}catch{}}
  if(!KS[a]||x&&x[2]&&x[0]>=t)continue;let o;try{o=JSON.parse(v)}catch{continue}
  s[p]=[t,v];if(modo==="aqui"&&p in loc[a])continue;const mio=p in loc[a]?can(loc[a][p]):"null";if(mio!==v){por[a].push([p,o]);if(p.startsWith("r/c/"))cargas=true}}
 S.id=q.id;S.r=q.r;const cam=Object.keys(por).filter(a=>por[a].length);for(const a of cam)pon(KS[a],REC[a](lee(KS[a]),por[a]));pon(SO,S);nota();cam.sort((a,b)=>(a==="r")-(b==="r")).forEach(avisaApp);return{cam,cargas}}

/* ---------- conversación con Drive ---------- */
// Si Google manda a iniciar sesión, la página lo bloquea y el navegador lo reporta igual que una falla de internet. Aquí se distingue
let frenos=0;document.addEventListener("securitypolicyviolation",e=>{if(/connect-src/.test(e.effectiveDirective||e.violatedDirective))frenos++});
async function causa(u,f0){if(navigator.onLine===false)return"red";const ya=()=>new Promise(r=>setTimeout(()=>r(frenos>f0),60));if(await ya())return"acceso";try{await fetch(u,{mode:"no-cors",credentials:"omit",cache:"no-store"});return"codigo"}catch{return await ya()?"acceso":"red"}}
async function pide(c,cam,S,viva){const T=new AbortController,x=setTimeout(()=>T.abort(),30000),f0=frenos;let r,t;
 try{r=await fetch(c.u,{method:"POST",body:JSON.stringify({k:c.k,id:S?S.id:"",r:S?S.r:0,c:cam}),credentials:"omit",referrerPolicy:"no-referrer",signal:T.signal,...(viva?{keepalive:true}:{})});t=await r.text()}catch{clearTimeout(x);throw T.signal.aborted?"lento":await causa(c.u,f0)}finally{clearTimeout(x)}
 let q;try{q=JSON.parse(t)}catch{throw/accounts\.google|signin|ServiceLogin/i.test(t)?"acceso":"codigo"}if(!q.ok)throw q.e||"hoja";return q}
let enc=false,otra=false,ult=0,antes=true,falla="",sub=[];const avisa=()=>sub.forEach(f=>{try{f()}catch{}});
const conCerrojo=fn=>navigator.locks?navigator.locks.request(RECETARIO?"nube-jesus-rec":"nube-jesus",{ifAvailable:true},l=>l?fn():"ocupado"):fn();
const guardaC=x=>{const c=cfg();if(c)pon(CF,{...c,...x})};
async function ciclo(){if(!cfg())return;if(enc){otra=true;return}enc=true;avisa();let cargas=false;
 try{const z=await conCerrojo(async()=>{let c=cfg(),S=sombra(),vueltas=0;if(!c)return;if(!S){const q=await pide(c,{},null);if(!cfg())throw"";cargas=aplica(q).cargas;ult=Date.now();antes=false;S=sombra()}
   const recibe=(q,salta)=>{if(!cfg())throw"";detecta(salta);const S=sombra();if(S.id&&S.id!==q.id){for(const p in S.s)if(S.s[p][1]!=="null")S.s[p][2]=1;S.id=q.id;S.r=0;pon(SO,S)}guardaC({off:Math.abs(q.h-Date.now())>20000?q.h-Date.now():0});const r=aplica(q);cargas=cargas||r.cargas};
   // Primero baja. Lo que Nutrición recalcula sola al abrir no debe ganarle a lo que ya está en Drive
   if(Date.now()-ult>20000){recibe(await pide(c,{},S),antes?/^n\/(d|pl)/:null);ult=Date.now();antes=false}
   while(vueltas++<12){detecta();S=sombra();const P=Object.entries(S.s).filter(([,e])=>e[2]).slice(0,400);if(!P.length)break;const env=Object.fromEntries(P.map(([p,e])=>[p,[e[0],e[1]]])),q=await pide(c,env,S);
    const N=sombra();for(const p in env){const e=N.s[p];if(e&&e[2]&&e[0]===env[p][0])N.s[p]=[e[0],e[1]]}pon(SO,N);recibe(q);if(q.g&&q.g.length)throw"grande";ult=Date.now()}});
  if(z!=="ocupado"){falla="";guardaC({ok:Date.now()})}}
 catch(e){falla=typeof e==="string"?e:"hoja"}
 enc=false;avisa();if(cargas&&!window.REGISTRO_WEB&&window.MARCO)MARCO.renueva("registro");if(cargas&&window.REGISTRO_WEB&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName))return location.reload();if(otra){otra=false;pronto(500)}}
let tp;const pronto=(ms=1200)=>{clearTimeout(tp);tp=setTimeout(ciclo,ms)};

/* ---------- conectar ---------- */
const b64=t=>btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),d64=t=>atob(t.replace(/-/g,"+").replace(/_/g,"/"));
const URLG=/https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]{20,200}\/exec/;
const clave=()=>{let k=localStorage.getItem(CL);if(!k){k=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,"0")).join("");localStorage.setItem(CL,k)}return k};
const codigo=()=>CODIGO.replace("__CLAVE__",clave());
const liga=()=>{const c=cfg();return c?location.origin+location.pathname.replace(/(registro|nutricion|rutinas)\/.*$/,"registro/")+"#conecta-"+b64(JSON.stringify([c.u,c.k])):""};
// Acepta la liga de otro aparato, o la dirección que da Google si el código se copió desde aquí
function entiende(t){t=String(t||"").replace(/\s+/g,"");const m=/#?conecta-([\w-]{40,900})/.exec(t);if(m){try{const[u,k]=JSON.parse(d64(m[1]));if(URLG.test(u)&&u.match(URLG)[0]===u&&/^[0-9a-f]{48}$/.test(k))return{u,k}}catch{}return null}
 const g=URLG.exec(t);return g&&localStorage.getItem(CL)?{u:g[0],k:clave()}:null}
const hay=()=>Object.keys(KS).some(a=>Object.keys(de(a)||{}).length);
// Mira qué hay en Drive antes de tocar nada. Devuelve cuántos datos no coinciden
async function revisa(c){const q=await pide(c,{},null);let choca=0,trae=0;const loc={};for(const a in KS)loc[a]=de(a)||{};for(const[p,[,v]]of Object.entries(q.c)){if(v==="null"||esRec(p)||!KS[p[0]])continue;trae++;const m=loc[p[0]][p];if(m!==undefined&&can(m)!==v)choca++}return{q,choca,trae}}
async function conecta(c,modo,q){if(q===undefined)q=(await revisa(c)).q;pon(CF,{u:c.u,k:c.k,ok:0});localStorage.setItem(CL,c.k);localStorage.setItem("rutinas-completa","1");localStorage.removeItem(SO);aplica(q,modo);antes=false;ult=Date.now();detecta();await ciclo();if(falla)throw falla}
function suelta(){for(const k of[CF,SO])localStorage.removeItem(k);falla="";avisa()}
const TX={red:"No se pudo llegar a Google. Revisa tu internet o si un bloqueador lo impide. Tus cambios están guardados aquí y se suben después.",acceso:"Google pide iniciar sesión. En Apps Script abre Implementar, Administrar implementaciones, el lápiz, y en «Quién tiene acceso» elige «Cualquier persona», no la opción que pide cuenta de Google.",codigo:"Google respondió, pero no encontró el código. Pégalo completo en Apps Script, guárdalo y publica una versión nueva en Implementar, Administrar implementaciones.",lento:"Google tardó demasiado. Se vuelve a intentar.",clave:"La clave no coincide con la del código que pegaste en Google.",ocupado:"Tu hoja está ocupada. Se vuelve a intentar en un momento.",grande:"Un dato es demasiado grande para subirse.",hoja:"Tu hoja de Google no pudo guardar. Se vuelve a intentar.",texto:"Google no entendió los datos."};
const cuando=()=>{const c=cfg();if(!c||!c.ok)return"";const d=new Date(c.ok),h=new Date();return(d.toDateString()===h.toDateString()?"a las ":"el "+d.toLocaleDateString("es-MX",{day:"numeric",month:"short"})+" a las ")+d.toLocaleTimeString("es-MX",{hour:"numeric",minute:"2-digit"}).replace(/\.$/,"")};
const frase=()=>!cfg()?"Tus datos se guardan solo en este dispositivo.":falla?TX[falla]||TX.hoja:enc?"Sincronizando…":cuando()?"Sincronizado "+cuando()+".":"Conectado. Falta la primera sincronización.";
const dias=()=>{const c=cfg();return c&&c.ok?Math.floor((Date.now()-c.ok)/864e5):null};

/* ---------- cuándo ---------- */
// La versión 27 llevaba todo en una sola cuenta. Aquí se separa la del recetario, con lo que tenga pendiente de subir
{const S=lee(SOA);if(S&&S.s){const R=Object.entries(S.s).filter(([p])=>p.startsWith("u/rec/"));if(R.length){if(S.c&&!lee(SOR))pon(SOR,{id:S.id,r:S.r,s:Object.fromEntries(R)});for(const[p]of R)delete S.s[p];pon(SOA,S)}}}
nota();detecta();
if(cfg()){setTimeout(ciclo,300)}
setInterval(()=>{if(document.hidden||!cfg())return;if(distinto()){if(detecta())pronto()}else if(Date.now()-ult>90000&&!enc)pronto(0)},2000);
document.addEventListener("visibilitychange",()=>{if(!cfg())return;if(!document.hidden){ult=0;antes=true;return pronto(200)}
 // Al salir se manda lo pendiente sin esperar respuesta; si no llega, se repite al volver
 if(detecta()&&!enc){const S=sombra(),env=Object.fromEntries(Object.entries(S.s).filter(([,e])=>e[2]).slice(0,60).map(([p,e])=>[p,[e[0],e[1]]]));if(JSON.stringify(env).length<50000)pide(cfg(),env,S,true).catch(()=>{})}});
addEventListener("online",()=>pronto(500));
return{cfg,frase,falla:()=>falla,ocupada:()=>enc,dias,codigo,liga,entiende,revisa,conecta,suelta,hay,ahora:()=>{ult=0;return ciclo()},oye:f=>sub.push(f),TX,_:{DES,REC,can,detecta,sombra,aplica}}})();
