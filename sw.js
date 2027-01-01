// Garde les fichiers de l'application et les cours déjà ouverts pour un usage hors connexion.
const CACHE = 'oustadati-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const keep = (r) => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); } return r; };
  // noms de fichiers uniques par version : le cache suffit ; sinon le réseau d'abord
  if (/\/_expo\/static\/|\/assets\//.test(url.pathname)) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(keep)));
  else e.respondWith(fetch(e.request).then(keep).catch(async () => (await caches.match(e.request)) || (e.request.mode === 'navigate' && (await caches.match(self.registration.scope))) || Response.error()));
});
// fichiers chargés avant l'activation : à la première visite, ils ne passent pas par ce cache
self.addEventListener('message', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all((e.data || []).filter((u) => u.startsWith(self.location.origin)).map(async (u) => { if (!(await c.match(u))) await c.add(u).catch(() => undefined); })))));
