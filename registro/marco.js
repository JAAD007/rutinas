// Lo que comparten las cinco secciones: copia para abrir sin conexión, versión nueva, menú, cambio de sección sin recargar y jalar para sincronizar
const MIA=["registro", "nutricion", "rutinas"][0],PARTES=["registro","rutinas","nutricion"];
// Esta página puede ser la principal o ir dentro de ella, en su propio cuadro
window.DENTRO=(()=>{try{return window.top!==window&&!!window.top.MARCO&&window.top.MARCO.v===1}catch{return false}})();
if(!window.DENTRO&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
// Se abre al instante la copia guardada y se busca una versión nueva al abrir y también al volver: el teléfono retoma la app sin abrirla otra vez.
// Si acabas de llegar y no has tocado nada, cambia sola. Si ya la estás usando, te avisa y tú decides
window.NUEVA=(()=>{if(!("serviceWorker" in navigator)||!(location.protocol==="https:"||location.hostname==="localhost"))return null;
 const sw=navigator.serviceWorker,arriba=()=>window.DENTRO?window.top.NUEVA:window.NUEVA,R=window.DENTRO?null:Promise.all(["registro", "nutricion", "rutinas"].map(a=>sw.register("../"+a+"/sw.js").catch(()=>null)));
 let habia=!!sw.controller,llego=performance.now(),toco=false,lista=false,ult=Date.now();
 const libre=()=>{const a=document.activeElement;return!/^(INPUT|TEXTAREA|SELECT)$/.test(a&&a.tagName||"")&&!document.querySelector("dialog[open]")&&!window.OCUPADO},quieto=()=>!toco&&performance.now()-llego<20000;
 // La página principal se lleva a las otras dos al recargarse: también cuenta lo que pase en la que está a la vista
 const todas=f=>f(window)&&[...document.querySelectorAll("iframe.cuadro")].every(e=>{try{return!e.contentWindow.NUEVA||f(e.contentWindow)}catch{return true}});
 function entra(){if(!lista)return;if(window.DENTRO){if(window.DORMIDA&&!window.OCUPADO)return location.reload();if(libre()&&arriba().quieto())return location.reload();return arriba().avisa()}
  if(todas(w=>w.NUEVA.libre())&&quieto())return location.reload();avisa()}
 function avisa(){if(document.getElementById("nueva")||!todas(w=>!w.OCUPADO))return;const e=document.createElement("div");e.id="nueva";e.setAttribute("role","status");e.innerHTML="<span>Hay una versión nueva</span><button>Actualizar</button><button class=\"x\" aria-label=\"Después\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 7l10 10M17 7 7 17\"/></svg></button>";e.children[1].onclick=()=>location.reload();e.lastChild.onclick=()=>e.remove();document.body.append(e)}
 async function busca(){ult=Date.now();for(const r of await R)if(r)r.update().catch(()=>{})}
 // Para el botón de Más: dice si encontró algo y espera a que quede instalado
 async function revisa(){if(!navigator.onLine)return"sin";const L=(await R).filter(Boolean);ult=Date.now();try{await Promise.all(L.map(r=>r.update()))}catch{return"sin"}const P=L.map(r=>r.installing||r.waiting).filter(Boolean);if(!P.length)return lista?"nueva":"igual";
  await Promise.race([Promise.all(P.map(w=>new Promise(s=>{const v=()=>{if(w.state==="activated"||w.state==="redundant")s()};v();w.addEventListener("statechange",v)}))),new Promise(s=>setTimeout(s,15000))]);return"nueva"}
 const vuelve=()=>{if(document.hidden)return;llego=performance.now();toco=false;if(lista)entra();else if(!window.DENTRO&&Date.now()-ult>15000)busca()};
 sw.addEventListener("controllerchange",()=>{if(!habia){habia=true;return}lista=true;entra()});
 document.addEventListener("visibilitychange",vuelve);addEventListener("pageshow",e=>{if(e.persisted)vuelve()});
 for(const t of["pointerdown","keydown"])addEventListener(t,()=>{toco=true;if(window.DENTRO)try{arriba().toca()}catch{}},{capture:true,passive:true});
 return{libre,quieto,avisa,busca,revisa,toca(){toco=true}}})();
// Chrome ofrece instalar a la página, no solo en su menú. Se guarda la oferta para el botón de Más. Solo en la dirección propia de las rutinas
window.INSTALA=window.DENTRO||/^\/recetario\//.test(location.pathname)?null:(()=>{let o=null;const avisa=()=>dispatchEvent(new Event("instalable"));addEventListener("beforeinstallprompt",e=>{e.preventDefault();o=e;avisa()});addEventListener("appinstalled",()=>{o=null;avisa()});
 return{puede:()=>!!o,async pide(){const e=o;o=null;let r="";try{await e.prompt();r=(await e.userChoice).outcome}catch{}avisa();return r}}})();
