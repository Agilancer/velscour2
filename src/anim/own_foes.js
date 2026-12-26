// What each foe does that no other foe does: how it holds what it holds, walks, strikes, is hurt, climbs out of the floor and, if it is a guardian, falls.
// One block per foe, laid last over what creatures.js and brood.js give it (ownFoes, at the bottom). Channels: rig.js. The verdicts these cure: docs/critics/foes/.
//
//   deed(dur, ev, keys, o)   a clip by hand. Arms are written as the VICTIM sees them ([outwards, up, towards him]), however far the back is bent: made() turns them into the chest's own frame.
//                            It sets out from however the body stands (the first pose is reached by its own second), hips lead and hands trail, and by its end it is the body's own again.
//   act(rec, moments, ev, o) a recording at a pace of our own (as in own_a.js); arms in the chest's frame. turn: [[second, degrees]...] turns the whole of it so that the blow goes at the victim (motion.js: spin).
//   more: {chest: [[second, [pitch, yaw, roll], ease]...]}      laid ON TOP of whatever the body does: a jolt, a heave
//   live: [[channel, [pitch, yaw, roll], times a second, from, to, how much it grows]...]      a tremble, a breath: nothing stands still for long
//   beat: [[channel, [x, y, z], times a round, how late (rounds), in the run]...]      what answers the step in the walk; late = later than the foot
//   fist: {R: {way, bend, deep, turn}}      a hand that holds something: see seat()
//   line: {clip: [[second, how much]...]}      at the blow the hand turns until what it holds lies along the forearm: see along()
import { qEuler, qMul, qInvMul, qRot, EASE, clamp, sstep, TAU, DEG } from '../core/math.js';

const D3 = (v) => Math.round(v * 1000) / 1000, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** A recording played at a pace of our own: own_a.js tells how the moments are read. */
export function act(mo, at, ev, o = {}) {
  const parts = []; at.forEach(([t, s, to, , mix], i) => { const n = at[i + 1]; if (to) mo = to; if (n) parts.push({ mo, from: s, rate: D3(((n[2] ? n[3] ?? s + (n[0] - t) : n[1]) - s) / (n[0] - t)), t0: t, t1: n[0], ...(i && !to ? { same: true } : {}), ...(i && to ? { mix: mix || .1 } : {}) }); });
  return { parts, dur: at[at.length - 1][0], ev, out: .22, fade: .12, ...o };
}
export const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o });

// ------------------------------------------------------------------------------------------------ a fist round what it holds
/** The borrowed weapons were hung on the wrist looking straight ahead, through the back of the hand, over four stretched fingers. Here the hand is measured as it was modelled (where the fingers go, where the palm looks, which side the thumb is on), the weapon is laid
 *  into the hollow of the palm across the knuckles (way 'fist') or, a pistol, along the forearm (way 'line'), and the fingers close round it. Done once for a model, in memory: the files stay as they are. bend: degrees in each joint; deep: metres further off the palm, along: towards the fingertips. */
