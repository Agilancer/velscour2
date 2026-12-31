// The Barbarian: what his blows and his skills are made with: where his axes hang, the arms that are told more than once, and the words act, told, wince, ends. Who he is: barbarian.js.
import { D, O3, fist } from './kit.js'; import { deeds } from './deeds.js';
export { hinge, hipped, collar, narrow, necked, faced, rolled } from './turns.js'; import { lend } from './lend.js';

export const m = (n) => (n[0] === '~' ? '~barbarian/' + n.slice(1) : 'barbarian/' + n);          // '~': the same in a mirror, his left hand does what the archive's right one did
/** Upper arm, forearm, haft: [outwards, up, forwards] of a breast that looks ahead. */
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL) => ({ aL, fL, hL });
export const HANG = { ...R([.54, -.83, -.10], [.20, -.98, .04], [.05, -.36, .93]), ...L([.48, -.87, -.05], [.20, -.98, .09], [.05, -.32, .95]) };          // the arms are pulled straight by what they carry, the heads hang ahead of his knees
export const RUN = { ...R([.42, -.89, -.18], [.14, -.94, .32], [.04, -.24, .97]), ...L([.42, -.89, -.18], [.14, -.94, .32], [.04, -.24, .97]) };
/** On the way home an axe goes by outside of the knee, not through the thigh: where arm, forearm and haft of s ('L' or 'R') point as they pass it, `out` wider than they hang, `up` with the forearm raised, `tip` with the head of the axe raised; for `via` of act(): [[how far along the way home, past('L')]]. Found by tools/motion/free.mjs, proved by tools/tests/flesh.mjs. */
export const past = (s, out = .2, up = 0, tip = 0) => ({ ['a' + s]: [.50 + out, -.85, -.08 - .1 * up], ['f' + s]: [.20 + out, -.98 + .7 * up, .08 + up], ['h' + s]: [.05 + out / 2, -.34 + .3 * up + tip, .94] });
/** The axe that does not strike is a guard and no counterweight that hangs behind him: from the hit on (s: 'L' or 'R', hit: second) that arm goes, within `by` seconds and `most` of the way (0 to 1), to where the owner's shield stand (UAL, Idle_Shield) holds it: elbow at the ribs, fist before them, haft up. As `f` of act(). Until the hit it flies as recorded. */
export const guards = (s, hit, by = .20, most = 1) => lend(s, m(s === 'L' ? 'idle-shield' : '~idle-shield'), [[0, 0], [1.6, 1.6]], [[hit, 0], [hit + by, most]]);
/** The arm that has not struck sinks with its axe after the blow, as he stands (the owner's idle clip): from `from` on, within `by` seconds. For a recording whose free arm stays level with the shoulder: nobody holds a heavy axe there who does not need to. */
export const sinks = (s, from, by = .22, most = 1) => lend(s, m('idle'), [[0, 0], [1.6, 1.6]], [[from, 0], [from + by, most]]);
export const LOOSE = { ...R([.34, -.93, -.10], [.20, -.90, .38], [.06, -.86, .50]), ...L([.34, -.93, -.10], [.20, -.90, .38], [.06, -.86, .50]) };

