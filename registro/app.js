{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const DM=["dom","lun","mar","mié","jue","vie","sáb"],DL=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"],ML=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],MS=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const corta=f=>{const d=mk(f);return DM[d.getDay()]+" "+d.getDate()+" "+MS[d.getMonth()]};
const hoy=()=>iso(new Date()),n1=x=>x.toLocaleString("es-MX",{maximumFractionDigits:1});
const WEB=!!window.REGISTRO_WEB,METAS=WEB?{p:0,g:0,c:0}:{p:160,g:50,c:190};
// En la versión en línea las cargas de la rutina llegan con el respaldo, no con el código
if(WEB)for(const r of FIJA)r.ej.forEach((e,i)=>{const c=REGISTRO_WEB.cargas[r.d+"_"+i];if(c)[e.w0,e.w1]=c});
// Los días y ejercicios salen de la rutina que tengas en uso en Rutinas. Sin ninguna, queda la de siempre
let rx=null;function ponRutina(){if(!WEB)return;const R=ENLACE.rutina(),t=JSON.stringify([R,ENLACE.cargas()]);if(t===rx)return;const a=rx!==null;rx=t;usaRutina(R,id=>EJN.get(id),ENLACE.cargas());if(a){st.ed=null;st.dsel=0;st.op=""}}
const st={fecha:hoy(),dsel:0,sid:null,en:{},ed:null,tab:({"#progreso":"prog","#mas":"mas"})[location.hash]||"hoy",sm:null,D:{},S:{},M:{...METAS},db:null,mcp:null,listo:false,falla:"",imp:[],msg:"",ver:{},vp:{},mios:new Set(),auto:true};
const tecleando=()=>/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)&&document.activeElement.id!=="fecha";
const ses=()=>Object.values(st.S).filter(s=>!s.borrada);
const dir=x=>{const[c,i]=x.split("/");return c==="dias"?st.D:c==="sesiones"?st.S:null};

/* ---------- guardar: una escritura a la vez por documento ---------- */
const cola={};
function guarda(path,data){const o=dir(path),id=path.split("/")[1];if(WEB&&o)data={...data,sync:true};if(!st.env)st.msg="";if(o)o[id]=data;else st.M=data;
 if(o&&!data.sync){st.mios.add(path);programa(6000)}
 cola[path]=cola[path]||{};cola[path].d=data;vacia(path);cab()}
async function vacia(path){const q=cola[path];if(!st.db||q.on||!q.d)return;q.on=true;
 while(q.d){const d=q.d;q.d=null;try{await st.db.doc(path).set(d);st.falla=""}catch(e){if(!q.d)q.d=d;st.falla=e.code==="quota_exceeded"?"El almacenamiento está lleno.":"No se pudo guardar. Se reintenta con tu siguiente cambio.";break}}
 q.on=false;cab()}
const ocupado=path=>cola[path]&&(cola[path].on||cola[path].d);
const pend=()=>[Object.entries(st.D).filter(([,d])=>!d.sync),Object.entries(st.S).filter(([,s])=>!s.sync)];

/* ---------- semana, fecha y barra de envío ---------- */
const semana=(f=st.fecha)=>Array.from({length:7},(_,i)=>add(lunes(f),i)),entreno=f=>ses().find(s=>s.fecha===f&&s.ej.length);
function cab(){document.querySelector("main").inert=!st.listo;$("fecha").value=st.fecha;const x=mk(st.fecha),es=st.fecha===hoy(),enHoy=st.tab==="hoy";
 $("flab").textContent=st.tab==="prog"?"Progreso":st.tab==="mas"?"Más":(es?"Hoy, "+DL[x.getDay()].toLowerCase():(s=>s[0].toUpperCase()+s.slice(1))(DM[x.getDay()]))+" "+x.getDate()+" "+MS[x.getMonth()];$("fecha").hidden=!enHoy;$("fic").style.display=enHoy?"":"none";$("a-hoy").hidden=!enHoy||es;
 $("dias").innerHTML=semana().map(f=>{const d=st.D[f]||{},A=d.peso!=null,B=kcalDe(d)!=null,C=!!entreno(f),K=(d.cardio||[]).length;return`<button data-dia="${f}" aria-pressed="${f===st.fecha}" aria-label="${corta(f)}. ${[A&&"peso",B&&"comida",C&&"entrenamiento",K&&"cardio"].filter(Boolean).join(", ")||"Sin registros"}">${DM[mk(f).getDay()]}<b>${mk(f).getDate()}</b><i><u class="${A?"a":""}"></u><u class="${B?"b":""}"></u><u class="${C?"c":""}"></u>${K?'<u class="d"></u>':""}</i></button>`}).join("");
 $("estado").textContent=st.msg||st.falla||"Abriendo tus datos…";$("pie").hidden=!st.msg&&!st.falla&&(st.listo||performance.now()<2000)}
const guardada=f=>{const n=WEB&&ENLACE.elegida(f),r=n&&RUT.find(r=>norm(r.n)===norm(n));return r?r.d:0},fijaRut=(f,d)=>{if(WEB&&RUT[d-1])ENLACE.elige(f,RUT[d-1].n)};
// Una sesión de otra rutina se ve y se corrige con sus propios ejercicios. Su día es el 100
const ajenas=f=>Object.keys(st.S).filter(k=>{const s=st.S[k];return s.fecha===f&&!s.borrada&&s.ej.length&&diaS(s)===100}),sidA=()=>{const L=ajenas(st.fecha);return L.includes(st.sid)?st.sid:L[0]};
const RD=d=>{if(d!==100)return RUT[d-1];const s=st.S[sidA()];return{d:100,n:nomS(s),ej:s.ej.map(x=>{const n=nomE(x),R=x.sets.map(z=>z.r),lo=Math.min(...R)||1;return{s:n,e:n,c:n,n:x.sets.length,lo,hi:Math.max(lo,...R),rir:"1-2",desc:120,w0:null,r0:lo,w1:x.sets[0]?x.sets[0].w:null}})}};
function dia(){if(st.dsel===100&&!ajenas(st.fecha).length)st.dsel=0;if(st.dsel)return st.dsel;const g=guardada(st.fecha);if(g)return g;const s=ses().find(s=>s.fecha===st.fecha&&s.ej.length);return s?diaS(s):diaDe(st.fecha)}

/* ---------- peso, pasos y comida del día ---------- */
const CAMPOS=["peso","pasos","sueno","c","g","p"],MAC=["c","g","p"];
function metas(){const{p,g,c}=st.M,k=p*4+g*9+c*4,m=WEB&&k?PLANPESO.meta():null;return{kcal:m&&Math.abs(m-k)<=15?m:k,p,g,c}}
// Como en tu hoja de Excel: (meta × 7 − lo que llevas) ÷ los días que faltan. Si ya no faltan días, muestra lo que sobró o se pasó.
// Un día pasado sin comida anotada cuenta como meta cumplida, para no repartir su comida entre los días que siguen
// Una décima, con el mismo redondeo en toda la página (6.95 es 7.0)
const r1=v=>Math.round(Math.round(v*1e4)/1e3)/10;
const valor=(f,c)=>{const d=st.D[f]||{};return c==="kcal"?kcalDe(d):d[c]},metaDe=c=>(c==="pasos"?st.M.pasos:metas()[c])||0;
function quedan(fin,de=st.fecha){const F=semana(de),h=hoy(),x=fin||(de<h?de:h),R={dia:F.filter(f=>f<=x).length};for(const c of[...MAC,"kcal","pasos"])R[c]=(c==="pasos"?restaPasos:restaSemana)(F,x,h,f=>valor(f,c),metaDe(c));
 // Si compensar pide comer muy poco, no se sugiere: se queda tu meta de siempre
 const K=R.kcal;R.sin=K.sin;R.bajo=K.t>0&&K.faltan>0&&K.r/K.faltan<Math.min(PISO,metas().kcal);return R}
// Nunca sugiere menos de 1,500 kcal para compensar: en ese caso muestra tu meta de siempre
const PISO=1500;
// El promedio de comida es uno solo en Registro y en Nutrición: tus últimos 7 días completos. Hoy se suma mañana
const prom7=f=>{const z=f>=hoy()?add(hoy(),-1):f,L=Array.from({length:7},(_,i)=>add(z,-i)).filter(x=>!WEB||x>=ENLACE.inicio);return c=>{const v=L.map(x=>valor(x,c)).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+ +b,0)/v.length):null}};
function pintaQuedan(){const R=quedan(),bajo=R.bajo,dl=f=>DL[mk(f).getDay()].toLowerCase(),fut=R.dia===0,K=R.kcal,m=metas(st.fecha).kcal;$("q-h").textContent=st.fecha===hoy()?"Hoy":"Ese día";$("q-t").textContent=bajo?"Tu meta al día":K.faltan?"Restantes al día":"Cierre de la semana";
 for(const c of[...MAC,"kcal"]){const x=R[c],q=$("q-"+c),b=$("b-"+c),mas=x.r<0,u=c==="kcal"?"kcal":"g";q.classList.toggle("mas",mas&&!bajo);b.classList.toggle("mas",mas);
  q.innerHTML=!x.t?"–":bajo?`${n1(metas(st.fecha)[c])}<small>${u}</small>`:mas?`${n1(-x.r)}<small>${u} de más</small>`:x.faltan?`${n1(x.dia)}<small>${u}</small>`:`${n1(x.r)}<small>${x.r?u+" de menos":u}</small>`;$("a-"+c).innerHTML=x.prom==null?"–":`${n1(x.prom)}<small>${u}</small>`;
  b.style.setProperty("--v",x.t?Math.min(100,x.u/x.t*100)+"%":"0%");b.style.setProperty("--d",Math.min(100,R.dia/7*100)+"%")}
 const L=R.sin.map(dl),lista=L.length>1?L.slice(0,-1).join(", ")+" y "+L.at(-1):L[0]||"",tot=c=>n1(Math.max(0,R[c].r));
 $("q-n").textContent=!K.t?"Escribe tus datos en Más para ver cuánto te queda de la semana.":fut?"Esta semana todavía no empieza: es tu meta de cada día.":(bajo?`Vas muy arriba de tus calorías de la semana. Para compensar tendrías que comer menos de ${n1(PISO)} kcal al día, y eso no conviene. Vuelve a tu meta diaria.`:K.faltan?`Restantes: lo que toca en cada uno de los ${K.faltan===1?"1 día que falta":K.faltan+" días que faltan"}. En total quedan ${tot("c")} g de carbos, ${tot("g")} g de grasa, ${tot("p")} g de proteína y ${tot("kcal")} kcal.`.replace("cada uno de los 1 día","el día"):"Ya no faltan días en esta semana.")+(L.length?` Sin comida anotada: ${lista}. ${L.length>1?"Los cuento":"Lo cuento"} como meta cumplida.`:"")+(!bajo&&K.faltan&&K.dia<m*.9?" Vas arriba de tu meta. No lo recortes de golpe: vuelve a tu meta diaria.":"")}
// Pasos: lo que falta ese día y lo que toca por día para cerrar la semana en tu meta
function pintaPasos(){const M=metaDe("pasos"),v=valor(st.fecha,"pasos"),h=hoy(),es=st.fecha===h,q=$("q-pasos"),x=quedan().pasos,d=v==null?null:M-v;q.hidden=!M||st.fecha>h;if(q.hidden)return"";
 const a=d==null?(es?`Tu meta de hoy: ${n1(M)} pasos.`:"Sin pasos ese día."):d>0?`${es?"Te faltan":"Ese día faltaron"} ${n1(d)} pasos.`:`Meta cumplida${d<0?`, con ${n1(-d)} de más`:""}.`,s=x.r<0?`En la semana llevas ${n1(-x.r)} de más.`:!x.faltan?(x.r?`La semana cierra ${n1(x.r)} abajo de tu meta.`:"La semana cierra justo en tu meta."):x.dia>M*1.5?`En la semana vas muy abajo. No los recuperes de golpe: vuelve a tu meta diaria.`:`Para cerrar la semana en tu meta: ${n1(x.dia)} ${x.abierto?(x.faltan===1?"en total hoy":`al día en ${x.faltan} días, contando hoy`):x.faltan===1?"el día que falta":`en cada uno de los ${x.faltan} días que faltan`}.`;
 q.innerHTML=`<b>${a}</b> ${s}`;return d==null?"":d>0?`${es?"Faltan":"Faltaron"} ${n1(d)} pasos`:"Meta de pasos cumplida"}
function pintaDia(){const d=st.D[st.fecha]||{},m=metas(st.fecha),k=kcalDe(d);
 for(const c of CAMPOS)if(document.activeElement!==$("d-"+c))$("d-"+c).value=d[c]??"";
 for(const c of MAC)$("u-"+c).textContent=m[c]?"de "+m[c]+" g":"g";
 $("u-pasos").textContent=st.M.pasos?"de "+n1(st.M.pasos):"";
 $("u-sueno").textContent=d.sueno==null?"horas":Math.floor(Math.round(d.sueno*60)/60)+" h "+Math.round(d.sueno*60)%60+" m";
 $("kcal").textContent=k==null?"–":n1(k);$("u-kcal").textContent=m.kcal?"de "+n1(m.kcal):"kcal";pintaQuedan();
 const f=[d.peso==null&&"peso",d.pasos==null&&"pasos",d.sueno==null&&"sueño"].filter(Boolean),n=MAC.filter(c=>d[c]!=null).length;
 const la=!f.length,lb=n===3,va=!!st.ver.a,vb=!!st.ver.b;
 const tp=pintaPasos();$("e-a").textContent=la?"✓ Listo":st.fecha>hoy()?"":f.length===3?"Falta":f.length===2?"Faltan 2":"Falta "+f[0];
$("e-b").textContent=lb?"✓ Listo":st.fecha>hoy()?"":n?n+" de 3":"Falta";verComida(d,m,k);verCuerpo(d,tp);
 for(const[q,v]of[["a",va],["b",vb],["c",!!st.ver.c],["d",!!st.ver.d],["e",!!st.ver.e]]){$("r-"+q).hidden=$("s-"+q).hidden=!v;$("h-"+q).setAttribute("aria-expanded",v)}
 pintaCardio();verGasto();pintaAvisos();pintaTop();ordena();ponTodo()}
const pct=(a,b)=>b?Math.max(0,Math.min(100,a/b*100)).toFixed(1)+"%":"0%",barra=(a,b,k="")=>`<i class="pb ${k}" style="--v:${pct(a,b)}" aria-hidden="true"></i>`,NM={c:"Carbos",g:"Grasa",p:"Proteína"};
// Comida: lo de este día contra tu meta y, abajo, tu promedio de 7 días
function verComida(d,m,k){const es=st.fecha===hoy(),Q=prom7(st.fecha),q=k==null||!m.kcal?null:m.kcal-k,alto=q!==null&&k>m.kcal*1.05;
 $("t-b").innerHTML=k==null?(st.fecha>hoy()?"":"<b>Sin anotar</b>")+(m.kcal?` ${st.fecha>hoy()?"Meta":"· meta"} ${n1(m.kcal)} kcal`:""):`<b>${n1(k)}</b> ${m.kcal?`de ${n1(m.kcal)} kcal · ${q<0?`<span class="${alto?"rojo2":""}">${n1(-q)} de más</span>`:q===0?"meta cumplida":(es?"te quedan ":"quedaron ")+n1(q)}`:"kcal"}`;
 $("r-b").innerHTML=`<div class="gran"><b class="num" id="hk">${k==null?"–":n1(k)}</b><span>${m.kcal?`de ${n1(m.kcal)} kcal`:"kcal"}</span>${q==null?k==null&&st.fecha<=hoy()?'<em class="mut">Sin anotar</em>':"":`<em class="${alto?"rojo2":"dif"}" id="hq">${q<0?n1(-q)+" de más":q===0?"Meta cumplida":(es?"Te quedan ":"Quedaron ")+n1(q)}</em>`}</div>${barra(k||0,m.kcal,alto?"mas":"")}
<div class="m3">${MAC.map(c=>`<div><small>${NM[c]}</small><b>${d[c]==null?"–":n1(Math.round(d[c]))}<small>${m[c]?"/"+m[c]:""} g</small></b>${barra(d[c]||0,m[c])}</div>`).join("")}</div>
<div class="p7" id="p7"><small>Tu promedio de 7 días</small>${["kcal",...MAC].map(c=>`<div><small>${NM[c]||"kcal"}</small><b data-q="${c}">${Q(c)==null?"–":n1(Q(c))+(c==="kcal"?"":" g")}</b></div>`).join("")}</div>`}
// Cuerpo: peso con su línea de las últimas semanas, pasos y sueño
function verCuerpo(d,tp){const f=st.fecha,W=Object.entries(st.D).filter(([x,z])=>z.peso&&x<=f&&x>=ENLACE.inicio&&x>add(f,-29)).map(([x,z])=>[x,z.peso]).sort((a,b)=>a[0]<b[0]?-1:1),W7=W.filter(x=>x[0]>add(f,-7)),p7=W7.length?r1(W7.reduce((a,x)=>a+x[1],0)/W7.length):null,v=d.peso??p7,M=metaDe("pasos");
 $("t-a").innerHTML=d.peso==null&&d.pasos==null&&d.sueno==null?p7!=null&&f<=hoy()?`<b>${n1(p7)} kg</b> · promedio de 7 días`:f>hoy()?"":"<b>Sin datos</b>":[`<b>${d.peso!=null?n1(d.peso)+" kg":"Sin peso"}</b>`,d.pasos!=null?n1(d.pasos)+" pasos":"sin pasos",d.sueno!=null?horas(d.sueno)+" de sueño":"sin sueño"].join(" · ");
 $("r-a").innerHTML=`<div class="cu1"><div><span class="num">${v==null?"–":n1(v)}<small> kg</small></span><small>${d.peso!=null?W7.length>1?`Promedio 7 días: ${n1(p7)}`:f===hoy()?"Peso de hoy":"Peso de ese día":p7!=null?"Promedio 7 días":"Sin pesajes"}</small></div>${W.length>1?linea1(W):""}</div>
<div class="cu2"><div><small>Pasos</small><b>${d.pasos==null?"–":n1(d.pasos)}</b>${M?`<small>${tp?tp.replace(/ pasos$/,"").replace("de pasos ",""):"Meta "+n1(M)}</small>${barra(d.pasos||0,M)}`:""}</div><div><small>Sueño</small><b>${d.sueno==null?"–":horas(d.sueno)}</b></div></div>`}
const horas=x=>{const m=Math.round(x*60);return Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"")};
const linea1=W=>{const t0=+mk(W[0][0]),t1=+mk(W.at(-1)[0]),V=W.map(x=>x[1]),lo=Math.min(...V),hi=Math.max(...V),X=f=>4+(+mk(f)-t0)/(t1-t0||1)*152,Y=v=>6+(hi>lo?(hi-v)/(hi-lo):.5)*40,P=W.map(([f,v])=>[r1(X(f)),r1(Y(v))]);return`<svg viewBox="0 0 160 52" preserveAspectRatio="none" role="img" aria-label="Peso de ${n1(V[0])} a ${n1(V.at(-1))} kg"><polyline points="${P.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--oro)" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`};
// Tu gasto real: cuántos días llevas, qué falta y el resultado de cada periodo de 14 días. La cuenta es la misma de Comida
const f2=f=>mk(f).getDate()+" "+MS[mk(f).getMonth()],rg=q=>`${f2(q.de)} al ${f2(q.a)}`,PARA={bajar:"Para bajar grasa",recomp:"Para recomposición",mantener:"Para mantenerte",subir:"Para ganar músculo"},cta=(n,a,b)=>`${n} ${n===1?a:b}`;
function verGasto(){const G=WEB?PLANPESO.gasto(hoy()):null;$("gasto").hidden=!G||!G.u;if(!G||!G.u)return;const{L,u,b,MINP,MINK}=G,F=L.filter(q=>q.fin),z=F.at(-1),c=b&&G.come(b.v),queda=14-u.dia+1,fp=Math.max(0,MINP-u.np),fk=Math.max(0,MINK-u.nk),hp=u.dias.some(d=>d.t==="hoy"&&d.p);
 const tira=(q,t,n)=>`<div><div class="fl3"><span>${t}</span><span>${n} de 14</span></div><div class="d14" role="img" aria-label="${t}: ${n} de 14">${u.dias.map((d,i)=>`${i===7?"<u></u>":""}<i class="${d[q]?"si":d.t==="ya"?"no":d.t==="hoy"?"ho":""}"></i>`).join("")}</div></div>`;
 const tarde=u.dia>4&&!u.dias.slice(0,4).some(d=>d.p),sin=tarde||fp>queda+(hp?0:1)?"pesajes":fk>queda?"días con comida":"",falta=[fp&&cta(fp,"pesaje","pesajes"),fk&&cta(fk,"día con comida","días con comida")].filter(Boolean).join(" y ");
 $("e-e").textContent=`Día ${u.dia} de 14`;$("t-e").innerHTML=c&&c.ok?`<b>${n1(b.v)} kcal al día</b> · siguiente resultado el ${f2(u.sale)}`:`<b>Resultado el ${f2(u.sale)}</b>${sin?"":falta?` · ${fp+fk===1?"falta":"faltan"} ${falta}`:" · ya tienes lo mínimo"}`;
 $("r-e").innerHTML=`${b?`<div class="gr1"><small>Último resultado, ${rg(b)}</small>${c&&c.ok?`<div class="gran"><b class="num">${n1(b.v)}</b><span>kcal al día</span></div><small>Es lo que gastas y lo que comerías para mantener tu peso. Margen: ±${n1(b.m)}.${b.n===1?" En el primer periodo puede salir alto por el agua que pierdes.":""}</small><div class="cu2"><div><small>Comiste</small><b>${n1(Math.round(b.k))}</b><small>kcal al día</small></div><div><small>${PARA[c.obj]}</small><b>${n1(c.k)}</b><small>${Math.abs(c.sem)<.05?"kcal al día":`${c.sem>0?"+":"−"}${n1(r1(Math.abs(c.sem)))} kg por semana`}</small></div></div>${G.meta&&G.meta!==c.k?`<small style="display:block;margin-top:10px">Tu meta sigue en ${n1(G.meta)} kcal. No cambia sola.</small>`:""}`:`<p>Salió poco creíble. Suele faltar comida por anotar.</p>`}</div>`:""}
${z&&z.falta.length?`<p class="mut" style="margin-bottom:14px">El periodo del ${rg(z)} no dio resultado: ${z.falta.map(f=>f==="comida"?`hubo ${cta(z.nk,"día","días")} con comida de ${MINK}`:`faltaron pesajes`).join(" y ")}.</p>`:""}
<div class="gm">${tira("p","Pesajes",u.np)}${tira("k","Días con comida",u.nk)}</div>
<p class="mut" style="margin-top:12px">${sin?`A este periodo ya no le alcanzan los ${sin}. El siguiente empieza el ${f2(u.sale)}.`:`<b style="color:var(--ink)">${F.length?"Siguiente resultado":"Resultado"} el ${f2(u.sale)}.</b> ${falta?`${fp+fk===1?"Falta":"Faltan"} al menos ${falta}.`:"Ya tienes lo mínimo. Cada día que anotes lo hace más exacto."}`}</p>`;
 const H=u.dias.filter(d=>d.t==="ya"&&(!d.p||!d.k));
 $("s-e").innerHTML=`${H.length?`<b>Días incompletos</b><div class="fal">${H.map(d=>`<button data-falta="${d.f}" data-q="${d.p?"b":"a"}">${corta(d.f)}: ${[!d.p&&"peso",!d.k&&"comida"].filter(Boolean).join(" y ")}</button>`).join("")}</div><p class="mut" style="margin:8px 0 16px">Toca uno para completarlo. El atajo también trae los últimos 7 días.</p>`:""}${F.length?`<b>Tu registro</b><table class="gh" style="margin:4px 0 14px"><thead><tr><th>Periodo</th><th>Comiste</th><th>Peso</th><th>Gasto</th></tr></thead><tbody>${[...F].reverse().map(q=>`<tr><td>${rg(q)}</td><td>${q.k?n1(Math.round(q.k)):"–"}</td><td>${q.v?`${q.cierra-q.ini>=.05?"+":q.cierra-q.ini<=-.05?"−":""}${n1(r1(Math.abs(q.cierra-q.ini)))} kg`:"–"}</td><td>${q.v?n1(q.v):"Sin dato"}</td></tr>`).join("")}</tbody></table>`:""}<p class="mut">Cuenta tu peso de la mañana y la comida de cada día terminado; la de hoy se suma mañana. Cada 14 días sale un resultado y empieza otro periodo.</p><a class="btn ancho" href="../nutricion/#gasto" style="margin-top:12px">Ver cómo se calcula</a>`}
