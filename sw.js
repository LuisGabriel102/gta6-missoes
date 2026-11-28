// Funcionamento sem internet (Workbox 7, MIT). Mapa e fotos ficam guardados depois da primeira vez.
importScripts('vendor/workbox/workbox-sw.js');
workbox.setConfig({modulePathPrefix: 'vendor/workbox/', debug: false});
const {registerRoute} = workbox.routing;
const {NetworkFirst, StaleWhileRevalidate, CacheFirst} = workbox.strategies;
const {ExpirationPlugin} = workbox.expiration;
registerRoute(({request}) => request.mode === 'navigate', new NetworkFirst({cacheName: 'guia-paginas', networkTimeoutSeconds: 4}));
registerRoute(({url}) => url.pathname.endsWith('.json'), new StaleWhileRevalidate({cacheName: 'guia-dados'}));
registerRoute(({url}) => url.pathname.includes('/vendor/') || url.pathname.endsWith('.webmanifest') || url.pathname.includes('/icone-'), new StaleWhileRevalidate({cacheName: 'guia-libs'}));
registerRoute(({url}) => url.pathname.includes('/tiles/'), new CacheFirst({cacheName: 'guia-mapa', plugins: [new ExpirationPlugin({maxEntries: 8000, maxAgeSeconds: 60 * 60 * 24 * 120})]}));
registerRoute(({url}) => url.pathname.includes('/fotos/'), new CacheFirst({cacheName: 'guia-fotos', plugins: [new ExpirationPlugin({maxEntries: 400})]}));
registerRoute(({url}) => url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com'), new StaleWhileRevalidate({cacheName: 'guia-fontes'}));
registerRoute(({url}) => url.hostname === 'i.ytimg.com', new CacheFirst({cacheName: 'guia-capas', plugins: [new ExpirationPlugin({maxEntries: 200})]}));
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
