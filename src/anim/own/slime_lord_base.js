// The Slime Lord: what his blows and his skills are made with: how he holds mace and jar, how he slops over, the words act, wince, ends. Who he is: slime_lord.js.
import { D, O3 } from './kit.js'; import { deeds } from './deeds.js'; import { also } from './lend.js'; import { necked } from './turns.js'; import { BONE, KN, N, P } from '../motion.js'; import { qMul } from '../../core/math.js';
import { blade, told, spared, supple, seated, pelvis, knee, aloft, step } from './wizard_base.js'; import { tumbled } from './rogue_base.js';          // a weapon in the right hand and something on the open left palm: none of it is the Wizard's alone
export { hinge, collar, narrow, hipped, faced, rolled } from './turns.js'; export { folds, lend, nods, palm, swings, turned } from './lend.js'; export { also, pelvis, knee, aloft, step, tumbled };

export const m = (n) => (n[0] === '~' ? '~slimelord/' + n.slice(1) : 'slimelord/' + n);          // '~': the same in a mirror
/** Upper arm, forearm, and where the thumb of the fist points: [outwards, up, forwards]. The head of the mace stands out at the right thumb; the left hand is an open palm with the jar standing on it, its thumb looks outwards. */
export const PALM = [.84, .16, .52];
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL = PALM) => ({ aL, fL, hL });
// the mace hangs beside the right boot, its head a hand's breadth over the floor; the jar sits on the left forearm before his ribs, as one carries a child
export const GUARD = { ...R([.40, -.90, .16], [.20, -.97, .08], [.56, -.64, .53]), ...L([.46, -.86, -.22], [-.40, .14, .90], [.84, .16, .52]) };
export const RUN = { ...R([.46, -.84, -.30], [.22, -.90, .36], [.52, -.46, .72]), ...L([.46, -.86, -.20], [-.36, .24, .90], [.84, .16, .52]) };
export const LOOSE = { ...R([.22, -.97, .03], [.06, -.97, .22], [-.10, -.30, .95]), ...L([.24, -.97, .02], [.10, -.95, .28], [-.10, -.30, .95]) };
/** For told(): [upper arm, forearm] of an arm that has nothing to do; the jar held out of the way, high, low, at his heart. */
export const HANGS = [GUARD.aR, GUARD.fR], CHILD = [GUARD.aL, GUARD.fL], ASIDE = [[.66, -.74, -.14], [.08, .04, .99]], ALOFT = [[.66, .44, .60], [.14, .96, .24]], OUT = [[.34, -.42, .84], [.06, .06, 1]];
/** Where the mace points while it hangs. */
export const MACE = [.50, -.66, .56];
/** An arm that has struck stays on the foe: upper arm and forearm of the right one before him, high, level, low. */
export const FORE = { high: [[.34, -.10, .93], [-.10, -.10, .99]], level: [[.34, -.34, .88], [-.10, -.50, .86]], low: [[.34, -.62, .71], [-.10, -.74, .66]] };

const T = { on: 'R', over: .70, boots: { L: [13, 15, 14], R: [13, -12, 30] }, hips: [-3, -7, -6], chest: [4, -4, -7], head: [3, 2, 4], ...GUARD };
const made = deeds(T, { cm: 1.230e-2, h: [.001, -.011], z: [0, 0], two: true, J: { hips: [0, 1.283, -.011], L: { h: [.167, 1.162, -.011], f: [.281, .197, 0] }, R: { h: [-.165, 1.162, -.011], f: [-.295, .207, 0] } } });
export const u = made.u;
const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));

