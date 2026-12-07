const CACHE_SHELL = 'math315-pwa-shell-v1';
const CACHE_CDN = 'math315-pwa-cdn-v1';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './login.html',
  './auth.js',
  './pwa-register.js',
  './manifest.webmanifest',
  './soalsd.html',
  './soal.html',
  './soal_smp.js',
  './smpdiknasdoc.html',
  './rumus-smp.html',
  './cpnsbaru1.html',
  './cpnsbaru.html',
  './cpnsbaru.js',
  './data/rumus-smp.json',
  './qrcode.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

const CDN_HOSTS = new Set([
  'cdnjs.cloudflare.com',
  'www.gstatic.com'
]);

const NETWORK_ONLY_HOSTS = new Set([
  'math314-app-default-rtdb.firebaseio.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'www.googleapis.com',
  'math315.vercel.app',
  'math315.id'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_SHELL).then((cache) => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const validCaches = new Set([CACHE_SHELL, CACHE_CDN]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !validCaches.has(key))
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

async function cacheFirst(request, cacheName, ignoreSearch) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: Boolean(ignoreSearch) });
  if (cached) return cached;

  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request, cacheName, ignoreSearch) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: Boolean(ignoreSearch) });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallback = await cache.match('./index.html');
      if (fallback) return fallback;
    }
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (NETWORK_ONLY_HOSTS.has(url.hostname)) return;

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/api/')) return;
    if (url.pathname.includes('/icons/') || url.pathname.endsWith('manifest.webmanifest')) {
      event.respondWith(cacheFirst(request, CACHE_SHELL, true));
      return;
    }
    event.respondWith(networkFirst(request, CACHE_SHELL, true));
    return;
  }

  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(cacheFirst(request, CACHE_CDN, false));
  }
});
