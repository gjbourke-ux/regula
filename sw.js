const id='regula-v1-'+self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','./index.html','./192.png','./512.png','./app.webmanifest'])))
self.onfetch=e=>e.respondWith(caches.open(id).then(async c=>await c.match(e.request)||fetch(e.request)))
