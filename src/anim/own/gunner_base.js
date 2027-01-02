// The Gunner: what his shots and his skills are made with: how he holds two pistols, the words act, shot, wince, ends. Who he is: gunner.js.
import { D, O3 } from './kit.js'; import { deeds } from './deeds.js'; import { also, lend } from './lend.js'; import { necked } from './turns.js'; import { BONE } from '../motion.js'; import { qMul } from '../../core/math.js';
import { blade, supple, seated, pelvis, knee, aloft, tumbled } from './rogue_base.js';          // what every body with something in each hand needs: none of it is hers alone
export { hinge, collar, narrow, hipped, faced, rolled } from './turns.js'; export { folds, nods, palm, swings, turned } from './lend.js'; export { also, lend, blade, pelvis, knee, aloft, tumbled };

export const m = (n) => (n[0] === '~' ? '~gunner/' + n.slice(1) : 'gunner/' + n);
/** Upper arm, forearm, and where the BARREL points, all told by the floor: [outwards, up, forwards]. A pistol lies nearly in one line with the forearm: what differs between the two the wrist has to give. */
export const R = (aR, fR, hR = fR) => ({ aR, fR, hR }), L = (aL, fL, hL = fL) => ({ aL, fL, hL }), both = (a, f, h) => ({ ...R(a, f, h), ...L(a, f, h) });
export const REC = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null }, RECR = { aR: null, fR: null, hR: null }, RECL = { aL: null, fL: null, hL: null };
// guns low: the right fist at the lowest rib with its barrel at the sky outside the shoulder, the left one beside the thigh with its barrel at the floor ahead of his boot
export const GUARD = { ...R([.38, -.91, -.16], [.16, .42, .89], [.14, .66, .74]), ...L([.30, -.95, .02], [.14, -.72, .68], [.14, -.66, .74]) };
export const RUN = { ...R([.34, -.86, -.38], [.02, .10, .99], [.06, .38, .92]), ...L([.34, -.86, -.38], [.02, -.22, .97], [.06, -.30, .95]) };
export const LOOSE = both([.24, -.96, -.06], [.12, -.94, .30], [.06, -.60, .80]);
/** Poses that come back: the shot from the shoulder, the shot from the hip, the pistol up beside the head, the pistol low. (o, u): so much further out, so much higher. */
export const far = (s, o = 0, u = 0) => (s === 'R' ? R : L)([.24 + o, -.16 + u, .95], [-.04 + o * .4, -.05 + u, 1], [-.02 + o * .2, -.03 + u, 1]), hip = (s, o = 0, u = 0) => (s === 'R' ? R : L)([.42 + o, -.86, -.26], [-.02 + o * .3, .03 + u, 1], [0, .05 + u, 1]), sky = (s, o = 0) => (s === 'R' ? R : L)([.50 + o, -.82, .14], [.12, .90, .42], [.10, .96, .26]), low = (s) => (s === 'R' ? R : L)([.44, -.89, -.10], [.20, -.62, .76], [.18, -.58, .80]), high = (s, o = 0) => (s === 'R' ? R : L)([.42 + o, .62, .66], [.06, .96, .26], [.05, .98, .18]);

const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, raise = (v, d) => { const [x, y, z] = unit(v), h = Math.hypot(x, z) || .01, a = Math.min(Math.asin(y) + d / 57.3, 1.4); return [x / h * Math.cos(a), Math.sin(a), z / h * Math.cos(a)].map(D); };
/** What a shot does to an arm that is told: level at the shot, then the wrist goes up by `deg`, the forearm by less, the shoulder gives, and all of it comes back. Keys for `aim`. */
export const thrown = (p, deg) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v && raise(v, deg * (k[0] === 'h' ? 1 : k[0] === 'f' ? .5 : .14))]));
export const shot = (t, p, deg = 24, back = .17, q = p) => [[D(t - .035), p], [t, p], [D(t + .05), thrown(p, deg)], [D(t + back), q]];
/** The same for an arm that is the recording's: as `f` of act(), after the barrel has been told. shots: seconds. */
const K = new Float64Array(8), axis = (p, k) => { const [x, y, z, w] = p.slice(k, k + 4), b = [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], n = Math.hypot(b[0], b[2]) || 1; return [-b[2] / n, 0, b[0] / n]; };
export const kick = (s, shots, deg = 24) => (p, t) => { let e = 0; for (const q of [shots].flat()) { const u = t - q; if (u > 0 && u < .26) e = Math.max(e, u < .05 ? u / .05 : (1 - (u - .05) / .21) ** 1.6); } if (!e) return; const A = axis(p, BONE['fore' + s] * 4); for (const [b, w] of [['arm', .14], ['fore', .5], ['hand', 1]]) { const a = deg * e * w * Math.PI / 360, n = Math.sin(a), k = BONE[b + s] * 4; K[0] = A[0] * n; K[1] = 0; K[2] = A[2] * n; K[3] = Math.cos(a); qMul(K, 4, K, 0, p, k); for (let i = 0; i < 4; i++) p[k + i] = K[4 + i]; } };

