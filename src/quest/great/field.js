// The ground a lord crosses: an area of open country laid as ever (gen.js), with one great field added to it, some 44 m across, off the way and joined to it by one road. Nobody has to go there: neither the way
// through nor the guardian's room touches it. The lord comes in at the right edge of the picture and leaves at the left one; whatever grew or stood on that line lies flat.
// Numbers only. A place that cannot take a field (walls, planks over a drop, a ground plan of its own, no corner left) is laid without one, and then the lord is not there.
import { rng, clamp } from '../../core/math.js';
import { KITS } from '../../world/kits.js';
import { LITTER } from '../../data/brittle.js';
const U = 4, S = 7, N = 11, Q = Math.SQRT1_2;
/** u to the right in the picture, v away from the eye. */
export const xz = (u, v) => ({ x: (u - v) * Q, z: (-u - v) * Q });
export const uv = (x, z) => [(x - z) * Q, (-x - z) * Q];
export const fits = (kit) => { const K = KITS[kit]; return !!K && !!K.open && !K.open.drop && !K.lay && !K.within && !K.hall; };

function attempt(r, kit) {
  const G = Math.max(6, kit.grid || 5), W = G * S + 2, tile = new Int16Array(W * W).fill(-1), at = (i, j) => (i < 0 || j < 0 || i >= W || j >= W ? -1 : tile[j * W + i]), key = (a, b) => a + ',' + b, rooms = [], used = new Map(), roads = [], ways = [], big = kit.span || [3, 6], want = kit.path || [7, 9];
  let a = G - 1 - r.int(0, 1), b = G - 1 - (a === G - 1 ? r.int(0, 1) : 0); const path = [[a, b]], seen = new Set([key(a, b)]);
  for (let t = 0; t < 200 && !(a === 0 && b === 0); t++) { const o = [[-1, 0, 5], [0, -1, 5], [1, 0, path.length < want[0] ? 1.6 : 0], [0, 1, path.length < want[0] ? 1.6 : 0]].filter(([x, y, w]) => w && a + x >= 0 && b + y >= 0 && a + x < G && b + y < G && !seen.has(key(a + x, b + y))); if (!o.length) break; const [x, y] = r.weighted(o, (q) => q[2]); a += x; b += y; path.push([a, b]); seen.add(key(a, b)); }
  if (path.length < want[0] - 1 || a || b) return null;
  // four slots nobody walks through, beside a room somewhere in the middle of the way
  const spots = []; for (let y = 0; y < G - 1; y++) for (let x = 0; x < G - 1; x++) { const L = [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]]; if (L.some(([p, q]) => seen.has(key(p, q)))) continue; path.forEach(([p, q], i) => { if (i < 2 || i > path.length - 3) return; const h = (p === x - 1 || p === x + 2) && (q === y || q === y + 1), v = (q === y - 1 || q === y + 2) && (p === x || p === x + 1); if (h || v) spots.push([x, y, i, 3 - Math.abs(i - path.length * .4)]); }); }
  if (!spots.length) return null; spots.sort((p, q) => q[3] - p[3]); const [fx, fy, by] = spots[r.int(0, Math.min(2, spots.length - 1))];
  const add = (gx, gy, role, w, h, x, y) => { const o = { id: rooms.length, gx, gy, x, y, w, h, role, links: [], depth: 0 }; rooms.push(o); used.set(key(gx, gy), o); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) tile[j * W + i] = o.id; return o; };
  const room = (gx, gy, role) => { const [w, h] = role === 'boss' ? [6, 6] : role === 'start' ? [4, 4] : [r.int(...big), r.int(...big)], in_ = (s) => Math.floor((S - s) / 2 + (S - s > 1 ? r.range(-.5, .5) : 0)); return add(gx, gy, role, w, h, 1 + gx * S + in_(w), 1 + gy * S + in_(h)); };
  const link = (p, q) => {
    if (p.links.includes(q)) return; const lap = (s0, l0, s1, l1) => Math.min(s0 + l0, s1 + l1) - Math.max(s0, s1), hor = p.x + p.w <= q.x || q.x + q.w <= p.x, wide = 2, [s, e] = hor ? (p.x < q.x ? [p, q] : [q, p]) : (p.y < q.y ? [p, q] : [q, p]); if (lap(...(hor ? [s.y, s.h, e.y, e.h] : [s.x, s.w, e.x, e.w])) < wide) return; p.links.push(q); q.links.push(p); const lo = hor ? Math.max(s.y, e.y) : Math.max(s.x, e.x), hi = (hor ? Math.min(s.y + s.h, e.y + e.h) : Math.min(s.x + s.w, e.x + e.w)) - wide, l = clamp(r.int(lo, Math.max(lo, hi)), lo, Math.max(lo, hi)), from = hor ? s.x + s.w : s.y + s.h, to = hor ? e.x : e.y;
    ways.push({ a: s, b: e, x: hor, from, to, lane: l, wide, mouth: false }); for (let i = from; i < to; i++) for (let k = 0; k < wide; k++) { const n = hor ? (l + k) * W + i : i * W + l + k; if (tile[n] < 0) tile[n] = 1000; } const m = (l + wide / 2) * U; roads.push(hor ? [s, [from * U, m], [to * U, m], e] : [s, [m, from * U], [m, to * U], e]);
  };
  path.forEach(([x, y], i) => room(x, y, i === 0 ? 'start' : i === path.length - 1 ? 'boss' : 'main')); for (let i = 1; i < path.length; i++) link(rooms[i - 1], rooms[i]);
  const F = add(fx, fy, 'field', N, N, 1 + fx * S + 1 + r.int(0, 1), 1 + fy * S + 1 + r.int(0, 1)); F.kind = 'lordfield'; for (const k of [[fx + 1, fy], [fx, fy + 1], [fx + 1, fy + 1]]) used.set(key(...k), F); link(rooms[by], F); if (!F.links.length) return null; F.by = rooms[by];
  const DIRS = [[-1, 0], [0, -1], [1, 0], [0, 1]], mains = rooms.slice(1, path.length - 1); let n = 0; for (const m of r.shuffle(mains.slice())) for (const [x, y] of r.shuffle(DIRS.slice())) { if (n >= (kit.side || 4)) break; const X = m.gx + x, Y = m.gy + y; if (X < 0 || Y < 0 || X >= G || Y >= G || used.has(key(X, Y)) || r.chance(.4)) continue; link(m, room(X, Y, 'side')); n++; }
  for (const p of rooms) for (const [x, y] of [[1, 0], [0, 1]]) { const q = used.get(key(p.gx + x, p.gy + y)); if (q && q !== p && p.role !== 'boss' && q.role !== 'boss' && p !== F && q !== F && !p.links.includes(q) && r.chance(.3)) link(p, q); }
  for (const o of rooms) if (!o.links.length) return null;
  return { W, H: W, tile, rooms, roads, ways, path: path.length, taken: [], shut: [], round: [], doors: new Map(), field: F, at };
}
/** The ground plan, or nothing at all: then the place is laid as ever. */
export function plan(seed, kit) { for (let t = 0; t < 60; t++) { const P = attempt(rng(seed * 7919 + 13 + t * 104729), kit); if (P) return P; } return null; }

