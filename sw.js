const C="magical-run-v7-1";
const A=["./","index.html","game.css?v=7","game.js?v=7","art-wide.webp","art-portrait.webp","items.webp","sky.webp","font-title.woff2","font-sub.woff2","font-heebo400.woff2","font-heebo700.woff2"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n;})))});
