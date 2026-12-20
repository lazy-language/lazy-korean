const CACHE = "lazy-korean-v1";
const SHELL = ["index.html", "archive.html", "style.css", "site.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "mask-192.png", "mask-512.png", "media/0000.jpg", "media/0000.mp3"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

async function load(url) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(url, {cache: "no-cache"});
    if (res.status === 200) await cache.put(url, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(url);
    if (hit) return hit;
    throw err;
  }
}

// Плеер просит звук кусками (Range): берём файл целиком и отрезаем нужный кусок.
async function respond(req) {
  const url = req.url.split("?")[0];
  const res = await load(url);
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.get("range") || "");
  if (!range || res.status !== 200) return res;
  const data = await res.arrayBuffer();
  const from = +range[1];
  const to = range[2] ? Math.min(+range[2], data.byteLength - 1) : data.byteLength - 1;
  return new Response(data.slice(from, to + 1), {status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
    "Content-Range": "bytes " + from + "-" + to + "/" + data.byteLength,
    "Content-Length": String(to - from + 1)}});
}

self.addEventListener("fetch", e => {
  if (e.request.method === "GET" && e.request.url.startsWith(self.registration.scope))
    e.respondWith(respond(e.request));
});
