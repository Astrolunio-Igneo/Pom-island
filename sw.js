const C='pom-v2',F=['./','index.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Red primero (así llegan las actualizaciones); sin internet usa la copia guardada. No guarda las radios.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||e.request.headers.has('range')||!(u.origin===location.origin||/jsdelivr|fonts\.(googleapis|gstatic)/.test(u.host)))return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
