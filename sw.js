'use strict';
/* ALCHEMIST PICKS PWA v4.0.0 — Offline-First Service Worker */
const CACHE_NAME = 'alchemist-picks-pwa-v4.0.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './404.html',
  './css/tokens.css',
  './css/layout.css',
  './css/components.css',
  './css/admin.css',
  './js/i18n.js',
  './js/data.js',
  './js/storage.js',
  './js/ui-core.js',
  './js/storefront.js',
  './js/modals.js',
  './js/ai-assistants.js',
  './js/admin.js',
  './js/app.js',
  './logo.svg',
  './logo-transparent.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './icon-monochrome.svg',
  './icon-monochrome-192.png',
  './icon-monochrome-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Bypass live IP geolocation & Cloudflare trace endpoints so location detection stays fresh
  if (url.pathname.includes('/cdn-cgi/trace') || /ipapi\.co|ipwho\.is|freeipapi\.com/i.test(url.hostname)) {
    return;
  }

  // Navigation requests: Network-First with offline fallback to cached index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Google Fonts: Cache-First with network update
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Same-origin static assets: Stale-While-Revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetchPromise = fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || fetchPromise;
      })
    );
  }
});
