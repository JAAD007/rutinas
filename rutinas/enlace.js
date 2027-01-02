// Une las tres apps: lee lo que Registro guarda en este mismo navegador. Todo se queda en el dispositivo.
const ENLACE=(()=>{const K="registro-jesus",CN={"t bar row": "[S] Chest-Supported T-Bar Row", "lat pulldown cable": "[A] Medium-Grip Pronated Lat Pulldown", "press palloff": "[A] Progressive Pallof Press", "cable crunch": "[S] Cable Crunch", "lateral raise machine": "[S] Lateral Raise Machine", "incline curl dumbbell": "[S] Incline Dumbbell Curl", "bulgarian split squat": "[A] Bulgarian Split Squat (Medium Stance)", "leg extension machine": "[S] Machine Leg Extension", "seated leg curl machine": "[S] Seated Leg Curl", "hip adductor machine": "[S] Hip Adduction Machine", "calf press on leg press": "[S] Leg Press Calf Raise", "knee raise captain s chair": "[A] Hanging Knee Raise with Posterior Pelvic Tilt", "chest press machine": "[S] Converging Machine Chest Press", "incline bench press dumbbell": "[A] Incline Dumbbell Press", "pec deck machine": "[S] Pec Deck", "reverse fly machine": "[S] Reverse Pec Deck", "pullover en cable": "[A] Cable Pullover", "triceps extension cable": "[S] Rope Overhead Triceps Extension", "romanian deadlift barbell": "[S] Romanian Deadlift", "lying leg curl machine": "[A] Lying Leg Curl", "calf press on seated leg press": "[S] Seated Leg Press Calf Raise", "lat pulldown single arm": "[S] Single-Arm Cable Pulldown to Hip", "iso lateral row machine": "[S] Single-Arm Chest-Supported Row to Hip", "ab wheel": "[A] Ab Wheel Rollout", "shoulder press plate loaded": "[S] Converging Machine Shoulder Press", "lateral raise cable": "[S] Behind-the-Back Cable Lateral Raise"},DN=["Pull", "Cuads", "Push", "Isquios", "Upper"];
// Tu registro de peso, comida, pasos y sueño empieza aquí. Los entrenamientos y el cardio cuentan siempre en la fecha en que los hiciste, aunque sean de antes
const inicio="2026-12-28";
const NC=new Map(),norm=s=>{s=String(s);let v=NC.get(s);if(v===undefined){v=s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();if(NC.size>4000)NC.clear();NC.set(s,v)}return v},ini=s=>String(s).replace(/^\[[A-Z]\]\s*/,"");
// Lo guardado se interpreta una sola vez mientras no cambie. Solo para leer: quien escribe vuelve a leer por su cuenta
let OB={},OBt=null;const todo=()=>{let t="";try{t=localStorage.getItem(K)||""}catch{}if(t!==OBt){OBt=t;try{OB=JSON.parse(t||"{}")||{}}catch{OB={}}}return OB},lee=()=>{const o=todo();return{dias:o.dias||{},sesiones:o.sesiones||{}}};
const F=/^\d{4}-\d\d-\d\d$/,num=v=>v!==null&&v!==undefined&&v!==""&&Number.isFinite(+v)?+v:null;
let SE=null,SEt=null;const ses=()=>{let t="";try{t=localStorage.getItem(K)||""}catch{}if(!SE||t!==SEt){SEt=t;SE=Object.values(lee().sesiones).filter(s=>s&&!s.borrada&&F.test(s.fecha)&&Array.isArray(s.ej)&&s.ej.length).sort((a,b)=>a.fecha<b.fecha?-1:1)}return SE.slice()};
// i: cuántas repeticiones te quedaban en esa serie (RIR), si lo marcaste · f: llegaste al fallo · ds: drop sets pegados a esa serie.
// Los drop sets suman volumen, pero no son series aparte. El calentamiento va en x.cal y no cuenta para nada
const chicas=L=>(Array.isArray(L)?L:[]).map(z=>({w:num((z||{}).w)||0,r:num((z||{}).r)||0})).filter(z=>z.r>0).slice(0,8),cal=x=>chicas(x.cal);
const sets=x=>(Array.isArray(x.sets)?x.sets:[]).map(z=>{const D=chicas(z.ds);return{w:num(z.w)||0,r:num(z.r)||0,...(num(z.i)===null?{}:{i:num(z.i)}),...(z.f?{f:1}:{}),...(D.length?{ds:D}:{})}}).filter(z=>z.r>0);
// «F» si fue al fallo y los drop sets que siguieron, para escribirlo junto a la serie
const marcaS=(z,por="×")=>(z.f?" F":"")+chicas(z.ds).map(d=>" + "+(d.w?d.w.toLocaleString("es-MX")+por:"")+d.r).join("");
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
 const A=u[1].dias,L=A.map((d,i)=>({w:+d.w,n:nomDia(A,i),e:Array.isArray(d.e)?d.e:[]})).filter(d=>d.e.length&&d.w>=1&&d.w<=7);return L.length?{id:u[0],nombre:String(u[1].nombre||"Rutina"),dias:L,...(u[1].blq?{blq:u[1].blq}:{}),...(F.test(u[1].creada)?{creada:u[1].creada}:{})}:null}catch{return null}};
