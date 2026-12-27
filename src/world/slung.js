// Ground with nothing under it, laid out. A land whose kit says `open: { drop: {...} }` has no walls, no brick and no earth: its floors hang. Here is what goes round and under them: rails on all four sides,
// posts where two meet, the ends of the timbers one sees from below, holes in the middle of a floor, and what else hangs in the gaps. Numbers only (gen.js calls it); the picture of the depth is drop.js.
import { noise2, clamp } from '../core/math.js';
const DIRS = [[-1, 0], [0, -1], [1, 0], [0, 1]], YAW = [Math.PI / 2, 0, -Math.PI / 2, Math.PI];
/** Tiles taken out of a floor before anything stands on it. Only inside, never where a way leads in: what is left always hangs together. */
export function pierce({ r, kit, rooms, tile, W, at }) {
  const D = kit.open.drop;
  if (D.hoist) {                                                                                          // the great thing stands behind the corner of a room where nothing else is, and there is always one
    const room = (o) => { let n = 0; for (let b = -3; b <= 1; b++) for (let a = -3; a <= 1; a++) if ((a < 0 || b < 0) && at(o.x + a, o.y + b) >= 0) n++; return n; }, L = rooms.filter((o) => !['start', 'boss'].includes(o.role)).sort((a, b) => room(a) * 4 + (a.role === 'side' ? 3 : 0) + Math.abs(a.depth - 3) - (room(b) * 4 + (b.role === 'side' ? 3 : 0) + Math.abs(b.depth - 3))), o = L[0], q = rooms.find((c) => c.kind === D.hoist && c !== o);
    if (q) q.kind = o.kind; for (const c of rooms) if (c !== o && c.kind === D.hoist) c.kind = kit.rooms.find((k) => k !== D.hoist); o.kind = D.hoist; o.hoist = { x: o.x * 4 - 3.3, z: o.y * 4 - 3.3 };
  }
  for (const o of rooms) {
    if (o.role === 'start') continue; const want = D.holes?.[o.kind];
    if (want && o.w >= 5 && o.h >= 5) { const w = o.w > 5 ? 2 : 1, h = o.h > 5 ? 2 : 1, x = o.x + ((o.w - w) >> 1), y = o.y + ((o.h - h) >> 1); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) tile[(y + j) * W + x + i] = -1; o.hole = { x, y, w, h, cx: (x + w / 2) * 4, cz: (y + h / 2) * 4 }; }
    if (o.role === 'boss' || o.hoist || o.w < 4 || o.h < 4) continue;
    for (const [i, j, a, b] of [[o.x, o.y, -1, -1], [o.x + o.w - 1, o.y, 1, -1], [o.x, o.y + o.h - 1, -1, 1], [o.x + o.w - 1, o.y + o.h - 1, 1, 1]]) if (at(i + a, j) < 0 && at(i, j + b) < 0 && r.chance(D.nibble ?? .4)) tile[j * W + i] = -1;          // a corner that was never hung, or has gone down
  }
}
/** Rails, posts, eaves, planks, and what hangs beside the way. */
export function slung({ r, kit, W, H, U, at, floor, rooms }) {
  const D = kit.open.drop, rails = [], posts = [], scenery = [], decked = new Map(), joints = new Map(), one = (L) => r.weighted(L, (q) => q[1])[0];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    if (!floor(i, j)) continue; const T = at(i, j), o = rooms[T], way = T >= 1000, L = way ? D.walk : D.deck?.[o.kind];
    if (L) { const along = way ? (floor(i - 1, j) || floor(i + 1, j)) && !(T !== 1001 && !(at(i - 1, j) === T && at(i + 1, j) === T) && at(i, j - 1) !== -1 && at(i, j + 1) !== -1 && floor(i, j - 1) && floor(i, j + 1)) : (i + j) % 2 === 0; const m = one(L); decked.set(j * W + i, m); scenery.push({ m, x: (i + .5) * U, z: (j + .5) * U, y: 0, yaw: (along ? Math.PI / 2 : 0) + (r.chance(.5) ? Math.PI : 0), s: 1, w: 0, deck: true }); }
    for (let d = 0; d < 4; d++) {
      const [x, y] = DIRS[d]; if (floor(i + x, j + y)) continue; const back = d < 2, ex = (i + .5 + x * .5) * U, ez = (j + .5 + y * .5) * U, v = noise2((x ? i * 3.1 + x : i / 2.4) + 7, (y ? j * 3.1 + y : j / 2.4) + d * 5.7) * .75 + .5, own = o && D.of?.[o.kind], b = !way && o?.hole, brink = b && i + x >= b.x && i + x < b.x + b.w && j + y >= b.y && j + y < b.y + b.h && D.brink, list = brink || (way ? D.bridge : back ? own?.back || D.back : own?.front || D.front), m = list[clamp(Math.floor(v * list.length), 0, list.length - 1)];
      rails.push({ m, x: ex + x * .06, z: ez + y * .06, y: 0, d, i, j, yaw: YAW[d], s: 1, rx: r.range(-.025, .025), sx: 1.005 });
      if (!back) scenery.push({ m: one(way ? D.eaveWay || D.eave : D.eave), x: ex, z: ez, y: 0, yaw: YAW[d] + Math.PI, s: 1, w: 0, eave: true });
      for (const e of [-.5, .5]) { const px = x ? ex : ex + e * U, pz = x ? ez + e * U : ez, k = px + '|' + pz, q = joints.get(k); if (q) { q.d.push(d); q.way = q.way && way; } else joints.set(k, { x: px, z: pz, d: [d], way, o }); }
    }
  }
  for (const q of joints.values()) { const straight = q.d.length === 2 && q.d[0] === q.d[1]; if (straight && r.chance(.7)) continue; const front = q.d.some((d) => d > 1), up = !straight && q.o && !q.way; posts.push({ m: up && (!front || r.chance(D.stayFront ?? .5)) ? D.stay : D.post, x: q.x, z: q.z, yaw: r.int(0, 3) * Math.PI / 2, s: r.range(.96, 1.04) }); }
  // what hangs in the gaps: tall behind the floors, and before them only what is well below, so that nothing ever hides a fight
  const beside = (i, j, R) => { let behind = 0, ahead = 0; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) if (floor(i + a, j + b)) { if (a + b > 0 || (a >= 0 && b >= 0)) behind++; else ahead++; } return [behind, ahead]; };
  for (let j = -2; j < H + 2; j++) for (let i = -2; i < W + 2; i++) {
    if (floor(i, j)) continue; const [n1, n2] = beside(i, j, 2); if (!n1 && !n2) continue; const near = beside(i, j, 1), low = near[1] > 0 || n2 > n1; if (!r.chance(low ? D.few ?? .16 : D.many ?? .42)) continue;
    const m = one(low ? D.below : D.beside), x = (i + r.range(.25, .75)) * U, z = (j + r.range(.25, .75)) * U; if (scenery.some((q) => q.hung && Math.hypot(q.x - x, q.z - z) < 3.2)) continue; scenery.push({ m, x, z, y: low ? r.range(-9.5, -5.5) : r.range(-5.5, .4), yaw: r.range(0, 6.28), s: r.range(.92, 1.12), w: 1, hung: true, far2: true });
  }
  return { rails, posts, scenery, decked };
}