$("s-e").addEventListener("click",e=>{const b=e.target.closest("[data-falta]");if(!b)return;suelta();st.fecha=b.dataset.falta;st.dsel=0;st.ed=null;cierra();pinta();abreEn(b.dataset.q,"auto")});
// Entrenamiento: lo que toca o lo que ya hiciste, y tus récords
const TROFEO='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/></svg>',pcz=z=>z.w?`${n1(z.w)}\u00a0lb\u00a0×\u00a0${z.r}`:`${z.r}\u00a0reps`;
function verSes(){const d=dia(),es=st.fecha===hoy(),s=deSes(),r=d?RD(d):null,cu=es?"Hoy":"Ese día";let h;
 if(s&&s.ej.length){const R=records(s),se=s.ej.reduce((a,x)=>a+x.sets.length,0),n=r.ej.filter(e=>deEj(s,e)).length;h=`<div class="ent"><small>${cu}, hecho</small><b>✓ ${esc(r.n)}</b><small>${d===100?s.ej.length+(s.ej.length===1?" ejercicio":" ejercicios"):`${n} de ${r.ej.length} ejercicios`}, ${se} ${se===1?"serie":"series"}</small></div>${cajaRec(R)}`}
 else if(d)h=`<div class="ent"><small>${es?"Hoy toca":st.fecha>hoy()?"Toca":"Tocaba"}</small><b>${esc(r.n)}</b><small>${r.ej.length} ejercicios, ${r.ej.reduce((a,e)=>a+e.n,0)} series</small></div>`;
 else{const f=proxima(0,st.fecha);h=`<div class="ent"><small>${cu}</small><b>${st.fecha<ARRANQUE?"Sin rutina":"Descanso"}</b><small>Sigue ${esc(RUT[diaDe(f)-1].n)}, ${corta(f)}</small></div>`}
 $("t-c").innerHTML=s&&s.ej.length?`<b>✓ ${esc(r.n)}</b> · ${s.ej.length} ${s.ej.length===1?"ejercicio":"ejercicios"}, ${s.ej.reduce((a,x)=>a+x.sets.length,0)} series${(n=>n?` · ${n} ${n===1?"récord":"récords"}`:"")(records(s).length)}`:d?`<b>${esc(r.n)}</b> · ${r.ej.length} ejercicios, ${r.ej.reduce((a,e)=>a+e.n,0)} series`:`<b>${st.fecha<ARRANQUE?"Sin rutina":"Descanso"}</b> · sigue ${(f=>`${esc(RUT[diaDe(f)-1].n)}, ${corta(f)}`)(proxima(0,st.fecha))}`;
 $("r-c").innerHTML=h;const q=$("entrenar"),hecho=s&&s.ej.length;q.hidden=!es||!!hecho;q.textContent=!d?"Entrenar hoy":enMarcha()?"Continuar":"Entrenar";q.href=d?"../rutinas/#entrenar":"../rutinas/";q.classList.toggle("pri",!!d)}
const enMarcha=()=>{try{const T=JSON.parse(localStorage.getItem("rutinas-jesus")).T;return!!T&&T.f===hoy()&&Object.values(T.h||{}).some(a=>a.length)}catch{return false}};
// Récord: tu mejor serie de un ejercicio cuando supera a todas tus sesiones anteriores. Se comparan series con el mismo tipo de carga.
// No cuentan las máquinas asistidas, donde más peso es más ayuda, ni un salto mayor a 60%, que casi siempre es un dato mal escrito
const e1=ENLACE.e1,records=s=>ENLACE.records(s,ses());
const cajaRec=R=>R.length?`<div class="rec">${TROFEO}<span><b>${R.length===1?"Récord personal":R.length+" récords personales"}</b>${R.slice(0,3).map(x=>`${esc(x.n)}: ${pcz(x.z)}`).join("<br>")}${R.length>3?`<br>y ${R.length-3} más`:""}</span></div>`:"";
const htmlRec=R=>R.length?`${R.map(x=>`<div class="tj" style="margin:0 0 10px;background:var(--tin);border-color:transparent"><b>${esc(x.n)}</b><div class="gran" style="margin-top:4px"><span class="num" style="font-size:32px;color:var(--ac)">${pcz(x.z)}</span><em class="oro">+${n1(Math.max(1,Math.round(x.p*100)))}%</em></div><small>Antes: ${pcz(x.a)}</small></div>`).join("")}<p class="mut">Comparo tu mejor serie con todas tus sesiones anteriores, según la fuerza estimada para una repetición.</p>`:"";
const abreH=(t,h)=>{$("dt").textContent=t;$("dc").innerHTML=h;if(!$("dlg").open)$("dlg").showModal()};$("dlg-ok").onclick=()=>$("dlg").close();$("dlg").onclick=e=>{if(e.target===$("dlg"))$("dlg").close()};
// Avisos de Hoy: solo lo que pide tu atención
const VISTA="semana-vista",SV={res:'<path d="M4 4v16h16M8 15l3.500-4 3 2.500L20 7.500"/>',sug:'<path d="M9 18h6M10 21h4M8.500 15A6 6 0 1 1 15.500 15c-.5.4-.5 1-.5 1h-6s0-.6-.5-1z"/>',ojo:'<path d="M12 4 3 20h18zM12 10v4M12 17h.01"/>'};
function pintaAvisos(){const h=hoy(),L=[];if(st.listo&&st.fecha===h){const u=add(lunes(h),-7),v=localStorage.getItem(VISTA)||"",w=mk(h).getDay();
  if(u>=lunes(ENLACE.inicio)&&v<u&&w>=1&&w<=3&&semana(u).some(f=>st.D[f]||entreno(f)))L.push(["res","Tu semana está lista",`Del ${rango(u)}. Mira cómo te fue.`,'data-ir="semana"']);
  const G=PLANPESO.gasto(h),gz=G&&G.L.filter(q=>q.fin).at(-1);if(gz&&gz.v&&G.u.dia<=3&&G.come(gz.v).ok)L.push(["res",`Tu gasto real: ${n1(gz.v)} kcal`,`Del ${rg(gz)}. Mira cuánto comer.`,'data-ir="gasto"']);
  const V=Object.values(st.D).some(d=>d.peso)?PLANPESO.veredicto(h):null;if(V)L.push([V.tipo==="mal"||V.tipo==="ojo"?"ojo":"sug",V.t,"Mira qué sugiero",'href="../nutricion/#sugiero"']);
  const c=window.NUBE&&NUBE.cfg(),t=window.RESPALDO&&RESPALDO.toca(st.D,st.S);if(c&&NUBE.falla())L.push(["ojo","La sincronización necesita revisión","Tus datos siguen en este aparato",'data-ir="sincro"']);else if(t)L.push(["ojo",t.replace(/\.$/,""),c?"Abrir sincronización":"Guardar una copia",`data-ir="${c?"sincro":"resp"}"`])}
 $("avisos").innerHTML=L.map(([k,t,x,a])=>{const e=a.startsWith("href")?"a":"button";return`<${e} class="avi ${k==="ojo"?"rojo":""}" ${a}><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${SV[k]}</svg><span><b>${esc(t)}</b><small>${esc(x)}</small></span></${e}>`}).join("")}
const rango=l=>{const a=mk(l),b=mk(add(l,6));return a.getDate()+(a.getMonth()===b.getMonth()?"":" "+MS[a.getMonth()])+" al "+b.getDate()+" "+MS[b.getMonth()]};
$("avisos").addEventListener("click",e=>{const b=e.target.closest("[data-ir]");if(!b)return;const k=b.dataset.ir;if(k==="gasto")return abreEn("e");if(k==="semana"){const l=add(lunes(hoy()),-7);navega("prog");st.sm=l;st.vp.sem=true;return pintaProg()}navega("mas",k)});

// Un dato que no se entiende o es imposible no se guarda ni borra el anterior
const NOMC={peso:"peso",pasos:"pasos",sueno:"sueño",c:"carbos",g:"grasa",p:"proteína"},malo=(c,k,t)=>{const[a,b]=LIMITE[k];aviso(`No guardé «${t.trim().slice(0,12)}» en ${c}. Escribe un número de ${n1(a)} a ${n1(b)}.`)};
function gDia(){const f=st.fecha,a=st.D[f]||{},v={...a,sync:false};for(const c of CAMPOS){const x=leeCampo(c,$("d-"+c).value);if(Number.isNaN(x))continue;if(x!=null)v[c]=x;else delete v[c]}
 if(CAMPOS.every(c=>(a[c]??null)===(v[c]??null)))return;if(MAC.some(c=>(a[c]??null)!==(v[c]??null)))delete v.kcal;guarda("dias/"+f,v);pintaDia()}

/* ---------- cardio ---------- */
const cardioDe=f=>(st.D[f]||{}).cardio||[],minC=L=>L.reduce((a,c)=>a+c.m,0),semC=()=>semana().flatMap(cardioDe),sesC=n=>n+(n===1?" sesión":" sesiones");
// Las sesiones del reloj que quitaste a mano, para que el atajo no las regrese
const KQ="cardio-quitado",claveK=(f,c)=>`${f}|${c.t}|${c.m}`,quitados=()=>{const L=leeL(KQ);return Array.isArray(L)?L:[]};
function pintaCardio(){const L=cardioDe(st.fecha),W=semC(),P=WEB&&REGISTRO_WEB.plan();$("e-d").textContent=L.length?`✓ ${minC(L)} min ${st.fecha===hoy()?"hoy":"ese día"}`:"";$("t-d").innerHTML=`<b>${P?`${W.length} de ${sesC(P.d)}`:W.length?sesC(W.length):"Todavía nada"}</b> esta semana${W.length?" · "+minC(W)+" min":""}`;$("r-d").innerHTML=`<b>${P?`${W.length} de ${sesC(P.d)}`:W.length?sesC(W.length):"Todavía nada"}</b> <span class="mut">esta semana${W.length?", "+minC(W)+" min":""}${P?`. Meta: ${P.m} min cada una`:""}</span>${P?`<i class="pb" style="--v:${pct(W.length,P.d)};margin-top:8px" aria-hidden="true"></i>`:""}`;
 $("k-l").innerHTML=L.map((c,i)=>`<div class="kc"><b>${esc(c.t)}</b><span class="num">${c.m} min</span><button data-kx="${i}" aria-label="Borrar ${esc(c.t)}, ${c.m} minutos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/></svg></button>${c.de==="atajo"?"<small>Del Apple Watch</small>":""}</div>`).join("")}
$("k-l").addEventListener("click",e=>{const b=e.target.closest("[data-kx]");if(!b)return;const f=st.fecha,q=cardioDe(f)[+b.dataset.kx],L=cardioDe(f).filter((_,i)=>i!==+b.dataset.kx);if(q&&q.de==="atajo")guardaL(KQ,[...quitados(),claveK(f,q)].slice(-200));const v={...st.D[f],sync:false};if(L.length)v.cardio=L;else delete v.cardio;guarda("dias/"+f,v);pintaDia()});
$("k-f").addEventListener("submit",e=>{e.preventDefault();const m=duraC($("k-m").value);if(!m){$("k-e").hidden=false;return}$("k-e").hidden=true;suelta();const f=st.fecha;guarda("dias/"+f,{...st.D[f],cardio:[...cardioDe(f),{t:$("k-t").value,m,de:"mano"}],sync:false});$("k-m").value="";$("k-m").blur();pintaDia()});

/* ---------- tabla de la semana, solo lectura ---------- */
function pintaSemana(){const F=semana(st.sm||hoy()),K=["c","g","p","kcal"],h=hoy(),V=valor,pr=c=>{const v=F.map(f=>V(f,c)).filter(x=>x!=null);return v.length?v.reduce((a,b)=>+a+ +b)/v.length:null},m=metas(),P=pr("peso"),Q=promPasos(F.map(f=>[f,V(f,"pasos")]),h),Z=pr("sueno"),R=quedan(F[6]<h?F[6]:h,F[6]<h?F[6]:h);
 // La resta usa el mismo cálculo que Comida y Cuerpo. Solo en la semana en curso, mientras falten días
 const X=F[0]<=h&&F[6]>=h?["pasos",...K].map(c=>{const x=R[c];return!x.t||!x.faltan?"":c==="pasos"?Math.max(0,x.dia):R.bajo?m[c]:x.r<0?"−"+-x.r:x.dia}):[],hay=X.some(x=>x!==""),men=X.some(x=>/^−/.test(x)),red=c=>{const v=pr(c);return v==null?"":Math.round(v)};
 const L=(t,a,k="")=>`<div class="${k}"><b>${t}</b>${a.map(x=>`<span>${x??""}</span>`).join("")}</div>`;
 $("tabla").innerHTML=L("",["Peso","Pasos","Sueño","Carb","Grasa","Prot","kcal"])+F.map(f=>L(DM[mk(f).getDay()]+" "+mk(f).getDate(),["peso","pasos","sueno",...K].map(c=>c==="sueno"&&V(f,c)!=null?V(f,c).toFixed(1):V(f,c)))).join("")+L("Prom.",[P&&r1(P).toFixed(1),Q?Math.round(Q.v):"",Z!=null?r1(Z).toFixed(1):"",...K.map(red)],"m")+L("Meta",["",st.M.pasos||"","",...K.map(c=>m[c]||"")])+(hay?L("Resta",["",X[0],"",...X.slice(1)]):"");
 $("nota").hidden=!hay;$("nota").textContent="Resta: lo que toca en cada día que falta para cerrar la semana en tu meta."+(R.sin.length||R.pasos.t&&R.pasos.sin.length?" Un día pasado sin datos cuenta como meta cumplida.":"")+(R.pasos.t&&X[0]!==""&&R.pasos.abierto?" En pasos, hoy también cuenta como día que falta.":"")+(Q&&Q.n&&F.includes(h)&&V(h,"pasos")!=null?" El promedio de pasos no incluye hoy, porque el día sigue en curso.":"")+(R.bajo?" En comida va tu meta de siempre, porque compensar pediría menos de 1,500 kcal.":"")+(men?" Con signo menos: lo que ya te pasaste.":"");}

/* ---------- Salud: los datos llegan en la dirección que abre el Atajo ---------- */
const PRE=(WEB?location.origin+location.pathname:"")+"#salud-";
// Desde Rutinas se llega directo a pegar el entrenamiento
function vaStrong(){if(!WEB||location.hash!=="#strong"||!st.listo)return false;history.replaceState(null,"",location.pathname);suelta();st.tab="hoy";st.fecha=hoy();st.dsel=0;muestra.add("c");pinta();abrePega(true);$("rutina").scrollIntoView({block:"start"});return true}
function salud(pegado){if(!st.db||!st.listo)return;if(typeof pegado!=="string"&&vaStrong())return;const pega=typeof pegado==="string",h=pega?pegado.trim():location.hash;if(/salud7-/i.test(h))return saludSemana(h,pega);const R=leeSalud(h,hoy());
 if(!R){if(/salud/i.test(h)||pega&&h)aviso("Llegó un texto de Salud, pero no lo pude leer: "+h.slice(-90));return}
 if(WEB){for(const f in R.otros)if(f<ENLACE.inicio)delete R.otros[f];if(R.f<ENLACE.inicio){if(!pega)limpiaLiga();return aviso("Ese día es anterior al inicio de tu registro. No lo guardé.")}}
 suelta();const a=st.D[R.f]||{};if(!pega&&Object.values(st.D).some(d=>d.auto&&d.auto.de===huella(h))){if(WEB){limpiaLiga();aviso("Esos datos ya estaban guardados.",4000)}return}llena(R.f,R.v,h,pega,R.cardio);for(const f in R.otros)llena(f,{},null,pega,R.otros[f]);if(!pega)limpiaLiga();st.fecha=R.f;st.dsel=0;st.ed=null;st.tab="hoy";cierra();pinta();const y=Object.keys(R.v),com=y.some(c=>MAC.includes(c)||c==="kcal"),si=[y.includes("peso")&&"peso",y.includes("pasos")&&"pasos",y.includes("sueno")&&"sueño",com&&"comida",(R.cardio&&R.cardio.length||Object.keys(R.otros).length)&&"cardio"].filter(Boolean),no=[!y.includes("pasos")&&"pasos",!y.includes("sueno")&&(R.n.x>0?"sueño (Salud tiene registros, pero ninguno de tiempo dormido)":"sueño"),!com&&(R.n.y==null?"comida":R.n.y>0?"comida de hoy (sí hay de otros días)":"comida (Salud no tiene proteína en 7 días)")].filter(Boolean);
 aviso("Salud: "+(si.length===1&&si[0]!=="pasos"?"llegó ":"llegaron ")+si.join(", ")+(no.length?". Sin datos: "+no.join(", "):""))}
// Una corrida actualiza los últimos 7 días. Lo que escribiste a mano no se toca
function saludSemana(h,pega){const D=leeSemana(h,hoy(),WEB?ENLACE.inicio:""),H=hoy();if(!D)return aviso("Llegó un texto de Salud, pero no lo pude leer. Corre el atajo otra vez.");
 // El cardio de antes, desde el día 1 del mes en que empezó tu registro. Un día que ya tiene cardio del reloj no se vuelve a tocar
 const V=WEB?cardioAntes(h,H,ENLACE.inicio.slice(0,8)+"01",D):{},viejos=Object.keys(V).filter(f=>!cardioDe(f).some(c=>c.de==="atajo")&&(V[f]=V[f].filter(c=>!quitados().includes(claveK(f,c)))).length).sort();
 suelta();if(!pega&&!viejos.length&&Object.values(st.D).some(d=>d.auto&&d.auto.de===huella(h))){limpiaLiga();return aviso("Esos datos ya estaban guardados.",4000)}
 let nV=0;for(const f of viejos)if(llena(f,{},null,pega,V[f]))nV+=V[f].length;
 const p0=(st.D[H]||{}).peso,p1=((D[H]||{}).v||{}).peso,cam=Object.keys(D).sort().filter(f=>llena(f,D[f].v,null,pega,D[f].cardio));llena(H,{},h,pega);if(!pega)limpiaLiga();st.fecha=H;st.dsel=0;st.ed=null;st.tab="hoy";cierra();pinta();
 const v=(D[H]||{v:{}}).v,no=[v.peso==null&&"peso",v.pasos==null&&"pasos",v.sueno==null&&"sueño",!MAC.some(c=>v[c]!=null)&&"comida"].filter(Boolean),n=cam.map(f=>f===H?"hoy":f===add(H,-1)?"ayer":DL[mk(f).getDay()].toLowerCase()+" "+mk(f).getDate()),y=n.length>1?n.slice(0,-1).join(", ")+" y "+n.at(-1):n[0];
 aviso((y?"Salud: actualicé "+y+".":nV?"Salud:":"Salud: todo estaba al día.")+(nV?` Agregué ${nV} ${nV===1?"sesión":"sesiones"} de cardio de antes, ${viejos.length>1?`del ${f2(viejos[0])} al ${f2(viejos.at(-1))}`:`del ${f2(viejos[0])}`}.`:"")+(no.length?" Hoy sin datos: "+no.join(", ")+".":"")+(p0!=null&&p1!=null&&p0!==p1?` Dejé tu primer peso de hoy, ${n1(p0)} kg.`:""))}
