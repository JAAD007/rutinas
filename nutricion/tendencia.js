// Tendencia de peso y sugerencias. Sin acceso a la página: se puede probar aparte.
// El ritmo sale de una recta ajustada a los pesajes (mínimos cuadrados), con su margen de error.
const dnum=f=>{const[a,m,d]=f.split("-").map(Number);return Math.round(Date.UTC(a,m-1,d)/864e5)},dfec=n=>new Date(n*864e5).toISOString().slice(0,10);
// Junta los pesajes de la app (h) con los del Diario (dz). Si un día está en los dos, gana el de Hoy: es el de la mañana.
// pesajes.desde: los pesajes de antes se conservan, pero no cuentan
function pesajes(s){const m=new Map(),D=pesajes.desde||"";for(const z of s.h||[])if(z.p&&z.f>=D)m.set(z.f,{f:z.f,p:z.p,o:"app"});for(const z of s.dz||[])if(z.p&&z.f>=D)m.set(z.f,{f:z.f,p:z.p,o:"diario"});return[...m.values()].sort((a,b)=>a.f<b.f?-1:1)}
const MINP=6,MIND=14;
function tendencia(s,hoy){const H=dnum(hoy),P=pesajes(s).filter(x=>x.f<=hoy),u=P.at(-1);if(!u)return{n:0,P,falta:"sin"};
 const cam=(s.pl||[]).at(-1),desde=cam&&cam.f?dnum(cam.f)+7:-1e9; // tras cambiar el plan, la primera semana es sobre todo agua
 let V=P.filter(x=>dnum(x.f)>=Math.max(H-28,desde));const n=V.length,dias=n>1?dnum(V.at(-1).f)-dnum(V[0].f):0,viejo=H-dnum(u.f);
 const R={n,dias,P,V,u,viejo,cambio:cam&&cam.f&&H-dnum(cam.f)<21?cam.f:null,falta:null,b:null};
 // Promedio de 7 días para el peso del plan, como en el documento
 const s7=P.filter(x=>dnum(x.f)>H-7),s14=P.filter(x=>dnum(x.f)>H-14);R.p7=s7.length?s7.reduce((a,x)=>a+x.p,0)/s7.length:u.p;R.prom=s14.length>=3&&s7.length?s7.reduce((a,x)=>a+x.p,0)/s7.length:u.p;
 if(n>=3&&dias>=6){const X=V.map(x=>dnum(x.f)-H),mx=X.reduce((a,b)=>a+b)/n,my=V.reduce((a,x)=>a+x.p,0)/n,sx=X.reduce((a,x)=>a+(x-mx)**2,0),b=X.reduce((a,x,i)=>a+(x-mx)*(V[i].p-my),0)/sx,a=my-b*mx;
  const sd=Math.max(Math.sqrt(X.reduce((q,x,i)=>q+(V[i].p-a-b*x)**2,0)/Math.max(n-2,1)),.4),xf=dnum(V.at(-1).f)-H;
  Object.assign(R,{b,a,x0:X[0],xf,w:a+b*xf,sem:b*7,err:sd/Math.sqrt(sx)*7});R.pct=R.sem/R.w*100;R.epct=R.err/R.w*100}
 if(viejo>7)R.falta="viejo";else if(n<MINP||dias<MIND)R.falta="pocos";return R}
