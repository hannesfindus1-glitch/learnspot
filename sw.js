// Learnspot v192 — network-only service worker.
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('message', event => { if(event.data === 'SKIP_WAITING') event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
