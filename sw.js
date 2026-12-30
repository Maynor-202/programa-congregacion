const CACHE = 'programa-congregacion-v81-informes-independiente';
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'img/sesion-secretario.jpg', 'img/sesion-secretario-dentro.jpg', 'img/sesion-coordinador.jpg', 'img/sesion-coordinador-dentro.jpg', 'img/sesion-sp.jpg', 'img/sesion-sp-dentro.jpg', 'img/sesion-vymc.jpg', 'img/sesion-vymc-dentro.jpg', 'img/historial-jesus.jpg', 'img/informes-predican.jpg', 'img/grupo-manos.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  /* La guía semanal siempre se pide en vivo, nunca desde la caché. */
  if (new URL(e.request.url).pathname.indexOf('/api/') >= 0) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
