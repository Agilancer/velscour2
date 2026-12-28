// The ground of a lair: one arena, a short way in, and nothing else. Out of few words: ground({ shape: 'round', across: 36, way: 12 }) is what a kit gives as `lay` (gen.js builds the rest as anywhere else);
// layLair(seed, spec) gives at once what generate() gives, for tests. Numbers only, no graphics. What happens on it: lands/lairs/play.js. How a lair is written down: docs/LAIRS.md.
//
//   shape    round   { across }                         a circle
//            long    { across, deep }                    a court with round corners, deep along the way in
//            court   { across, deep }                    a court that is turned to the eye: its far wall stands straight across the picture
//            ring    { across, hole }                    a circle about something nobody walks on (hole: metres across)
//            bridge  { across, deep }                    narrow and straight, away from the way in
//            terraces{ across, steps: [[metres from the middle, metres up], ...] }   a circle in rings that lie one above (or below) the next; the ramps between them are walked anywhere
//            own     (x, z) => metres inside the edge    anything: x and z from the middle
//   across   26 to 44. deep: the same if it is not said
//   way      metres of road from the gate to the arena, 8 to 20. from: 'z' (comes in from the lower left) or 'x' (from the lower right). wide: tiles, 2
//   first    tiles of the room where one arrives, 3
//   up       metres the arena lies above the place where one arrives (below nought: it lies in a hollow)
//   rise     [[metres outside the edge, metres up], ...]: how the land about it climbs behind it (a valley, a crater); before it (towards the eye) it takes `front` of that, .12
//   stop     [[u, v, radius], ...]: what one cannot walk through, from the middle, u to the right and v away from the eye
//   rim      { back: 'model:3 other', front: 'model', gap: metres from one to the next, off: metres outside the edge, sizes: [.9, 1.2] }: what stands round it. Tall things behind, low ones before
//   wild     metres the edge wavers                       reach    with a shape of your own: how far from the middle there may be floor (left out: half of across)
import { rng, clamp, noise2 } from '../core/math.js';
import { KITS } from './kits.js';
import { generate } from './gen.js';
const U = 4, CELL = .5, Q = Math.SQRT1_2, hyp = Math.hypot, list = (x) => (!x ? [] : String(x).trim().split(/\s+/).map((q) => { const [m, w] = q.split(':'); return [m, w ? +w : 1]; }));
/** From the picture to the plan: u to the right, v away from the eye. */
export const xz = (u, v) => [(u - v) * Q, (-u - v) * Q], uv = (x, z) => [(x - z) * Q, (-x - z) * Q];
const box = (a, b, r) => (x, z) => { const p = Math.abs(x) - a + r, q = Math.abs(z) - b + r; return r - (hyp(Math.max(p, 0), Math.max(q, 0)) + Math.min(Math.max(p, q), 0)); };
/** How many metres inside the edge a point is (below nought: outside). */
export const SHAPES = {
  round: (S) => { const R = S.across / 2; return (x, z) => R - hyp(x, z); }, terraces: (S) => SHAPES.round(S),
  long: (S) => box(S.across / 2, S.deep / 2, Math.min(S.across, S.deep) * .22), bridge: (S) => box(S.across / 2, S.deep / 2, .5),
  court: (S) => { const f = box(S.across / 2, S.deep / 2, 2.5); return (x, z) => f(...uv(x, z)); },
  ring: (S) => { const R = S.across / 2, h = (S.hole || 8) / 2; return (x, z) => Math.min(R - hyp(x, z), hyp(x, z) - h); },
};
const along = (P, d) => { if (!P?.length) return 0; let [a, y] = [0, 0]; for (const [b, w] of P) { if (d <= b) { const t = clamp((d - a) / Math.max(.01, b - a)); return y + (w - y) * t * t * (3 - 2 * t); } a = b; y = w; } return y; };

