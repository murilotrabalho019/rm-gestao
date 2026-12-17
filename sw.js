
/* RM Gestão PWA — atualização automática e cache seguro.
   Não toca nos dados do usuário. */
const CACHE = 'rm-gestao-084-shell';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
const APP_URL = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async path => {
      try {
        const url = new URL(path, self.registration.scope).href;
        const response = await fetch(
          new Request(url, { cache: 'reload' })
        );
        if (response.ok) await cache.put(url, response.clone());
      } catch (error) {
        console.warn('RM Gestão: pré-carregamento falhou', path, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith('rm-gestao-') && key !== CACHE)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, { cache: 'no-store' });
      if (response && response.ok) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request) || await cache.match(request);
      if (cached) return cached;

      const wantsHTML =
        request.mode === 'navigate' ||
        request.destination === 'document' ||
        url.pathname.endsWith('/index.html') ||
        url.pathname.endsWith('/');

      if (wantsHTML) {
        const app = await cache.match(APP_URL) || await caches.match(APP_URL);
        if (app) return app;
      }
      return Response.error();
    }
  })());
});
