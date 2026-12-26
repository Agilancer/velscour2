// The deck of the Sky Lanes, laid out without a screen: the same twice, every spot within reach, nobody past the bulwark, room to fight, boats that do not lie in one another, and every tale told to its end.
//   node tools/tests/ship.mjs            [map: any word prints the deck]   the layout is src/world/skyship.js; the flight itself is played through by tools/tests/flight.js
import { existsSync } from 'node:fs';
const { layShip, back, put, beam, LEN, HB, DOCKS, BOATS, WEATHERS } = await import('../../src/world/skyship.js'), { TALES } = await import('../../src/data/skytales.js');
let bad = 0; const fail = (s, w) => { bad++; if (bad < 15) console.log('seed', s, w); }, t = Date.now(), N = 200, tally = {}; let least = 1e9;
for (let s = 1; s <= N; s++) { const A = layShip(s), S = A.ship, n = A.nav, F = S.flight; const k = S.tale.id + ' ' + S.weather; tally[k] = (tally[k] || 0) + 1; const ok = (p) => p && A.reach[n.i(p.x, p.z)] < 1e8;
  for (const q of ['post', 'helm', 'end', 'chest', 'parley']) if (!ok(S.spots[q])) fail(s, q + ' cannot be reached'); S.spots.stays.forEach((p, i) => ok(p) || fail(s, 'stay ' + i + ' cannot be reached')); for (const v of S.spots.vents) if (!n.free(v.x, v.z, 1)) fail(s, 'a vent under something');
  for (const p of A.props) if (!existsSync(new URL(`../../assets/models/${p.m}.glb`, import.meta.url))) fail(s, 'no model ' + p.m);
  let cells = 0; for (let q = 0; q < n.h; q++) for (let p = 0; p < n.w; p++) { const i = q * n.w + p; if (!n.g[i]) continue; cells++; const { a, b } = back((p + .5) / 2, (q + .5) / 2); if (a < .5 || a > LEN - 1.5 || Math.abs(b) > beam(a) - .3) fail(s, `past the bulwark at ${a},${b}`); if (!A.ground((p + .5) / 2, (q + .5) / 2)) fail(s, 'no floor there'); } least = Math.min(least, cells / 4); if (cells / 4 < 300) fail(s, 'little room: ' + cells / 4 + ' square metres');
  // from the stern to the bow on both sides of the hatches
  for (const b of [-2.8, 2.8]) { const p = put(12, b), q = put(33, b), f = n.free(p.x, p.z, 3), g = n.free(q.x, q.z, 3); if (!f || !g) fail(s, 'no way along ' + b); }
  // where they come over the rail: a step inside it, at every dock, there must be deck
  DOCKS.forEach((a, i) => { for (const d of [-3, -1, 1, 3]) { const p = put(a + d, -HB + 2.2); if (!n.free(p.x, p.z, 4)) fail(s, 'nowhere to land at dock ' + i); } });
  for (const L of [F.boats, F.cloud]) { if (new Set(L.map((b) => b.dock)).size !== L.length) fail(s, 'two boats at one dock'); for (const b of L) if (!BOATS[b.kind] || !b.crew.length || b.crew.length > BOATS[b.kind].n) fail(s, `${b.kind} with ${b.crew.length} aboard`); }
  const B = layShip(s); if (JSON.stringify(B.ship.flight) !== JSON.stringify(F) || B.ship.tale !== S.tale || B.props.length !== A.props.length || B.length !== A.length) fail(s, 'not the same twice'); }
for (const T of TALES) { for (const k of ['name', 'ship', 'under', 'arrive', 'threat', 'victory']) if (!T[k]) fail(T.id, 'nothing said for ' + k); if (!WEATHERS[T.sky]) fail(T.id, 'no such weather'); for (const [w, l] of [...T.parley, ...T.twist]) if (!/^(he|you)$/.test(w) || !l || l.length > 105) fail(T.id, `line too long or nobody says it (${l?.length}): ${l}`); }
console.log(tally, 'at least', least, 'square metres;', bad ? bad + ' problems' : 'ok', N, 'seeds', ((Date.now() - t) / N / 2).toFixed(1), 'ms each');
if (process.argv[2]) { const A = layShip(+process.argv[2] || 1); for (let b = -7.25; b < 7.5; b += .5) { let l = ''; for (let a = -.75; a < 46.5; a += .5) l += A.nav.ok(put(a, b).x, put(a, b).z) ? '.' : '#'; console.log(b.toFixed(1).padStart(5), l); } }
process.exit(bad ? 1 : 0);
