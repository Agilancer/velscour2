// Lays out an area: which rooms, how they join, where walls, props, lights and packs stand. Numbers only, no graphics, so it can be tested
// without a screen (tools/tests/area.mjs). The same seed always gives the same area.
//
// The camera looks from +x +z towards -x -z. So walls on the -x and -z sides of a floor stand tall behind it; the sides nearer the camera
// end in a low broken parapet over the drop. Nothing ever hides the fight.
import { rng, clamp, noise2, sstep } from '../core/math.js';
import { KITS } from './kits.js';
// A kit with `open` is country, not a building: no walls and no drop, but ground that runs on into the dark and whatever grows there (kit.open.back tall, .front low, .deep further out).

export const U = 4, CELL = .5, K = U / CELL;                                                              // a floor tile, a step of the walking grid, steps per tile
const DIRS = [[-1, 0], [0, -1], [1, 0], [0, 1]];                                                         // 0 and 1 are behind (tall), 2 and 3 in front (low)

export class Nav {
  constructor(w, h) { this.w = w; this.h = h; this.g = new Uint8Array(w * h); this.wide = new Uint8Array(w * h); }
  i(x, z) { const a = Math.floor(x / CELL), b = Math.floor(z / CELL); return a < 0 || b < 0 || a >= this.w || b >= this.h ? -1 : b * this.w + a; }
  ok(x, z) { const i = this.i(x, z); return i >= 0 && this.g[i] === 1; }
  /** Slide from one point towards another, stopping at walls. */
  move(o, dx, dz) { const x = o.x + dx, z = o.z + dz; if (this.ok(x, z)) { o.x = x; o.z = z; return true; } if (this.ok(x, o.z)) { o.x = x; return true; } if (this.ok(o.x, z)) { o.z = z; return true; } return false; }
  clear(x0, z0, x1, z1) { const d = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(d / (CELL * .8)); for (let k = 1; k < n; k++) if (!this.ok(x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n)) return false; return true; }
  /** The nearest free spot to a point. */
  free(x, z, max = 12) { if (this.ok(x, z)) return { x, z }; for (let r = CELL; r < max; r += CELL) for (let a = 0; a < 16; a++) { const q = a * Math.PI / 8, u = x + Math.cos(q) * r, v = z + Math.sin(q) * r; if (this.ok(u, v)) return { x: u, z: v }; } return null; }
  /** Walking distance from everywhere to a point: enemies and the hero run downhill on it. Steps cost whole twentieths of a metre, so a ring of buckets keeps them in order and every cell is settled once. */
  field(x, z, out, limit = 1e9) {
    const { w, h, g, wide } = this, n = w * h; out ||= new Float32Array(n); out.fill(1e9); const s = this.i(x, z); if (s < 0) return out; const D = this.fd ||= new Int32Array(n), B = this.fb ||= Array.from({ length: 32 }, () => []), NK = this.fk ||= [1, -1, w, -w, w + 1, w - 1, 1 - w, -w - 1], A1 = this.fa ||= [0, 0, 0, 0, w, w, -w, -w], A2 = this.fz ||= [0, 0, 0, 0, 1, -1, 1, -1]; D.fill(1 << 28); for (const b of B) b.length = 0; D[s] = 0; B[0].push(s); let left = 1, top = Math.min(1 << 27, limit * 20);
    for (let d = 0; left && d <= top; d++) { const L = B[d & 31]; for (let q = 0; q < L.length; q++) { const i = L[q]; left--; if (D[i] !== d || out[i] < 1e8) continue; out[i] = d * .05; for (let k = 0; k < 8; k++) { const j = i + NK[k]; if (j < 0 || j >= n || !g[j]) continue; if (k > 3 && (!g[i + A1[k]] || !g[i + A2[k]])) continue; const e = d + (k > 3 ? 14 : 10) + (wide[j] ? 0 : 7); if (e < D[j]) { D[j] = e; B[e & 31].push(j); left++; } } } L.length = 0; } return out;
  }
  /** Which way is downhill here? */
  down(f, x, z, out) { const { w } = this, i = this.i(x, z); out.x = out.z = 0; if (i < 0) return 1e9; const N = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]; let best = f[i], bx = 0, bz = 0; for (const [a, b] of N) { const j = i + a + b * w; if (f[j] === undefined || !this.g[j]) continue; if (a && b && (!this.g[i + a] || !this.g[i + b * w])) continue; if (f[j] < best) { best = f[j]; bx = a; bz = b; } } const l = Math.hypot(bx, bz) || 1; out.x = bx / l; out.z = bz / l; return f[i]; }
}

