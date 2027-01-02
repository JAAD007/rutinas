// Rutina, lectura de Strong y reglas de progresión. Sin acceso a la página: se puede probar aparte.
const SHEET="",ARRANQUE="2026-12-28",NORMAL="2026-12-28";
// s: nombre en Strong · c: nombre en el constructor · w0/r0: semana de reinicio · w1: carga de la rutina completa, en uso desde el 28 de diciembre (0 = peso corporal, null = por encontrar)
const RUT=[
{d:1,n:"Pull",dia:"Lunes",ej:[
 {"s": "T Bar Row", "c": "[S] Chest-Supported T-Bar Row", "n": 3, "lo": 6, "hi": 10, "rir": "1-2", "desc": 180, "w0": null, "r0": 8, "w1": null},
 {"s": "Lat Pulldown (Cable)", "c": "[A] Medium-Grip Pronated Lat Pulldown", "n": 3, "lo": 8, "hi": 12, "rir": "1-2", "desc": 180, "w0": null, "r0": 10, "w1": null},
 {"s": "Press Palloff", "c": "[A] Progressive Pallof Press", "n": 2, "lo": 10, "hi": 12, "rir": "1-2", "desc": 90, "w0": null, "r0": 10, "w1": null},
 {"s": "Cable Crunch", "c": "[S] Cable Crunch", "n": 2, "lo": 8, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 10, "w1": null},
 {"s": "Lateral Raise (Machine)", "c": "[S] Lateral Raise Machine", "n": 3, "lo": 10, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 12, "w1": null},
 {"s": "Incline Curl (Dumbbell)", "c": "[S] Incline Dumbbell Curl", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 120, "w0": null, "r0": 10, "w1": null}]},
{d:2,n:"Cuads",dia:"Martes",ej:[
 {"s": "Bulgarian Split Squat", "c": "[A] Bulgarian Split Squat (Medium Stance)", "n": 2, "lo": 8, "hi": 10, "rir": "2-3", "desc": 180, "w0": null, "r0": 8, "w1": null},
 {"s": "Leg Extension (Machine)", "c": "[S] Machine Leg Extension", "n": 3, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null},
 {"s": "Seated Leg Curl (Machine)", "c": "[S] Seated Leg Curl", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null},
 {"s": "Hip Adductor (Machine)", "c": "[S] Hip Adduction Machine", "n": 2, "lo": 12, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 12, "w1": null},
 {"s": "Calf Press on Leg Press", "c": "[S] Leg Press Calf Raise", "n": 3, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null}]},
{d:3,n:"Push",dia:"Miércoles",ej:[
 {"s": "Knee Raise (Captain's Chair)", "c": "[A] Hanging Knee Raise with Posterior Pelvic Tilt", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 90, "w0": null, "r0": 10, "w1": null},
 {"s": "Chest Press (Machine)", "c": "[S] Converging Machine Chest Press", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 180, "w0": null, "r0": 8, "w1": null},
 {"s": "Incline Bench Press (Dumbbell)", "c": "[A] Incline Dumbbell Press", "n": 2, "lo": 6, "hi": 10, "rir": "1-2", "desc": 180, "w0": null, "r0": 8, "w1": null},
 {"s": "Pec Deck (Machine)", "c": "[S] Pec Deck", "n": 2, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null},
 {"s": "Reverse Fly (Machine)", "c": "[S] Reverse Pec Deck", "n": 2, "lo": 12, "hi": 20, "rir": "1-2", "desc": 90, "w0": null, "r0": 15, "w1": null},
 {"s": "Pullover En Cable", "c": "[A] Cable Pullover", "n": 2, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 10, "w1": null},
 {"s": "Triceps Extension (Cable)", "c": "[S] Rope Overhead Triceps Extension", "n": 2, "lo": 10, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 12, "w1": null}]},
{d:4,n:"Isquios",dia:"Viernes",ej:[
 {"s": "Romanian Deadlift (Barbell)", "c": "[S] Romanian Deadlift", "n": 3, "lo": 6, "hi": 10, "rir": "2-3", "desc": 210, "w0": null, "r0": 8, "w1": null},
 {"s": "Lying Leg Curl (Machine)", "c": "[A] Lying Leg Curl", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 120, "w0": null, "r0": 10, "w1": null},
 {"s": "Leg Extension (Machine)", "c": "[S] Machine Leg Extension", "n": 3, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null},
 {"s": "Hip Adductor (Machine)", "c": "[S] Hip Adduction Machine", "n": 2, "lo": 12, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 12, "w1": null},
 {"s": "Calf Press on Seated Leg Press", "c": "[S] Seated Leg Press Calf Raise", "n": 3, "lo": 10, "hi": 15, "rir": "1-2", "desc": 120, "w0": null, "r0": 12, "w1": null}]},
{d:5,n:"Upper",dia:"Sábado",ej:[
 {"s": "Lat Pulldown (Single Arm)", "c": "[S] Single-Arm Cable Pulldown to Hip", "n": 3, "lo": 8, "hi": 12, "rir": "1-2", "desc": 120, "w0": null, "r0": 10, "w1": null},
 {"s": "Iso-Lateral Row (Machine)", "c": "[S] Single-Arm Chest-Supported Row to Hip", "n": 3, "lo": 8, "hi": 12, "rir": "1-2", "desc": 150, "w0": null, "r0": 8, "w1": null},
 {"s": "Cable Crunch", "c": "[S] Cable Crunch", "n": 2, "lo": 8, "hi": 15, "rir": "1-2", "desc": 90, "w0": null, "r0": 10, "w1": null},
 {"s": "Ab Wheel", "c": "[A] Ab Wheel Rollout", "n": 2, "lo": 6, "hi": 12, "rir": "2-3", "desc": 120, "w0": null, "r0": 6, "w1": null},
 {"s": "Incline Bench Press (Dumbbell)", "c": "[A] Incline Dumbbell Press", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 180, "w0": null, "r0": 8, "w1": null},
 {"s": "Shoulder Press (Plate Loaded)", "c": "[S] Converging Machine Shoulder Press", "n": 2, "lo": 8, "hi": 12, "rir": "1-2", "desc": 150, "w0": null, "r0": 8, "w1": null},
 {"s": "Lateral Raise (Cable)", "c": "[S] Behind-the-Back Cable Lateral Raise", "n": 2, "lo": 12, "hi": 20, "rir": "1-2", "desc": 90, "w0": null, "r0": 15, "w1": null},
 {"s": "Reverse Fly (Machine)", "c": "[S] Reverse Pec Deck", "n": 2, "lo": 12, "hi": 20, "rir": "1-2", "desc": 90, "w0": null, "r0": 15, "w1": null}]}];
