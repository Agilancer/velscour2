import { EASE, clamp, qEuler, qInvMul, qMul, qPart, qRot } from '../../core/math.js';
import { REST, SIZE, W, P as HIP, KN, FPS, BONE } from '../motion.js';
import { D, act, clip, late } from './kit.js';

// ---- How the lancer, the dragoon and the totem master are written: as one sees them from outside. Arms, weapon, shield and eyes are told by the FLOOR he stands on ([outwards, up, forwards]
// of the way he faces; shield [yaw, pitch, roll] and eyes [pitch, yaw, roll] in degrees), not by a back that bends and turns; here that becomes the channels of rig.js, which all hang from the chest.
const Z = new Float64Array(64), TRUNK = ['hips', 'spine', 'chest'], ARM = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], O3 = [0, 0, 0], deg = 180 / Math.PI;
/** Every blow starts in the floor: hips and feet are so much ahead of what is written, then the back, the shoulder, the elbow; the weapon comes last. Seconds. */
const LEAD = { root: .035, hips: .035, kL: .03, kR: .03, spine: .026, look: .03, chest: .016, aL: .012, aR: .012, fL: .006, fR: .006 };
const angles = (i) => { const [x, y, z, w] = Z.subarray(i, i + 4); return [Math.atan2(2 * (x * w - y * z), 1 - 2 * (x * x + z * z)) * deg, Math.atan2(2 * (y * w - x * z), 1 - 2 * (y * y + z * z)) * deg, Math.asin(clamp(2 * (x * y + z * w), -1, 1)) * deg]; };
const near = (v, was) => { if (!was) return v; const c = [v, [v[0] + 180, v[1] + 180, 180 - v[2]]].map((q) => q.map((a, i) => a - 360 * Math.round((a - was[i]) / 360))), far = (q) => Math.hypot(...q.map((a, i) => a - was[i])); return far(c[0]) <= far(c[1]) ? c[0] : c[1]; };
/** Through the keys without stopping at each: a pose on the way is passed, only where it turns round does it rest. A key with an ease of its own is come to by that. */
const flow = (T, t) => {
  let j = 0; while (j < T.length - 1 && t >= T[j + 1][0]) j++; const a = T[j], b = T[j + 1]; if (!b || t <= a[0]) return a[1]; const h = b[0] - a[0], u = (t - a[0]) / h; if (b[2]) { const e = EASE[b[2]](u); return a[1].map((v, i) => v + (b[1][i] - v) * e); }
  const slope = (k, i) => { const p = T[k - 1], q = T[k], r = T[k + 1]; if (!p || !r || q[2] || r[2]) return 0; const d0 = (q[1][i] - p[1][i]) / (q[0] - p[0]), d1 = (r[1][i] - q[1][i]) / (r[0] - q[0]); return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); };
  const u2 = u * u, u3 = u2 * u; return a[1].map((v, i) => v * (2 * u3 - 3 * u2 + 1) + b[1][i] * (3 * u2 - 2 * u3) + slope(j, i) * h * (u3 - 2 * u2 + u) + slope(j + 1, i) * h * (u3 - u2));
};
/** One moment told by the floor -> channels. was: the moment before, so that angles go the short way. */
const hang = (P, plus, was) => {
  qEuler(Z, 4, ...P.hips); if (P.spin) { qEuler(Z, 8, 0, P.spin[0], 0); qMul(Z, 12, Z, 4, Z, 8); for (let k = 0; k < 4; k++) Z[4 + k] = Z[12 + k]; } qEuler(Z, 8, ...P.spine); qMul(Z, 12, Z, 4, Z, 8); qEuler(Z, 4, ...P.chest); qMul(Z, 0, Z, 12, Z, 4); const o = {}, less = (c, v) => v.map((a, i) => a - (plus[c]?.[i] || 0)); for (const c of TRUNK) o[c] = less(c, P[c]);
  for (const c of ARM) if (P[c]) { const g = c[1] === 'L' ? 1 : -1, l = Math.hypot(...P[c]) || 1; for (let k = 0; k < 3; k++) Z[4 + k] = -Z[k]; Z[7] = Z[3]; qRot(Z, 8, Z, 4, P[c][0] * g / l, P[c][1] / l, P[c][2] / l); o[c] = [Z[8] * g, Z[9], Z[10]]; }
  if (P.sh) { qEuler(Z, 4, P.sh[1], P.sh[0], P.sh[2]); qInvMul(Z, 8, Z, 0, Z, 4); const a = near(angles(8), was?.sh && [was.sh[1], was.sh[0], was.sh[2]]); o.sh = [a[1], a[0], a[2]]; }
  if (P.look) { qEuler(Z, 4, ...P.look); qInvMul(Z, 8, Z, 0, Z, 4); const a = 2 * Math.acos(Math.min(1, Math.abs(Z[11]))) * deg; qPart(Z, 12, Z, 8, a > 78 ? 78 / a : 1); qPart(Z, 16, Z, 12, .4); qInvMul(Z, 20, Z, 16, Z, 12); o.neck = less('neck', angles(16)); o.head = less('head', angles(20)); }
  return o;
};
/** Channels, moment by moment -> keys; only the moments that matter are kept. */
const thin = (tr) => {
  const K = []; for (const c in tr) { const L = tr[c], fine = /^[afh][LR]$/.test(c) ? .012 : /^(root|k[LR])$/.test(c) ? .003 : .5; let a = 0; const keep = [0]; for (let b = 2; b < L.length; b++) for (let m = a + 1; m < b; m++) { const u = (m - a) / (b - a); if (L[m][1].some((v, i) => Math.abs(v - (L[a][1][i] + (L[b][1][i] - L[a][1][i]) * u)) > fine)) { keep.push(a = b - 1); break; } } keep.push(L.length - 1); for (const i of keep) (K[i] ||= [D(L[i][0]), {}, 'l'])[1][c] = L[i][1].map(D); }
  return K.filter(Boolean);
};
/** The stance, told by the floor -> what heroes.js wants. body: hips, back, neck and feet stand as S says too (moves.keep lays them over the recording he breathes in); otherwise only arms and shield do, and S names what the recording has. */
export const stand = (S, body) => { const o = hang(S, {}); return Object.fromEntries([...['hips', 'spine', 'chest', 'neck', 'head', 'root', 'kL', 'kR'].map((c) => [c, body ? o[c] || S[c] || O3 : O3]), ...[...ARM, 'sh'].filter((c) => o[c]).map((c) => [c, o[c].map(D)])]); };
/** For a recorded body (a death): arms and weapon told by the floor, at: how the rib cage lies in that moment [pitch, yaw, roll]. */
export const on = (at, P) => { const o = hang({ hips: at, spine: O3, chest: O3, ...P }, {}); for (const c of TRUNK) delete o[c]; return o; };
/** S: how he stands, plus: what `moves.add` lays on top of it, body: as in stand(). Gives (dur, ev, keys, o) => clip, which sets out from wherever he is and is home by dur (not with o.hold). A channel left out of a key goes straight on to the next key that
 *  has it (still: 1 in a key: what it does not name rests as it was); root, kL, kR that are never named stay where they are. o.legs: [recording, [[second of the clip, second of the recording]...]]: feet and height of the hips are that recording's, all above them is written. o.lead: how much of LEAD, 1 if not said.
 *  The poses are worked out when somebody plays the clip for the first time, not when the game loads. */
