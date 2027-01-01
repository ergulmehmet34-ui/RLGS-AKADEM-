const CACHE_NAME = 'rlgs-akademi-v4';
const PRECACHE_URLS = [
  '/',
  '/manifest.webmanifest',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
  '/assets/aistudio/rlgs-akademi-profil-800_993df029.png',
];

const BYPASS_MEDIA_EXT_RE = /\.(mp4|webm|ogg|mp3|wav|m4a|mov|pdf)$/i;
const BYPASS_MEDIA_PATH_RE = /\/assets\/ingilizce-2-dinleme-|Dinleme_Sinavi/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  // Never intercept HTTP Range requests (required for video/audio streaming & seeking)
  if (request.headers.has('range')) return;

  const url = new URL(request.url);

  // Cache-first for Google Fonts stylesheets & font files
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
    return;
  }

  // Skip cross-origin API, Firebase, analytics, and extension calls
  if (url.origin !== self.location.origin) return;

  // Never cache API routes
  if (url.pathname.startsWith('/api/')) return;

  // Bypass video, audio, and PDF files so native browser streaming & downloads work reliably
  if (
    request.destination === 'video' ||
    request.destination === 'audio' ||
    BYPASS_MEDIA_EXT_RE.test(url.pathname) ||
    BYPASS_MEDIA_PATH_RE.test(url.pathname)
  ) {
    return;
  }

  // Network-first for HTML navigation requests, falling back to cached app shell
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/', copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets (full 200 responses only)
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
