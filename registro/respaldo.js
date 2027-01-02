// Respaldo de las tres apps en un archivo. Es la única copia fuera de este navegador.
window.RESPALDO=(()=>{
const $=i=>document.getElementById(i),R="registro-jesus",N="nutricion-jesus",U="rutinas-jesus",C="recetario-de-jesus",B="recetario-bitacora",ANT="respaldo-antes",MARCA="respaldo-jesus",ULT="respaldo-ultimo";
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},hoy=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,"0")).join("-")},dn=f=>{const[a,b,c]=f.split("-").map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)},ob=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{},pl=(n,a,b)=>n+" "+(n===1?a:b);
let arch=null,msg="";
const junta=()=>{const datos={};for(const k of[R,N,U,C,B]){const v=localStorage.getItem(k);if(v){try{datos[k]=JSON.parse(v)}catch{}}}return{app:MARCA,v:1,fecha:new Date().toISOString(),datos}};
// Solo pasa lo que tiene la forma esperada
const FE=/^\d{4}-\d\d-\d\d$/,nu=v=>v!==null&&v!==""&&Number.isFinite(+v)?+v:null;
function limpiaR(o){o=ob(o);const S={dias:{},sesiones:{},ajustes:{}};for(const[f,d]of Object.entries(ob(o.dias))){if(!FE.test(f))continue;const e={sync:true};for(const c of["peso","cintura","pasos","sueno","p","g","c","kcal"]){const v=nu(ob(d)[c]);if(v!==null&&v>=0)e[c]=v}if(Array.isArray(ob(d).cardio)){const k=d.cardio.filter(x=>x&&nu(x.m)>0).slice(0,12).map(x=>({t:String(x.t||"Otro").slice(0,40),m:Math.round(+x.m),de:x.de==="atajo"?"atajo":"mano"}));if(k.length)e.cardio=k}const a=ob(ob(d).auto);if(Object.keys(a).length){e.auto={};for(const c in a){if(c==="de"||c==="via")e.auto[c]=String(a[c]).slice(0,220);else if(nu(a[c])!==null)e.auto[c]=+a[c]}}if(Object.keys(e).length>1)S.dias[f]=e}
 for(const[id,s]of Object.entries(ob(o.sesiones))){const m=/^(\d{4}-\d\d-\d\d)_([1-5])$/.exec(id);if(!m||!Array.isArray(ob(s).ej))continue;S.sesiones[id]={fecha:m[1],d:+m[2],sync:true,...(typeof s.n==="string"&&s.n?{n:s.n.slice(0,60)}:{}),...(s.borrada?{borrada:true}:{}),...(s.lig?{lig:1}:{}),ej:s.ej.filter(x=>x&&x.s&&Array.isArray(x.sets)).map(x=>({s:String(x.s).slice(0,80),...(typeof x.e==="string"?{e:x.e.slice(0,80)}:{}),rir:nu(x.rir),sets:ENLACE.sets({sets:x.sets.filter(z=>z&&typeof z==="object")}),...(ENLACE.cal(x).length?{cal:ENLACE.cal(x)}:{})}))}}
 const A=ob(o.ajustes),M=ob(A.metas),G=ob(A.cargas);if(Object.keys(M).length){S.ajustes.metas={};for(const c of["p","g","c","pasos"])if(nu(M[c])!==null)S.ajustes.metas[c]=+M[c];const H=ENLACE.planes(M.pl);if(H.length)S.ajustes.metas.pl=H;const V=ENLACE.antes(M.an);if(V.e.length||V.c.length)S.ajustes.metas.an=V}if(Object.keys(G).length){S.ajustes.cargas={};for(const k in G)if(/^[1-5]_\d$/.test(k)&&Array.isArray(G[k]))S.ajustes.cargas[k]=[nu(G[k][0]),nu(G[k][1])]}return S}
