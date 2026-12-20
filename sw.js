/* Galaxy POS service worker: always fetch the newest files first, use cache only when offline */
const CACHE="gp-cache-v3";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    fetch(r,{cache:"no-store"}).then(res=>{
      if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}
      return res;
    }).catch(()=>caches.match(r).then(m=>m||caches.match("index.html")))
  );
});
