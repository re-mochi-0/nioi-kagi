// 通信できれば新しい版を、2.5秒待っても来なければ手元の控えを使う
const C='sniff-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-180.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:u.origin===location.origin});
    const n=fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(!h)return n;e.waitUntil(n.catch(()=>{}));if(u.origin!==location.origin)return h;return Promise.race([n.then(r=>r.ok?r:h).catch(()=>h),new Promise(r=>setTimeout(r,2500,h))])}))});
