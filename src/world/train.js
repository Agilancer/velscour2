// A train that is a whole place. It stands still and the world runs past it towards +x, so the engine is at the far end of the screen (-x, up and to the left) and
// the hero fights forward from the caboose, never towards the camera. Gives the same kind of thing as gen.js `generate`; the cars themselves are told in cars.js.
// Numbers only, no graphics. What moves, what goes by and what goes wrong: world/rails.js (seen) and live/train.js (played).
import { rng, clamp } from '../core/math.js';
import { Nav, U, CELL, K, brittle, scatter } from './gen.js';
import { BRITTLE } from '../data/brittle.js';
import { LAMPS } from './lands.js';
import { Shop, HALF, GAP, DOOR } from './carriage.js';
import { CARS, POOL, gangway } from './cars.js';

export const AXIS = 18, FRONT = 34;                                                             // the middle of the track (z), where the footplate begins (x): before it stands the furnace, and the boiler
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .12, soft: .6, ...o });
/** What burns in a car, by name (cars.js `light`). */
const GLIM = { fire: L([1, .42, .12], 26, 7.5, { flick: .34, soft: .5 }), table: L([1, .56, .22], 9, 5.2, { flick: .14, halo: .5 }), lantern: L([1, .58, .22], 22, 8.5, { flick: .10, halo: .9 }), lamp: L([1, .56, .21], 27, 9.5, { flick: .08, halo: .8 }), red: L([1, .16, .06], 24, 8.5, { flick: .10, halo: .9 }), tail: L([1, .07, .03], 15, 6, { flick: .03, halo: 1.1 }) };
/** Who travels together. w: how often; car: only where one of these is at home. */
const PARTY = [
  { w: 5, of: [['rail_raider', 2, 4]], who: 'rail_raider' }, { w: 4, of: [['rail_raider', 2, 3], ['roof_runner', 1, 3]], who: 'rail_raider' }, { w: 5, of: [['roof_runner', 2, 4]], who: 'roof_runner' }, { w: 5, of: [['coal_wraith', 2, 4]], who: 'coal_wraith' }, { w: 4, of: [['coal_wraith', 2, 3], ['roof_runner', 1, 2]], who: 'coal_wraith' },
  { w: 5, of: [['ember_stoker', 1, 1], ['rail_raider', 1, 3]], who: 'ember_stoker' }, { w: 3, of: [['ember_stoker', 1, 1], ['coal_wraith', 2, 3]], who: 'ember_stoker' }, { w: 5, of: [['dead_letter', 2, 3]], who: 'dead_letter' }, { w: 4, of: [['dead_letter', 1, 1], ['coal_wraith', 1, 3]], who: 'dead_letter' }, { w: 5, of: [['ticket_conductor', 1, 1], ['rail_raider', 2, 3]], who: 'ticket_conductor' }, { w: 3, of: [['ticket_conductor', 1, 1], ['roof_runner', 1, 3]], who: 'ticket_conductor' },
  { w: 0, of: [['turnkey', 1, 1]] },                                                             // he waits in the prison car (live/train.js); named here so that he is dressed in time
];
export const EXPRESS = { name: 'express', floors: ['planks', 'planks', 'planks'], scale: [4, 4, 4], brick: 'iron', bright: 1.4, bump: 1, mote: [1.4, .55, .16], packs: PARTY, lamps: LAMPS, glow: {}, rooms: [], walls: [], posts: [], open: { earth: () => 0 }, inlay: () => 0, earth: () => 0 };

