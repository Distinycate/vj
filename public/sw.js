const CACHE_NAME = 'vocab-journey-cache-v4';
const ASSETS_TO_CACHE = [
  '/manifest.json',
  '/globe.svg',
  '/favicon.ico'
];

// Static assets & public read-only learning shells (zero user PII, never caches /api/*)
const STATIC_CACHE_ALLOWLIST = [
  '/manifest.json',
  '/globe.svg',
  '/favicon.ico',
  '/challenge/grammar-bible',
  '/challenge/grammar',
  '/challenge/worksheets',
  '/challenge/speaking',
];

const STATIC_PREFIX_ALLOWLIST = [
  '/_next/static/',
  '/icons/',
  '/images/',
  '/audio/',
];

function isCacheableStaticPath(pathname) {
  if (STATIC_CACHE_ALLOWLIST.includes(pathname)) return true;
  return STATIC_PREFIX_ALLOWLIST.some((prefix) => pathname.startsWith(prefix));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const pathname = url.pathname;
  if (pathname === '/students_season2_summary.csv') {
    event.waitUntil(
      caches.keys().then((keys) =>
        Promise.all(keys.map(async (key) => (await caches.open(key)).delete(event.request, { ignoreSearch: true })))
      )
    );
    return;
  }

  // Strictly limit SW caching to static assets only (never HTML pages, APIs, or user data)
  if (!isCacheableStaticPath(pathname)) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const cacheControl = (response.headers.get('cache-control') || '').toLowerCase();
        if (
          response &&
          response.status === 200 &&
          response.type === 'basic' &&
          !cacheControl.includes('no-store') &&
          !cacheControl.includes('private')
        ) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
