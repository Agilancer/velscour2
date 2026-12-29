// Keeps what has been fetched once, so that the second visit starts at once and a tunnel does not end the game.
// Things (models, pictures, sounds, motion, fonts) come from the cupboard. When the game has been published anew since a thing was put there (the page
// itself tells: its Last-Modified is newer) the server is asked for its size only; the same size is the same thing, any other is fetched again.
// Code and pages come from the network, and from the cupboard only when there is none. Nothing is fetched ahead of its time.
let disabled = false;
self.addEventListener('message', e => { if (e.data === 'disable') disabled = true; });
const SHELF = 'velscour2-1', THING = /\/assets\/|\/vendor\//; let stamp = null;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys().catch(() => [])) if (k.startsWith('velscour2-') && k !== SHELF) await caches.delete(k); await self.clients.claim(); })()));
// Deliver the network stream immediately. A slow disk, a full cache or private
// browsing must never withhold a successful response from the game.
let eviction;
function put(shelf, q, res, late, refresh = false) {
  if (res.status !== 200) return res;
  try {
    const h = new Headers(res.headers);
    h.set('x-kept', Date.now());
    if (!refresh) h.set('x-size', res.headers.get('content-length') || '');
    h.delete('content-encoding'); h.delete('content-length');
    const copy = new Response(res.clone().body, { headers: h });
    late(shelf.put(q, copy).catch(async (e) => {
      if (e.name !== 'QuotaExceededError') return;
      // Many assets can fail together. Evict once, and keep the offline game code.
      eviction ||= shelf.keys().then(async (keys) => {
        for (const k of keys.filter((entry) => THING.test(new URL(entry.url).pathname)).slice(0, 40)) await shelf.delete(k);
      }).catch(() => {}).finally(() => { eviction = null; });
      await eviction;
    }));
  } catch { /* caching is optional */ }
  return res;
}
async function published(shelf) { return stamp ??= +(await (await shelf.match('./published'))?.text() || 0); }
async function thing(shelf, q, late) {
  const have = await shelf.match(q).catch(() => null);
  if (!have) return put(shelf, q, await fetch(q), late);
  try {
    if (+have.headers.get('x-kept') > await published(shelf)) return have;
    const head = await fetch(q.url, { method: 'HEAD', cache: 'no-store' }), n = head.headers.get('content-length');
    if (!head.ok) return have;
    if (n && n === have.headers.get('x-size')) return put(shelf, q, have, late, true);
    const res = await fetch(q.url, { cache: 'reload' });
    return res.ok ? put(shelf, q, res, late) : have;
  } catch { return have; }
}
async function page(shelf, q, late) {
  let res;
  // Code asks the server every time whether it is still the same (a short answer when it is). Left to itself the browser keeps a module for ten minutes after it was last fetched,
  // and a phone that had just played ran the old game after a new one was published: an hour was lost to that on 29 December.
  try { res = await fetch(q.mode === 'navigate' ? q : new Request(q, { cache: 'no-cache' })); }
  catch (err) {
    const have = await shelf.match(q, { ignoreSearch: true });
    if (have) return have;
    throw err;
  }
  if (q.mode === 'navigate' && res.ok) {
    const t = Date.parse(res.headers.get('last-modified') || '');
    if (t && t !== stamp) { stamp = t; late(shelf.put('./published', new Response(String(t))).catch(() => {})); }
  }
  return put(shelf, q, res, late);
}
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url);
  if (disabled || q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range')) return;
  const late = (p) => e.waitUntil(p);
  e.respondWith((async () => {
    let shelf;
    try { shelf = await caches.open(SHELF); } catch { return fetch(q); }
    return THING.test(u.pathname) ? thing(shelf, q, late) : page(shelf, q, late);
  })());
});
