// Minimal service worker (Artem 09.12): lets Android offer «Установить» (app icon on the home screen).
// It does NOT cache anything — every launch loads the newest version from the site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request));
});
