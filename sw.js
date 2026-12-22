// שומר רק את הדף עצמו, כדי שהאפליקציה תיפתח גם בלי קליטה. פרטי הזמנות לא עוברים כאן.
const C = 'pashut-app-1';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.add('./'); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(function (c) { return c.put('./', k); })); }
    return r;
  }).catch(function () { return caches.match('./'); }));
});
