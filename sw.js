// Keeps what has been fetched once, so that the second visit starts at once and a tunnel does not end the game.
// Things (models, pictures, sounds, motion, fonts) come from the cupboard. When the game has been published anew since a thing was put there (the page
// itself tells: its Last-Modified is newer) the server is asked for its size only; the same size is the same thing, any other is fetched again.
// Code and pages come from the network, and from the cupboard only when there is none. Nothing is fetched ahead of its time.
const SHELF = 'velscour2-1', THING = /\/assets\/|\/vendor\//; let stamp = null;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('velscour2-') && k !== SHELF) await caches.delete(k); await self.clients.claim(); })()));
/** Onto the shelf, with the day it was put there and the size the server gave. When the phone has no room left, what came first goes first. */
async function put(shelf, q, res) {
  if (res.status !== 200) return res; const copy = res.clone(), h = new Headers(res.headers); h.set('x-kept', Date.now()); h.set('x-size', res.headers.get('content-length') || ''); h.delete('content-encoding'); h.delete('content-length');
  try { await shelf.put(q, new Response(await copy.arrayBuffer(), { headers: h })); } catch { for (const k of (await shelf.keys()).slice(0, 150)) await shelf.delete(k); } return res;
}
/** When the game was last published, as far as this phone knows. */
async function published(shelf) { return stamp ??= +(await (await shelf.match('./published'))?.text() || 0); }
async function thing(q, late) {
  const shelf = await caches.open(SHELF), have = await shelf.match(q); if (!have) return put(shelf, q, await fetch(q)); const kept = +have.headers.get('x-kept'); if (kept > await published(shelf)) return have;
  try { const head = await fetch(q.url, { method: 'HEAD', cache: 'no-store' }), n = head.headers.get('content-length'); if (!head.ok) return have; if (n && n === have.headers.get('x-size')) { const h = new Headers(have.headers), body = await have.clone().arrayBuffer(); h.set('x-kept', Date.now()); late(shelf.put(q, new Response(body, { headers: h })).catch(() => 0)); return have; } return put(shelf, q, await fetch(q.url, { cache: 'reload' })); } catch { return have; }
}
async function page(q) {
  const shelf = await caches.open(SHELF); try { const res = await fetch(q); if (q.mode === 'navigate' && res.ok) { const t = Date.parse(res.headers.get('last-modified') || ''); if (t && t !== await published(shelf)) { stamp = t; await shelf.put('./published', new Response(String(t))); } } return await put(shelf, q, res); } catch (err) { const have = await shelf.match(q, { ignoreSearch: true }); if (have) return have; throw err; }
}
self.addEventListener('fetch', (e) => { const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range')) return; e.respondWith(THING.test(u.pathname) ? thing(q, (p) => e.waitUntil(p)) : page(q)); });