window.MENU={marca(k){for(const a of document.querySelectorAll("#menu a"))a.dataset.m===k?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}};
// Al cerrar el teclado, Safari puede dejar la página corrida
document.addEventListener("focusout",()=>setTimeout(()=>{if(!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){scrollTo(0,0);if(window.DENTRO)window.top.scrollTo(0,0)}},80));

/* ---------- cambiar de sección sin recargar ---------- */
// La página que abriste es la principal. Las otras dos se preparan en un cuadro cada una y quedan abiertas: cambiar solo las muestra.
// Si un cuadro no responde, o si lo apagas en Más, se navega como siempre
if(!window.DENTRO)window.MARCO=(()=>{
 const C={},NOM={registro:"Hoy y Progreso",rutinas:"Entrenar",nutricion:"Comida"},off=()=>{try{return!!window.SIN_MARCO||localStorage.getItem("sin-marco")==="1"}catch{return true}};
 let activa=MIA,turno=0;const vent=a=>a===MIA?window:C[a]&&C[a].listo?C[a].el.contentWindow:null,dir=(a,h)=>"../"+a+"/"+(h||"");
 // El espacio de la cámara y de la barra inferior del iPhone solo lo conoce la página principal
 const bordes=()=>{const e=document.createElement("div");e.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)";document.body.append(e);const s=getComputedStyle(e),r=[s.paddingTop,s.paddingBottom];e.remove();return r};
 const pasaB=()=>{const[a,b]=bordes();for(const k in C)try{const s=C[k].el.contentDocument.documentElement.style;s.setProperty("--sat",a);s.setProperty("--sab",b)}catch{}};
 function crea(a){const el=document.createElement("iframe");el.className="cuadro";el.title=NOM[a];el.inert=true;el.setAttribute("aria-hidden","true");C[a]={el,listo:false,esp:[]};el.src=dir(a);document.body.append(el);return C[a]}
 // Cada cuadro avisa cuando terminó de cargar, también si se recarga solo por una versión nueva
 function lista(a,w){const c=C[a];if(!c||c.el.contentWindow!==w)return;c.listo=typeof w.ABRE==="function";w.DORMIDA=activa!==a;pasaB();if(c.listo)for(const f of c.esp.splice(0))f()}
 const espera=c=>c.listo?Promise.resolve(true):new Promise(r=>{const t=setTimeout(()=>r(false),3000);c.esp.push(()=>{clearTimeout(t);r(true)})});
 function duerme(a){const w=vent(a);if(!w)return;try{const f=w.document.activeElement;f&&f!==w.document.body&&f.blur&&f.blur();for(const d of w.document.querySelectorAll("dialog[open]"))d.close();w.CIERRA&&w.CIERRA()}catch{}w.DORMIDA=true;w.dispatchEvent(new Event("duerme"))}
 function muestra(a){const de=activa;if(de!==a)duerme(de);activa=a;for(const k in C){const v=k===a,e=C[k].el;e.classList.toggle("v",v);e.inert=!v;v?e.removeAttribute("aria-hidden"):e.setAttribute("aria-hidden","true")}
  for(const e of document.body.children)if(!e.classList.contains("cuadro")&&e.tagName!=="SCRIPT"&&e.id!=="nueva")e.inert=a!==MIA;document.body.classList.toggle("tapada",a!==MIA);const w=vent(a);w.DORMIDA=false;w.dispatchEvent(new Event("despierta"));if(a!==MIA)try{w.focus()}catch{}}
 async function ir(a,h="",atras){if(off()||!PARTES.includes(a)){location.href=dir(a,h);return}const t=++turno;
  if(a!==MIA&&!vent(a)){const ok=await espera(C[a]||crea(a));if(t!==turno)return;if(!ok||!vent(a)){location.href=dir(a,h);return}}
  if(!atras)history.pushState({q:a,h},"",a===MIA?location.pathname+h:location.href);muestra(a);vent(a).ABRE(h)}
 // El botón Atrás del teléfono: cada cambio de sección deja su paso
 addEventListener("popstate",ev=>{const s=ev.state,q=s&&PARTES.includes(s.q)?s.q:null,b=q||MIA;if(off())return;
  const w=vent(activa),d=w&&activa!==MIA&&b!==activa&&w.document.querySelector("dialog[open]");if(d){ev.stopImmediatePropagation();d.close();history.pushState({q:activa,h:w.location.hash},"",location.href);return}
  if(q){ev.stopImmediatePropagation();ir(q,s.h||"",true)}else if(activa!==MIA){turno++;muestra(MIA)}});
 const s0=history.state;
 addEventListener("load",()=>{if(off())return;if(s0&&PARTES.includes(s0.q)&&s0.q!==MIA)ir(s0.q,s0.h||"",true).then(()=>history.replaceState(s0,"",location.href));
  setTimeout(()=>{if(!off())for(const a of PARTES)if(a!==MIA&&!C[a])crea(a)},1200)});
 addEventListener("resize",()=>setTimeout(pasaB,60));
 return{v:1,ir,lista,off,get activa(){return activa},renueva(a){const c=C[a];if(c){c.listo=false;try{c.el.contentWindow.location.reload()}catch{}}}}})();
