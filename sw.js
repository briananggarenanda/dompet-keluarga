// selalu ambil versi terbaru; cache hanya cadangan untuk membuka tampilan
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const salin = r.clone();
    caches.open('dompet-v1').then(c => c.put(e.request, salin));
    return r;
  }).catch(() => caches.match(e.request)));
});