export const plain = (S, plus = {}, body) => { if (body) plus = { ...S, ...hang(S, {}) }; const feet = (P) => { if (body) for (const c of ['root', 'kL', 'kR']) if (P[c]) P[c] = P[c].map((v, i) => v - (S[c]?.[i] || 0)); return P; }; return (dur, ev, keys, { legs, lead = 1, ...o } = {}) => {
  const more = { out: .14, fade: clamp(keys[0][0] * .95, .05, .16), ...o }; return late(legs ? { ...act(legs[0], legs[1], ev), dur, ...more } : clip(dur, ev, null, more), () => {
  const T = {}; for (const [t, { still, ...v }, e] of keys) { if (still) for (const c in T) v[c] ||= T[c][T[c].length - 1][1]; for (const c in v) (T[c] ||= []).push([t, v[c], e]); } const all = [...TRUNK, ...ARM.filter((c) => S[c]), 'look', ...(S.sh ? ['sh'] : [])];
  for (const c of all) T[c] ||= [[keys[0][0], S[c]]]; if (!o.hold) for (const c in T) if (T[c][T[c].length - 1][0] < dur - .001) T[c].push([dur, S[c] || O3]);
  const n = Math.ceil(dur * 30), tr = {}; let was; for (let i = 0; i <= n; i++) { const t = i / n * dur, P = {}; for (const c in T) P[c] = flow(T[c], t + (LEAD[c] || 0) * lead); was = { ...feet(P), ...hang(P, plus, was) }; for (const c in was) if (c !== 'look') (tr[c] ||= []).push([t, was[c]]); }
  return thin(tr); });
}; };

