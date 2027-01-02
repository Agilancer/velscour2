// The Ninja: what his blows and his skills are made with: how he stands and carries the katana, and the words act, wince, ends. How the sword lies in both hands: ninja_grip.js. Who he is: ninja.js.
import { D, O3, fist } from './kit.js'; import { deeds } from './deeds.js'; import { also } from './lend.js'; import { hipped, necked } from './turns.js'; import { BONE } from '../motion.js'; import { qRot } from '../../core/math.js'; import { supple, seated } from './rogue_base.js'; import { grasp } from './ninja_grip.js';
export { grasp, D, O3 }; export { also, folds, lend, nods, palm, swings, turned } from './lend.js'; export { hinge, hipped, necked, narrow, faced } from './turns.js';

export const m = (n) => (n[0] === '~' ? '~ninja/' + n.slice(1) : 'ninja/' + n);          // '~': the same in a mirror
/** Upper arm, forearm, blade: [outwards, up, forwards]. */
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL) => ({ aL, fL, hL });
const Q = new Float64Array(4);
/** An arm as [outwards, up, forwards] of upper arm, forearm and blade, out of a finished pose, seen from the breast: what a stance is written in. */
export const told = (p) => { const inv = [-p[8], -p[9], -p[10], p[11]], back = (v) => { qRot(Q, 0, inv, 0, v[0], v[1], v[2]); return [Q[0], Q[1], Q[2]]; }, o = {}; for (const s of ['R', 'L']) for (const [k, b, z] of [['a', 'arm', 0], ['f', 'fore', 0], ['h', 'hand', 1]]) { qRot(Q, 0, p, BONE[b + s] * 4, 0, z ? 0 : 1, z); const v = back([Q[0], Q[1], Q[2]]); o[k + s] = [v[0] * (s === 'L' ? 1 : -1), v[1], v[2]].map(D); } return o; };
/** Told by the floor -> told from a breast that is turned by y degrees (+ to his left), and back again (floor). */
export const seen = (p, y) => Object.fromEntries(Object.entries(p).map(([k, [x, u, z]]) => { const s = k[1] === 'L' ? 1 : -1, c = Math.cos(y * Math.PI / 180), i = Math.sin(y * Math.PI / 180), X = x * s; return [k, [D((X * c - z * i) * s), u, D(X * i + z * c)]]; })), floor = (p, y) => seen(p, -y);

// ---- How he stands: side on, the left foot and the left shoulder to the foe, the weight on the right leg behind; both fists before the belly and the point at the foe's throat. Worked out with grasp() on the clip he stands with.
export const YAW = -36;
/** From the breast. */
export const GUARD = { ...R([0.04, -0.842, 0.539], [-0.721, -0.435, 0.54], [-0.457, 0.617, 0.641]), ...L([0.002, -1, 0.007], [-0.628, -0.583, 0.515], [0.432, 0.434, 0.79]) };
/** Running and walking on: the sword in the right hand alone, low behind him, the left one free. */
export const RUN = { ...R([.34, -.90, -.28], [.20, -.86, -.48], [.22, -.34, -.91]), ...L([.30, -.94, -.14], [.02, -.62, .78], [-.2, .5, .84]) }, LOOSE = { ...R([.24, -.97, -.05], [.10, -.94, .32], [.05, -.89, .46]), ...L([.24, -.97, -.05], [.10, -.94, .32], [.05, -.89, .46]) };
export const T = { on: 'R', over: .62, boots: { L: [12, 20, 4], R: [10, -19, 40] }, hips: [0, -40, 0], chest: [-5, YAW, 0], head: [0, -6, 0], ...floor(GUARD, YAW) };
const made = deeds(T, { cm: 1.258e-2, h: [-.005, -.009], z: [-.029, .029], J: { hips: [0, 1.293, -.009], L: { h: [.154, 1.173, -.009], f: [.268, .198, -.029] }, R: { h: [-.163, 1.17, -.009], f: [-.282, .191, .029] } } });
export const cut = made.cut, reels = made.reels, u = made.u, named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** The sword as he stands with it, in the words of grasp(): every deed sets out from here and comes back to it. */
export const ON = { az: -6, el: 26, rec: 0, of: 0, p: [-.02, -.36, .36], pw: 1, at: O3, lead: 0, w: 1, wl: 1, eL: 0, eR: 0, ply: 6, air: 1, tie: 0, dig: -.05 };
/** From here on the blade is the recording's again. */
export const REC = { rec: 1, pw: 0, lead: 0 };
/** How a deed is written: act(recording, [[second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt] ...], events, more): the whole man as he was recorded. more.hold: keys of grasp(); more.one: [[from, to] ...] the left hand is off the hilt (there wl is 0: the recording's arm); more.stays: he does not get up again; more.calm: how many pictures wide the grip is drawn through its neighbours. */
export const act = (n, at, ev, { hold = [[0, {}]], stays, f, calm = 2, neck = 48, hip = 42, ...o } = {}) => { const h = grasp(hold, calm), tail = o.tail ?? .28, end = at.at(-1)[0] + tail; return cut(m(n), named(at), ev, { depth: .34, tail, ...(stays ? { back: [99, 100] } : { back: [D(end - .13), D(end)] }), ...(stays && { hold: true }), ...o, f: also(f, stays || o.full ? null : hipped(hip), stays || o.full ? null : necked(neck), stays ? null : supple, stays || o.full ? null : seated(o.depth ?? .34), (p, t) => h(p, t)) }); };
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. The sword stays in both hands. */
export const wince = (n, [a, b, c], by, hips, { f, ...o } = {}) => { const h = grasp([[0, ON], [.10, { p: [.02, -.32, .32], el: 34 }], [.48, ON]], 2); return { ...reels(m(n), [[0, a], [.07, b], [.17, b + (c - b) * .15], [.48, c]], [], { up: [[0, O3], [.07, by, hips], [.17, by.map((v) => v * .85), hips], [.48, O3]], f: also(f, supple, (p, t) => h(p, t)) }), fade: .035, home: .19, most: 1, keep: undefined, ...o }; };
export const FISTS = fist(74, 74), OPEN = fist(32, 32);
/** One cut out of a row of them: a: where the recording is taken up, h: where the belly of the blade goes through the foe, e: where the arm has come to rest. turn: how far the whole man is turned to his left, so that it meets the foe and not the air beside him (worked out on the finished rig); it is there before the blade starts and goes when the arm goes home.
 *  w: when the cut begins, r: how long the recorded way from there to h is; after: how long he stays on him; via: where the sword goes on its way home, keys of grasp(); laid: the right arm is laid by grasp() too, not only recorded; two: both hands on the hilt all the while (else the left one is the recording's from .08 on). */
