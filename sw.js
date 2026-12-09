// ============================================================
// Service worker Menteri Cafe (PWA)
// - Hanya file statis di repository ini yang di-cache (agar cepat & bisa dibuka saat sinyal jelek).
// - Panggilan data ke Apps Script (script.google.com /exec) TIDAK PERNAH di-cache: data selalu baru.
// - Naikkan CACHE_VERSION setiap upload index.html baru agar HP mengambil versi terbaru.
// ============================================================
var CACHE_VERSION = 'menteri-v69-1';
var STATIC = ['./', './index.html', './config.js', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE_VERSION).then(function (c) { return c.addAll(STATIC); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE_VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;                 // POST ke Apps Script: lewat langsung
  if (url.origin !== self.location.origin) return;  // Google, font, gambar luar: tidak disentuh
  var path = url.pathname;
  var networkFirst = req.mode === 'navigate' || /\/(index\.html|config\.js)?$/.test(path) || /config\.js$/.test(path);
  if (networkFirst) {
    // Halaman & config: ambil yang terbaru dulu, pakai cache hanya bila offline.
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE_VERSION).then(function (c) { c.put(req.mode === 'navigate' ? './index.html' : req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); }); }));
    return;
  }
  // Ikon & manifest: dari cache dulu.
  e.respondWith(caches.match(req).then(function (r) { return r || fetch(req); }));
});
