const CACHE_NAME = "repertorio-cache-v1";

const FILES = [
  "./",
  "./index.html",
  "./app.js",
  "./repertorio.csv",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});