/** What gen.js asks of a kit with a ground plan of its own. */
export const ground = (spec) => (seed) => {
  const S = { shape: 'round', across: 32, way: 12, from: 'z', wide: 2, first: 3, up: 0, front: .12, wild: 0, ...spec }; S.deep ??= S.across; const r = rng(seed * 977 + 41), own = typeof S.shape === 'function' ? S.shape : SHAPES[S.shape]?.(S); if (!own) throw new Error(`no lair of the shape '${S.shape}'. There are: ${Object.keys(SHAPES).join(' ')}`);
  const salt = r.range(0, 90), inn = S.wild ? (x, z) => { const a = Math.atan2(x, z); return own(x, z) + noise2(Math.cos(a) * 2.2 + salt, Math.sin(a) * 2.2 + salt) * S.wild; } : own;
  // the arena, as many tiles as it needs, a room before it and a road between: all of it in tiles from the middle of the arena, moved into the corner at the end
  const diag = S.reach ? 2 * S.reach : S.shape === 'court' ? Q * (S.across + S.deep) : 0, half = (m) => Math.ceil(((diag || m) / 2 + S.wild) / U), a = half(S.across), b = half(S.deep), alongX = S.from === 'x', n = Math.max(2, Math.round(S.way / U)), f = S.first, w = S.wide, M = new Map(), key = (i, j) => i * 1000 + j, lane = -Math.floor(w / 2);
  for (let j = -b; j < b; j++) for (let i = -a; i < a; i++) { let best = -9; for (let q = 0; q < 25; q++) best = Math.max(best, inn((i + ((q % 5) + .5) / 5) * U, (j + (Math.floor(q / 5) + .5) / 5) * U)); if (best > .15) M.set(key(i, j), 1); }
  const arm = alongX ? a : b, cell = (d, k) => (alongX ? key(d, k) : key(k, d)); let mouth = arm; for (let d = arm - 1; d > 0; d--) if ([...Array(w).keys()].every((k) => M.has(cell(d, lane + k)))) { mouth = d + 1; break; }      // where the road meets it
  const len = mouth + n - arm > 1 ? n - (arm - mouth) : n, end = Math.max(mouth + len, arm + 1), off = lane + Math.floor((w - f) / 2);
  for (let d = mouth; d < end; d++) for (let k = 0; k < w; k++) M.set(cell(d, lane + k), 1000); for (let d = end; d < end + f; d++) for (let k = 0; k < f; k++) M.set(cell(d, off + k), 0);
  const P = 2, i0 = -a - P, j0 = -b - P, i1 = (alongX ? end + f : Math.max(a, off + f)) + P, j1 = (alongX ? Math.max(b, off + f) : end + f) + P, W = i1 - i0, H = j1 - j0, tile = new Int16Array(W * H).fill(-1), up = new Float32Array(W * H), X = -i0 * U, Z = -j0 * U;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const t = M.get(key(i + i0, j + j0)); if (t !== undefined) tile[j * W + i] = t; }
  const start = { id: 0, gx: 1, gy: 1, x: (alongX ? end : off) - i0, y: (alongX ? off : end) - j0, w: f, h: f, up: -S.up, role: 'start', links: [], depth: 0 }, arena = { id: 1, gx: 0, gy: 0, x: -a - i0, y: -b - j0, w: 2 * a, h: 2 * b, up: 0, role: 'boss', links: [], depth: 1 }; start.links.push(arena); arena.links.push(start);
  const mid = (lane + w / 2) * U, at = (d) => (alongX ? [X + d * U, Z + mid] : [X + mid, Z + d * U]), p0 = at(mouth), p1 = at(end), into = alongX ? [-1, 0] : [0, -1], roads = [[start, p1, p0, arena]], ways = [{ a: arena, b: start, x: alongX, from: (alongX ? X : Z) / U + mouth, to: (alongX ? X : Z) / U + end, lane: (alongX ? Z : X) / U + lane, wide: w }];
  // the true edge runs through the tiles: whatever of them lies outside is shut, row by row; the road keeps its breadth until it is inside
  const corridor = (x, z) => { const d = alongX ? x : z, k = alongX ? z : x; return d > 0 && Math.abs(k - mid) < w * U / 2 - .4; }, walk = (x, z) => inn(x, z) > .55 || corridor(x, z), shut = []; for (let v = 0; v < 2 * b * U / CELL; v++) { const z = -b * U + (v + .5) * CELL; let from = null; for (let u = 0; u <= 2 * a * U / CELL; u++) { const x = -a * U + (u + .5) * CELL, no = u < 2 * a * U / CELL && !walk(x, z); if (no && from === null) from = x - CELL / 2; if (!no && from !== null) { shut.push([X + from, Z + z - CELL / 2, X + x - CELL / 2, Z + z + CELL / 2]); from = null; } } }
  const round = (S.stop || []).map(([u, v, q]) => { const [x, z] = xz(u, v); return [X + x, Z + z, q]; });
  // how high it lies: the road climbs (or falls) to it, and inside a terrace is a ring
  const steps = S.steps, floor = (x, z) => { if (!steps) return 0; const d = hyp(x, z); let y = steps[0][1]; for (let i = 1; i < steps.length; i++) { const [q, h] = steps[i], t = clamp((d - q + 1.2) / 2.4); y += (h - steps[i - 1][1]) * t * t * (3 - 2 * t); } return y; }, edgeUp = steps ? floor(...(alongX ? [mouth * U, 0] : [0, mouth * U])) : 0;
  const lie = (x, z) => { const d = (alongX ? x : z) / U; return d >= end ? -S.up : d > mouth && inn(x, z) < .55 ? edgeUp + (-S.up - edgeUp) * clamp((d - mouth) / (end - mouth)) : floor(x, z); }, high = (x, z) => { const i = Math.floor(x / U), j = Math.floor(z / U); if (i < 0 || j < 0 || i >= W || j >= H || tile[j * W + i] < 0) return null; const y = lie(x - X, z - Z), e = .2; return [y, (lie(x - X + e, z - Z) - lie(x - X - e, z - Z)) / (2 * e), (lie(x - X, z - Z + e) - lie(x - X, z - Z - e)) / (2 * e), 0]; };
  // the edge itself, every half metre, for whatever stands round it and for walls that close: [x, z, which way is in, u and v from the middle]
  const edge = []; { const N = Math.round(Math.PI * (S.across + S.deep)), out = Math.max(S.across, S.deep) * .8 + 4; let last = null; for (let k = 0; k < N * 2; k++) { const t = k / (N * 2) * Math.PI * 2, s = Math.sin(t), c = Math.cos(t); let d = out; while (d > 0 && inn(s * d, c * d) < 0) d -= .15; const x = s * d, z = c * d; if (last && hyp(x - last[0], z - last[1]) < .5) continue; last = [x, z]; const g = .3, gx = inn(x + g, z) - inn(x - g, z), gz = inn(x, z + g) - inn(x, z - g), [u, v] = uv(x, z); edge.push({ x: X + x, z: Z + z, in: Math.atan2(gx, gz), u, v, door: (alongX ? x : z) > 0 && Math.abs((alongX ? z : x) - mid) < w * U / 2 + .9 }); } }
  const lair = { spec: S, x: X, z: Z, across: S.across, deep: S.deep, inside: (x, z) => inn(x - X, z - Z), edge, mouth: { x: p0[0], z: p0[1], in: into, wide: w * U }, gate: { x: p1[0], z: p1[1] }, place: (u, v) => { const [x, z] = xz(u, v); return { x: X + x, z: Z + z }; }, uv: (x, z) => uv(x - X, z - Z) };
  const last = (A, dice) => {
    A.lair = lair; const F = A.heights; A.boss.cx = X; A.boss.cz = Z; A.end = A.nav.free(X, Z) || A.end;
    // the land outside climbs away from it, most behind
    if (F && S.rise) { const { w: fw, h: fh, H: L } = F; for (let q = 0; q < fh; q++) for (let p = 0; p < fw; p++) { const x = (p + .5) * CELL - X, z = (q + .5) * CELL - Z, t = A.at(Math.floor((x + X) / U), Math.floor((z + Z) / U)), d = -inn(x, z); if (d <= 0 || t === 0 || t === 1000) continue; const [, v] = uv(x, z), l = hyp(x, z) || 1, k = clamp(.5 + v / l * .9), near = clamp((hyp(Math.max(0, Math.abs((alongX ? z : x) - mid) - w * U / 2), 0) - .3) / 3.5), inWay = (alongX ? x : z) > 0 ? near : 1; L[q * fw + p] += along(S.rise, d) * (S.front + (1 - S.front) * k) * inWay * (1 + .22 * noise2(x * .11 + 7, z * .11 + 3)); } for (let q = 0; q < fh; q++) for (let p = 0; p < fw; p++) { const i = q * fw + p, l = Math.max(0, p - 1), g = Math.min(fw - 1, p + 1), t = Math.max(0, q - 1), o = Math.min(fh - 1, q + 1); F.X[i] = clamp((L[q * fw + g] - L[q * fw + l]) / ((g - l) * CELL), -1.4, 1.4); F.Z[i] = clamp((L[o * fw + p] - L[t * fw + p]) / ((o - t) * CELL), -1.4, 1.4); } F.was = undefined; F.lo = null; }
    // what stands round it
    const R = S.rim; if (R) { const back = list(R.back), front = list(R.front), gap = R.gap || 3, [s0, s1] = R.sizes || [.9, 1.15]; let left = dice.range(0, gap), was = null; for (const e of edge) { if (was) left -= hyp(e.x - was.x, e.z - was.z); was = e; if (left > 0 || e.door) continue; const L = e.v > (R.turn ?? -2) ? back : front; left = gap * dice.range(.82, 1.2) * (L === front ? R.few ?? 1 : 1); if (!L.length) continue; const m = dice.weighted(L, (q) => q[1])[0], o = (R.off ?? .9) + dice.range(-.2, .5); A.scenery.push({ m, x: e.x - Math.sin(e.in) * o, z: e.z - Math.cos(e.in) * o, y: -.05, yaw: e.in + (R.face ?? 0) + dice.range(-.16, .16) * (R.loose ?? 1), s: dice.range(s0, s1), w: gap * .5, rim: true }); } }
    spec.last?.(A, dice, lair);
  };
  return { W, H, tile, up, rooms: [start, arena], ways, roads, flights: [], ledges: [], shut, round, taken: round.map(([x, z, q]) => [x, z, q + .3]), build: [], doors: new Map([[0, [[...p1, ...into.map((e) => -e)]]], [1, [[...p0, ...into]]]]), path: 2, di: 0, dj: 0, levels: [-S.up, 0], high, last };
};
/** What generate() gives, for a lair that has no land yet: spec, and `kit` for how it is to look (any that lies in KITS). */
export function layLair(seed, spec = {}) { const base = KITS[spec.kit] || KITS.temple, name = '_lair', was = KITS[name]; KITS[name] = { ...base, lay: ground(spec), path: undefined, packs: [], throne: 3 }; try { return generate({ kit: name }, seed); } finally { if (was) KITS[name] = was; else delete KITS[name]; } }