const limpiaLiga=()=>{if(WEB)history.replaceState(null,"",location.pathname)};
addEventListener("hashchange",()=>salud());
$("pega-s").addEventListener("input",e=>{clearTimeout(st.tp);st.tp=setTimeout(()=>{const t=e.target.value;if(!t.trim())return;e.target.value="";e.target.blur();salud(t)},250)});
// Solo llena lo vacío o lo que ya venía de Salud; nunca pisa lo que escribiste.
// El peso que vale es el de la mañana: el primero que llega en el día se queda, aunque después te peses otra vez
function llena(f,V,de,pega,K){const a=st.D[f]||{},v={...a,auto:{...a.auto},sync:false};let n=0;if(de){v.auto.de=huella(de);v.auto.via=pega?"pega":"liga"}
 for(const c in V)if((a[c]==null||(c!=="peso"&&a.auto&&a.auto[c]===a[c]))&&a[c]!==V[c]){v[c]=v.auto[c]=V[c];n++}
 if(K&&K.length){const q=quitados();K=K.filter(c=>!q.includes(claveK(f,c)))}
 if(K&&K.length){v.cardio=uneCardio(a.cardio,K);if(JSON.stringify(v.cardio)!==JSON.stringify(a.cardio))n++}
 if(n||de)guarda("dias/"+f,v);return n}

/* ---------- sesión del día ---------- */
const carga=w=>w===0?"peso corporal":w==null?st.fecha<NORMAL?"escribe la carga":"carga por encontrar":n1(w)+" lb";
const series=x=>x.sets.map(z=>(z.w?n1(z.w)+"×":"")+z.r).join(", ");
const idSes=()=>{const d=dia();return d===100?sidA():d?claveS(st.S,st.fecha,RD(d).n,d)||st.fecha+"_1":st.fecha+"_0"};
function proxima(d,desde){let f=desde<ARRANQUE?ARRANQUE:desde;for(let i=0;i<8;i++,f=add(f,1))if(d?diaDe(f)===d:diaDe(f))return f}
const deSes=()=>{const s=st.S[idSes()];return s&&!s.borrada?s:null},deEj=(s,e)=>s&&s.ej.find(y=>mismo(y,e));
const cabEj=(e,i,p,x)=>`<button class="ck" data-ok="${i}" aria-pressed="${!!x}" aria-label="${esc(e.s)}: ${x?"hecho, abrir":"marcar como hecho"}">✓</button><button class="nom" data-ed="${i}" aria-expanded="${st.ed===i}"><b>${esc(e.s)}</b>${x?series(x)+(x.rir!=null?" · RIR "+x.rir:""):p.n+" × "+p.r+" · "+carga(p.w)+" · RIR "+p.rir}</button>`;
function pintaSes(){const d=dia(),box=$("ses");const hz=hechas(st.fecha),op=(d?"":`<option value="0">${st.fecha<ARRANQUE?"Sin rutina":"Descanso"}</option>`)+RUT.map(r=>`<option value="${r.d}">${esc(r.n)}${hz.has(r.d)?" ✓ hecha":r.d===diaDe(st.fecha)&&r.d!==d?" (la de este día)":""}</option>`).join("")+(ajenas(st.fecha).length?`<option value="100">${esc(RD(100).n)} (otra rutina)</option>`:"");
 // La lista no se vuelve a armar si no cambió: hacerlo mientras está abierta la cerraba
 if(st.op!==op)$("cual").innerHTML=st.op=op;if($("cual").value!==String(d))$("cual").value=String(d);avisaRut(d,hz);
 if(!d){const f=proxima(0,st.fecha);$("n-ej").hidden=true;$("e-c").textContent=fuerzaTxt();verSes();$("pista").hidden=true;box.innerHTML=`<p class="mut" style="margin-top:8px">Sigue ${esc(RUT[diaDe(f)-1].n)}, ${corta(f)}. Si entrenas este día, elige la rutina aquí arriba.</p>`;return}
 const r=RD(d),s=deSes(),S=ses(),extra=s?s.ej.filter(x=>!r.ej.some(e=>mismo(e,x))):[];
 box.innerHTML=r.ej.map((e,i)=>{const p=plan(e,st.fecha,S),x=deEj(s,e);let ed="";
  if(st.ed===i){const u=ultima(S,e,st.fecha),n=Math.max(p.n,x?x.sets.length:0);
   ed=`<div class="ed"><small>${x&&d!==100?`Plan: ${p.n} × ${p.r} · ${carga(p.w)} · RIR ${p.rir}. `:""}Descanso ${e.desc>=120?n1(e.desc/60)+" min":e.desc+" s"}. ${st.fecha<NORMAL||d===100?"":esc(p.por)+". "}${u?"Última vez, "+corta(u.fecha)+": "+series(u)+".":""}</small><div class="set cabs"><span></span><span>Peso (lb)</span><span></span><span>Reps</span></div><div class="sets">${Array.from({length:n},(_,k)=>filaSet(i,k,p,x&&x.sets[k])).join("")}</div>
   <div class="acc"><label>RIR final<input inputmode="numeric" id="rir-${i}" value="${x&&x.rir!=null?x.rir:""}"></label><button data-mas="${i}"${n>=4?" hidden":""}>Otra serie</button>${x?`<button data-quita="${i}">Quitar</button>`:""}</div></div>`}
  return`<div class="ej" data-i="${i}">${cabEj(e,i,p,x)}${ed}</div>`}).join("")+(extra.length?`<p class="aviso">También guardado: ${extra.map(x=>esc(nomE(x))+" ("+series(x)+")").join("; ")}. ${WEB?"No está en la rutina de este día.":"No está en la rutina, así que no va al documento."}</p>`:"");cuenta()}
const cuenta=()=>{const r=RD(dia()),s=deSes();const n=r.ej.filter(e=>deEj(s,e)).length,t=r.ej.length;$("e-c").textContent=fuerzaTxt();verSes();$("n-ej").hidden=false;$("n-ej").textContent=`${r.n}: ${n} de ${t} ejercicios hechos`;$("pista").hidden=n>0};
// Rutinas ya hechas en la semana, con su fecha
const hechas=f=>new Map(ses().filter(s=>lunes(s.fecha)===lunes(f)&&s.ej.length).map(s=>[diaS(s),s.fecha]).filter(x=>x[0]!==100));
function avisaRut(d,hz){const q=$("otra-r"),c=diaDe(st.fecha),y=L=>L.length>1?L.slice(0,-1).join(", ")+" y "+L.at(-1):L[0],u=d&&hz.get(d),fal=RUT.filter(r=>!hz.has(r.d)).map(r=>r.n);let t="";if(d===100){q.hidden=false;q.textContent="Este entrenamiento es de otra rutina. Cuenta igual en tu progreso.";return}
 if(u&&u!==st.fecha)t=`Ya hiciste ${RUT[d-1].n} el ${corta(u)}.${fal.length?` Esta semana te ${fal.length>1?"faltan":"falta"} ${y(fal)}.`:""}`;else if(d&&c&&d!==c&&!hz.has(c))t=`Cambiaste ${RUT[c-1].n} por ${RUT[d-1].n}. ${RUT[c-1].n} queda pendiente esta semana.`;q.hidden=!t;q.textContent=t}
// Sesiones de fuerza de la semana elegida. Se cuentan todas, igual que en Tu mes
const fuerzaS=f=>ses().filter(s=>lunes(s.fecha)===lunes(f)&&s.ej.length).length,fuerzaTxt=()=>`Semana: ${fuerzaS(st.fecha)} de ${RUT.length}`;
const filaSet=(i,k,p,z)=>`<div class="set${k>=p.n?" extra":""}"><span class="num">${k+1}</span><input inputmode="decimal" id="w-${i}-${k}" aria-label="Carga en lb, serie ${k+1}" placeholder="${p.w?p.w+" lb":p.w===0?"corporal":"lb"}" value="${z&&z.w?z.w:""}"><span class="por" aria-hidden="true">×</span><input inputmode="numeric" id="r-${i}-${k}" aria-label="Repeticiones, serie ${k+1}" placeholder="${p.r} reps" value="${z?z.r:""}"><button data-x="${i}-${k}" aria-label="Borrar serie ${k+1}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/></svg></button></div>`;
// Guarda un ejercicio de la sesión abierta. sets vacío = quitarlo.
function ponEj(i,sets,rir){const d=dia(),r=RD(d),e=r.ej[i],id=idSes(),v=st.S[id],s=deSes(),x=deEj(s,e);
 if(!sets.length&&!x)return;if(x&&JSON.stringify([x.sets,x.rir??null])===JSON.stringify([sets,rir??null]))return;
 const N=x=>norm(nomE(x)),ord=r.ej.map(N),ej=[...(s?s.ej:[]).filter(y=>!mismo(y,e)),...(sets.length?[{s:x?x.s:e.s,...(x&&typeof x.e==="string"?{e:x.e}:!x&&e.e?{e:e.e}:{}),sets,rir:rir??null}]:[])].sort((a,b)=>(ord.indexOf(N(a))+99)%99-(ord.indexOf(N(b))+99)%99);
 guarda("sesiones/"+id,{fecha:st.fecha,d:+id.split("_")[1],n:r.n,ej,...(ej.length?{}:{borrada:true}),sync:false});if(d===100&&!ej.length)return;cuenta();
 // Actualiza el renglón un poco después, para no quitarle el botón a un toque en curso.
 const n=$("ses").querySelector(`.ej[data-i="${i}"] .nom`),k=$("ses").querySelector(`.ej[data-i="${i}"] .ck`);
 setTimeout(()=>{if(!n||!n.isConnected||idSes()!==id)return;const y=deEj(deSes(),e),t=document.createElement("div");t.innerHTML=cabEj(e,i,plan(e,st.fecha,ses()),y);n.innerHTML=t.lastChild.innerHTML;k.setAttribute("aria-pressed",!!y)},350)}
function juntaEj(completa){const i=st.ed,d=dia();if(i==null||!d||!$("r-"+i+"-0"))return;const e=RD(d).ej[i],p=plan(e,st.fecha,ses()),sets=[];
 for(let k=0;$("r-"+i+"-"+k);k++){const R=num($("r-"+i+"-"+k).value);let w=num($("w-"+i+"-"+k).value);if(!(R>=1&&R<=200))continue;if(w<0||w>2000)w=null;if(w==null){w=p.w??0;if(completa&&w)$("w-"+i+"-"+k).value=w}sets.push({w,r:R})}
 const ri=num($("rir-"+i).value);ponEj(i,sets,ri>=0&&ri<=10?ri:null)}

/* ---------- Strong ---------- */
// Qué ejercicio de la rutina se parece más a un nombre de Strong. Lo que dice el aparato pesa menos que el movimiento
const APA=new Set(["machine","cable","dumbbell","barbell","smith","plate","loaded","single","arm","seated","standing","weighted","assisted","iso","lateral2"]),VAC=new Set(["with","the","and","for","from","style","grip"]);
const raiz=t=>new Set(norm(t).replace(/\bflye?s?\b/g,"fly").replace(/pull ?downs?/g,"pulldown").replace(/pull ?ups?/g,"pullup").replace(/push ?ups?/g,"pushup").replace(/triceps?/g,"tricep").replace(/biceps?/g,"bicep").split(" ").filter(w=>w.length>1&&!VAC.has(w)).map(w=>w.length>4?w.replace(/s$/,""):w));
function parecido(s,L){const a=raiz(s),p=w=>APA.has(w)?.35:1,R=L.map(n=>{const b=raiz(n);let c=0,t=0;for(const w of new Set([...a,...b])){t+=p(w);if(a.has(w)&&b.has(w))c+=p(w)}return[c/t,n]}).sort((x,y)=>y[0]-x[0]);return R[0]&&R[0][0]>=.3&&(!R[1]||R[0][0]>R[1][0]+.04)?R[0][1]:null}
const EXN=WEB?new Map([...EJN.values()].map(e=>[norm(e.n),e.n])):new Map();
// Resuelve cada nombre: lo que elegiste ahora, lo que ya habías enlazado o el nombre exacto. Lo dudoso se pregunta una sola vez
function enlaza(s){const D=s.d?RUT[s.d-1].ej.map(nomE):[],R=s.ej.map(x=>{const k=norm(x.s),v=st.en[k]!==undefined?st.en[k]:ENLACE.conocido(x.s)??EXN.get(k)??null;return{x,k,v,fijo:st.en[k]!==undefined}}),ya=new Set(R.filter(r=>r.v&&D.includes(r.v)).map(r=>r.v));
 for(const r of R)if(!r.fijo&&(r.v===null||r.v&&D.length&&!D.includes(r.v))){const q=parecido(r.x.s,D.filter(n=>!ya.has(n)));if(r.v===null){if(q){r.sug=q;r.v=q;ya.add(q)}else r.falta=true}else if(q)r.pide=q}
 return R}
const opEj=(d,v)=>{const D=d?[...new Set(RUT[d-1].ej.map(nomE))]:[],M=new Map();for(const e of EJN.values())if(!D.includes(e.n))(M.get(e.m)||M.set(e.m,[]).get(e.m)).push(e.n);const o=n=>`<option value="${esc(n)}"${n===v?" selected":""}>${esc(n)}</option>`;
 return`<option value="?"${v===null?" selected":""}>Elige uno</option>${D.length?`<optgroup label="${esc(RUT[d-1].n)}">${D.map(o).join("")}</optgroup>`:""}${[...M].sort((a,b)=>a[0].localeCompare(b[0],"es")).map(([m,L])=>`<optgroup label="${esc(m)}">${L.sort().map(o).join("")}</optgroup>`).join("")}<option value=""${v===""?" selected":""}>No está en la lista</option>`};
const filaEn=(r,d)=>{const q=r.sug||r.falta||r.fijo;return`<div class="enl"><b>${esc(r.x.s)}</b>${r.x.sets.length?`<small>${series(r.x)}${r.x.fix?" (corregido a lb)":""}</small>`:""}${r.x.sets.length?(h=>h?`<small class="rojo2">Revísalo: sueles hacer ${pcz(h)}. Si lo guardas así, no lo comparo.</small>`:"")(ENLACE.habitual({s:r.x.s,...(r.v!==null?{e:r.v}:{}),sets:r.x.sets})):""}${q?`<label>${r.falta?"¿Cuál ejercicio es?":r.sug?"Creo que es este. Revísalo":"Lo guardo como"}<select data-en="${esc(r.k)}">${opEj(d,r.v)}</select></label>`:`<small>${r.v&&norm(r.v)!==r.k?`Lo guardo como ${esc(r.v)}. `:r.v===""?"Lo guardo con ese nombre. ":""}<button class="liga2" data-cam="${esc(r.k)}">Cambiar</button></small>`}${r.pide?`<small>Tu rutina pide ${esc(r.pide)}. <button class="liga2" data-es="${esc(r.k)}" data-n="${esc(r.pide)}">Es ese</button></small>`:""}</div>`};
function revisa(t){if(typeof t!=="string")t=$("txt").value;const b=$("prev-s");st.en={};st.imp=[];if(!t.trim()){b.innerHTML="";return}
 st.imp=leeStrong(t,{desde:$("desde").value,uni:$("uni").value,fix:$("fix").checked,fecha:st.fecha});
 if(!st.imp.length){b.innerHTML=`<p class="aviso">No encontré entrenamientos de Strong ahí. El texto debe traer líneas como «Serie 1: 260 lb × 8»; el archivo debe ser el CSV que exporta Strong.</p>`;return}
 previa()}
function previa(){const b=$("prev-s"),n=st.imp.length,uno=n<=2,ok=WEB?st.imp:st.imp.filter(s=>s.d);let caja;
 if(!WEB)caja=st.imp.map(s=>`<div class="aviso"><h3>${s.d?RUT[s.d-1].n:esc(s.nombre)} · ${corta(s.fecha)}</h3>${s.d?"":"<p>No coincide con tus cinco rutinas, así que no se guarda.</p>"}<p>${uno?s.ej.map(x=>`${esc(x.s)}: ${series(x)}${x.fix?" <b>(corregido a lb)</b>":""}`).join("<br>"):s.ej.reduce((a,e)=>a+e.sets.length,0)+" series en "+s.ej.length+" ejercicios"}</p></div>`).join("");
 else if(uno)caja=st.imp.map((s,i)=>`<div class="aviso"><h3>${corta(s.fecha)}</h3><label>Día de tu rutina<select data-dia="${i}">${RUT.map(r=>`<option value="${r.d}"${r.d===s.d?" selected":""}>${esc(r.n)}</option>`).join("")}<option value="0"${s.d?"":" selected"}>Otro: ${esc(s.nombre)}</option></select></label>${enlaza(s).map(r=>filaEn(r,s.d)).join("")}</div>`).join("");
 else{const M=new Map();for(const s of st.imp)for(const r of enlaza(s))if(r.sug||r.falta||r.fijo){const q=M.get(r.k);if(q)q.c++;else M.set(r.k,{...r,x:{s:r.x.s,sets:[]},c:1,d:s.d})}const L=[...M.values()].sort((a,b)=>b.c-a.c).slice(0,20),o=st.imp.filter(s=>!s.d).length;
  caja=(L.length?`<div class="aviso"><h3>Enlaza estos nombres una sola vez</h3>${L.map(r=>filaEn(r,r.d)).join("")}</div>`:"")+(o?`<p class="aviso">${o===1?"1 sesión no es":o+" sesiones no son"} de tu rutina en uso. ${o===1?"La guardo":"Las guardo"} con el nombre que ${o===1?"traía":"traían"}.</p>`:"")+st.imp.slice(0,40).map(s=>`<div class="aviso"><b>${esc(s.d?RUT[s.d-1].n:s.nombre)} · ${corta(s.fecha)}</b><br>${s.ej.reduce((a,e)=>a+e.sets.length,0)} series en ${s.ej.length} ejercicios</div>`).join("")}
 b.innerHTML=(ok.length?`<p style="margin-top:12px;font-weight:600">Encontré ${ok.length} ${ok.length===1?"sesión":"sesiones"}</p>${WEB?"":'<button class="pri ancho" id="g-env" style="margin-top:8px">Guardar y enviar</button><button class="ancho" id="g" style="margin-top:8px">Solo guardar</button>'}`:"")+caja+(WEB?'<button class="pri ancho" id="g" style="margin-top:10px">Guardar</button>':"")}
// Si ya guardaste ese mismo entrenamiento con otro nombre, se corrige ahí: pegarlo dos veces no cuenta doble
const firma=x=>norm(nomE(x))+":"+x.sets.map(z=>(z.w||0)+"x"+z.r).join(",");
const gemela=(s,n)=>{const A=new Set(enlaza(s).map(r=>firma({s:r.x.s,...(r.v!==null?{e:r.v}:{}),sets:r.x.sets}))),L=Object.entries(st.S).filter(([,o])=>o.fecha===s.fecha&&!o.borrada&&o.ej.length);if(L.some(([,o])=>norm(nomS(o))===norm(n)))return null;const g=L.find(([,o])=>o.ej.filter(x=>A.has(firma(x))).length>=Math.max(1,Math.ceil(A.size*.7)));return g?g[0]:null};
function importa(){const v=[];for(const s of st.imp){if(!WEB&&!s.d)continue;const n=s.d?RUT[s.d-1].n:String(s.nombre||"Entrenamiento").slice(0,40),id=WEB&&gemela(s,n)||claveS(st.S,s.fecha,n,s.d||1);if(!id)continue;const a=st.S[id],ant=a&&!a.borrada?a.ej:[],R=WEB?enlaza(s):null;
  const ej=s.ej.map((x,i)=>{const y={s:x.s,...(R&&R[i].v!==null?{e:R[i].v}:{}),sets:x.sets},q=ant.find(z=>mismo(y,z));y.rir=x.rir??(q||{}).rir??null;return y});
  // Strong manda en lo que trae; se conserva el RIR y los ejercicios que solo se anotaron aquí.
  guarda("sesiones/"+id,{fecha:s.fecha,d:+id.split("_")[1],n,ej:[...ej,...ant.filter(y=>!ej.some(x=>mismo(x,y)))],sync:false});v.push({id,fecha:s.fecha,d:s.d})}
 st.imp=[];st.en={};$("txt").value="";$("csv").value="";$("prev-s").innerHTML="";abrePega(false);if(!v.length)return;for(const x of v)if(x.d)fijaRut(x.fecha,x.d);st.fecha=v[0].fecha;st.dsel=v[0].d||100;st.sid=v[0].id;st.ed=null;pinta();aviso(v.length===1?"Sesión guardada":`${v.length} sesiones guardadas, ${(F=>F[0]===F.at(-1)?"del "+corta(F[0]):`del ${corta(F[0])} al ${corta(F.at(-1))}`)(v.map(x=>x.fecha).sort())}. Ya cuentan en Progreso.`,v.length===1?4000:9000);if(v.length===1&&st.S[v[0].id].ej.length)cierraSes(st.S[v[0].id])}