const tieneN=n=>{const d=ob(ob(ob(n).S).d);return d.peso>0&&d.edad>0&&d.est>0};
const cuenta=D=>{const r=limpiaR(D[R]);return{d:Object.keys(r.dias).length,s:Object.values(r.sesiones).filter(s=>!s.borrada).length,n:tieneN(D[N]),u:Object.keys(ob(ob(D[U]).R)).length,c:!!D[C]}};
const dice=q=>[q.d&&pl(q.d,"día","días"),q.s&&pl(q.s,"entrenamiento","entrenamientos"),q.n&&"tu plan de nutrición",q.u&&pl(q.u,"rutina","rutinas"),q.c&&"tu recetario"].filter(Boolean).join(", ");
const aqui=()=>{const q=cuenta({[R]:lee(R),[N]:lee(N),[U]:lee(U)});return{...q,vacio:!q.d&&!q.s&&!q.n&&!q.u}};
function trae(todo){const D=arch.datos,pon=[],L={r:limpiaR(lee(R)),n:lee(N),u:ob(lee(U))},F=limpiaR(D[R]);
 if(D[R]){const r=todo?F:{dias:{...F.dias},sesiones:{...F.sesiones,...L.r.sesiones},ajustes:{...F.ajustes,...L.r.ajustes}};if(!todo)for(const f in L.r.dias)r.dias[f]={...F.dias[f],...L.r.dias[f]};pon.push([R,r])}
 if(ob(D[N]).S){if(todo||!tieneN(L.n))pon.push([N,{S:{...D[N].S,mod:Date.now()},pend:0}]);else{const m=new Map(),a=Array.isArray(D[N].S.h)?D[N].S.h:[];for(const z of[...a,...(L.n.S.h||[])])if(z&&FE.test(z.f))m.set(z.f,{...m.get(z.f),...z});pon.push([N,{...L.n,S:{...L.n.S,h:[...m.values()].sort((x,y)=>x.f<y.f?-1:1),mod:Date.now()}}])}}
 if(ob(D[U]).R){const A=ob(D[U].R),B=ob(L.u.R),r=todo?A:{...A};if(!todo)for(const k in B)if(!r[k]||(B[k].mod||0)>=(r[k].mod||0))r[k]=B[k];pon.push([U,{R:r,pend:{},T:todo?null:L.u.T||null}])}
 if(D[C]&&(todo||!localStorage.getItem(C)))pon.push([C,D[C]]);if(ob(D[B]).L)pon.push([B,{v:1,L:todo?D[B].L:{...D[B].L,...ob(ob(lee(B)).L)}}]);
 const antes={};for(const k of[R,N,U,C,B,"jesus-metas"])antes[k]=localStorage.getItem(k);
 try{localStorage.setItem(ANT,JSON.stringify({antes}));if(D[N])localStorage.removeItem("jesus-metas");pon.sort((a,b)=>(a[0]===R)-(b[0]===R)); // Registro va al final: su aviso hace que Nutrición escriba, y para entonces ya debe ver lo nuevo
  for(const[k,v]of pon)localStorage.setItem(k,JSON.stringify(v));localStorage.setItem(ANT,JSON.stringify({antes,dia:hoy(),tras:localStorage.getItem(R)}))}
 catch{for(const k in antes)antes[k]===null?localStorage.removeItem(k):localStorage.setItem(k,antes[k]);msg="No cupo en este dispositivo. No cambié nada.";return pinta()}
 try{sessionStorage.setItem("respaldo-msg","Listo: traje "+dice(cuenta(D))+".")}catch{}location.replace(location.pathname)}