/** He is half a jug of himself: whatever stops, goes on in him. From second t on belly, breast, head and the arm with the jar swing on by `deg` degrees, each later than the one below it, and come to rest after one and a half swings. keys: [[t, degrees forwards, degrees to his left] ...]. No joint bends for it: everything above the belt goes along. */
const SQ = new Float64Array(8), LATE = [['spine', 0, .45], ['chest', .05, .8], ['clavL', .05, .8], ['clavR', .05, .8], ['neck', .09, .9], ['head', .13, 1.15], ['armL', .10, 1.0], ['foreL', .10, 1.0], ['handL', .10, 1.0], ['armR', .07, .8], ['foreR', .07, .8], ['handR', .07, .8]];
export const slop = (...keys) => (p, t) => { for (const [b, late, k] of LATE) { if (BONE[b] === undefined) continue; let x = 0, z = 0; for (const [t0, fore, side = 0] of keys) { const q = t - t0 - late; if (q <= 0) continue; const e = Math.exp(-4.2 * q) * Math.sin(q * 9.4); x += fore * e; z -= side * e; } const l = Math.hypot(x, z); if (l < .02) continue; const a = l * k * Math.PI / 360, n = Math.sin(a) / l, o = BONE[b] * 4; SQ[0] = x * n; SQ[1] = 0; SQ[2] = z * n; SQ[3] = Math.cos(a); qMul(SQ, 4, SQ, 0, p, o); for (let i = 0; i < 4; i++) p[o + i] = SQ[4 + i]; } };

