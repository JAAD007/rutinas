// Abre al instante la copia guardada, con o sin conexión. El navegador busca una versión nueva cada vez que entras.
const COPIA='rj-registro-8ec8fd2428';
const ARCHIVOS=["./", "marco.js?v=8ec8fd2428", "almacen.js?v=8ec8fd2428", "enlace.js?v=8ec8fd2428", "nube.js?v=8ec8fd2428", "ejercicios.js?v=8ec8fd2428", "logic.js?v=8ec8fd2428", "plan.js?v=8ec8fd2428", "respaldo.js?v=8ec8fd2428", "app.js?v=8ec8fd2428", "conecta.js?v=8ec8fd2428", "manifest.webmanifest", "mancuerna-180.png", "mancuerna-192.png", "letra.woff2"];
self.addEventListener('install',ev=>{self.skipWaiting();ev.waitUntil(caches.open(COPIA).then(c=>c.addAll(ARCHIVOS.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',ev=>ev.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rj-registro-')&&k!==COPIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const guardado=r=>caches.open(COPIA).then(c=>c.match(r));
self.addEventListener('fetch',ev=>{
 const url=new URL(ev.request.url);
 if(ev.request.method!=='GET'||url.origin!==location.origin)return;
 if(ev.request.mode!=='navigate'){ev.respondWith(guardado(ev.request).then(r=>r||fetch(ev.request)).catch(()=>Response.error()));return}
 ev.respondWith(guardado('./').then(r=>r||fetch(ev.request)).catch(()=>Response.error()));
});