/** The line from a cell to a room that goes through the fewest standing things. */
function lane(nav, bare, from, o) {
  const { w, g } = nav, D = new Float32Array(g.length).fill(1e9), was = new Int32Array(g.length).fill(-1), B = [[from], []]; D[from] = 0; let end = -1, turn = 0; const inside = (i) => { const x = (i % w + .5) * CELL / U, z = (Math.floor(i / w) + .5) * CELL / U; return Math.abs(x - o.x - o.w / 2) < o.w * .28 && Math.abs(z - o.y - o.h / 2) < o.h * .28 && g[i]; };
  while (B[turn].length && end < 0) { const L = B[turn]; B[1 - turn] ||= []; for (let a = 0; a < L.length && end < 0; a++) { const i = L[a]; if (inside(i)) { end = i; break; } for (const k of [1, -1, w, -w]) { const j = i + k; if (!bare[j]) continue; const d = D[i] + (g[j] ? 0 : 1); if (d < D[j]) { D[j] = d; was[j] = i; (d > D[i] ? B[1 - turn] : L).push(j); } } } L.length = 0; turn = 1 - turn; }
  const P = []; for (let i = end; i >= 0; i = was[i]) P.push([(i % w + .5) * CELL, (Math.floor(i / w) + .5) * CELL]); return P;
}