/** While he goes head over heels, floor and sky are no help: between `from` and `to` both arms, mace and palm are told as seen from his own breast, and his chin stays on it: no neck bends further than `most` degrees. R, L: [upper arm, forearm, where the thumb points], or keys of it [[second, such a one] ...]. As `g` of act(). */
const CQ = new Float64Array(12), ARMS = ['armR', 'foreR', 'handR', 'armL', 'foreL', 'handL'].map((b) => BONE[b] * 4);
const RIGHT = new Set(ARMS.slice(0, 3)), LAID = [0, 0, 0, 1], held = (v, t) => { if (!Array.isArray(v[0]?.[1]) && v[0]?.[1] !== null) return 1; let i = 0; while (i < v.length - 1 && t >= v[i + 1][0]) i++; const a = v[i], b = v[i + 1] || a, h = b === a ? 0 : Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return (a[1] ? 1 - h : 0) + (b[1] ? h : 0); };
export const tucked = (from, to, { R: r, L: l }, most = 38, soon = .08) => {
  const ks = (v, get) => { const k = Array.isArray(v[0][1]) || v[0][1] === null ? v : [[from + soon, v], [to - .10, v]]; return [[from, null], ...k.map(([t, x]) => [t, x && get(x)]), [to, null]]; }, two = (x) => [x[0], x[1]], three = (x) => x[2], steps = [told('R', ks(r, two)), told('L', ks(l, two)), blade('R', ks(r, three), 46, 104), blade('L', ks(l, three), 60, 120)], spun = (p, k, by) => { qMul(CQ, 4, by, 0, p, k); for (let i = 0; i < 4; i++) p[k + i] = CQ[4 + i]; };
  return (p, t) => {
    if (t <= from || t >= to) return; const c = BONE.chest * 4, Q = Float64Array.from(p.slice(c, c + 4)), I = Float64Array.from([-Q[0], -Q[1], -Q[2], Q[3]]), wh = Math.max(0, Math.min(1, (t - from) / soon, (to - t) / .10)), w = wh;
    for (const k of [c, ...ARMS]) spun(p, k, I); for (const k of ARMS) { const w = Math.min(wh, held(RIGHT.has(k) ? r : l, t)); let d = 0; for (let i = 0; i < 4; i++) d += p[k + i] * LAID[i]; const g = d < 0 ? -1 : 1; let n = 0; for (let i = 0; i < 4; i++) { p[k + i] = p[k + i] * (1 - w) + LAID[i] * g * w; n += p[k + i] ** 2; } n = Math.sqrt(n); for (let i = 0; i < 4; i++) p[k + i] /= n; }          // from the same arm every time: what the recording's forearm turned meanwhile would make it flicker
    for (const f of steps) f(p, t); for (const k of [c, ...ARMS]) spun(p, k, Q);
    for (const [b, far] of [['neck', most * .5], ['head', most]]) { const k = BONE[b] * 4; spun(p, k, I); const g = p[k + 3] < 0 ? -1 : 1, v = [p[k] * g, p[k + 1] * g, p[k + 2] * g], n = Math.hypot(...v), a = 2 * Math.atan2(n, p[k + 3] * g), h = (a + (Math.min(a, far / 57.3) - a) * w) / 2; if (n > 1e-5) { for (let i = 0; i < 3; i++) p[k + i] = v[i] / n * Math.sin(h); p[k + 3] = Math.cos(h); } spun(p, k, Q); }
  };
};
/** Keys [[second, number] ...] at a moment, soft from one to the next. */
const keyed = (K, t) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a, h = b === a ? 0 : Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * h * h * (3 - 2 * h); };
/** Nobody rolls over the crown of his head. keys: [[second, degrees] ...]: all of him leans over to his right about the line he goes along, hips, legs and all, so that the right shoulder blade meets the floor first. As `f` of act(). */
const WQ = new Float64Array(8), tilts = (p, k, x, y, z, a) => { const n = Math.sin(a / 2); WQ[0] = x * n; WQ[1] = y * n; WQ[2] = z * n; WQ[3] = Math.cos(a / 2); qMul(WQ, 4, WQ, 0, p, k); for (let i = 0; i < 4; i++) p[k + i] = WQ[4 + i]; };
export const canted = (keys) => (p, t) => { const a = keyed(keys, t) / 57.3; if (Math.abs(a) < .001) return; for (let b = 0; b < N; b++) tilts(p, b * 4, 0, 0, 1, a); const c = Math.cos(a), s = Math.sin(a), go = (i, ox, oy) => { const x = p[i] - ox, y = p[i + 1] - oy; p[i] = ox + x * c - y * s; p[i + 1] = oy + x * s + y * c; }; for (const i of [P + 3, P + 6]) go(i, p[P], p[P + 1]); for (const i of [KN, KN + 3]) go(i, 0, 0); };
/** The chin on the breast: keys [[second, how much of it (0 to 1), degrees down against the breast] ...], the face turned `aside` degrees to his left: the neck half of it, the head all. After tucked(), as `g` of act(). */
const NQ = new Float64Array(12);
export const chinned = (keys, aside = 24) => { const D2 = keys.map(([t, , d]) => [t, d]); return (p, t) => { const down = keyed(D2, t); const w = Math.max(0, Math.min(1, keyed(keys, t))); if (w < .001) return; const c = BONE.chest * 4; for (const [b, part] of [['neck', .5], ['head', 1]]) { const k = BONE[b] * 4, x = down * part / 114.6, y = aside * part / 114.6; NQ[0] = Math.sin(x) * Math.cos(y); NQ[1] = Math.cos(x) * Math.sin(y); NQ[2] = -Math.sin(x) * Math.sin(y); NQ[3] = Math.cos(x) * Math.cos(y); qMul(NQ, 4, p, c, NQ, 0); let d = 0; for (let i = 0; i < 4; i++) d += NQ[4 + i] * p[k + i]; const g = d < 0 ? -1 : 1; let n = 0; for (let i = 0; i < 4; i++) { p[k + i] += (NQ[4 + i] * g - p[k + i]) * w; n += p[k + i] ** 2; } n = Math.sqrt(n); for (let i = 0; i < 4; i++) p[k + i] /= n; } }; };
/** From his belly onto his knees, by the floor: keys [[second, null: as recorded, or { hips: [height, ahead], lean: [pelvis, breast: degrees forwards, 90: flat on his face], boots: [[height, ahead] of the left one, of the right one] }] ...], in leg lengths. As `f` of act(). */
export const kneels = (keys) => (p, t) => {
  let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1] || a, h = b === a ? 0 : Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), e = h * h * (3 - 2 * h), A = a[1] || b[1], B = b[1] || a[1]; if (!A) return; const w = (a[1] ? 1 - e : 0) + (b[1] ? e : 0), mid = (x, y) => x + (y - x) * e, to = (k, v) => { p[k] += (v - p[k]) * w; };
  const pitch = (k) => Math.atan2(2 * (p[k + 1] * p[k + 2] + p[k] * p[k + 3]), 1 - 2 * (p[k] ** 2 + p[k + 2] ** 2)), d0 = (mid(A.lean[0], B.lean[0]) / 57.3 - pitch(0)) * w, d1 = (mid(A.lean[1], B.lean[1]) / 57.3 - pitch(BONE.chest * 4)) * w; for (let q = 0; q < 13; q++) tilts(p, q * 4, 1, 0, 0, q ? q === BONE.spine ? (d0 + d1) / 2 : d1 : d0);
  to(P + 1, mid(A.hips[0], B.hips[0])); to(P + 2, mid(A.hips[1], B.hips[1])); for (const s of [0, 1]) { const f = P + 3 + s * 3, k = KN + s * 3, g = s ? -1 : 1; to(f, g * .22); to(f + 1, mid(A.boots[s][0], B.boots[s][0])); to(f + 2, mid(A.boots[s][1], B.boots[s][1])); [g * .22, -.72, .66].forEach((v, j) => to(k + j, v)); const l = Math.hypot(p[k], p[k + 1], p[k + 2]) || 1; for (let j = 0; j < 3; j++) p[k + j] /= l; }
};
/** Rolled up: mace and jar lie out to either side, along the line he rolls about. */
export const BALL = { R: [[.60, -.72, .34], [.24, -.10, .96], [.68, .72, .14]], L: [[.66, -.68, .32], [.30, .10, .95], PALM] };

