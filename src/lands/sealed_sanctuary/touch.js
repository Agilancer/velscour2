// What no key can say, because it is said of the world and not of the body: a palm that lies on the floor and stays there while the body goes over it, a door that falls, a strip held between two hands.
// All of it is set right after the pose is made. It hangs on the rig's `holds` as the rest of anim/own_foes.js does, once for each body. Points are in the creature's own space: x to its left, z where it looks.
import { qArc, qEuler, qMul, qInvMul, qRot, clamp, sstep, EASE } from '../../core/math.js';
const Q = new Float64Array(40), J = new Float64Array(16), DOWN = [-.75, -.8, -.25], sub = (a, b) => a.map((v, c) => v - b[c]), len = (a) => Math.hypot(...a) || 1, unit = (a) => { const l = len(a); return a.map((v) => v / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** fn(rig, seconds) runs after every pose, and once it dies dead(rig, its layer) in its stead, the last time when the body has sunk to the floor. Called from the creature's own `pose`, which knows the time. */
export const after = (r, dt, fn, dead = null) => { r.beat1 = dt; if (r.touch) return; r.touch = true; if (dead) { const sinks = r.limp; r.limp = (...a) => { sinks.apply(r, a); const d = doing(r, /^die/); if (d) dead(r, d, r.beat1); }; } (r.holds ||= []).push({ s: 'R', get w() { const d = dead && doing(r, /^die/); if (d) dead(r, d, r.beat1); else if (!(r.fell > .5)) fn(r, r.beat1); else for (const b in r.off || {}) if (r.off[b]) home(r, +b); return 0; } }); };
const home = (r, b) => { r.off[b] = 0; r.o.bones[b].position.set(r.rp[b * 3], r.rp[b * 3 + 1], r.rp[b * 3 + 2]); };
/** The deed that is on top, if its name fits, and how much of it there is. */
export const doing = (r, n) => { const L = r.layers.at(-1); return L && n.test(L.name) ? L : null; };
export const share = (L) => { const w = L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out)) : 1); return w * w * (3 - 2 * w); };
/** How much anything but `n` has hold of the body. */
export const busy = (r, n) => { let w = 0; for (const L of r.layers) if (!n.test(L.name)) w = Math.max(w, share(L)); return w; };
/** Where a row of [second, value, ease] stands at t: a number or a point. */
export function track(K, t) {
  let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1]; if (!b || t <= a[0]) return a[1]; const u = EASE[b[2] || 's'](clamp((t - a[0]) / (b[0] - a[0]))); return typeof a[1] === 'number' ? a[1] + (b[1] - a[1]) * u : a[1].map((v, c) => v + (b[1][c] - v) * u);
}
/** A point, or a way, that belongs to a bone. */
export const spot = (r, bone, v) => { const b = r.id[bone]; qRot(Q, 32, r.wq, b * 4, ...v); return [0, 1, 2].map((c) => r.wp[b * 3 + c] + Q[32 + c]); };
export const way = (r, bone, v) => { qRot(Q, 32, r.wq, r.id[bone] * 4, ...v); return [Q[32], Q[33], Q[34]]; };
/** From the land into the creature's space, and back. */
export const inside = (s, X, Z) => { const c = Math.cos(s.yaw), n = Math.sin(s.yaw), k = s.scale || 1, dx = (X - s.x) / k, dz = (Z - s.z) / k; return [dx * c - dz * n, dx * n + dz * c]; };
export const outside = (s, x, z) => { const c = Math.cos(s.yaw), n = Math.sin(s.yaw), k = s.scale || 1; return [s.x + (x * c + z * n) * k, s.z + (z * c - x * n) * k]; };
const mix = (o, i, b, j, t) => { const d = o[i] * b[j] + o[i + 1] * b[j + 1] + o[i + 2] * b[j + 2] + o[i + 3] * b[j + 3] < 0 ? -t : t; let l = 0; for (let c = 0; c < 4; c++) { o[i + c] = o[i + c] * (1 - t) + b[j + c] * d; l += o[i + c] ** 2; } l = 1 / Math.sqrt(l || 1); for (let c = 0; c < 4; c++) o[i + c] *= l; };
const settle = (r, b) => { qInvMul(r.lq, b * 4, r.wq, r.par[b] * 4, r.wq, b * 4); r.follow(b); };
/** Bone b is turned by the arc in Q[0..3], and all that hangs from it comes along. */
export const turnBy = (r, b) => { for (let c = 0; c < 4; c++) Q[4 + c] = r.wq[b * 4 + c]; qMul(r.wq, b * 4, Q, 0, Q, 4); settle(r, b); };
/** What lies along e in bone b (its own space) is made to look along v, as far as w says. */
export const look = (r, b, e, v, w = 1) => { qRot(Q, 8, r.wq, b * 4, ...e); const a = unit([Q[8], Q[9], Q[10]]), t = unit(v), d = unit(a.map((x, c) => x * (1 - w) + t[c] * w)); qArc(Q, 0, ...a, ...d); turnBy(r, b); };
/** How a hand was modelled: where its fingers go and where its palm looks. */
const palm = (r, s) => { const C = r.palms ||= {}; if (C[s]) return C[s]; const h = r.id['hand' + s] * 3, f = r.id['fing' + s] * 3, e = r.id['fore' + s] * 3, F = unit([0, 1, 2].map((c) => r.rw[f + c] - r.rw[h + c])), A = unit([0, 1, 2].map((c) => r.rw[h + c] - r.rw[e + c])), k = dot(F, A) > .75 ? F : A; return (C[s] = { f: k, n: unit([0, -1, 0].map((v, c) => v + k[c] * k[1])), l: len([0, 1, 2].map((c) => r.rw[h + c] - r.rw[e + c])) * .22 }); };
/** The wrist goes to p, by the shortest way an arm has. pole: where the elbow points. The hand keeps its turn against the forearm, or takes the one in q (four numbers). */
export function arm(r, s, p, w = 1, q = null, pole = null) {
  const { wp, wq, id } = r, A = r.armR[s], a = id['arm' + s], f = id['fore' + s], b = id['hand' + s], sg = s === 'L' ? 1 : -1; if (!A || !(w > .004) || b === undefined) return;
  const P = pole || DOWN; r.reach(J, 0, A.ik, wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2], p[0], p[1], p[2], (pole ? P[0] : -P[0]) * sg, P[1], P[2]); mix(wq, a * 4, J, 0, w); settle(r, a); mix(wq, f * 4, J, 4, w); settle(r, f); if (q) { mix(wq, b * 4, q, 0, w); settle(r, b); }
}
/** The palm of hand s comes to lie at p. fingers: the way they point; flat: where the palm looks (the floor, where nothing is said). */
export function lay(r, s, p, w = 1, fingers = null, flat = [0, -1, 0], pole = null) {
  const M = palm(r, s), b = r.id['hand' + s]; if (!r.armR[s] || !(w > .004)) return; const v = fingers ? unit(fingers) : unit(sub(p, [0, 1, 2].map((c) => r.wp[r.id['fore' + s] * 3 + c]))); arm(r, s, p.map((x, c) => x - v[c] * M.l), w, null, pole); if (!fingers) return;
  look(r, b, M.f, v, w); qRot(Q, 8, r.wq, b * 4, ...M.n); const n = [Q[8], Q[9], Q[10]], u = unit(way(r, 'hand' + s, M.f)), off = (x) => { const d = dot(x, u); return x.map((k, c) => k - u[c] * d); }, x = unit(off(n)), y = off(flat); if (len(y) < .1) return; const z = unit(y), d = unit(x.map((k, c) => k * (1 - w) + z[c] * w)); if (dot(x, z) < -.96) return; qArc(Q, 0, ...x, ...d); turnBy(r, b);
}
/** A bone leaves its place: it stands at p (creature's space), turned as pitch, yaw and roll say (degrees, 0 upright), as far as w goes; with w 0 it is where it was modelled. */
export function put(r, n, p, turn, w = 1) {
  const b = r.id[n]; if (b === undefined) return; const B = r.o.bones[b], P = r.par[b], i = b * 3; if (!(w > .002)) { if (r.off?.[b]) home(r, b); return; }
  (r.off ||= {})[b] = 1; const at = [0, 1, 2].map((c) => r.wp[i + c] * (1 - w) + p[c] * w), d = [0, 1, 2].map((c) => at[c] - r.wp[P * 3 + c]); for (let c = 0; c < 4; c++) Q[c] = r.wq[P * 4 + c] * (c < 3 ? -1 : 1); qRot(Q, 4, Q, 0, ...d); B.position.set(Q[4], Q[5], Q[6]); for (let c = 0; c < 3; c++) r.wp[i + c] = at[c];
  if (turn) { qEuler(Q, 12, ...turn); mix(r.wq, b * 4, Q, 12, w); qInvMul(r.lq, b * 4, r.wq, P * 4, r.wq, b * 4); } r.follow(b);
}
/** The same, turned as it is. */
export const move = (r, n, p) => put(r, n, p, null, 1);
/** What is worn on the back holds the hips off the floor too, once somebody lies on it: P are points of it, seen from the bone. Said once of each model. */
export const stout = (r, n, P) => { const g = r.G3?.[n]; if (!g || g.stout) return; g.stout = true; g.p = [...g.p, ...P.flat()]; };
/** The hand of the dead turns until the lowest of the points P (of what it holds, in the hand's space) lies on the floor; e: along what is held. */
export const flop = (r, n, P, e, w = 1) => { const b = r.id[n], L = len(e); for (let k = 0; k < 3; k++) { let m = 9; for (const p of P) m = Math.min(m, spot(r, n, p)[1]); if (Math.abs(m - .004) < .003) return; const v = unit(way(r, n, e)); look(r, b, e, [v[0], Math.max(-.9, v[1] - (m - .004) / L), v[2]], w); } };
/** What of him stands through a flat thing (bone n, which looks along its own z, half as wide as wide, from the height lo to hi): how much further ahead it has to be, so that every point of the bones in B is `least` behind it. */
export const through = (r, n, B, wide, lo, hi, least = .05) => {
  const c = r.id[n] * 3, X = way(r, n, [1, 0, 0]), Y = way(r, n, [0, 1, 0]), Z = way(r, n, [0, 0, 1]); let far = 0;
  for (const b of B) { const P = r.G3?.[b]?.p, i = r.id[b]; if (!P || i === undefined) continue; for (let e = 0; e < P.length; e += 3) { qRot(Q, 32, r.wq, i * 4, P[e], P[e + 1], P[e + 2]); const d = [0, 1, 2].map((k) => r.wp[i * 3 + k] + Q[32 + k] - r.wp[c + k]), y = dot(d, Y); if (y < lo || y > hi || Math.abs(dot(d, X)) > wide) continue; far = Math.max(far, dot(d, Z) + least); } } return far;
};
/** What is carried on the back lies along the back, however that is bent: v0 is which way the back runs in the model. */
export const along = (r, n, w) => { const line = (P) => unit([0, 1, 2].map((c) => P[r.id.neck * 3 + c] - P[r.id.hips * 3 + c])); look(r, r.id[n], (r.backs ||= line(r.rw)), line(r.wp), w); };
/** The weapon of the right hand looks where it was modelled to look, whatever the list of everybody's weapons says (rig.js: armR.h). Before the first pose. */
export const haft = (r, v = null) => { if (r.hafted) return; r.hafted = true; const u = v || r.steel?.u; if (u && r.armR.R) r.armR.R.h = unit([...u]); };
/** Four ways of being hit that are one's own. b, f, l, r: [root, hips, spine, chest, neck, head] at the worst moment, struck from the front, from behind, from his left, from his right; feet: which foot catches it. */
export function blows(P, { t = .10, dur = .58, over = -.14, feet = {}, more = {} } = {}) {
  const O = [0, 0, 0], N = ['root', 'hips', 'spine', 'chest', 'neck', 'head'], C = {}; for (const [n, k] of [['hurt', 'f'], ['hurtB', 'b'], ['hurtL', 'l'], ['hurtR', 'r']]) { const m = {}; N.forEach((c, i) => { const v = P[k][i]; if (!v) return; const l = i > 3 ? .06 : 0; m[c] = [[0, O], [t + l, v, 'o'], [t + l + .08, v.map((x) => x * .88)], [.40, v.map((x) => x * .34)], [dur - .07, v.map((x) => x * over)], [dur, O]]; }); C[n] = { dur, ev: [], more: { ...m, ...more }, keys: feet[k] || [[dur, {}]], soon: { kL: .24, kR: .24 }, out: .18, fade: .05 }; } C.hurt2 = () => null; return C;
}
export { sstep };
/** A hook is no stick: with a dead man it lies on its side. Turned about its own shaft by the nearer way, chosen once he lies, and then it touches the stone. u: where the far end is, as the hand has it. */
export const sideways = (r, L, u, side = 1, from = 1.2, to = 1.6) => {
  const w = sstep(from, to, L.t), P = r.G3?.handR?.p, h = r.id.handR; if (w < .01 || !P) { r.crookTo = 0; return; }
  const K = r.crook ||= (() => { let a = null, b = null, A = 0, B = 0; for (let e = 0; e < P.length; e += 3) { const v = [P[e], P[e + 1], P[e + 2]], d = Math.hypot(...v); if (v[0] * u[0] + v[1] * u[1] + v[2] * u[2] > 0) { if (d > A) { A = d; a = v; } } else if (d > B) { B = d; b = v; } } const s = unit(b.map((x) => -x)), k = a[0] * s[0] + a[1] * s[1] + a[2] * s[2]; return { s, e: unit(a.map((x, c) => x - s[c] * k)) }; })();
  const s = way(r, 'handR', K.s), e = way(r, 'handR', K.e), m = Math.hypot(s[0], s[2]) || 1, flat = [s[2] / m, 0, -s[0] / m], up = [s[1] * flat[2] - s[2] * flat[1], s[2] * flat[0] - s[0] * flat[2], s[0] * flat[1] - s[1] * flat[0]], x = e[0] * flat[0] + e[1] * flat[1] + e[2] * flat[2], y = e[0] * up[0] + e[1] * up[1] + e[2] * up[2];
  r.crookTo ||= (x < 0 ? -1 : 1) * (side || 1); const a = Math.atan2(0, r.crookTo) - Math.atan2(y, x), t = Math.atan2(Math.sin(a), Math.cos(a)) * w / 2; Q[0] = s[0] * Math.sin(t); Q[1] = s[1] * Math.sin(t); Q[2] = s[2] * Math.sin(t); Q[3] = Math.cos(t); turnBy(r, h); touches(r, L, K.s, .45, from, to);
};
/** What a dead hand holds lies on the stone with its own skin, neither in it nor over it: the far end (more than `off` from the wrist) is let down or lifted until it touches. u: where that end is, as the hand has it. */
export const touches = (r, L, u, off = .45, from = 1.25, to = 1.6) => {
  const w = sstep(from, to, L.t), P = r.G3?.handR?.p, h = r.id.handR; if (w < .01 || !P) return;
  const far = r.farther ||= (() => { const F = []; for (let e = 0; e < P.length; e += 3) if (P[e] * u[0] + P[e + 1] * u[1] + P[e + 2] * u[2] > off * Math.hypot(...u)) F.push([P[e], P[e + 1], P[e + 2]]); return F; })();
  for (let n = 0; n < 3; n++) { let low = 9, at = null; for (const v of far) { const q = spot(r, 'handR', v); if (q[1] < low) { low = q[1]; at = q; } } if (!at || Math.abs(low - .006) < .004) return; const v = way(r, 'handR', u), l = Math.hypot(at[0] - r.wp[h * 3], at[2] - r.wp[h * 3 + 2]) || 1, a = Math.atan2(v[1], Math.hypot(v[0], v[2])) - Math.atan((low - .006) / l) * w, m = Math.hypot(v[0], v[2]) || 1; look(r, h, u, [v[0] / m * Math.cos(a), Math.sin(a), v[2] / m * Math.cos(a)]); if (w < 1) return; }
};