// ---- Off the floor. A body that turns over in the air cannot tell its feet where they are on the ground: here legs hang from the pelvis and go round with it, knees bend the way the belly looks,
// toes are pointed; and a foot on the floor can roll up on to its ball. Hips, legs and feet become a recording of our own (motion.js), so that every turn goes the way it was going, once round and home.
const rot = (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; }, inv = (q) => [-q[0], -q[1], -q[2], q[3]], mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const plus3 = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], eul = (...e) => { qEuler(Z, 60, ...e); return [...Z.subarray(60, 64)]; };
const basis = (y, zz) => { const z = unit(plus3(zz, y, -dot(zz, y))), x = cross(y, z), m = [x, y, z], t = x[0] + y[1] + z[2]; let q; if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(m[1][2] - m[2][1]) / s, (m[2][0] - m[0][2]) / s, (m[0][1] - m[1][0]) / s, s / 4]; } else { const i = x[0] > y[1] && x[0] > z[2] ? 0 : y[1] > z[2] ? 1 : 2, j = (i + 1) % 3, k = (i + 2) % 3, s = Math.sqrt(1 + m[i][i] - m[j][j] - m[k][k]) * 2; q = [0, 0, 0, (m[j][k] - m[k][j]) / s]; q[i] = s / 4; q[j] = (m[i][j] + m[j][i]) / s; q[k] = (m[i][k] + m[k][i]) / s; } return unit(q); };   // the turn whose y and z axes are these
const arm3 = (C, d) => { const u = unit(d), n = unit(cross([0, -1, 0], u)), c = -u[1], q = c > .9999 ? [0, 0, 0, 1] : c < -.9999 ? [1, 0, 0, 0] : [...n.map((v) => v * Math.sqrt((1 - c) / 2)), Math.sqrt((1 + c) / 2)]; return mul(C, mul(q, [0, 0, 1, 0])); };
/** As plain(), for what leaves the floor. J: this skeleton in leg lengths, { hips: where the pelvis is, L, R: { h: hip joint, f: ankle } } as it was made. Besides what plain() knows, a key may say
 *    spin    [degrees] about his own long axis, after hips (whose angles may run past 360: they are gone through as written, and home is the nearest full turn)
 *    own     1: arms, shield and eyes of this key are told by his rib cage ([outwards, towards his crown, before his breast]), not by the floor
 *    lL lR   a leg told by the pelvis: [outwards, up, forwards, how far the toes are pointed] from hip joint to ankle, 1 is a straight leg; nL nR: where that knee looks
 *    kL kR   a foot told by the floor as before; a fourth number lifts the heel by so many degrees, the ball stays down */