export function generate(area, seed = 1, kitName) {
  const r = rng(seed * 7919 + 13), kit = KITS[kitName || area.kit] || KITS.temple, G = kit.grid || 5, S = 7, W = G * S + 2, H = W, tile = new Int16Array(W * H).fill(-1), at = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? -1 : tile[j * W + i]), rooms = [], open = kit.open, big = kit.span || [3, 6], used = new Map(), roads = [], rims = [], key = (a, b) => a + ',' + b;
  // ---- the way through: from the corner nearest the camera to the far one, with a wander in it
  let a = G - 1 - r.int(0, 1), b = G - 1 - (a === G - 1 ? r.int(0, 1) : 0); const path = [[a, b]], seen = new Set([key(a, b)]);
  const want = kit.path || [7, 9]; for (let t = 0; t < 200 && !(a === 0 && b === 0); t++) { const o = [[-1, 0, 5], [0, -1, 5], [1, 0, path.length < want[0] ? 1.6 : 0], [0, 1, path.length < want[0] ? 1.6 : 0]].filter(([x, y, w]) => w && a + x >= 0 && b + y >= 0 && a + x < G && b + y < G && !seen.has(key(a + x, b + y))); if (!o.length) break; const [x, y] = r.weighted(o, (q) => q[2]); a += x; b += y; path.push([a, b]); seen.add(key(a, b)); }
  const add = (gx, gy, role) => { const k = role === 'boss' ? [6, 6] : role === 'start' ? [4, 4] : [r.int(...big), r.int(...big)], [w, h] = k, x = 1 + gx * S + Math.floor((S - w) / 2 + (S - w > 1 ? r.range(-.5, .5) : 0)), y = 1 + gy * S + Math.floor((S - h) / 2 + (S - h > 1 ? r.range(-.5, .5) : 0)), o = { id: rooms.length, gx, gy, x, y, w, h, role, links: [], depth: 0 }; rooms.push(o); used.set(key(gx, gy), o); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) tile[j * W + i] = o.id; return o; };
  path.forEach(([x, y], i) => add(x, y, i === 0 ? 'start' : i === path.length - 1 ? 'boss' : 'main'));
  const link = (p, q) => {                                                                                // a passage two tiles wide, or one: a bridge
    if (p.links.includes(q)) return; p.links.push(q); q.links.push(p); const horizontal = p.gy === q.gy, wide = r.chance(kit.wide ?? (open ? 1 : .62)) ? 2 : 1, [s, e] = horizontal ? (p.x < q.x ? [p, q] : [q, p]) : (p.y < q.y ? [p, q] : [q, p]);
    if (horizontal) { const lo = Math.max(s.y, e.y), hi = Math.min(s.y + s.h, e.y + e.h) - wide, y = clamp(r.int(lo, Math.max(lo, hi)), lo, Math.max(lo, hi)); for (let i = s.x + s.w; i < e.x; i++) for (let k = 0; k < wide; k++) if (at(i, y + k) < 0) tile[(y + k) * W + i] = 1000 + (wide > 1 ? 0 : 1); roads.push([s, [(s.x + s.w) * U, (y + wide / 2) * U], [e.x * U, (y + wide / 2) * U], e]); } else { const lo = Math.max(s.x, e.x), hi = Math.min(s.x + s.w, e.x + e.w) - wide, x = clamp(r.int(lo, Math.max(lo, hi)), lo, Math.max(lo, hi)); for (let j = s.y + s.h; j < e.y; j++) for (let k = 0; k < wide; k++) if (at(x + k, j) < 0) tile[j * W + x + k] = 1000 + (wide > 1 ? 0 : 1); roads.push([s, [(x + wide / 2) * U, (s.y + s.h) * U], [(x + wide / 2) * U, e.y * U], e]); }
  };
  for (let i = 1; i < path.length; i++) link(rooms[i - 1], rooms[i]);
  const mains = rooms.slice(1, -1); for (const m of r.shuffle(mains.slice())) for (const [x, y] of r.shuffle(DIRS.slice())) { if (rooms.length >= path.length + (kit.side || 4)) break; const X = m.gx + x, Y = m.gy + y; if (X < 0 || Y < 0 || X >= G || Y >= G || used.has(key(X, Y)) || r.chance(.4)) continue; link(m, add(X, Y, 'side')); }
  for (const p of rooms) for (const [x, y] of [[1, 0], [0, 1]]) { const q = used.get(key(p.gx + x, p.gy + y)); if (q && p.role !== 'boss' && q.role !== 'boss' && !p.links.includes(q) && r.chance(.3)) link(p, q); }
  { const q = [rooms[0]]; rooms[0].depth = 0; const got = new Set(q); while (q.length) { const c = q.shift(); for (const n of c.links) if (!got.has(n)) { got.add(n); n.depth = c.depth + 1; q.push(n); } } }
  // ---- what each room is
  const bag = r.shuffle(kit.rooms.slice()); rooms.forEach((o, i) => { o.kind = o.role === 'start' ? kit.first : o.role === 'boss' ? kit.last : bag[i % bag.length]; o.cx = (o.x + o.w / 2) * U; o.cz = (o.y + o.h / 2) * U; o.long = o.w >= o.h ? 'x' : 'z'; });
  // ---- walls
  const walls = [], posts = [], fronts = [], rails = [], floor = (i, j) => at(i, j) >= 0, joints = new Map(); let run = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { if (!floor(i, j)) continue; const T = at(i, j), rm = rooms[T]; for (let d = 0; d < 4; d++) { const [x, y] = DIRS[d]; if (floor(i + x, j + y) || (open && d > 1)) continue; const cx = (i + .5 + x * .5) * U, cz = (j + .5 + y * .5) * U, yaw = d === 0 ? Math.PI / 2 : d === 1 ? 0 : d === 2 ? -Math.PI / 2 : Math.PI; if (open) { rims.push({ x: cx, z: cz, yaw, d, i, j }); continue; } if (d > 1) { fronts.push({ x: cx, z: cz, d, yaw, bridge: T === 1001 }); continue; } if (T === 1001) { fronts.push({ x: cx, z: cz, d, yaw, bridge: true, back: true }); continue; }
    run++; const W0 = r.weighted(kit.walls, (q) => q.w * (rm && q.rooms ? (q.rooms.includes(rm.kind) ? 5 : .5) : 1)), cut = W0.cut && r.chance(.55) ? r.range(1.4, 4.4) : 9; walls.push({ m: W0.m, x: cx, z: cz, yaw, cut, d, i, j, glow: W0.glow }); for (const e of [-.5, .5]) { const px = d === 0 ? cx : cx + e * U, pz = d === 0 ? cz + e * U : cz, k2 = px + '|' + pz; joints.set(k2, [px, pz, (joints.get(k2)?.[2] || 0) + 1, cut < 9 ? 1 : 0]); } } }
  for (const [px, pz, n, broken] of joints.values()) posts.push({ m: broken && r.chance(.7) ? r.pick(kit.postsBroken) : r.weighted(kit.posts, (q) => q[1])[0], x: px + .1, z: pz + .1, yaw: r.int(0, 3) * Math.PI / 2, s: r.range(.80, .86) });
  // ---- the walking grid
  const nav = new Nav(W * K, H * K), g = nav.g, pad = .55, brim = pad + .15; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { if (!floor(i, j)) continue; for (let v = 0; v < K; v++) for (let u = 0; u < K; u++) { const fx = (u + .5) * CELL, fz = (v + .5) * CELL, wob = open ? Math.max(0, (noise2(i * 2.2 + fx * .55 + 31, j * 2.2 + fz * .55 + 17) - .25) * 2.4) : 0, L = !floor(i - 1, j) && fx < brim + wob, Rr = !floor(i + 1, j) && fx > U - pad - wob, T = !floor(i, j - 1) && fz < brim + wob, B = !floor(i, j + 1) && fz > U - pad - wob; if (!(L || Rr || T || B)) g[(j * K + v) * nav.w + i * K + u] = 1; } }
  const block = (x, z, rad) => { for (let q = Math.floor((z - rad) / CELL); q <= (z + rad) / CELL; q++) for (let p = Math.floor((x - rad) / CELL); p <= (x + rad) / CELL; p++) if (Math.hypot((p + .5) * CELL - x, (q + .5) * CELL - z) < rad && p >= 0 && q >= 0 && p < nav.w && q < nav.h) g[q * nav.w + p] = 0; };
  for (const p of posts) block(p.x, p.z, .75);
  const bare = g.slice();
  // ---- props, lights, packs
  const props = [], lights = [], taken = [], packs = [], marks = [], zones = [], chests = [], breaks = [];
  const A = { r, U, rooms, nav, props, lights, marks, zones, kit,
    free: (x, z, rad) => { for (const t of taken) if (Math.hypot(t[0] - x, t[1] - z) < t[2] + rad) return false; const n = 8; for (let q = 0; q < n; q++) if (!nav.ok(x + Math.cos(q / n * 6.283) * Math.min(rad, 1), z + Math.sin(q / n * 6.283) * Math.min(rad, 1))) return false; return true; },
    put: (m, x, z, o = {}) => { const p = { m, x, z, y: 0, yaw: r.range(0, 6.28), s: r.range(.94, 1.08), ...o }, rad = o.r ?? .6; if (!o.force && !A.free(x, z, rad)) return null; props.push(p); if (rad) taken.push([x, z, rad]); if (o.solid !== 0) (p.solid = o.solid ?? rad * .8) && (p.breakable ? breaks : 0, block(x, z, p.solid)); const L = kit.lamps[m]; if (L) for (const q of L) lights.push({ x: x + (q.x || 0), y: (p.y + q.y) * p.s, z: z + (q.z || 0), ...q.l, prop: p }); return p; },
    scatter: (o, m, n, f = {}) => { let k = 0; for (let t = 0; t < n * 9 && k < n; t++) { const x = (o.x + r.range(.12, o.w - .12)) * U, z = (o.y + r.range(.12, o.h - .12)) * U; if (f.edge && Math.min(x - o.x * U, (o.x + o.w) * U - x, z - o.y * U, (o.y + o.h) * U - z) > f.edge) continue; if (f.away && Math.hypot(x - o.cx, z - o.cz) < f.away) continue; if (A.put(Array.isArray(m) ? r.pick(m) : m, x, z, f)) k++; } return k; },
    /** Along the tall walls of a room, facing in. */
    wall: (o, m, n, f = {}) => { let k = 0; const L = r.shuffle((open ? rims : walls).filter((w) => at(w.i, w.j) === o.id)); for (const w of L) { if (k >= n) break; const off = (f.off ?? .9) + (open ? .9 : 0), x = w.x + (w.d === 0 ? off : r.range(-1.2, 1.2)), z = w.z + (w.d === 1 ? off : r.range(-1.2, 1.2)); if (A.put(Array.isArray(m) ? r.pick(m) : m, x, z, { yaw: w.yaw, ...f })) k++; } return k; },
    light: (x, y, z, l) => lights.push({ x, y, z, ...l }), take: (x, z, rad) => taken.push([x, z, rad]) };
  for (const o of rooms) kit.dress[o.kind](o, A);
  // ---- what stands along the way from one place to the next: lamps, milestones, whoever did not get there
  const line = roads.map(([p, a, b, q]) => [[p.cx, p.cz], a, b, [q.cx, q.cz]]); let turn = r.int(0, 9); if (kit.wayside) for (const L of line) for (let n = 0; n < 3; n++) { const [x0, z0] = L[n], [x1, z1] = L[n + 1], len = Math.hypot(x1 - x0, z1 - z0) || 1, ux = (x1 - x0) / len, uz = (z1 - z0) / len; for (let d = 3; d < len - 1; d += kit.wayside.every) { turn++; const w = kit.wayside, side = turn % 2 ? 1 : -1, e = w.off + r.range(-.3, .4); A.put(r.weighted(w.of, (q) => q[1])[0], x0 + ux * d - uz * e * side, z0 + uz * d + ux * e * side, { r: w.r ?? .7, solid: w.solid ?? .35, yaw: Math.atan2(uz * side, -ux * side) + r.range(-.2, .2) }); } }
  // ---- open country: what stands round it. Tall behind, low in front, and thinner the further from the path
  const scenery = [], land = (i, j) => { if (floor(i, j)) return true; if (open) for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (floor(i + a, j + b)) return true; return false; };
  if (open) {
    const pickOf = (L) => r.weighted(L, (q) => q[1]), grow = (L, x, z, deep) => { const q = pickOf(L), s = r.range(...(q[2] || [.85, 1.2])); for (const c of scenery) if (Math.hypot(c.x - x, c.z - z) < (q[3] || .7) * s + (c.w || 0)) return; for (let a = 0; a < 6; a++) { const e = (q[4] ?? .35) * s; if (nav.ok(x + Math.cos(a) * e, z + Math.sin(a) * e)) return; } if (floor(Math.floor(x / U), Math.floor(z / U))) taken.push([x, z, .5]); scenery.push({ m: q[0], x, z, y: -.05 - r() * .06, yaw: r.range(0, 6.28), s, w: (q[3] || .7) * s, deep, rx: r.range(-.06, .06), rz: r.range(-.06, .06) }); };
    // round every field a wall, a fence or a railing (kit.open.rail), one kind to a stretch; what grows stands behind it, and only weeds at its foot
    const fr = rng(seed * 31 + 7), rail = open.rail, weeds = [...open.front, ...open.back].filter((q) => (q[3] || .7) <= .62);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { if (!floor(i, j)) continue; for (let d = 0; d < 4; d++) { const [x, y] = DIRS[d]; if (floor(i + x, j + y)) continue; const back = d < 2, ex = (i + .5 + x * .5) * U, ez = (j + .5 + y * .5) * U, off = .2;
      if (rail === 'iron') fronts.push({ x: ex + x * off, z: ez + y * off, d, yaw: 0, open: true }); else { const L = rail[noise2((x ? i * 3.1 + x : i / 3) + 7, (y ? j * 3.1 + y : j / 3) + d * 5.7) > 0 ? 0 : 1 % rail.length], n = L[1]; for (let k = 0; k < n; k++) { const t = ((k + .5) / n - .5) * U, fell = fr.chance(.07); rails.push({ m: L[0], x: ex + x * off + (x ? 0 : t), z: ez + y * off + (y ? 0 : t), d, i, j, yaw: (x ? Math.PI / 2 : 0) + (fr.chance(.5) ? Math.PI : 0) + fr.range(-.035, .035), s: L[2] * fr.range(.97, 1.05), y: -.05, rx: fell ? fr.range(-.5, -.3) * (fr.chance(.5) ? 1 : -1) : fr.range(-.045, .045), sx: 1.05 }); } }
      for (let k = 0; k < (back ? 5 : 4); k++) { const foot = k === 0, t = r.range(-2, 2), o = foot ? r.range(-1.2, -.35) : back ? r.range(.9, 2.9) : r.range(.6, 1.9); grow(foot ? weeds : back ? open.back : open.front, ex + (x ? x * o : t), ez + (y ? y * o : t), false); } } }
    for (let j = -3; j < H + 3; j++) for (let i = -3; i < W + 3; i++) { if (floor(i, j) || !land(i, j)) continue; let behind = false, ahead = false; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (floor(i + a, j + b)) { if (a + b > 0 || (a >= 0 && b >= 0)) behind = true; else ahead = true; } for (let k = 0; k < (behind && !ahead ? 3 : 2); k++) if (behind && !ahead) grow(open.deep || open.back, (i + r()) * U, (j + r()) * U, true); else grow(r.chance(open.veil ?? .12) ? open.deep || open.back : open.front, (i + r()) * U, (j + r()) * U, true); }
  }
  // torches on the tall walls, light through the windows
  for (const w of walls) { const fx = w.d === 0 ? 1 : 0, fz = 1 - fx; if (w.glow) lights.push({ x: w.x + fx * 1.4, y: 2.6, z: w.z + fz * 1.4, ...w.glow }); else if (w.cut > 8 && (w.i * 3 + w.j * 5) % 7 < 3 && kit.torch) { props.push({ m: kit.torch.m, x: w.x + fx * .32, z: w.z + fz * .32, y: 1.55, yaw: w.yaw, s: 1.1, flat: true }); lights.push({ x: w.x + fx * .62, y: 2.7, z: w.z + fz * .62, ...kit.torch.l, fire: 1 }); } }
  // things to smash, chests
  for (const o of rooms) { if (o.role === 'boss') continue; const n = r.int(2, 5); for (let k = 0; k < n; k++) { const b0 = props.length; A.scatter(o, kit.breaks, 1, { r: .5, solid: 0, edge: 3.2, breakable: true }); if (props.length > b0 && r.chance(.6)) { const p = props[b0]; for (let e = 0; e < r.int(1, 3); e++) A.put(r.pick(kit.breaks), p.x + r.range(-1.1, 1.1), p.z + r.range(-1.1, 1.1), { r: .38, solid: 0, breakable: true }); } } if (o.role === 'side' || r.chance(.3)) A.wall(o, kit.chest, 1, { r: .8, solid: .7, chest: true, off: 1.3, s: 1 }); }
  // nothing may bar the way: where a room cannot be reached, whatever stands on the shortest line to it is taken out again
  const first = nav.free(rooms[0].cx + 1.5, rooms[0].cz + 1.5); for (let go = 0; go < 24; go++) {
    const F = nav.field(first.x, first.z), shut = rooms.find((o) => { let a = 0, n = 0; for (let z = o.y * U + 1; z < (o.y + o.h) * U; z += 1) for (let x = o.x * U + 1; x < (o.x + o.w) * U; x += 1) { const i = nav.i(x, z); if (bare[i]) { n++; if (F[i] < 1e8) a++; } } return a < n * .4; }); if (!shut) break;
    const way = lane(nav, bare, nav.i(first.x, first.z), shut), out = new Set(props.filter((p) => p.solid && way.some(([x, z]) => Math.hypot(x - p.x, z - p.z) < p.solid + .55))); if (!out.size) break;
    for (let k = props.length - 1; k >= 0; k--) if (out.has(props[k])) props.splice(k, 1); for (let k = lights.length - 1; k >= 0; k--) if (out.has(lights[k].prop)) lights.splice(k, 1); g.set(bare); for (const p of props) if (p.solid) block(p.x, p.z, p.solid);
  }
  for (const f of ['props']) for (const p of props) if (p.breakable) breaks.push(p); else if (p.chest) chests.push(p);
  const start = nav.free(rooms[0].cx + 1.5, rooms[0].cz + 1.5), boss = rooms[path.length - 1], end = nav.free(boss.cx, boss.cz);
  // who waits where: more and worse the deeper in
  const deep = Math.max(...rooms.map((o) => o.depth)); for (const o of rooms) { if (o.role === 'start' || o.role === 'boss') continue; const area2 = o.w * o.h, n = Math.max(2, Math.round(area2 / 5.8 + r.range(-.4, .9))); for (let k = 0; k < n; k++) { let p = null; for (let t = 0; t < 30 && !p; t++) { const x = (o.x + r.range(.15, o.w - .15)) * U, z = (o.y + r.range(.15, o.h - .15)) * U; if (nav.ok(x, z) && packs.every((q) => Math.hypot(q.x - x, q.z - z) > 6.5)) p = { x, z }; } if (!p) continue; packs.push({ ...p, room: o.id, depth: o.depth / Math.max(1, deep), elite: r.chance(.10 + .12 * (o.role === 'side')) ? r.pick(['champion', 'unique']) : null, mix: r.weighted(kit.packs, (q) => (q.from || 0) <= o.depth / Math.max(1, deep) + .001 ? q.w : 0) }); } }
  // only what can be walked to counts as floor
  const reach = nav.field(start.x, start.z); let holes = 0; for (let i = 0; i < g.length; i++) if (g[i] && reach[i] > 1e8) { g[i] = 0; holes++; } for (let i = 0; i < g.length; i++) nav.wide[i] = g[i] && g[i - 2] && g[i + 2] && g[i - 2 * nav.w] && g[i + 2 * nav.w] ? 1 : 0;
  const goodPacks = packs.filter((p) => nav.ok(p.x, p.z));
  return { kit, seed, W, H, U, tile, at, floor, land, roads: line, open: !!open, scenery, rooms, walls, posts, fronts, rails, props, lights, marks, zones, chests, breaks, packs: goodPacks, start, end, boss, nav, reach, path: rooms.slice(0, path.length), length: reach[nav.i(end.x, end.z)] };
}

