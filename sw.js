// Offline cache for Workout Muscle Map. Bump VERSION whenever you upload changed files.
const VERSION = 'muscle-map-v14';
const FILES = [
  './', 'index.html', 'foods.json', 'thumbs.webp', 'manifest.webmanifest', 'three.min.js', 'OrbitControls.js',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'inter-latin-400-normal.woff2', 'inter-latin-500-normal.woff2',
  'inter-latin-600-normal.woff2', 'literata-latin-600-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Page: network first so updates show up, cache when offline. Everything else: cache first.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request.url, { cache: 'no-store' }).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