// Deshacer solo sirve el mismo día y si no has registrado nada después
const puede=()=>{const a=lee(ANT);if(!a)return null;if(a.dia===hoy()&&a.tras===localStorage.getItem(R))return a.antes;localStorage.removeItem(ANT);return null};
function deshaz(){const a=puede();if(!a)return pinta();for(const k in a)a[k]===null?localStorage.removeItem(k):localStorage.setItem(k,a[k]);localStorage.removeItem(ANT);try{sessionStorage.setItem("respaldo-msg","Dejé todo como estaba antes de traer el archivo.")}catch{}location.replace(location.pathname)}
async function saca(){const t=JSON.stringify(junta()),n="respaldo-jesus-"+hoy()+".json",f=new File([t],n,{type:"application/json"});
 const listo=()=>{try{localStorage.setItem(ULT,hoy())}catch{}msg="Respaldo guardado hoy.";pinta();dispatchEvent(new Event("resize"));window.dispatchEvent(new CustomEvent("respaldo"))};
 if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({files:[f]});return listo()}catch(e){if(e&&e.name==="AbortError"){msg="No se guardó el respaldo.";return pinta()}}}
 const a=document.createElement("a"),u=URL.createObjectURL(f);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);listo()}
async function abre(f){arch=null;msg="";if(f){try{const o=JSON.parse(await f.text());if(ob(o).app!==MARCA||!o.datos)throw 0;const q=cuenta(o.datos);if(!q.d&&!q.s&&!q.n&&!q.u)throw 0;arch=o}catch{msg="Ese archivo no es un respaldo de estas apps."}}
 if(arch&&aqui().vacio)return trae(true);pinta()}
const edad=()=>{const u=localStorage.getItem(ULT);return FE.test(u||"")?dn(hoy())-dn(u):null};
function toca(D,S){const n=Object.keys(D).length+Object.keys(S).length,e=edad(),z=window.NUBE&&NUBE.dias();if(window.NUBE&&NUBE.cfg())return z!==null&&z>=3?`Llevas ${z} días sin sincronizar.`:"";return n<3?"":e===null?"Todavía no tienes un respaldo.":e>=7?`Tu último respaldo fue hace ${e} días.`:""}
const archivo=t=>`<label class="btn ancho">${t}<input type="file" data-arch accept=".json,application/json,text/plain"></label>`;
const elige=()=>arch&&!aqui().vacio?`<div class="aviso elige"><p>El archivo trae ${dice(cuenta(arch.datos))}. En este navegador ya hay ${dice(aqui())}.${window.NUBE&&NUBE.cfg()?" Lo que elijas también cambia en tus otros aparatos.":""}</p><button class="ancho" data-r="suma">Agregar lo que falta aquí</button><button class="ancho" data-r="todo">Reemplazar todo</button></div>`:"";
function pinta(){const e=edad(),q=aqui(),v=!q.d&&!q.s;
 $("respaldo").innerHTML=`<p>${window.NUBE&&NUBE.cfg()?"Tus datos ya se guardan también en tu Google Drive. Un archivo aparte es una copia extra.":e===null?"Tus datos viven solo en este navegador. Guarda una copia cada semana en Archivos o iCloud.":e===0?"Tu último respaldo es de hoy.":`Tu último respaldo fue hace ${pl(e,"día","días")}.`}</p><button class="pri ancho" data-r="saca">Guardar respaldo</button>${archivo("Traer respaldo")}${elige()}${msg?`<p class="aviso" role="status">${msg}</p>`:""}${puede()?'<button class="ancho" data-r="deshaz">Deshacer lo último que traje</button>':""}`;
 $("primera").hidden=!v||ENLACE.icono;$("primera").innerHTML=v?`<div class="aviso"><b>¿Ya tienes un respaldo?</b> Tráelo para empezar con tu plan, tus cargas y tus días anteriores.${archivo("Traer respaldo")}${elige()}${msg?`<p role="status">${msg}</p>`:""}</div>`:"";
 $("icono").hidden=!ENLACE.icono}
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-r],#respalda");if(!b)return;const q=b.dataset.r||"saca";q==="saca"?saca():q==="suma"?trae(false):q==="todo"?trae(true):deshaz()});
document.addEventListener("change",ev=>{if(ev.target.matches("[data-arch]"))abre(ev.target.files[0])});
let m0="";try{m0=sessionStorage.getItem("respaldo-msg")||"";sessionStorage.removeItem("respaldo-msg")}catch{}if(m0)msg=m0;
addEventListener("storage",()=>pinta());pinta();
return{toca,mensaje:()=>m0,pinta}})();
