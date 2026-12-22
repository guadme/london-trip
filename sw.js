const CACHE = "londres-v28";
const ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "tickets/nhm-admission-2026-12-30.pdf",
  "tickets/british-museum-2026-12-31.pdf",
  "img/food/ralphs-1.jpg", "img/food/ralphs-2.jpg", "img/food/ralphs-3.jpg",
  "img/food/joejuice-1.jpg", "img/food/joejuice-2.jpg", "img/food/joejuice-3.jpg",
  "img/food/meathead-1.jpg", "img/food/meathead-2.jpg", "img/food/meathead-3.jpg",
  "img/food/swissbutter-1.jpg", "img/food/swissbutter-2.jpg", "img/food/swissbutter-3.jpg",
  "img/food/junk-1.jpg", "img/food/junk-2.jpg", "img/food/junk-3.jpg",
  "img/food/krispy-1.jpg", "img/food/krispy-2.jpg", "img/food/krispy-3.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // enlaces externos → red
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() =>
      caches.match(e.request).then(hit => hit || caches.match("index.html"))
    )
  );
});