$("prev-s").addEventListener("change",e=>{const x=e.target.dataset;if(x.en!==undefined){if(e.target.value==="?")delete st.en[x.en];else st.en[x.en]=e.target.value;previa()}if(x.dia!==undefined){st.imp[+x.dia].d=+e.target.value;previa()}});
$("prev-s").addEventListener("click",e=>{const z=e.target.closest("[data-es]");if(z){st.en[z.dataset.es]=z.dataset.n;return previa()}const b=e.target.closest("[data-cam]");if(!b)return;const k=b.dataset.cam;let v="";for(const s of st.imp)for(const r of enlaza(s))if(r.k===k)v=r.v??"";st.en[k]=v;previa();const q=[...document.querySelectorAll("#prev-s [data-en]")].find(q=>q.dataset.en===k);q&&q.focus()});

/* ---------- Google Sheets ---------- */
const GS="Google Sheets",REG="'Registro'",DIA="'Diario'";
const saca=r=>{let p=r&&r.payload;if(typeof p==="string")try{p=JSON.parse(p)}catch{p=null}if(p&&!p.values&&!p.range&&p.content)p=p.content;if(!p||!(p.values||p.range))throw{code:"lectura"};return p.values||[]};
const lee=async rg=>saca(await st.mcp.callTool(GS,"get_values",{spreadsheetId:SHEET,range:rg}));
const pon=(rg,v)=>st.mcp.callTool(GS,"update_values",{spreadsheetId:SHEET,range:rg,values:v});
const fHoja=t=>{const m=String(t||"").match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);return m?(m[3].length===2?"20"+m[3]:m[3])+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0"):String(t||"").slice(0,10)};
const ERR={needs_reauth:"Google Sheets pide que vuelvas a conectarlo en los conectores de Claude.",server_not_connected:"Conecta Google Sheets en los conectores de Claude y vuelve a intentar.",approval_required:"No se envió: falta tu permiso para escribir en Google Sheets.",not_granted:"No se envió: falta tu permiso para usar Google Sheets.",blocked_by_policy:"Tu cuenta no permite que esta página use Google Sheets."};
// Envío automático: 6 s después del último cambio hecho aquí. Si algo falla, se detiene y aparece el botón.
let tp;function programa(ms){clearTimeout(tp);tp=setTimeout(()=>{if(!st.auto||!st.listo||!st.mcp||document.hidden)return;if(st.env)return programa(3000);envia(true)},ms)}
async function envia(solo){if(st.env)return;if(!st.mcp){aviso("Google Sheets no está disponible en esta vista. Abre el artefacto en claude.ai.");return}
 if(!solo)st.msg="Enviando al documento…";st.env=true;cab();
 try{const[dd,ss]=pend();if(!dd.length&&!ss.length){st.env=false;return cab()}
  if(ss.length){const F=await lee(REG+"!A8:M1507"),fila=new Map();let fin=0;F.forEach((r,i)=>{if(r.slice(0,3).some(Boolean))fin=i+1;if(String(r[12]||"").startsWith("app "))fila.set(r[12],i+8)});
   const nuevas=[];
   for(const[id,s]of ss){const V=s.borrada?[]:filasSesion(id,s),K=new Set(V.map(v=>v[12]));
    for(const[k,n]of fila)if(k.startsWith("app "+id+"_")&&!K.has(k))await pon(`${REG}!A${n}:M${n}`,[Array(13).fill("")]);
    for(const v of V){const n=fila.get(v[12]);if(n)await pon(`${REG}!A${n}:M${n}`,[v]);else nuevas.push(v)}}
   if(nuevas.length){const a=fin+8;if(a+nuevas.length>1508)throw{code:"lleno"};await pon(`${REG}!A${a}:M${a+nuevas.length-1}`,nuevas)}}
  if(dd.length){const F=await lee(DIA+"!A6:A405"),fila=new Map();let fin=0;F.forEach((r,i)=>{if(r[0]){fin=i+1;fila.set(fHoja(r[0]),i+6)}});
   const nuevas=[];for(const[f,d]of dd.sort((a,b)=>a[0]<b[0]?-1:1)){const v=filaDia(f,d),n=fila.get(f);if(n)await ponDia(n,[v]);else nuevas.push(v)}
   if(nuevas.length){const a=fin+6;if(a+nuevas.length>406)throw{code:"lleno"};await ponDia(a,nuevas)}}
  for(const[c,L,O]of[["dias",dd,st.D],["sesiones",ss,st.S]])for(const[id,x]of L)if(O[id]===x)guarda(c+"/"+id,{...x,sync:true});
  st.env=false;st.auto=true;aviso("Guardado en tu documento",3000)
 }catch(e){st.env=false;st.auto=false;aviso(e.code==="lectura"?"No pude leer el documento, así que no escribí nada en él.":e.code==="lleno"?"La pestaña del documento ya no tiene filas libres.":ERR[e.code]||"No se completó el envío. Intenta de nuevo: no se duplica nada.")}
 if(tecleando())cab();else pinta()}
const ponDia=async(a,V)=>{const z=a+V.length-1;await pon(`${DIA}!A${a}:B${z}`,V.map(v=>v[0]));await pon(`${DIA}!D${a}:I${z}`,V.map(v=>v[1]))};
let td,ts,tm;function aviso(t,ms=9000){st.msg=t;cab();clearTimeout(tm);tm=setTimeout(()=>{st.msg="";cab()},ms)}

/* ---------- progreso ---------- */
// Detalles abiertos de Progreso y de Más. Al entrar, ninguno: lo importante ya está a la vista
const pl={};
function pliega(){for(const b of document.querySelectorAll("[data-pl]")){const v=!!pl[b.dataset.pl];b.setAttribute("aria-expanded",v);if(b.dataset.t)b.textContent=v?"Ocultar":b.dataset.t;$("g-"+b.dataset.pl).hidden=!v}}
function abreSec(k,v=true){pl[k]=v;pliega()}
$("pan").addEventListener("click",e=>{const b=e.target.closest("[data-pl]");if(b)abreSec(b.dataset.pl,!pl[b.dataset.pl])});
// El plan arranca en tu primer pesaje y se queda fijo; solo cambia si cambias tus calorías o tu meta en Nutrición
function rutaDe(f,w){let o=(REGISTRO_WEB.lee().ajustes||{}).ruta;if(!o||o.f!==f||o.w!==w){o=PLANPESO.parte(f,w);if(!o)return null;if(st.db)st.db.doc("ajustes/ruta").set(o).catch(()=>{})}return PLANPESO.ruta(o)}
// Plan contra tu promedio, semana por semana. Si ya hay pesajes, el plan se lee en esos mismos días; si no, a media semana
function tablaRuta(Q,P,A,C7,Vd){const h=hoy(),l0=lunes(P[0][0]),lh=lunes(h),M=new Map(A.map(x=>[x[0],x]));let L=[];for(let l=l0;l<=add(lh,28);l=add(l,7))L.push(l);L=L.slice(-7);
 const plan=l=>{const V=P.filter(x=>lunes(x[0])===l);return V.length?V.reduce((a,[f])=>a+Q.en(f),0)/V.length:Q.en(add(l,3))},d=r1(r1(C7.real)-r1(C7.plan)),listo=(mk(h)-mk(P[0][0]))/864e5>=7&&C7.n>=2,baja=Q.sem<0,x=Math.abs(d)<.5?"Vas sobre la línea de tu plan.":`Estás ${n1(Math.abs(d))} kg ${d>0?"arriba":"abajo"} de la línea de tu plan, que es una estimación.`;
 // La conclusión es la misma que da Nutrición. Aquí solo se agrega qué tan lejos vas de la línea del plan
 $("w-v").innerHTML+=`<p style="margin-top:12px">${Vd?`<b>${esc(Vd.t)}.</b> ${esc(Vd.x)} `:""}${listo?x:`Tu plan empieza en ${n1(P[0][1].peso)} kg y ${baja?"baja":"sube"} unos ${n1(Math.abs(Q.sem))} kg por semana. En una semana te digo si vas al día.`}${Q.meta&&Q.fin&&(!listo||Math.abs(d)<.5)?` Con él llegarías a ${n1(Q.meta)} kg hacia ${ML[mk(Q.fin).getMonth()]} de ${mk(Q.fin).getFullYear()}.`:""}</p>`+VERSUG;return`<table class="ruta"><thead><tr><th>Semana del</th><th>Plan</th><th>Real</th><th>Diferencia</th></tr></thead><tbody>${L.map(l=>{const m=M.get(l);return`<tr${l===lh?' class="hoy"':""}><td>${mk(l).getDate()} ${MS[mk(l).getMonth()]}${l===lh?" (esta)":""}</td><td>${plan(l).toFixed(1)} kg</td><td>${m?`${r1(m[1]).toFixed(1)} kg`:"–"}</td><td>${m?(x=>(x>0?"+":x<0?"−":"")+Math.abs(x).toFixed(1))(r1(r1(m[1])-Number(plan(l).toFixed(1)))):"–"}</td></tr>`}).join("")}</tbody></table><small>Es una estimación: tu gasto real puede ser distinto. Los primeros días cambia sobre todo el agua.</small>`}
const VERSUG='<a class="btn" href="../nutricion/#sugiero" style="margin-top:12px">Ver qué sugiero</a>';
function pintaProg(){for(const b of document.querySelectorAll("[data-vp]")){const v=!!st.vp[b.dataset.vp];b.setAttribute("aria-expanded",v);$("x-"+b.dataset.vp).hidden=!v}ponTodo();pliega();pintaSemana();pintaResumen();pintaMes();const P=Object.entries(st.D).filter(([f,d])=>d.peso&&f>=ENLACE.inicio).sort((a,b)=>a[0]<b[0]?-1:1),W=new Map();for(const[f,d]of P){const l=lunes(f);(W.get(l)||W.set(l,[]).get(l)).push(d.peso)}
 const A=[...W].map(([l,v])=>[l,v.reduce((a,b)=>a+b)/v.length,v.length]),h=hoy(),Vd=P.length?PLANPESO.veredicto(h):null,U7=(L=>L.length?L:P.slice(-1))(P.filter(x=>x[0]>add(h,-7))),
  // Tu peso es el promedio de tus últimos 7 días, el mismo número que en Comida
  pes=P.length?r1(U7.reduce((a,x)=>a+x[1].peso,0)/U7.length):null,d7=Object.entries(st.D).filter(([f])=>f>add(h,-7)&&f<=h&&f>=ENLACE.inicio).map(x=>x[1]);
 const z7=d7.map(d=>d.sueno).filter(x=>x!=null),zv=z7.length?z7.reduce((a,b)=>a+b)/z7.length:null,P7=prom7(h),q=promPasos(Object.entries(st.D).filter(([f])=>f>add(h,-8)&&f<=h&&f>=ENLACE.inicio).map(([f,d])=>[f,d.pasos]),h),nuevo=add(ENLACE.inicio,6)>h,mt=metas(),rit=Vd&&Vd.sem!=null?r1(Vd.sem):null;
 const cel=(k,t,v,x)=>`<div data-k="${k}"><small>${t}</small><span class="num">${v}</span>${x?`<small>${x}</small>`:""}</div>`,gr=L=>`<div class="gc" style="--n:${L.length}">${L.join("")}</div>`,mg=(v,u)=>v?"meta "+n1(v)+u:"";
 // Comida
 $("p-com").textContent="Últimos 7 días";$("com").innerHTML=gr([cel("kcal","kcal",P7("kcal")==null?"–":n1(P7("kcal")),mg(mt.kcal,"")),...MAC.map(c=>cel(c,NM[c],P7(c)==null?"–":P7(c)+"<small style=\"display:inline\"> g</small>",mg(mt[c]," g")))])+rangoBar("com",[14,31,92,0])+barras("kcal",rangoDe("com",[14,31,92,0]),f=>valor(f,"kcal"),mt.kcal,{t:"Calorías por día",u:" kcal",tope:1.05,sinHoy:true})+`<p class="mut pie-g">${nuevo?"Tu registro empezó el "+corta(ENLACE.inicio).slice(4)+". ":""}El promedio no cuenta hoy, porque el día sigue en curso.</p>`;
 $("t-com").innerHTML=P7("kcal")==null?"<b>Sin datos</b>":`<b>${n1(P7("kcal"))}</b>${mt.kcal?` de ${n1(mt.kcal)}`:""} kcal${P7("p")==null?"":` · proteína ${P7("p")}${mt.p?" de "+mt.p:""} g`}`;
 $("t-act").innerHTML=q||zv!=null?[q&&`<b>${n1(Math.round(q.v))} pasos</b>`,zv!=null&&`${horas(zv)} de sueño`].filter(Boolean).join(" · "):"<b>Sin datos</b>";
 $("t-peso").innerHTML=P.length?`<b>${n1(pes)} kg</b>${rit!==null?` · ${rit?(rit>0?"+":"−")+n1(Math.abs(rit))+" kg por semana":"estable"}`:P.length===1?" · tu primer pesaje":` · ${P.length} pesajes`}`:"<b>Sin pesajes</b>";
 // Pasos y sueño
 $("p-act").textContent="Últimos 7 días";$("act").innerHTML=gr([cel("pasos","Pasos",q?n1(Math.round(q.v)):"–",mg(st.M.pasos,"")),cel("sueno","Sueño",zv==null?"–":horas(zv),"por noche")])+rangoBar("act",[14,31,92,0])+barras("pasos",rangoDe("act",[14,31,92,0]),f=>valor(f,"pasos"),st.M.pasos,{t:"Pasos por día",u:" pasos",min:1,sinHoy:true})+barras("sueno",rangoDe("act",[14,31,92,0]),f=>valor(f,"sueno"),7,{t:"Sueño por noche",u:" h",min:1,fmt:horas,lin:"7 h"});
 const MP=WEB?REGISTRO_WEB.pesoMeta():null,Q=WEB&&P.length?rutaDe(P[0][0],P[0][1].peso):null;$("p-peso").textContent=MP?"Meta "+n1(MP)+" kg":"";
 {const p0=P.length?P[0][1].peso:null,cam=Vd&&Vd.cam,he=cam?cam.hecho:p0-pes,tot=cam?cam.hecho+cam.falta:p0-MP,va=MP&&p0&&tot?he/tot:null;$("w-g").innerHTML=P.length?`<b class="num">${n1(pes)}<small style="display:inline;font-size:17px;letter-spacing:0"> kg</small></b>${rit!==null?`<em class="oro">${rit?(rit>0?"+":"−")+n1(Math.abs(rit))+" kg por semana":"Estable"}</em>`:""}`:"";
 $("w-v").innerHTML=va!==null&&P.length>1?`<div style="height:14px"></div>${barra(Math.max(0,va),1)}<small style="margin-top:6px">${va>0?`Llevas ${n1(r1(Math.abs(he)))} de ${n1(r1(Math.abs(tot)))} kg hacia tu meta.`:`Te faltan ${n1(r1(Math.abs(pes-MP)))} kg para tu meta.`}</small>`:""}const sv=$("chart");sv.style.display=P.length>1||Q?"":"none";const dd=(a,b)=>Math.round((mk(b)-mk(a))/864e5),pf=P.length?P[0][0]:"",uf=P.length?P.at(-1)[0]:"",mdd=v=>v.reduce((a,b)=>a+b,0)/v.length;
 // Tendencia: promedio de 7 días centrado en cada pesaje, para que no se atrase cuando vas bajando. En las orillas la ventana se hace más chica
 const TR=P.map(([f])=>{const m=Math.min(3,dd(pf,f),dd(f,uf));return[f,mdd(P.filter(x=>Math.abs(dd(f,x[0]))<=m).map(x=>x[1].peso))]});
 // Real contra plan: tus últimos 7 días y el plan en esos mismos días
 const C7=P.length?{n:U7.length,real:mdd(U7.map(x=>x[1].peso)),plan:Q?mdd(U7.map(x=>Q.en(x[0]))):null}:null;
 $("w-r").innerHTML=P.length>1?rangoBar("peso",[31,92,0]):"";$("leg").hidden=!P.length;$("leg").innerHTML=P.length?`<span><svg viewBox="0 0 34 14" aria-hidden="true"><path d="M1 7h32" stroke="var(--oro)" stroke-width="4"/><circle cx="17" cy="7" r="5" fill="var(--card)" stroke="var(--oro)" stroke-width="2.5"/></svg>Real <b>${n1(r1(C7.real))} kg</b></span>`+(Q?`<span><svg viewBox="0 0 34 14" aria-hidden="true"><path d="M3 7h28" stroke="var(--gr)" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/></svg>Plan <b>${n1(r1(C7.plan))} kg</b></span>`:"")+`<small>${C7.n>1?"Promedio de tus últimos 7 días, al "+corta(uf):"Tu pesaje del "+corta(uf)}</small>`:"";
 $("chn").textContent=P.length>1||Q?`Cada punto es un pesaje. La línea dorada es tu tendencia real: suaviza los pesajes de cada semana.${P.length<2?" Aparece desde tu segundo pesaje.":""}${Q?" La gris punteada es tu plan.":""} Decide con dos o tres semanas de tendencia, no con un solo día.`:P.length?"Escribe tus datos en Más para ver cuánto deberías pesar cada semana.":"La gráfica aparece con tu primer pesaje.";
 if((P.length>1||Q)&&sv.clientWidth){const rgp=rangoDe("peso",[31,92,0]),w=sv.clientWidth,H=220,corte=rgp?add(h,1-rgp):"",f0=corte>P[0][0]?corte:P[0][0],f1=corte>P[0][0]?add(h,Q?7:0):[Q?add(f0,28):add(f0,14),add(P.at(-1)[0],Q?14:0)].sort().at(-1),PV=P.filter(x=>x[0]>=f0),TV=TR.filter(x=>x[0]>=f0),t0=+mk(f0),t1=+mk(f1),R=[];if(Q){for(let f=f0;f<f1;f=add(f,7))R.push([f,Q.en(f)]);R.push([f1,Q.en(f1)])}
  const arr=!Q||P.length<2?true:TR.at(-1)[1]<=Q.en(uf),v=[...PV.map(x=>x[1].peso),...R.map(x=>x[1])],lo=Math.floor(Math.min(...v)-(arr?.3:(Math.max(...v)-Math.min(...v))*.16)),hi=Math.ceil(Math.max(...v)+.3),X=f=>44+(+mk(f)-t0)/(t1-t0)*(w-60),Y=q=>12+(hi-q)/(hi-lo)*(H-44),paso=Math.max(1,Math.ceil((hi-lo)/4));let g="";
  for(let q=lo;q<=hi;q+=paso)g+=`<line x1="44" x2="${w}" y1="${Y(q)}" y2="${Y(q)}" stroke="var(--line)"/><text x="0" y="${Y(q)+5}">${q} kg</text>`;
  if(Q){const u=R.at(-1)[1];g+=`<polyline id="l-plan" fill="none" stroke="var(--gr)" stroke-width="3.5" stroke-dasharray="8 7" stroke-linecap="round" points="${R.map(([f,q])=>X(f)+","+Y(q)).join(" ")}"/><text x="${w-4}" y="${arr?Math.min(Y(u),Y(Q.en(iso(new Date(t0+(w-104-44)/(w-60)*(t1-t0))))))-12:Math.max(Y(u),Y(Q.en(iso(new Date(t0+(w-104-44)/(w-60)*(t1-t0))))))+22}" text-anchor="end" style="fill:var(--ink);font-weight:600">Plan ${n1(u)} kg</text>`}
  const mu=PV.length>14;
  g+=`<polyline id="l-real" fill="none" stroke="var(--oro)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" points="${TV.map(([f,m])=>X(f)+","+Y(m)).join(" ")}"/>`+PV.map(([f,d])=>`<circle cx="${X(f)}" cy="${Y(d.peso)}" ${mu?`r="3" fill="var(--oro)" fill-opacity=".45"`:`r="5" fill="var(--card)" stroke="var(--oro)" stroke-width="2.5"`}/>`).join("")+`<text x="44" y="${H-4}">${corta(f0)}</text><text x="${w-4}" y="${H-4}" text-anchor="end">${corta(f1)}</text>`;sv.innerHTML=g;sv.dataset.lupa="peso";sv.dataset.w=w;LUPAS.peso=PV.map(([f,d],i)=>({x:X(f),y:Y(d.peso),a:12,b:H-32,t:`${corta(f)}: ${n1(d.peso)} kg, tendencia ${n1(r1(TV[i][1]))}`}))}
 if($("ruta"))$("ruta").innerHTML=Q?tablaRuta(Q,P,A,C7,Vd):"";
 if(!P.length)$("w-v").innerHTML='<p class="mut">Anota tu peso en Hoy y aquí verás tu avance.</p>';else if(!Q)$("w-v").innerHTML+=(Vd?`<p style="margin-top:12px"><b>${esc(Vd.t)}.</b> ${esc(Vd.x)}</p>`:"")+VERSUG;
 pintaLista(h);pintaFza(h)}
