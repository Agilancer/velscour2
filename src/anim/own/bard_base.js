// The Bard: what his blows and his songs are made with: how he holds the lute, where his right hand is on its strings, the words act, wince, ends. Who he is: bard.js.
import { D, O3 } from './kit.js'; import { deeds } from './deeds.js'; import { also } from './lend.js'; import { necked } from './turns.js'; import { BONE } from '../motion.js'; import { qMul, qRot } from '../../core/math.js';
import { blade, told, spared, supple, seated, step } from './wizard_base.js';          // what every body with something in its hands needs: none of it is the Wizard's alone
export { hinge, collar, narrow, necked, faced, rolled, hipped } from './turns.js'; export { also, folds, lend, nods, palm, swings, turned } from './lend.js'; export { blade, told, step }; export { aloft, pelvis, knee } from './wizard_base.js';

export const m = (n) => (n[0] === '~' ? '~bard/' + n.slice(1) : 'bard/' + n);          // '~': the same in a mirror
/** Upper arm, forearm, and where the thumb points: [outwards, up, forwards]. While he wields it the BODY of the lute stands out at the right thumb. */
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL = [.5, .5, .7]) => ({ aL, fL, hL });
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Where the body of the lute looks when the left hand has swung it out before him (arms.js, wields): so the right thumb looks that takes it by the neck. */
const body = (p) => unit(by(p, 'chest', [-.60, .28, .75]));
const out = (v) => [-v[0], v[1], v[2]];
// The lute hangs on his breast (arms.js): where its strings are, seen from there, metres: over the rose, along them to the pegs, across them to his chin, off them to the foe; and his right shoulder and arm.
const ROSE = [-.105, -.200, .262], ALONG = [.885, .460, .020], OFF = [-.154, .213, .965], ACROSS = cross(OFF, ALONG).map((x) => -x), CLAV = [-.0397, .0403, .0012], SHOULDER = [-.1676, 0, -.046], UPPER = .277, LOWER = .300 /* to the finger tips that pluck, hand half closed */;
const QR = new Float64Array(4), by = (p, b, v) => { qRot(QR, 0, p, BONE[b] * 4, v[0], v[1], v[2]); return [QR[0], QR[1], QR[2]]; }, mix = (a, b, e) => a.map((x, i) => x + (b[i] - x) * e);
/** Where upper arm and forearm point (of the world, x to his left) when his fingers are at a spot on the strings: [along, across, off], centimetres from the rose. */
const limb = (S, G, P, l1, l2) => { const d = G.map((x, i) => x - S[i]), l = Math.max(.10, Math.min(l1 + l2 - .004, Math.hypot(...d))), n = unit(d), c = Math.max(-1, Math.min(1, (l1 * l1 + l * l - l2 * l2) / (2 * l1 * l))), s = Math.sqrt(1 - c * c), k = dot(P, n), q = unit(P.map((x, i) => x - n[i] * k)), a = n.map((x, i) => x * c + q[i] * s); return [a, unit(G.map((x, i) => x - S[i] - a[i] * l1))]; };
const shoulder = (p, s) => by(p, 'chest', s === 'R' ? CLAV : [.0432, .0363, -.0003]).map((x, i) => x + by(p, 'clav' + s, s === 'R' ? SHOULDER : [.1641, 0, -.0659])[i]);
const reach = (p, [u, v, w]) => limb(shoulder(p, 'R'), by(p, 'chest', ROSE.map((x, i) => x + (ALONG[i] * u + ACROSS[i] * v + OFF[i] * w) / 100)), by(p, 'chest', [-.86, -.42, -.30]), UPPER, LOWER);
const axis = (p, b) => by(p, b, [0, 1, 0]), FORE = .244, PALM = .085, line = (K, t) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0; return a[1] + (b ? (b[1] - a[1]) * h * h * (3 - 2 * h) : 0); };
/** The lute in his fists: [[second, where the right fist is: [to his right, up, ahead], metres from the middle between his shoulders (null: where the recording has it), where the body of the lute points: [to his right, up, ahead]] ...], run through without a stop at any of them: what strikes is fastest at the hit. The archive swung with one hand and knew no lute: the left one takes the neck a hand's breadth behind, both(t) says how much (1: both, 0: one fist). As `f` of act(), before blade(). */
const LOW = [-.50, -.85, -.30], ELBOW = [-.88, -.42, -.12], curve = (K, t, n) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = Math.max(0, Math.min(1, (t - a[0]) / h)), m = (j) => { const p = K[j - 1], q = K[j + 1]; return p && q ? q[n].map((x, c) => (x - p[n][c]) / (q[0] - p[0])) : [0, 0, 0]; }, A = m(i), B = m(i + 1), u2 = u * u, u3 = u2 * u; return a[n].map((x, c) => x * (2 * u3 - 3 * u2 + 1) + A[c] * h * (u3 - 2 * u2 + u) + b[n][c] * (3 * u2 - 2 * u3) + B[c] * h * (u3 - u2)); };
const swung = (K, both, [a, b], left = [.80, -.50, .30]) => (p, t) => {
  const w = Math.max(0, Math.min(1, (t - a) / .07, (b - t) / .07)); if (!w) return; const S = shoulder(p, 'R'), O = shoulder(p, 'L'), mid = S.map((x, i) => (x + O[i]) / 2), ar = axis(p, 'armR'), fr = axis(p, 'foreR'), hr = axis(p, 'handR'), rec = S.map((x, i) => x + ar[i] * UPPER + fr[i] * FORE + hr[i] * PALM - mid[i]), B = body(p), took = by(p, 'chest', [.0, -.20, .37]).map((x, i) => x - mid[i]), had = (v) => (v === 'B' ? took : v ? [-v[0], v[1], v[2]] : rec);
  const k = K.map(([s, f, d]) => [s, had(f), d === 'B' ? B : unit([-d[0], d[1], d[2]])]), F = curve(k, t, 1), Z0 = unit(curve(k, t, 2)), P = F.map((x, i) => x + mid[i]), two = both(t), far = (C, r) => { const d = P.map((x, i) => x - C[i]), l = Math.hypot(...d); if (l > r) for (let i = 0; i < 3; i++) P[i] = C[i] + d[i] * r / l; };
  for (let n = 0; n < 4; n++) { if (two > .5) far(O.map((x, i) => x + Z0[i] * .10), .56); far(S, .585); }
  const ease = line([[a + .11, 0], [a + .25, 1], [b - .30, 1], [b - .16, 0]], t), pole = by(p, 'chest', mix(LOW, ELBOW, ease)); let H = unit(fr), q; for (let n = 0; n < 3; n++) { const W = P.map((x, i) => x - H[i] * PALM); q = limb(S, W, pole, UPPER, FORE); const c = dot(q[1], Z0), lean = Math.max(-.45, Math.min(.45, c)); H = unit(q[1].map((x, i) => x - Z0[i] * lean)); }
  told('R', [[0, null], [1, [out(q[0]), out(q[1])]]])(p, w); blade('R', [[0, null], [1, out(Z0)]], 26, 122)(p, w);
  if (two > .01) { const Z = by(p, 'handR', [0, 0, 1]), G = P.map((x, i) => x - Z[i] * .10), l = limb(O, G, by(p, 'chest', left), UPPER, FORE + .06); told('L', [[0, null], [1, l]])(p, w * two); }
};
const thumb = (p) => unit(by(p, 'chest', [ALONG[0] * .62 + ACROSS[0] * .55 + .0, ALONG[1] * .62 + ACROSS[1] * .55, .55]));
/** His right hand on the strings: [[second, spot or null: not there] ...]; between two spots it goes straight. As `f` of act(): after told(), before blade(). */
export const plays = (keys) => (p, t) => {
  let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1] || a, h = b === a ? 0 : Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), e = h * h * (3 - 2 * h), A = a[1] || b[1], B = b[1] || a[1]; if (!A) return; const k = a[1] && b[1] ? 1 : a[1] ? 1 - h : h; if (k <= 0) return;
  const [u, f] = reach(p, mix(A, B, e)); told('R', [[0, null], [1, [out(u), out(f)]]])(p, k);
};
/** As he rests on it: the fingers a hand's breadth over the strings. */
export const HUSH = [0, 1, 3.5], TAKEN = [25, 0, 3];
/** Strokes over the strings at these seconds, down and up in turn: keys of plays(). big: how far the hand swings, cm; up: how long before the stroke it is drawn back. */
export const strums = (ts, { big = 9, up = .07, off = 2, along = 0, from = 0, to } = {}) => { const K = [[from, HUSH]]; ts.forEach((t, i) => { const s = i % 2 ? -1 : 1, d = i ? Math.min(up, (t - ts[i - 1]) * .5) : up; K.push([D(t - d), [along, s * big, off + 3]], [D(t + .035), [along, -s * big * .7, off]]); }); K.push([D(to ?? ts.at(-1) + .24), HUSH]); return K.sort((a, b) => a[0] - b[0]); };

