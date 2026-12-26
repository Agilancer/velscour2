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
/** What a foe already does, with something changed. */
const still = (n, o) => (W) => ({ ...W[n], ...o });
const PAIRS = { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'], feet: ['kL', 'kR'] }, TRUNK = ['hips', 'spine', 'chest'], O = [0, 0, 0];
const EARLY = { root: -.045, hips: -.045, kL: -.03, kR: -.03, spine: -.025, chest: -.012, neck: .01, head: .025, fL: .012, fR: .012, hL: .03, hR: .03 };
const Q = new Float64Array(24), euler = (q, i) => { const x = q[i], y = q[i + 1], z = q[i + 2], w = q[i + 3]; return [Math.atan2(2 * (x * w - y * z), 1 - 2 * (x * x + z * z)) / DEG, Math.atan2(2 * (y * w - x * z), 1 - 2 * (y * y + z * z)) / DEG, Math.asin(clamp(2 * (x * y + z * w), -1, 1)) / DEG]; };

/** From what is written to what the rig plays: arms from the victim's side of it into the chest's frame, `eyes` ([pitch, yaw, roll] of the face, 0 = looks at him) into neck and head. D: the creature it is for. */
function made(c, D) {
  if (!c.own) return c; const tr = {}, start = Math.min(...c.keys.map((k) => k[0])); for (const [t, pose, ease = 's'] of c.keys) for (const n in pose) for (const ch of PAIRS[n] || [n]) (tr[ch] ||= []).push([t, typeof pose[n] === 'number' ? [pose[n], 0, 0] : pose[n], ease]);
  for (const b of TRUNK) if (!tr[b]) tr[b] = [[start, O, 's']]; if (!tr.head && !tr.neck && !tr.eyes) tr.eyes = [[start, O, 's']];
  const at = (ch, t) => { const K = tr[ch]; if (!K) return O; let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1]; if (!b || t <= a[0]) return a[1]; const u = (t - a[0]) / (b[0] - a[0]); return a[1].map((v, k) => v + (b[1][k] - v) * u); };
  const add = D.moves?.add || {}, st = D.stance || {}, of = (b) => plus(add[b] || O, st[b] || O), back = (t) => { qEuler(Q, 0, 0, 0, 0); for (const b of TRUNK) { const x = plus(at(b, t), of(b)); qEuler(Q, 4, ...x); qMul(Q, 8, Q, 0, Q, 4); for (let k = 0; k < 4; k++) Q[k] = Q[8 + k]; } };
  if (tr.eyes) { const E = tr.eyes, T = [...new Set([...E.map((k) => k[0]), ...tr.chest.map((k) => k[0]), ...tr.hips.map((k) => k[0]), ...tr.spine.map((k) => k[0])])].sort((x, y) => x - y); tr.neck = []; tr.head = []; for (const t of T) { back(t); qEuler(Q, 4, ...at('eyes', t)); qInvMul(Q, 8, Q, 0, Q, 4); if (Q[11] < 0) for (let k = 8; k < 12; k++) Q[k] = -Q[k]; const e = (E.find((k) => k[0] === t) || tr.chest.find((k) => k[0] === t) || [])[2] || 's', half = euler(Q, 8).map((v) => v * .45); qEuler(Q, 4, ...half); qInvMul(Q, 12, Q, 4, Q, 8); const cut = (v, b, m) => plus(v, of(b), -1).map((x) => D3(Math.max(-m, Math.min(m, x)))); tr.neck.push([t, cut(half, 'neck', 60), e]); tr.head.push([t, cut(euler(Q, 12), 'head', 70), e]); } delete tr.eyes; }
  const out = [], late = { ...c.late }, soon = { ...c.soon }, home = c.home ?? c.dur - .3, lag = c.lag ?? 1;
  for (const ch in tr) {
    const K = tr[ch], limb = /^[afh][LR]$/.test(ch), sg = ch[1] === 'L' ? 1 : -1; if (K[0][0] > start + .02 && late[ch] === undefined) late[ch] = Math.max(0, K[0][0] - .3); if (!c.hold && soon[ch] === undefined) soon[ch] = Math.max(0, home);
    K.forEach(([t, v, e], i) => { if (limb && !c.raw) { const l = Math.hypot(...v) || 1; back(t); Q[12] = -Q[0]; Q[13] = -Q[1]; Q[14] = -Q[2]; Q[15] = Q[3]; qRot(Q, 16, Q, 12, v[0] * sg / l, v[1] / l, v[2] / l); v = [D3(Q[16] * sg), D3(Q[17]), D3(Q[18])]; } out.push([i ? D3(Math.max(K[0][0] + .001, t + (EARLY[ch] || 0) * lag)) : t, { [ch]: v }, e]); });
  }
  const { own, raw, home: h0, lag: l0, ...rest } = c; return { fade: Math.max(.05, start), out: .2, ...rest, keys: out, late, soon };
}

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
    out.way = e; out.rad = rad; out.at = plus(to, H, -1);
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