// Las gráficas se dibujan al ancho real de la pantalla, así sus textos no se encogen
const anchoP=()=>Math.max(220,Math.min(646,$("v-prog").clientWidth-32-34));
/* ---------- resumen de cada semana ---------- */
function datosS(l){const h=hoy(),F=Array.from({length:7},(_,i)=>add(l,i)),cur=F[6]>=h,ok=f=>f>=ENLACE.inicio&&f<=h,med=(c,G)=>{const v=G.filter(ok).map(f=>valor(f,c)).filter(x=>x!=null);return v.length?{v:v.reduce((a,b)=>+a+ +b)/v.length,n:v.length}:null},G=F.filter(f=>f<h),S=ses().filter(s=>s.fecha>=l&&s.fecha<=F[6]&&s.ej.length),previa=F[6]<ENLACE.inicio,[wP,cP]=planEn(F[6]),ne=F[6]<MI+"-01"?0:wP.length,Pl=cur?REGISTRO_WEB.plan():cP&&!previa?{d:cP}:null,K=F.flatMap(cardioDe),m=metas();
 return{l,F,cur,previa,m,ne,peso:med("peso",F),antes:med("peso",F.map(f=>add(f,-7))),com:med("kcal",G),pr:med("p",G),pasos:promPasos(F.filter(ok).map(f=>[f,valor(f,"pasos")]),h),sueno:med("sueno",F),S,fz:fuerzaS(l),se:S.reduce((a,s)=>a+s.ej.reduce((b,x)=>b+x.sets.length,0),0),R:S.flatMap(records).sort((a,b)=>b.p-a.p),K,Pl,dias:G.filter(ok).length}}
// Qué ajustar sale de tus propios números contra tus metas; no inventa causas
function ajustes(x){const L=[],{m}=x;if(x.com&&m.kcal){const d=Math.round(x.com.v-m.kcal);if(d>m.kcal*.05)L.push(`Comiste ${n1(d)} kcal al día arriba de tu meta.`);else if(d<-m.kcal*.12)L.push(`Comiste ${n1(-d)} kcal al día abajo de tu meta.`)}
 if(x.pr&&m.p&&x.pr.v<m.p*.9)L.push(`Te faltaron ${n1(Math.round(m.p-x.pr.v))} g de proteína al día.`);if(x.sueno&&x.sueno.n>=3&&x.sueno.v<7)L.push(`Dormiste ${horas(x.sueno.v)} por noche. Busca 7 h o más.`);if(x.pasos&&st.M.pasos&&x.pasos.v<st.M.pasos*.9)L.push(`Caminaste ${n1(Math.round(st.M.pasos-x.pasos.v))} pasos al día menos que tu meta.`);
 if(!x.cur&&!x.previa){const f=x.ne-x.fz;if(f>0)L.push(`Faltaron ${f} de ${x.ne} entrenamientos.`.replace("Faltaron 1","Faltó 1"));const q=x.dias-(x.com?x.com.n:0);if(q>1)L.push(`No anotaste la comida ${q} días.`)}return L}
const deN=(n,t)=>t?`${n} de ${t} entrenamientos`:cs(n,"entrenamiento","entrenamientos");
// Cuántas veces hiciste cada rutina: «Pull 3, Cuads 2»
const cuales=S=>{const M=new Map();for(const s of S){const n=nomS(s);M.set(n,(M.get(n)||0)+1)}const o=n=>{const r=RUT.find(r=>norm(r.n)===norm(n));return r?r.d:99};return[...M].sort((a,b)=>o(a[0])-o(b[0])).map(([n,k])=>esc(n)+(k>1||S.length>5?" "+k:"")).join(", ")};
function pintaResumen(){const h=hoy(),lh=lunes(h),l0=lunes(ENLACE.primera());if(!st.sm||st.sm>lh)st.sm=lh;if(st.sm<l0)st.sm=l0;const x=datosS(st.sm),GE={Peso:"ama",Comida:"esm",Entrenamientos:"zaf",Cardio:"tur",Pasos:"tur",Sueño:"tur"},li=(t,v,s,b="")=>`<li data-g="${GE[t]||"oro"}"><span><i class="pt"></i>${t}</span><span>${v}</span>${s?`<small>${s}</small>`:""}${b}</li>`,B=document.querySelectorAll("[data-sm]");B[0].disabled=st.sm<=l0;B[1].disabled=st.sm>=lh;
 if(!x.cur){try{if((localStorage.getItem(VISTA)||"")<st.sm)localStorage.setItem(VISTA,st.sm)}catch{}}
 $("p-sem").textContent=x.cur?"En curso":"Completa";$("sm-t").innerHTML=`<b>${rango(st.sm)}</b><small>${st.sm===lh?"Esta semana":st.sm===add(lh,-7)?"Semana pasada":""}</small>`;
 const dp=x.peso&&x.antes?r1(r1(x.peso.v)-r1(x.antes.v)):null,A=ajustes(x),hay=x.peso||x.com||x.S.length||x.pasos||x.sueno||x.K.length;
 $("t-sem").innerHTML=!hay?"<b>Sin datos todavía</b>":[`<b>${deN(x.fz,x.ne)}</b>`,x.com&&n1(Math.round(x.com.v))+" kcal al día",x.pasos&&n1(Math.round(x.pasos.v))+" pasos"].filter(Boolean).join(" · ");
 $("sm-c").innerHTML=!hay?'<p class="mut">Todavía no hay datos de esta semana.</p>':`<ul class="rs">${x.previa?"":li("Peso",x.peso?n1(r1(x.peso.v))+" kg":"–",x.peso?(dp===null?`${x.peso.n} ${x.peso.n===1?"pesaje":"pesajes"}`:dp?`${dp>0?"+":"−"}${n1(Math.abs(dp))} kg contra la semana anterior`:"Igual que la semana anterior"):"Sin pesajes")+li("Comida",x.com?n1(Math.round(x.com.v))+" kcal al día":"–",x.com?`${x.m.kcal?`Meta ${n1(x.m.kcal)}. `:""}${x.pr?`Proteína ${n1(Math.round(x.pr.v))}${x.m.p?" de "+x.m.p:""} g. `:""}${x.com.n} ${x.com.n===1?"día":"días"} con datos`:x.cur?"Se cuenta por días completos":"Sin comida anotada")}${li("Entrenamientos",x.ne?`${x.fz} de ${x.ne}`:String(x.fz),x.S.length?`${cuales(x.S)}. ${cs(x.se,"serie","series")}`:"",x.ne?barra(x.fz,x.ne):"")}${li("Cardio",x.Pl?`${x.K.length} de ${x.Pl.d}`:sesC(x.K.length),x.K.length?minC(x.K)+" min":"",x.Pl?barra(x.K.length,x.Pl.d):"")}${x.previa?"":li("Pasos",x.pasos?n1(Math.round(x.pasos.v))+" al día":"–",st.M.pasos?"Meta "+n1(st.M.pasos):"")+li("Sueño",x.sueno?horas(x.sueno.v)+" por noche":"–","")}</ul>${cajaRec(x.R)}<div class="aviso" style="margin-top:12px">${x.previa?`<b>Antes de tu registro</b><p style="margin-top:4px">Tu peso, comida, pasos y sueño se registran desde el ${f2(ENLACE.inicio)}. De esta semana cuentan tus entrenamientos.</p>`:`<b>${x.cur?"Hasta hoy":"Qué ajustar"}</b>${A.length?`<ul style="margin:6px 0 0;padding-left:18px">${A.map(a=>`<li>${a}</li>`).join("")}</ul>`:(B=>`<p style="margin-top:4px">${!B.length?"Faltan datos para comparar con tus metas.":(x.cur?"Vas bien en ":"Nada. Cumpliste en ")+(B.length>1?B.slice(0,-1).join(", ")+" y "+B.at(-1):B[0])+"."}</p>`)([x.com&&x.m.kcal&&"calorías",x.pr&&x.m.p&&"proteína",x.pasos&&st.M.pasos&&"pasos",x.sueno&&x.sueno.n>=3&&"sueño",!x.cur&&"entrenamientos"].filter(Boolean))}`}</div>`}
$("resumen").addEventListener("click",e=>{const b=e.target.closest("[data-sm]");if(!b||b.disabled)return;st.sm=add(st.sm,7*+b.dataset.sm);pintaResumen();pintaSemana()});
// Fuerza por ejercicio: tu mejor serie de cada sesión, desde la primera que guardaste. La comparación es la misma de Comida (ENLACE.compara)
const abF={};function pintaFza(h){const M=ENLACE.puntos(),pc=x=>x.z.w?`${n1(x.z.w)} lb × ${x.z.r}`:`${x.z.r} reps`;
 const G={baja:[],igual:[],sube:[],una:[],viejo:[]},RA=[];for(const{n,P}of M.values()){for(const p of P)if(p.raro==="lejos"&&p.f<=h)RA.push({n,p,m:P.filter(q=>!q.raro).at(-1)});const T=P.filter(p=>p.f<=h&&p.raro!=="lejos").map(p=>({...p,t:series({sets:p.sets})}));if(!T.length)continue;const q=ENLACE.compara(P,h),L=T.filter(p=>!p.raro);G[q.viejo?"viejo":q.c===null?"una":q.c>=.01?"sube":q.c<=-.03?"baja":"igual"].push({n,L,T,c:q.c,a:q.a,z:q.z})}
 const F=PLANPESO.fuerza(ENLACE.entrenos(h),h);$("p-fza").textContent=!M.size?"Sin datos":"Últimos 28 días";
 $("t-fza").innerHTML=!M.size?"<b>Sin entrenamientos</b>":F.n?((A,b)=>`<b>${A[0]}</b>${[...A.slice(1),!b&&"ninguno baja"].filter(Boolean).map(x=>" · "+x).join("")}`)([G.sube.length&&`${G.sube.length} ${G.sube.length===1?"sube":"suben"}`,G.igual.length&&`${G.igual.length} ${G.igual.length===1?"sigue":"siguen"} igual`,G.baja.length&&`${G.baja.length} ${G.baja.length===1?"baja":"bajan"}`].filter(Boolean),G.baja.length):`<b>${M.size} ${M.size===1?"ejercicio":"ejercicios"}</b> · falta repetirlos otra semana`;
 const linea=(L,w,a,m)=>{const t0=+mk(L[0].f),t1=+mk(L.at(-1).f)||t0,V=L.map(x=>x.e),lo=Math.min(...V),hi=Math.max(...V),X=x=>m+(t1>t0?(+mk(x.f)-t0)/(t1-t0):.5)*(w-2*m),Y=x=>m+(hi>lo?(hi-x.e)/(hi-lo):.5)*(a-2*m);return L.map(x=>[X(x),Y(x)])};
 const mini=L=>{const P=linea(L,64,26,4);return`<svg class="fz" viewBox="0 0 64 26" aria-hidden="true"><polyline points="${P.map(p=>p.map(r1).join(",")).join(" ")}" fill="none" stroke="var(--oro)" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${r1(P.at(-1)[0])}" cy="${r1(P.at(-1)[1])}" r="3.500" fill="var(--oro)"/></svg>`};
 const graf=(n,L)=>{const AW=anchoP(),P=linea(L,AW,96,12),u=L[0].z.w?" lb":" reps",v=x=>n1(Math.round(x.e))+u;LUPAS["f:"+n]=L.map((x,i)=>({x:P[i][0],y:P[i][1],a:8,b:100,t:`${corta(x.f)}: ${pc(x)}`}));return`<svg class="fg" data-lupa="f:${esc(n)}" data-w="${AW}" viewBox="0 0 ${AW} 132" role="img" aria-label="${esc(n)}: de ${v(L[0])} a ${v(L.at(-1))}"><path d="M12 100H${AW-12}" stroke="var(--line)"/><polyline points="${P.map(p=>p.map(r1).join(",")).join(" ")}" fill="none" stroke="var(--oro)" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/>${P.map(p=>`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="4.500" fill="var(--card)" stroke="var(--oro)" stroke-width="2.500"/>`).join("")}<text x="12" y="122">${corta(L[0].f)}: ${v(L[0])}</text><text x="${AW-12}" y="122" text-anchor="end">${corta(L.at(-1).f)}: ${v(L.at(-1))}</text></svg>`};
 const fila=({n,L,T,c,a,z})=>`<details class="se fe" data-g="${esc(n)}" ${abF[n]?"open":""}><summary><b>${esc(n)}${c!==null?`<small>${pc(a)} → ${pc(z)}</small>`:""}</b>${L.length>1?mini(L):""}<span class="${c>=.01?"sube":c!==null&&c<=-.03?"baja":""}">${c===null?pc(L.at(-1)):c>=.005||c<=-.005?(c>0?"+":"−")+Math.round(Math.abs(c)*100)+"%":"igual"}</span></summary>${c!==null?`<small>Del ${f2(a.f)} al ${f2(z.f)}. ${L[0].z.w?"Fuerza estimada para una repetición":"Repeticiones"}</small>`:L.length>1?`<small>${L[0].z.w?"Fuerza estimada para una repetición":"Repeticiones"}</small>`:""}${L.length>1?graf(n,L):""}${T.slice(-12).reverse().map(x=>`<p><b>${corta(x.f)}</b> ${x.t}</p>`).join("")}</details>`;
 const bl=(t,L)=>L.length?`<h3 class="fh">${t} <span>${L.length}</span></h3>${L.sort((a,b)=>a.n.localeCompare(b.n,"es")).map(fila).join("")}`:"";
 {const PC=REGISTRO_WEB.plan(),kS=Array.from({length:7},(_,i)=>add(lunes(h),i)).flatMap(cardioDe),tl=(k,t,v,x)=>`<div data-k="${k}"><small>${t}</small><span class="num">${v}</span>${x?`<small>${x}</small>`:""}</div>`,top=[...G.sube.sort((a,b)=>b.c-a.c).slice(0,3),...G.baja.sort((a,b)=>a.c-b.c).slice(0,2)];
 $("fza-r").innerHTML=`<div class="gc" style="--n:2">${tl("fuerza","Entrenamientos",fuerzaS(h)+" de "+RUT.length,"esta semana")}${tl("cardio","Cardio",PC?kS.length+" de "+PC.d:String(kS.length),"esta semana, "+minC(kS)+" min")}</div>${F.n?`<div class="gc" style="--n:3;margin-top:14px;border-top:1px solid var(--line);padding-top:12px">${tl("sube","Suben",G.sube.length,"")}${tl("igual","Siguen igual",G.igual.length,"")}${tl("baja","Bajan",G.baja.length,"")}</div>${top.map(({n,L,c})=>`<div class="kc" style="grid-template-columns:minmax(0,1fr) 64px 56px;min-height:46px;border-bottom:0"><b style="font-weight:500">${esc(n)}</b>${mini(L)}<span class="${c>0?"oro":"rojo2"}" style="text-align:right">${c>0?"+":"−"}${Math.round(Math.abs(c)*100)}%</span></div>`).join("")}`:`<p class="mut" style="margin-top:12px">${M.size?"Cuando repitas un ejercicio otra semana, aquí verás si sube, sigue igual o baja.":"Trae tus entrenamientos de Strong en Hoy y aquí verás si cada ejercicio sube."}</p>`}`}
 $("fza").innerHTML=!M.size?'<p class="aviso">Cuando registres entrenamientos, aquí verás si cada ejercicio sube, sigue igual o baja.</p>':bl("Bajan",G.baja)+bl("Siguen igual",G.igual)+bl("Suben",G.sube)+(G.una.length?`<details class="gd" data-g="una" ${abF.una??!(G.baja.length+G.igual.length+G.sube.length)?"open":""}><summary><b>Con una sola sesión</b><span>${G.una.length}</span></summary>${G.una.sort((a,b)=>a.n.localeCompare(b.n,"es")).map(fila).join("")}</details>`:"")+(G.viejo.length?`<details class="gd" data-g="viejo" ${abF.viejo?"open":""}><summary><b>Sin hacer en 28 días</b><span>${G.viejo.length}</span></summary>${G.viejo.sort((a,b)=>a.n.localeCompare(b.n,"es")).map(fila).join("")}</details>`:"")+(RA.length?`<details class="gd" data-g="raro" ${abF.raro?"open":""}><summary><b>Datos que no comparo</b><span>${RA.length}</span></summary><p class="mut" style="margin:4px 0 8px">Están muy lejos de tus otras sesiones: suele ser una serie sin medir o un error al escribir. Se guardan, pero no mueven tu progreso.</p>${RA.sort((a,b)=>a.p.f<b.p.f?1:-1).map(({n,p,m})=>`<div class="se" style="padding:10px 0"><p style="margin:0"><b>${esc(n)}</b></p><p class="mut" style="margin:2px 0 8px">${corta(p.f)}: ${series({sets:p.sets})}${m?`. Sueles hacer ${pc(m)}`:""}</p><button data-cor="${p.f}" data-n="${esc(n)}">Corregir</button></div>`).join("")}</details>`:"")+`<p class="mut" style="margin-top:12px">Comparo tu última sesión con la primera de los últimos 28 días, con tu mejor serie de cada una. Si en esos días hiciste el ejercicio una sola vez, la comparo con la anterior. La fuerza estimada convierte peso y repeticiones a una sola repetición (fórmula de Epley). Sirve para comparar, no para intentarla.</p>`}
$("fza").addEventListener("click",e=>{const q=e.target.closest("[data-cor]");if(q){const y=Object.entries(st.S).find(([,s])=>s.fecha===q.dataset.cor&&!s.borrada&&s.ej.some(x=>norm(nomE(x))===norm(q.dataset.n)));if(y)abreSes(y[0],q.dataset.n);return}const x=e.target.closest("summary");if(x)abF[x.parentNode.dataset.g]=!x.parentNode.open});
// Sesiones por semana. Solo la más reciente llega abierta y los botones viven dentro de cada sesión
const abS={};function pintaLista(h){const G=new Map();for(const[id,s]of Object.entries(st.S).filter(([,s])=>!s.borrada&&s.ej.length).sort((a,b)=>a[1].fecha<b[1].fecha?1:-1)){const l=lunes(s.fecha);(G.get(l)||G.set(l,[]).get(l)).push([id,s])}
 {const n=[...G.values()].flat().length;$("p-ses").textContent=n?`${n} ${n===1?"guardada":"guardadas"}`:"Ninguna";$("t-ses").innerHTML=n?(([,s])=>`<b>${esc(nomS(s))}</b> · la última, ${corta(s.fecha)}`)([...G.values()].flat()[0]):"<b>Tráelas de Strong en Hoy</b>";$("ses-r").innerHTML=n?`<ul class="rs">${[...G.values()].flat().slice(0,3).map(([,s])=>{const q=s.ej.reduce((a,e)=>a+e.sets.length,0);return`<li><span><b>${esc(nomS(s))}</b></span><span style="font-weight:400" class="mut">${corta(s.fecha)}, ${q} ${q===1?"serie":"series"}</span></li>`}).join("")}</ul>`:'<p class="mut">Tráelas de Strong en Hoy.</p>'}
 const lh=lunes(h),nd=f=>mk(f).getDate()+" "+MS[mk(f).getMonth()],tot=s=>s.ej.reduce((a,e)=>a+e.sets.length,0);
 $("lista").innerHTML=[...G].slice(0,60).map(([l,L],i)=>`<details class="gd" data-g="${l}" ${abS[l]??i===0?"open":""}><summary><b>${l===lh?"Esta semana":l===add(lh,-7)?"Semana pasada":`${nd(l)} a ${nd(add(l,6))}`}</b><span>${L.length} ${L.length===1?"sesión":"sesiones"}</span></summary>${L.map(([id,s])=>`<details class="se" data-g="${id}" ${abS[id]?"open":""}><summary><b>${esc(nomS(s))}</b><span>${corta(s.fecha)} · ${tot(s)} ${tot(s)===1?"serie":"series"}</span></summary>${s.ej.map(x=>`<p><b>${esc(nomE(x))}</b> ${series(x)}</p>`).join("")}<div class="acc"><button data-abre="${id}">Abrir y corregir</button><button data-borra="${id}">${st.arm===id?"Toca otra vez para borrar":"Borrar"}</button></div></details>`).join("")}</details>`).join("")||`<p class="aviso">Todavía no hay sesiones. Tráelas de Strong o anótalas en Hoy.</p>`}
$("lista").addEventListener("click",e=>{const x=e.target.closest("summary");if(x)abS[x.parentNode.dataset.g]=!x.parentNode.open});

/* ---------- navegación ---------- */
function pinta(){suelta();ponRutina();anotaPlan();const act=document.activeElement,sel=act&&act.dataset&&Object.entries(act.dataset).map(([k,v])=>`[data-${k}="${v}"]`).join("");cab();for(const t of["hoy","prog","mas"])$("v-"+t).hidden=st.tab!==t;MENU.marca({hoy:"hoy",prog:"progreso",mas:"mas"}[st.tab]);
 if(st.tab==="hoy"){pintaMetas();pintaDia();pintaSes()}else if(st.tab==="prog")pintaProg();else{pliega();ponTodo();$("acerca").textContent=NUBE.cfg()?"Tus datos viven en tus aparatos y en tu Google Drive.":"Tus datos viven solo en este aparato."}
 if(sel&&!act.isConnected){const n=document.querySelector(sel);n&&n.focus({preventScroll:true})}}
