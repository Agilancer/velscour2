// What the heroes' own files (one per class, beside this one) share: how a deed is written, never what it looks like.
// Channels: rig.js. cut, splice, chain, take, reel, fall, lay: cuts.js. `clip(dur, ev, keys, o)` writes one by hand.
import { take, reel, fall, clip, fist, cut } from '../cuts.js'; import { move, perform, SIZE } from '../motion.js'; import { qEuler, qMul, qRot } from '../../core/math.js';
export { take, reel, fall, clip, fist, cut };

export const D = (v) => Math.round(v * 1000) / 1000;
/** A recording played at a pace of our own. at: [[second of the clip, second of the recording, then if another recording takes over here: its name, where the last one had got to, how long they melt]...]; the wind-up can be held back, the blow quick, the way home slow or backwards. */
export function act(mo, at, ev, o = {}) {
  const parts = []; at.forEach(([t, s, to, , mix], i) => { const n = at[i + 1]; if (to) mo = to; if (n) parts.push({ mo, from: s, rate: D(((n[2] ? n[3] ?? s + (n[0] - t) : n[1]) - s) / (n[0] - t)), t0: t, t1: n[0], ...(i && !to ? { same: true } : {}), ...(i && to ? { mix: mix || .1 } : {}) }); });
  const { aim, ...more } = o, c = { parts, dur: at[at.length - 1][0], ev, out: .2, fade: .12, ...more }; return aim ? late(c, () => floored(c, aim, o.keys || [])) : c;
}
/** `aim` in act(): where arm, forearm and weapon point against the FLOOR and the way he faces, however far the recorded back is bent or turned under them: [second, { aR, fR, hR ... }], null gives the limb back to the recording. What `keys` says of the trunk is reckoned in. Between two keys the direction is worked out every thirtieth of a second, for the back goes on turning. */
const V = new Float64Array(16), POSE = [new Float64Array(SIZE), new Float64Array(SIZE)];
function floored(c, aim, keys) {
  if (!c.parts.every((p) => move(p.mo))) return keys; const at = (ch, t) => { const L = keys.filter((k) => k[1][ch]); if (!L.length) return O3; let i = 0; while (i < L.length - 1 && L[i + 1][0] <= t) i++; const a = L[i], b = L[i + 1], u = b ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0; return t < a[0] ? a[1][ch].map((v) => v * t / a[0]) : b ? a[1][ch].map((v, j) => v + (b[1][ch][j] - v) * u) : a[1][ch]; };
  const own = (t, v, side) => { const o = POSE[0]; perform(c, t, o, POSE[1]); for (let k = 0; k < 4; k++) V[k] = o[8 + k]; for (const ch of ['hips', 'spine', 'chest']) { qEuler(V, 4, ...at(ch, t)); qMul(V, 8, V, 0, V, 4); for (let k = 0; k < 4; k++) V[k] = V[8 + k]; } for (let k = 0; k < 3; k++) V[k] = -V[k]; const l = Math.hypot(...v); qRot(V, 4, V, 0, v[0] * side / l, v[1] / l, v[2] / l); return [V[4] * side, V[5], V[6]].map(D); };
  const K = {}; for (const [t, p] of aim) for (const ch in p) (K[ch] ||= []).push([t, p[ch]]); const out = [];
  for (const ch in K) K[ch].forEach(([t, v], i) => { const side = ch[1] === 'L' ? 1 : -1, n = K[ch][i + 1]; out.push([t, { [ch]: v && own(t, v, side) }]); if (v && n?.[1]) for (let s = t + 1 / 30; s < n[0] - .02; s += 1 / 30) { const u = (s - t) / (n[0] - t), w = u * u * (3 - 2 * u); out.push([D(s), { [ch]: own(s, v.map((x, j) => x + (n[1][j] - x) * w), side) }, 'l']); } });
  return [...keys, ...out].sort((a, b) => a[0] - b[0]);
}
export const hit = (t, w = .12) => [[D(Math.max(.02, t - w)), 'whoosh'], [t, 'hit']], cast = (t, w = .1, n = 'cast') => [[D(Math.max(.02, t - w)), 'whoosh'], [t, n]];

