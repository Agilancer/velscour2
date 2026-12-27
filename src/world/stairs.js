// Stairs as masonry: every flight of an area (heights.js) out of single blocks, each a little askew, worn or cracked, with a nosing over the riser below it. One mesh to 24 m.
//   block    dressed blocks: churches, castles, crypts          rough    big slabs that somebody dragged here, crooked, some gone: open country
// A step is built where it stands in the flat world (its tread at 0) and carries its own height with it (attribute `up`), so that blood and light find it as they find the floor.
import { Clay } from './edges.js';
import { rng, noise2, clamp } from '../core/math.js';
import { POST, stairsOf } from './heights.js';

const BLOCK = 24;
/** One block of a step: a tread, a rounded nosing, a riser and what one sees of its ends. s along the step, d how far it runs under the next. */
function block(C, f, h, s0, s1, front, back, low, y, tip, lean) {
  const P = (s, d, v) => [f.x ? f.o + f.k * d : s, v, f.x ? s : f.o + f.k * d], n = f.x ? [f.k, 0, 0] : [0, 0, f.k], e = f.x ? [0, 0, 1] : [1, 0, 0], flip = (f.x ? -1 : 1) * f.k > 0, quad = (a, b, c, d, N, ao) => { const o = C.P.length / 3; C.quad(...(flip ? [a, b, c, d] : [b, a, d, c]), N); for (const v of flip ? ao : [ao[1], ao[0], ao[3], ao[2]]) C.A.push(v); for (let k = o; k < C.P.length / 3; k++) C.U.push(h, 0, 0); };
  const y0 = y + lean, y1 = y - lean, up = [0, 1, 0], b = Math.SQRT1_2;
  quad(P(s0, front - tip, y0), P(s1, front - tip, y1), P(s1, back, y1), P(s0, back, y0), up, [1, 1, .62, .62]);                                                                    // the tread, dark where the next step stands on it
  quad(P(s0 + tip * .3, front, y0 - tip), P(s1 - tip * .3, front, y1 - tip), P(s1, front - tip, y1), P(s0, front - tip, y0), [n[0] * b, b, n[2] * b], [1.5, 1.5, 1.35, 1.35]);                  // the nosing
  quad(P(s0 + tip * .3, front, low), P(s1 - tip * .3, front, low), P(s1 - tip * .3, front, y1 - tip), P(s0 + tip * .3, front, y0 - tip), n, [.6, .6, 1.2, 1.2]);                   // the riser
  for (const [s, k, v] of [[s0, -1, y0], [s1, 1, y1]]) { const q = [P(s, back, low), P(s, front, low), P(s, front - tip, v), P(s, back, v)], w = (flip ? k : -k) > 0; const o = C.P.length / 3; C.quad(...(w ? [q[1], q[0], q[3], q[2]] : q), [e[0] * k, 0, e[2] * k]); for (let i = 0; i < 4; i++) { C.A.push(.5); C.U.push(h, 0, 0); } void o; }
}

/** A block of the side of a stair: from s0 to s1 across, d0 to d1 along, its foot at y0 and its top at y1 over the ground h. */
function lump(C, f, h, s0, s1, d0, d1, y0, y1, tip) {
  const P = (s, d, v) => (f.x ? [d, v, s] : [s, v, d]), face = (a, b, c, d, n, ao) => { const e1 = b.map((v, i) => v - a[i]), e2 = d.map((v, i) => v - a[i]), x = e1[1] * e2[2] - e1[2] * e2[1], y = e1[2] * e2[0] - e1[0] * e2[2], z = e1[0] * e2[1] - e1[1] * e2[0], ok = x * n[0] + y * n[1] + z * n[2] > 0; C.quad(...(ok ? [a, b, c, d] : [a, d, c, b]), n); C.A.push(...(ok ? ao : [ao[0], ao[3], ao[2], ao[1]])); for (let i = 0; i < 4; i++) C.U.push(h, 0, 0); };
  const S = [s0 + tip, s1 - tip], D = [d0 + tip, d1 - tip], q = Math.SQRT1_2, N = (s, d, v) => (f.x ? [d, v, s] : [s, v, d]);
  face(P(S[0], D[0], y1), P(S[1], D[0], y1), P(S[1], D[1], y1), P(S[0], D[1], y1), [0, 1, 0], [1.1, 1.1, 1.1, 1.1]);
  for (const [s, t, k] of [[s0, S[0], -1], [s1, S[1], 1]]) { face(P(s, d0, y0), P(s, d1, y0), P(s, d1, y1 - tip), P(s, d0, y1 - tip), N(k, 0, 0), [.55, .55, 1.1, 1.1]); face(P(s, d0, y1 - tip), P(s, d1, y1 - tip), P(t, D[1], y1), P(t, D[0], y1), N(k * q, 0, q), [1.4, 1.4, 1.4, 1.4]); }
  for (const [d, t, k] of [[d0, D[0], -1], [d1, D[1], 1]]) { face(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1 - tip), P(s0, d, y1 - tip), N(0, k, 0), [.55, .55, 1.1, 1.1]); face(P(s0, d, y1 - tip), P(s1, d, y1 - tip), P(S[1], t, y1), P(S[0], t, y1), N(0, k * q, q), [1.4, 1.4, 1.4, 1.4]); }
}