// Cambia de sección sin salir de la página. La dirección cambia, así el botón Atrás del teléfono funciona
const DIRE={hoy:"",prog:"#progreso",mas:"#mas"};
function navega(t,sec,atras){suelta();const igual=st.tab===t;if(!atras&&(!igual||location.hash!==DIRE[t]))history.pushState(null,"",location.pathname+DIRE[t]);st.tab=t;if(t==="hoy"&&igual&&st.fecha!==hoy()){st.fecha=hoy();st.dsel=0}cierra();if(t!=="prog")st.sm=st.mes=null;muestra.clear();lupa.deja();pinta();$("pan").scrollTop=0;if(!igual){const v=$("v-"+t);v.classList.remove("entra");void v.offsetWidth;v.classList.add("entra")}
 if(sec){abreSec(sec);const b=document.querySelector(`[data-pl="${sec}"]`);b.scrollIntoView({block:"start"})}}
$("menu").addEventListener("click",e=>{const a=e.target.closest("a"),t=a&&{hoy:"hoy",progreso:"prog",mas:"mas"}[a.dataset.m];if(!t||e.metaKey||e.ctrlKey)return;e.preventDefault();navega(t)});
const porDir=()=>{const h=location.hash;if(h==="#sincro"||h==="#respaldo"){history.replaceState(null,"",location.pathname+"#mas");navega("mas",h==="#sincro"?"sincro":"resp",1);return true}const t={"":"hoy","#progreso":"prog","#mas":"mas"}[h];if(t&&t!==st.tab){navega(t,null,1);return true}return false};
addEventListener("popstate",porDir);$("a-hoy").onclick=()=>ve(hoy());
// Al entrar, los detalles aparecen contraídos. Se abre solo lo que tocas
const cierra=()=>{st.ver={};st.vp={};for(const k in pl)delete pl[k];for(const o of[abS,abF])for(const k in o)delete o[k]};
const completa=()=>{const d=dia(),s=d&&deSes();return!!s&&RD(d).ej.every(e=>deEj(s,e))};
const ve=(f,d=0,sid=null)=>{suelta();st.fecha=f;st.dsel=d;st.sid=sid;st.ed=null;pinta()};
function suelta(){if(td){clearTimeout(td);td=0;gDia()}if(ts){clearTimeout(ts);ts=0;juntaEj(true)}}
const abrePega=v=>{$("pega").hidden=!v;$("pegar").setAttribute("aria-expanded",v)};
$("prev").onclick=()=>ve(add(st.fecha,-7));$("next").onclick=()=>ve(add(st.fecha,7));$("fecha").onchange=e=>e.target.value&&ve(e.target.value);
for(const q of["a","b","c","d","e"])$("h-"+q).onclick=()=>{suelta();st.ver[q]=!st.ver[q];pintaDia()};
$("v-prog").addEventListener("click",e=>{const b=e.target.closest("[data-vp]");if(!b)return;st.vp[b.dataset.vp]=!st.vp[b.dataset.vp];pintaProg()});
// Abrir o contraer todas las secciones de la pantalla
const llaves=()=>st.tab==="prog"?[st.vp,["sem","mes","peso","com","fza","act","ses"]]:[st.ver,["a","b","c","d","e"].filter(q=>(s=>!s.hidden&&!s.classList.contains("oc"))($("h-"+q).closest("section")))];
function ponTodo(){const b=$("todo");b.hidden=st.tab==="mas";if(b.hidden)return;const[o,K]=llaves(),v=K.every(k=>o[k]);b.setAttribute("aria-pressed",v);b.setAttribute("aria-label",v?"Contraer todas las secciones":"Abrir todas las secciones")}
$("todo").onclick=()=>{suelta();const[o,K]=llaves(),v=!K.every(k=>o[k]);for(const k of K)o[k]=v;st.tab==="prog"?pintaProg():pintaDia()};
$("dias").onclick=e=>{const b=e.target.closest("[data-dia]");if(b)ve(b.dataset.dia)};
for(const c of CAMPOS){const q=$("d-"+c);q.addEventListener("input",()=>{clearTimeout(td);td=setTimeout(()=>{td=0;gDia()},700)});q.addEventListener("change",()=>{clearTimeout(td);td=0;const t=q.value,mal=Number.isNaN(leeCampo(c,t));if(mal)q.value=(st.D[st.fecha]||{})[c]??"";gDia();q.value=(st.D[st.fecha]||{})[c]??"";if(mal)malo(NOMC[c],c,t)});
 q.addEventListener("focus",()=>q.select());q.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const n=CAMPOS[CAMPOS.indexOf(c)+1];if(n)$("d-"+n).focus();else q.blur()})}
$("pegar").onclick=()=>{const v=$("pega").hidden;abrePega(v);if(v&&$("pega-ya").hidden)$("txt").focus()};
// Un toque para leer lo copiado. El navegador puede pedir permiso; si no se puede, queda el cuadro de siempre
$("pega-ya").hidden=!(WEB&&navigator.clipboard&&navigator.clipboard.readText);
$("pega-ya").onclick=async()=>{let t="";try{t=await navigator.clipboard.readText()}catch{$("pega-no").hidden=false;$("pega-no").textContent="No pude leer lo que copiaste. Deja el dedo en el cuadro y elige Pegar.";return $("txt").focus()}$("pega-no").hidden=!!t.trim();if(!t.trim()){$("pega-no").textContent="No hay nada copiado. En Strong, comparte tu entrenamiento y cópialo.";return}$("txt").value=t;revisa();$("prev-s").scrollIntoView({block:"start",behavior:"smooth"})};
$("cual").onchange=e=>{suelta();st.dsel=+e.target.value;fijaRut(st.fecha,st.dsel);if(WEB&&st.dsel!==100)st.dsel=0;st.ed=null;pinta()};
const PLAN="https://docs.google.com/spreadsheets/d/"+SHEET+"/edit#gid=9004";
const pintaMetas=()=>{if($("mt-p").hidden)$("mt-e").textContent=st.M.pasos?"Cambiar mi meta de pasos":"Poner una meta de pasos";if(document.activeElement!==$("m-pasos"))$("m-pasos").value=st.M.pasos||"";
 $("m-de").innerHTML=WEB?'Tus metas de comida se cambian en <a href="../nutricion/">Comida</a>.':(st.mm===false?"No pude leer tu documento; estas son las últimas metas guardadas. ":"")+`Los macros se cambian en la <a href="${PLAN}" target="_blank" rel="noopener">hoja Plan</a>.`};
const gMeta=fin=>{const q=$("m-pasos"),t=q.value,x=leeCampo("meta",t);if(Number.isNaN(x)){if(fin){q.value=st.M.pasos||"";malo("tu meta de pasos","meta",t)}return}if((x||0)!==(st.M.pasos||0)){guarda("ajustes/metas",{...st.M,pasos:x||0});pintaMetas();pintaDia()}if(fin)q.value=st.M.pasos||""};let tq;
$("mt-e").onclick=()=>{const v=$("mt-p").hidden;$("mt-p").hidden=!v;$("mt-e").setAttribute("aria-expanded",v);if(v)$("mt-e").textContent="Listo";else pintaMetas()};
$("m-pasos").oninput=()=>{clearTimeout(tq);tq=setTimeout(gMeta,700)};$("m-pasos").onchange=()=>{clearTimeout(tq);gMeta(true)};$("m-pasos").onkeydown=e=>{if(e.key==="Enter")e.target.blur()};
// Corrige una sola cosa: el 29 de diciembre un toque accidental copió la comida del día 28. Se quita si sigue idéntica y no llegó de Salud
function sinCopia(){const f="2026-12-29",d=st.D[f],a=st.D["2026-12-28"];if(!st.listo||hoy()>"2026-12-31"||!d||!a||!MAC.every(c=>d[c]!=null&&d[c]===a[c]&&(d.auto||{})[c]==null))return;const v={...d,sync:false};for(const c of[...MAC,"kcal"])delete v[c];guarda("dias/"+f,v);if(!tecleando()){cierra();pinta()}aviso("Quité la comida del martes 29: era una copia de la del lunes.")}
function metasWeb(){const m=REGISTRO_WEB.metas();if(!m||!st.listo||["p","g","c"].every(k=>m[k]===st.M[k]))return;guarda("ajustes/metas",{...st.M,...m});if(!tecleando())pinta()}
// Las metas viven en la hoja Plan del constructor; aquí solo queda copia para cuando no hay conexión.
async function leeMetas(){if(WEB){sinCopia();return metasWeb()}if(!st.mcp||!st.db||!st.listo||st.lm)return;st.lm=true;
 try{const r=(await lee("'Plan'!A6:C6"))[0]||[],[p,g,c]=r.slice(0,3).map(x=>Number(String(x).replace(",",".")));if(![p,g,c].every(x=>x>0&&x<1000))throw 0;
  st.mm=true;if(p!==st.M.p||g!==st.M.g||c!==st.M.c){guarda("ajustes/metas",{...st.M,p,g,c});if(!tecleando())pinta()}
 }catch(e){st.mm=false}
 st.lm=false;if(st.tab==="hoy")pintaMetas()}
$("ses").addEventListener("input",()=>{clearTimeout(ts);ts=setTimeout(()=>{ts=0;juntaEj()},700)});
$("ses").addEventListener("change",()=>{clearTimeout(ts);ts=0;juntaEj(true)});
$("ses").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const x=b.dataset;
 suelta();const abre=(i,foco)=>{st.ed=i;pintaSes();const q=$(foco||"");q&&q.focus()};
 if(x.ok){const i=+x.ok,ej=RD(dia()).ej[i],p=plan(ej,st.fecha,ses());if(deEj(deSes(),ej))return abre(st.ed===i?null:i);
  if(p.w===null)return abre(i,"w-"+i+"-0");ponEj(i,Array.from({length:p.n},()=>({w:p.w,r:p.r})),null);pintaSes()}
 if(x.ed){const i=+x.ed;abre(st.ed===i?null:i)}
 if(x.quita){ponEj(+x.quita,[]);abre(null)}
 if(x.mas){const i=+x.mas,c=b.closest(".ej").querySelector(".sets"),k=c.children.length;c.insertAdjacentHTML("beforeend",filaSet(i,k,plan(RD(dia()).ej[i],st.fecha,ses())));b.hidden=k>=3;$("w-"+i+"-"+k).focus()}
 if(x.x){ // quita la serie y recorre las demás; nunca quedan menos renglones que los del plan
  const[i,k]=x.x.split("-").map(Number),ej=b.closest(".ej"),c=ej.querySelector(".sets"),p=plan(RD(dia()).ej[i],st.fecha,ses()),V=[...c.children].map((_,j)=>({w:$("w-"+i+"-"+j).value,r:$("r-"+i+"-"+j).value}));
  V.splice(k,1);while(V.length<p.n)V.push(null);c.innerHTML=V.map((z,j)=>filaSet(i,j,p,z)).join("");ej.querySelector("[data-mas]").hidden=V.length>=4;juntaEj()}});
$("salud").onclick=()=>{const v=$("atajo").hidden;$("atajo").hidden=!v;$("salud").setAttribute("aria-expanded",v)};
$("liga").value=PRE+"FECHA-pasos-PASOS-s-SUENO-p-PROTE-g-GRASA-c-CARBO";$("copialiga").onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText($("liga").value)}catch{ok=false;$("liga").select()}$("copialiga").textContent=ok?"Texto copiado":"Cópiala a mano"};
let tt;$("txt").addEventListener("input",()=>{clearTimeout(tt);tt=setTimeout(revisa,300)});
$("csv").onchange=async e=>{const f=e.target.files[0];if(f){const t=await f.text();revisa(t);e.target.value="";$("prev-s").scrollIntoView({block:"center"})}};
$("desde").value="2026-12-01";
$("prev-s").onclick=e=>{if(e.target.id==="g")importa();if(e.target.id==="g-env"){importa();envia()}};
$("enviar").onclick=()=>{suelta();envia()};
// Abre una sesión guardada en Hoy para corregirla. Con el nombre de un ejercicio, abre ese renglón
function abreSes(id,n){const z=st.S[id];navega("hoy");st.ver.c=true;muestra.add("c");ve(z.fecha,diaS(z),id);if(n){const i=RD(dia()).ej.findIndex(e=>norm(nomE(e))===norm(n));if(i>=0){st.ed=i;pintaSes();const q=$("ses").querySelector(`.ej[data-i="${i}"]`);if(q)return q.scrollIntoView({block:"center"})}}$("rutina").scrollIntoView({block:"start"})}
$("lista").onclick=e=>{const b=e.target.closest("button");if(!b)return;const id=b.dataset.abre||b.dataset.borra,z=st.S[id];if(!z)return;
 if(b.dataset.abre)return abreSes(id);
 if(st.arm===id){st.arm="";guarda("sesiones/"+id,{...st.S[id],ej:[],borrada:true,sync:false});pintaProg()}else{st.arm=id;pintaProg();setTimeout(()=>{if(st.arm===id){st.arm="";if(st.tab==="prog")pintaProg()}},5000)}};
// Una liga de conexión abre directo su sección
const vaSin=()=>navega("mas","sincro",1);addEventListener("hashchange",()=>{if(window.CONECTA&&CONECTA.mira())vaSin()});setTimeout(()=>{if(window.CONECTA&&CONECTA.va)vaSin()},400);addEventListener("conectado",()=>{RESPALDO.pinta();pinta();if(st.tab==="hoy")aviso("Listo. Este aparato ya se sincroniza.",5000)});addEventListener("ver-sincro",vaSin);NUBE.oye(()=>{if(st.tab==="hoy"&&st.listo)pintaAvisos()});
addEventListener("respaldo",()=>aviso("Respaldo guardado.",4000));addEventListener("storage",e=>{if(e.key==="jesus-metas")metasWeb();if(e.key==="nutricion-jesus"&&st.tab==="prog"&&!tecleando())pintaProg()});
const ro=new ResizeObserver(()=>{if(st.tab==="prog")pintaProg()});ro.observe(document.body);
if(WEB)addEventListener("storage",e=>{if(e.key==="rutinas-jesus"&&!tecleando())pinta()});
addEventListener("pagehide",suelta);addEventListener("pageshow",e=>{if(e.persisted&&!tecleando()){cierra();pinta()}});
addEventListener("visibilitychange",()=>{if(document.hidden)return;leeMetas();if(pend().flat().length)programa(2000)});
// Lo que hace de Hoy y Progreso una sola pantalla: la tarjeta del día, el orden de tus secciones, las gráficas por rango, tu mes y los gestos
const guardaL=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},leeL=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};

/* ---------- tarjeta del día ---------- */
const SECH={b:["Comida","esm","comida"],c:["Entrenamiento","zaf","pesa"],a:["Cuerpo","ama","cuerpo"],d:["Cardio","tur","pulso"],e:["Tu gasto real","cob","flama"]};
const ANILLO=2*Math.PI*52;
$("top").innerHTML=`<div class="tp"><button class="an" data-tp="b"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="an0"/><circle cx="60" cy="60" r="52" class="an1" id="tp-o" transform="rotate(-90 60 60)" stroke-dasharray="0 ${ANILLO}"/></svg><span><small id="tp-t"></small><b class="num" id="tp-k"></b><small id="tp-u">kcal</small></span></button><div class="tm">${["p","c","g"].map(c=>`<div><span>${{p:"Proteína",c:"Carbos",g:"Grasa"}[c]}</span><b id="tp-${c}"></b><i class="pb" id="tb-${c}" aria-hidden="true"></i></div>`).join("")}</div></div><div class="tq">${[["c","zaf","pesa"],["a","tur","pasos"],["a","ama","bascula"]].map(([q,g,i],n)=>`<button class="gi" data-tp="${q}" data-g="${g}" data-i="${i}" id="tq-${n}"><b></b><small></small></button>`).join("")}</div>`;
function pintaTop(){const f=st.fecha,h=hoy(),d=st.D[f]||{},m=metas(),k=kcalDe(d),es=f===h,fut=f>h,q=m.kcal?m.kcal-(k||0):0,pasa=m.kcal&&k>m.kcal,alto=m.kcal&&k>m.kcal*1.05,v=m.kcal?Math.min(1,(k||0)/m.kcal):0;
 const queda=es&&m.kcal&&!pasa,sin=!es&&!fut&&k==null;
 $("tp-t").textContent=fut?"Meta":sin?"Sin anotar":es?queda?"Quedan":"Llevas":"Comiste";$("tp-k").textContent=fut?m.kcal?n1(m.kcal):"–":sin?"–":queda?n1(q):n1(k||0);
 const o=$("tp-o");o.setAttribute("stroke-dasharray",`${(fut?0:v)*ANILLO} ${ANILLO}`);o.classList.toggle("mas",!!alto);o.style.opacity=!fut&&v>0?1:0;
 $("tp-o").closest("button").setAttribute("aria-label",`${$("tp-t").textContent} ${$("tp-k").textContent} kcal${m.kcal&&!fut?`, meta ${n1(m.kcal)}`:""}. Ver Comida`);
 for(const c of MAC){const x=d[c],t=m[c],b=$("tb-"+c);$("tp-"+c).textContent=fut?t?n1(t)+" g":"–":es?!t?n1(Math.round(x||0))+" g":x>t?`${n1(Math.round(x-t))} g de más`:Math.round(t-(x||0))<1?"listo":`faltan ${n1(Math.round(t-(x||0)))} g`:x==null?"–":`${n1(Math.round(x))}${t?" de "+n1(t):""} g`;b.style.setProperty("--v",t&&!fut?Math.min(100,(x||0)/t*100)+"%":"0%");b.classList.toggle("mas",c!=="p"&&t>0&&!fut&&x>t*1.05)}
 const pon=(n,a,b)=>{const e=$("tq-"+n);e.children[0].textContent=a;e.children[1].textContent=b},s=deSes(),D=dia(),hecho=s&&s.ej.length;
 if(D)pon(0,(RD(D)||{}).n||"Entreno",hecho?"✓ hecho":es?"hoy":fut?"toca":"sin anotar");else{const p=proxima(0,f);pon(0,f<ARRANQUE?"Sin rutina":"Descanso",`sigue ${DM[mk(p).getDay()]}`)}
 const M=st.M.pasos;pon(1,d.pasos==null?es?"0":"–":n1(d.pasos),M?`de ${n1(M)}`:"pasos");
 const W=Object.entries(st.D).filter(([x,z])=>z.peso&&x<=f&&x>add(f,-7)&&x>=ENLACE.inicio).map(x=>x[1].peso),p7=W.length?r1(W.reduce((a,b)=>a+b,0)/W.length):null;
 pon(2,d.peso!=null?n1(d.peso)+" kg":p7!=null&&!fut?n1(p7)+" kg":"–",d.peso!=null?W.length>1?"promedio "+n1(p7):"tu peso":p7!=null&&!fut?"promedio":"sin peso")}
// Abre una sección de Hoy y la lleva a la vista. Si la tenías oculta, aparece mientras la usas
const suave=()=>matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth";
function abreEn(q,b="smooth"){muestra.add(q);st.ver[q]=true;ordena();pintaDia();$("h-"+q).closest("section").scrollIntoView({block:"start",behavior:b==="smooth"?suave():b})}
$("top").addEventListener("click",e=>{const b=e.target.closest("[data-tp]");if(b){suelta();abreEn(b.dataset.tp)}});

/* ---------- el orden de Hoy ---------- */
const OK="hoy-orden",muestra=new Set();
function orden(){const o=leeL(OK)||{},K=Object.keys(SECH),L=[...new Set((Array.isArray(o.o)?o.o:[]).filter(k=>K.includes(k)))];for(const k of K)if(!L.includes(k))L.push(k);return{o:L,x:(Array.isArray(o.x)?o.x:[]).filter(k=>K.includes(k)||k==="top")}}
function ordena(){const{o,x}=orden(),c=$("secs");$("top").hidden=x.includes("top");o.forEach((q,i)=>{const s=$("h-"+q).closest("section");if(c.children[i]!==s)c.insertBefore(s,c.children[i]||null);s.classList.toggle("oc",x.includes(q)&&!muestra.has(q))})}
const FLE=(d,t,k,no)=>`<button data-om="${k}" data-v="${d}" aria-label="${t}" ${no?"disabled":""}><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?"M6 14.500l6-6 6 6":"M6 9.500l6 6 6-6"}"/></svg></button>`;
function hojaOrden(foco){const{o,x}=orden(),ojo=(k,n)=>`<button class="oj" data-oo="${k}" role="switch" aria-checked="${!x.includes(k)}" aria-label="Mostrar ${esc(n)}"><i></i></button>`;
 abreH("Pantalla Hoy",`<p class="mut">Pon primero lo que más usas y apaga lo que no. Se guarda en este aparato.</p><ul class="od"><li><span class="gi" data-g="oro" data-i="meta"><b>Tarjeta del día</b></span><span class="fj">Siempre arriba</span>${ojo("top","Tarjeta del día")}</li>${o.map((k,i)=>`<li class="${x.includes(k)?"no":""}"><span class="gi" data-g="${SECH[k][1]}" data-i="${SECH[k][2]}"><b>${SECH[k][0]}</b></span>${FLE(-1,"Subir "+SECH[k][0],k,!i)}${FLE(1,"Bajar "+SECH[k][0],k,i===o.length-1)}${ojo(k,SECH[k][0])}</li>`).join("")}</ul><p class="mut" id="od-n" style="margin-top:12px">${x.length?"Lo que apagas no se borra: sus datos se siguen guardando.":""}</p>${leeL(OK)?'<button class="ancho" data-or="1">Volver al orden original</button>':""}`);
 if(foco){const b=$("dc").querySelector(foco+":not(:disabled)")||$("dc").querySelector(foco.replace(/\[data-v[^\]]*\]/,"")+":not(:disabled)");b&&b.focus({preventScroll:true})}}