const S1 = new Float64Array(12);
/** Arms that answer the step on top of a recorded walk that carries them like a statue's: upper arm against the leg of its own side, forearm and hand each a little later. def.swing: [upper arm, forearm, hand] in degrees, how late (rounds), how much in the run. */
function swing(r) {
  const S = r.def.swing; if (!S || r.moveW < .02) return; const L = r.layers[r.layers.length - 1], k = r.moveW * (1 + ((S[4] ?? 1) - 1) * r.run) * (L ? 1 - L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out)) : 1) : 1); if (k < .02) return; const { wq, lq, par, id } = r;
  for (const s of 'LR') ['arm', 'fore', 'hand'].forEach((b, i) => { const j = id[b + s]; if (j === undefined || !S[i]) return; const a = Math.cos((r.ph - (S[3] ?? .06) * i) * TAU) * (s === 'L' ? 1 : -1) * S[i] * k * DEG / 2; S1[4] = Math.sin(a); S1[5] = 0; S1[6] = 0; S1[7] = Math.cos(a); for (let q = 0; q < 4; q++) S1[8 + q] = wq[j * 4 + q]; qMul(wq, j * 4, S1, 4, S1, 8); qInvMul(lq, j * 4, wq, par[j] * 4, wq, j * 4); r.follow(j); });
}
/** The other hand on the shaft, for as long as a clip says so. def.two: {at: metres behind the fist, clips: {name: [[second, how much]...]}}. */
function both(r, o) {
  const c = r.fistOf.R; return { s: 'L', get w() { const L = r.layers[r.layers.length - 1], K = L && o.clips[L.name]; if (!K || L.t < K[0][0]) return 0; let i = 0; while (i < K.length - 1 && L.t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; return (a[1] + (b ? (b[1] - a[1]) * sstep(a[0], b[0], L.t) : 0)) * L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out)) : 1); },
    at(out) { const h = r.id.handR, m = plus(plus(c.at, c.way, -o.at), O); qRot(S0, 0, r.wq, h * 4, ...m); for (let k = 0; k < 3; k++) out[k] = r.wp[h * 3 + k] + S0[k]; } };
}
/** What is not written bone by bone: jolts, trembles, and the back that answers the step. Called by the rig before it lays the clips over the body. */
function lively(r, dt, add) {
  const D = r.def, PL = r.plus, ci = r.ci; if (!r.fists) { close(r); const H = r.holds ||= []; if (D.swing) H.push({ s: 'R', get w() { swing(r); return 0; } }); if (D.fist) { r.fistOf = {}; for (const s in D.fist) { r.fistOf[s] = seat(r, s, D.fist[s]); if (r.fistOf[s]?.held > 20 && D.fist[s].lead !== 0) H.push({ s, get w() { along(r, s); return 0; } }); } } if (D.two && r.fistOf?.R?.at) H.push(both(r, D.two)); }
  const put = (c, v, w) => { const i = ci[c]; if (i === undefined) return; if (r.kind[i]) add(c, v[0] * w, v[1] * w, v[2] * w); else { PL[i * 3] += v[0] * w; PL[i * 3 + 1] += v[1] * w; PL[i * 3 + 2] += v[2] * w; } };
  if (D.beat && r.moveW > .01) for (const [c, v, n = 1, late = 0, run = 1] of D.beat) put(c, v, Math.cos((r.ph * n - late) * TAU) * r.moveW * (1 + (run - 1) * r.run));
  if (D.sway) for (const [c, v, hz, k = 0] of D.sway) put(c, v, Math.sin(r.t * hz * TAU + k) * (1 - r.moveW));
  for (const L of r.layers) {
    const C = L.c; if (!C.more && !C.live) continue; const t = L.t + dt * L.speed, u = Math.min(1, L.w + dt / L.fade) * (L.out !== null ? clamp((L.out - dt) / (L.ow ?? L.out)) : 1), w = u * u * (3 - 2 * u);
    for (const c in C.more || {}) { const K = C.more[c]; let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], e = b ? EASE[b[2] || 's'](clamp((t - a[0]) / (b[0] - a[0]))) : 0; put(c, b ? a[1].map((v, k) => v + (b[1][k] - v) * e) : a[1], w); }
    for (const [c, v, hz, f = 0, to = C.dur, grow = 0] of C.live || []) { const g = clamp((t - f) / Math.max(.1, to - f)), k = sstep(f, f + .12, t) * (1 - sstep(to - .15, to, t)) * (1 + grow * g); if (k > .002) put(c, v, w * k * Math.sin((t - f) * hz * TAU * (1 + (grow ? .5 * g : 0)))); }
  }
}

