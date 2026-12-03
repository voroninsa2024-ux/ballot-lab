const PREFIX='ballot-lab:'+self.registration.scope+':';
const CACHE=PREFIX+'v1';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate')e.respondWith(fetch(r).then(v=>v.ok?v:caches.match('./index.html')).catch(()=>caches.match('./index.html')));
else e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));});