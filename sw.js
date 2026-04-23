const CACHE = 'loggd-v5';
const APP_BASE = new URL('./', self.location).href;
const ASSETS = [
  APP_BASE,
  new URL('index.html', APP_BASE).href,
  new URL('manifest.json', APP_BASE).href,
  new URL('icon-192.png', APP_BASE).href,
  new URL('icon-512.png', APP_BASE).href
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;

  const requestUrl = new URL(e.request.url);
  const isSameOrigin = requestUrl.origin === self.location.origin;
  const appShellUrl = new URL('index.html', APP_BASE).href;

  if(e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match(appShellUrl))
    );
    return;
  }

  if(!isSameOrigin) return;

  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