// ------------------------------------------------------------------------------------------------ how a body takes a blow
// Seven builds, four sides each, laid on top of the way it stands: nobody has to straighten up to be hit. Peak at .10 s, half way home by .39. k: how much, s: which shoulder gives (1 left), w: how much the head whips, a: {f, b, l, r} arms at the peak (as the victim sees them is near enough).
const J = (peak, { t = .10, dur = .56, over = -.12 } = {}) => [[0, O], [t, peak, 'o'], [t + .09, peak.map((v) => v * .86)], [.38, peak.map((v) => v * .40)], [dur - .06, peak.map((v) => v * over)], [dur, O]];
const W = (a, b, dur = .56) => [[0, O], [.06, a, 'o'], [.155, b], [.36, b.map((v) => v * .34)], [dur - .07, a.map((v) => v * .25)], [dur, O]];          // a head: first left behind, then flung after
const HOME = Object.fromEntries(['aL', 'aR', 'fL', 'fR', 'hL', 'hR', 'kL', 'kR'].map((c) => [c, .22]));
const jolt = (more, keys, o = {}) => ({ dur: .56, ev: [], more, keys: keys || [[.56, {}]], soon: HOME, out: .16, fade: .05, ...o });
const HURTS = {
  // thrown back a step: the feet have to catch what the chest has lost
  light: ({ k = 1, s = 1, w = 1, a = {} } = {}) => ({
    hurt: jolt({ root: J([0, -.03 * k, -.17 * k]), hips: J([-7 * k, 4 * s, 0]), spine: J([-8 * k, 5 * s, 0]), chest: J([-15 * k, 12 * s, 4 * s]), neck: W([7 * w, 0, 0], [-10 * w, -4 * s, 0]), head: W([14 * w, 0, 0], [-17 * w, -8 * s, 7 * s]) }, [[.09, { ...(s > 0 ? { kR: [.03, .09, -.12] } : { kL: [.03, .09, -.12] }), ...a.f }, 'o'], [.18, s > 0 ? { kR: [.05, 0, -.30] } : { kL: [.05, 0, -.30] }]]),
    hurtB: jolt({ root: J([0, -.06 * k, .18 * k]), hips: J([9 * k, -5 * s, 0]), spine: J([7 * k, 0, 0]), chest: J([12 * k, -9 * s, 0], { t: .08 }), neck: W([-9 * w, 0, 0], [8 * w, 0, 0]), head: W([-20 * w, 5 * s, 0], [12 * w, 0, 0]) }, [[.10, { ...(s > 0 ? { kL: [.02, .11, .20] } : { kR: [.02, .11, .20] }), ...a.b }, 'o'], [.20, s > 0 ? { kL: [.04, 0, .34] } : { kR: [.04, 0, .34] }]]),
    hurtL: jolt({ root: J([-.15 * k, -.04 * k, -.02]), hips: J([0, -6, 6 * k]), chest: J([4, -16 * k, 13 * k]), neck: W([0, 0, -8 * w], [0, -6, 10 * w]), head: W([0, 6, -15 * w], [4, -10, 15 * w]) }, [[.10, { kR: [.16, .08, .02], ...a.l }, 'o'], [.19, { kR: [.26, 0, .03] }]]),
    hurtR: jolt({ root: J([.13 * k, -.09 * k, .04], { t: .12 }), hips: J([3, 9, -5 * k]), spine: J([5, 6, -5 * k]), chest: J([8, 21 * k, -9 * k], { t: .11 }), neck: W([0, 0, 7 * w], [4, 7, -8 * w]), head: W([-6, -8, 13 * w], [8, 14, -10 * w]) }, [[.12, { kL: [.12, .05, -.10], ...a.r }, 'o'], [.21, { kL: [.20, 0, -.16] }]]),
  }),
  // both feet stay where they are: one shoulder is driven back, the weight closes over it again
  heavy: ({ k = 1, s = 1, w = 1, a = {} } = {}) => ({
    hurt: jolt({ root: J([0, -.035, -.03]), spine: J([-4 * k, 9 * s, 0]), chest: J([-9 * k, 22 * s * k, 4 * s]), neck: W([5 * w, 0, 0], [-6 * w, -6 * s, 0]), head: W([12 * w, 0, 0], [-15 * w, -10 * s, 5 * s]) }, a.f && [[.10, a.f, 'o']]),
    hurtB: jolt({ root: J([0, -.07, .06]), spine: J([8 * k, -6 * s, 0]), chest: J([14 * k, -14 * s * k, 0], { t: .09 }), head: W([-16 * w, 0, 0], [10 * w, 6 * s, 0]) }, a.b && [[.10, a.b, 'o']]),
    hurtL: jolt({ root: J([-.07, -.03, 0]), hips: J([0, 0, 4 * k]), chest: J([2, -12 * k, 14 * k]), neck: W([0, 0, -6 * w], [0, 0, 7 * w]), head: W([0, 10, -12 * w], [0, 14, 9 * w]) }, a.l && [[.10, a.l, 'o']]),
    hurtR: jolt({ root: J([.05, -.08, 0], { t: .12 }), hips: J([2, 6, -3]), spine: J([4, 9 * k, 0]), chest: J([8 * k, 21 * k, -8 * k], { t: .11 }), head: W([-8 * w, -12, 8 * w], [10 * w, -6, -7 * w]) }, a.r && [[.11, a.r, 'o']]),
  }),
  // on all fours or nearly: one arm goes from under it, the shoulder dips, it catches itself
  crawl: ({ k = 1, s = 1, w = 1, a = {} } = {}) => { const L = s > 0 ? ['aL', 'fL'] : ['aR', 'fR'], gone = { [L[0]]: [.55, -.10, .80], [L[1]]: [-.55, -.45, .70] }, wide = { [L[0]]: [.95, -.25, .10], [L[1]]: [.35, -.85, .35] }; return {
    hurt: jolt({ root: J([.07 * s * k, -.15 * k, -.04]), hips: J([-4, 0, -4 * s]), chest: J([12 * k, 8 * s, -17 * s * k]), neck: W([8 * w, 0, 0], [-12 * w, 0, 5 * s]), head: W([10 * w, 0, 0], [-20 * w, -8 * s, 10 * s]) }, [[.10, { ...gone, ...a.f }, 'o'], [.22, wide]]),
    hurtB: jolt({ root: J([0, -.20 * k, .07]), hips: J([-13 * k, 5 * s, 0]), spine: J([-6 * k, 0, 0]), chest: J([-6 * k, 0, 5 * s]), head: W([-18 * w, 0, 0], [12 * w, 0, 0]) }, [[.11, { kL: [.10, 0, .16], kR: [.10, 0, .12], ...a.b }, 'o']]),
    hurtL: jolt({ root: J([-.13 * k, -.10 * k, 0]), hips: J([0, -5, 9 * k]), chest: J([4, -10, 19 * k]), head: W([0, 0, -16 * w], [-8, 12, 10 * w]) }, [[.10, { aR: [.98, -.20, .30], fR: [.55, -.85, .20], ...a.l }, 'o']]),
    hurtR: jolt({ root: J([.10 * k, -.17 * k, .03], { t: .12 }), hips: J([5, 9, -6 * k]), chest: J([10, 16 * k, -12 * k], { t: .11 }), head: W([-12, -8, 12 * w], [6, -16, -8 * w]) }, [[.12, { aL: [.90, -.45, .45], fL: [.10, -.95, .45], ...a.r }, 'o']]),
  }; },
  // under a load: the load goes first and the feet run after it, two short steps to the side
  load: ({ k = 1, s = 1, w = 1, a = {} } = {}) => { const [n, f] = s > 0 ? ['kL', 'kR'] : ['kR', 'kL'], M = { dur: .62, soon: Object.fromEntries(Object.keys(HOME).map((c) => [c, .32])) }; return {
    hurt: jolt({ root: [[0, O], [.10, [.07 * s * k, -.03, -.05], 'o'], [.24, [.24 * s * k, -.12 * k, -.10]], [.40, [.12 * s * k, -.04, -.05]], [.62, O]], hips: J([-3, 0, -3 * s], { dur: .62 }), chest: [[0, O], [.09, [-7 * k, 5 * s, 3 * s], 'o'], [.22, [-4, 4 * s, -17 * s * k]], [.40, [5, 0, 7 * s]], [.62, O]], head: W([11 * w, 0, 0], [-12 * w, 0, 8 * s * w], .62) }, [[.08, { [n]: [.13, .07, -.05], ...a.f }, 'o'], [.16, { [n]: [.26, 0, -.08], [f]: [0, 0, -.02] }], [.24, { [f]: [-.08, .05, -.05] }], [.33, { [f]: [-.14, 0, -.07], [n]: [.26, 0, -.08] }]], M),
    hurtB: jolt({ root: [[0, O], [.10, [0, -.06, .10], 'o'], [.24, [-.05 * s, -.10 * k, .20 * k]], [.42, [0, -.04, .10]], [.62, O]], chest: [[0, O], [.10, [9 * k, 0, 0], 'o'], [.24, [15 * k, 0, 5 * s]], [.42, [3, 0, -3 * s]], [.62, O]], head: W([-17 * w, 0, 0], [8 * w, 0, 0], .62) }, [[.09, { [f]: [.02, .08, .16], ...a.b }, 'o'], [.18, { [f]: [.06, 0, .32] }], [.28, { [n]: [.08, .06, .16] }]], M),
    hurtL: jolt({ root: [[0, O], [.10, [-.10 * k, -.03, 0], 'o'], [.24, [-.27 * k, -.12 * k, 0]], [.42, [-.10 * k, -.03, 0]], [.62, O]], chest: [[0, O], [.09, [2, -6, -4], 'o'], [.24, [3, -4, 20 * k]], [.42, [0, 0, -7]], [.62, O]], head: W([0, 0, -13 * w], [0, 0, 11 * w], .62) }, [[.09, { kR: [.17, .08, 0], ...a.l }, 'o'], [.18, { kR: [.34, 0, .02] }], [.30, { kL: [-.10, .05, .03] }]], M),
    hurtR: jolt({ root: [[0, O], [.11, [.09 * k, -.08, .03], 'o'], [.26, [.24 * k, -.17 * k, .06]], [.44, [.08 * k, -.05, .02]], [.62, O]], hips: J([4, 8, 0], { dur: .62 }), chest: [[0, O], [.10, [6, 10, 3], 'o'], [.26, [13 * k, 6, -17 * k]], [.44, [0, 0, 6]], [.62, O]], head: W([-8, 0, 12 * w], [6, 6, -10 * w], .62) }, [[.10, { kL: [.15, .06, .08], ...a.r }, 'o'], [.20, { kL: [.30, 0, .14] }], [.32, { kR: [-.08, .05, .05] }]], M),
  }; },
  // stiff as a board or a candle: the whole of it tips on its heels and comes back, only what burns on it lags
  stiff: ({ k = 1, s = 1, w = 1, a = {} } = {}) => ({
    hurt: jolt({ root: J([0, 0, -.10 * k]), hips: J([-11 * k, 0, 0], { over: -.3 }), spine: J([-2, 3 * s, 0]), chest: J([-2, 5 * s, 0]), head: W([5 * w, 0, 0], [-6 * w, 0, 3 * s]) }, a.f && [[.10, a.f, 'o']]),
    hurtB: jolt({ root: J([0, 0, .11 * k]), hips: J([10 * k, 0, 0], { over: -.3 }), chest: J([3, 0, 0]), head: W([-8 * w, 0, 0], [6 * w, 0, 0]) }, [[.10, { kL: [0, 0, .12], ...a.b }, 'o']]),
    hurtL: jolt({ root: J([-.09 * k, 0, 0]), hips: J([0, 0, 10 * k], { over: -.35 }), head: W([0, 0, -6 * w], [0, 0, 7 * w]) }, a.l && [[.10, a.l, 'o']]),
    hurtR: jolt({ root: J([.07 * k, 0, .02], { t: .12 }), hips: J([3, 13 * k, -7 * k], { t: .12, over: -.35 }), head: W([0, -8, 5 * w], [0, 8, -6 * w]) }, a.r && [[.11, a.r, 'o']]),
  }),
  // a neck too long or a neck that is broken: the body hardly notices, the head goes the whole way
  whip: ({ k = 1, s = 1, w = 1, a = {} } = {}) => ({
    hurt: jolt({ root: J([0, -.03, -.09 * k]), hips: J([-4 * k, 0, 0]), chest: J([-10 * k, 13 * s * k, 0]), neck: [[0, O], [.05, [14 * w, 0, 0], 'o'], [.14, [-28 * w, 0, 6 * s]], [.27, [9 * w, 0, -8 * s]], [.42, [-5 * w, 0, 5 * s]], [.58, O]], head: [[0, O], [.05, [16 * w, 0, 0], 'o'], [.17, [-32 * w, -8 * s, 14 * s]], [.31, [14 * w, 0, -12 * s]], [.45, [-6 * w, 0, 7 * s]], [.58, O]] }, [[.10, { ...(s > 0 ? { aL: [.75, .20, .62], fL: [.35, .62, .70], kR: [.03, .06, -.10] } : { aR: [.75, .20, .62], fR: [.35, .62, .70], kL: [.03, .06, -.10] }), ...a.f }, 'o'], [.19, s > 0 ? { kR: [.04, 0, -.20] } : { kL: [.04, 0, -.20] }]], { dur: .58 }),
    hurtB: jolt({ root: J([0, -.03, .10 * k]), hips: J([6 * k, 0, 0]), chest: J([11 * k, -6 * s, 0]), neck: W([-20 * w, 0, 0], [20 * w, 0, 5 * s]), head: W([-34 * w, 0, 8 * s], [24 * w, 0, -9 * s]) }, [[.10, { kL: [.02, .08, .12], ...a.b }, 'o'], [.19, { kL: [.03, 0, .22] }]]),
    hurtL: jolt({ root: J([-.09 * k, -.02, 0]), chest: J([0, -9 * k, 8 * k]), neck: W([0, 0, -17 * w], [0, 0, 21 * w]), head: W([0, 9, -27 * w], [0, -9, 28 * w]) }, [[.10, { kR: [.12, .05, 0], ...a.l }, 'o'], [.19, { kR: [.18, 0, 0] }]]),
    hurtR: jolt({ root: J([.08 * k, -.06, 0], { t: .12 }), hips: J([0, 8 * k, 0]), chest: J([4, 14 * k, -5 * k], { t: .11 }), neck: W([-6, -10, 13 * w], [6, 16, -14 * w]), head: W([-8, -20, 20 * w], [10, 26, -18 * w]) }, a.r && [[.11, a.r, 'o']]),
  }),
  // guardians do not wince: they turn the head to see who it was
  guard: ({ k = 1, s = 1, w = 1 } = {}) => { const g = { dur: .8 }, r = { dur: .9 }; return {
    hurt: jolt({ spine: J([-1, 3 * s, 0], g), chest: J([-3 * k, 6 * s * k, 0], g), neck: [[0, O], [.10, [4, 0, 0], 'o'], [.30, [-5, 6 * s, 0]], [.55, [-3, 3 * s, 0]], [.8, O]], head: [[0, O], [.10, [6 * w, 0, 3 * s], 'o'], [.30, [-9 * w, 10 * s, 0]], [.55, [-5 * w, 6 * s, 0]], [.8, O]] }, [[.8, {}]], g),
    hurtB: jolt({ chest: J([4 * k, 10 * s, 0], r), neck: [[0, O], [.12, [5, 0, 0], 'o'], [.34, [0, 18 * s, 0]], [.62, [0, 14 * s, 0]], [.9, O]], head: [[0, O], [.12, [7 * w, 0, 0], 'o'], [.36, [-4, 36 * s, 6 * s]], [.62, [-2, 30 * s, 5 * s]], [.9, O]] }, [[.9, {}]], r),
    hurtL: jolt({ chest: J([0, -5 * k, 4 * k], g), neck: [[0, O], [.10, [0, 0, 4], 'o'], [.32, [2, 14, 0]], [.55, [1, 10, 0]], [.8, O]], head: [[0, O], [.10, [0, -5, 8 * w], 'o'], [.32, [6, 26, -4]], [.55, [4, 20, -3]], [.8, O]] }, [[.8, {}]], g),
    hurtR: jolt({ root: J([.02, -.02, 0], g), chest: J([3, 7 * k, -4 * k], g), neck: [[0, O], [.10, [0, 0, -5], 'o'], [.34, [-3, -13, 0]], [.58, [-2, -9, 0]], [.8, O]], head: [[0, O], [.10, [3, 6, -9 * w], 'o'], [.34, [-6, -28, 5]], [.58, [-4, -22, 4]], [.8, O]] }, [[.8, {}]], g),
  }; },
};