// ---- How a deed is written. act(recording, [[second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt] ...], events, more) keeps the whole man as he was recorded, arms and all: every blow that is a blow.
// told(seconds, recording, [[...]], events, [[second, { where arms and hafts point, seen from the floor }] ...], more): the recording carries him, the arms do what no archive has: drum, hood, stake, two axes thrown at once.
export const T = { on: 'L', over: .72, boots: { L: [17, 17, 12], R: [20, -15, 26] }, hips: [0, -6, 4], chest: [-4, 3, -4], head: [2, 0, 0], ...HANG };
const made = deeds(T, { cm: 1.272e-2, h: [0, .02], z: [-.001, .001], two: true, J: { hips: [0, 1.303, .02], L: { h: [.173, 1.182, .02], f: [.327, .217, -.001] }, R: { h: [-.174, 1.181, .02], f: [-.322, .207, .001] } } });
export const cut = made.cut, reels = made.reels, u = made.u;
export const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v])), act = (n, at, ev, o) => cut(m(n), named(at), ev, { depth: .42, tail: .28, ...o }), told = (dur, n, at, ev, keys, o) => u(dur, m(n), at, ev, keys, { depth: .42, ...o });
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. */
export const wince = (n, [a, b, c], by, hips, o) => ({ ...reels(m(n), [[0, a], [.07, b], [.17, b + (c - b) * .15], [.48, c]], [], { up: [[0, O3], [.07, by, hips], [.17, by.map((v) => v * .85), hips], [.48, O3]], ...o }), fade: .035, home: .19, most: 1 });
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, nod, ...o }) => ({ ...reels(m(n), at, [[ground, 'fall']], { deep: true, depth: 1, bow: 90, f: (p, t) => { const u = Math.max(0, Math.min(1, (t - ground + .05) / .3)), a = face * u * u * (3 - 2 * u) * Math.PI / 360, k = 4 * 4, [x, y, z, w] = p.slice(k, k + 4), c = Math.cos(a), i = Math.sin(a), [ax, ay, az] = [0, 0, i]; p[k] = c * x + ax * w + ay * z - az * y; p[k + 1] = c * y - ax * z + ay * w + az * x; p[k + 2] = c * z + ax * y - ay * x + az * w; p[k + 3] = c * w - ax * x - ay * y - az * z; nod?.(p, t); }, ...o }), fade: .08, home: undefined, most: undefined, hold: true, full: true });
/** An arm that holds an axe: upper arm, forearm, and the side of the forearm on which the haft stands (up: thumb up; back: cocked over the shoulder; in, out), th degrees away from it. A fist lies ACROSS a haft: sixty to ninety, never along it (tools/tests/wrists.mjs). */
export const G = (a, f, to, th = 68) => { const l = Math.hypot(...f), F = f.map((x) => x / l), d = to.reduce((s, x, i) => s + x * F[i], 0), n = to.map((x, i) => x - F[i] * d), k = Math.hypot(...n), c = Math.cos(th * Math.PI / 180), z = Math.sin(th * Math.PI / 180); return [a, f, F.map((x, i) => D(x * c + n[i] / k * z))]; };
export const RG = (...v) => R(...G(...v)), LG = (...v) => L(...G(...v)), both = (...v) => ({ ...RG(...v), ...LG(...v) }), UP = [0, 1, 0], BK = [0, .25, -1];
/** A held pose is not a photograph: the same once more a moment later, arms further along the way they came by `a` [outwards, up, forwards], the back by `b` degrees, and the heads of the axes sinking (h). */
export const more = (p, a = O3, b = O3, h = -.09) => { const q = { ...p }, unit = (v) => { const l = Math.hypot(...v); return v.map((x) => D(x / l)); }; for (const k in q) if (/^[af][RL]$/.test(k)) q[k] = unit(q[k].map((x, i) => x + a[i])); else if (/^h[RL]$/.test(k)) q[k] = unit([q[k][0], q[k][1] + h, q[k][2]]); q.bow = (p.bow || O3).map((x, i) => x + b[i]); return q; };
/** Both axes side by side in one flat cut: where the forearms point, seen from above (degrees to his right of straight ahead), how high upper arm and forearm are, and by how much the heads trail behind the fists. */
export const flat = (w, ua, uf, trail = 78, uh = 0, gap = .13) => { const v = (d, y, m) => { const c = Math.sqrt(1 - y * y), a = d * Math.PI / 180; return [D(m * Math.sin(a) * c), y, D(Math.cos(a) * c)]; }, r = Math.max(-48, Math.min(96, w * .85)), l = Math.max(-92, Math.min(50, w * .85)); return { ...R(v(r, ua - gap, 1), v(w, uf - gap, 1), v(w - trail, uh, 1)), ...L(v(l, ua + gap, -1), v(w, uf + gap, -1), v(w - trail, uh, -1)) }; };
// where both axes are told to be more than once
/** The axe that has nothing to do: it hangs from a long arm out beside his hip, its head ahead of him, and never in the way of the one that strikes. */
export const IDLE = LG([.70, -.70, -.10], [.34, -.90, .28], [.35, .1, 1], 80);
/** The same axe left behind while the hips turn away from it: the arm trails at the height of his belt, the haft level. */
export const TRAIL = LG([.62, -.66, -.42], [.52, -.80, -.30], [.6, .2, 1], 80);
/** The hips have turned to his left, away from the foe, and the idle axe turns with them: outside the thigh, its head where his belt buckle looks. */
export const ASIDE = LG([.74, -.60, -.30], [.62, -.78, -.06], [1, .15, .25], 80);
/** From here on the arms are the recording's again. */
export const REC = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null };
/** The right one alone. */
export const RECR = { aR: null, fR: null, hR: null };
/** The left one alone. */
export const RECL = { aL: null, fL: null, hL: null };
export const LOW = both([.42, -.88, .20], [.12, -.70, .70], UP, 58), WIDE = both([.92, -.24, -.06], [.86, .30, .16], [-.2, 1, 0], 70), HIGH = both([.62, .70, .30], [.06, .82, .56], BK, 56), COCK = both([.50, .82, .16], [-.10, .56, -.82], [0, -1, -.3], 84), OVER = both([.40, .54, .74], [-.08, .60, .80], BK, 78), DOWN = both([.24, -.38, .88], [-.12, -.50, .85], UP, 58), SPREAD = both([.50, -.84, .20], [.50, -.02, .86], [1, .02, -.2], 86);
