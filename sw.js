/* Ek Din service worker: the whole app works offline after the first visit.
   App files: cache first, refreshed in the background. Google Fonts: cached on first use. */
const VERSION = 'ekdin-v2';
const APP = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/core.js', 'js/i18n.js', 'js/art.js', 'js/widgets.js', 'js/app.js',
  'data/careers/wildlife-vet.js', 'data/careers/marine-biologist.js', 'data/careers/sound-engineer.js',
  'data/careers/forensic-accountant.js', 'data/careers/drone-pilot.js', 'data/careers/actuary.js',
  'data/careers/air-traffic-controller.js', 'data/careers/chip-designer.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(APP)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== 'ekdin-fonts').map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('ekdin-fonts').then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }).catch(() => hit))));
    return;
  }
  if (url.origin !== self.location.origin) return;

  e.respondWith(caches.open(VERSION).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || (req.mode === 'navigate' ? c.match('index.html') : undefined));
    return hit || net;
  })));
});