// ------------------------------------------------------------------------------------------------ out of the floor
const UP = [[.05, 'burst']], from = (dur, keys, o = {}) => deed(dur, o.ev || UP, keys, { full: true, fade: .01, out: .3, home: dur - .32, lag: .6, ...o });
const RISES = {
  // light: one hand, the other hand, and it pulls itself up between them like somebody climbing out of a pond
  claw: ({ s = 1, dur = 1.55 } = {}) => { const [a, f, h, b, g, j, k, m] = s > 0 ? ['aL', 'fL', 'hL', 'aR', 'fR', 'hR', 'kL', 'kR'] : ['aR', 'fR', 'hR', 'aL', 'fL', 'hL', 'kR', 'kL'], q = dur / 1.55; return from(dur, [
    [0, { root: [0, -1.55, 0], hips: O, chest: O, eyes: [-30, 0, 0], [a]: [.25, .95, .20], [f]: [0, .95, .3], [h]: [0, .7, .7], [b]: [.4, .3, .3], [g]: [.1, .9, .3], [j]: [0, .8, .5], feet: [0, -1.5, 0] }], [.22 * q, { root: [0, -1.30, 0], chest: [6, -16 * s, 0], eyes: [-24, 0, 0], [a]: [.45, .30, .85], [f]: [.20, -.55, .80], [h]: [.1, -.4, .9], [b]: [.3, .95, .1], [g]: [.05, .9, .4], [j]: [0, .5, .85] }, 'o'],
    [.48 * q, { root: [0, -1.05, .02], chest: [24, 10 * s, 0], eyes: [-10, -14 * s, 0], [a]: [.62, -.15, .62], [f]: [.25, -.90, .35], [h]: [.1, -.5, .85], [b]: [.42, .20, .88], [g]: [.2, -.6, .76], [j]: [.1, -.4, .9], feet: [0, -1.1, 0] }, 'o'], [.80 * q, { root: [-.05 * s, -.66, .05], hips: [16, 0, 4 * s], chest: [30, -12 * s, 0], eyes: [4, 8 * s, 0], arms: [.62, -.60, .50], fores: [.25, -.92, .30], hands: [.1, -.5, .85], [k]: [.12, -.55, .22], [m]: [.05, -.9, -.1] }],
    [1.06 * q, { root: [.04 * s, -.40, .04], hips: [22, 0, 0], chest: [26, 8 * s, 0], eyes: [2, 0, 8 * s], arms: [.60, -.72, .34], [k]: [.12, 0, .30], [m]: [.06, -.15, -.24] }, 'o'], [1.30 * q, { root: [0, -.16, 0], hips: [10, 0, 0], chest: [20, 0, 0], eyes: [0, 0, 0], arms: [.62, -.70, .34], fores: [.2, -.6, .77], hands: [.1, -.5, .85], [k]: [.06, 0, .12], [m]: [.05, 0, -.10] }]]); },
  // heavy: the back comes first, like something surfacing; both fists on the floor; one knee; then it straightens against its own weight
  heave: ({ s = 1, dur = 1.95 } = {}) => { const [k, m] = s > 0 ? ['kL', 'kR'] : ['kR', 'kL'], q = dur / 1.95; return from(dur, [
    [0, { root: [0, -1.32, -.10], hips: [38, 0, 0], spine: [16, 0, 0], chest: [34, 0, 0], neck: [20, 0, 0], head: [20, 0, 0], arms: [.70, -.62, .35], fores: [.10, -.55, .80], hands: [0, -.5, .85], feet: [.05, -1.2, 0] }], [.40 * q, { root: [0, -.94, -.06], hips: [42, 0, -6 * s], chest: [32, 0, 6 * s], head: [18, 0, 0], arms: [.85, -.30, .42], fores: [.12, -.75, .64], feet: [.08, -.85, 0] }, 'o'], [.62 * q, { root: [0, -.98, -.05], hips: [44, 0, 5 * s], chest: [34, 0, -5 * s] }],
    [.95 * q, { root: [.03 * s, -.60, .02], hips: [38, 8 * s, 0], chest: [24, 0, 0], neck: [-14, 0, 0], head: [-24, 0, 0], arms: [.66, -.66, .48], fores: [.05, -.95, .30], hands: [0, -.6, .8], [k]: [.14, 0, .34], [m]: [.10, -.42, -.22] }, 'o'], [1.16 * q, { root: [.03 * s, -.64, .03], hips: [40, 8 * s, 0], chest: [28, 0, 0], head: [-18, 0, 0] }],
    [1.50 * q, { root: [0, -.24, .02], hips: [22, 0, 0], chest: [18, 0, 0], head: [-24, 0, 0], neck: [-12, 0, 0], arms: [.60, -.74, .34], fores: [.1, -.8, .55], hands: [0, -.6, .8], [k]: [.12, 0, .22], [m]: [.10, 0, -.18] }, 'o'], [1.72 * q, { root: [0, -.10, 0], hips: [8, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], head: [-6, 0, 0], neck: [-4, 0, 0] }]]); },
  // those who float, lead or sing: no hand helps; they are drawn up by the back of the neck, everything hanging, and only then does the head wake
  plank: ({ s = 1, dur = 1.75 } = {}) => { const q = dur / 1.75; return from(dur, [
    [0, { root: [0, -1.55, -.04], hips: [-6, 14 * s, 0], spine: O, chest: [4, 0, 0], neck: [30, 0, 0], head: [38, 0, 16 * s], arms: [.16, -.98, .10], fores: [.02, -.98, .18], hands: [0, -.98, .2], feet: [0, -1.5, 0] }], [.50 * q, { root: [0, -.95, -.05], hips: [-9, 8 * s, 0], chest: [6, 0, 4 * s], head: [40, 0, 12 * s], feet: [0, -.95, 0] }], [.95 * q, { root: [0, -.36, -.06], hips: [-10, -4 * s, 0], chest: [4, 0, -5 * s], neck: [32, 0, 0], head: [42, 6 * s, 6 * s], arms: [.22, -.96, .06], fores: [.05, -.97, .22], hands: [0, -.96, .25], feet: [0, -.34, -.02] }],
    [1.18 * q, { root: [0, .035, -.04], hips: [-7, 0, 0], chest: [-4, 0, 0], neck: [26, 0, 0], head: [34, 0, 0], feet: [-.06, .06, 0] }, 'o'], [1.32 * q, { root: [0, -.10, 0], hips: [6, 0, 0], chest: [12, 0, 0], neck: [18, 0, 0], head: [20, 0, 0], arms: [.40, -.88, .24], fores: [.15, -.8, .55], hands: [.1, -.7, .7], feet: [.02, 0, .02] }, 'i'], [1.50 * q, { root: [0, -.03, 0], hips: O, chest: O, neck: [-6, 0, 0], head: [-10, 8 * s, 8 * s] }, 'o']]); },
  // what crawls does not stand up: elbows first, hauled out by jerks, and it is on its way
  drag: ({ s = 1, dur = 1.5 } = {}) => { const [a, f, b, g] = s > 0 ? ['aL', 'fL', 'aR', 'fR'] : ['aR', 'fR', 'aL', 'fL'], q = dur / 1.5; return from(dur, [
    [0, { root: [0, -1.30, -.30], hips: [52, 0, 0], chest: [10, 0, 0], eyes: [6, 0, 0], [a]: [.40, .50, .80], [f]: [0, .10, .99], [b]: [.5, -.2, .8], [g]: [.1, .2, .98], hands: [0, -.3, .95], feet: [.05, -1.2, -.2] }], [.24 * q, { root: [.03 * s, -1.0, -.16], hips: [56, 8 * s, 0], chest: [14, 10 * s, 0], eyes: [4, 0, 0], [a]: [.55, -.35, .76], [f]: [.1, -.80, .60], [b]: [.45, .45, .80], [g]: [0, .10, .99] }, 'o'], [.38 * q, { root: [.03 * s, -1.02, -.14], chest: [18, 8 * s, 0] }],
    [.62 * q, { root: [-.04 * s, -.72, 0], hips: [54, -9 * s, 0], chest: [14, -12 * s, 0], eyes: [6, 8 * s, 10 * s], [a]: [.70, -.62, .10], [f]: [.2, -.95, .20], [b]: [.50, -.40, .78], [g]: [.1, -.85, .52], feet: [.10, -.60, -.10] }, 'o'], [.76 * q, { root: [-.04 * s, -.75, .01] }], [1.02 * q, { root: [0, -.46, .04], hips: [46, 6 * s, 0], chest: [10, 0, 0], eyes: [0, 0, 0], [a]: [.55, -.50, .68], [f]: [.1, -.9, .42], [b]: [.62, -.72, .25], [g]: [.2, -.95, .2], hands: [0, -.5, .85], kL: [.16, 0, .10], kR: [.14, 0, -.24] }, 'o'], [1.22 * q, { root: [0, -.34, .02], hips: [36, 0, 0], chest: [8, 0, 0] }]]); },
};