/** What the ground looks like, four texels to the metre: r shade near walls, g bare earth, b inlaid floor, a puddles. */
/** How far a point is from the nearest road, in metres. */
export function roadAt(A, X, Z, reach = 6) {
  const B = A.boxes ||= A.roads.flatMap((L) => [0, 1, 2].map((n) => { const [x0, z0] = L[n], [x1, z1] = L[n + 1], dx = x1 - x0, dz = z1 - z0; return [x0, z0, dx, dz, dx * dx + dz * dz || 1, Math.min(x0, x1) - reach, Math.max(x0, x1) + reach, Math.min(z0, z1) - reach, Math.max(z0, z1) + reach]; })); let best = 99;
  for (const b of B) { if (X < b[5] || X > b[6] || Z < b[7] || Z > b[8]) continue; const t = clamp(((X - b[0]) * b[2] + (Z - b[1]) * b[3]) / b[4]), d = Math.hypot(X - b[0] - b[2] * t, Z - b[1] - b[3] * t); if (d < best) best = d; } return best;
}
export function groundMap(A, res = 4) {
  const w = A.W * U * res, h = A.H * U * res, d = new Uint8Array(w * h * 4), n = A.nav, dist = new Float32Array(n.w * n.h), kit = A.kit; for (let i = 0; i < dist.length; i++) dist[i] = A.floor(Math.floor((i % n.w) / K), Math.floor(Math.floor(i / n.w) / K)) ? (n.g[i] ? 9 : .4) : 0;
  for (let j = 1; j < n.h; j++) for (let i = 1; i < n.w; i++) { const k = j * n.w + i; dist[k] = Math.min(dist[k], dist[k - 1] + CELL, dist[k - n.w] + CELL, dist[k - n.w - 1] + CELL * 1.41); } for (let j = n.h - 2; j >= 0; j--) for (let i = n.w - 2; i >= 0; i--) { const k = j * n.w + i; dist[k] = Math.min(dist[k], dist[k + 1] + CELL, dist[k + n.w] + CELL, dist[k + n.w + 1] + CELL * 1.41); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = (x + .5) / res, Z = (y + .5) / res, i = Math.floor(X / U), j = Math.floor(Z / U), T = A.at(i, j), o = (y * w + x) * 4; if (T < 0) { if (!A.open) { d[o] = 60; continue; } const nz = noise2(X * .23, Z * .23) * .6 + noise2(X * .71 + 9, Z * .71) * .3 + noise2(X * 2.3, Z * 2.3 + 5) * .1; d[o] = 255 * (.62 + .22 * nz); d[o + 1] = 255 * clamp(kit.open.earth ? kit.open.earth(X, Z, nz) : sstep(.35, .6, nz)); d[o + 2] = 0; d[o + 3] = 255 * .35 * sstep(.62, .72, noise2(X * .17 + 40, Z * .17 + 7)); continue; } const u = X / CELL - .5, v = Z / CELL - .5, a = Math.max(0, Math.floor(u)), b = Math.max(0, Math.floor(v)), fu = u - a, fv = v - b, q = (p, s) => dist[Math.min(n.h - 1, b + s) * n.w + Math.min(n.w - 1, a + p)], D = (q(0, 0) * (1 - fu) + q(1, 0) * fu) * (1 - fv) + (q(0, 1) * (1 - fu) + q(1, 1) * fu) * fv;
    const rm = A.rooms[T], nz = noise2(X * .23, Z * .23) * .6 + noise2(X * .71 + 9, Z * .71) * .3 + noise2(X * 2.3, Z * 2.3 + 5) * .1, dirt = kit.earth ? kit.earth(rm, X, Z, nz, D) : sstep(.62, .74, nz + (D < 1.2 ? .12 : 0)), inlay = kit.inlay ? kit.inlay(rm, X, Z, nz, D, kit.road ? roadAt(A, X + (nz - .5) * 5, Z + (noise2(X * .21 + 70, Z * .21) - .5) * 5) : 99) : 0;
    d[o] = 255 * clamp(A.open ? .74 + .26 * sstep(0, 1.8, D) : .30 + .70 * sstep(0, 1.5, D) ** .8); d[o + 1] = 255 * clamp(dirt); d[o + 2] = 255 * clamp(inlay * (1 - dirt * .85)); d[o + 3] = 255 * clamp(sstep(.60, .70, noise2(X * .17 + 40, Z * .17 + 7) * .7 + noise2(X * .5, Z * .5) * .3) * sstep(.7, 1.6, D)); if (kit.water) d[o + 3] = 255 * kit.water(X, Z);
  }
  return { w, h, d };
}