/** plan: { cars (how many between caboose and tender), first, mid, pool, kit }. A sister of the Express gets another plan and nothing else. */
export function layTrain(seed = 1, plan = {}) {
  const r = rng(seed * 6007 + 71), kit = plan.kit || EXPRESS, many = plan.cars || 12, pool = plan.pool || POOL, mid = plan.mid || 'prison';
  // ---- the order: rolled, but never two open decks in a row, and the prison stands halfway
  let row = []; for (let t = 0; t < 200; t++) { row = r.shuffle(pool.slice()).slice(0, many - 1); row.splice(Math.floor((many - 1) / 2), 0, mid); const open = row.map((k) => (CARS[k].open ? 1 : 0)); if (!open.some((o, i) => o && open[i + 1]) && !open[0] && row[0] !== 'mail') break; }
  const order = [plan.first || 'caboose', ...row, 'tender', 'engine'], n = order.length, len = order.reduce((a, k) => a + CARS[k].L + GAP, 0) - GAP, W = Math.ceil((FRONT + len + 8) / U), H = 9, nav = new Nav(W * K, H * K), g = nav.g;
  const props = [], lights = [], rooms = [], cars = [], breaks = [], chests = [], packs = [], zones = [], marks = [], kegs = [], hangs = [], vents = [], coal = [], doors = [], bare = new Uint8Array(g.length);
  const rect = (x0, z0, x1, z1, v) => { for (let q = Math.max(0, Math.round(z0 / CELL)); q < Math.min(nav.h, Math.round(z1 / CELL)); q++) for (let p = Math.max(0, Math.round(x0 / CELL)); p < Math.min(nav.w, Math.round(x1 / CELL)); p++) g[q * nav.w + p] = v; }, round = (x, z, R) => { for (let q = Math.floor((z - R) / CELL); q <= (z + R) / CELL; q++) for (let p = Math.floor((x - R) / CELL); p <= (x + R) / CELL; p++) if (p >= 0 && q >= 0 && p < nav.w && q < nav.h && Math.hypot((p + .5) * CELL - x, (q + .5) * CELL - z) < R) g[q * nav.w + p] = 0; };
  let x = FRONT; for (let i = n - 1; i >= 0; i--) {                                                // from the engine back
    const kind = order[i], D = CARS[kind], X = x, S = new Shop(), wide = D.wide || HALF, c = { S, L: D.L, r, bogies: [3.0, D.L - 3.0], door: [D.L / 2 - 1.5, D.L / 2 + 1.5], glass: [], glow: [], coal: [], vents: [], ribs: null, spill: r.int(0, 6), pick: (k) => r.int(0, k - 1), shut: [], soft: [],
      block: (a, b, d, e) => c.shut.push([a, b, d, e]),
      prop: (m, u, v, deg, o = {}) => { const p = { m, x: X + u, z: AXIS + v, y: o.y || 0, yaw: deg * Math.PI / 180, s: o.s || 1, rx: o.rx || 0, far: 5, solid: o.solid || 0, car: i }; props.push(p); if (p.solid) (BRITTLE[m] ? c.soft : c.shut).push([u, v, p.solid + .1]); const Q = LAMPS[m]; if (Q) for (const q of Q) lights.push({ x: p.x + (q.x || 0) * p.s, y: p.y + q.y * p.s, z: p.z + (q.z || 0) * p.s, ...q.l, prop: p }); return p; },
      light: (u, y, v, k) => lights.push({ x: X + u, y, z: AXIS + v, ...GLIM[k] }), keg: (u, v) => { const p = { m: 'keg', x: X + u, z: AXIS + v, keg: true, yaw: 0, s: 1, car: i }; kegs.push(p); breaks.push(p); },
      hang: (k, hue) => { const R = c.ribs || []; for (let j = 0; j < k; j++) { const q = R[Math.round((j + .5) / k * (R.length - 1))]; if (!q) continue; const l = { x: X + q[0], y: q[1], z: AXIS + q[2], drop: .72 + r() * .2, ph: r() * 6.3, light: lights.length, red: hue === 'red', car: i }; lights.push({ x: l.x, y: l.y - l.drop - .16, z: l.z, ...GLIM[hue === 'red' ? 'red' : 'lamp'] }); hangs.push(l); } },
      blood: (k) => { for (let j = 0; j < k; j++) zones.push({ type: 'blood', x: X + 2 + r() * (D.L - 4), z: AXIS - 1.6 + r() * 4, r: .5 + r() * .8 }); }, chest: (u, v) => { const p = { m: 't_chest', x: X + u, z: AXIS + v, y: 0, yaw: Math.PI, s: 1.05, solid: .6, chest: true, far: 5, car: i }; props.push(p); chests.push(p); c.shut.push([u, v, .7]); } };
    D.make(c); if (kind !== 'engine') gangway(c); const E = D.L, end = X + E;
    if (!/engine|tender/.test(kind)) scatter(r, 't_barrel:3 t_crate:4 h_sacks:3 t_clay_jar:3 t_urn:1.2 t_book_heap:.8 p_scrollcase:.4 t_skull_candles:.6 h_firewood:.6 t_offering_box:.5', Math.round(E / 4), () => [r.range(1.4, E - 1.4), r.sign() * (wide - r.range(.95, 1.5))], (u, v, R) => u > 1.1 + R && u < E - 1.1 - R && Math.abs(v) < wide - .48 - R * .6 && Math.abs(v) > 1.25 + R && !(u > c.door[0] - R && u < c.door[1] + R) && !c.shut.concat(c.soft).some((q) => (q.length === 3 ? Math.hypot(u - q[0], v - q[1]) < q[2] + R * .9 : u > q[0] - R && u < q[2] + R && v > q[1] - R && v < q[3] + R)) && !kegs.some((k) => Math.hypot(X + u - k.x, AXIS + v - k.z) < .6 + R), (m, u, v, o) => c.prop(m, u, v, r.range(0, 360), { ...o, s: o.s * .92 }));
    rect(X, AXIS - wide + .5, end, AXIS + wide - .5, 1); if (kind === 'engine') rect(X, AXIS - wide, X + 2.6, AXIS + wide, 0); else rect(X - GAP, AXIS - DOOR, X, AXIS + DOOR, 1); for (const q of c.shut) if (q.length === 3) round(X + q[0], AXIS + q[1], q[2]); else rect(X + q[0], AXIS + q[1], X + q[2], AXIS + q[3], 0);
    for (let q = 0; q < nav.h; q++) for (let p = Math.floor((X - GAP) / CELL); p <= Math.ceil(end / CELL); p++) if (g[q * nav.w + p]) bare[q * nav.w + p] = 1; for (const q of c.soft) round(X + q[0], AXIS + q[1], q[2]);                                             // what stands there and breaks: the way is free without it
    for (const q of c.coal) coal.push({ x: X + q[0], z: AXIS + q[1], car: i }); for (const q of c.vents) vents.push({ x: X + q[0], z: AXIS + q[1], car: i }); if (c.door && kind !== 'engine') doors.push({ x0: X + c.door[0], x1: X + c.door[1], car: i });
    const gx = Math.floor(X / U), o = { id: 0, kind, x: gx, y: Math.floor((AXIS - HALF) / U), w: Math.ceil(end / U) - gx, h: 3, cx: X + E / 2, cz: AXIS, role: kind === 'engine' ? 'boss' : i ? 'main' : 'start', links: [], depth: i, long: 'x', name: D.name, x0: X, x1: end, open: !!D.open }; rooms.unshift(o); cars.unshift({ ...o, i, S, glass: c.glass, glow: c.glow, L: E, bogies: c.bogies, room: o }); x = end + GAP;
  }
  rooms.forEach((o, i) => { o.id = i; if (i) { o.links.push(rooms[i - 1]); rooms[i - 1].links.push(o); } });
  // ---- who sits where: more and worse towards the engine
  const last = rooms.length - 1; for (const o of rooms) {
    const D = CARS[o.kind]; if (!D.foes) continue; const E = o.x1 - o.x0, spots = E > 18 && o.id > 3 ? [.86, .52, .18] : [.80, .34]; spots.forEach((s, k) => { if (o.id === 1 && k === 0) return; const p = nav.free(o.x0 + E * s + r.range(-1, 1), AXIS + r.range(-1.6, 1.8), 4); if (!p) return; const at = r.pick(D.foes), mix = r.weighted(kit.packs, (q) => (q.who === at ? q.w : 0)); packs.push({ ...p, room: o.id, depth: o.id / last, elite: r.chance(.13) ? r.pick(['champion', 'unique']) : null, mix, car: o.id }); });
  }
  const at = (i, j) => { if (j < 3 || j > 5) return -1; const X = (i + .5) * U; for (const o of rooms) if (X > o.x0 - GAP && X <= o.x1) return o.id; return -1; }, tile = new Int16Array(W * H).fill(-1); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) tile[j * W + i] = at(i, j); const T = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? -1 : tile[j * W + i]);
  const start = nav.free(rooms[0].x1 - 2.2, AXIS + .4), end = nav.free(rooms[last].x0 + 9, AXIS + .4), reach = nav.field(start.x, start.z); for (let i = 0; i < g.length; i++) if (g[i] && reach[i] > 1e8) g[i] = 0; widen(nav);
  const boss = { ...rooms[last], cx: rooms[last].x0 + 9, cz: AXIS + 1 }; rooms[last].cx = boss.cx;
  /** Is there something under your feet here? Whatever falls beside the train is gone. */
  const ground = (X, Z) => { const v = Z - AXIS; if (v < -HALF - .1 || X < FRONT - 1 || X > rooms[0].x1 + .1) return false; for (const o of rooms) if (X >= o.x0 - GAP && X <= o.x1) return X >= o.x0 ? Math.abs(v) < (o.kind === 'engine' ? 6.2 : HALF + .2) : Math.abs(v) < 1.75; return false; };
  brittle(props, breaks); return { kit, seed, W, H, U, tile, at: T, floor: (i, j) => T(i, j) >= 0, land: () => false, roads: [], open: true, scenery: [], rooms, walls: [], posts: [], fronts: [], props, lights, marks, zones, chests, breaks, packs: packs.filter((p) => nav.ok(p.x, p.z)), start, end, boss, nav, bare, reach, path: rooms, length: reach[nav.i(end.x, end.z)], ground, train: { cars, order, kegs, hangs, vents, coal, doors, plan } };
}
/** Where there is room on both sides (gen.js does the same): the walking lines keep to the middle. */
export function widen(nav) { const g = nav.g, w = nav.w; for (let i = 0; i < g.length; i++) nav.wide[i] = g[i] && g[i - 2] && g[i + 2] && g[i - 2 * w] && g[i + 2 * w] ? 1 : 0; }
export { clamp };
