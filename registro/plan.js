window.PLANPESO=(()=>{
// Cálculos de nutrición. Mismo método del documento BodyComp_NUTRICION, con ajustes anotados.
const TRAB={sentado:["Sentado casi todo el día",1.3],oficina:["Oficina con algo de movimiento",1.5],pie:["De pie o caminando",2.3],fisico:["Trabajo físico",3.5]};
const NIVEL={nuevo:"Principiante",medio:"Intermedio",alto:"Avanzado"};
const META={bajar:"Bajar grasa",recomp:"Recomposición",mantener:"Mantener",subir:"Ganar músculo"};
const FORM={auto:"Automática",mifflin:"Mifflin 1990",cunningham:"Katch-McArdle o Cunningham 1991",henry:"Henry 2005",tenhaaf:"Ten Haaf 2014 (deportistas)",helms:"Helms (22 × peso)"};
const BASE={d:{sexo:"",edad:null,est:null,peso:null,cuello:null,cintura:null,cadera:null,pecho:null,brazoR:null,brazoF:null,muslo:null,nivel:"medio",trab:"oficina",trabH:8,sueno:7,pasos:7000,pd:3,pm:60,cd:0,cm:30},
 m:{obj:"",dif:null,propia:null,form:"auto",real:null,pesoMeta:null},x:{p:null,g:null,pre:"rec",n:3,peso:[1,1,1,1,1,1]},h:[],dz:[],en:[],pl:[],ck:null,gs:null,mp:null};
const RANGO={edad:[18,90],est:[130,220],peso:[35,250],cuello:[25,65],cintura:[50,200],cadera:[60,200],pecho:[60,200],brazoR:[15,70],brazoF:[15,70],muslo:[30,110]};
const enR=(k,v)=>Number.isFinite(v)&&v>=RANGO[k][0]&&v<=RANGO[k][1];
const lim=(x,a,b)=>Math.min(b,Math.max(a,x)),log=Math.log10;

// % de grasa: promedio de las dos fórmulas que usan la cintura (Navy 1984 y RFM, Woolcott 2018)
function grasa(d,imc){const H=d.sexo==="H",c=enR("cintura",d.cintura)&&d.cintura,n=enR("cuello",d.cuello)&&d.cuello,k=enR("cadera",d.cadera)&&d.cadera;
 const rfm=c?(H?64:76)-20*d.est/c:null;let navy=null;
 if(c&&n&&(H?c-n>5:k&&c+k-n>30))navy=H?495/(1.0324-.19077*log(c-n)+.15456*log(d.est))-450:495/(1.29579-.35004*log(c+k-n)+.221*log(d.est))-450;
 const v=[navy,rfm].filter(x=>x!==null);
 if(v.length)return{bf:lim(v.reduce((a,b)=>a+b)/v.length,4,60),navy,rfm,via:v.length>1?"Cinta: Navy y RFM":"Cinta: RFM"};
 return{bf:lim(1.2*imc+.23*d.edad-(H?10.8:0)-5.4,4,60),navy,rfm,via:"IMC"}}
// Rangos de Gallagher 2000 por edad: [saludable desde, sobrepeso desde, obesidad desde]
const gall=d=>{const i=d.edad<40?0:d.edad<60?1:2;return d.sexo==="H"?[[8,20,25],[11,22,28],[13,25,30]][i]:[[21,33,39],[23,34,40],[24,36,42]][i]};

function basal(d,mlg,imc,cinta,form){const H=d.sexo==="H",w=d.peso,e=d.edad,t=d.est;
 const F={mifflin:10*w+6.25*t-5*e+(H?5:-161),cunningham:370+21.6*mlg,
  henry:H?e<30?16*w+545:e<60?14.2*w+593:e<70?13*w+567:13.7*w+481:e<30?13.1*w+558:e<60?9.74*w+694:e<70?10.2*w+572:10*w+577,
  tenhaaf:11.936*w+5.87728*t-8.129*e+(H?191.027:0)+29.279,
  helms:22*w}; // Helms es una regla práctica de entrenador, no una ecuación validada
 const a=imc>=30?"mifflin":e>=60?"henry":d.nivel==="alto"&&cinta?"cunningham":"mifflin",u=form&&F[form]?form:a;return{F,usa:u,auto:a,v:F[u]}}

// Ecuación oficial de gasto (Academias Nacionales 2023), interpolada entre categorías de actividad
function oficial(d,pal){const H=d.sexo==="H",e=d.edad,t=d.est,w=d.peso,
 V=H?[753.07-10.83*e+6.5*t+14.1*w,581.47-10.83*e+8.3*t+14.94*w,1004.82-10.83*e+6.52*t+15.91*w,-517.88-10.83*e+15.61*t+19.11*w]
  :[584.9-7.01*e+5.72*t+11.71*w,575.77-7.01*e+6.6*t+12.14*w,710.25-7.01*e+6.54*t+12.34*w,511.83-7.01*e+9.07*t+12.56*w],P=[1.4,1.6,1.75,2.05],p=lim(pal,1.4,2.05);
 let i=p>=1.75?2:p>=1.6?1:0;return V[i]+(p-P[i])/(P[i+1]-P[i])*(V[i+1]-V[i])}

// Energía de 1 kg de cambio de peso según la grasa disponible (Forbes; Hall 2008)
const densidad=fm=>{const f=fm/(fm+10.4);return f*9440+(1-f)*1816};

const falta=d=>[["sexo","tu sexo"],["edad","tu edad"],["est","tu estatura"],["peso","tu peso"]].filter(([k])=>k==="sexo"?!d.sexo:!enR(k,d[k])).map(x=>x[1]);

function calcula(s){const{d,m}=s;if(falta(d).length)return null;const H=d.sexo==="H",w=d.peso,imc=w/(d.est/100)**2,g=grasa(d,imc),fm=w*g.bf/100,mlg=w-fm,cinta=g.via!=="IMC";
 const b=basal(d,mlg,imc,cinta,m.form);
 const gym=d.pd*d.pm/60/7,car=d.cd*d.cm/60/7,cam=Math.max((d.pasos-gym*2500)/6000,0),dueH=d.sueno,resto=Math.max(24-dueH-d.trabH-gym-car-cam,0),tot=dueH+d.trabH+gym+car+cam+resto;
 const pal=(dueH*.9+d.trabH*TRAB[d.trab][1]+gym*3.5+car*5.5+cam*3+resto*1.3)/tot;
 const kPasos=d.pasos*.00045*w,kEj=(2.5*d.pd*d.pm+4.5*d.cd*d.cm)*w*.0175/7,comp=(b.v+kPasos+kEj)/.9,ofi=oficial(d,pal),formula=(comp+ofi)/2;
 const real=m.real&&m.real.v,gasto=real||formula,dens=densidad(fm),piso=H?1500:1200;
 // Objetivo sugerido por % de grasa (criterio práctico del documento)
 const sug=imc<18.5?"subir":H?g.bf>20?"bajar":g.bf>=15?"recomp":"subir":g.bf>28?"bajar":g.bf>=22?"recomp":"subir";
 let obj=m.obj||sug;if(imc<18.5&&(obj==="bajar"||obj==="recomp"))obj="mantener";
 const magra=H?g.bf<=12:g.bf<=20,media=H?g.bf<=18:g.bf<=26,topeR=magra?.5:media?.7:1,maxDif=Math.max(100,Math.floor(Math.min(topeR/100*w*dens/7,1000)/50)*50);
 const auto={bajar:Math.round(Math.min(500,.2*gasto,maxDif)/50)*50,recomp:200,mantener:0,subir:Math.round(gasto*(d.nivel==="alto"?.05:.1)/50)*50}[obj];
 const dif=m.dif===null?auto:obj==="bajar"?lim(m.dif,100,maxDif):obj==="recomp"?lim(m.dif,50,300):obj==="subir"?lim(m.dif,50,600):0;
 let kcal=Math.round((gasto+(obj==="subir"?dif:-dif))/10)*10,alPiso=false;const propia=!!m.propia;if(propia)kcal=m.propia;
 if(kcal<piso&&obj!=="subir"||kcal<piso){kcal=piso;alPiso=true}
 const saldo=kcal-gasto,sem=saldo*7/dens,ritmo=sem/w*100;
 // Peso de referencia para proteína y grasa: tope en IMC 30 (criterio práctico; los estudios no son en obesidad)
 const ref=Math.min(w,30*(d.est/100)**2);
 return{H,imc,...g,fm,mlg,cinta,wh:enR("cintura",d.cintura)?d.cintura/d.est:null,b,pal,kPasos,kEj,comp,ofi,formula,real,gasto,dens,piso,sug,obj,topeR,maxDif,auto,dif,kcal,alPiso,propia,saldo,sem,ritmo,ref}}

const PRE={rec:"Recomendado",carb:"Más carbohidratos",gra:"Más grasas",pro:"Más proteína"};
function receta(r,pre){const p=Math.round(r.ref*(pre==="pro"?2.2:r.saldo<-50?1.8:1.6)),pc={rec:.25,carb:.2,gra:.35,pro:.25}[pre]||.25;let g=Math.max(Math.round(r.kcal*pc/9),Math.round(r.ref*.5));
 // Si no caben 130 g de carbohidratos, la grasa baja hasta 20 % de las calorías
 if(pre!=="gra"&&(r.kcal-p*4-g*9)/4<130)g=Math.max(Math.round(Math.min(g,(r.kcal-p*4-520)/9)),Math.round(r.kcal*.2/9),Math.round(r.ref*.5));return{p,g}}
function macros(r,x){const q=receta(r,x.pre),pMin=Math.round(r.ref),pMax=Math.round(r.ref*2.8),gMin=Math.round(r.kcal*.15/9),gMax=Math.round(r.kcal*.45/9);
 let p=lim(x.p??q.p,pMin,pMax),g=lim(x.g??q.g,gMin,gMax);if(p*4+g*9>r.kcal)g=Math.max(gMin,Math.floor((r.kcal-p*4)/9));if(p*4+g*9>r.kcal)p=Math.floor((r.kcal-g*9)/4);
 const c=Math.max(0,Math.round((r.kcal-p*4-g*9)/4));return{p,g,c,pMin,pMax,gMin,gMax,pk:p*4,gk:g*9,ck:Math.max(0,r.kcal-p*4-g*9),pr:p/r.ref,gp:g*9/r.kcal,rp:[Math.round(r.ref*1.6),Math.round(r.ref*2.2)],rg:[Math.round(r.kcal*.2/9),Math.round(r.kcal*.35/9)]}}

const NOM={2:["Comida","Cena"],3:["Desayuno","Comida","Cena"],4:["Desayuno","Comida","Colación","Cena"],5:["Desayuno","Colación 1","Comida","Colación 2","Cena"],6:["Desayuno","Colación 1","Comida","Colación 2","Cena","Antes de dormir"]};
const TAM={1:["Ligera",.65],2:["Normal",1],3:["Fuerte",1.4]};
// La proteína se reparte pareja; carbohidratos y grasa siguen el tamaño de cada comida
function reparto(q,x){const n=x.n,W=x.peso.slice(0,n).map(k=>TAM[k+1]?TAM[k+1][1]:1),S=W.reduce((a,b)=>a+b,0),parte=(T,f)=>{let a=0;return Array.from({length:n},(_,i)=>{const u=Math.round(T*f.slice(0,i+1).reduce((p,c)=>p+c,0)),v=u-a;a=u;return v})};
 const P=parte(q.p,W.map(()=>1/n)),C=parte(q.c,W.map(w=>w/S)),G=parte(q.g,W.map(w=>w/S));return NOM[n].map((t,i)=>({t,p:P[i],c:C[i],g:G[i],k:P[i]*4+C[i]*4+G[i]*9}))}

// Proyección semanal: el gasto baja 24 kcal por cada kg perdido (basado en Hall 2011)
function proyecta(s,r,gasto=r.gasto,sem=78){let w=s.d.peso,fm=r.fm;const P=[w],w0=w;for(let i=0;i<sem;i++){const bal=(r.kcal-(gasto-24*(w0-w)))*7,de=densidad(Math.max(fm,2)),dw=bal/de,f=fm/(fm+10.4);w+=dw;fm=Math.max(2,fm+dw*f);P.push(w)}return P}
const pesoSug=(s,r)=>{const t=gall(s.d)[1]-(r.H?1:1);const x=r.bf>t?r.mlg/(1-t/100):s.d.peso*.95;return Math.round(Math.max(x,18.5*(s.d.est/100)**2))};
const gastoReal=(k,a,b,n,dens)=>Math.round((k-(b-a)*dens/n)/10)*10;

// Revisión del plan contra la evidencia: ok, ojo o mal
const DOI={hel:["Helms 2014","10.1186/1550-2783-11-20"],mor:["Morton 2018","10.1136/bjsports-2017-097608"],nun:["Nunes 2022","10.1002/jcsm.12922"],mur:["Murphy 2022","10.1111/sms.14075"],gar:["Garthe 2011","10.1123/ijsnem.21.2.97"],ira:["Iraki 2019","10.3390/sports7070154"],he3:["Helms 2023","10.1186/s40798-023-00651-y"],sch:["Schoenfeld 2018","10.1186/s12970-018-0215-1"],tro:["Trommelen 2023","10.1016/j.xcrm.2023.101324"],iom:["Instituto de Medicina 2005","10.17226/10490"],aha:["Guía AHA/ACC/TOS 2013","10.1016/j.jacc.2013.11.004"],ash:["Ashwell 2012","10.1111/j.1467-789X.2011.00952.x"],ned:["Nedeltcheva 2010","10.7326/0003-4819-153-7-201010050-00006"],peo:["Peos 2021","10.1371/journal.pone.0247292"],pal:["Paluch 2022","10.1016/S2468-2667(21)00302-9"],rey:["Reynolds 2019","10.1016/S0140-6736(18)31809-9"],whi:["Whittaker 2021","10.1016/j.jsbmb.2021.105878"],mif:["Mifflin 1990","10.1093/ajcn/51.2.241"],fra:["Frankenfield 2005","10.1016/j.jada.2005.02.005"],cun:["Cunningham 1991","10.1093/ajcn/54.6.963"],nas:["Academias Nacionales 2023","10.17226/26818"],woo:["Woolcott 2018","10.1038/s41598-018-29362-1"],hal:["Hall 2008","10.1038/sj.ijo.0803720"],gal:["Gallagher 2000","10.1093/ajcn/72.3.694"],efs:["EFSA 2010","10.2903/j.efsa.2010.1459"],one:["O'Neill 2023","10.1007/s40279-023-01896-z"],bin:["Binmahfoz 2025","10.1136/bmjsem-2024-002363"],oms:["OMS 2020","10.1136/bjsports-2020-102955"],san:["Sanghvi 2015","10.3945/ajcn.115.111070"],mad:["Madigan 2015","10.1186/s12966-015-0267-4"],ors:["Orsama 2014","10.1159/000356147"],h11:["Hall 2011","10.1016/S0140-6736(11)60812-X"],bur:["Burrows 2019","10.3389/fendo.2019.00850"],hen:["Henry 2005","10.1079/PHN2005801"],haa:["Ten Haaf 2014","10.1371/journal.pone.0108460"],com:["Compendio 2024","10.1016/j.jshs.2023.10.010"],wes:["Westerterp 2004","10.1186/1743-7075-1-5"],rcc:["OMS 2011","https://iris.who.int/handle/10665/44583"]};
function revisa(s,r,q){const L=[],d=s.d,mas=(k,t,v,e,x,f,a)=>L.push({k,t,v,e,x,f,a}),falta=-r.saldo,n=x=>Math.round(x).toLocaleString("es-MX");
 mas("cal","Calorías mínimas",n(r.kcal)+" kcal",r.kcal>=r.piso?"ok":"mal",`${n(r.piso)} o más`,["aha"],r.kcal>=r.piso?"":"No bajes de ahí sin supervisión médica.");
 if(falta>50)mas("cal","Tamaño del déficit",n(falta)+" kcal",falta<=525?"ok":falta<=765?"ojo":"mal","Hasta 500 para cuidar músculo; 750 es el tope de la guía",["mur","aha"],falta<=525?"":falta<=765?"Baja más rápido, pero conservar músculo cuesta más.":"Es alto. Si lo fijó un profesional de salud, dale seguimiento con él y cuida proteína, pesas y fuerza.");
 if(falta>50)mas("cal","Ritmo de pérdida",Math.abs(r.ritmo).toFixed(1)+"% por semana",-r.ritmo<=r.topeR+.04?-r.ritmo<=.76?"ok":r.topeR>=1?"ojo":"mal":"mal",r.topeR>=1?"0.5 a 1%; 0.7% conservó más músculo":`Hasta ${r.topeR}% con tu nivel de grasa`,["gar","hel"],-r.ritmo>r.topeR+.04?"Más rápido de lo recomendado. Sube calorías si pierdes fuerza.":-r.ritmo>.76?"Está en la parte alta. Vigila que no caiga tu fuerza.":"");
 if(r.saldo>50){const t=d.nivel==="alto"?.25:.5;mas("cal","Ritmo de aumento",r.ritmo.toFixed(2)+"% por semana",r.ritmo<=t+.03?"ok":"ojo",`Hasta ${t}%`,["ira","he3"],r.ritmo<=t+.03?"":"Subir más rápido suma sobre todo grasa.")}
 mas("pro","Proteína",q.pr.toFixed(1)+" g/kg",q.pr<1.55?"ojo":q.pr<=2.25?"ok":"ojo","1.6 a 2.2 g/kg",["mor","nun"],q.pr<1.55?"Sube la proteína para cuidar tu músculo.":q.pr>2.25?"No hace daño a personas sanas, pero ya no suma músculo.":"");
 mas("gra","Grasa",Math.round(q.gp*100)+"% de las calorías",q.gp<.195?"ojo":q.gp<=.355?"ok":"ojo","20 a 35%",["iom","whi"],q.gp<.195?`Súbela a ${q.rg[0]} g o más. Las dietas muy bajas en grasa pueden bajar un poco la testosterona.`:q.gp>.355?"Le quita espacio a los carbohidratos.":"");
 mas("car","Carbohidratos",q.c+" g",q.c>=130?"ok":"ojo","130 g o más",["iom"],q.c>=130?"":"Bajan la energía para entrenar. Quita grasa o sube calorías.");
 const pc=q.p/s.x.n/r.ref;mas("pro","Proteína por comida",Math.round(q.p/s.x.n)+" g",pc>=.37?"ok":"ojo","0.4 g/kg o más, de 3 a 6 comidas",["sch","tro"],pc>=.37?"":"Junta la proteína en menos comidas o sube el total.");
 if(r.wh)mas("dat","Cintura entre estatura",r.wh.toFixed(2),r.wh<.5?"ok":r.wh<.6?"ojo":"mal","Menos de 0.50",["ash"],r.wh<.5?"":`Meta: cintura de menos de ${Math.round(d.est/2)} cm.`);
 if(r.wh&&enR("cadera",d.cadera)){const q=d.cintura/d.cadera,t=r.H?.9:.85;mas("dat","Cintura entre cadera",q.toFixed(2),q<t?"ok":"ojo",`Menos de ${t.toFixed(2)}`,["rcc"],q<t?"":"Bajar cintura es lo que más mejora este número.")}
 const pm=d.edad>=60?6000:8000;mas("mov","Pasos por día",n(d.pasos),d.pasos>=pm?"ok":"ojo",n(pm)+" o más",["pal"],d.pasos>=pm?"":"Súbelos poco a poco: 1,000 más cada semana.");
 mas("mov","Pesas",d.pd+(d.pd===1?" día":" días")+" por semana",d.pd>=2?"ok":"ojo","2 días o más",["oms","bin"],d.pd>=2?"":"Es lo que más protege tu músculo al bajar de peso.");
 mas("mov","Sueño",d.sueno+" horas",d.sueno>=7?"ok":"ojo","7 horas o más",["ned"],d.sueno>=7?"":"En déficit, dormir poco hizo perder más músculo y menos grasa.");return L}
const fibra=k=>Math.round(14*k/1000),agua=d=>d.sexo==="H"?2.5:2;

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
// Fuerza: la misma comparación que muestra Progreso. Tu última vez contra la primera de los últimos 28 días; si en esos días solo hay una, contra la anterior, de hasta 90 días atrás.
// Para sugerirte cambios de comida solo cuenta desde que registras lo que comes: lo de antes no puede deberse a tu plan
const REINICIO="2026-12-28";
function fuerza(en,hoy,desde){const H=dnum(hoy),M=new Map();for(const d of en||[])if(d.f<=hoy&&!(d.f<desde))for(const[n,e]of d.x)(M.get(n)||M.set(n,[]).get(n)).push([d.f,e]);let sube=0,baja=0,n=0;for(const L of M.values()){const z=L.at(-1),V=L.filter(x=>dnum(x[0])>H-29),a=V.length>1?V[0]:L.at(-2);if(!V.length||!a||!a[1]||dnum(a[0])<=H-91)continue;n++;const c=z[1]/a[1]-1;if(c>=.01)sube++;else if(c<=-.03)baja++}
 return{n,sube,baja,v:n<4?null:baja/n>=.5?"baja":sube/n>=.5?"sube":"igual"}}
const FILAS=[["p","Peso"],["k","Comida"],["s","Pasos"],["z","Sueño"],["e","Entreno"]];
function consolida(s,r,q,hoy){const H=dnum(hoy),dias=Array.from({length:7},(_,i)=>dfec(H-6+i)),dz=new Map((s.dz||[]).map(z=>[z.f,z])),en=new Set((s.en||[]).map(z=>z.f)),pe=new Set(pesajes(s).map(z=>z.f)),hay=(k,f)=>k==="p"?pe.has(f):k==="e"?en.has(f):!!(dz.get(f)&&dz.get(f)[k]);
 // Comida y pasos: los 7 días completos antes de hoy, porque el día va a medias. Es el mismo promedio que muestra Registro
 const pr=(k,hasta)=>{const v=Array.from({length:7},(_,i)=>dfec(dnum(hasta)-6+i)).map(f=>dz.get(f)&&dz.get(f)[k]).filter(x=>x!=null);return{n:v.length,v:v.length?v.reduce((a,b)=>a+b)/v.length:null}},ay=dfec(H-1),K=pr("k",ay),Pr=pr("pr",ay),Gr=pr("gr",ay),Ch=pr("ch",ay),Pa=pr("s",ay),Z=pr("z",hoy),ses=dias.filter(f=>en.has(f)).length,fz=fuerza(s.en,hoy),fp=fuerza(s.en,hoy,REINICIO),mp=consolida.meta&&consolida.meta()||s.mp||(s.d.edad>=60?6000:8000),n=x=>Math.round(x).toLocaleString("es-MX"),e=(m,ok)=>m.n<3?"":ok?"ok":"ojo",sem=(m)=>m.n?`${m.n} ${m.n===1?"día":"días"}`:"";
 const T=[{k:"k",t:"Calorías",v:K.v===null?null:n(K.v),u:"kcal",m:`Meta ${n(r.kcal)}`,d:sem(K),e:e(K,Math.abs(K.v-r.kcal)<=r.kcal*.1)},{k:"pr",t:"Proteína",v:Pr.v===null?null:n(Pr.v),u:"g",m:`Meta ${q.p} g`,d:sem(Pr),e:e(Pr,Pr.v>=q.p*.9)},{k:"gr",t:"Grasa",v:Gr.v===null?null:n(Gr.v),u:"g",m:`Meta ${q.g} g`,d:sem(Gr),e:""},{k:"ch",t:"Carbos",v:Ch.v===null?null:n(Ch.v),u:"g",m:`Meta ${q.c} g`,d:sem(Ch),e:""},
  {k:"e",t:"Entrenos",v:(s.en||[]).length?String(ses):null,u:`de ${s.d.pd}`,m:"últimos 7 días",d:"",e:(s.en||[]).length?ses>=s.d.pd-1?"ok":"ojo":""},{k:"f",t:"Fuerza",v:fz.v?{sube:"Sube",igual:"Igual",baja:"Baja"}[fz.v]:null,u:"",m:fz.n?`${fz.sube} suben, ${fz.baja} bajan de ${fz.n}`:"faltan entrenamientos",d:"",e:fp.v?fp.v==="baja"?"ojo":"ok":""},
  {k:"s",t:"Pasos",v:Pa.v===null?null:n(Math.round(Pa.v/10)*10),u:"",m:`Meta ${n(mp)}`,d:sem(Pa),e:e(Pa,Pa.v>=mp*.95)},{k:"z",t:"Sueño",v:Z.v===null?null:(Math.round(Z.v*10)/10).toLocaleString("es-MX"),u:"h",m:"Meta 7 h",d:sem(Z),e:e(Z,Z.v>=7)}];
 const falta=[];if(!dias.some(f=>hay("k",f)))falta.push("comida");if(!dias.some(f=>hay("s",f)))falta.push("pasos");if(!dias.some(f=>hay("z",f)))falta.push("sueño");if(!dias.some(f=>en.has(f)))falta.push("entrenos");
 // Lo que se mide solo sustituye a lo que se contesta a mano
 const ck=s.ck&&H-dnum(s.ck.f)<=9?{...s.ck}:{f:hoy};if(fp.v)ck.fza=fp.v;const S2={...s,ck,d:{...s.d,sueno:Z.n>=3?Z.v:s.d.sueno,pasos:Pa.n>=3?Math.round(Pa.v):s.d.pasos}};
 // Semana de calendario, de lunes a domingo. El día 0 de dnum fue jueves
 const lu=H-(H+3)%7,S7=Array.from({length:7},(_,i)=>dfec(lu+i));
 return{dias,sem:S7,filas:FILAS.map(([k,t])=>({k,t,x:S7.map(f=>hay(k,f))})),pend:FILAS.filter(([k])=>k!=="e"&&!hay(k,hoy)).map(x=>x[1].toLowerCase()),T,falta,cuida:T.filter(x=>x.e==="ojo").map(x=>x.t.toLowerCase()),fz,fp,S2}}
// Con 7 días o más, los pasos y el sueño del Diario sustituyen a los escritos a mano
function habitos(s,hoy){const H=dnum(hoy),L=(s.dz||[]).filter(z=>dnum(z.f)>H-15&&z.f<hoy),o={};for(const[k,q,paso,dif]of[["s","pasos",500,1000],["z","sueno",.5,.5]]){const v=L.map(z=>z[k]).filter(x=>x!=null);if(v.length<7)continue;const m=Math.round(v.reduce((a,b)=>a+b)/v.length/paso)*paso;if(Math.abs(m-s.d[q])>=dif)o[q]=k==="z"?Math.min(11,Math.max(4,m)):Math.min(25000,Math.max(1000,m))}return o}
// Cuánto deberías pesar cada semana según tu plan de Nutrición. Usa los mismos cálculos de esa app
const DIA=864e5,nd=f=>{const[a,b,c]=f.split("-").map(Number);return Math.round(Date.UTC(a,b-1,c)/DIA)},fd=n=>new Date(n*DIA).toISOString().slice(0,10);
const lee=()=>{try{const S=JSON.parse(localStorage.getItem("nutricion-jesus")).S;return S&&S.d?{...BASE,...S,d:{...BASE.d,...S.d},m:{...BASE.m,...S.m}}:null}catch{return null}};
// Punto de partida: tu primer pesaje. El gasto se guarda para que la línea no cambie sola cada vez que cambian tus pasos
function parte(f,w){const S=lee();if(!S)return null;const s={...S,d:{...S.d,peso:w}},r=calcula(s);return r&&r.obj!=="mantener"?{f,w,g:Math.round(r.gasto),fm:Math.round(r.fm*10)/10}:null}
function ruta(o,sem=104){const S=lee();if(!S||!o)return null;const r=calcula({...S,d:{...S.d,peso:o.w}});if(!r)return null;const pl=(S.pl||[]).filter(x=>x&&x.k>0),n0=nd(o.f),meta=S.m.pesoMeta>=35&&(S.m.pesoMeta-o.w)*(r.kcal-o.g)>0?+S.m.pesoMeta:null;
 let w=o.w,fm=o.fm,fin=null;const P=[w];for(let i=0;i<sem;i++){const f=fd(n0+i*7),u=pl.filter(x=>!x.f||x.f<=f).at(-1),k=u?u.k:r.kcal,dw=(k-(o.g-24*(o.w-w)))*7/densidad(Math.max(fm,2)),q=fm/(fm+10.4);w+=dw;fm=Math.max(2,fm+dw*q);if(meta&&(meta-o.w)*(meta-w)<=0){w=meta;P.push(w);fin=fin??i+1;continue}P.push(w)}
 const en=f=>{const x=Math.min(sem,Math.max(0,(nd(f)-n0)/7)),i=Math.floor(x);return i>=sem?P[sem]:P[i]+(P[i+1]-P[i])*(x-i)};return{en,meta,fin:fin===null?null:fd(n0+fin*7),sem:P[1]-P[0]}}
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
// La misma conclusión que muestra Nutrición en «Qué sugiero», con los mismos datos y las mismas reglas
function junta(H){const S0=lee();if(!S0||typeof ENLACE==="undefined")return null;pesajes.desde=ENLACE.inicio;consolida.meta=ENLACE.metaPasos;const s=JSON.parse(JSON.stringify(S0));
 s.dz=ENLACE.dias(H).map(z=>{const e={f:z.f};for(const q in CDZ)if(z[q]!==null&&z[q]>=CDZ[q][0]&&z[q]<=CDZ[q][1])e[q]=z[q];return e}).filter(e=>Object.keys(e).length>1);s.en=ENLACE.entrenos(H);Object.assign(s.d,habitos(s,H));return s}
// Tu gasto real para la pantalla Hoy, con la misma cuenta de Comida
function gasto(H){try{const s=junta(H),r=s&&calcula(s);if(!r)return null;const L=periodos(s,H,ENLACE.inicio);return{L,u:L.at(-1),b:L.filter(q=>q.v).at(-1),come:v=>ingesta(s,v),meta:r.kcal,MINP,MINK}}catch{return null}}
function veredicto(H){try{const s=junta(H);if(!s)return null;
 const r=calcula(s);if(!r)return null;const t=tendencia(s,H),C=consolida(s,r,macros(r,s.x),H),x=sugiere(C.S2,r,t,H);return{t:x.t,x:x.x,tipo:x.tipo,prom:t.prom??null,sem:t.b!=null&&!t.falta?t.sem:null,fz:C.fz,cam:(k=>k&&k.ini?{hecho:k.hecho,falta:k.falta}:null)(camino(s,r,t))}}catch{return null}}
// Tus calorías meta, las mismas que muestra Nutrición. La suma de los macros redondeados puede dar 2 o 3 más
let km=null,kt=null;const meta=()=>{let t="";try{t=localStorage.getItem("nutricion-jesus")||""}catch{}if(t!==kt){kt=t;const s=lee(),r=s&&calcula(s);km=r?r.kcal:null}return km};
return{parte,ruta,veredicto,gasto,fuerza,meta};
})();
