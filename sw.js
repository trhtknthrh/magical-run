const C="platform934-worlds-v902";
const A=["./","index.html","game.css?v=902","font-title.woff2?v=902","font-sub.woff2?v=902","font-heebo400.woff2?v=902","font-heebo700.woff2?v=902"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 if(e.request.mode==="navigate"){
  e.respondWith(fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put("index.html",c));return n;}).catch(()=>caches.match("index.html")));
  return;
 }
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n;})));
});