/** A stone somebody has dragged here: no corner where one would expect it. s along the step, d across it. */
function stone(C, f, h, s0, s1, d0, d1, y0, y1, r) {
  const tone = r.range(.72, 1.12), j = (k) => r.range(-k, k), a = Math.min(d0, d1), b = Math.max(d0, d1), cut = .03 + r() * .04, ring = (v, k, w) => [[s0 + k, a + k], [s1 - k, a + k], [s1 - k, b - k], [s0 + k, b - k]].map(([s, d]) => { s += j(w); d += j(w); return f.x ? [d, v + j(w * .6), s] : [s, v + j(w * .6), d]; }), R = [ring(y0, -.02, .02), ring(y1 - cut * 1.3, 0, .035), ring(y1, cut * 1.4, .025)], mid = [(f.x ? (a + b) : (s0 + s1)) / 2, 0, (f.x ? (s0 + s1) : (a + b)) / 2];
  const face = (p, q, u, v, ao) => { const e1 = q.map((n, i) => n - p[i]), e2 = v.map((n, i) => n - p[i]); let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1, out = n[0] * (p[0] + u[0] - 2 * mid[0]) + n[2] * (p[2] + u[2] - 2 * mid[2]) + n[1] * .4 > 0; n = n.map((c) => (out ? c : -c) / l); C.quad(...(out ? [p, q, u, v] : [p, v, u, q]), n); C.A.push(...(out ? ao : [ao[0], ao[3], ao[2], ao[1]]).map((v) => v * tone)); for (let i = 0; i < 4; i++) C.U.push(h, 0, 0); };
  for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; face(R[0][k], R[0][n], R[1][n], R[1][k], [.6, .6, 1.2, 1.2]); face(R[1][k], R[1][n], R[2][n], R[2][k], [1.3, 1.3, 1.45, 1.45]); } face(R[2][0], R[2][1], R[2][2], R[2][3], [1.1, 1.1, 1.1, 1.1]);
}