// La lista de arriba es la rutina con la que empezó Registro. Si en Rutinas hay una en uso, usaRutina la pone en su lugar
RUT.forEach(r=>{r.w=[1,2,3,5,6][r.d-1]});
const FIJA=RUT.slice(),DSE=["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const LB=2.2046226;
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const mk=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const add=(s,n)=>{const d=mk(s);d.setDate(d.getDate()+n);return iso(d)};
const lunes=s=>add(s,-((mk(s).getDay()+6)%7));
const num=v=>{if(v==null)return null;v=String(v).trim().replace(/\s/g,"");if(!v)return null;
 if(/,\d{3}\./.test(v))v=v.replace(/,/g,"");else v=v.replace(",",".");const n=Number(v);return Number.isFinite(n)?n:null};
const diaDe=f=>f<ARRANQUE||HAYE&&ENLACE.cerrado(f)?0:(RUT.find(r=>r.w===(mk(f).getDay()||7))||{d:0}).d;
const NC=new Map(),norm=s=>{s=String(s);let v=NC.get(s);if(v===undefined){v=s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();if(NC.size>4000)NC.clear();NC.set(s,v)}return v};
const TODOS=new Map(FIJA.flatMap(r=>r.ej.map(e=>[norm(e.s),e])));
const HAYE=typeof ENLACE!=="undefined",nomE=x=>HAYE?ENLACE.nom(x):x.s,mismo=(a,b)=>norm(nomE(a))===norm(nomE(b));
// Un ejercicio de Rutinas {id,s,r,rir,d,c} con la forma que usa Registro. b: {n,m} de la base de ejercicios
const PMUS=/Cuádriceps|Isquio|Glúteo|Pantorrillas|Aductores/,lbDe=c=>/^Peso corporal/.test(c||"")?0:(m=>m?num(m[1]):null)(/^([\d.,]+) ?lb/.exec(c||""));
function deRutina(x,b,C){const n=b.n,k=norm(n);let w1=lbDe(x.c);if(w1===null)FIJA.forEach(r=>r.ej.forEach((e,i)=>{const c=(C||{})[r.d+"_"+i];if(w1===null&&c&&c[1]!=null&&norm(e.c.replace(/^\[[A-Z]\]\s*/,""))===k)w1=+c[1]}));
 return{s:n,e:n,c:n,id:x.id,n:x.s,lo:x.r[0],hi:x.r[1],rir:x.rir,...(Array.isArray(x.ri)?{ri:x.ri}:{}),desc:x.d,w0:null,r0:x.r[0],w1,pierna:PMUS.test(b.m)}}
// R: ENLACE.rutina() · base: id a {n,m} · C: cargas iniciales guardadas
function usaRutina(R,base,C){const L=R&&R.dias.map((d,i)=>({d:i+1,n:d.n,w:d.w,dia:DSE[d.w],ej:d.e.map(x=>base(x.id)&&deRutina(x,base(x.id),C)).filter(Boolean)})).filter(r=>r.ej.length);RUT.length=0;RUT.push(...(L&&L.length?L:FIJA));return RUT!==FIJA}
// El nombre del día manda. El número solo sirve para las sesiones de antes, que no llevaban nombre
const nomS=s=>String(s.n||(FIJA[s.d-1]||{}).n||"Entrenamiento"),diaS=s=>{const n=norm(nomS(s)),r=RUT.find(r=>norm(r.n)===n);return r?r.d:100};
// Clave de la sesión de un día: la que ya existe con ese nombre o un lugar libre. La sincronización acepta del 1 al 5
function claveS(S,f,n,d){const L=[1,2,3,4,5].map(i=>f+"_"+i),ya=L.find(k=>S[k]&&norm(nomS(S[k]))===norm(n));if(ya)return ya;const libre=k=>!S[k]||S[k].borrada;return[f+"_"+d,...L].find(k=>L.includes(k)&&libre(k))||null}
// Peso leído -> lb. "fix" detecta cargas que se escribieron en lb con la etiqueta kg.
function aLb(w,u,fix){
 if(!w)return{w:0};const mult=(x,m,t)=>Math.abs(x-Math.round(x/m)*m)<=t;
 if(u==="kg"){if(fix&&mult(w,2.5,.001))return{w,fix:true};return{w:Math.round(w*LB*2)/2}}
 const k=w/LB;if(fix&&(!mult(w,2.5,.001)||w===242.5)&&mult(k,2.5,.03))return{w:Math.round(k*2)/2,fix:true};
 return{w:Math.round(w*10)/10}}
const MES={ene:1,jan:1,feb:2,mar:3,abr:4,apr:4,may:5,jun:6,jul:7,ago:8,aug:8,sep:9,oct:10,nov:11,dic:12,dec:12};
function fechaDe(t){let m;
 if(m=t.match(/(\d{4})-(\d{2})-(\d{2})/))return m[0];
 const f=(a,b,c)=>MES[b]&&c>0&&c<32?a+"-"+String(MES[b]).padStart(2,"0")+"-"+String(c).padStart(2,"0"):null;
 const s=norm(t);
 if(m=s.match(/\b(\d{1,2}) (?:de )?([a-z]{3})[a-z]* (?:de |del )?(\d{4})/))return f(m[3],m[2],+m[1]);
 if(m=s.match(/\b([a-z]{3})[a-z]* (\d{1,2}) (\d{4})/))return f(m[3],m[1],+m[2]);
 return null}
function filasCsv(t,sep){const R=[];let r=[],c="",q=false;for(let i=0;i<t.length;i++){const x=t[i];
 if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}
 else if(x==='"')q=true;else if(x===sep){r.push(c);c=""}else if(x==="\n"){r.push(c);R.push(r);r=[];c=""}else if(x!=="\r")c+=x}
 if(c||r.length){r.push(c);R.push(r)}return R}
