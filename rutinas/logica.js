// Reglas de la app: volumen, tiempo, creación de rutinas y formato del constructor. No toca la página: se prueba aparte.
const SEM=["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const EJ=new Map(BASE.map(x=>[x[0],{id:x[0],n:x[1],t:x[2],m:x[3],p:x[4],lo:x[5],hi:x[6],sec:x[7],nota:x[8],manc:x[9]}]));
const MUS=[...new Set(BASE.map(x=>x[3]))];

// Patrones del creador: clave → [músculo, patrón, compuesto, descanso en segundos]
const PAT={PH:["Pecho","Empuje horizontal / declinado",1,180],PI:["Pecho","Empuje inclinado (clavicular)",1,180],PA:["Pecho","Aducción (aperturas)",0,120],
VP:["Hombro frontal","Empuje vertical",1,150],HL:["Hombro lateral","Abducción",0,90],HP:["Hombro posterior","Abducción horizontal / face pull",0,90],
TV:["Espalda (dorsal ancho)","Tracción vertical",1,180],TC:["Espalda (dorsal ancho)","Tracción baja hacia cadera",1,120],PO:["Espalda (dorsal ancho)","Aislamiento (extensión de hombro)",0,120],TH:["Espalda media (grosor)","Tracción horizontal",1,180],
BE:["Bíceps","Flexión con hombro extendido (estirado)",0,120],BP:["Bíceps","Flexión en predicador",0,120],BM:["Bíceps","Martillo / neutro (braquial)",0,90],
TA:["Tríceps","Extensión con brazo arriba o acostado",0,90],TP:["Tríceps","Extensión con brazo abajo (pressdown)",0,90],
CS:["Cuádriceps","Sentadilla / Prensa",1,180],CE:["Cuádriceps","Extensión de rodilla",0,120],IB:["Isquiosurales","Bisagra de cadera",1,210],IF:["Isquiosurales","Flexión de rodilla",0,120],
GP:["Glúteo mayor","Extensión de cadera (contracción pico)",0,150],GM:["Glúteo medio / abductores","Abducción de cadera",0,90],AD:["Aductores","Aducción de cadera",0,90],PE:["Pantorrillas","Rodilla extendida (gastrocnemio)",0,120],
AC:["Recto abdominal","Flexión de columna (cargada)",0,90],AE:["Recto abdominal","Anti-extensión dinámica",0,120],AP:["Recto abdominal","Flexión pélvica (abdomen inferior)",0,90],OB:["Oblicuos","Anti-rotación",0,90]};
const descansoDe=e=>{const k=Object.values(PAT).find(x=>x[0]===e.m&&x[1]===e.p);return k?k[3]:e.sec.length?150:90};

// Número tras la clave: 1 esencial, 2 importante, 3 se quita primero si falta tiempo
const PLANT={
2:[[1,"Cuerpo A","CS1 PH1 TV1 IF2 HL2 TA3 AC3"],[4,"Cuerpo B","IB1 PI1 TH1 CE2 HP3 BE3 PE3"]],
3:[[1,"Cuerpo A","CS1 PH1 TV1 IF2 HL2 TA3 AC3"],[3,"Cuerpo B","IB1 VP2 TH1 PI1 CE2 BE3 PE3"],[5,"Cuerpo C","CS1 PH1 TC1 IF2 HP3 HL3 BM3 AP3"]],
4:[[1,"Upper A","TH1 PI1 TV1 PH2 HL2 TA2 BE3"],[2,"Lower A","CS1 IF1 CE2 AD3 PE2 AC2"],[4,"Upper B","TV1 PH1 TC2 VP2 HP2 HL3 BP2 TP3"],[5,"Lower B","IB1 CS1 IF2 GP2 PE3 AP2"]],
5:[[1,"Pull","TH1 TV1 TC2 HP2 BE2 AC2"],[2,"Cuads","CS1 CE1 IF2 AD3 PE2"],[3,"Push","PH1 PI1 PA2 HL2 TA2 AP3"],[5,"Isquios","IB1 IF1 CE2 GP2 PE3"],[6,"Upper","TV1 PI1 TH2 VP2 HL2 BM3 TP3 AE3"]],
6:[[1,"Push A","PH1 PI1 VP2 HL2 TA2 AC3"],[2,"Pull A","TV1 TH1 TC2 HP2 BE2"],[3,"Pierna A","CS1 IF1 CE2 AD3 PE2"],[4,"Push B","PI1 PA2 VP3 HL2 TP2 AP3"],[5,"Pull B","TH1 TV1 PO3 HP2 BM2 OB3"],[6,"Pierna B","IB1 CS1 IF2 GP2 PE3"]]};
const OBJ={ganar:"Ganar músculo",grasa:"Bajar grasa",mantener:"Mantener",fuerza:"Fuerza"};
const NIV={nuevo:"Principiante",medio:"Intermedio",alto:"Avanzado"};
const PRI={Pecho:["PA","Pecho"],Espalda:["TV","Espalda (dorsal ancho)","Espalda media (grosor)"],Hombros:["HL","Hombro lateral","Hombro posterior","Hombro frontal"],"Bíceps":["BE","Bíceps"],"Tríceps":["TA","Tríceps"],"Cuádriceps":["CE","Cuádriceps"],Isquios:["IF","Isquiosurales"],"Glúteos":["GP","Glúteo mayor"],Pantorrillas:["PE","Pantorrillas"],Abdomen:["AC","Recto abdominal","Oblicuos"]};

// Mismo cálculo del constructor: 40 s por serie, descanso y 1 min para cambiar de ejercicio
const minutos=d=>Math.round(d.e.reduce((a,x)=>a+x.s*(40+x.d)+60,0)/60);
const series=r=>r.dias.reduce((a,d)=>a+d.e.reduce((b,x)=>b+x.s,0),0);

// Límites por músculo, en series por semana: [mínimo, máximo efectivo, tolerable, tipo de respaldo, explicación].
// Tipo 2: estudios que compararon volúmenes en ese músculo. 1: un estudio midió crecimiento, sin comparar máximos. 0: solo experiencia de entrenadores (RP).
// Mínimo = extremo alto del MEV de RP; máximo = donde termina el rango productivo; tolerable = extremo alto del MRV. Si dos páginas de RP se contradicen, va la cifra menor.
const LIM={
"Cuádriceps":[6,20,24,2,"En hombres entrenados, pasar de 20 series no dio una ventaja clara. Con 24 crecieron igual que con 12. Hay estudios con 32 a 52 series, pero duran pocas semanas."],
"Bíceps":[8,20,25,2,"Con 9 series ya hubo crecimiento en gente entrenada. Pasar de 20 no dio una ventaja clara, y 27 no superó a 18."],
"Tríceps":[6,20,26,2,"Es el músculo donde más de 20 series sí ayudó, pero contando completas las de press. Aquí el press cuenta la mitad."],
Pantorrillas:[6,16,24,2,"En mujeres sin experiencia, 12 series dieron más crecimiento que 6. No se probaron más de 12, así que el máximo es de entrenadores."],
Isquiosurales:[4,8,14,1,"El curl nórdico hizo crecer el músculo con unas 4 a 9 series, y no con dosis menores. Recuperan lento, por eso su máximo es bajo."],
Pecho:[6,16,24,1,"Hay pocos estudios. En principiantes, 1 y 3 series por sesión de pec deck dieron lo mismo. El máximo es de entrenadores."],
"Hombro lateral":[8,24,30,1,"Con 10 series de elevaciones creció de 3 a 5% en gente entrenada. Nadie ha medido el máximo; los entrenadores lo ponen alto porque recupera rápido."],
"Glúteo mayor":[6,12,18,1,"Creció 15% con 10 series de prensa en principiantes. Para el máximo, RP publica cifras distintas (de 12 a 30); usé la menor."],
"Espalda (dorsal ancho)":[7,15,19,0,"Sin estudios que comparen volúmenes. RP da 10, 20 y 25 series para toda la espalda; aquí están repartidas entre jalones y remos."],
"Espalda media (grosor)":[7,15,19,0,"Sin estudios que comparen volúmenes. RP da 10, 20 y 25 series para toda la espalda; aquí están repartidas entre jalones y remos."],
"Hombro posterior":[4,12,20,0,"Sin estudios que comparen volúmenes. Los remos ya lo trabajan, por eso el mínimo es bajo."],
"Hombro frontal":[2,8,12,0,"Sin estudios que comparen volúmenes. El press ya lo trabaja mucho, por eso necesita poco."],
Trapecio:[4,12,20,0,"Sin estudios que comparen volúmenes. Remos, hombro y peso muerto ya lo trabajan."],
"Recto abdominal":[4,12,20,0,"Sin estudios que comparen volúmenes. Cifras de entrenadores para el abdomen."],
Antebrazo:[8,15,20,0,"Sin estudios que comparen volúmenes. Si nunca lo has entrenado directo, 2 series bastan para empezar. El agarre ya lo fatiga."]};
const SINREF={Cuello:"Sin mínimo ni máximo publicados. En un estudio creció con 9 series directas por semana y no con sentadilla, peso muerto y remo solos.",Aductores:"Sin mínimo ni máximo publicados. En un estudio crecieron 6% con 10 series semanales de prensa."};
const respaldo=m=>LIM[m]?LIM[m][4]:SINREF[m]||"No encontré estudios ni guías que fijen un mínimo o un máximo para este músculo.";
const TIPO=["Solo experiencia de entrenadores","Evidencia parcial","Estudios en este músculo"];
const vmin=m=>LIM[m]?LIM[m][0]:"–",vmax=m=>LIM[m]?LIM[m][1]:"–";
const nivelVol=(m,t)=>{const l=LIM[m];return!l?"nada":t<l[0]?"bajo":t<=l[1]?"bien":t<=l[2]?"pasa":"alto"};
const lectura=(t,m)=>t===0?"Sin asignar":{nada:"Sin referencia",bajo:"Bajo el mínimo",bien:"En rango",pasa:"Más de lo efectivo",alto:"Más de lo tolerable"}[nivelVol(m,t)];
// Meta de un músculo prioritario: de la mitad de su rango (12 como mucho, donde empieza el rango óptimo de Baz-Valle 2022) a su máximo efectivo. Criterio práctico.
const metaDe=m=>[Math.min(12,Math.ceil((LIM[m][0]+LIM[m][1])/2)),LIM[m][1]];
// El hombro frontal no lleva meta porque el press ya lo trabaja; los oblicuos, porque no hay cifras.
const musPri=p=>PRI[p].slice(1).filter(m=>LIM[m]&&m!=="Hombro frontal");
const guiaPri=r=>{const V=new Map(volumen(r).map(v=>[v.m,v.t]));return(r.pri||[]).filter(p=>PRI[p]).flatMap(musPri).map(m=>{const t=V.get(m)||0,[lo,hi]=metaDe(m);return{m,t,lo,hi,falta:Math.max(0,Math.ceil(lo-t)),sobra:Math.max(0,t-hi)}})};
// Mínimo que debe cumplir cada músculo. Para mantener basta la mitad del mínimo para crecer (criterio práctico: conservar pide mucho menos que crecer).
const pisoDe=(m,obj)=>obj==="mantener"?Math.ceil(LIM[m][0]/2):LIM[m][0];
const PRIN=["Cuádriceps","Isquiosurales","Pecho","Espalda (dorsal ancho)","Espalda media (grosor)","Hombro lateral","Bíceps","Tríceps"],SEGU=["Glúteo mayor","Pantorrillas","Hombro posterior","Recto abdominal"];
// Meta semanal: qué tanto subir entre el mínimo y el máximo efectivo de cada músculo. Más series dan más crecimiento, con rendimiento decreciente (Pelland 2026);
// cuánto le toca a cada nivel es criterio práctico. h: lo que sale de tu historial (ver historial).
function parteMeta(o){const h=o.h||{},n=o.nivel;let f={nuevo:0,medio:.2,alto:.45}[n];if(o.obj==="grasa"||h.deficit)f-=.2;if(o.obj==="fuerza")f*=.5;if(o.min>=90&&!h.deficit)f+=.12;if(h.fatiga)f-=.2;return Math.max(0,f)}
function metaVol(m,o){const[l,x]=LIM[m];if(o.obj==="mantener")return o.nivel==="alto"?l:pisoDe(m,o.obj);
 return Math.max(l,Math.min(x,topeHist(m,o),Math.round(l+parteMeta(o)*(x-l))))}
// Con 3 semanas o más de registro: hasta 20% más de lo que ya haces (Scarpelli 2022), o 2 series si es poco. Nunca bajo el mínimo.
const topeHist=(m,o)=>o.h&&o.h.vol?Math.max(LIM[m][0],Math.ceil((o.h.vol[m]||0)*1.2),Math.round(o.h.vol[m]||0)+2):Infinity;
// Series directas + 0.5 por cada serie en que el músculo trabaja como secundario
function volumen(r){const V={};const v=m=>V[m]||(V[m]={dir:0,ind:0,dias:new Set()});
 r.dias.forEach((d,i)=>d.e.forEach(x=>{const e=EJ.get(x.id);if(!e)return;v(e.m).dir+=x.s;v(e.m).dias.add(i);e.sec.forEach(s=>v(s).ind+=x.s/2)}));
 return Object.entries(V).map(([m,o])=>({m,dir:o.dir,ind:o.ind,t:o.dir+o.ind,dias:o.dias.size})).sort((a,b)=>b.t-a.t)}

function avisos(r,lim){const A=[],V=volumen(r),t=m=>(V.find(x=>x.m===m)||{t:0}).t;
 const b=["Pecho","Espalda (dorsal ancho)","Espalda media (grosor)","Cuádriceps","Isquiosurales","Hombro lateral","Bíceps","Tríceps"].filter(m=>t(m)<pisoDe(m,r.obj)).map(m=>`${m} (${t(m)} de ${pisoDe(m,r.obj)})`);
 if(r.dias.length&&b.length)A.push(`Bajo su mínimo semanal: ${b.join(", ")}.`);
 V.filter(x=>nivelVol(x.m,x.t)==="alto").forEach(x=>A.push(`${x.m}: ${x.t} series por semana, más de las ${LIM[x.m][2]} que se consideran tolerables.`));
 r.dias.forEach(d=>{const m=minutos(d);if(m>(lim||75))A.push(`${d.n}: ${m} min, más de los ${lim||75} que buscas.`);
  const v=new Set();d.e.forEach(x=>{if(v.has(x.id))A.push(`${d.n}: ${EJ.get(x.id).n} está repetido.`);v.add(x.id)})});
 return A}

function elige(k,o,usados){const[m,p]=PAT[k];let C=[...EJ.values()].filter(e=>e.m===m&&e.p===p),ok=C;
 if(o.lugar==="manc"){ok=C.filter(e=>e.manc);if(!ok.length)ok=[...EJ.values()].filter(e=>e.m===m&&e.manc);if(!ok.length&&k[0]==="T"&&k!=="TA"&&k!=="TP")ok=[...EJ.values()].filter(e=>e.m==="Espalda media (grosor)"&&e.manc)}
 const pts=e=>({S:3,A:2,B:0})[e.t]+(o.mios&&o.mios.has(e.id)&&!(o.h&&o.h.cambia.has(e.id))?3:0)+(o.h?o.h.avanza.has(e.id)?1:o.h.cambia.has(e.id)?-1:0:0)-(usados.get(e.id)||0)*3-(/Single-|Assisted|\(Meters\)|\(Seconds\)|Cyclist|Lu Raise|Nordic|Sissy|Spanish|Step-Up|45° Hip/.test(e.n)?1.6:0)+(o.obj==="fuerza"&&PAT[k][2]&&/Barbell|High-Bar|Front Squat|Romanian Deadlift$|Pull-Up \(Body/.test(e.n)?4:0);
 ok=ok.map((e,i)=>[pts(e),-i,e]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
 return ok.length?ok[0][2]:null}

// Lleva cada prioridad a su meta sin pasar del tiempo. Si no cabe, recorta músculos que quedan en su mínimo o arriba. Después sube a los demás a su mínimo y a la meta de tu nivel. Al final baja lo que pase del máximo efectivo.
function ajusta(r,o,usados){const P=(o.pri||[]).flatMap(musPri),todos=new Set((o.pri||[]).flatMap(p=>PRI[p].slice(1))),mus=x=>EJ.get(x.id).m,vol=m=>{let t=0;for(const d of r.dias)for(const x of d.e){const e=EJ.get(x.id);if(e.m===m)t+=x.s;if(e.sec.includes(m))t+=x.s/2}return t},cab=o.min>=75||o.dias<4?8:7,cabe=d=>minutos(d)<=o.min,PIE=new Set(["Cuádriceps","Isquiosurales","Glúteo mayor","Glúteo medio / abductores","Aductores","Pantorrillas"]),CEN=new Set(["Recto abdominal","Oblicuos"]);
 let piso=m=>LIM[m][0],libre=true,tope=o.nivel==="nuevo"?3:4;
 // Un ejercicio nuevo va en un día del mismo tipo: torso con torso, pierna con pierna. El abdomen cabe en cualquiera.
 const va=(d,m)=>{if(libre||CEN.has(m)||/^Cuerpo/.test(d.n))return true;const p=d.e.filter(x=>PIE.has(mus(x))).length,t=d.e.filter(x=>!PIE.has(mus(x))&&!CEN.has(mus(x))).length;return PIE.has(m)?p>=t:t>=p};
 const enDia=(d,m)=>d.e.reduce((a,x)=>a+(mus(x)===m?x.s:0),0);
 let duro=false;const recorta=d=>{for(let g=0;g<30&&!cabe(d);g++){const C=[...d.e].reverse().filter(x=>!todos.has(mus(x))&&(libre||x._r!==1||x.s>3)),sobra=(x,n)=>duro||!LIM[mus(x)]||vol(mus(x))-n>=piso(mus(x));
   if(!libre)C.sort((a,b)=>b._r-a._r);const a=C.find(x=>x.s>2&&sobra(x,1));if(a){a.s--;continue}
   const z=C.find(x=>x._r!==1&&sobra(x,x.s));if(!z||d.e.length<5)return false;d.e.splice(d.e.indexOf(z),1)}return cabe(d)};
 const intenta=(d,f)=>{const antes=d.e.map(x=>({...x}));if(f(d)&&recorta(d))return true;d.e=antes;return false};
 const sube=m=>{const D=[...r.dias].sort((a,b)=>enDia(a,m)-enDia(b,m)).filter(d=>enDia(d,m)<8);
  for(const d of D)if(intenta(d,d=>{const x=d.e.find(x=>mus(x)===m&&x.s<tope);return x&&++x.s}))return true;
  for(const d of D)if(d.e.length<(libre?7:cab)&&va(d,m)&&intenta(d,d=>{for(const k of Object.keys(PAT).filter(k=>PAT[k][0]===m).sort((a,b)=>PAT[a][2]-PAT[b][2])){const x=elige(k,o,usados);if(!x||mus({id:x.id})!==m||d.e.some(y=>y.id===x.id||EJ.get(y.id).p===x.p))continue;
    usados.set(x.id,(usados.get(x.id)||0)+1);d.e.push({id:x.id,s:2,r:[x.lo,x.hi],rir:rirDe(o,k,x),d:PAT[k][3],c:"",_r:libre?1:3});return true}return false}))return true;
  return false};
 const listo=new Set();for(let g=0;g<80;g++){const f=P.filter(m=>!listo.has(m)).map(m=>[metaDe(m)[0]-vol(m),m]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0])[0];if(!f)break;if(!sube(f[1]))listo.add(f[1])}
 // Con muy poco tiempo: la prioridad llega al menos a su mínimo, aunque los demás bajen del suyo
 duro=true;for(const m of P)for(let g=0;g<20&&vol(m)<LIM[m][0]&&sube(m);g++);
 // Los demás músculos: primero todos a su mínimo y luego a la meta de tu nivel, sin quitarle a nadie lo que necesita
 duro=false;libre=false;const sinPri=L=>L.filter(m=>!todos.has(m)),llena=(L,meta)=>{const ya=new Set();for(let g=0;g<120;g++){const f=L.filter(m=>!ya.has(m)&&vol(m)<meta(m)).sort((a,b)=>vol(a)/meta(a)-vol(b)/meta(b))[0];if(!f)break;if(!sube(f))ya.add(f)}};
 const min=m=>pisoDe(m,o.obj);piso=m=>LIM[m]?min(m):0;const pri=()=>{const t=tope;tope=5;llena(P,m=>Math.max(metaDe(m)[0],metaVol(m,o)));tope=t};pri();llena(sinPri(PRIN),min);const t0=tope;tope=4;llena(sinPri(PRIN),min);tope=t0;llena(sinPri(SEGU),min);pri();
 piso=m=>P.includes(m)?metaDe(m)[0]:metaVol(m,o);llena(sinPri(PRIN),m=>metaVol(m,o));llena(sinPri(SEGU),m=>metaVol(m,o));
 // Hasta 8 ejercicios por día: sale primero lo menos importante
 for(const d of r.dias)while(d.e.length>8){const z=[3,2,1].map(k=>[...d.e].reverse().find(x=>x._r===k&&!todos.has(mus(x)))).find(Boolean)||d.e.at(-1);d.e.splice(d.e.indexOf(z),1)}
 const alto=m=>Math.min(LIM[m][1],Math.max(todos.has(m)&&LIM[m]&&P.includes(m)?metaDe(m)[0]:0,LIM[m][1]));
 for(const m in LIM)for(let g=0;g<30&&vol(m)>alto(m);g++){const C=r.dias.flatMap(d=>d.e.filter(x=>mus(x)===m).map(x=>[d,x])),a=C.filter(c=>c[1].s>2).sort((a,b)=>b[1].s-a[1].s||b[1]._r-a[1]._r)[0];if(a){a[1].s--;continue}
  const z=C.filter(c=>c[0].e.length>4&&vol(m)-c[1].s>=LIM[m][0]).sort((a,b)=>b[1]._r-a[1]._r)[0];if(!z)break;z[0].e.splice(z[0].e.indexOf(z[1]),1)}
 // Con historial: baja lo que pase del tope de tu volumen real, sin dejar a ningún músculo bajo su mínimo
 if(o.h&&o.h.vol){const B=[...PRIN,...SEGU],bajo=()=>B.reduce((a,m)=>a+Math.max(0,piso2(m)-vol(m)),0),piso2=m=>pisoDe(m,o.obj);
  for(const m of sinPri(B))for(const[d,x]of r.dias.flatMap(d=>d.e.filter(x=>mus(x)===m).map(x=>[d,x])).sort((a,b)=>b[1]._r-a[1]._r))while(x.s>2&&vol(m)>topeHist(m,o)){const q=bajo();x.s--;if(bajo()>q){x.s++;break}}}}

// Qué tan cerca del fallo. Avanzado deja 0-1 en aislamiento con máquina, polea o mancuerna (con barra se guarda 1-2); con fatiga o en principiantes se guarda más.
const rirDe=(o,k,x)=>o.nivel==="nuevo"||k==="IB"||/Bulgarian|Ab Wheel/.test(x.n)?"2-3":o.nivel==="alto"&&!PAT[k][2]&&!(o.h&&o.h.fatiga)&&!/Barbell|Sissy|Hanging/.test(x.n)?"0-1":"1-2";
// Esfuerzo que sube en cada serie, como lo planea Jesús: los pesados terminan a 1 del fallo y los de aislamiento al fallo
const riDe=(e,n)=>{const c=e.sec.length>0&&!["Hombro lateral","Hombro posterior","Recto abdominal","Pantorrillas","Bíceps","Glúteo mayor"].includes(e.m),L=c?[3,2,1]:[1,0,0];return n<3?L.slice(1,1+n):n===3?L:[L[0],...Array(n-2).fill(L[1]),L[2]]};
// o: {dias,obj,nivel,min,pri:[],lugar:"gym"|"manc",mios:Set,h:historial o null}
function arma(o,usados){const nuevo=o.nivel==="nuevo",exp=o.nivel==="alto"&&!(o.h&&(o.h.deficit||o.h.fatiga)),pm=new Set((o.pri||[]).flatMap(p=>PRI[p].slice(1)));
 const D=PLANT[o.dias].map(([w,n,s])=>({w,n,k:s.split(" ").map(x=>[x.slice(0,2),+x[2]])}));
 // En fuerza, el día abre con press, sentadilla o peso muerto
 if(o.obj==="fuerza")D.forEach(d=>{const i=d.k.findIndex(x=>["CS","PH","IB"].includes(x[0]));if(i>0)d.k.unshift([d.k.splice(i,1)[0][0],1])});
 for(const p of o.pri||[]){const ms=PRI[p].slice(1),tiene=d=>d.k.some(([k])=>ms.includes(PAT[k][0]));
  while(D.filter(tiene).length<Math.min(2,D.length)){const d=D.filter(x=>!tiene(x)).sort((a,b)=>a.k.length-b.k.length)[0];d.k.push([PRI[p][0],1])}}
 const dias=D.map(d=>{const en=new Set(),e=[];d.k.forEach(([k,r])=>{const x=elige(k,o,usados);if(!x||en.has(x.id))return;en.add(x.id);usados.set(x.id,(usados.get(x.id)||0)+1);
   const c=PAT[k][2],pr=pm.has(x.m),primero=c&&!e.length;
   let s={ganar:3,grasa:c?3:2,mantener:2,fuerza:primero?4:c?3:2}[o.obj];if(nuevo)s=Math.min(s,o.obj==="fuerza"&&primero?3:2);if(exp&&c&&(o.obj==="ganar"&&r===1||o.obj==="fuerza"&&primero))s++;if(pr)s=Math.min(Math.max(4,s),s+1);
   const f=o.obj==="fuerza"&&primero&&!nuevo&&["CS","PH","IB"].includes(k);
   e.push({id:x.id,s,r:f?exp?[3,5]:[4,6]:[x.lo,x.hi],rir:f?"2-3":rirDe(o,k,x),d:f?210:PAT[k][3],c:"",_r:pr?1:r})});
  // Si no cabe en el tiempo: primero baja a 2 series lo menos importante y después lo quita
  const dia={w:d.w,n:d.n,e};
  for(let g=0;g<60&&minutos(dia)>o.min;g++){const q=[3,2,1].map(r=>[...e].reverse().find(x=>x._r===r&&x.s>2)),z=[3,2].map(r=>[...e].reverse().find(x=>x._r===r));
   const x=q[0]||z[0]&&[z[0]]||q[1]||z[1]&&[z[1]]||q[2]||e.length>4&&[e.at(-1)];if(!x)break;if(Array.isArray(x))e.splice(e.indexOf(x[0]),1);else x.s--}
  return dia});
 const R={dias};ajusta(R,o,usados);return R}
function crea(o){let us=new Map(),R=arma(o,us);const pm=new Set((o.pri||[]).flatMap(p=>PRI[p].slice(1)));
 // Una prioridad nunca deja a su músculo con menos series que la misma rutina sin prioridad: si pasa, parte de esa rutina y le agrega
 const P=(o.pri||[]).flatMap(musPri);if(P.length){const va=r=>{const V=new Map(volumen(r).map(v=>[v.m,v.t]));return P.map(m=>Math.min(V.get(m)||0,metaDe(m)[0]))},suma=a=>a.reduce((x,y)=>x+y,0);
  const u2=new Map(),R2=arma({...o,pri:[]},u2),A=va(R2),R3={dias:R2.dias.map(d=>({...d,e:d.e.map(x=>({...x}))}))};ajusta(R2,o,u2);
  R=[R,R2,R3].filter(r=>va(r).every((w,i)=>w>=A[i])).sort((a,b)=>suma(va(b))-suma(va(a)))[0]}
 const dias=R.dias;
 // Lo prioritario va al inicio; abdomen y pantorrillas no, para no cansar el tronco antes de lo pesado
 ["Recto abdominal","Oblicuos","Pantorrillas"].forEach(m=>pm.delete(m));
 dias.forEach(d=>{if(pm.size&&o.obj!=="fuerza")d.e=[...d.e.filter(x=>pm.has(EJ.get(x.id).m)),...d.e.filter(x=>!pm.has(EJ.get(x.id).m))];d.e.forEach(x=>{delete x._r;x.c=cargaDe(x,o);if(o.ri)x.ri=riDe(EJ.get(x.id),x.s)})});if(o.w&&o.w.length===dias.length)dias.forEach((d,i)=>d.w=o.w[i]);
 return{nombre:o.nombre||`${OBJ[o.obj]} · ${o.dias} días`,obj:o.obj,min:o.min,nota:"",pri:[...(o.pri||[])],dias,por:porque(o,{dias})}}

// Lo que dicen tus entrenamientos, pesajes y sueño. T: [{f,ej:[{n,sets:[{w,r}]}]}] · D: días de Registro · obj: tu objetivo en Nutrición
const NOM=new Map([...EJ.values()].map(e=>[normN(e.n),e.id]));
function normN(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim()}
const nDia=f=>{const[a,m,d]=f.split("-").map(Number);return Math.round(Date.UTC(a,m-1,d)/864e5)};
function historial(T,D,hoy,obj){const H=nDia(hoy),S=T.filter(s=>nDia(s.f)>H-42&&s.f<=hoy).sort((a,b)=>a.f<b.f?-1:1),R={n:S.length,dias:S.length?H-nDia(S[0].f)+1:0,carga:new Map(),vol:null,avanza:new Set(),estanca:new Set(),cambia:new Set(),baja:0,deficit:null,ritmo:null,sueno:null,fatiga:null,fuera:new Set()};
 const E=new Map(),V={},desde=Math.max(H-27,S.length?nDia(S[0].f):H);
 for(const s of S)for(const x of s.ej){const id=NOM.get(normN(x.n));if(!x.sets.length)continue;if(!id){R.fuera.add(String(x.n).slice(0,60));continue}const b=Math.max(...x.sets.map(z=>z.w?z.w*(1+Math.min(z.r,20)/30):z.r));if(!x.raro){(E.get(id)||E.set(id,[]).get(id)).push([nDia(s.f),b]);R.carga.set(id,{f:s.f,sets:x.sets})}
  if(nDia(s.f)>=desde){const e=EJ.get(id);V[e.m]=(V[e.m]||0)+x.sets.length;for(const k of e.sec)V[k]=(V[k]||0)+x.sets.length/2}}
 const sem=(H-desde+1)/7;if(R.dias>=21&&S.length>=6){R.vol={};for(const m in V)R.vol[m]=V[m]/sem}
 // Progreso: tus dos últimas sesiones del ejercicio contra las dos primeras, con 4 sesiones y 3 semanas como mínimo
 for(const[id,L]of E)if(L.length>=4&&L.at(-1)[0]-L[0][0]>=21){const a=(L[0][1]+L[1][1])/2,b=(L.at(-1)[1]+L.at(-2)[1])/2,c=b/a-1;if(c>=.02)R.avanza.add(id);else R.estanca.add(id);if(c<=-.03)R.baja++}
 const P=D.filter(d=>d.p&&nDia(d.f)>H-28&&d.f<=hoy).map(d=>[nDia(d.f)-H,d.p]),n=P.length;
 if(n>=6&&P.at(-1)[0]-P[0][0]>=14){const mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n,b=P.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/P.reduce((a,p)=>a+(p[0]-mx)**2,0);R.ritmo=b*7/my*100;R.deficit=R.ritmo<=-.25?"peso":null}
 else if(obj==="bajar")R.deficit="plan";
 const Z=D.filter(d=>d.z>0&&nDia(d.f)>H-14&&d.f<=hoy).map(d=>d.z);if(Z.length>=7){R.sueno=Z.reduce((a,b)=>a+b)/Z.length;if(R.sueno<6.5)R.fatiga="sueno"}
 if(R.baja>=3&&R.baja>R.avanza.size)R.fatiga="fuerza";
 // Solo cambia los detenidos si la mayoría avanza: si se detienen casi todos, o estás a dieta o cansado, el problema no es el ejercicio
 if(!R.deficit&&!R.fatiga&&R.avanza.size>R.estanca.size)R.cambia=new Set(R.estanca);return R}
// Carga: solo la que ya usaste, y solo si sirve para las repeticiones que pide la rutina. Nunca inventa una.
function cargaDe(x,o){const u=o.h&&o.h.carga.get(x.id);if(!u)return"";const w=Math.max(...u.sets.map(z=>z.w)),L=u.sets.filter(z=>z.w===w);if(!w)return"Peso corporal";const b=Math.max(...L.map(z=>z.r));
 if(b<x.r[0]-2||b>x.r[1]+3)return"";return`${String(Math.round(w*10)/10)} lb`+(L.length>=2&&L.every(z=>z.r>=x.r[1])?", ya súbele":"")}
// Explicación de cómo se armó, para leerla después
const kg1=x=>(Math.round(x*10)/10).toLocaleString("es-MX");
function porque(o,r){const L=[],h=o.h,f=parteMeta(o),menos=o.nivel==="nuevo"?"la meta de series se queda en el mínimo":"la meta de series es menor",n=(a,b,c)=>a+" "+(a===1?b:c);
 L.push(`Reparto de ${o.dias} días: ${PLANT[o.dias].map(d=>d[1]).join(", ")}.`);
 L.push(o.obj==="mantener"?`Mantener: al menos la mitad del mínimo para crecer en cada músculo${o.nivel==="alto"?"; por ser Avanzado, el mínimo completo":""}.`:`${NIV[o.nivel]}: cada músculo busca ${f<.05?"llegar a su mínimo semanal":f<.4?"un poco más que su mínimo semanal":"cerca de la mitad entre su mínimo y su máximo efectivo"}${{nuevo:", y te guardas 2 o 3 repeticiones",medio:"",alto:", y el aislamiento va casi al fallo"}[o.nivel]}${o.min<=60?", hasta donde alcanza tu tiempo":""}.`);
 if(o.obj==="grasa")L.push("Bajar grasa: menos series de aislamiento. La grasa se pierde con la alimentación; las pesas cuidan tu músculo.");
 if(o.obj==="fuerza")L.push(`Fuerza: abre con el levantamiento pesado y repeticiones bajas${o.nivel==="nuevo"?" solo cuando ganes experiencia":""}.`);
 const V=new Map(volumen(r).map(v=>[v.m,v.t])),F=PRIN.filter(m=>(V.get(m)||0)<pisoDe(m,o.obj));
 if(F.length)L.push(`No alcanzaron su mínimo semanal: ${F.map(m=>`${m} (${kg1(V.get(m)||0)} de ${pisoDe(m,o.obj)})`).join(", ")}. ${[F.some(m=>m!=="Espalda (dorsal ancho)")||o.lugar!=="manc"?"Con más días o más minutos por sesión se completan.":"",o.lugar==="manc"&&F.includes("Espalda (dorsal ancho)")?"Al dorsal ancho, con mancuernas, solo lo trabajan los remos: hacen falta dominadas o jalones.":""].filter(Boolean).join(" ")}`);
 if(!h)L.push("No usó tu historial.");
 else{const c=r.dias.reduce((a,d)=>a+d.e.filter(x=>x.c).length,0),t=r.dias.reduce((a,d)=>a+d.e.length,0);
  L.push(c?`Tus cargas: ${c} de ${t} ejercicios ya traen el último peso que usaste.`:"Tus cargas: todavía no hay ninguna que sirva para estos ejercicios.");
  L.push(h.vol?"Tu volumen real: la meta de cada músculo sube como mucho 20% (o 2 series) sobre lo que ya haces, salvo para llegar a su mínimo.":`Tu volumen y tu progreso: hacen falta 3 semanas de entrenamientos; llevas ${n(h.n,"sesión","sesiones")}.`);
  if(h.fuera.size)L.push(`No contó ${n(h.fuera.size,"ejercicio","ejercicios")} de tu registro que no están en la lista: ${[...h.fuera].slice(0,3).join(", ")}${h.fuera.size>3?"…":"."}`);
  if(h.vol&&(h.avanza.size||h.estanca.size))L.push(`Tu progreso: ${n(h.avanza.size,"ejercicio avanza","ejercicios avanzan")} y ${n(h.estanca.size,"está detenido","están detenidos")}. ${h.cambia.size?"Prefirió los que avanzan y buscó otra opción para los detenidos.":h.estanca.size?"No los cambió por eso: a dieta, con cansancio o cuando se detienen casi todos, la causa no suele ser el ejercicio.":"Los conservó cuando pudo."}`);
  if(h.deficit&&o.obj!=="mantener")L.push((h.deficit==="peso"?`Vas bajando ${kg1(-h.ritmo)}% de tu peso por semana`:"Tu plan en Nutrición es bajar de peso")+`, así que ${menos}. En un ensayo con personas a dieta, más series no cuidaron más músculo.`);
  if(h.fatiga&&o.obj!=="mantener")L.push((h.fatiga==="sueno"?`Duermes ${kg1(h.sueno)} horas en promedio`:"Tu fuerza viene bajando en varios ejercicios")+`, así que ${menos}. Es un criterio práctico.`)}
 return L}

// Ejercicios parecidos a uno: primero el mismo movimiento, los mejor evaluados y los que ya conoces.
// o: {ya: los que ya están ese día, hechos: id → tu última serie, manc: solo mancuernas}
function sugiere(e,o={}){const ya=o.ya||new Set(),H=o.hechos||new Map();
 return[...EJ.values()].filter(x=>x.id!==e.id&&x.m===e.m&&!ya.has(x.id)&&(!o.manc||x.manc)).map((x,i)=>({x,i,v:(x.p===e.p?4:0)+({S:3,A:2,B:0})[x.t]+(H.has(x.id)?2.5:0)-(RARO.test(x.n)?1.6:0)})).sort((a,b)=>b.v-a.v||a.i-b.i).slice(0,o.n||3).map(({x})=>({id:x.id,por:x.p===e.p?"Mismo movimiento":"Mismo músculo, otro ángulo"}))}
const RARO=/Single-|Assisted|\(Meters\)|\(Seconds\)|Cyclist|Lu Raise|Nordic|Sissy|Spanish|Step-Up|45° Hip/;
// Qué le falta a un día: un ejercicio por cada músculo corto de series en la semana, si va con ese día. Torso con torso, pierna con pierna
const ZPIE=new Set(["Cuádriceps","Isquiosurales","Glúteo mayor","Pantorrillas"]);
function falta(r,k,o={}){const d=r.dias[k],V=new Map(volumen(r).map(v=>[v.m,v.t])),G=new Map(guiaPri(r).map(g=>[g.m,g])),M=d.e.map(x=>EJ.get(x.id).m),pie=M.filter(m=>ZPIE.has(m)).length,tor=M.filter(m=>!ZPIE.has(m)&&m!=="Recto abdominal").length,va=m=>!M.length||m==="Recto abdominal"||/^Cuerpo|full/i.test(d.n)||(ZPIE.has(m)?pie>=tor:tor>=pie),ya=new Set(d.e.map(x=>x.id)),H=o.hechos||new Map();
 return[...PRIN,...SEGU].filter(va).map(m=>{const t=V.get(m)||0,g=G.get(m),f=g&&g.falta?g.falta:Math.ceil(pisoDe(m,r.obj)-t);return{m,f,g:!!(g&&g.falta),t}}).filter(x=>x.f>0).sort((a,b)=>b.g-a.g||b.f-a.f).slice(0,o.n||3).map(({m,f,g})=>{const P=new Set(d.e.map(x=>EJ.get(x.id).p)),x=[...EJ.values()].filter(x=>x.m===m&&!ya.has(x.id)&&(!o.manc||x.manc)).map((x,i)=>({x,i,v:({S:3,A:2,B:0})[x.t]+(H.has(x.id)?2.5:0)-(P.has(x.p)?3:0)-(RARO.test(x.n)?1.6:0)})).sort((a,b)=>b.v-a.v||a.i-b.i)[0];return x&&{id:x.x.id,m,f,por:`${g?"Tu prioridad, ":""}${g?m.toLowerCase():m}: ${f===1?"falta 1 serie":`faltan ${f} series`} por semana`}}).filter(Boolean)}

const cargaTxt=c=>!c?"busca la carga":c==="Por encontrar"?"busca la carga":"empieza con "+(c==="Peso corporal"?"peso corporal":c);
const repsTxt=x=>x.r[0]===x.r[1]?String(x.r[0]):x.r[0]+"-"+x.r[1];
const rirTxt=x=>Array.isArray(x.ri)&&x.ri.length?(L=>L.every(v=>v===L[0])?String(L[0]):L.join(", "))(Array.from({length:x.s},(_,k)=>x.ri[k]??x.ri.at(-1))):x.rir;
const descTxt=s=>s<120?s+" s":s%60?(Math.floor(s/60)+" min "+s%60+" s"):s/60+" min";

function texto(r){return r.nombre+"\n"+r.dias.map(d=>`\n${SEM[d.w]} · ${d.n}\n`+d.e.map((x,i)=>`${i+1}. ${EJ.get(x.id).n}: ${x.s} × ${repsTxt(x)}, RIR ${rirTxt(x)}, descanso ${descTxt(x.d)}${x.c&&x.c!=="Por encontrar"?", "+x.c:""}`).join("\n")).join("\n")}

// 42 filas (6 días × 7 lugares) de las columnas E a L de S1 RUTINAS. Un 8.º ejercicio pasa a un día libre como misma visita.
function bloque(r){const B=[];for(const d of r.dias){const n=`${SEM[d.w].toUpperCase()} · ${d.n.toUpperCase()}`;for(let i=0;i<Math.max(1,d.e.length);i+=7)B.push([i?n+" (continúa: misma visita)":n,d.e.slice(i,i+7)])}
 if(B.length>6)return null;const F=[];
 for(let i=0;i<6;i++)for(let j=0;j<7;j++){const b=B[i],x=b&&b[1][j];if(!x){F.push(["","","","","","","",""]);continue}const e=EJ.get(x.id);F.push([b[0],e.m,e.p,`[${e.t}] ${e.n}`,String(x.s),"'"+x.rir,x.d+" s",`${repsTxt(x)} reps · ${cargaTxt(x.c)}`])}
 return F}
if(typeof module!=="undefined")module.exports={historial,metaVol,pisoDe,PRIN,SEGU,cargaDe,porque,guiaPri,metaDe,musPri,LIM,respaldo,nivelVol,BASE,EJ,PLANT,PAT,OBJ,PRI,crea,volumen,minutos,series,avisos,bloque,texto,lectura,sugiere,falta,riDe};