const T = { on: 'R', over: .66, boots: { L: [9, 17, 9], R: [11, -14, 36] }, hips: [0, -9, -3], chest: [-3, -5, 3], head: [1, 3, 2], ...GUARD };
const made = deeds(T, { cm: 1.249e-2, h: [-.003, .021], z: [0, 0], two: true, J: { hips: [0, 1.313, .021], L: { h: [.156, 1.189, .021], f: [.29, .21, 0] }, R: { h: [-.162, 1.186, .021], f: [-.282, .205, 0] } } });
export const u = made.u;
const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** Where a barrel points that has nothing to do: at the floor ahead of him, or at the sky beside his shoulder. */
export const DOWN = [.14, -.62, .78], UP = [.14, .80, .58], AT = [0, 0, 1];
/** The whole of him as he was recorded, arms and all; R, L: keys of blade() for each barrel: [second, where it points]. arms: keys of `aim`, where no recording knows what the arm has to do; they begin out of the recording and the deed is made as long as they need to go home. */
export const act = (n, at, ev, { R: r = [[0, UP]], L: l = [[0, DOWN]], arms, f, g, grip = [4, 52], ...o } = {}) => {
  const end = at.at(-1)[0], aim = arms && (arms[0][0] <= .001 ? arms : [[0, REC], [.02, REC], ...arms]).sort((a, b) => a[0] - b[0]), tail = Math.max(o.tail ?? .24, aim ? aim.at(-1)[0] + .39 - end : 0, o.loop ? 0 : ev.length ? ev.at(-1)[0] + .44 - end : 0);
  return made.cut(m(n), named(at), ev, { depth: .28, wring: 46, fade: .09, ...o, ...(aim && { aim }), tail: o.loop ? 0 : D(tail), f: also(f, necked(50), supple, ...(o.free ? [] : [seated(o.depth ?? .28)]), blade('R', r, 1, ...grip), blade('L', l, 1, ...grip), g) });
};
export const reels = (n, at, ev, { R: r = [[0, UP]], L: l = [[0, DOWN]], f, ...o } = {}) => ({ ...made.reels(m(n), named(at), ev, { ...o, f: also(f, blade('R', r, 1, 4, 52), blade('L', l, 1, 4, 52)) }), keep: undefined });
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. */
export const wince = (n, [a, b, c], by, hips, o) => ({ ...reels(n, [[0, a], [.08, b], [.18, b + (c - b) * .15], [.50, c]], [], { up: [[0, O3], [.08, by, hips], [.18, by.map((v) => v * .85), hips], [.50, O3]], ...o }), fade: .07, home: .20, most: 1 });
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, f, ...o }) => ({ ...reels(n, at, [[ground, 'fall']], { deep: true, depth: 1, bow: 90, f: (p, t) => { f?.(p, t); const v = Math.max(0, Math.min(1, (t - ground + .05) / .3)), a = face * v * v * (3 - 2 * v) * Math.PI / 360, k = BONE.head * 4, [x, y, z, w] = p.slice(k, k + 4), c = Math.cos(a), i = Math.sin(a); p[k] = c * x - i * y; p[k + 1] = c * y + i * x; p[k + 2] = c * z + i * w; p[k + 3] = c * w - i * z; }, ...o }), fade: .08, home: undefined, most: undefined, hold: true, full: true });
export const fire = (...t) => t.map((x) => [x, 'cast']), does = (t, w = .12) => [[D(Math.max(.02, t - w)), 'whoosh'], [t, 'cast']], flung = (t, w = .12) => [[D(t - w), 'whoosh'], [t, 'throw']];
export { D, O3 };
/** What is thrown comes off his belt, and so the pistol hangs there meanwhile: the fist goes down to it, is empty from second a on, and has it again from second b on. */
export const belt = (s) => (s === 'R' ? R : L)([.42, -.80, -.42], [-.10, -.78, .62], [.04, -.72, .70]);
