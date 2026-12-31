// Une las tres apps: lee lo que Registro guarda en este mismo navegador. Todo se queda en el dispositivo.
const ENLACE=(()=>{const K="registro-jesus",CN={"t bar row": "[S] Chest-Supported T-Bar Row", "lat pulldown cable": "[A] Medium-Grip Pronated Lat Pulldown", "press palloff": "[A] Progressive Pallof Press", "cable crunch": "[S] Cable Crunch", "lateral raise machine": "[S] Lateral Raise Machine", "incline curl dumbbell": "[S] Incline Dumbbell Curl", "bulgarian split squat": "[A] Bulgarian Split Squat (Medium Stance)", "leg extension machine": "[S] Machine Leg Extension", "seated leg curl machine": "[S] Seated Leg Curl", "hip adductor machine": "[S] Hip Adduction Machine", "calf press on leg press": "[S] Leg Press Calf Raise", "knee raise captain s chair": "[A] Hanging Knee Raise with Posterior Pelvic Tilt", "chest press machine": "[S] Converging Machine Chest Press", "incline bench press dumbbell": "[A] Incline Dumbbell Press", "pec deck machine": "[S] Pec Deck", "reverse fly machine": "[S] Reverse Pec Deck", "pullover en cable": "[A] Cable Pullover", "triceps extension cable": "[S] Rope Overhead Triceps Extension", "romanian deadlift barbell": "[S] Romanian Deadlift", "lying leg curl machine": "[A] Lying Leg Curl", "calf press on seated leg press": "[S] Seated Leg Press Calf Raise", "lat pulldown single arm": "[S] Single-Arm Cable Pulldown to Hip", "iso lateral row machine": "[S] Single-Arm Chest-Supported Row to Hip", "ab wheel": "[A] Ab Wheel Rollout", "shoulder press plate loaded": "[S] Converging Machine Shoulder Press", "lateral raise cable": "[S] Behind-the-Back Cable Lateral Raise"},DN=["Pull", "Cuads", "Push", "Isquios", "Upper"];
// Tu registro empieza aquí. Lo anterior se conserva, pero no se usa en promedios ni tendencias
const inicio="2026-12-28";
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),ini=s=>String(s).replace(/^\[[A-Z]\]\s*/,"");
const lee=()=>{try{const o=JSON.parse(localStorage.getItem(K)||"{}")||{};return{dias:o.dias||{},sesiones:o.sesiones||{}}}catch{return{dias:{},sesiones:{}}}};
const F=/^\d{4}-\d\d-\d\d$/,num=v=>v!==null&&v!==undefined&&v!==""&&Number.isFinite(+v)?+v:null;
const ses=()=>Object.values(lee().sesiones).filter(s=>s&&!s.borrada&&F.test(s.fecha)&&Array.isArray(s.ej)&&s.ej.length).sort((a,b)=>a.fecha<b.fecha?-1:1);
const sets=x=>(Array.isArray(x.sets)?x.sets:[]).map(z=>({w:num(z.w)||0,r:num(z.r)||0})).filter(z=>z.r>0);
// Un ejercicio es el mismo venga de Strong o de Rutinas. x.e guarda con cuál lo enlazaste al traerlo; "" es que no está en la lista.
// Los enlaces viajan dentro de cada sesión, así llegan a todos tus aparatos
let LK={},LKt=null;
const enlaces=()=>{let t="";try{t=localStorage.getItem(K)||""}catch{}if(t===LKt)return LK;LKt=t;LK={};for(const s of ses())for(const x of s.ej)if(typeof x.e==="string")LK[norm(x.s)]=x.e.slice(0,80);return LK};
const nom=x=>{const o=typeof x==="object"&&x?x:{s:x},s=ini(o.s||"").slice(0,80);if(typeof o.e==="string")return o.e||s;const n=norm(o.s||""),l=CN[n]||enlaces()[n];return l?ini(l):s};
// Con qué ejercicio se enlaza un nombre que llega de Strong. null: todavía no lo sabemos
const conocido=s=>{const n=norm(s),l=enlaces()[n];return l!==undefined?l:CN[n]?ini(CN[n]):null};
const mismo=(a,b)=>norm(nom(a))===norm(nom(b));
// La rutina en uso es una sola para las tres apps. Si dos días se llaman igual, se distinguen por el día de la semana
const DSEM=["","lunes","martes","miércoles","jueves","viernes","sábado","domingo"],nomDia=(L,i)=>L.some((d,k)=>k!==i&&norm(d.n)===norm(L[i].n))?`${L[i].n} (${DSEM[L[i].w]||i+1})`:String(L[i].n);
const rutina=()=>{try{const u=Object.entries(JSON.parse(localStorage.getItem("rutinas-jesus")).R||{}).filter(([,r])=>r&&r.uso&&Array.isArray(r.dias)).sort((a,b)=>(b[1].mod||0)-(a[1].mod||0)||(a[0]<b[0]?-1:1))[0];if(!u)return null;
 const A=u[1].dias,L=A.map((d,i)=>({w:+d.w,n:nomDia(A,i),e:Array.isArray(d.e)?d.e:[]})).filter(d=>d.e.length&&d.w>=1&&d.w<=7);return L.length?{id:u[0],nombre:String(u[1].nombre||"Rutina"),dias:L}:null}catch{return null}};
const nomSes=s=>String(s.n||DN[s.d-1]||"Entrenamiento");
// Días con las mismas claves que usa el resumen de nutrición
const dias=hoy=>Object.entries(lee().dias).filter(([f,d])=>F.test(f)&&f<=hoy&&d).map(([f,d])=>[f,f<inicio?{cintura:d.cintura}:d]).map(([f,d])=>{const p=num(d.p),g=num(d.g),c=num(d.c);let k=num(d.kcal);if(!k&&(p!==null&&g!==null&&c!==null))k=Math.round(p*4+g*9+c*4);return{f,p:num(d.peso),c:num(d.cintura),pr:p,gr:g,ch:c,k,s:num(d.pasos),z:num(d.sueno)}}).sort((a,b)=>a.f<b.f?-1:1);
const entrenos=hoy=>{const M=new Map();for(const s of ses()){if(s.fecha>hoy)continue;const e=M.get(s.fecha)||{f:s.fecha,n:0,x:[]};for(const x of s.ej){const L=sets(x);if(!L.length)continue;e.n+=L.length;e.x.push([nom(x).slice(0,60),Math.round(Math.max(...L.map(z=>z.w?z.w*(1+Math.min(z.r,20)/30):z.r))*10)/10])}if(e.n)M.set(s.fecha,e)}return[...M.values()]};
// Sesiones desde el inicio, con cada serie: lo usa Rutinas para crear rutinas con tus datos
const historia=hoy=>ses().filter(s=>s.fecha>=inicio&&s.fecha<=hoy).map(s=>({f:s.fecha,ej:s.ej.map(x=>({n:nom(x),sets:sets(x)})).filter(x=>x.sets.length)})).filter(s=>s.ej.length);
// Tu objetivo en Nutrición
const objetivo=()=>{try{return JSON.parse(localStorage.getItem("nutricion-jesus")).S.m.obj||""}catch{return""}};
const ultima=(n,antes)=>{const q=norm(ini(n));for(const s of ses().reverse())if(!antes||s.fecha<antes)for(const x of s.ej)if(norm(nom(x))===q){const L=sets(x);if(L.length)return{f:s.fecha,sets:L}}return null};
const reciente=()=>{const s=ses().at(-1);return s?{f:s.fecha,n:nomSes(s),ej:s.ej.length,se:s.ej.reduce((a,x)=>a+sets(x).length,0)}:null};
// Cardio de la semana de lunes a domingo que contiene ese día
const cardio=hoy=>{const D=lee().dias,[a,b,c]=hoy.split("-").map(Number),u=Date.UTC(a,b-1,c)/864e5,l=u-(u+3)%7;let n=0,m=0;for(let i=0;i<7;i++){const k=(D[new Date((l+i)*864e5).toISOString().slice(0,10)]||{}).cardio;if(Array.isArray(k))for(const x of k)if(num(x.m)>0){n++;m+=+x.m}}return{n,m}};
// En el iPhone, una app web de la pantalla de inicio guarda aparte de Safari: sin sincronizar, ahí no llega lo del atajo
// Tu meta de pasos es una sola: la que escribes en Registro, en Mis metas
const metaPasos=()=>{try{const v=+JSON.parse(localStorage.getItem(K)).ajustes.metas.pasos;return v>=1000&&v<=50000?v:null}catch{return null}};
const ponMetaPasos=v=>{try{const o=JSON.parse(localStorage.getItem(K)||"{}")||{};o.ajustes=o.ajustes||{};o.ajustes.metas={...o.ajustes.metas,pasos:v||0};localStorage.setItem(K,JSON.stringify(o))}catch{}};
// Días del mes en que empezó tu registro, pero anteriores a él, que marcaste a mano: entreno y cardio
const antes=A=>{const L=v=>[...new Set((Array.isArray(v)?v:[]).map(Number))].filter(n=>Number.isInteger(n)&&n>=1&&n<+inicio.slice(8)).sort((a,b)=>a-b);A=A&&typeof A==="object"?A:{};return{e:L(A.e),c:L(A.c)}};
// Los planes que has tenido: desde cuándo, qué días de la semana y cuántos cardios por semana
const planes=L=>(Array.isArray(L)?L:[]).filter(x=>Array.isArray(x)&&F.test(x[0])&&/^[1-7]{0,14}$/.test(x[1])&&x[2]>=0&&x[2]<=14).map(x=>[x[0],String(x[1]),+x[2]]).sort((a,b)=>a[0]<b[0]?-1:1).slice(-40);
// La rutina que elegiste entrenar en una fecha, aunque el calendario diga otra. La comparten Registro y Rutinas en este aparato
const EL="rutina-elegida",leeE=()=>{try{const o=JSON.parse(localStorage.getItem(EL));return o&&typeof o==="object"&&!Array.isArray(o)?o:{}}catch{return{}}};
const elegida=f=>{const n=leeE()[f];return typeof n==="string"&&n?n:null},elige=(f,n)=>{const o=leeE();if(n)o[f]=String(n).slice(0,30);else delete o[f];for(const k of Object.keys(o).sort().slice(0,-14))delete o[k];try{localStorage.setItem(EL,JSON.stringify(o))}catch{}};
const conectado=()=>{try{return!!JSON.parse(localStorage.getItem("nube-jesus")).u}catch{return false}};
const oye=fn=>{addEventListener("storage",e=>{if(e.key===K||e.key===EL||e.key===null)fn()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)fn()})};
// Cambia tus sesiones desde otra app. Se vuelve a leer antes de escribir para no perder nada
const cambiaSes=fn=>{let o={};try{o=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch{return false}o.dias=o.dias||{};o.ajustes=o.ajustes||{};o.sesiones=o.sesiones||{};fn(o.sesiones);try{localStorage.setItem(K,JSON.stringify(o));return true}catch{return false}};
// Escribe datos de un día desde otra sección
const ponDia=(f,v)=>{try{const o=JSON.parse(localStorage.getItem(K)||"{}")||{};o.dias=o.dias||{};o.sesiones=o.sesiones||{};o.ajustes=o.ajustes||{};o.dias[f]={...o.dias[f],...v,sync:true};localStorage.setItem(K,JSON.stringify(o));return true}catch{return false}};
const cargas=()=>{try{return(JSON.parse(localStorage.getItem(K)).ajustes||{}).cargas||{}}catch{return{}}};
// Récord: tu mejor serie de un ejercicio cuando supera a todas tus sesiones anteriores. Se comparan series con el mismo tipo de carga.
// No cuentan las máquinas asistidas, donde más peso es más ayuda, ni un salto mayor a 60%, que casi siempre es un dato mal escrito
const e1=z=>z.w?z.w*(1+Math.min(z.r,20)/30):z.r;
function records(s,todas){const R=[];if(!s||!s.ej)return R;const A=todas.filter(o=>o.fecha<s.fecha&&o.ej.length);for(const x of s.ej){if(/assist|asistid/i.test(x.s+" "+nom(x)))continue;const w=x.sets.some(z=>z.w>0),L=x.sets.filter(z=>z.r>0&&(z.w>0)===w);if(!L.length)continue;
  const mejor=L=>L.reduce((a,z)=>!a||e1(z)>e1(a)?z:a,null),z=mejor(L),a=mejor(A.flatMap(o=>o.ej.filter(y=>mismo(y,x)).flatMap(y=>y.sets.filter(z=>z.r>0&&(z.w>0)===w))));if(!a)continue;const p=e1(z)/e1(a)-1;if(p>.002&&p<=.6)R.push({n:nom(x),z,a,p})}
 return R.sort((a,b)=>b.p-a.p)}
// Lo que resume una sesión: series, volumen (peso por repeticiones) y la vez anterior que hiciste ese mismo día de tu rutina
const volumenS=s=>Math.round(s.ej.reduce((a,x)=>a+sets(x).reduce((b,z)=>b+z.w*z.r,0),0));
function cierre(s,todas){const n=norm(nomSes(s)),a=todas.filter(o=>o.fecha<s.fecha&&o.ej.length&&norm(nomSes(o))===n).sort((x,y)=>x.fecha<y.fecha?1:-1)[0];return{se:s.ej.reduce((k,x)=>k+sets(x).length,0),ej:s.ej.length,vol:volumenS(s),R:records(s,todas),a:a?{f:a.fecha,vol:volumenS(a)}:null}}
return{antes,planes,e1,records,cierre,ses,ponDia,nom,mismo,conocido,rutina,nomDia,nomSes,cambiaSes,cargas,norm,historia,objetivo,K,EL,elegida,elige,inicio,metaPasos,ponMetaPasos,cardio,dias,entrenos,ultima,reciente,conectado,get icono(){return navigator.standalone===true&&!conectado()},oye}})();