export const aloft = (S, J, plus = {}, body) => { const add = plus; if (body) plus = { ...S, ...hang(S, {}) }; return (dur, ev, keys, { lead = .4, ...o } = {}) => {
  let made; const make = () => {
    const T = {}, put = (c, e) => (T[c] ||= []).push(e); for (const [t, { still, own, ...v }, e] of keys) { if (still) for (const c in T) if (!v[c] && !(/^[kl][LR]$/.test(c) && (v['k' + c[1]] || v['l' + c[1]]))) { const l = T[c][T[c].length - 1]; put(c, [t, l[1], e, l[3], l[4]]); } for (const c in v) { const g = /^[kl]([LR])$/.exec(c); put(g ? 'k' + g[1] : c, [t, v[c], e, own, g && c[0] === 'l' ? { n: v['n' + g[1]] } : null]); } }
    const base = { ...S, spin: [0], root: S.root || O3, kL: S.kL || O3, kR: S.kR || O3 }; delete T.nL; delete T.nR; for (const c in base) T[c] ||= [[keys[0][0], base[c]]];
    if (!o.hold) for (const c in T) { const l = T[c][T[c].length - 1]; if (l[0] < dur - .001) T[c].push([dur, c === 'spin' ? [360 * Math.round(l[1][0] / 360)] : c === 'hips' ? S.hips.map((v, i) => v + 360 * Math.round((l[1][i] - v) / 360)) : base[c]]); }
    const at = (c, t) => flow(T[c], t + (LEAD[c] || 0) * lead), trunk = (t) => { const P = {}; for (const c of [...TRUNK, 'spin', 'root']) P[c] = at(c, t); let H = eul(...P.hips); H = mul(H, eul(0, P.spin[0], 0)); const B = mul(H, eul(...P.spine)); return { P, H, B, C: mul(B, eul(...P.chest)) }; };
    // arms, shield and eyes as they lie against the rib cage at each key; between the keys they go with it
    let was; const R = {}, own = (c, v) => (c === 'sh' ? { sh: v } : c === 'look' ? hang({ hips: O3, spine: O3, chest: O3, look: v }, {}) : { [c]: unit(v) }); for (const c of [...ARM, 'sh', 'look']) if (T[c]) for (const [t, v, e, mine] of T[c]) { const { P } = trunk(t), h = mine ? own(c, v) : hang({ ...P, [c]: v }, {}, c === 'sh' ? was : null); if (c === 'sh') { if (mine && was) { const a = near([h.sh[1], h.sh[0], h.sh[2]], [was.sh[1], was.sh[0], was.sh[2]]); h.sh = [a[1], a[0], a[2]]; } was = h; } for (const k of c === 'look' ? ['neck', 'head'] : [c]) (R[k] ||= []).push([t, h[k], e]); }
    // legs: where the ankle is from the hip joint, how the foot lies and where the knee looks, all as the pelvis sees it
    const joint = (g, { P, H }) => plus3(plus3(J.hips, P.root), rot(H, plus3(J[g].h, J.hips, -1))), floor = (g, v, yaw) => { const sg = g === 'L' ? 1 : -1, p = v[3] ?? clamp(v[1] * 60, 0, 40), s = Math.sin(p / deg), c = 1 - Math.cos(p / deg), y = yaw * .3 / deg, f = .16 * c + J[g].f[1] * s; return { F: plus3(J[g].f, [v[0] * sg + (v[3] ? f * Math.sin(y) : 0), v[1] + (v[3] ? .16 * s - J[g].f[1] * c : 0), v[2] + (v[3] ? f * Math.cos(y) : 0)]), Q: eul(p, yaw * .3, 0), n: rot(eul(0, yaw * .5, 0), [.25 * sg, .05, 1]) }; }, short = (a) => ((a % 360) + 540) % 360 - 180;
    const legs = {}; for (const g of 'LR') { const sg = g === 'L' ? 1 : -1; legs[g] = T['k' + g].map(([t, v, e, , mine]) => { const X = trunk(t); if (!mine) { const w = floor(g, v, short(X.P.hips[1] + X.P.spin[0])), b = inv(X.H); return { t, e, floor: v, v: rot(b, plus3(w.F, joint(g, X), -1)), q: mul(b, w.Q), n: rot(b, w.n) }; }
      const l = Math.hypot(v[0], v[1], v[2]), k = Math.min(1, .985 / l), a = [v[0] * sg * k, v[1] * k, v[2] * k], n = mine.n ? [mine.n[0] * sg, mine.n[1], mine.n[2]] : [.22 * sg, 0, 1], d = unit(a), L = l * k, m = unit(plus3(n, d, -dot(n, d))), knee = plus3(d.map((x) => x * L / 2), m, Math.sqrt(Math.max(0, .25 - L * L / 4))), up = unit(plus3(knee, a, -1)); return { t, e, v: a, n, q: mul(basis(up, m), eul(v[3] ?? 40, 0, 0)) }; });
      for (let i = 1; i < legs[g].length; i++) if (dot(legs[g][i].q, legs[g][i - 1].q) < 0) legs[g][i].q = legs[g][i].q.map((x) => -x); for (const c of 'vqn') legs[g][c] = legs[g].map((k) => [k.t, k[c], k.e]); }
    const n = Math.ceil(dur * FPS), f = new Uint16Array(n + 1), d = new Int16Array((n + 1) * W), tr = {}, M = new Float64Array(SIZE), I = (v, s) => Math.max(-32767, Math.min(32767, Math.round(v * s)));
    for (let i = 0; i <= n; i++) {
      const t = Math.min(dur, i / FPS), X = trunk(t), Q = (b, q) => M.set(q, BONE[b] * 4), ch = { spine: X.P.spine, chest: X.P.chest }; for (const c in R) ch[c] = flow(R[c], t + (LEAD[c] || 0) * lead); f[i] = i; M.fill(0); Q('hips', X.H); Q('spine', X.B); Q('chest', X.C); Q('neck', mul(X.C, eul(...ch.neck))); Q('head', mul(mul(X.C, eul(...ch.neck)), eul(...ch.head))); Q('clavL', X.C); Q('clavR', X.C);
      for (const [g, sg] of [['L', 1], ['R', -1]]) { for (const [c, b] of [['a', 'arm'], ['f', 'fore'], ['h', 'hand']]) { const v = ch[c + g] || ch['f' + g]; Q(b + g, arm3(X.C, [v[0] * sg, v[1], v[2]])); }
        const L = legs[g]; let j = 0; while (j < L.length - 1 && t >= L[j + 1].t) j++; const a = L[j], b = L[Math.min(j + 1, L.length - 1)], q = g === 'L' ? 0 : 1; let F, G, N; if (a.floor && b.floor) { const w = floor(g, flow([[a.t, [...a.floor, 0].slice(0, 4).map((v, k) => (k === 3 ? a.floor[3] ?? clamp(a.floor[1] * 60, 0, 40) : v))], [b.t, [...b.floor, 0].slice(0, 4).map((v, k) => (k === 3 ? b.floor[3] ?? clamp(b.floor[1] * 60, 0, 40) : v)), b.e]], t), short(X.P.hips[1] + X.P.spin[0])); F = w.F; G = w.Q; N = w.n; } else { F = plus3(joint(g, X), rot(X.H, flow(L.v, t))); G = mul(X.H, unit(flow(L.q, t))); N = rot(X.H, flow(L.n, t)); }
        for (let c = 0; c < 3; c++) { M[HIP + 3 + q * 3 + c] = F[c] - J[g].f[c]; M[KN + q * 3 + c] = unit(N)[c]; } Q('foot' + g, G); }
      const r = plus3(X.P.root, add.root || O3, -1); M[HIP] = r[0]; M[HIP + 1] = r[1]; M[HIP + 2] = r[2];
      const o0 = i * W; for (let k = 0; k < 15; k++) { const s = M[k * 4 + 3] < 0 ? -1 : 1; for (let c = 0; c < 3; c++) d[o0 + k * 3 + c] = I(M[k * 4 + c] * s, 32767); } for (let k = 0; k < 11; k++) d[o0 + 45 + k] = I(M[HIP + k], 4096); for (let k = 0; k < 6; k++) d[o0 + 56 + k] = I(M[KN + k], 16384);
      for (const c in ch) (tr[c] ||= []).push([t, plus[c] && !/^[afh][LR]$|^sh$/.test(c) ? ch[c].map((v, k) => v - (plus[c][k] || 0)) : ch[c]]);
    }
    return { m: { name: 'aloft', k: n + 1, dur: n / FPS, f, d, mir: false }, keys: thin(tr), raw: true };
  };
  const all = () => (made ||= make()), rest = (A) => { if (A.raw && REST) { A.raw = false; for (let i = 0; i < A.m.k; i++) for (const c of [1, 3, 4, 5, 6, 7, 8]) A.m.d[i * W + 45 + c] += Math.round(REST[c] * 4096); } return A.m; };          // the recordings say where their hips and ankles were at rest; they are there by the time somebody plays this
  return late({ parts: [{ mo: 'plain/idle', get m() { return rest(all()); }, from: 0, rate: 1, t0: 0, t1: dur }], dur, ev, full: true, out: .14, fade: clamp(keys[0][0] * .95, .05, .12), ...o }, () => all().keys);
}; };