$("dc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const x=b.dataset,q=orden();
 if(x.om){const i=q.o.indexOf(x.om),j=i+ +x.v;[q.o[i],q.o[j]]=[q.o[j],q.o[i]];guardaL(OK,q);ordena();return hojaOrden(`[data-om="${x.om}"][data-v="${x.v}"]`)}
 if(x.oo){q.x=q.x.includes(x.oo)?q.x.filter(k=>k!==x.oo):[...q.x,x.oo];muestra.delete(x.oo);guardaL(OK,q);ordena();ponTodo();return hojaOrden(`[data-oo="${x.oo}"]`)}
 if(x.or){try{localStorage.removeItem(OK)}catch{}muestra.clear();ordena();ponTodo();hojaOrden()}
 if(x.mimg)compartir()});
for(const b of document.querySelectorAll("[data-orden]"))b.addEventListener("click",()=>hojaOrden());
addEventListener("storage",e=>{if(e.key===OK){ordena();ponTodo()}});

// Instalar como app: solo aparece cuando Chrome lo permite
{const b=$("inst"),p=()=>{b.hidden=!(window.INSTALA&&INSTALA.puede())};addEventListener("instalable",p);b.onclick=()=>INSTALA.pide();p()}
// Buscar versión nueva desde Más
$("ver-b").onclick=async()=>{const b=$("ver-b"),e=$("ver-e"),N=window.DENTRO?window.top.NUEVA:window.NUEVA;if(!N){location.reload();return}b.disabled=true;e.textContent="Buscando…";const r=await N.revisa();if(r==="nueva"){e.textContent="Encontré una versión nueva. Abriéndola…";(window.DENTRO?window.top:window).location.reload();return}b.disabled=false;e.textContent=r==="igual"?"Ya tienes la versión más nueva.":"Sin conexión. Inténtalo cuando tengas internet."};
{const b=$("inm"),v=()=>localStorage.getItem("sin-marco")!=="1",p=()=>b.setAttribute("aria-checked",v());p();b.onclick=()=>{try{v()?localStorage.setItem("sin-marco","1"):localStorage.removeItem("sin-marco")}catch{}p();setTimeout(()=>{v()||!window.DENTRO?location.reload():window.top.location.href=location.pathname+"#mas"},250)}}

/* ---------- gráficas por rango ---------- */
const RG="rangos",rangos=()=>({com:14,act:14,peso:0,...leeL(RG)}),diasReg=()=>Math.round((mk(hoy())-mk(ENLACE.inicio))/864e5)+1;
const RNOM={14:"14 días",31:"1 mes",92:"3 meses",0:"Todo"},RANT={14:0,31:14,92:31,0:92};
// Un rango se activa cuando ya tienes más días de los que muestra el anterior
const valeR=(k,x)=>k==="peso"?x===0||diasReg()>x:x===14||diasReg()>RANT[x],rangoDe=(k,L)=>{const r=rangos()[k];return L.includes(r)&&valeR(k,r)?r:k==="peso"?0:L[0]};
function rangoBar(k,L){const n=diasReg(),r=rangoDe(k,L),vale=x=>valeR(k,x);return`<div class="seg rg" role="group" aria-label="Rango de la gráfica">${L.map(x=>`<button data-rg="${k}" data-v="${x}" aria-pressed="${x===r}" ${vale(x)?"":"disabled"}>${RNOM[x]}</button>`).join("")}</div>${L.some(x=>!vale(x))?`<p class="mut rgn">${n<=14?"Los otros rangos":"Los que faltan"} se activan conforme juntas más días.</p>`:""}`}
$("v-prog").addEventListener("click",e=>{const b=e.target.closest("[data-rg]");if(!b)return;guardaL(RG,{...rangos(),[b.dataset.rg]:+b.dataset.v});pintaProg();const n=$("v-prog").querySelector(`[data-rg="${b.dataset.rg}"][data-v="${b.dataset.v}"]`);n&&n.focus({preventScroll:true})});
// Hasta un mes se ve día por día. Más largo, el promedio de cada semana; arriba de medio año, el de cada mes
function tramos(r,val,sinHoy){const h=hoy(),n=diasReg(),N=r===0?n:Math.min(r,n);if(r===14||r===31||N<=31){const F=Array.from({length:N},(_,i)=>add(h,i+1-N));while(F.length<7)F.push(add(F.at(-1),1));return{u:"dia",L:F.map(f=>({f,v:val(f),t:corta(f),hoy:f===h}))}}
 const mes=N>190,G=new Map();for(let i=N-1;i>=0;i--){const f=add(h,-i),k=mes?f.slice(0,7):lunes(f);(G.get(k)||G.set(k,[]).get(k)).push(f)}
 return{u:mes?"mes":"semana",L:[...G].map(([k,F])=>{const V=F.filter(f=>!sinHoy||f<h).map(val).filter(v=>v!=null),x=mk(F[0]);return{f:F[0],v:V.length?V.reduce((a,b)=>+a+ +b,0)/V.length:null,n:V.length,t:mes?ML[x.getMonth()]+" "+x.getFullYear():rango(k),hoy:F.includes(h),m:mes?MS[x.getMonth()]:f2(k)}})}}
const LUPAS={};
// Barras con tu meta marcada. Desliza el dedo para leer cada una
function barras(k,r,val,meta,o){const{u,L}=tramos(r,val,o.sinHoy),V=L.map(x=>x.v),n=L.length,mx=Math.max(meta||0,...V.map(v=>v||0))*1.12||1,W=anchoP(),H=112,gap=n>16?2:4,b=(W-(n-1)*gap)/n,Y=v=>H-v/mx*(H-6),fm=o.fmt||(v=>n1(Math.round(v))),R=Math.min(3,b/2);if(!V.some(v=>v!=null))return`<p class="mut" style="margin-top:14px">${o.t}: sin datos en este rango.</p>`;
 const mal=v=>o.tope&&meta&&v>meta*o.tope,tx=L.map((x,i)=>`${x.t}: ${V[i]==null?"sin dato":fm(V[i])+(o.fmt?"":o.u)}${u!=="dia"&&V[i]!=null?` de promedio, ${x.n} ${x.n===1?"día":"días"}`:""}`),ti=u==="dia"?o.t:o.t.replace(/ por (día|noche)$/,"")+(u==="semana"?", promedio de cada semana":", promedio de cada mes"),cada=u==="dia"?n>16?7:n>9?2:1:Math.ceil(n/6);
 LUPAS[k]=L.map((x,i)=>({x:i*(b+gap)+b/2,y:V[i]==null?H:Y(V[i]),t:tx[i]}));
 return`<svg class="br" data-b="${k}" data-lupa="${k}" data-w="${W}" viewBox="0 -22 ${W} ${H+44}" role="img" aria-label="${ti}. ${esc(tx.filter((_,i)=>V[i]!=null).join("; "))}${meta?". Meta "+(o.lin||n1(meta)):""}"><text x="0" y="-9" style="fill:var(--ink);font-weight:600">${ti}</text>${V.map((v,i)=>{const x=i*(b+gap),et=(n-1-i)%cada===0;return`<g data-x="${esc(tx[i])}"><rect x="${r1(x)}" y="0" width="${r1(b)}" height="${H}" fill="transparent"/>${v==null?`<rect x="${r1(x)}" y="${H-3}" width="${r1(b)}" height="3" rx="${r1(Math.min(1.5,b/2))}" fill="var(--pis)"/>`:`<path d="M${r1(x)} ${H}V${r1(Math.min(H-4,Y(v))+R)}a${r1(R)} ${r1(R)} 0 0 1 ${r1(R)}-${r1(R)}h${r1(b-2*R)}a${r1(R)} ${r1(R)} 0 0 1 ${r1(R)} ${r1(R)}V${H}z" fill="${mal(v)?"var(--av)":"var(--oro)"}"/>`}${et?`<text x="${r1(Math.max(u==="dia"?0:14,Math.min(W-(u==="dia"?0:16),x+b/2)))}" y="${H+15}" text-anchor="middle"${L[i].hoy?' style="fill:var(--ink);font-weight:600"':""}>${u==="dia"?mk(L[i].f).getDate():L[i].m}</text>`:""}</g>`}).join("")}${meta?`<path d="M0 ${r1(Y(meta))}H${W}" stroke="var(--ink)" stroke-width="1.500" stroke-dasharray="4 4"/><text x="${W}" y="${r1(Y(meta))-5}" text-anchor="end" style="fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:4px">Meta ${o.lin||n1(meta)}</text>`:""}</svg><p class="mut pie-g" data-pie="${k}">Desliza el dedo sobre la gráfica para leer cada ${u==="dia"?"día":u}.</p>`}
// La lupa: una etiqueta que sigue al dedo y dice el dato exacto del punto más cercano
const lupa=(()=>{const e=document.createElement("output");e.id="lupa";e.hidden=true;document.body.append(e);let s=null,ap;
 const deja=()=>{if(!s)return;const l=s.querySelector(".lp");l&&l.remove();s=null;clearTimeout(ap);ap=setTimeout(()=>{e.hidden=true},900)};
 const lee=ev=>{if(!s||!s.isConnected)return;const L=LUPAS[s.dataset.lupa],c=s.getBoundingClientRect(),W=+s.dataset.w,z=c.width/W,vy=+(s.getAttribute("viewBox")||"0 0 0 0").split(" ")[1];if(!L||!L.length)return;const x=(ev.clientX-c.left)/z,i=L.reduce((a,p,j)=>Math.abs(p.x-x)<Math.abs(L[a].x-x)?j:a,0),p=L[i];
  if(s.classList.contains("br")){[...s.querySelectorAll("g[data-x]")].forEach((g,j)=>g.style.opacity=j===i?1:.45);const q=$("v-prog").querySelector(`[data-pie="${s.dataset.b}"]`);if(q)q.textContent=p.t}
  else{let l=s.querySelector(".lp");if(!l){s.insertAdjacentHTML("beforeend",'<g class="lp"><path stroke="var(--ink)" stroke-width="1.500"/><circle r="5.500" fill="var(--card)" stroke="var(--ink)" stroke-width="2.500"/></g>');l=s.querySelector(".lp")}l.firstChild.setAttribute("d",`M${p.x} ${p.a??0}V${p.b??p.y}`);l.lastChild.setAttribute("cx",p.x);l.lastChild.setAttribute("cy",p.y)}
  clearTimeout(ap);e.hidden=false;e.textContent=p.t;const w=e.offsetWidth,px=c.left+p.x*z;e.style.left=Math.max(8,Math.min(innerWidth-w-8,px-w/2))+"px";e.style.top=Math.max(8,c.top+(s.classList.contains("br")?0:(Math.min(p.y,p.a??p.y)-vy)*z-6)-e.offsetHeight-4)+"px"};
 document.addEventListener("pointerdown",ev=>{const g=ev.target.closest&&ev.target.closest("[data-lupa]");if(!g){deja();return}s=g;lee(ev)});
 document.addEventListener("pointermove",ev=>{if(s&&(ev.buttons||ev.pointerType!=="mouse"))lee(ev);else if(ev.pointerType==="mouse"&&!ev.buttons){const g=ev.target.closest&&ev.target.closest("[data-lupa]");if(g){s=g;lee(ev)}else if(s)deja()}});
 for(const t of["pointerup","pointercancel"])document.addEventListener(t,deja);return{deja}})();

/* ---------- lo planeado ---------- */
// Tu rutina y tu meta de cardio pueden cambiar. Cada cambio se anota con su fecha junto a tus metas, así un mes pasado se mide con el plan que tenías entonces
const planHoy=()=>[RUT.map(r=>r.w).sort().join(""),(P=>P?P.d:0)(WEB&&REGISTRO_WEB.plan())],planL=()=>ENLACE.planes(st.M.pl),
 planEn=f=>{const L=f<hoy()?planL().filter(x=>x[0]<=f):[];return L.length?L.at(-1).slice(1):planHoy()};
function anotaPlan(){if(!WEB||!st.listo||!ENLACE.rutina())return;const[w,c]=planHoy(),L=planL(),u=L.at(-1),h=hoy();if(h<ENLACE.inicio||u&&u[1]===w&&u[2]===c)return;const B=L.filter(x=>x[0]<h),N=[...B,[B.length?h:ENLACE.inicio,w,c]],a=N.at(-2);if(a&&a[1]===w&&a[2]===c)N.pop();guarda("ajustes/metas",{...st.M,pl:N.slice(-40)})}
// El total es del mes completo según tu split y tu meta de cardio. Lo que ya debía estar hecho cuenta desde que empezó tu registro; si guardaste entrenos de antes, desde el primero de ese mes, y si marcaste días a mano, desde el día 1. Lo de hoy, solo si ya entrenaste.
// Un mes entero anterior a tu registro no tenía plan: ahí solo se cuenta lo que hiciste
function tocan(F,S,A,DC){const h=hoy(),W=new Set(),C=new Set(),pri=L=>[...L,ENLACE.inicio].sort()[0],iE=A.e.length?F[0]:pri(S.map(s=>s.fecha)),iC=A.c.length?F[0]:pri(DC),de=i=>F[0]<i?f2(i):"";if(mesDe(F[0])<MI)return{e:0,ea:0,pend:0,c:0,ca:0,fin:true,W:[],C:[],deE:"",deC:"",iE,iC};let e=0,ea=0,c=0,cr=0,ca=0,pend=0;for(const f of F){const[w,d]=planEn(f<ENLACE.inicio?ENLACE.inicio:f),n=w.split(String(mk(f).getDay()||7)).length-1;W.add(w);C.add(d);e+=n;c+=d/7;if(f>=iC){cr+=d/7;if(f<h)ca+=d/7}if(f<iE)continue;if(f<h)ea+=n;else if(f===h&&n){const y=Math.min(n,S.filter(s=>s.fecha===h).length);ea+=y;pend=n-y}}
 const en=x=>x?Math.max(1,Math.round(x)):0,fin=!!F.length&&F.at(-1)<h;return{e,ea,pend,c:en(c),ca:fin?en(cr):Math.min(en(cr),Math.floor(ca+1e-9)),fin,W:[...W],C:[...C],deE:de(iE),deC:de(iC),iE,iC}}
// Una frase, sin juicios: cuántos tocaban a la fecha y cómo vas
const comoVas=(n,tot,ya,{fin,de},fem)=>{if(n>=tot)return n>tot?`Hiciste ${n-tot} más de ${fem?"las":"los"} del mes.`:"Completaste lo del mes.";if(fin&&!de)return tot-n===1?"Faltó 1.":`Faltaron ${tot-n}.`;if(!ya)return n?`Vas ${n} adelante.`:`Todavía no tocaba ${fem?"ninguna":"ninguno"}.`;const d=n-ya,q=Math.abs(d);
 return`${de?"Desde el "+de:"A la fecha"} ${ya===1?"tocaba 1":"tocaban "+ya}: ${fin?!d?"cumpliste":d>0?`hiciste ${q} más`:q===1?"faltó 1":"faltaron "+q:!d?"vas al día":d>0?`vas ${q} adelante`:q===1?"te falta 1":"te faltan "+q}.`};
const DSC=["lun","mar","mié","jue","vie","sáb","dom"],dSplit=w=>(L=>L.length>1?L.slice(0,-1).join(", ")+" y "+L.at(-1):L[0]||"")([...new Set(w)].map(x=>DSC[x-1]));

/* ---------- tu mes ---------- */
const mesDe=f=>f.slice(0,7),pasaMes=(m,n)=>{const[a,b]=m.split("-").map(Number),d=new Date(a,b-1+n,1);return iso(d).slice(0,7)};
const MI=mesDe(ENLACE.inicio),antesDe=m=>ENLACE.antes(m===MI?st.M.an:null);
// El mes a la vista: círculo azul, día con entreno; punto turquesa, día con cardio. En la hoja de días anteriores, los botones marcan
const calMes=(x,q)=>{const h=hoy(),a0=(mk(x.F[0]).getDay()+6)%7;return`<div class="mc"${q?"":` role="img" aria-label="Días con entreno: ${x.dias.size}. Días con cardio: ${x.dc.size}."`}>${["L","M","M","J","V","S","D"].map(d=>`<small aria-hidden="true">${d}</small>`).join("")}${"<i></i>".repeat(a0)}${x.F.map(f=>{const n=+f.slice(8),e=x.dias.has(f),c=x.dc.has(f),t=`<b${e?' data-g="zaf" class="e"':""}>${n}</b>${c?'<i data-g="tur"></i>':""}`,k=[f===h?"h":"",f>h?"f":""].join(" ").trim();return q?`<button data-an="${n}" aria-pressed="${q==="e"?e:c}" aria-label="${n} de ${ML[+x.m.slice(5)-1]}${e?", entreno":""}${c?", cardio":""}"${f>=ENLACE.inicio||(q==="e"?x.sE:x.sC).has(f)?" disabled":""}>${t}</button>`:`<span class="${k}">${t}</span>`}).join("")}</div>`},
 leyM='<p class="ly"><span><i class="pt" data-g="zaf"></i>Entreno</span><span><i class="pt" data-g="tur"></i>Cardio</span></p>';
let modoA="e";
function ponAntes(A){const M={...st.M};delete M.an;if(A.e.length||A.c.length)M.an=A;guarda("ajustes/metas",M);pintaMes();hojaAntes()}
function hojaAntes(foco){const x=datosM(MI),A=x.A,u=+ENLACE.inicio.slice(8)-1,mes=ML[+MI.slice(5)-1];
 abreH(`Del 1 al ${u} de ${mes}`,`<p class="mut">Para días de los que no tienes el detalle. Elige qué vas a marcar y toca los días. Los entrenamientos que ya guardaste se cuentan solos.</p><div class="seg" role="group" aria-label="Qué marcar" style="margin-top:12px">${[["e","Entreno"],["c","Cardio"]].map(([k,t])=>`<button data-am="${k}" aria-pressed="${modoA===k}">${t}: ${cs(A[k].length,"día","días")}</button>`).join("")}</div>${calMes(x,modoA)}${leyM}${modoA==="e"?'<button class="ancho" data-as="1">Marcar los días de mi split</button>':""}${A[modoA].length?`<button class="ancho" data-aq="1" style="margin-top:8px">Quitar ${modoA==="e"?"los de entreno":"los de cardio"}</button>`:""}`);
 if(foco){const b=$("dc").querySelector(foco);b&&b.focus({preventScroll:true})}}
const abreAntes=()=>{modoA="e";hojaAntes()};
$("dc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const x=b.dataset,A=antesDe(MI);
 if(x.am){modoA=x.am;return hojaAntes(`[data-am="${x.am}"]`)}
 if(x.an){const n=+x.an,L=A[modoA];A[modoA]=(L.includes(n)?L.filter(k=>k!==n):[...L,n]).sort((a,b)=>a-b);ponAntes(A);const q=$("dc").querySelector(`[data-an="${n}"]`);q&&q.focus({preventScroll:true});return}
 if(x.as){const[w]=planEn(ENLACE.inicio);const y=datosM(MI);A.e=y.F.filter(f=>f<ENLACE.inicio&&!y.sE.has(f)&&w.includes(String(mk(f).getDay()||7))).map(f=>+f.slice(8));return ponAntes(A)}
 if(x.aq){A[modoA]=[];ponAntes(A)}});
