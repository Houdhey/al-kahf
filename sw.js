// Hors ligne : tout est servi depuis le cache, puis rafraîchi en arrière-plan quand il y a du réseau.
const CACHE = 'kahf-v12';
// La récitation a son propre cache : elle n'est pas retéléchargée à chaque version. À changer seulement si les fichiers changent.
const SONS = 'kahf-audio-1', MUSHAF = 'kahf-mushaf-1';
const SHELL = ['./', 'index.html', 'scenes.js', 'vivant.js', 'recitation.js', 'glyphes.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];
const TEXTE = 'https://api.alquran.cloud/v1/surah/18/editions/quran-uthmani,fr.hamidullah';
const POLICES = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Andika&family=VT323&display=swap';

async function garder(c, url) {
  const r = await fetch(url, { mode: 'cors' });
  if (!r.ok) throw new Error(url);
  await c.put(url, r.clone());
  return r;
}
async function mushaf() { // polices du mushaf : page 1 (basmala) et pages 293 à 304
  const c = await caches.open(MUSHAF);
  await Promise.allSettled(['001', ...Array.from({ length: 12 }, (_, i) => 293 + i)].map(async p => { const u = `mushaf/p${p}.woff2`; if (!await c.match(u)) await c.add(u); }));
}
async function polices(c) {
  const css = await (await garder(c, POLICES)).text();
  await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => garder(c, m[1])));
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
  // Un service externe en panne ne doit pas bloquer l'installation : la page réessaiera.
  await Promise.allSettled([garder(c, TEXTE), polices(c), mushaf()]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kahf-') && k !== CACHE && k !== SONS && k !== MUSHAF) await caches.delete(k);
  await self.clients.claim();
})()));
// Les lecteurs (Safari surtout) demandent le son par morceaux : on garde le fichier entier et on répond le morceau.
async function son(q, u) {
  const c = await caches.open(SONS), cle = u.pathname;
  let r = await c.match(cle);
  if (!r) { r = await fetch(cle); if (r.status !== 200) return r; await c.put(cle, r.clone()); }
  const m = /^bytes=(\d*)-(\d*)$/.exec(q.headers.get('range') || '');
  if (!m || (!m[1] && !m[2])) return r;
  const b = await r.blob(), a = m[1] ? +m[1] : Math.max(0, b.size - m[2]), z = m[1] && m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  if (a > z) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.size}` } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': z - a + 1, 'Content-Range': `bytes ${a}-${z}/${b.size}` } });
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), local = u.origin === location.origin;
  if (q.method !== 'GET') return;
  if (!local && !['api.alquran.cloud', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname)) return;
  if (local && u.pathname.endsWith('.m4a')) { e.respondWith(son(q, u)); return; }
  if (local && u.pathname.includes('/mushaf/')) {
    e.respondWith((async () => { const c = await caches.open(MUSHAF); let r = await c.match(q, { ignoreVary: true }); if (!r) { r = await fetch(q); if (r.ok) await c.put(q, r.clone()); } return r; })());
    return;
  }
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
