// Minimal service worker: just enough for "installable" + works once added, fully optional offline caching
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // Pass-through: always get the latest version online, no stale caching
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