export const GUARD = { ...R([.40, -.90, .15], [-.55, .06, .83], [-.62, .48, .62]), ...L([.46, -.80, .38], [.10, .46, .88], [.4, .5, .75]) };
export const NECK = [GUARD.aL, GUARD.fL], PLAY = [GUARD.aR, GUARD.fR];
export const RUN = { ...GUARD };
export const LOOSE = { ...R([.22, -.97, .02], [.08, -.93, .36], [-.10, -.30, .95]), ...L([.24, -.97, .02], [.06, -.90, .42], [-.10, -.30, .95]) };

const T = { on: 'R', over: .74, boots: { L: [13, 20, 34], R: [10, -11, 16] }, hips: [0, 8, -8], chest: [-4, 2, 5], head: [-2, -6, 9], ...GUARD };
const made = deeds(T, { cm: 1.31e-2, h: [.012, .048], z: [-.027, .027], two: true, J: { hips: [0, 1.322, .048], L: { h: [.165, 1.196, .048], f: [.282, .208, -.027] }, R: { h: [-.141, 1.194, .048], f: [-.257, .209, .027] } } });
export const u = made.u;
const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** A thumb that looks where the strings want it ('S'), told anew in every picture. */
const thumbs = (s, keys, ...k) => { const on = keys.some((q) => /^[SBN]$/.test(q[1])), still = on ? null : blade(s, keys, ...k); return (p, t) => { if (still) return still(p, t); const v = { S: out(thumb(p)), B: out(body(p)), N: grip(p) }; blade(s, keys.map((q) => (v[q[1]] ? [q[0], v[q[1]]] : q)), ...k)(p, t); }; };
/** The left arm with its hand on the neck, wherever the breast with the lute may be turned: NECK in armL means this, told anew in every picture; and its thumb. */
const neck = (p) => { const [a, f] = limb(shoulder(p, 'L'), by(p, 'chest', [.208, -.135, .136]), by(p, 'chest', [.80, -.35, -.50]), UPPER, FORE); return [a, f]; }, grip = (p) => by(p, 'chest', [.652, .667, .361]);
const lefts = (keys) => (p, t) => { const v = neck(p); told('L', keys.map((k) => (k[1] === NECK ? [k[0], v] : k)))(p, t); };
/** The archive's fencers wind themselves up until their backs look at the foe. His hips go as far round as `hips` degrees and his breast as far as `chest`, softly, arms and all; the head stays where it looks. As `f` of act(), before anything else. */
const yawOf = (p, b) => { const z = by(p, b, [0, 0, 1]); return Math.atan2(z[0], z[2]); }, YQ = new Float64Array(8), about = (p, bones, a) => { YQ[0] = YQ[2] = 0; YQ[1] = Math.sin(a / 2); YQ[3] = Math.cos(a / 2); for (const b of bones) { const k = BONE[b] * 4; qMul(YQ, 4, YQ, 0, p, k); for (let i = 0; i < 4; i++) p[k + i] = YQ[4 + i]; } };
export const square = (hips, chest) => (p) => { const c = yawOf(p, 'chest'), h = yawOf(p, 'hips'), lim = (x, m) => { const M = m / 57.3; return M * Math.tanh(x / M); }, c1 = lim(c, chest) - c, h1 = lim(h, hips) - h; about(p, ['hips'], h1); about(p, ['spine'], (h1 + c1) / 2); about(p, ['chest', 'clavL', 'clavR', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR'], c1); };
/** The whole of him as he was recorded. play: keys of plays(), his right hand on the strings (null from a second on: off them); armR, armL: keys of told(); R, L: keys of blade(): the thumb, 'S': as on the strings. wields: [from, to]: he takes the lute by the neck and strikes with its body (arms.js); then play lets go by itself. one: [[from, to] ...]: the left hand is off the neck; left: where his left elbow goes while both strike. */
export const act = (n, at, ev, { swing, left, turns, play, R: r = [[0, 'S']], L: l = [[0, 'N']], armR, armL = [[0, NECK]], f, wields, ...o } = {}) => {
  if (typeof turns === 'number') o.turns = turns;
  if (o.up && !o.deep && !o.full) o.up = o.up.map(([t, a, h, ...k]) => (h && h[1] < 0 ? [t, a, [h[0], D(h[1] * 1.45), h[2]], ...k] : [t, a, h, ...k]));
  const end = at.at(-1)[0], dur = D(end + (o.tail ?? .28)); let hold;
  if (wields) { const [a, b] = wields; swing = [[a, 'B', 'B'], [D(a + .13), 'B', 'B'], ...swing, [D(b - .15), 'B', 'B'], [b, 'B', 'B']]; hold = swung(swing, (t) => (o.one || []).reduce((w, [x, y]) => w * line([[D(x - .10), 1], [x, 0], [y, 0], [D(y + .12), 1]], t), line([[D(a + .18), 0], [D(a + .28), 1], [D(b - .28), 1], [D(b - .18), 0]], t)), [a, b], left); }
  const P = play === undefined ? (armR || r.some((k) => k[1] !== 'S') ? null : [[0, HUSH]]) : play, back = !o.back && !o.loop ? { back: [D(dur - .13), dur] } : {};
  if (wields && o.fade === undefined) o.fade = .12;
  return made.cut(m(n), named(at), ev, { depth: .28, tail: .28, wring: 46, ...back, ...o, ...(wields && { wields }), f: also(...[turns !== false && square(...(Array.isArray(turns) ? turns : [34, 46])), f, necked(50), supple, !o.free && seated(o.depth ?? .28), armR && told('R', armR), armL && lefts(armL), P && plays(P), thumbs('R', r, 26, 118), thumbs('L', l, 50, 120), hold, spared('R'), spared('L')].filter(Boolean)) });
};
export const reels = (n, at, ev, { R: r = [[0, null]], L: l = [[0, 'N']], play, armR, armL, f, ...o } = {}) => ({ ...made.reels(m(n), named(at), ev, { ...o, f: also(...[f, armR && told('R', armR), armL && lefts(armL), play && plays(play), thumbs('R', r, 26, 118), thumbs('L', l, 50, 120)].filter(Boolean)) }), keep: undefined });
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. */
export const wince = (n, [a, b, c], by, hips, o) => ({ ...reels(n, [[0, a], [.07, b], [.17, b + (c - b) * .15], [.48, c]], [], { up: [[0, O3], [.07, by, hips], [.17, by.map((v) => v * .85), hips], [.48, O3]], ...o }), fade: .07, home: .19, most: 1 });
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, turn = ground, f, ...o }) => ({ ...reels(n, at, [[ground, 'fall']], { deep: true, depth: 1, bow: 90, f: (p, t) => { f?.(p, t); const v = Math.max(0, Math.min(1, (t - turn + .05) / .3)), a = face * v * v * (3 - 2 * v) * Math.PI / 360, k = BONE.head * 4, [x, y, z, w] = p.slice(k, k + 4), c = Math.cos(a), i = Math.sin(a); p[k] = c * x - i * y; p[k + 1] = c * y + i * x; p[k + 2] = c * z + i * w; p[k + 3] = c * w - i * z; }, ...o }), fade: .08, home: undefined, most: undefined, hold: true, full: true });
export const STANCE = made.S;
export { D, O3 };
/** The right arm off the strings: [[second, [upper arm, forearm], thumb] ...]; before the first and after the last of them his hand is on the strings: before, after: seconds of strokes (strums()). Options of act(). */
export const airs = (poses, { before = [], after = [], big = 9, off = .13, home = .20 } = {}) => {
  const a = poses[0][0], b = poses.at(-1)[0], up0 = poses[0][2] === UPWARD, up1 = poses.at(-1)[2] === UPWARD; if (up1) home = Math.max(home, .32); const mid = (ts) => strums(ts, { big, up: .06 }).slice(1, -1), play = [[0, HUSH], ...(before.length ? mid(before) : []), ...(a - off > (before.at(-1) ?? -.1) + .05 ? [[D(a - off), HUSH]] : []), [a, null], [b, null], ...(after.length ? [...mid(after).slice(0), [D(after.at(-1) + .2), HUSH]] : [[D(b + home), HUSH]])];
  return { play, armR: poses.map(([t, p]) => [t, p]), R: [[0, 'S'], [D(Math.max(.01, a - off)), 'S'], ...(up0 ? [[D(a - off * .4), EDGE]] : []), ...poses.map(([t, , z]) => [t, z]), ...(up1 ? [[D(b + ((after[0] ?? b + home) - b) * .5), EDGE]] : []), [D((after[0] ?? b + home) - .02), 'S']] };
};
/** Right arm: to the sky, palm to the house; out to the side, open; out to the foe, palm up; before his breast; flung back; to his brow. */
export const SKY = [[.46, .62, .64], [.14, .96, .24]], WIDE = [[.84, -.34, .42], [.72, .22, .66]], GIVE = [[.34, -.46, .82], [.12, .10, .99]], HEART = [[.44, -.76, .48], [-.72, .42, .55]], FLUNG = [[.66, -.56, -.50], [.56, -.30, -.77]], BROW = [[.62, .06, .78], [-.66, .72, .22]];
export const FACE = [-.96, .16, .22], UPWARD = [.90, .10, -.42], EDGE = [-.10, .96, .24];