// Tu primera sesión guardada, para saber hasta dónde se puede ir hacia atrás en Progreso
const primera=()=>{const s=ses()[0];return s&&s.fecha<inicio?s.fecha:inicio};
const nomSes=s=>String(s.n||DN[s.d-1]||"Entrenamiento");
// Días con las mismas claves que usa el resumen de nutrición
const dias=hoy=>Object.entries(lee().dias).filter(([f,d])=>F.test(f)&&f<=hoy&&d).map(([f,d])=>[f,f<inicio?{cintura:d.cintura}:d]).map(([f,d])=>{const p=num(d.p),g=num(d.g),c=num(d.c);let k=num(d.kcal);if(!k&&(p!==null&&g!==null&&c!==null))k=Math.round(p*4+g*9+c*4);return{f,p:num(d.peso),c:num(d.cintura),pr:p,gr:g,ch:c,k,s:num(d.pasos),z:num(d.sueno)}}).sort((a,b)=>a.f<b.f?-1:1);
const e1=z=>z.w?z.w*(1+Math.min(z.r,20)/30):z.r;
// La historia de cada ejercicio: tu mejor serie de cada día, por fecha. Todo lo que compara fuerza sale de aquí.
// Un dato muy lejos de los demás («1 × 1», o 2 lb donde usas 45) se guarda, pero no se compara: casi siempre es una serie sin medir o un error al escribir
let PU=null,PUt=null;
const puntos=()=>{let t="";try{t=localStorage.getItem(K)||""}catch{}if(PU&&t===PUt)return PU;PUt=t;const M=new Map();
 for(const s of ses())for(const x of s.ej){const L=sets(x);if(!L.length)continue;const n=nom(x),k=norm(n),w=L.some(z=>z.w>0),z=(w?L.filter(z=>z.w>0):L).reduce((a,z)=>e1(z)>e1(a)?z:a),e=Math.round(e1(z)*10)/10,q=M.get(k)||M.set(k,{n,P:[]}).get(k),u=q.P.at(-1),C=cal(x);
  if(u&&u.f===s.fecha){u.sets.push(...L);if(C.length)u.cal=[...(u.cal||[]),...C];if(w&&!u.w||w===u.w&&e>u.e)Object.assign(u,{e,z,w})}else q.P.push({f:s.fecha,e,z,w,sets:[...L],...(C.length?{cal:C}:{}),...(s.lig?{lig:1}:{})})}
 // Se comparan días con el mismo tipo de carga que el último: con peso o sin peso
 for(const q of M.values()){const w=q.P.at(-1).w,V=q.P.filter(p=>p.w===w).map(p=>p.e).sort((a,b)=>a-b),m=V[Math.floor(V.length/2)],[a,b]=w?[.4,2.5]:[.2,5];for(const p of q.P)p.raro=p.w!==w?"tipo":p.e<m*a||p.e>m*b?"lejos":""}
 return PU=M};
