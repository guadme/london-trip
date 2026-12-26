const CACHE = "londres-v43";
const ASSETS = [
  "./",
  "index.html",
  "styles.css?v=43",
  "app.js?v=43",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "tickets/nhm-admission-2026-12-30.pdf",
  "tickets/british-museum-2026-12-31.pdf"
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
  const isCode = /\.(html|css|js)$/.test(url.pathname) || url.pathname.endsWith("/");
  e.respondWith(
    fetch(e.request, isCode ? { cache: "no-cache" } : undefined).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() =>
      caches.match(e.request).then(hit => hit || caches.match("index.html"))
    )
  );
});
