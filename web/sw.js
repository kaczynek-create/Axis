const CACHE='axis-030-r2';
const ASSETS=['./','./style.css','./app.mjs','./model.mjs','./db.mjs','./axis.webmanifest','./icons/axis.svg','./icons/192.png','./icons/512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('axis-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;if(event.request.mode==='navigate'){event.respondWith(caches.match('./').then(hit=>hit||fetch(event.request)));return}event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)))});