const SEATS = new WeakMap();
function seat(r, s, o) {
  const G = r.o.mesh?.geometry?.attributes, h = r.id['hand' + s], f = r.id['fing' + s]; if (!G?.skinIndex || h === undefined || f === undefined || !r.o.mesh.geometry.index) return null; let C = SEATS.get(G.position); if (!C) SEATS.set(G.position, C = {}); if (C[s]) return C[s];
  const P = G.position, J = G.skinIndex, S = G.skinWeight, I = r.o.mesh.geometry.index.array, n = P.count, t = r.id['tip' + s], w = (i, b) => { let v = 0; for (let k = 0; k < 4; k++) if (J.getComponent(i, k) === b) v += S.getComponent(i, k); return v; }, at = (b) => [r.rw[b * 3], r.rw[b * 3 + 1], r.rw[b * 3 + 2]], pt = (i) => [P.getX(i), P.getY(i), P.getZ(i)];
  // what is in the hand: pieces that hang on nothing but the hand
  const own = new Uint8Array(n), up = new Map(), key = (i) => `${Math.round(P.getX(i) * 5e3)},${Math.round(P.getY(i) * 5e3)},${Math.round(P.getZ(i) * 5e3)}`, find = (a) => { while (up.get(a) !== a) { up.set(a, up.get(up.get(a))); a = up.get(a); } return a; }; for (let i = 0; i < n; i++) own[i] = w(i, h) > .98 ? 2 : w(i, h) > .01 || w(i, f) > .01 ? 1 : 0;
  const K = new Map(), kk = (i) => { let k = K.get(i); if (k === undefined) { K.set(i, k = key(i)); if (!up.has(k)) up.set(k, k); } return k; }, flesh = new Set(); for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2]; if (!own[a] && !own[b] && !own[c]) continue; const x = find(kk(a)); up.set(find(kk(b)), x); up.set(find(kk(c)), find(x)); }
  for (const [i, k] of K) if (own[i] !== 2) flesh.add(find(k)); const held = [], skin = []; for (const [i, k] of K) (own[i] === 2 && !flesh.has(find(k)) ? held : skin).push(i);
  // the hand as it was modelled
  const H = at(h), R = norm(plus(at(f), H, -1)), L = Math.hypot(...plus(at(f), H, -1)), N0 = norm(plus([0, -1, 0], R, R[1])); let th = [0, 0, 0], m = 0; { const T = []; for (const i of skin) { if (w(i, h) < .4 || w(i, f) > .3) continue; const d = plus(pt(i), H, -1), a = dot(d, R); if (a < L * .4) continue; const q = plus(d, R, -a); T.push([Math.hypot(...q), q]); } T.sort((a, b) => b[0] - a[0]); for (const [, q] of T.slice(0, 20)) { th = plus(th, q); m++; } }
  let thumb = m > 6 ? norm(th) : cross(R, N0); if (o.thumb) thumb = norm(o.thumb); let N = norm(plus(N0, thumb, -dot(N0, thumb) * .5)); N = norm(plus(N, R, -dot(N, R))); const X = cross(R, N), k = dot(X, thumb) < 0 ? X.map((v) => -v) : X, near = []; for (const i of skin) { const d = plus(pt(i), H, -1), a = dot(d, R) / L; if (w(i, h) + w(i, f) > .6 && a > .45 && a < 1) near.push([dot(d, N), dot(d, k)]); } const mid = (j, q) => { const a = near.map((v) => v[j]).sort((x, y) => x - y); return a[Math.floor((a.length - 1) * q)] ?? 0; };
  const out = C[s] = { way: k, held: held.length, thumb, N, R };
  if (held.length > 20 && !o.stay) {
    // the haft as it hung: along +z, its edge outwards; its middle where the hand has it
    const z0 = H[2] + R[2] * L * .7, c = [0, 0], b = [9, -9, 9, -9]; for (const i of held) { const p = pt(i); if (Math.abs(p[2] - z0) > .05) continue; b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); } c[0] = (b[0] + b[1]) / 2; c[1] = (b[2] + b[3]) / 2; const rad = o.rad ?? Math.min(.035, Math.max(.008, (b[1] - b[0] + b[3] - b[2]) / 4)), sg = s === 'L' ? 1 : -1;
    const e = o.way === 'line' ? norm(plus(at(h), at(r.id['fore' + s]), -1)) : norm(plus(k, R, (o.tilt || 0))), side = o.way === 'line' ? norm(plus(k, e, -dot(k, e))) : norm(plus(R, e, -dot(R, e))), A = o.way === 'line' ? [[0, 0, 1], [0, 1, 0]] : [[0, 0, 1], [sg, 0, 0]], F0 = [A[0], A[1], cross(A[0], A[1])], F1 = [e, side, cross(e, side)], turn = (v) => { const x = dot(v, F0[0]), y = dot(v, F0[1]), z = dot(v, F0[2]); return [F1[0][0] * x + F1[1][0] * y + F1[2][0] * z, F1[0][1] * x + F1[1][1] * y + F1[2][1] * z, F1[0][2] * x + F1[1][2] * y + F1[2][2] * z]; };
    const to = plus(plus(plus(H, R, L * .92 + (o.along || 0)), N, mid(0, .86) + rad * .7 + (o.deep || 0)), k, (mid(1, .15) + mid(1, .85)) / 2 * .6), from = [c[0], c[1], z0];
    for (const i of held) { const p = plus(turn(plus(pt(i), from, -1)), to); P.setXYZ(i, ...p); for (const a of [G.normal, G.tangent]) { if (!a) continue; const q = turn([a.getX(i), a.getY(i), a.getZ(i)]); a.setX(i, q[0]); a.setY(i, q[1]); a.setZ(i, q[2]); } } P.needsUpdate = true; for (const a of [G.normal, G.tangent]) if (a) a.needsUpdate = true;
    out.way = e; out.rad = rad;
  }
  // the fingers go round the knuckles' own line, towards the palm
  const bend = (deg) => { const a = cross(R, N), q = Math.sin(deg * DEG / 2), x = a[0] * q, y = a[1] * q, z = a[2] * q, W = Math.cos(deg * DEG / 2); return [Math.atan2(2 * (x * W - y * z), 1 - 2 * (x * x + z * z)) / DEG, Math.atan2(2 * (y * W - x * z), 1 - 2 * (y * y + z * z)) / DEG, Math.asin(clamp(2 * (x * y + z * W), -1, 1)) / DEG]; };
  out.fing = bend(o.bend ?? 72); out.tip = bend(o.tip ?? (o.bend ?? 72) * 1.1); return out;
}
/** Tells one rig what seat() found: where the weapon looks now, and the closed fingers under every clip there is. */
function close(r) {
  r.fists = true; for (const s in r.def.fist || {}) { const c = seat(r, s, r.def.fist[s]), sg = s === 'L' ? 1 : -1; if (!c) continue; for (const [b, v] of [['fing', c.fing], ['tip', c.tip]]) { const i = r.ci[b + s]; if (i !== undefined) r.base.set(v, i * 3); } if (c.held > 20 && r.armR[s] && !r.def.fist[s].stay) { r.armR[s].h = c.way.slice(); if (!r.def.stance?.['h' + s]) r.base.set([c.way[0] * sg, c.way[1], c.way[2]], r.ci['h' + s] * 3); } }
}
const S0 = new Float64Array(12);
/** At the moment of the blow the barrel, the spike, the blade is the longer forearm: the hand is turned after everything else is posed (rig.js asks its `holds` for their weight there; ours does the work and weighs nothing).
 *  By itself: from .16 s before the blow until .12 s after it. o.line: {clip: [[second, how much]...]} where that does not do; o.lead: how much at most; o.skip: clips in which the wrist is left alone. */