const diaNombre=n=>{const x=norm(n),r=RUT.find(r=>x===norm(r.n))||RUT.filter(r=>(" "+x+" ").includes(" "+norm(r.n)+" ")).sort((a,b)=>b.n.length-a.n.length)[0]||(HAYE?null:RUT.find(r=>x.includes(norm(r.n))));return r?r.d:0};
function agrupa(sets){ // sets: {fecha,nombre,ej,w,r,rir,fix}
 const S=new Map();for(const s of sets){const k=s.fecha+"|"+s.nombre;if(!S.has(k))S.set(k,{fecha:s.fecha,nombre:s.nombre,ej:new Map()});
  const E=S.get(k).ej;if(!E.has(s.ej))E.set(s.ej,{s:s.ej,sets:[],rir:null,fix:false});const e=E.get(s.ej);
  // W calentamiento, D drop set pegado a la serie anterior, F al fallo
  if(s.t==="w"){(e.cal=e.cal||[]).push({w:s.w,r:s.r});continue}if(s.t==="d"&&e.sets.length){const z=e.sets.at(-1);(z.ds=z.ds||[]).push({w:s.w,r:s.r});continue}
  e.sets.push({w:s.w,r:s.r,...(s.t==="f"?{i:0,f:1}:{})});if(s.rir!=null)e.rir=s.rir;if(s.fix)e.fix=true}
 return[...S.values()].map(x=>{const ej=[...x.ej.values()].filter(e=>e.sets.length);let d=diaNombre(x.nombre);
  if(!d){let best=0;for(const r of RUT){const n=ej.filter(e=>r.ej.some(y=>mismo(y,e))).length;if(n>best){best=n;d=r.d}}}
  return{fecha:x.fecha,d,nombre:x.nombre,ej}}).filter(x=>x.ej.length).sort((a,b)=>a.fecha<b.fecha?1:-1)}