// Lo que comió de verdad: necesita 10 días anotados de los últimos 14
function comido(s,hoy){const H=dnum(hoy),k=(s.dz||[]).filter(z=>z.k>=800&&dnum(z.f)>H-15&&z.f<hoy).map(z=>z.k);return k.length>=10?{n:k.length,k:k.reduce((a,b)=>a+b)/k.length}:null}
const r50=x=>Math.round(x/50)*50;
// Decide qué hacer. Orden del documento: constancia, descanso y fuerza antes que quitar comida.
function sugiere(s,r,t,hoy){const w=t.w||t.prom||s.d.peso,o=r.obj,ck=s.ck&&dnum(hoy)-dnum(s.ck.f)<=9?s.ck:{},c=comido(s,hoy),cumple=c?(Math.abs(c.k-r.kcal)<=r.kcal*.1?"si":c.k>r.kcal?"mas":"menos"):ck.plan||null,n=x=>Math.round(x).toLocaleString("es-MX"),kg=x=>(Math.round(Math.abs(x)*10)/10).toLocaleString("es-MX")+" kg";
 const S=(tipo,t,x,op=[],ev=[])=>({tipo,t,x,op,ev,cumple,c,gasto:g,extra}),extra=[];let g=null;
 if(t.falta==="sin")return S("datos","Empieza a pesarte","Pésate al despertar, después del baño. Con 6 pesajes en 2 semanas te digo si conviene ajustar algo.",[],["ors","mad"]);
 if(t.falta==="viejo")return S("datos","Falta un pesaje reciente",`El último fue hace ${t.viejo} días. Pésate esta semana para retomar tu tendencia.`,[],["ors"]);
 if(t.falta==="pocos"){const a=Math.max(0,MINP-t.n),b=Math.max(0,MIND-t.dias);return S("datos",t.cambio?"Dale tiempo a tu cambio":"Todavía junto datos",`${t.cambio?"Cambiaste tu plan hace poco y la primera semana es sobre todo agua. ":""}${a?`Faltan ${a} ${a===1?"pesaje":"pesajes"}`:""}${a&&b?" y ":""}${b?`${a?"":"Faltan "}${b} ${b===1?"día":"días"}`:""} para una sugerencia confiable.`,[],["ors","san"])}
 const base=c?c.k:cumple==="si"?r.kcal:null;if(base)g=Math.round((base-t.b*r.dens)/10)*10;const raro=g&&g<Math.max(r.b.v*1.1,r.formula*.8);if(g&&(raro||g>r.b.v*2.8))g=null; // gasto imposible: casi siempre falta comida por anotar
 if(s.d.sueno<7&&r.saldo<-50)extra.push(["Duerme más: con déficit, dormir poco hizo perder menos grasa.",["ned"]]);
 if(ck.ham==="mucha"&&r.saldo<-50)extra.push(["Con mucha hambre puedes hacer una pausa: una semana comiendo en mantenimiento.",["peo"]]);
 const cansado=ck.ene==="cansado"&&r.saldo<-50;if(cansado)extra.push(["Si te mareas o el cansancio no se quita, consulta a tu médico.",[]]);
 const imc=w/(s.d.est/100)**2,L=-t.pct,cerca=(x,l)=>Math.abs(x-l)<t.epct,ad=k=>Math.max(r.piso,Math.round(k/10)*10),op=(k,t)=>({a:"kcal",k:ad(k),t:`${t||"Cambiar a"} ${n(ad(k))} kcal`}),pasos=()=>({a:"pasos",v:Math.min(s.d.pasos+2000,25000),t:`Caminar ${n(Math.min(s.d.pasos+2000,25000))} pasos`});
 const paso=(meta)=>Math.min(250,Math.max(100,r50(Math.abs(meta-t.b)*r.dens))); // cambio de calorías para llegar al ritmo buscado, entre 100 y 250
 const mant=Math.round((g||r.gasto)/10)*10;
 if(imc<18.5&&t.sem<.05)return S("mal","No bajes más de peso","Tu peso ya es bajo para tu estatura. Habla con un profesional de salud.",[],[]);
 if(o==="bajar"&&s.m.pesoMeta&&w<=s.m.pesoMeta)return S("ok","Llegaste a tu peso",`Tu tendencia va en ${kg(w)}. Lo siguiente es mantenerte unas semanas antes de decidir otra meta.`,[{a:"mantener",t:"Pasar a mantener"}],[]);
 if(o==="bajar"||o==="recomp"){const max=o==="recomp"?Math.min(.5,r.topeR):r.topeR,min=o==="recomp"?-.1:Math.min(.4,Math.max(.15,-r.ritmo*.7));
  if(L>max+.02){if(cerca(L,max))return S("espera","Vas en el límite, espera una semana",`Bajas ${kg(t.sem)} por semana. Falta un poco más de tiempo para saber si es demasiado.`,[],["gar","ors"]);
   const k=r.kcal+paso(-max*.75/100*w/7);return S("mal","Vas más rápido de lo recomendable",`Bajas ${kg(t.sem)} por semana (${L.toFixed(1)}%). Lo recomendable para ti es hasta ${max}%. Comer un poco más ayuda a cuidar tu músculo.`,[op(k,"Subir a")],["gar","mur","hel"])}
  if(ck.fza==="baja"){const alto=r.saldo<-525;return S("ojo",cansado?"Descansa, no recortes":"Cuida tu fuerza",(cansado?"Bajaron tu energía y tu fuerza: suele ser fatiga. No quites comida; duerme más y baja el esfuerzo una semana en el gimnasio.":"No quites comida. Revisa primero descanso, sueño y proteína.")+(alto?" Tu déficit es alto, así que comer un poco más también ayuda.":""),alto?[op(r.kcal+150,"Subir a")]:[],["mur","bin"])}
  // Si el ritmo es bueno pero el plan esperaba más, se dice aquí mismo: Registro muestra esta misma conclusión
  const corto=o==="bajar"&&r.sem<-.05&&-t.sem<-r.sem*.75;
  if(L>=min-.02&&corto)return S("ok","Vas bien, más lento que tu plan",`Bajas ${kg(t.sem)} por semana, dentro de lo recomendable. Tu plan calculaba ${kg(r.sem)}, así que llegarías más tarde. No cambies nada.`,[],["gar","hel"]);
  if(L>=min-.02)return S("ok","Vas bien, no cambies nada",o==="recomp"&&Math.abs(L)<.1?"Tu peso está estable, que es lo esperado en recomposición. Fíjate en tu cintura y tu fuerza.":`Bajas ${kg(t.sem)} por semana, dentro de lo recomendable.`,[],o==="recomp"?["mur"]:["gar","hel"]);
  if(cerca(L,min))return S("espera","Aún no es claro, espera una semana",`${L>0?"Bajas "+kg(t.sem)+" por semana, un poco lento":"Tu peso casi no se mueve"}, pero puede ser agua. No ajustes todavía.`,[],["ors","san"]);
  if(!cumple)return S("falta","¿Cumpliste tus calorías?",`${L>.05?"Bajas menos de lo planeado":t.sem>.15?"Tu peso va subiendo":"Tu peso está detenido"}. Antes de sugerirte un cambio necesito saber cómo te fue.`,[],["bur"]);
  if(cumple!=="si")return S("ojo","Primero la constancia",(c?`Tus últimos 14 días promedian ${n(c.k)} kcal y tu meta es ${n(r.kcal)}. `:"")+"No cambies la meta todavía. Cumplirla 2 semanas te dirá si de verdad hace falta.",[],["bur"]);
  if(cansado)return S("ojo","Descansa antes de ajustar","Vas lento, pero te sientes cansado. No quites comida ni agregues pasos esta semana; duerme mejor y revisa de nuevo en 7 días.",[],["ned"]);
  if(raro)return S("ojo","Revisa cómo anotas tu comida",`Con ${n(base)} kcal al día${c?", tu promedio de 14 días,":""} tu peso debería bajar. Lo más probable es que falte algo por anotar: aceite, bebidas, antojos o fin de semana. No quites comida; pesa y anota todo 2 semanas.`,s.d.pasos<12000?[pasos()]:[],["bur","san"]);
  const O=[];if(s.d.pasos<12000)O.push(pasos());const base2=r.kcal-paso(-Math.min(.6,max*.75)/100*w/7),tope=g?Math.max(base2,g-500):base2;if(tope<=r.kcal-50&&ad(tope)<r.kcal)O.push(op(tope,"Bajar a"));
  return S("lento",t.sem>.15?"Tu peso sube, ajusta una cosa":"Vas lento, ajusta una cosa",(g?`Según tu peso gastas cerca de ${n(g)} kcal. `:"")+(O.length>1?"Elige solo una opción y dale 3 semanas.":O.length?(O[0].a==="pasos"?"Tu meta ya es baja: no quites comida, muévete más.":"Dale 3 semanas al cambio."):"Tu meta y tus pasos ya son exigentes. Haz una pausa en mantenimiento y revisa cómo anotas tu comida."),O.length?O:[op(mant,"Pausa:")],["san","mur"])}
 if(o==="mantener"){if(Math.abs(t.pct)<=.25||cerca(Math.abs(t.pct),.25))return S("ok","Te mantienes","Tu peso está estable. No cambies nada.",[],["ors"]);const k=r.kcal+(t.pct<0?1:-1)*paso(0);return S("ojo",t.pct<0?"Estás bajando":"Estás subiendo",`Tu peso cambia ${kg(t.sem)} por semana y tu objetivo es mantener.`,[op(k)],["san"])}
 const max=s.d.nivel==="alto"?.25:.5,G=t.pct;
 if(G>max+.02&&!cerca(G,max))return S("ojo","Subes más rápido de lo útil",`Ganas ${kg(t.sem)} por semana. Arriba de ${max}% lo extra es sobre todo grasa.`,[op(r.kcal-paso(max*.7/100*w/7),"Bajar a")],["he3","ira"]);
 if(G<.1&&!cerca(G,.1)){if(cumple!=="si")return S(cumple?"ojo":"falta",cumple?"Primero la constancia":"¿Cumpliste tus calorías?",cumple?"No subas la meta todavía. Cúmplela 2 semanas.":"Tu peso no sube. Antes de sugerirte un cambio necesito saber cómo te fue.",[],["bur"]);return S("lento","No estás subiendo","Come un poco más y dale 3 semanas.",[op(r.kcal+paso(max*.6/100*w/7),"Subir a")],["ira"])}
 if(G<.1)return S("espera","Aún no es claro, espera una semana","Tu peso casi no se mueve, pero puede ser agua. No ajustes todavía.",[],["ors"]);
 return S("ok","Vas bien, no cambies nada",`Tu cambio es de ${(t.sem>0?"+":"−")+kg(t.sem)} por semana, dentro de lo recomendable.`,[],["ira"])}
