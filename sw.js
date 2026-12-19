// Offline-stöd för hela appen (startsida + protokoll). Höj versionsnumret vid ny version.
const CACHE = "dafo-start-v2";
const PREFIX = "dafo-start-v";
const FILES = ["./", "./index.html", "./start.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./logo.jpg", "./fonts.js", "./preview.js", "./pdf.worker.js", "./skyddsrum-register.json",
  "./protokoll/", "./protokoll/index.html", "./protokoll/app.js", "./protokoll/kontroller.js", "./protokoll/hem.js", "./protokoll/icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
