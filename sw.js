// Guarda solo la "cáscara" de la app (ícono y pantalla de carga). Los datos del club siempre se piden en línea.
var V = 'alborada-v1', ARCH = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ARCH); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (x) { var c = x.clone(); caches.open(V).then(function (ch) { ch.put(r, c); }); return x; }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('index.html'); }); }));
});
