/* Service Worker fuer das Blitzmetronom.
   Bedient bewusst NUR die eigenen Dateien: wo mehrere Apps in einem Ordner liegen,
   darf ein SW die Nachbarn nicht mitcachen. */
const CACHE = 'metronom-v1';

/* Je nach Ablage gibt es entweder './' + 'index.html' oder 'metronom.html' —
   was fehlt, wird beim Installieren einfach uebersprungen. */
const REL = ['./', 'index.html', 'metronom.html', 'metronom_manifest.json',
             'metronom_icon_192.png', 'metronom_icon_512.png', 'metronom_icon_maskable.png'];
const MINE = new Set(REL.map(r => new URL(r, self.location).href));

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(REL.map(r => c.add(r).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const href = e.request.url.split('#')[0];
  if (!MINE.has(href)) return;                 // fremde Datei: ab ins Netz, ohne uns
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok){
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => hit))
  );
});
