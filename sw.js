// Lets the app open with no internet connection.
// Bump VERSION whenever you change index.html so phones pick up the new copy.
const VERSION = 'habits-v13';
const FILES = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './fonts/urbanist.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Evening reminder. It never names your habits, so it's safe on a lock screen.
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(m.title || 'How did today go?', {
    body: m.body || 'Tap to tick off what you did.',
    icon: './icons/icon-192.png', badge: './icons/badge.png', tag: 'evening', renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) { w.postMessage('open-today'); return w.focus(); }
    return self.clients.openWindow('./');
  }));
});

// Network first (so updates show up), cached copy when offline.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Only handle this app's own pages and files, never /api (sync).
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
