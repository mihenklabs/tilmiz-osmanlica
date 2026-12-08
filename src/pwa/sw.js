// {{APP_NAME}} – çevrimdışı çalışma için önbellek (derlemede sürüm ve dosya listesi doldurulur)
const CACHE = "tilmiz-osmanlica-__VERSION__";
const CORE = __CORE__;
// HTTP önbelleğini atla: yeni sürüm eski dosyayla kurulmasın
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
// Etkinleşince yalnızca bu uygulamanın eski sürüm önbellekleri silinir (aynı kökendeki kardeş uygulamalarınkine dokunulmaz)
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tilmiz-osmanlica-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  // Önbellekten hemen ver, arka planda yenile (adı içerik özeti taşıyan dosyalar zaten değişmez)
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
