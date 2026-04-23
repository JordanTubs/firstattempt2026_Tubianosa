const CACHE_NAME = 'ateneo-docs-v2';
const APP_SHELL = ['/', '/index.html', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const urlsToCache = await collectInstallUrls();

      await Promise.all(
        urlsToCache.map(async (url) => {
          try {
            await cache.add(new Request(url, { cache: 'reload' }));
          } catch (error) {
            console.warn('[sw] Failed to cache during install:', url, error);
          }
        }),
      );

      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }

          return Promise.resolve(false);
        }),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  if (requestUrl.origin === self.location.origin) {
    event.respondWith(handleStaticRequest(request));
  }
});

async function handleNavigationRequest(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const networkResponse = await fetch(request);
    await cache.put(request, networkResponse.clone());
    await cache.put('/', networkResponse.clone());
    return networkResponse;
  } catch (error) {
    const cachedResponse = (await cache.match(request)) || (await cache.match('/')) || (await cache.match('/index.html'));
    if (cachedResponse) {
      return cachedResponse;
    }

    throw error;
  }
}

async function handleStaticRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    void refreshCache(cache, request);
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    await storeIfCacheable(cache, request, networkResponse);
    return networkResponse;
  } catch (error) {
    const offlineResponse = await cache.match(request, { ignoreSearch: true });
    if (offlineResponse) {
      return offlineResponse;
    }

    throw error;
  }
}

async function refreshCache(cache, request) {
  try {
    const networkResponse = await fetch(request);
    await storeIfCacheable(cache, request, networkResponse);
  } catch (error) {
    console.warn('[sw] Background refresh failed:', request.url, error);
  }
}

async function storeIfCacheable(cache, request, response) {
  if (!response || !response.ok || response.type === 'opaque') {
    return;
  }

  await cache.put(request, response.clone());
}

async function collectInstallUrls() {
  const urls = new Set(APP_SHELL);

  try {
    const homeResponse = await fetch('/', { cache: 'no-store' });
    if (homeResponse.ok) {
      const homeHtml = await homeResponse.text();
      extractSameOriginUrls(homeHtml).forEach((url) => urls.add(url));
    }
  } catch (error) {
    console.warn('[sw] Could not inspect the home page during install:', error);
  }

  try {
    const manifestResponse = await fetch('/manifest.json', { cache: 'no-store' });
    if (manifestResponse.ok) {
      const manifest = await manifestResponse.json();
      for (const icon of manifest.icons ?? []) {
        if (typeof icon.src === 'string' && icon.src.startsWith('/')) {
          urls.add(icon.src);
        }
      }
    }
  } catch (error) {
    console.warn('[sw] Could not inspect the manifest during install:', error);
  }

  return Array.from(urls);
}

function extractSameOriginUrls(html) {
  const urls = new Set();
  const assetPattern = /(?:src|href)=["']([^"']+)["']/g;
  let match = assetPattern.exec(html);

  while (match) {
    const assetUrl = match[1];
    if (assetUrl.startsWith('/')) {
      urls.add(assetUrl);
    }
    match = assetPattern.exec(html);
  }

  return Array.from(urls);
}