/** Up to this second the recording has these limbs, and hands them over on the way to the next key that names them. rec(.4, 'L', 'R'): both arms, shield and weapon hand with them. */
export const rec = (t, ...of) => [t, Object.fromEntries(of.flatMap((k) => ({ L: ['aL', 'fL', 'sh'], R: ['aR', 'fR', 'hR'] }[k] || [k])).map((k) => [k, null]))];
export const O3 = [0, 0, 0], ARMS = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], LIMB = /^([afh][LR]|arms|fores|hands)$/;
/** Where an arm points when it was written for a straight back and the back is bent forward by p degrees. */
export const tip = (p, v) => { const a = p * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c + v[2] * s, v[2] * c - v[1] * s]; };
export const bent = (p, S) => Object.fromEntries(Object.entries(S).map(([k, v]) => [k, LIMB.test(k) ? tip(p, v) : v]));
/** The way home: every joint back to how this body stands, so that no blow ends in a statue. */
export const home = (S) => ({ chest: O3, spine: O3, hips: O3, neck: O3, head: O3, root: O3, kL: O3, kR: O3, ...Object.fromEntries(ARMS.map((k) => [k, S[k]])) });
/** A deed by hand that sets out from the stance (fade: how long the first pose takes) and goes back to it by its end. P: how far this back is bent as it stands; then all arms are written for a straight one. */
export const deed = (S, P) => (dur, ev, keys, o = {}) => { const at = {}, K = P === undefined ? keys : keys.map(([t, v, e]) => { let p = P; for (const c of ['hips', 'spine', 'chest']) p += (at[c] = v[c]?.[0] ?? at[c] ?? 0); return [t, bent(p, v), e]; }); return clip(dur, ev, o.hold ? K : [...K, [dur, home(S)]], { fade: .1, out: .14, ...o }); };
/** A turn on the heel out of a recording, quicker than cut() lets a body spin: from a, struck at h, let go at b. */
export const whirl = (mo, a, h, b, rate, back, o = {}) => { const at = Math.round((h - a) / rate * 1000) / 1000, end = Math.round((at + (b - h) / back) * 1000) / 1000; return { parts: [{ mo, from: a, rate, t0: 0, t1: at }, { mo, from: h, rate: back, t0: at, t1: end, same: true }], dur: end, ev: [[Math.max(.02, at - .1), 'whoosh'], [at, 'hit']], out: .16, fade: .06, ...o }; };
export const HOOK = { fingR: [0, 0, 62], tipR: [0, 0, 74] }, OPEN = { fingR: [0, 0, 6], tipR: [0, 0, 6] };
/** A clip whose poses are worked out the first time somebody plays it: the game loads twenty heroes and plays one. */
export const late = (c, keys) => { let K; return Object.defineProperty(c, 'keys', { enumerable: true, configurable: true, get: () => (K ||= keys()) }); };
/** Hangs on every deed how its shield makes way for the weapon (W: <class>_ward.js, written by tools/motion/ward.mjs; a skill with several variants: name, name 2, name 3; the signs: sign signature, sign great). */
export const warded = (H, W) => { const on = (c, n) => { if (c && W[n]) c.ward = W[n]; }; for (const k in H.clips) on(H.clips[k], k); for (const k in H.skills) [H.skills[k]].flat().forEach((c, i) => on(c, i ? `${k} ${i + 1}` : k)); for (const k in H.signs) on(H.signs[k], 'sign ' + k); return H; };
/** Shields that would hang behind the back while he strikes (tools/tests/covered.mjs finds them; both trades sent the Paladin and the Dragon Knight back for it in round 25). The elbow stays at the ribs as in the stance and the shield turns with the trunk, but never so far that its face leaves the foe: how far the trunk is turned away at each moment is taken from the recording. S: the stance; W: deed (named as in warded) -> [arm sets out, is there, leaves, is given back]; a fifth number: how far in degrees the face may stand off the foe (45; 80 where the thigh of a long step is in its way); a sixth: how much higher the forearm is held (.2; less where the rim would stand before his eyes). */
const LARM = ['aL', 'fL', 'hL', 'sh'];
function cover(c, S, [t0, t1, t2, t3, off = 45, up = .2]) {
  const had = c.keys || [], keys = had.filter(([t, p]) => t <= t0 + .001 || t >= t3 - .001 || Object.keys(p).some((k) => !LARM.includes(k))).map(([t, p, e]) => [t, t <= t0 + .001 || t >= t3 - .001 ? p : Object.fromEntries(Object.entries(p).filter(([k]) => !LARM.includes(k))), e]);
  const of = (when) => keys.some(([t, p]) => when(t) && LARM.some((k) => k in p)), sum = (t) => ['hips', 'spine', 'chest'].reduce((s, ch) => { const L = had.filter((k) => k[1][ch]); if (!L.length) return s + (c.parts ? 0 : S[ch]?.[1] || 0); let i = 0; while (i < L.length - 1 && L[i + 1][0] <= t) i++; const a = L[i], b = L[i + 1]; return s + (b && t > a[0] ? a[1][ch][1] + (b[1][ch][1] - a[1][ch][1]) * (t - a[0]) / (b[0] - a[0]) : a[1][ch][1]); }, 0);
  const foe = (t) => { if (!c.parts?.every((p) => move(p.mo))) return -sum(t); const o = POSE[0]; perform(c, t, o, POSE[1]); for (let k = 0; k < 3; k++) V[k] = -o[8 + k]; V[3] = o[11]; qRot(V, 4, V, 0, 0, 0, 1); return Math.atan2(V[4], V[6]) * 57.3 - sum(t); };          // where the foe lies, seen from the chest: degrees to its left
  const pose = (t) => { const y0 = S.sh?.[0] ?? Math.atan2(S.fL[0], S.fL[2]) * 57.3 - 90, y = Math.max(y0 - 62, Math.min(y0 + 30, foe(t) + off)), a = (y - y0) / 57.3, s = Math.sin(a), k = Math.cos(a), [x, h, z] = S.fL; const u = Math.max(0, y0 - y) / 60; return { aL: [S.aL[0] + .4 + u * .3, S.aL[1] + .2 + up + u * .35, S.aL[2] + .4 + u].map(D), fL: [x * k + z * s, h + up, z * k - x * s].map(D), ...(S.sh && { sh: [D(y), S.sh[1], S.sh[2]] }) }; }, own = S.sh ? { aL: null, fL: null, sh: null } : { aL: null, fL: null };
  if (!of((t) => t <= t0 + .001)) keys.push([t0, { ...own }]); for (let t = t1; t < t2 + .001; t += (t2 - t1) / Math.max(1, Math.round((t2 - t1) / .06)) || 1) keys.push([D(t), pose(t), t > t1 ? 'l' : 's']); if (!of((t) => t >= t3 - .001)) keys.push([t3, { ...own }]);
  return keys.sort((a, b) => a[0] - b[0]);
}
export const covered = (H, S, W) => { const on = (c, n) => { if (c && W[n] && !c.covers) { const k = Object.defineProperties({}, Object.getOwnPropertyDescriptors(c)); k.covers = true; return late(k, () => cover(c, S, W[n])); } return c; }; for (const k in H.clips) H.clips[k] = on(H.clips[k], k); for (const k in H.skills) { const g = H.skills[k]; H.skills[k] = Array.isArray(g) ? g.map((c, i) => on(c, i ? `${k} ${i + 1}` : k)) : on(g, k); } for (const k in H.signs) H.signs[k] = on(H.signs[k], 'sign ' + k); return H; };
/** How somebody stands when nothing happens (docs/style/posing.md): A for a while, then the weight goes over to B (only what changes), rests there and comes back; T seconds the round. Trunk, head, feet: so much MORE than the stance has; arms: where they point. */
export const poise = (T, A, B = {}, heel, back) => { const Z = { ...A, ...B }, own = { root: -.05, hips: -.05, kL: -.05, kR: -.05, neck: .035, head: .05 }; return { dur: T, heel, back, keys: Object.keys(Z).flatMap((c) => { const s = own[c] || 0, a = { [c]: A[c] || [0, 0, 0] }, z = { [c]: Z[c] }; return [[0, a], [D(T * (.40 + s)), a], [D(T * (.56 + s)), z], [D(T * (.84 + s)), z], [D(T * Math.min(1, .98 + s)), a], [T, a]]; }).sort((x, y) => x[0] - y[0]) }; };