const raro=(f,x)=>{const q=puntos().get(norm(nom(x))),p=q&&q.P.find(p=>p.f===f);return!!p&&p.raro==="lejos"};
// Si lo que vas a guardar queda muy lejos de lo que haces en ese ejercicio, devuelve tu serie habitual
const habitual=x=>{const q=puntos().get(norm(nom(x))),L=sets(x);if(!q||!L.length)return null;const w=L.some(z=>z.w>0),P=q.P.filter(p=>!p.raro&&p.w===w).sort((a,b)=>a.e-b.e),m=P[Math.floor(P.length/2)],e=Math.max(...L.filter(z=>z.w>0===w).map(e1)),[a,b]=w?[.4,2.5]:[.2,5];return m&&(e<m.e*a||e>m.e*b)?m.z:null};
// Cómo va un ejercicio: tu última sesión contra la primera de los últimos 28 días. Si en esos días solo hay una, contra la anterior, de hasta 90 días atrás
const nD=f=>{const[a,b,c]=f.split("-").map(Number);return Date.UTC(a,b-1,c)/864e5};
const compara=(P,hoy)=>{const H=nD(hoy),L=P.filter(p=>!p.raro&&!p.lig&&p.f<=hoy),z=L.at(-1);if(!z)return{L,c:null};if(nD(z.f)<=H-29)return{L,c:null,viejo:true};const V=L.filter(p=>nD(p.f)>H-29),a=V.length>1?V[0]:L.at(-2);return a&&a.e&&nD(a.f)>H-91?{L,a,z,c:z.e/a.e-1}:{L,c:null}};
const entrenos=hoy=>{const M=new Map();for(const s of ses()){if(s.fecha>hoy)continue;const n=s.ej.reduce((a,x)=>a+sets(x).length,0);if(!n)continue;const e=M.get(s.fecha)||{f:s.fecha,n:0,x:[]};e.n+=n;M.set(s.fecha,e)}
 for(const q of puntos().values())for(const p of q.P)if(!p.raro&&M.has(p.f))M.get(p.f).x.push([q.n.slice(0,60),p.e]);return[...M.values()]};
// Todas tus sesiones, con cada serie: lo usa Rutinas para contar tus series por músculo y crear rutinas con tus datos
const historia=hoy=>ses().filter(s=>s.fecha<=hoy).map(s=>({f:s.fecha,ej:s.ej.map(x=>({n:nom(x),sets:sets(x),...(raro(s.fecha,x)?{raro:1}:{})})).filter(x=>x.sets.length)})).filter(s=>s.ej.length);
// Tu objetivo en Nutrición
const objetivo=()=>{try{return JSON.parse(localStorage.getItem("nutricion-jesus")).S.m.obj||""}catch{return""}};
const ultima=(n,antes)=>{const q=norm(ini(n));for(const s of ses().reverse())if(!s.lig&&(!antes||s.fecha<antes))for(const x of s.ej)if(norm(nom(x))===q&&!raro(s.fecha,x)){const L=sets(x);if(L.length)return{f:s.fecha,sets:L,cal:cal(x)}}return null};
const reciente=()=>{const s=ses().at(-1);return s?{f:s.fecha,n:nomSes(s),ej:s.ej.length,se:s.ej.reduce((a,x)=>a+sets(x).length,0)}:null};
// Una sesión de cardio cuenta desde estos minutos. Las más cortas se guardan, pero no suman
const minCardio=15;
// Días en que no abre el gym: no cuentan como falta. Si aun así guardaste un entreno ese día, manda el entreno
let CE=null,CEt=null;
const marcados=()=>{let L;try{L=JSON.parse(localStorage.getItem(K)).ajustes.metas.ng}catch{}return[...new Set((Array.isArray(L)?L:[]).filter(f=>F.test(f)))].sort()};
const cerrado=f=>{let t="";try{t=localStorage.getItem(K)||""}catch{}if(!CE||t!==CEt){CEt=t;CE=new Set(marcados());if(CE.size)for(const s of ses())CE.delete(s.fecha)}return CE.has(f)};
// Cardio de la semana de lunes a domingo que contiene ese día
const cardio=hoy=>{const D=lee().dias,[a,b,c]=hoy.split("-").map(Number),u=Date.UTC(a,b-1,c)/864e5,l=u-(u+3)%7;let n=0,m=0;for(let i=0;i<7;i++){const k=(D[new Date((l+i)*864e5).toISOString().slice(0,10)]||{}).cardio;if(Array.isArray(k))for(const x of k)if(num(x.m)>=minCardio){n++;m+=+x.m}}return{n,m}};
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
const cargas=()=>(todo().ajustes||{}).cargas||{};
// Semanas planeadas de una rutina. Al terminar el bloque empieza otro igual; sin r.blq no hay semanas.
// r.blq: {ini: lunes en que empezó, n: semanas en total, lig: semana ligera "fin", "ini" o "no", per: 1 si las repeticiones bajan por semanas}
const isoD=n=>new Date(n*864e5).toISOString().slice(0,10),lunD=n=>n-(n+3)%7;
const bloque=r=>{const b=r&&r.blq;if(!b||b.off||!F.test(b.ini))return null;return{ini:isoD(lunD(nD(b.ini))),n:Math.max(4,Math.min(16,Math.round(+b.n)||8)),lig:["ini","fin","no"].includes(b.lig)?b.lig:"fin",per:b.per?1:0}};
// fr: qué parte del camino llevas, de 0 a 1, sin contar la semana ligera. nada: sin semana ligera ni repeticiones que bajan, todas las semanas son iguales
const semana=(f,r)=>{const B=bloque(r===undefined?rutina():r);if(!B)return null;const k=Math.floor((nD(f)-nD(B.ini))/7);if(k<0)return null;const s=k%B.n,W=B.n-(B.lig==="no"?0:1),w=Math.min(W-1,Math.max(0,s-(B.lig==="ini"?1:0)));return{s:s+1,n:B.n,lig:B.lig==="fin"&&s===B.n-1||B.lig==="ini"&&s===0,per:B.per,fr:W>1?w/(W-1):0,v:Math.floor(k/B.n)+1,ini:isoD(nD(B.ini)+(k-s)*7),...(B.lig==="no"&&!B.per?{nada:1}:{})}};
// Lo que sabes de cada máquina: nota, salto de peso (s) y barra (b). Y los discos de tu gimnasio. Viajan con tus metas
const metasA=()=>(todo().ajustes||{}).metas||{};
const maq=id=>{const m=(metasA().mq||{})[id];return m&&typeof m==="object"?m:{}};
const DISCOS=[45,35,25,10,5,2.5],discos=()=>{const L=metasA().dc;return Array.isArray(L)&&L.length?DISCOS.filter(x=>L.includes(x)):DISCOS};
const ponMetas=fn=>{try{const o=JSON.parse(localStorage.getItem(K)||"{}")||{};o.ajustes=o.ajustes||{};const M={...o.ajustes.metas};fn(M);o.ajustes.metas=M;localStorage.setItem(K,JSON.stringify(o));return true}catch{return false}};
const ponMaq=(id,v)=>ponMetas(M=>{const Q={...M.mq},m={...Q[id],...v};for(const k in m)if(m[k]===null||m[k]===""||m[k]===undefined)delete m[k];if(Object.keys(m).length)Q[id]=m;else delete Q[id];if(Object.keys(Q).length)M.mq=Q;else delete M.mq});
const ponDiscos=L=>ponMetas(M=>{if(L.length&&L.length<DISCOS.length)M.dc=DISCOS.filter(x=>L.includes(x));else delete M.dc});
// Récord: tu mejor serie de un ejercicio cuando supera a todas tus sesiones anteriores. Se comparan series con el mismo tipo de carga.
// No cuentan las máquinas asistidas, donde más peso es más ayuda, ni un salto mayor a 60%, que casi siempre es un dato mal escrito
function records(s,todas){const R=[];if(!s||!s.ej)return R;const A=todas.filter(o=>o.fecha<s.fecha&&o.ej.length);for(const x of s.ej){if(/assist|asistid/i.test(x.s+" "+nom(x)))continue;const w=x.sets.some(z=>z.w>0),L=x.sets.filter(z=>z.r>0&&(z.w>0)===w);if(!L.length)continue;
  const mejor=L=>L.reduce((a,z)=>!a||e1(z)>e1(a)?z:a,null),z=mejor(L),a=mejor(A.flatMap(o=>o.ej.filter(y=>mismo(y,x)).flatMap(y=>y.sets.filter(z=>z.r>0&&(z.w>0)===w))));if(!a)continue;const p=e1(z)/e1(a)-1;if(p>.002&&p<=.6)R.push({n:nom(x),z,a,p})}
 return R.sort((a,b)=>b.p-a.p)}