/** The whole of him as he was recorded. R: keys of blade() for the mace (null: as the recorded man held what he had; a fist lets a haft lie so far along its forearm and no further), L: for the palm under the jar; armR, armL: keys of told(), null where the arm is the recording's; slops: keys of slop(). */
export const act = (n, at, ev, { R: r = [[0, null]], L: l = [[0, PALM]], armR, armL = [[0, CHILD]], slops, f, g, go = .8, grip = [46, 104], ...o } = {}) => {
  const end = at.at(-1)[0], tail = o.loop ? 0 : D(Math.max(o.tail ?? .30, ev.length ? ev.at(-1)[0] + .44 - end : 0));
  const all = also(...[f, !o.free && necked(50), supple, !o.free && seated(o.depth ?? .28), slops && slop(...slops), armR && told('R', armR), armL && told('L', armL, go), spared('R', 8), spared('L', 16), blade('R', r, ...grip), blade('L', l, 60, 120), g].filter(Boolean));
  const c = made.cut(m(n), named(at), ev, { depth: .28, wring: o.free ? 999 : 46, fade: .10, ...o, tail, f: all }); if (o.free) { c.bow = o.bow; c.chin = 180; } return c;          // head over heels: the rig does not lift his chin for him
};
export const reels = (n, at, ev, { R: r = [[0, null]], L: l = [[0, PALM]], armR, armL = [[0, CHILD]], slops, f, ...o } = {}) => ({ ...made.reels(m(n), named(at), ev, { ...o, f: also(...[f, slops && slop(...slops), armR && told('R', armR), armL && told('L', armL, .9), blade('R', r, 50, 104), blade('L', l, 60, 120)].filter(Boolean)) }), keep: undefined });
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out, and then the rest of him arrives. */
export const wince = (n, [a, b, c], by, hips, o) => ({ ...reels(n, [[0, a], [.08, b], [.18, b + (c - b) * .15], [.52, c]], [], { up: [[0, O3], [.08, by, hips], [.18, by.map((v) => v * .85), hips], [.52, O3]], slops: [[.10, by[0] * -.4, by[2] * .4]], armR: [[0, HANGS], [.10, [[.66, -.74, .12], [.50, -.78, .38]]], [.34, [[.60, -.78, .14], [.42, -.84, .34]]], [.64, HANGS]], R: [[0, MACE], [.12, [.66, -.36, .66]], [.34, [.62, -.44, .65]], [.64, MACE]], ...o }), fade: .07, home: .20, most: 1 });
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, f, ...o }) => ({ ...reels(n, at, [[ground, 'fall']], { deep: true, depth: 1, bow: 90, f: (p, t) => { f?.(p, t); const v = Math.max(0, Math.min(1, (t - ground + .05) / .3)), a = face * v * v * (3 - 2 * v) * Math.PI / 360, k = BONE.head * 4, [x, y, z, w] = p.slice(k, k + 4), c = Math.cos(a), i = Math.sin(a); p[k] = c * x - i * y; p[k + 1] = c * y + i * x; p[k + 2] = c * z + i * w; p[k + 3] = c * w - i * z; }, ...o }), fade: .08, home: undefined, most: undefined, hold: true, full: true });
export const does = (t, w = .14) => [[D(Math.max(.02, t - w)), 'whoosh'], [t, 'cast']], hits = (t, w = .12) => [[D(t - w), 'whoosh'], [t, 'hit']], flung = (t, w = .12) => [[D(t - w), 'whoosh'], [t, 'throw']];
export const REC = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null };
export { D, O3 };
