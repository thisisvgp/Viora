// Keeps the app itself available offline. Your songs are not stored here.
const CACHE='viora-shell-3';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith('viora-shell-')&&k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
// Try the server first so updates arrive; fall back to the saved copy when it is off or slow.
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const saved=await cache.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await cache.match('./index.html'):undefined);
    const fresh=fetch(e.request).then(r=>{if(r.ok&&FILES.some(f=>new URL(f,location).pathname===url.pathname))cache.put(e.request,r.clone());return r});
    if(!saved)return fresh;
    const timeout=new Promise(res=>setTimeout(res,2500,saved));
    return Promise.race([fresh.then(r=>r.ok?r:saved,()=>saved),timeout]);
  })());
});
