const V="ss-7f872e9d46",SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","fonts/avenir-next-bold.woff2","fonts/avenir-next-regular.woff2","fonts/fonts.css","fonts/futura-book.woff2","fonts/futura-heavy.woff2","fonts/open-sauce-sans-latin-400-italic.woff2","fonts/open-sauce-sans-latin-400-normal.woff2","fonts/open-sauce-sans-latin-700-italic.woff2","fonts/open-sauce-sans-latin-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const page=r.mode==="navigate"||u.pathname.endsWith("/index.html");
 e.respondWith(page?fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put("index.html",c));return x}).catch(()=>caches.match("index.html")):caches.match(r).then(m=>m||fetch(r)))});