/** Lays the kit of a place once more, under a name of its own, with the field in it. Gives the name, or undefined. */
export function fieldKit(name) {
  if (!fits(name)) return undefined; const base = KITS[name], id = name + ':lord'; if (LITTER[name]) LITTER[id] = LITTER[name];
  KITS[id] = { ...base, heights: base.heights === false ? false : { ...(base.heights || {}), stage: 0 }, lay: (seed) => plan(seed, base), dress: { ...base.dress, lordfield: dress }, after: (A, r, ground) => { base.after?.(A, r, ground); after(A, r); } }; return id;
}
/** Little stands in it: weeds and stones along its rim. The middle is free. */
function dress(o, A) { const L = Object.keys(A.kit.lamps || {}).filter((m) => (A.kit.wayside?.of || []).some((q) => q[0] === m)); if (L.length) for (const [u, v] of [[-13, 11], [13, 11], [0, 19]]) { const p = xz(u, v); A.put(L[0], o.cx + p.x, o.cz + p.z, { r: .8, solid: .4, s: 1.15 }); } A.take(o.cx, o.cz, 17); }
function after(A, r) {
  const o = A.lay?.field; if (!o) return; A.packs = A.packs.filter((p) => p.room !== o.id); const inside = (p, m = 1) => p.x > o.x * U - m && p.x < (o.x + o.w) * U + m && p.z > o.y * U - m && p.z < (o.y + o.h) * U + m;
  for (const L of [A.chests, A.breaks]) for (let i = L.length - 1; i >= 0; i--) if (inside(L[i], 0)) L.splice(i, 1); for (let i = A.props.length - 1; i >= 0; i--) if (A.props[i].chest && inside(A.props[i], 0)) A.props.splice(i, 1);
  const from = xz(27, 6), to = xz(-25, 2.5), F = A.lordfield = { room: o, by: o.by, x: o.cx, z: o.cz, half: N * U / 2, from: { x: o.cx + from.x, z: o.cz + from.z }, to: { x: o.cx + to.x, z: o.cz + to.z } }; F.yaw = Math.atan2(F.to.x - F.from.x, F.to.z - F.from.z); F.len = Math.hypot(F.to.x - F.from.x, F.to.z - F.from.z);
  // where he goes nothing stands: fences are down, trees lie as they fell
  const ux = Math.sin(F.yaw), uz = Math.cos(F.yaw), off = (p) => { const a = (p.x - F.from.x) * ux + (p.z - F.from.z) * uz, d = Math.abs((p.x - F.from.x) * uz - (p.z - F.from.z) * ux); return a > -26 && a < F.len + 22 && d < 4.6 ? d : 99; };
  A.scenery = A.scenery.filter((p) => { const d = off(p); if (d > 98) return true; if (d < 2.2 || r.chance(.45)) return false; p.rz = (r.chance(.5) ? 1 : -1) * r.range(1.35, 1.52); p.y = (p.y || 0) + .15; return true; }); for (const L of [A.rails, A.fronts]) for (let i = L.length - 1; i >= 0; i--) if (off(L[i]) < 5) L.splice(i, 1);
  // what grows between the eye and the field stays low enough to see over
  A.scenery = A.scenery.filter((p) => { const [u, v] = uv(p.x - F.x, p.z - F.z); return !(v < -8 && v > -34 && Math.abs(u) < 24 && (p.deep || p.s > 1.0) && !inside(p, -2) && r.chance(.75)); });
}