// ------------------------------------------------------------------------------------------------ foe by foe
export const OWN_FOES = {
  // ---- the Ruined Temple
  hymn_husk: { hurts: ['whip', { s: 1, w: 1.15 }], rise: ['claw', { s: 1 }] },
  black_tongue: { hurts: ['light', { k: .8, s: -1 }], rise: ['plank', { s: 1 }] },
  mandible_chanter: { hurts: ['light', { k: .7, s: 1, w: 1.3 }], rise: ['plank', { s: -1, dur: 1.85 }] },
  wax_priest: { hurts: ['stiff', { s: 1 }], rise: ['plank', { s: 1, dur: 2.0 }] },
  bell_acolyte: { hurts: ['load', { s: 1 }], rise: ['heave', { s: 1, dur: 1.8 }] },
  cantilever_hand: { hurts: ['heavy', { s: 1, w: .8 }], rise: ['heave', { s: -1 }] },
  wicker_porter: { hurts: ['load', { s: -1, k: 1.15, w: .7 }], rise: ['heave', { s: 1, dur: 1.7 }] },
  mourner: { hurts: ['light', { k: 1.45, s: 1, w: 1.6 }], rise: ['plank', { s: -1 }] },
  inward_crown: { hurts: ['crawl', { s: 1, k: .8 }], rise: ['drag', { s: 1 }] },
  lintel_god: { hurts: ['guard', { s: 1, w: .8 }] },
  // ---- the Gallows Road
  hook_pallbearer: { fist: { R: { way: 'fist' } }, hurts: ['heavy', { s: -1, k: 1.15 }], rise: ['heave', { s: 1 }] },
  rope_piper: { hurts: ['whip', { s: -1, w: 1.35, k: .8 }], rise: ['plank', { s: 1, dur: 1.65 }] },
  hookjaw: { fist: { R: { way: 'fist' } }, hurts: ['light', { k: 1.1, s: -1, w: 1.5 }], rise: ['claw', { s: -1, dur: 1.4 }] },
  red_bailiff: { fist: { R: { way: 'line' } }, hurts: ['light', { k: .85, s: 1, w: .7, a: { f: { aR: [.70, -.70, .10], fR: [.3, -.7, .6] } } }], rise: ['claw', { s: 1, dur: 1.65 }] },
  flayed_watchman: { fist: { R: { way: 'fist' }, L: { stay: true } }, hurts: ['heavy', { s: 1, k: 1.25, w: 1.1 }], rise: ['claw', { s: -1, dur: 1.75 }] },
  third_pallbearer: { fist: { R: { way: 'fist' } }, hurts: ['guard', { s: -1, k: 1.6 }] },
  // ---- the Weeping Orchard
  graft_man: { hurts: ['light', { k: 1, s: 1, w: .9 }], rise: ['claw', { s: 1, dur: 1.5 }] },
  root_crawler: { hurts: ['crawl', { s: -1, k: 1.1 }], rise: ['drag', { s: -1 }] },
  thorn_midwife: { hurts: ['light', { k: 1.25, s: -1, w: .8 }], rise: ['plank', { s: -1, dur: 1.6 }] },
  press_brute: { fist: { R: { way: 'fist' } }, hurts: ['heavy', { s: 1, k: 1, w: 1.2, a: { f: { aR: [.80, -.55, -.10], fR: [.45, -.75, .45] } } }], rise: ['heave', { s: -1, dur: 2.05 }] },
  pruner: { fist: { R: { stay: true }, L: { stay: true } }, hurts: ['stiff', { s: -1, k: 1.25, w: 1.6 }], rise: ['claw', { s: -1, dur: 1.6 }] },
  orchard_skin: { hurts: ['guard', { s: 1, k: 1.8, w: 1.2 }] },
};

