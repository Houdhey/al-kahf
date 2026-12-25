// Hors ligne : tout est servi depuis le cache, puis rafraîchi en arrière-plan quand il y a du réseau.
const CACHE = 'kahf-v1';
const SHELL = ['./', 'index.html', 'scenes.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];
const TEXTE = 'https://api.alquran.cloud/v1/surah/18/editions/quran-uthmani,fr.hamidullah,en.transliteration';
const POLICES = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Atkinson+Hyperlegible&family=VT323&display=swap';

async function garder(c, url) {
  const r = await fetch(url, { mode: 'cors' });
  if (!r.ok) throw new Error(url);
  await c.put(url, r.clone());
  return r;
}
async function polices(c) {
  const css = await (await garder(c, POLICES)).text();
  await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => garder(c, m[1])));
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
  // Un service externe en panne ne doit pas bloquer l'installation : la page réessaiera.
  await Promise.allSettled([garder(c, TEXTE), polices(c)]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kahf-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), local = u.origin === location.origin;
  if (q.method !== 'GET') return;
  if (!local && !['api.alquran.cloud', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname)) return;
  const reseau = async () => {
    const r = await fetch(q, local ? { cache: 'no-cache' } : undefined);
    if (r.ok) await (await caches.open(CACHE)).put(q, r.clone());
    return r;
  };
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const r = await c.match(q, { ignoreVary: true, ignoreSearch: local }) || (q.mode === 'navigate' && await c.match('./'));
    if (!r) return reseau();
    if (local) e.waitUntil(reseau().catch(() => {}));
    return r;
  })());
});