export function stairs(A, seed) {
  if (!A.flights?.length) return []; const r = rng(seed + 91), rough = stairsOf(A.kit) === 'rough', M = new Map(), clay = (x, z) => { const k = Math.floor(x / BLOCK) + ',' + Math.floor(z / BLOCK); if (!M.has(k)) M.set(k, Object.assign(new Clay(), { A: [] })); return M.get(k); };
  for (const f of A.flights) {
    if (f.model || f.slope) continue;
    if (rough) { // steps cut into the ground (build.js lays them), each held by a row of stones; here and there one has gone
      const lo = f.x ? f.x0 : f.z0, hi = f.x ? f.x1 : f.z1, a = f.x ? f.z0 : f.x0, b = f.x ? f.z1 : f.x1, down = f.h1 < f.h0 ? 1 : -1, t = (hi - lo) / f.n, rise = Math.abs(f.h1 - f.h0) / f.n, foot = Math.min(f.h0, f.h1), C = clay((f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2);
      for (let k = 0; k < f.n; k++) { const front = down > 0 ? hi - k * t : lo + k * t, h = foot + (k + 1) * rise, last = k === f.n - 1; let gone = 0, s = a + r.range(-.45, .35); const end = b + r.range(-.35, .45);
        while (s < end - .25) { let w = r() < .24 ? r.range(.36, .7) : r.range(.8, 1.8); if (end - s - w < .35) w = end - s; const wob = (noise2(s * .8 + k * 3.1, front * .7) - .5) * .16;
          if (gone || r() > .13) { gone = 0; stone(C, f, h, s + .012, s + w - .012, front + down * (.05 + wob), front - down * ((last ? .5 : .56) + r.range(-.04, .06)), -rise - .14, r.range(-.02, .045), r); }
          else { gone = 1; const P = (u, v, d) => (f.x ? [front + d * down, v, u] : [u, v, front + d * down]), q = [P(s - .1, -rise - .05, .0), P(s + w + .1, -rise - .05, .0), P(s + w + .1, 0, -.06), P(s - .1, 0, -.06)], turn = (f.x ? -1 : 1) * down > 0; C.quad(...(turn ? q : [q[1], q[0], q[3], q[2]]), f.x ? [down, 0, 0] : [0, 0, down]); C.A.push(.45, .45, .7, .7); for (let i = 0; i < 4; i++) C.U.push(h, 0, 0); }      // one has gone: the earth behind it
          s += w; } }
      continue; }
const lo = f.x ? f.x0 : f.z0, hi = f.x ? f.x1 : f.z1, a = f.x ? f.z0 : f.x0, b = f.x ? f.z1 : f.x1, down = f.h1 < f.h0 ? 1 : -1, n = f.n, t = (hi - lo) / n, rise = Math.abs(f.h1 - f.h0) / n, foot = Math.min(f.h0, f.h1), C = clay((f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2);
    // k counts from the foot; the last step is level with the floor it leads to. o: where its front stands, k: which way it looks
    for (let k = 0; k < n; k++) { const front = down > 0 ? hi - k * t : lo + k * t, F = { x: f.x, o: front, k: down }, h = foot + (k + 1) * rise; let s = a - .02; const end = b + .02;
      while (s < end - .02) { let w = r.range(.95, 1.75); if (end - s - w < .5) w = end - s; const x = f.x ? front : s + w / 2, z = f.x ? s + w / 2 : front, worn = noise2(x * .6 + 3, z * .6 + k), v = r(), sink = v < .10 ? -r.range(.02, .045) : r.range(-.008, .006), out = v > .93 ? r.range(-.05, -.02) : r.range(-.006, .012), tip = .018 + .035 * Math.max(0, worn), lean = v < .06 ? r.range(-.02, .02) : 0, g = .005;
        if (w > 1.2 && v > .72 && v < .82) { const c = s + w * r.range(.35, .65); block(C, F, h, s + g, c - .004, .03 + out, -t - .1, -rise - .06, sink, tip, lean); block(C, F, h, c + .006, s + w - g, .03 + out - .015, -t - .1, -rise - .06, sink - .02, tip * 1.4, -lean - .008); } else block(C, F, h, s + g, s + w - g, .03 + out, -t - .1, -rise - .06, sink, tip, lean); s += w; } }
    // to both sides: blocks that go down with it in broad steps of their own, a post at either end with a slab on it
    if (f.cheeks) for (const [s0, s1] of [[a - .02, a + .5], [b - .5, b + .02]]) { const len = hi - lo, m = Math.max(1, Math.round(len / 1.35)), L = len / m, D = (u) => (down > 0 ? hi - u : lo + u), pair = (u, v) => [Math.min(D(u), D(v)), Math.max(D(u), D(v))];
      for (let i = 0; i < m; i++) { const top = foot + rise * n * clamp((i + 1) / m), here = foot + rise * n * (i + .5) / m, o = r.range(-.012, .012); lump(C, f, here, s0 + o, s1 + o, ...pair(i * L + .006, (i + 1) * L - .006), foot - here - .1, top - here + .30 + r.range(-.02, .02), .035 + r() * .02); }
      for (const [u, g] of [[-.28, foot], [len - .16, foot + rise * n]]) { const o = r.range(-.015, .015); lump(C, f, g, s0 - .05 + o, s1 + .09 + o, ...pair(u, u + .62), -.3, POST - .13, .03); lump(C, f, g, s0 - .10 + o, s1 + .15 + o, ...pair(u - .06, u + .68), POST - .135, POST, .04); lump(C, f, g, s0 - .08 + o, s1 + .13 + o, ...pair(u - .05, u + .67), -.3, .16, .04); } }
  }
  return [...M.values()].map((c) => c.geometry());
}