else addEventListener("load",()=>window.top.MARCO.lista(MIA,window));
// Los enlaces entre secciones pasan por aquí
addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;const a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download"))return;const u=new URL(a.href),m=/^(.*\/)(registro|rutinas|nutricion)\/$/.exec(u.pathname),M=window.DENTRO?window.top.MARCO:window.MARCO;if(u.origin!==location.origin||!m||!location.pathname.startsWith(m[1])||M.off())return;e.preventDefault();M.ir(m[2],u.hash)});

/* ---------- jalar para sincronizar ---------- */
(()=>{const pan=document.getElementById("pan");if(!pan)return;let t=null,va=false,e=null;const alto=56,arma=()=>{if(e)return;e=document.createElement("div");e.id="jala";e.setAttribute("role","status");e.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.500-5.800M20 4v4.500h-4.500"/></svg><span></span>';document.body.append(e)},pon=(x,y,g)=>{arma();if(e.lastChild.textContent!==x)e.lastChild.textContent=x;e.style.transform=`translate(-50%,${y}px)`;e.style.opacity=Math.min(1,Math.max(0,(y+14)/40));if(g!=null)e.firstChild.style.transform=`rotate(${g}deg)`},quita=()=>{if(!e)return;e.classList.add("s");e.classList.remove("g");e.style.transform="translate(-50%,-50px)";e.style.opacity=0};
 pan.addEventListener("touchstart",ev=>{const q=ev.touches[0];t=!va&&pan.scrollTop<=0&&ev.touches.length===1&&!window.OCUPADO&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)&&!ev.target.closest("input[type=range],.cuerpo")?{x:q.clientX,y:q.clientY,d:0}:null},{passive:true});
 pan.addEventListener("touchmove",ev=>{if(!t)return;const q=ev.touches[0],dx=q.clientX-t.x,dy=q.clientY-t.y;if(!t.on){if(dy<0||Math.abs(dx)>dy||pan.scrollTop>0){if(Math.abs(dx)>4||dy<-2)t=null;return}if(ev.cancelable)ev.preventDefault();else{t=null;return}if(dy<14)return;t.on=true;arma();e.classList.remove("s","g")}
  if(ev.cancelable)ev.preventDefault();t.d=Math.min(84,(dy-14)*.5);pon(t.d>=alto?"Suelta para sincronizar":"Jala para sincronizar",t.d-14,t.d*4)},{passive:false});
 const fin=async()=>{if(!t)return;const d=t.d,on=t.on;t=null;if(!on)return;e.classList.add("s");if(d<alto)return quita();va=true;const N=window.NUBE,ver=(x,ms)=>{pon(x,34);e.classList.remove("g");setTimeout(()=>{va=false;quita()},ms)};
  if(!N||!N.cfg())return ver("Conecta este aparato en Más, Sincronización",2600);pon("Sincronizando…",34);e.classList.add("g");const h=Date.now();{const n=window.DENTRO?window.top.NUEVA:window.NUEVA;if(n)n.busca()}await new Promise(r=>setTimeout(r,350));if(!N.ocupada())await N.ahora().catch(()=>{});while(N.ocupada()&&Date.now()-h<35000)await new Promise(r=>setTimeout(r,150));ver(N.falla()?"No se pudo sincronizar. Tus cambios siguen aquí":"Sincronizado",N.falla()?2600:1100)};
 pan.addEventListener("touchend",fin);pan.addEventListener("touchcancel",()=>{if(t){t.d=0;fin()}})})();
