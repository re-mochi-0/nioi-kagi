// 一度開いたら、次からは手元の控えですぐ開く。新しい版は裏で取っておき、次に開いた時に使う
const C='sniff-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:u.origin===location.origin});
    const n=fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