function along(r, s) {
  const o = r.def.fist[s], c = r.fistOf?.[s], L = r.layers[r.layers.length - 1]; if (!c || !L || o.skip?.includes(L.name)) return; let K = o.line?.[L.name]; if (!K) { const e = L.c.ev.find((v) => /^(hit|cast|boom|throw)$/.test(v[1])); if (!e || /^(hurt|die|rise)/.test(L.name)) return; const a = o.lead ?? .85; K = [[e[0] - .16, 0], [e[0] - .02, a], [e[0] + .12, a], [e[0] + .40, 0]]; }
  let i = 0; while (i < K.length - 1 && L.t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = b ? clamp((L.t - a[0]) / (b[0] - a[0])) : 0, w = (a[1] + (b ? (b[1] - a[1]) * u * u * (3 - 2 * u) : 0)) * (L.t < K[0][0] ? 0 : 1) * L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out)) : 1); if (w < .01) return;
  const { wp, wq, lq, par, id } = r, h = id['hand' + s], f = id['fore' + s]; qRot(S0, 0, wq, h * 4, ...c.way); const v = norm([wp[h * 3] - wp[f * 3], wp[h * 3 + 1] - wp[f * 3 + 1], wp[h * 3 + 2] - wp[f * 3 + 2]]), n = [S0[0], S0[1], S0[2]], x = cross(n, v), l = Math.hypot(...x), g = Math.atan2(l, dot(n, v)) * w / 2; if (l < 1e-4 || g < .002) return;
  const q = Math.sin(g) / l; S0[4] = x[0] * q; S0[5] = x[1] * q; S0[6] = x[2] * q; S0[7] = Math.cos(g); for (let k = 0; k < 4; k++) S0[8 + k] = wq[h * 4 + k]; qMul(wq, h * 4, S0, 4, S0, 8); qInvMul(lq, h * 4, wq, par[h] * 4, wq, h * 4); r.follow(h);
}

/** What is not written bone by bone. Called by the rig before it lays the clips over the body. */
function lively(r) {
  if (!r.fists) { close(r); if (r.def.fist) { r.fistOf = {}; const H = r.holds ||= []; for (const s in r.def.fist) { r.fistOf[s] = seat(r, s, r.def.fist[s]); if (r.fistOf[s]?.held > 20 && r.def.fist[s].lead !== 0) H.push({ s, get w() { along(r, s); return 0; } }); } } }
}

// ------------------------------------------------------------------------------------------------ foe by foe
export const OWN_FOES = {
  hook_pallbearer: { fist: { R: { way: 'fist' } } },
  hookjaw: { fist: { R: { way: 'fist' } } },
  third_pallbearer: { fist: { R: { way: 'fist' } } },
  press_brute: { fist: { R: { way: 'fist' } } },
  red_bailiff: { fist: { R: { way: 'line' } } },
  flayed_watchman: { fist: { R: { way: 'fist' }, L: { stay: true } } },
  pruner: { fist: { R: { stay: true }, L: { stay: true } } },
};

/** Lays all this over the creatures (last line of creatures.js). */
export function ownFoes(C) {
  for (const k in OWN_FOES) {
    const D = C[k], O = OWN_FOES[k]; if (!D) continue; const { clips, pose, ...rest } = O; Object.assign(D, rest); D.extra = [...new Set([...(D.extra || []), ...Object.keys(O.fist || {}).flatMap((s) => ['fing' + s, 'tip' + s])])];
    for (const q in clips || {}) { if (clips[q]) D.clips[q] = clips[q]; else delete D.clips[q]; } const was = D.pose; D.pose = (r, st, dt, add) => { lively(r, st, dt, add); was?.(r, st, dt, add); pose?.(r, st, dt, add); };
  }
}
