const CACHE = 'strategie-v1'; // bei Änderungen an Icons, Manifest oder dieser Datei hochzählen

const SHELL = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // Nur eigene Speicher löschen – alle GitHub-Pages-Apps teilen sich die Domain
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('strategie-') && k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.destination === 'document') {   // Seite: erst Netz, sonst Speicher
    e.respondWith(fetch(e.request)
      .then(r => { if (r.ok) { const kopie = r.clone(); caches.open(CACHE).then(c => c.put('./', kopie)); } return r; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(c => c || fetch(e.request)));
});