function datosM(m){const h=hoy(),F=[];for(let f=m+"-01";mesDe(f)===m;f=add(f,1))F.push(f);const G=F.filter(f=>f>=ENLACE.inicio&&f<=h),med=(c,L=G)=>{const v=L.map(f=>valor(f,c)).filter(x=>x!=null);return v.length?{v:v.reduce((a,b)=>+a+ +b,0)/v.length,n:v.length}:null},S=ses().filter(s=>mesDe(s.fecha)===m&&s.ej.length),FC=F.filter(f=>f<=h&&cardioDe(f).length),K=FC.flatMap(cardioDe),sE=new Set(S.map(s=>s.fecha)),sC=new Set(FC),W=G.filter(f=>valor(f,"peso")!=null),x=S.map(s=>ENLACE.cierre(s,ses())),ff=n=>m+"-"+String(n).padStart(2,"0"),A=(a=>({e:a.e.filter(n=>!sE.has(ff(n))),c:a.c.filter(n=>!sC.has(ff(n)))}))(antesDe(m));
 // El cambio de peso compara tu primera y tu última semana con pesajes, no dos días sueltos
 let dp=null;if(W.length>1){const a=W[0],b=W.at(-1),n=Math.round((mk(b)-mk(a))/864e5);if(n>=7){const p=med("peso",W.filter(f=>f<add(a,Math.min(7,Math.ceil(n/2))))),q=med("peso",W.filter(f=>f>add(b,-Math.min(7,Math.ceil(n/2)))));dp=r1(r1(q.v)-r1(p.v))}}
 const R=new Map();for(const r of x.flatMap(c=>c.R)){const a=R.get(r.n);if(!a||e1(r.z)>e1(a.z))R.set(r.n,{...r,p:Math.max(r.p,a?a.p:0)})}
 return{m,F,G,S,A,sE,sC,T:tocan(F,S,A,FC),nE:S.length+A.e.length,nC:K.length+A.c.length,dc:new Set([...A.c.map(ff),...FC]),fin:!!F.length&&F.at(-1)<h,dias:new Set([...A.e.map(ff),...S.map(s=>s.fecha)]),se:x.reduce((a,c)=>a+c.se,0),vol:x.reduce((a,c)=>a+c.vol,0),R:[...R.values()].sort((a,b)=>b.p-a.p),kcal:med("kcal",G.filter(f=>f<h)),pr:med("p",G.filter(f=>f<h)),pasos:med("pasos",G.filter(f=>f<h)),sueno:med("sueno"),peso:W.length?med("peso",W.slice(-7)):null,dp,K}}
const nomM=m=>{const[a,b]=m.split("-").map(Number);return ML[b-1][0].toUpperCase()+ML[b-1].slice(1)+" "+a};
const kilosT=v=>v>=1e4?n1(Math.round(v/1e3))+" mil lb":n1(Math.round(v))+" lb",cs=(n,a,b)=>`${n1(n)} ${n===1?a:b}`;
function pintaMes(){const h=mesDe(hoy()),i=mesDe(ENLACE.primera());if(!st.mes||st.mes>h)st.mes=h;if(st.mes<i)st.mes=i;const x=datosM(st.mes),B=document.querySelectorAll("[data-mm]"),hay=x.nE||x.nC||x.kcal||x.peso||x.pasos,P=x.T;B[0].disabled=st.mes<=i;B[1].disabled=st.mes>=h;
 $("p-mes").textContent=x.fin?"Completo":"En curso";$("mm-t").innerHTML=`<b>${nomM(st.mes)}</b><small>${st.mes===h?"Este mes":st.mes===pasaMes(h,-1)?"Mes pasado":""}</small>`;
 $("t-mes").innerHTML=!hay?"<b>Sin datos todavía</b>":[`<b>${P.e?x.nE+" de "+cs(P.e,"entrenamiento","entrenamientos"):cs(x.nE,"entrenamiento","entrenamientos")}</b>`,P.c?`${x.nC} de ${P.c} de cardio`:"",x.dp!==null?`${x.dp>0?"+":x.dp<0?"−":""}${n1(Math.abs(x.dp))} kg`:""].filter(Boolean).join(" · ");
 const li=(g,t,v,s,b="")=>`<li data-g="${g}"><span><i class="pt"></i>${t}</span><span>${v}</span>${b}${s?`<small>${s}</small>`:""}</li>`,va=(p,n,t,y,fe,ex)=>t?`<small>${p}</small>${barra(n,t)}<small>${comoVas(n,t,y,{fin:P.fin,de:fe?P.deC:P.deE},fe)}${ex||""}</small>`:"",sd=L=>L.length?`. ${cs(L.length,"día marcado","días marcados")} sin detalle`:"",u=+ENLACE.inicio.slice(8)-1,av=P.e&&P.deE||P.c&&P.deC,bA=x.m===MI?`<button class="ancho" id="mm-an" style="margin:4px 0 12px">${x.A.e.length||x.A.c.length?"Cambiar":"Agregar"} los días del 1 al ${u}</button>`:"";
 $("mm-c").innerHTML=!hay?'<p class="mut">Todavía no hay datos de este mes.</p>'+bA:`${calMes(x)}${leyM}${bA}<ul class="rs">${li("zaf","Entrenamientos",P.e?`${x.nE} de ${P.e}`:x.nE,x.se?`<b class="cu3">${cuales(x.S)}</b>${cs(x.se,"serie","series")}, ${kilosT(x.vol)} levantadas${sd(x.A.e)}`:"",va(P.W.length>1?"Tu split cambió este mes.":`Tu split: ${dSplit(P.W[0])}.`,x.nE,P.e,P.ea,false,P.pend&&x.nE<P.e?` Hoy toca ${P.ea?"otro":"uno"}.`:""))}${li("tur","Cardio",P.c?`${x.nC} de ${P.c}`:sesC(x.nC),[x.K.length?minC(x.K)+" min"+sd(x.A.c)+`. <button class="liga2" data-mk="1">${x.K.length===1?"Ver la sesión":`Ver las ${x.K.length} sesiones`}</button>`:`<button class="liga2" data-mk="1">Cómo traer las de tu reloj</button>`,P.c||x.m<MI?"":'Sin meta semanal. <a href="../nutricion/#datos">Ponla en Comida</a>'].filter(Boolean).join(". "),va(P.C.length>1?"Tu meta cambió este mes.":`Tu meta: ${P.C[0]} por semana.`,x.nC,P.c,P.ca,true))}${li("ama","Peso",x.peso?n1(r1(x.peso.v))+" kg":"–",x.dp!==null?x.dp?`${x.dp>0?"+":"−"}${n1(Math.abs(x.dp))} kg en el mes`:"Igual que al empezar el mes":x.peso?"El cambio sale con una semana de pesajes":"")}${li("esm","Comida",x.kcal?n1(Math.round(x.kcal.v))+" kcal al día":"–",x.kcal?`${x.pr?`Proteína ${n1(Math.round(x.pr.v))} g. `:""}${cs(x.kcal.n,"día","días")} con datos`:"")}${li("tur","Pasos",x.pasos?n1(Math.round(x.pasos.v))+" al día":"–","")}${li("tur","Sueño",x.sueno?horas(x.sueno.v)+" por noche":"–","")}</ul>${cajaRec(x.R)}${P.e?`<p class="mut" style="margin:12px 0 0">El total es del mes completo: los días de tu split${P.c?" y tu meta semanal de cardio, repartida en el mes":""}.${av?` ${[P.e&&P.deE&&(P.iE<ENLACE.inicio?`Los entrenos que tocaban cuentan desde el ${P.deE}, el primero que guardaste`:`Los entrenos que tocaban cuentan desde el ${P.deE}, cuando empezó tu registro`),P.c&&P.deC&&(P.iC<ENLACE.inicio?`El cardio, desde el ${P.deC}, el primero que guardaste`:`El cardio, desde el ${P.deC}, cuando empezó tu registro`)].filter(Boolean).join(". ")}.`:""}</p>`:""}<button class="ancho" id="mm-img" style="margin-top:12px">Ver como imagen</button>`}
$("x-mes").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.mm){st.mes=pasaMes(st.mes,+b.dataset.mm);pintaMes()}if(b.id==="mm-an")abreAntes();if(b.dataset.mk)hojaCardio();if(b.id==="mm-img")hojaImg()});
// Cada sesión de cardio del mes. Al tocar una se abre su día para corregirla
function hojaCardio(){const x=datosM(st.mes),me=ML[+x.m.slice(5)-1],L=x.F.flatMap(f=>cardioDe(f).map(c=>[f,c])),T=new Map();for(const[,c]of L){const t=T.get(c.t)||T.set(c.t,[0,0]).get(c.t);t[0]++;t[1]+=c.m}
 abreH(`Cardio de ${me}`,`${L.length?`<p><b>${sesC(L.length)}, ${n1(minC(L.map(z=>z[1])))} min</b>${T.size>1?`<br><span class="mut">${[...T].sort((a,b)=>b[1][1]-a[1][1]).map(([t,[n,m]])=>`${esc(t)}: ${n}, ${n1(m)}\u00a0min`).join(" · ")}</span>`:""}</p><ul class="rs kl">${L.slice().reverse().map(([f,c])=>`<li><button data-kd="${f}"><b>${esc(c.t)}</b><small>${corta(f)}${c.de==="mano"?", a mano":""}</small><span>${n1(c.m)} min</span></button></li>`).join("")}</ul>`:`<p>Todavía no hay cardio guardado en ${me}.</p>`}${x.A.c.length?`<p class="mut">Además marcaste ${cs(x.A.c.length,"día","días")} a mano, sin detalle.</p>`:""}<p class="mut" style="margin-top:12px">${L.length?"Toca una para corregirla o borrarla. ":""}¿Falta alguna? Corre tu atajo de Salud: trae el cardio de tus últimas 40 sesiones del reloj, desde el 1 de ${ML[+MI.slice(5)-1]}. También puedes anotarla en Hoy: elige el día y abre Cardio.</p>`)}
$("dc").addEventListener("click",e=>{const b=e.target.closest("[data-kd]");if(!b)return;const f=b.dataset.kd;$("dlg").close();navega("hoy");ve(f);abreEn("d","auto")});
const PI="mes-con-peso";
function hojaImg(){abreH("Tu mes",`<canvas id="mi" width="1080" height="1350" role="img" aria-label="Resumen de ${nomM(st.mes)}"></canvas><label class="cj"><input type="checkbox" id="mi-p" ${leeL(PI)===false?"":"checked"}>Incluir mi peso</label><button class="pri ancho" data-mimg="1">Guardar o compartir</button><p class="mut" id="mi-e" role="status" style="margin-top:8px"></p>`);const d=()=>dibuja($("mi"),datosM(st.mes),$("mi-p").checked);$("mi-p").onchange=()=>{guardaL(PI,$("mi-p").checked);d()};d();document.fonts&&Promise.all([400,600,700].map(w=>document.fonts.load(w+" 40px Instrument"))).then(()=>{if($("mi"))d()}).catch(()=>{})}
// La imagen se dibuja aquí mismo: nada sale de tu aparato hasta que tú la compartes
function dibuja(c,x,conPeso){const g=c.getContext("2d"),W=1080,H=1350,M=72,C={esm:"#4ebe7d",zaf:"#67a1eb",ama:"#b58fe7",tur:"#65d0dc",cob:"#e68a58",oro:"#e2be6a"},INK="#f5f3ee",MU="#a8a49a",F=(p,w=400)=>g.font=`${w} ${p}px Instrument, system-ui, sans-serif`,T=(t,X,Y,p,w,col,al="left",mx)=>{F(p,w);g.fillStyle=col;g.textAlign=al;let q=p;while(mx&&g.measureText(t).width>mx&&q>18){q-=2;F(q,w)}g.fillText(t,X,Y)},caja=(X,Y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(X,Y,w,h,r);g.fill()};
 g.textBaseline="alphabetic";g.fillStyle="#141412";g.fillRect(0,0,W,H);
 T("Rutinas Jesús",M,112,38,600,C.oro);const[mm,aa]=nomM(x.m).split(" ");T(mm,M,214,96,700,INK);T(aa,W-M,214,44,400,MU,"right");
 // Calendario: cada círculo azul es un día con entrenamiento
 const col=(W-2*M)/7,a0=(mk(x.F[0]).getDay()+6)%7,y0=300,al=58;["L","M","M","J","V","S","D"].forEach((d,i)=>T(d,M+col*i+col/2,y0-22,26,400,MU,"center"));
 x.F.forEach((f,i)=>{const n=a0+i,X=M+col*(n%7)+col/2,Y=y0+18+Math.floor(n/7)*al,si=x.dias.has(f);if(si){g.fillStyle=C.zaf;g.beginPath();g.arc(X,Y,25,0,7);g.fill()}T(String(i+1),X,Y+9,26,si?700:400,si?"#10203a":f<x.T.iE||f>hoy()?"#5b5850":MU,"center")});
 const y1=y0+18+Math.ceil((a0+x.F.length)/7)*al+4,w=(W-2*M-24)/2,h=132,D=[["zaf","Entrenamientos",x.T.e?`${x.nE} de ${x.T.e}`:String(x.nE),`${cs(x.se,"serie","series")}${x.vol?", "+kilosT(x.vol):""}`],["tur","Cardio",x.T.c?`${x.nC} de ${x.T.c}`:String(x.nC),x.K.length?minC(x.K)+" min":"sesiones"],["esm","Calorías",x.kcal?n1(Math.round(x.kcal.v)):"–","promedio al día"],["tur","Pasos",x.pasos?n1(Math.round(x.pasos.v)):"–","promedio al día"]];
 D.push(conPeso?["ama","Peso",x.peso?n1(r1(x.peso.v))+" kg":"–",x.dp!==null?`${x.dp>0?"+":x.dp<0?"−":""}${n1(Math.abs(x.dp))} kg en el mes`:"promedio reciente"]:["ama","Proteína",x.pr?n1(Math.round(x.pr.v))+" g":"–","promedio al día"],["tur","Sueño",x.sueno?horas(x.sueno.v):"–","promedio por noche"]);
 D.forEach(([k,t,v,s],i)=>{const X=M+(i%2)*(w+24),Y=y1+Math.floor(i/2)*(h+18);caja(X,Y,w,h,24,"#201f1c");caja(X+24,Y+27,10,h-54,5,C[k]);T(t,X+54,Y+46,26,400,MU);T(v,X+54,Y+90,42,700,INK,"left",w-80);T(s,X+54,Y+119,22,400,MU,"left",w-80)});
 const y2=y1+3*(h+18)+26,R=x.R.slice(0,3);if(R.length&&y2+R.length*44<H-70){T(x.R.length===1?"1 récord personal":`${n1(x.R.length)} récords personales`,M,y2+10,30,600,C.oro);R.forEach((r,i)=>{const Y=y2+58+i*42;T(r.n,M,Y,28,400,INK,"left",620);T(pcz(r.z).replace(/\u00a0/g," "),W-M,Y,28,600,INK,"right")})}
 if(!x.fin)T(`Hasta el ${f2(hoy())}`,W-M,112,26,400,MU,"right")}
async function compartir(){const c=$("mi"),e=$("mi-e"),n=`rutinas-jesus-${st.mes}.png`,b=await new Promise(r=>c.toBlob(r,"image/png"));if(!b){e.textContent="No se pudo crear la imagen.";return}const f=new File([b],n,{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({files:[f]});e.textContent="Listo.";return}catch(x){if(x&&x.name==="AbortError"){e.textContent="";return}}}
 const a=document.createElement("a"),u=URL.createObjectURL(b);a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);e.textContent="Imagen guardada en tus descargas."}

/* ---------- al terminar un entrenamiento ---------- */
const FINE="entreno-cierre";
function cierraSes(s){const x=ENLACE.cierre(s,ses()),t=leeL(FINE),min=t&&t.f===s.fecha&&t.m>=5&&t.m<=300?t.m:null,p=x.a&&x.a.vol?Math.round((x.vol/x.a.vol-1)*100):null;
 abreH(x.R.length?x.R.length===1?"Récord personal":x.R.length+" récords personales":"Entrenamiento guardado",resCierre(nomS(s),x,min)+dondeQ(s)+htmlRec(x.R))}
// Confirma en qué fecha quedó y cuánto llevas ese mes
const dondeQ=s=>{const m=datosM(mesDe(s.fecha)),me=ML[+m.m.slice(5)-1];return`<p class="mut">${s.fecha===hoy()?"":`Guardado el ${corta(s.fecha)}. `}Llevas ${deN(m.nE,m.T.e)} en ${me}.</p>`};
const resCierre=(n,x,min)=>`<div class="cie"><b>${esc(n)}</b><div class="dat3">${[min&&["Duración",min>=60?`${Math.floor(min/60)} h${min%60?" "+min%60+" m":""}`:min+" min"],["Series",x.se],x.vol?["Volumen",kilosT(x.vol)]:["Ejercicios",x.ej]].filter(Boolean).map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join("")}</div>${x.a&&x.a.vol&&x.vol?(p=>`<p class="mut">${p?`${Math.abs(p)}% ${p>0?"más":"menos"} volumen que la última vez, el ${corta(x.a.f)}.`:`El mismo volumen que la última vez, el ${corta(x.a.f)}.`}</p>`)(Math.round((x.vol/x.a.vol-1)*100)):""}</div>`;

/* ---------- gestos en Hoy ---------- */
// Deslizar a un lado cambia de día; sobre la tira de días cambia de semana. No estorba a campos, listas ni gráficas
(()=>{let t=null;const v=$("v-hoy"),no="input,select,textarea,[data-lupa],.dias,.chips,a.btn input";
 const puede=n=>{const f=add(st.fecha,n);return n<0?f>=add(ENLACE.inicio,-7):f<=hoy()};
 v.addEventListener("touchstart",e=>{const q=e.touches[0];t=e.touches.length>1||e.target.closest(no)||q.clientX<24||tecleando()?null:{x:q.clientX,y:q.clientY,h:Date.now(),s:!!e.target.closest("#cal"),d:0,on:false}},{passive:true});
 v.addEventListener("touchmove",e=>{if(!t)return;const q=e.touches[0],dx=q.clientX-t.x,dy=q.clientY-t.y;if(!t.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){t=null;return}if(Math.abs(dx)<14||Math.abs(dx)<Math.abs(dy)*1.6)return;t.on=true}
  t.d=dx;const n=(dx>0?-1:1)*(t.s?7:1),ok=t.s||puede(n),w=ok?dx*.45:dx*.12,c=t.s?$("cal"):$("dia-c");c.style.transition="none";c.style.transform=`translateX(${w}px)`;c.style.opacity=String(1-Math.min(.5,Math.abs(w)/220))},{passive:true});
 const fin=()=>{if(!t)return;const z=t;t=null;if(!z.on)return;const c=z.s?$("cal"):$("dia-c"),n=(z.d>0?-1:1)*(z.s?7:1),va=(Math.abs(z.d)>70||Math.abs(z.d)>36&&Date.now()-z.h<260)&&(z.s||puede(n)),q=suave()==="auto";
  if(va){const y=$("pan").scrollTop;ve(add(st.fecha,n));$("pan").scrollTop=y;if(!q){c.style.transform=`translateX(${z.d>0?-44:44}px)`;c.style.opacity=".3";void c.offsetWidth}}
  c.style.transition=q?"none":"transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s";c.style.transform="";c.style.opacity="";setTimeout(()=>{c.style.transition=""},260)};
 v.addEventListener("touchend",fin);v.addEventListener("touchcancel",()=>{if(t){t.d=0;fin()}})})();

const inicio=x=>{if(x&&x.fecha){Object.assign(st,{fecha:x.fecha,dsel:x.dsel,tab:x.tab==="prog"?"prog":"hoy",ed:x.ed??null});$("txt").value=x.txt||"";abrePega(!!x.txt)}pinta()};
const hot=window.claude&&window.claude.hot;hot&&hot.snapshot&&hot.snapshot(()=>{suelta();return{fecha:st.fecha,dsel:st.dsel,tab:st.tab,ed:st.ed,txt:$("txt").value}});
// Llegar aquí desde otra sección es como entrar de nuevo: contraído, arriba y en el día de hoy
window.CIERRA=()=>{suelta();lupa.deja()};
window.ABRE=h=>{history.replaceState(history.state,"",location.pathname+h);if(h==="#strong"){st.tab="hoy";return void vaStrong()}const t={"#progreso":"prog","#mas":"mas","#sincro":"mas","#respaldo":"mas"}[h]||"hoy";if(t==="hoy"){st.fecha=hoy();st.dsel=0;st.ed=null;abrePega(false)}else if(h==="#sincro"||h==="#respaldo")history.replaceState(history.state,"",location.pathname+"#mas");navega(t,{"#sincro":"sincro","#respaldo":"resp"}[h]||null,1);leeMetas()};
pinta();if(hot&&hot.ready)hot.ready(inicio);else if(hot&&hot.data)inicio(hot.data);

/* ---------- datos ---------- */
(async()=>{const C=window.claude,usa=n=>C&&C.use?C.use(n).catch(()=>null):null;
 Promise.resolve(usa("mcp")).then(m=>{st.mcp=m;cab();programa(5000);leeMetas()});
 const db=await usa("db");if(!db){st.listo=true;pinta();return}st.db=db;
 let faltan=3;const t=setTimeout(()=>{if(!st.listo){st.falla="No se alcanzan tus datos todavía. Revisa tu conexión.";cab()}},10000);
 const oye=(q,fn)=>{let v=false;q.onSnapshot(s=>{fn(s);if(!v){v=true;if(!--faltan){st.listo=true;st.falla="";clearTimeout(t);for(const p in cola)vacia(p);cierra();const m=RESPALDO.mensaje();if(m)aviso(m);salud();porDir();leeMetas()}}if(tecleando()){cab();if(st.tab==="hoy")pintaDia()}else pinta()},()=>{clearTimeout(t);st.falla="Se perdió la conexión con tus datos. Vuelve a abrir la página.";cab()})};
 for(const[c,O]of[["dias",st.D],["sesiones",st.S]])oye(db.collection(c),s=>{const hay=new Set(s.docs.map(x=>x.id));for(const x of s.docs)if(!ocupado(c+"/"+x.id))O[x.id]=x.data();for(const k in O)if(!hay.has(k)&&!ocupado(c+"/"+k))delete O[k]});
 oye(db.doc("ajustes/metas"),s=>{if(s.exists&&!ocupado("ajustes/metas"))st.M={...METAS,...s.data()}});
 for(const p in cola)vacia(p)})();
}
