/* FjordPulse service worker — offline-first after the first visit. */
const VERSION = 'fjordpulse-v2';
const SHELL = `${VERSION}-shell`;
const RUNTIME = `${VERSION}-runtime`;

// App files use stable names so the whole experience can be precached.
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/app.js',
  './assets/style.css',
  './wasm/grid_core.wasm',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './images/hydropower.webp',
  './images/fjord-crossing.webp',
  './images/the-deep.webp',
  './fonts/instrument-serif-normal-latin.woff2',
  './fonts/instrument-serif-normal-latin-ext.woff2',
  './fonts/instrument-serif-italic-latin.woff2',
  './fonts/instrument-serif-italic-latin-ext.woff2',
  './fonts/manrope-normal-latin.woff2',
  './fonts/manrope-normal-latin-ext.woff2',
  './fonts/jetbrains-mono-normal-latin.woff2',
  './fonts/jetbrains-mono-normal-latin-ext.woff2',
  './og-image.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !key.startsWith(VERSION))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Page loads: fresh HTML when online, cached shell when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(async () => {
          const cached = await caches.match('./index.html');
          return cached || caches.match('./') || Response.error();
        }),
    );
    return;
  }

  // Static files: cache first, then fill the runtime cache on the fly.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(RUNTIME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => Response.error());
    }),
  );
});