function camino(s,r,t){if(r.obj!=="bajar")return null;const w=t.p7?Math.round(t.p7*10)/10:t.prom||s.d.peso,m=s.m.pesoMeta??pesoSug(s,r);if(!m||m>=w)return null;
 const ini=pesajes(s)[0],de=ini&&ini.p>m?ini:null,X={...s,d:{...s.d,peso:w}},sem=b=>{if(b>-.02/7)return null;const i=proyecta(X,r,r.kcal-b*r.dens,156).findIndex(x=>x<=m);return i<0?null:i};
 const R={w,m,falta:w-m,real:!t.falta,ini:de,hecho:de?Math.max(0,de.p-w):0,av:de?Math.min(1,Math.max(0,(de.p-w)/(de.p-m))):0,plan:sem(r.sem/7)};
 if(R.real){R.sem=sem(t.b);const a=sem(t.b-t.err/7),b=sem(t.b+t.err/7);R.min=a;R.max=b}else R.sem=R.plan;return R}
// Gasto real por periodos seguidos de 14 días. El día 15 es el día 1 del siguiente, y su pesaje de la mañana cierra el anterior.
// El peso al inicio y al final sale de una recta por todos los pesajes: se equivoca menos que restar dos pesajes sueltos.
// Cada periodo usa tu cintura de esas fechas, así un resultado guardado no cambia con tus medidas nuevas
const DPER=14,MINK=10;
function cinturaEn(s,f){let v=null,u="";for(const z of[...(s.h||[]),...(s.dz||[])])if(z.c&&z.f<=f&&z.f>=u){v=z.c;u=z.f}return v??s.d.cintura}
function periodos(s,hoy,desde){const H=dnum(hoy),I=dnum(desde),P=pesajes(s).filter(x=>x.f<=hoy),K=(s.dz||[]).filter(z=>z.k>=800&&z.f<hoy).map(z=>[dnum(z.f),z.k]),L=[];
 for(let a=I;a<=H;a+=DPER){const z=a+DPER-1,B=K.filter(([d])=>d>=a&&d<=z),k=B.map(x=>x[1]),W=P.filter(x=>dnum(x.f)>=a&&dnum(x.f)<=z+1),X=W.map(x=>dnum(x.f)-a),n=W.length,cp=new Set(X),ck=new Set(B.map(([d])=>d-a));
  const q={n:L.length+1,de:dfec(a),a:dfec(z),sale:dfec(z+1),dia:Math.min(H-a+1,DPER),fin:H>z,nk:k.length,k:k.length?k.reduce((x,y)=>x+y)/k.length:null,np:n,p0:W[0]||null,p1:W.at(-1)||null,falta:[],v:null,
   dias:Array.from({length:DPER},(_,i)=>({f:dfec(a+i),p:cp.has(i),k:ck.has(i),t:a+i<H?"ya":a+i===H?"hoy":"luego"}))};
  if(q.fin){if(k.length<MINK)q.falta.push("comida");if(n<MINP||X[0]>3||X.at(-1)<DPER-4)q.falta.push("peso");
   if(!q.falta.length){const mx=X.reduce((x,y)=>x+y)/n,my=W.reduce((x,w)=>x+w.p,0)/n,sx=X.reduce((x,y)=>x+(y-mx)**2,0),b=X.reduce((x,y,i)=>x+(y-mx)*(W[i].p-my),0)/sx,sd=Math.max(Math.sqrt(X.reduce((x,y,i)=>x+(W[i].p-my-b*(y-mx))**2,0)/(n-2)),.4),D={...s.d,peso:my,cintura:cinturaEn(s,q.a)};
    q.dens=densidad(my*grasa(D,my/(s.d.est/100)**2).bf/100);q.ini=my-b*mx;q.cierra=q.ini+b*DPER;q.v=gastoReal(q.k,q.ini,q.cierra,DPER,q.dens);q.m=Math.max(50,Math.round(sd/Math.sqrt(sx)*q.dens/50)*50)}}
  L.push(q)}
 return L}
// Cuánto comerías con ese gasto, para tu objetivo. Es la misma cuenta de «Tu meta de calorías»
const ingesta=(s,v)=>{const r=calcula({...s,m:{...s.m,real:{v},propia:null}});return r&&{k:r.kcal,sem:r.sem,obj:r.obj,ok:v>=r.b.v&&v<=r.b.v*2.8}};
if(typeof module!=="undefined")module.exports={periodos,ingesta,camino,tendencia,sugiere,pesajes,comido,dnum,dfec};
