// Sirve, bajo d/, la presentación que index.html ha leído del ZIP y guardado en la caché de este navegador.
const CACHE = "visor-deck";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const pre = self.registration.scope + "d/";
  const u = new URL(e.request.url), url = u.origin + u.pathname;
  if (e.request.method !== "GET" || !url.startsWith(pre)) return;
  e.respondWith((async () => {
    const r = await caches.match(url.endsWith("/") ? url + "index.html" : url, { cacheName: CACHE });
    if (r) return r;
    if (e.request.mode === "navigate") return Response.redirect(self.registration.scope, 302);
    return new Response("", { status: 404 });
  })());
});
