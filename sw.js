const C='asp-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','privacidad.html'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
