// The Slime Lord: what his blows and his skills are made with: how he holds mace and jar, how he slops over, the words act, wince, ends. Who he is: slime_lord.js.
import { D, O3 } from './kit.js'; import { deeds } from './deeds.js'; import { also } from './lend.js'; import { necked } from './turns.js'; import { BONE } from '../motion.js'; import { qMul } from '../../core/math.js';
import { blade, told, spared, supple, seated, pelvis, knee, aloft, step } from './wizard_base.js'; import { tumbled } from './rogue_base.js';          // a weapon in the right hand and something on the open left palm: none of it is the Wizard's alone
export { hinge, collar, narrow, hipped, faced, rolled } from './turns.js'; export { folds, lend, nods, palm, swings, turned } from './lend.js'; export { also, pelvis, knee, aloft, step, tumbled };

export const m = (n) => (n[0] === '~' ? '~slimelord/' + n.slice(1) : 'slimelord/' + n);          // '~': the same in a mirror
/** Upper arm, forearm, and where the thumb of the fist points: [outwards, up, forwards]. The head of the mace stands out at the right thumb; the left hand is an open palm with the jar standing on it, its thumb looks outwards. */
export const PALM = [.84, .16, .52];
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL = PALM) => ({ aL, fL, hL });
// the mace hangs beside the right boot, its head a hand's breadth over the floor; the jar sits on the left forearm before his ribs, as one carries a child
export const GUARD = { ...R([.40, -.90, .16], [.20, -.97, .08], [.44, -.66, .61]), ...L([.46, -.86, -.22], [-.40, .14, .90], [.84, .16, .52]) };
export const RUN = { ...R([.46, -.84, -.30], [.22, -.90, .36], [.52, -.46, .72]), ...L([.46, -.86, -.20], [-.36, .24, .90], [.84, .16, .52]) };
export const LOOSE = { ...R([.22, -.97, .03], [.06, -.97, .22], [-.10, -.30, .95]), ...L([.24, -.97, .02], [.10, -.95, .28], [-.10, -.30, .95]) };
/** For told(): [upper arm, forearm] of an arm that has nothing to do; the jar held out of the way, high, low, at his heart. */
export const HANGS = [GUARD.aR, GUARD.fR], CHILD = [GUARD.aL, GUARD.fL], ASIDE = [[.66, -.74, -.14], [.08, .04, .99]], ALOFT = [[.66, .44, .60], [.14, .96, .24]], OUT = [[.34, -.42, .84], [.06, .06, 1]];
/** Where the mace points while it hangs. */
export const MACE = [.44, -.66, .61];
/** An arm that has struck stays on the foe: upper arm and forearm of the right one before him, high, level, low. */
export const FORE = { high: [[.34, -.10, .93], [-.10, -.10, .99]], level: [[.34, -.34, .88], [-.10, -.50, .86]], low: [[.34, -.62, .71], [-.10, -.74, .66]] };

const T = { on: 'R', over: .70, boots: { L: [13, 15, 14], R: [13, -12, 30] }, hips: [-3, -7, -6], chest: [4, -4, -7], head: [3, 2, 4], ...GUARD };
const made = deeds(T, { cm: 1.230e-2, h: [.001, -.011], z: [0, 0], two: true, J: { hips: [0, 1.283, -.011], L: { h: [.167, 1.162, -.011], f: [.281, .197, 0] }, R: { h: [-.165, 1.162, -.011], f: [-.295, .207, 0] } } });
export const u = made.u;
const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));

/** He is half a jug of himself: whatever stops, goes on in him. From second t on belly, breast, head and the arm with the jar swing on by `deg` degrees, each later than the one below it, and come to rest after one and a half swings. keys: [[t, degrees forwards, degrees to his left] ...]. No joint bends for it: everything above the belt goes along. */
const SQ = new Float64Array(8), LATE = [['spine', 0, .45], ['chest', .05, .8], ['clavL', .05, .8], ['clavR', .05, .8], ['neck', .09, .9], ['head', .13, 1.15], ['armL', .10, 1.0], ['foreL', .10, 1.0], ['handL', .10, 1.0], ['armR', .07, .8], ['foreR', .07, .8], ['handR', .07, .8]];
export const slop = (...keys) => (p, t) => { for (const [b, late, k] of LATE) { if (BONE[b] === undefined) continue; let x = 0, z = 0; for (const [t0, fore, side = 0] of keys) { const q = t - t0 - late; if (q <= 0) continue; const e = Math.exp(-4.2 * q) * Math.sin(q * 9.4); x += fore * e; z -= side * e; } const l = Math.hypot(x, z); if (l < .02) continue; const a = l * k * Math.PI / 360, n = Math.sin(a) / l, o = BONE[b] * 4; SQ[0] = x * n; SQ[1] = 0; SQ[2] = z * n; SQ[3] = Math.cos(a); qMul(SQ, 4, SQ, 0, p, o); for (let i = 0; i < 4; i++) p[o + i] = SQ[4 + i]; } };

/** While he goes head over heels, floor and sky are no help: between `from` and `to` both arms, mace and palm are told as seen from his own breast, and his chin stays on it: no neck bends further than `most` degrees. R, L: [upper arm, forearm, where the thumb points]. As `g` of act(). */
const CQ = new Float64Array(12), ARMS = ['armR', 'foreR', 'handR', 'armL', 'foreL', 'handL'].map((b) => BONE[b] * 4);
export const tucked = (from, to, { R: r, L: l }, most = 38, soon = .08) => {
  const ks = (v) => [[from, null], [from + soon, v], [to - .10, v], [to, null]], steps = [told('R', ks([r[0], r[1]])), told('L', ks([l[0], l[1]])), blade('R', ks(r[2]), 46, 104), blade('L', ks(l[2]), 60, 120)], spun = (p, k, by) => { qMul(CQ, 4, by, 0, p, k); for (let i = 0; i < 4; i++) p[k + i] = CQ[4 + i]; };
  return (p, t) => {
    if (t <= from || t >= to) return; const c = BONE.chest * 4, Q = Float64Array.from(p.slice(c, c + 4)), I = Float64Array.from([-Q[0], -Q[1], -Q[2], Q[3]]), w = Math.max(0, Math.min(1, (t - from) / soon, (to - t) / .10));
    for (const k of [c, ...ARMS]) spun(p, k, I); for (const f of steps) f(p, t); for (const k of [c, ...ARMS]) spun(p, k, Q);
    for (const [b, far] of [['neck', most * .5], ['head', most]]) { const k = BONE[b] * 4; spun(p, k, I); const g = p[k + 3] < 0 ? -1 : 1, v = [p[k] * g, p[k + 1] * g, p[k + 2] * g], n = Math.hypot(...v), a = 2 * Math.atan2(n, p[k + 3] * g), h = (a + (Math.min(a, far / 57.3) - a) * w) / 2; if (n > 1e-5) { for (let i = 0; i < 3; i++) p[k + i] = v[i] / n * Math.sin(h); p[k + 3] = Math.cos(h); } spun(p, k, Q); }
  };
};
/** Rolled up: mace and jar lie out to either side, along the line he rolls about. */
export const BALL = { R: [[.60, -.72, .34], [.24, -.10, .96], [.96, .10, .25]], L: [[.66, -.68, .32], [.30, .10, .95], PALM] };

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
