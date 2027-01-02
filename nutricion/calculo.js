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

/* ---------- equivalentes ---------- */
// Lo que aporta 1 equivalente: kcal, proteína, grasa y carbohidratos. Sistema Mexicano de Alimentos Equivalentes
const EQ={ve:["Verdura",25,2,0,4],fr:["Fruta",60,0,0,15],ce:["Cereal",70,2,0,15],pb:["POA muy bajo en grasa",40,7,1,0],pm:["POA moderado en grasa",75,7,5,0],gr:["Grasa",45,0,5,0],le:["Leche descremada",95,9,2,12],lg:["Leguminosa",120,8,1,20]};
const TIE=["Café","Desayuno","Comida","Antes de entrenar","Cena"];
const sumaEq=o=>{const t=[0,0,0];for(const k in o)for(let i=0;i<3;i++)t[i]+=EQ[k][i+2]*o[k];return{p:t[0],g:t[1],c:t[2],k:4*t[0]+9*t[1]+4*t[2]}};
// Reparte tus macros en equivalentes enteros. Verdura, fruta, leche y huevo son la base; cereal, POA y grasa cierran las cuentas
function equivale(q){const ve=5,le=1,fr=q.c<110?1:q.c<260?2:3,ent=x=>Math.max(0,Math.round(x)),ce=Math.max(1,ent((q.c-4*ve-15*fr-12)/15));let pm=3,pb,gr;
 for(;;pm--){pb=ent((q.p-2*ve-9-2*ce-7*pm)/7);gr=ent((q.g-2-5*pm-pb)/5);if(gr>=2||!pm)break}
 // Por tiempo: POA parejo entre las tres comidas, y el cereal un poco más cerca del entrenamiento
 const T=pb+pm,a=Math.ceil(T/3),b=Math.ceil((T-a)/2),d=T-a-b,hd=Math.min(pm,d),x=Math.ceil(ce/3),y=Math.ceil((ce-x)/2),g1=gr>7?2:gr>2?1:0,g2=Math.ceil((gr-g1)/2),lim=o=>Object.fromEntries(Object.entries(o).filter(([,n])=>n>0));
 return{t:{ve,fr,ce,pb,pm,gr,le},m:[lim({le}),lim({ce:ce-x-y,pm:hd,pb:d-hd,gr:g1}),lim({ve:3,ce:y,pm:pm-hd,pb:a-(pm-hd),gr:g2}),lim({fr}),lim({ve:2,ce:x,pb:b,gr:gr-g1-g2})]}}
if(typeof module!=="undefined")module.exports={EQ,TIE,sumaEq,equivale,BASE,calcula,macros,reparto,revisa,proyecta,pesoSug,grasa,basal,oficial,densidad,gall,receta,gastoReal,fibra,DOI,TRAB,META,PRE,RANGO,falta};