/** Lays all this over the creatures (last line of creatures.js). */
export function ownFoes(C) {
  for (const k in OWN_FOES) {
    const D = C[k], X = OWN_FOES[k]; if (!D) continue; const { clips, pose, hurts, rise, moves, ...rest } = X; Object.assign(D, rest); if (moves) D.moves = { ...D.moves, ...moves }; D.extra = [...new Set([...(D.extra || []), ...Object.keys(X.fist || {}).flatMap((s) => ['fing' + s, 'tip' + s])])];
    const all = { ...clips }; if (rise) all.rise ??= RISES[rise[0]](rise[1]); if (hurts) { delete D.clips.hurt2; Object.assign(all, HURTS[hurts[0]](hurts[1])); }
    for (const q in all) { const c = typeof all[q] === 'function' ? all[q](D.clips) : all[q]; if (c) { const had = q in D.clips; D.clips[q] = made(c, D); if (!had && /^atk/.test(q)) D.clips = { ...Object.fromEntries(Object.entries(D.clips).filter(([n]) => !/^(hurt|die|rise)/.test(n))), ...D.clips }; } else delete D.clips[q]; }
    const was = D.pose; D.pose = (r, st, dt, add) => { lively(r, dt, add); was?.(r, st, dt, add); pose?.(r, st, dt, add); };
  }
}
