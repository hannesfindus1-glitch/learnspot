// Learnspot v179 – cohesive design
// Learnspot v162: network-only worker, no stale application cache.
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