export const slash = (n, [a, h, e], { w = .20, r = .09, turn = 0, after = .14, lean = O3, step = O3, settle = .6, two, free = 0, laid, via, up, ev, hold, ...o } = {}) => { const hit = D(w + r), last = D(hit + e - h), end = D(last + after), k = (v, q) => v.map((x) => D(x * q)), W = { ...REC, wl: two ? 1 : 0, w: two || laid ? 1 : 0 }; return act(n, [[0, a], [w, D(h - r)], [hit, h], [last, e], [end, D(e + .05)]], ev || [[D(w - .02), 'whoosh'], [hit, 'hit']], { up: up || [[0, O3], [D(w * .9), O3, k(step, .3), turn], [hit, lean, step, turn], [last, k(lean, .8), step, turn], [end, k(lean, settle), k(step, settle), turn], [D(end + .28), O3]], fade: .08, tail: .32, ...(!two && { one: [[.07, D(end + .06 + free)]] }), hold: hold || [[0, ON], [.08, W], [D(end - .02), W], ...(via ? [[D(end + .13), { pw: 1, rec: 0, w: 1, ...via }]] : []), [D(end + .30), ON]], ...o }); };
/** The katana out of the way while the left hand works: in the right one alone, low behind his right hip, the point back and down. */
export const REAR = { az: 152, el: -20, p: [.33, -.42, .02], wl: 0, eR: .2 };
/** A deed of the left hand: the recording's left arm does it, the sword waits behind him. rear: where it waits, keys of grasp(). */
export const left = (n, at, ev, { rear = REAR, tail = .30, hold, one, ...o } = {}) => { const end = at.at(-1)[0]; return act(n, at, ev, { tail, one: one || [[.05, D(end + tail * .45)]], hold: hold || [[0, ON], [D(Math.min(.16, end * .35)), rear], [D(end - .02), rear], [D(end + tail - .02), ON]], ...o }); };
/** Down and staying there: ground: when he meets the floor. The sword slides out of his left hand and lies where his right arm falls. */
export const ends = (n, at, ground, { drop = .5, hold, ...o } = {}) => act(n, at, [[ground, 'fall']], { stays: true, deep: true, full: true, loose: true, depth: 1, tail: 0, one: [[.06, 99]], home: undefined, bow: 180, hold: hold || [[0, ON], [D(drop * .45), { az: 88, el: 14, p: [.42, -.18, .24], wl: 0 }], [drop, { w: 0 }]], ...o });
/** Goes on for as long as it is asked to. */
export const LOOP = { loop: true, home: undefined, most: undefined, steps: undefined, back: [9, 10], tail: 0 };