// Lo que resume una sesión: series, volumen (peso por repeticiones) y la vez anterior que hiciste ese mismo día de tu rutina
const volumenS=s=>Math.round(s.ej.reduce((a,x)=>a+sets(x).reduce((b,z)=>b+z.w*z.r+(z.ds||[]).reduce((c,d)=>c+d.w*d.r,0),0),0));
function cierre(s,todas){const n=norm(nomSes(s)),a=todas.filter(o=>o.fecha<s.fecha&&o.ej.length&&norm(nomSes(o))===n).sort((x,y)=>x.fecha<y.fecha?1:-1)[0];return{se:s.ej.reduce((k,x)=>k+sets(x).length,0),ej:s.ej.length,vol:volumenS(s),R:records(s,todas),a:a?{f:a.fecha,vol:volumenS(a)}:null}}
return{sets,cal,marcaS,bloque,semana,maq,ponMaq,discos,ponDiscos,DISCOS,minCardio,marcados,cerrado,antes,planes,e1,puntos,raro,habitual,compara,primera,records,cierre,ses,ponDia,nom,mismo,conocido,rutina,nomDia,nomSes,cambiaSes,cargas,norm,historia,objetivo,K,EL,elegida,elige,inicio,metaPasos,ponMetaPasos,cardio,dias,entrenos,ultima,reciente,conectado,get icono(){return navigator.standalone===true&&!conectado()},oye}})();