function leeStrong(t,o={}){const fix=o.fix!==false,u0=o.uni||"lb";t=t.replace(/^\ufeff/,"").replace(/\u00a0/g," ");
 const cab=t.split("\n")[0];
 if(/exercise name|nombre del ejercicio/i.test(cab)){
  const sep=[";","\t",","].map(s=>[cab.split(s).length,s]).sort((a,b)=>b[0]-a[0])[0][1],F=filasCsv(t,sep),h=F.shift().map(norm);
  const col=(...n)=>h.findIndex(x=>n.some(y=>x===y||x.startsWith(y+" ")));
  const cF=col("date","fecha"),cN=col("workout name","nombre del entrenamiento"),cE=col("exercise name","nombre del ejercicio"),cS=col("set order","orden"),cW=h.findIndex(x=>/^(weight|peso)( |$)/.test(x)&&!/unit|unidad/.test(x)),cR=col("reps","repeticiones"),cP=col("rpe"),cU=h.findIndex(x=>/unit|unidad/.test(x)&&/weight|peso/.test(x));
  const uh=/\bkgs?\b/.test(h[cW]||"")?"kg":/\blbs?\b/.test(h[cW]||"")?"lb":u0,sets=[];
  for(const f of F){if(f.length<3)continue;const ord=(f[cS]||"").trim();if(ord&&!/^(\d+|[wdf])$/i.test(ord))continue;const r=num(f[cR]);if(!r)continue;
   const fe=fechaDe(f[cF]||"");if(!fe||(o.desde&&fe<o.desde))continue;
   const uf=cU>=0&&f[cU]?(/kg/i.test(f[cU])?"kg":"lb"):uh,a=aLb(num(f[cW])||0,uf,fix),p=cP>=0?num(f[cP]):null;
   sets.push({fecha:fe,nombre:f[cN]||"Entrenamiento",ej:f[cE].trim(),w:a.w,fix:a.fix,r,rir:p?Math.max(0,10-p):null,...(/^[wdf]$/i.test(ord)?{t:ord.toLowerCase()}:{})})}
  return agrupa(sets)}
 const sets=[],L=t.split("\n").map(x=>x.trim());let nombre=null,fecha=null,buf=[],ej=null,ini=0;
 // Un texto puede traer varios entrenamientos seguidos: cada uno empieza con su nombre y su fecha
 const cierra=()=>{for(const s of sets.slice(ini)){s.nombre=nombre||"Entrenamiento";s.fecha=fecha||o.fecha}ini=sets.length};
 const re=/^(?:(?:set|serie)\s*)?([a-z]?\d*)\s*[:.)]\s*\+?\s*([\d.,]+)\s*(kg|lbs?)?\s*[×x*]\s*(\d+)(?:.*?@\s*([\d.,]+))?/i,rb=/^(?:set|serie)\s*(\d+)\s*[:.]\s*(\d+)\s*(?:reps?|repeticiones|rep\.)?\s*$/i;
 for(const l of L){if(!l){if(ej){ej=null;buf=[]}else buf.push("");continue}
  const m=l.match(re),b=!m&&l.match(rb);
  if(m||b){if(!ej){ej=[...buf].reverse().find(x=>x&&(TODOS.has(norm(x))||HAYE&&ENLACE.conocido(x)!==null));
     if(!ej){while(buf.at(-1)==="")buf.pop();ej=buf.slice(buf.lastIndexOf("")+1)[0]}buf=[]}
   if(!ej)continue;
   const q=(m||b)[1],tp=/^[wcp]/i.test(q)||/\[\s*(calentamiento|warm)/i.test(l)?"w":/^d/i.test(q)||/\[\s*drop/i.test(l)?"d":/^f/i.test(q)||/\[\s*(fail|fallo|al fallo)/i.test(l)?"f":"",T=tp?{t:tp}:{}; // P1, W1, C1: calentamiento
   if(m){const a=aLb(num(m[2])||0,m[3]?(/kg/i.test(m[3])?"kg":"lb"):u0,fix),p=num(m[5]);sets.push({ej,w:a.w,fix:a.fix,r:+m[4],rir:p?Math.max(0,10-p):null,...T})}
   else sets.push({ej,w:0,r:+b[2],rir:null,...T});
   continue}
  if(/^https?:/.test(l))continue;
  const f=fechaDe(l);if(!fecha&&f){fecha=f;continue}
  if(f&&sets.length>ini&&/\d{1,2}:\d\d/.test(l)){const n=[...buf].reverse().find(Boolean);cierra();nombre=n||"Entrenamiento";fecha=f;ej=null;buf=[];continue}
  if(nombre===null){nombre=l;continue}
  if(ej){ej=null;buf=[]}buf.push(l)}
 cierra();return agrupa(sets)}
// Última vez de un ejercicio antes de una fecha. ses: lista de sesiones guardadas. Una semana ligera no cuenta: ahí bajaste el peso a propósito
function ultima(ses,e,antes){let b=null;for(const s of ses){if(s.borrada||s.lig||(antes&&s.fecha>=antes))continue;const x=s.ej.find(y=>mismo(y,e)&&y.sets.some(z=>z.r)&&!(HAYE&&ENLACE.raro(s.fecha,y)));if(x&&(!b||s.fecha>b.fecha))b={fecha:s.fecha,sets:x.sets.filter(z=>z.r),rir:x.rir}}return b}
const PIERNA=/Leg|Squat|Deadlift|Calf|Adductor/;
// Salto de peso: el que anotaste para esa máquina o, si no hay, 10 lb en pierna y 5 en lo demás
const saltoMio=e=>HAYE&&ENLACE.maq&&e.id?+ENLACE.maq(e.id).s||0:0,saltoDe=e=>saltoMio(e)||((e.pierna??(PIERNA.test(e.s)&&!/Raise/.test(e.s)))?10:5);
const medio=x=>Math.round(x*10)/10,lbT=x=>medio(x).toLocaleString("es-MX");
// Baja cerca de 5%, y con pesos chicos al menos un escalón: si no, el redondeo dejaba la misma carga
const bajar=(w,e)=>{const s=saltoMio(e)||5,b=medio(Math.min(Math.round(w*.95/s)*s,Math.ceil(w/s)*s-s));return b>=s?b:0};
// Esfuerzo que toca en cada serie (RIR: repeticiones que te guardas) y repeticiones de esta semana.
// e.ri trae el RIR de cada serie, por ejemplo 3, 2, 1. Sin eso, e.rir es un rango igual para todas.
// Si las repeticiones bajan por semanas, cada semana toca una parte del rango del ejercicio: empieza arriba y termina abajo
const rangoR=s=>{const m=/(\d+)(?:\s*-\s*(\d+))?/.exec(s||"1-2");return m?[+m[1],+(m[2]??m[1])]:[1,2]};
const ventana=(lo,hi,S)=>{if(!S||!S.per||hi-lo<3)return[lo,hi];const t=hi-Math.floor((hi-lo-2)*S.fr+1e-9);return[t-2,t]};
const riTxt=L=>L.every(x=>x===L[0])?String(L[0]):L.join(", ");
function esfuerzo(e,f,R){const S=HAYE&&ENLACE.semana?ENLACE.semana(f,R):null,[lo,hi]=ventana(e.lo,e.hi,S),n=Math.max(1,e.n);if(S&&S.lig)return{ti:Array(n).fill(4),txt:"4",S,lo,hi};
 if(Array.isArray(e.ri)&&e.ri.length){const ti=Array.from({length:n},(_,k)=>+(e.ri[k]??e.ri.at(-1)));return{ti,txt:riTxt(ti),S,lo,hi}}
 // Sin semanas planeadas, tus dos primeras semanas de la rutina completa van un poco más lejos del fallo
 const sem=Math.floor((mk(f)-mk(NORMAL))/6048e5+.01),txt=S?e.rir||"1-2":e.rir==="2-3"||sem<1?"2-3":sem<2?"2":e.rir||"1-2",[a,b]=rangoR(txt);return{ti:Array(n).fill((a+b)/2),txt,S,lo,hi}}
// Cuántas repeticiones te sobraron (+) o te faltaron (−) contra el esfuerzo que tocaba. Sin RIR marcado, ninguna
const sobra=(z,t)=>z.i==null?0:z.i>Math.ceil(t)?Math.min(4,z.i-Math.ceil(t)):z.i<Math.floor(t)?z.i-Math.floor(t):0;
function plan(e0,f,ses,R){
 // Un día anterior a tu rutina no tenía plan: se propone lo último que hiciste antes de esa fecha y, si no hay, tú escribes la carga
 if(f<NORMAL){const u=ultima(ses,e0,f),w=u?Math.max(...u.sets.map(s=>s.w||0)):null,[a,b]=rangoR(e0.rir);return{n:e0.n,r:u?Math.min(...u.sets.map(s=>s.r)):e0.lo,w,rir:e0.rir||"1-2",ti:Array(Math.max(1,e0.n)).fill((a+b)/2),lo:e0.lo,hi:e0.hi,por:u?"Lo último que hiciste antes de ese día":"Escribe el peso que usaste"}}
 const sem=Math.floor((mk(f)-mk(NORMAL))/6048e5+.01),{ti,txt:rir,S,lo,hi}=esfuerzo(e0,f,R),e={...e0,lo,hi},u=ultima(ses,e,f),inc=saltoDe(e),fijo={rir,ti,lo,hi},T0=k=>ti[Math.min(k,ti.length-1)];
 if(S&&S.lig){const paso=saltoMio(e)||5,w=u?Math.max(...u.sets.map(s=>s.w||0)):e.w1??null,r=u?Math.min(...u.sets.map(s=>s.r)):lo;return{...fijo,n:Math.max(1,Math.ceil(e.n/2)),r:Math.max(lo,Math.min(hi,r)),w:w?Math.max(paso,medio(Math.round(w*.9/paso)*paso)):w,lig:true,por:"Semana ligera: la mitad de series y 10% menos peso"}}
 if(!u||u.fecha<NORMAL){const w=e.w1??(u?u.sets[0].w:null);return{...fijo,n:e.n,r:lo,w,por:w===null?"Encuentra la carga con ese RIR":sem<1?"Primera semana completa":"La carga de tu rutina, para empezar"}}
 const Z=u.sets.map((z,k)=>({...z,i:z.i??(u.rir!=null&&k===u.sets.length-1?u.rir:null),k})),con=Z.some(z=>z.i!=null),w=Math.max(...Z.map(s=>s.w||0)),T=con?Z.filter(z=>(z.w||0)===w):Z,hice=Math.min(...T.map(z=>z.r)),min=Math.min(...T.map(z=>z.r+sobra(z,T0(z.k)))),full=Z.length>=e.n,da=(r,w,por)=>({...fijo,n:e.n,r,w,por});
 // Cambió el rango de la semana: el peso sale de lo que levantaste, para que te alcance con las repeticiones nuevas
 if(w&&S&&S.per){const A=ventana(e0.lo,e0.hi,ENLACE.semana(u.fecha,R));if(A[0]!==lo||A[1]!==hi){const z=T.find(z=>(z.w||0)===w),F=w*(1+(z.r+(z.i??T0(z.k)))/30),q=saltoMio(e)||5,v=medio(Math.max(q,Math.min(w*1.15,Math.floor(F/(1+(lo+1+T0(0))/30)/q+.3)*q)));return da(lo+1,v,`Tocan ${lo} a ${hi} repeticiones: ${v>w?"sube a":v<w?"baja a":"sigue en"} ${lbT(v)} lb`)}}
 // Con RIR marcado manda lo que podías hacer, no solo lo que hiciste
 const meta=Math.max(lo,Math.min(hi,min>hice?min:min<hice?hice:hice+1)),igual=min>hice?"te sobraban repeticiones, busca "+meta:min<hice?"repítela sin acercarte tanto al fallo":"";
 if(w===0)return da(min>=hi?hi:meta,0,min>=hi?"Ya completas el rango: alarga el recorrido o baja más lento":igual?igual[0].toUpperCase()+igual.slice(1):"Busca 1 repetición más");
 if(full&&min>=hi){const k=min>=hi+4&&2*inc<=w*.1?2:1;return da(lo,medio(w+inc*k),`Subes ${lbT(inc*k)} lb: `+(hice>=hi?"completaste "+e.n+" × "+hi:"te sobraban repeticiones"))}
 if(min<lo&&hice<lo||min<=lo-2){const b=bajar(w,e),x=hice<lo?"quedaste debajo de "+lo+" reps":"llegaste más cerca del fallo de lo que tocaba";return b?da(lo,b,"Bajas la carga: "+x):da(lo,w,"Misma carga: primero llega a "+lo+" reps")}
 if(!full&&min>=hi)return da(hi,w,"Misma carga: completa las "+e.n+" series");
 return da(meta,w,igual?"Misma carga: "+igual:"Misma carga, busca 1 repetición más")}
// Meta de la siguiente serie, según lo que hiciste y marcaste en la anterior. p: el plan de hoy · H: las series ya hechas
function serie(e,p,H){const u=H.at(-1);if(!u)return{w:p.w,r:p.r,por:""};if(u.i==null||p.lig)return{w:u.w,r:u.r,por:""};
 const lo=p.lo??e.lo,hi=p.hi??e.hi,T=p.ti||[1.5],t=T[Math.min(H.length-1,T.length-1)],d=sobra(u,t),c=u.r+d,tope=x=>Math.max(lo,Math.min(hi,x)),re=w=>Math.floor((u.w*(1+(u.r+u.i)/30)/w-1)*30-t+.5),cerca=d<0?"Ibas muy cerca del fallo":"Quedaste debajo de "+lo;
 if(!u.w)return{w:0,r:Math.max(1,Math.min(hi,c)),por:d>0&&c<=hi?"Te sobraban: busca "+c:d<0?"Ibas muy cerca del fallo: busca "+Math.max(1,c):""};
 if(c<lo){const w=bajar(u.w,e);if(w)return{w,r:tope(re(w)),por:`${cerca}: baja a ${lbT(w)} lb`}}
 if(c>=hi+2){const w=medio(u.w+saltoDe(e)),r=re(w);if(r>=lo)return{w,r:Math.min(hi,r),por:`Te sobraban repeticiones: sube a ${lbT(w)} lb`}}
 const r=tope(c);return{w:u.w,r,por:!d||r===u.r?"":d>0?"Te sobraban: busca "+r:"Ibas muy cerca del fallo: busca "+r}}
// Series de calentamiento antes de la primera pesada. ya: ese músculo ya trabajó hoy · comp: mueve varias articulaciones. Es un criterio práctico
function calienta(w,{ya,comp}){if(!w||w<20)return[];const P=ya?(comp?[[.7,4]]:[]):comp?(w>=135?[[.4,8],[.6,5],[.8,3]]:[[.5,8],[.7,4]]):[[.6,8]],R=[];for(const[x,r]of P){const v=Math.max(5,Math.round(w*x/5)*5);if(v<w&&(!R.length||v>R.at(-1).w))R.push({w:v,r})}return R}
// Discos de cada lado. barra: 0 si la máquina no lleva barra · L: los discos que hay
function discos(w,barra,L){const c2=v=>Math.round(v*100)/100;let x=c2((w-barra)/2);const lado=[];if(!(x>=0))return{lado,falta:null};for(const d of[...L].sort((a,b)=>b-a))while(x>=d-1e-6&&lado.length<14){lado.push(d);x=c2(x-d)}return{lado,falta:c2(x*2)}}
// Lo escrito en un campo: null si está vacío, NaN si no se entiende o está fuera de rango. En pasos y gramos, "10,000" y "10.000" son diez mil
const LIMITE={peso:[30,300],pasos:[0,100000],sueno:[0,24],c:[0,1500],g:[0,600],p:[0,800],meta:[1000,50000]};
function leeCampo(c,t){t=String(t??"").trim().toLowerCase().replace(/\s+/g," ");if(!t)return null;let v,m;
 if(c==="sueno"&&(m=/^(\d{1,2}) ?(?::|h) ?(\d{1,2})? ?m?(?:in)?$/.exec(t))){v=+(m[2]||0)>59?NaN:+m[1]+(+(m[2]||0))/60;v=Math.round(v*100)/100}
 else{t=t.replace(/ ?(kg|g|h|horas|pasos)$/,"").replace(/ /g,"");if(c!=="peso"&&c!=="sueno"&&/^\d{1,3}([.,]\d{3})+$/.test(t))t=t.replace(/[.,]/g,"");v=/^\d+([.,]\d+)?$/.test(t)?Number(t.replace(",",".")):NaN;if(c==="pasos"||c==="meta")v=Math.round(v)}
 const[a,b]=LIMITE[c];return v>=a&&v<=b?v:NaN}
// La única resta de la semana: (meta × 7 − lo que llevas) ÷ días que faltan. F: los 7 días, fin: último día que cuenta, h: hoy.
// Un día pasado sin dato cuenta como meta cumplida. Hoy sin dato cuenta entre los que faltan
function restaSemana(F,fin,h,valor,meta){let u=0,s=0,n=0,faltan=0;const sin=[];for(const f of F){const v=f>fin?null:valor(f);if(v!=null){u+=+v;s+=+v;n++}else if(f<=fin&&f<h){u+=meta;sin.push(f)}else faltan++}
 const t=meta*7;return{u,t,r:Math.round(t-u),faltan,dia:faltan?Math.round((t-u)/faltan):null,prom:n?Math.round(s/n):null,n,sin}}
// Los pasos siguen subiendo hasta la medianoche: hoy cuenta entre los días que faltan, hasta que alcanza lo que le toca
function restaPasos(F,fin,h,valor,meta){const v=fin===h&&F.includes(h)?valor(h):null,x=restaSemana(F,fin,h,f=>f===h?null:valor(f),meta);if(v==null||x.dia===null)return{...restaSemana(F,fin,h,valor,meta),abierto:fin===h&&v==null};return v<x.dia?{...x,abierto:true}:{...restaSemana(F,fin,h,valor,meta),abierto:false}}
// Promedio de pasos: solo días terminados. Si hoy es el único, se muestra hoy
const promPasos=(L,h)=>{const c=L.filter(([f,v])=>f<h&&v!=null).map(x=>+x[1]),t=L.find(([f,v])=>f===h&&v!=null);return c.length?{v:c.reduce((a,b)=>a+b)/c.length,n:c.length}:t?{v:+t[1],n:0}:null};
// Filas A:M de la pestaña REGISTRO. La columna M lleva una clave para actualizar sin duplicar.
function filasSesion(id,s){return s.ej.map((x,i)=>{const e=TODOS.get(norm(x.s)),st=x.sets.filter(z=>z.r).slice(0,4);if(!e||!st.length)return null;
 const f=[s.fecha,s.d,e.c];for(let k=0;k<4;k++)f.push(st[k]?st[k].w??"":"",st[k]?st[k].r:"");return[...f,x.rir??"","app "+id+"_"+i]}).filter(Boolean)}
const kcalDe=d=>d.kcal??((d.p==null&&d.g==null&&d.c==null)?null:Math.round((d.p||0)*4+(d.g||0)*9+(d.c||0)*4));
// DIARIO: columnas A:B y D:I. La C (cintura) se anota a mano en el documento y aquí nunca se toca.
const filaDia=(f,d)=>[[f,d.peso??""],[d.p??"",d.g??"",d.c??"",kcalDe(d)??"",d.pasos??"",d.sueno??""]];
// El Atajo del iPhone abre la página con #salud-20261228-pasos-8432-s-432-p-160-g-68-c-240 (s = sueño).
// La duración del sueño puede llegar en segundos, minutos u horas según el iPhone: se distingue por su tamaño.
const horas=n=>{const h=n>1440?n/3600:n>24?n/60:n;return h<=24?Math.round(h*100)/100:0};
// Cardio del Apple Watch: "tipo|duración" por entrenamiento, separados por ; o por renglón. Las pesas y los estiramientos no cuentan.
const NOCARDIO=/fuerza|strength|pesas|weight|core|abdom|flexib|estira|stretch|yoga|pilates|mente|mind|enfria|cool ?down|calenta|preparaci/i,
 TIPOS=[[/camin|walk/i,"Caminata"],[/corr|run|carrera/i,"Correr"],[/el[ií]pt|ellipt/i,"Elíptica"],[/bici|cicl|cycl|bike|spin/i,"Bicicleta"],[/escal[oó]n|escalera|stair|step/i,"Escaladora"],[/remo|row/i,"Remo"],[/nata|nado|swim/i,"Natación"],[/hiit|interval/i,"HIIT"],[/cuerda|rope/i,"Cuerda"],[/sender|hik/i,"Senderismo"],[/danc|baile/i,"Baile"],[/mixed cardio|cardio mixto/i,"Cardio mixto"],[/^(other|otro)$/i,"Otro"]];
const tipoC=t=>{t=String(t||"").replace(/\s+/g," ").trim().slice(0,40);const x=TIPOS.find(([r])=>r.test(t));return x?x[1]:t?t[0].toUpperCase()+t.slice(1):"Otro"};
// Acepta 0:45:12, 45:12, "45 min", "1 h 5 min", segundos o minutos sueltos. Devuelve minutos
function duraC(x){x=String(x??"").trim().toLowerCase();if(!x)return 0;const n=v=>Number(String(v).replace(/,(?=\d{3}(\D|$))/g,"").replace(",","."))||0;let m;
 if(/^\d+(:\d+){1,2}([.,]\d+)?$/.test(x)){const p=x.split(":").map(n);m=p.length===3?p[0]*60+p[1]+p[2]/60:p[0]+p[1]/60}
 else if(/[a-z]/.test(x)){const u=r=>{const q=x.match(r);return q?n(q[1]):0};m=u(/([\d.,]+)\s*h/)*60+u(/([\d.,]+)\s*m/)+u(/([\d.,]+)\s*s/)/60}
 else{const v=n(x);m=v>300?v/60:v}
 m=Math.round(m);return m>=1&&m<=600?m:0}
// Hora del reloj: 202612281830, o con a. m./p. m. si el iPhone usa 12 horas. Devuelve [día, minutos desde 1970]
const horaC=x=>{const m=/^(\d{4})(\d{2})(\d{2})(\d{1,2}?)(\d{2})([ap])?m?$/.exec(String(x||"").toLowerCase().replace(/[^0-9apm]/g,""));if(!m)return null;let h=+m[4];if(m[6])h=h%12+(m[6]==="p"?12:0);const f=m[1]+"-"+m[2]+"-"+m[3];return h>23||+m[5]>59||iso(mk(f))!==f?null:[f,Date.UTC(+m[1],m[2]-1,+m[3],h,+m[5])/6e4]};
// Cada renglón: "tipo|inicio|fin" (con su día) o "tipo|duración". La misma sesión guardada por dos apps cuenta una vez: queda la más larga.
const leeCardio=t=>{const L=[];for(const p of String(t||"").split(/[;\n]+/).map(l=>l.split("|").map(z=>z.trim()))){if(p.length<2||NOCARDIO.test(p[0]))continue;if(p.length<3){const m=duraC(p[1]);if(m)L.push({t:tipoC(p[0]),m,de:"atajo"});continue}
  const a=horaC(p[1]),b=horaC(p[2]);if(!a||!b)continue;const m=b[1]-a[1];if(m<1||m>600)continue;L.push({t:tipoC(p[0]),m,de:"atajo",f:a[0],a:a[1],b:b[1]})}
 return L.filter((c,i)=>c.a==null||!L.some((d,k)=>k!==i&&d.a!=null&&Math.min(c.b,d.b)-Math.max(c.a,d.a)>c.m/2&&(d.m>c.m||d.m===c.m&&k<i))).sort((x,y)=>(x.a||0)-(y.a||0)).map(({t,m,de,f})=>f?{t,m,de,f}:{t,m,de})};
// Lo del reloj sustituye a lo que mandó antes; lo escrito a mano se queda, salvo que sea la misma sesión
const uneCardio=(a,n)=>{const q=[...n];return[...(a||[]).filter(c=>{if(c.de==="atajo")return false;const i=q.findIndex(x=>x.t===c.t&&Math.abs(x.m-c.m)<=5);if(i<0)return true;q.splice(i,1);return false}),...n]};
// Huella corta de lo recibido, para no guardar dos veces lo mismo
const huella=h=>{if(h.length<=220)return h;let x=5381;for(let i=0;i<h.length;i++)x=(x*33^h.charCodeAt(i))>>>0;return h.slice(0,200)+"~"+x.toString(36)};
function leeSalud(h,hoy){h=String(h||"");for(let i=0;i<2&&/%[0-9a-f]{2}/i.test(h);i++)try{h=decodeURIComponent(h)}catch{break}const ik=h.search(/-k-/i),todo=ik<0?null:leeCardio(h.slice(ik+3));if(ik>=0)h=h.slice(0,ik)+"-";const m=/salud-(?:(\d{4})(\d{2})(\d{2}))?(-.+)$/i.exec(h.replace(/\s/g,"").replace(/[–—]/g,"--"));if(!m)return null;
 const kg=/-b-(\d{2,3})(?:-(\d))?(?:-|$)/i.exec(m[4]),f=m[1]?m[1]+"-"+m[2]+"-"+m[3]:hoy,v={},n={}; // sin fecha: es de hoy
 if(f>hoy||f<add(hoy,-31)||iso(mk(f))!==f)return null;
 for(const[,k0,q]of m[4].matchAll(/-(pasos|kcal|p|g|c|s|w|x|y|i|o|u)-(\d[\d.,:]*)/gi)){const k=k0.toLowerCase(),t=q.split(":").map(Number),x=Math.round(Number(q.replace(/[.,](?=\d{3}(\D|$))/g,"").replace(",",".")));
  if(k==="x"||k==="y"){n[k]=t.some(z=>z>0)||x>0?1:0;continue} // cuántos registros de sueño (x) y de proteína en 7 días (y) hay en Salud
  if(k==="i"||k==="o"){n[k]=x||0;continue} // pasos del iPhone y de otras apps
  if(k==="s"||k==="w"||k==="u"){const h=t.length>1?(t[0]<=24?Math.round((t[0]+t[1]/60+(t[2]||0)/3600)*100)/100:0):x>0?horas(x):0;if(h&&(k==="s"||!v.sueno))v.sueno=h;continue} // w: plan B del sueño
  if(x>0)v[k]=x}
 if(!v.pasos&&(n.i||n.o))v.pasos=Math.max(n.i||0,n.o||0); // sin reloj: la fuente más completa, nunca la suma
 if(kg){const q=+kg[1]+(+kg[2]||0)/10;if(q>=40&&q<=250)v.peso=q}
 // Cada sesión va a su día; solo se aceptan las de la última semana
 const solo=c=>({t:c.t,m:c.m,de:c.de}),cardio=todo&&todo.filter(c=>(c.f||f)===f).slice(0,8).map(solo),otros={};for(const c of todo||[])if(c.f&&c.f!==f&&c.f<=hoy&&c.f>=add(hoy,-7))(otros[c.f]=otros[c.f]||[]).push(solo(c));
 return Object.keys(v).length||todo&&todo.length?{f,v,n,cardio,otros}:null}
// Atajo versión 11: #salud7-DÍA_reloj_iphone_otro_sueñoReloj_sueñoOtro_prot_grasa_carb_peso;DÍA_…;-k-cardio. Trae la última semana
function leeSemana(h,hoy,desde){h=String(h||"");for(let i=0;i<2&&/%[0-9a-f]{2}/i.test(h);i++)try{h=decodeURIComponent(h)}catch{break}const m=/salud7-([^]*?)(?:-k-([^]*))?$/i.exec(h);if(!m)return null;const D={},min=[add(hoy,-8),desde||""].sort().at(-1),n=x=>{const v=Number(String(x||"").replace(/[^\d.]/g,""));return v>0?Math.round(v):0};
 for(const r of m[1].split(";")){const q=r.trim().split("_"),x=/^(\d{4})(\d{2})(\d{2})$/.exec(q[0]);if(!x||q.length!==10)continue;const f=x[1]+"-"+x[2]+"-"+x[3];if(iso(mk(f))!==f||f>hoy||f<min)continue;const v={},[,w,i,o,s,u,p,g,c,b]=q;
  const pa=n(w)||Math.max(n(i),n(o)),z=horas(n(s))||horas(n(u)),kg=Math.round(Number(String(b||"").replace(",","."))*10)/10;if(pa)v.pasos=pa;if(z)v.sueno=z;if(n(p))v.p=n(p);if(n(g))v.g=n(g);if(n(c))v.c=n(c);if(kg>=40&&kg<=250)v.peso=kg;D[f]={v,cardio:[]}}
 // Si el atajo lee menos días de pasos, el más viejo llega a medias: ese no se usa
 const T=m[1].split(";").map(r=>r.trim().split("_")).filter(q=>q.length===10),co=T.map(q=>n(q[1])||n(q[2])||n(q[3])),ul=co.reduce((a,x,i)=>x?i:a,-1);if(ul>0&&ul<T.length-1){const q=T[ul][0],f=q.slice(0,4)+"-"+q.slice(4,6)+"-"+q.slice(6,8);if(D[f])delete D[f].v.pasos}
 if(!Object.keys(D).length)return null;for(const c of m[2]?leeCardio(m[2]):[])if(c.f&&D[c.f])D[c.f].cardio.push({t:c.t,m:c.m,de:c.de});return D}
// El atajo manda tus últimas 40 sesiones del reloj, de cualquier fecha. De aquí salen las de cardio de los días que no trae la última semana (D).
// Si la lista llegó llena, el día más viejo puede venir a medias: ese no se usa
function cardioAntes(h,hoy,desde,D){h=String(h||"");for(let i=0;i<2&&/%[0-9a-f]{2}/i.test(h);i++)try{h=decodeURIComponent(h)}catch{break}const m=/salud7-[^]*?-k-([^]*)$/i.exec(h),R={};if(!m)return R;
 const F=m[1].split(/[;\n]+/).map(l=>l.split("|")).filter(p=>p.length>=3).map(p=>(horaC(p[1])||[""])[0]).filter(Boolean),corte=F.length>=40?F.reduce((a,f)=>f<a?f:a):"";
 for(const c of leeCardio(m[1]))if(c.f&&c.f>=desde&&c.f<=hoy&&c.f!==corte&&!(D||{})[c.f])(R[c.f]=R[c.f]||[]).push({t:c.t,m:c.m,de:c.de});return R}
if(typeof module!=="undefined")module.exports={serie,calienta,discos,esfuerzo,sobra,cardioAntes,FIJA,usaRutina,deRutina,nomS,diaS,claveS,mismo,leeCampo,restaSemana,restaPasos,promPasos,LIMITE,leeSemana,horaC,leeCardio,duraC,uneCardio,huella,leeSalud,filaDia,leeStrong,aLb,plan,filasSesion,RUT,fechaDe,diaDe,lunes,add,norm};
