/* Ludothèque de Poche — fonctionne sans Internet */
const VERSION = 'ludotheque-2.0.3';
const FICHIERS = [
  './', './index.html', './style.css', './app.js', './manifest.json',
  './images/icon-180.png', './images/icon-192.png', './images/icon-512.png',
  './images/face1.jpg', './images/face2.jpg', './images/face3.jpg',
  './images/face4.jpg', './images/face5.jpg', './images/face6.jpg',
  './polices/outfit-latin-600-normal.woff2', './polices/outfit-latin-700-normal.woff2', './polices/outfit-latin-800-normal.woff2',
  './polices/inter-latin-400-normal.woff2', './polices/inter-latin-500-normal.woff2', './polices/inter-latin-600-normal.woff2',
  './polices/inter-latin-700-normal.woff2', './polices/inter-latin-800-normal.woff2'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Le cache répond tout de suite, puis la version en ligne remplace la copie pour la prochaine fois.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((enCache) => {
        const reseau = fetch(req, { cache: 'no-cache' })
          .then((rep) => { if (rep && rep.ok) cache.put(req, rep.clone()); return rep; })
          .catch(() => enCache);
        return enCache || reseau;
      })
    )
  );
});
