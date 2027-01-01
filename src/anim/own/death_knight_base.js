// The Death Knight: what his blows and his skills are made with: how he stands and carries the sword, and the words act, wince, ends. How the sword lies in both hands: death_knight_grip.js. Who he is: death_knight.js.
import { D, O3, fist } from './kit.js'; import { deeds } from './deeds.js'; import { BONE, KN, P, SIZE, move, sample } from '../motion.js'; import { qEuler, qMul, qRot } from '../../core/math.js'; import { grasp } from './death_knight_grip.js';
export { grasp };

export const m = (n) => (n[0] === '~' ? '~deathknight/' + n.slice(1) : 'deathknight/' + n);          // '~': the same in a mirror
/** Upper arm, forearm, blade: [outwards, up, forwards]. */
export const R = (aR, fR, hR) => ({ aR, fR, hR }), L = (aL, fL, hL) => ({ aL, fL, hL });
const Q = new Float64Array(4);
/** An arm as [outwards, up, forwards] of upper arm, forearm and blade, out of a finished pose, seen from the breast: what a stance is written in. */
export const told = (p) => { const inv = [-p[8], -p[9], -p[10], p[11]], back = (v) => { qRot(Q, 0, inv, 0, v[0], v[1], v[2]); return [Q[0], Q[1], Q[2]]; }, o = {}; for (const s of ['R', 'L']) for (const [k, b, z] of [['a', 'arm', 0], ['f', 'fore', 0], ['h', 'hand', 1]]) { qRot(Q, 0, p, BONE[b + s] * 4, 0, z ? 0 : 1, z); const v = back([Q[0], Q[1], Q[2]]); o[k + s] = [v[0] * (s === 'L' ? 1 : -1), v[1], v[2]].map(D); } return o; };
/** Told by the floor -> told from a breast that is turned by y degrees (+ to his left), and back again (floor). */
export const seen = (p, y) => Object.fromEntries(Object.entries(p).map(([k, [x, u, z]]) => { const s = k[1] === 'L' ? 1 : -1, c = Math.cos(y * Math.PI / 180), i = Math.sin(y * Math.PI / 180), X = x * s; return [k, [D((X * c - z * i) * s), u, D(X * i + z * c)]]; })), floor = (p, y) => seen(p, -y);

// ---- How he stands: vom Tag, as the old masters called it: both fists before the right breast, the blade back over the shoulder; the weight on the left leg, which is ahead, and that hip out under so much iron. Worked out with grasp() on the clip he stands with.
export const YAW = -17;
/** From the breast. */
export const GUARD = { ...R([.328, -.918, .224], [-.339, .637, .693], [.165, .642, -.749]), ...L([-.193, -.412, .891], [-.897, -.034, .441], [-.284, .762, -.582]) };
/** Running and walking on: both fists at the right hip, the blade behind him and low (the tail guard). */
export const RUN = { ...R([.730, -.683, .035], [-.472, -.682, .559], [.695, -.535, -.480]), ...L([-.306, -.762, .570], [-.910, -.364, .198], [-.526, -.665, -.530]) }, LOOSE = { ...R([.33, -.94, -.08], [.15, -.93, .33], [.05, -.89, .46]), ...L([.33, -.94, -.08], [.15, -.93, .33], [.05, -.89, .46]) };
export const T = { on: 'L', over: .66, boots: { L: [12, 20, 10], R: [14, -17, 32] }, hips: [0, -10, 3], chest: [2, YAW, 2], head: [2, 0, 0], ...floor(GUARD, YAW) };
const made = deeds(T, { cm: 1.243e-2, h: [.003, -.029], z: [-.002, .002], J: { hips: [0, 1.291, -.029], L: { h: [.157, 1.168, -.029], f: [.288, .190, -.002] }, R: { h: [-.151, 1.169, -.029], f: [-.269, .187, .002] } } });
export const cut = made.cut, reels = made.reels, u = made.u, named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** The sword as he stands with it, in the words of grasp(): every deed sets out from here and comes back to it. */
export const ON = { az: 160, el: 60, rec: 0, of: 0, p: [.22, .02, .32], pw: 1, at: O3, lead: 0, w: 1, wl: 1, eL: 0, eR: 0, ply: 2.5, air: 1, tie: 0, dig: -.05 };
/** The same, told as he brings it back over his head and not round it: over the point where it stands upright. */
export const OVER = { ...ON, az: -20, el: 120 };
/** From here on the blade is the recording's again. */
export const REC = { rec: 1, pw: 0, lead: .25 };
/** How a deed is written: act(recording, [[second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt] ...], events, more): the whole man as he was recorded. more.hold: keys of grasp(), the sword in both hands; more.one: [[from, to] ...] the left hand is off it; more.stays: he does not get up again; more.calm: how many pictures wide the grip is drawn through its neighbours (grasp()). */
export const act = (n, at, ev, { hold, stays, f, calm, ...o } = {}) => { const h = hold && grasp(hold, calm), tail = o.tail ?? .30, end = at.at(-1)[0] + tail; return cut(m(n), named(at), ev, { depth: .42, tail, ...(stays ? { back: [99, 100] } : h && { back: [D(end - .13), D(end)] }), ...(stays && { hold: true }), ...o, f: (p, t, b) => { f?.(p, t, b); h?.(p, t); } }); };
/** The legs of a man who stands, under a recording that has them in the air or too far apart: [[second, how much of them, 0 to 1] ...], as `f` of act(); push: [[second, up, forward] ...], his hips on top of that. */
const N = new Float64Array(SIZE), LEGS = [BONE.hips, BONE.footL, BONE.footR].map((k) => k * 4), ground = (by, t) => { let i = 0; while (i < by.length - 1 && t >= by[i + 1][0]) i++; const a = by[i], b = by[i + 1], u = b ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0; return a[1] + (b ? (b[1] - a[1]) * u * u * (3 - 2 * u) : 0); };
export const stands = (by, ref = m('k-shield-idle'), push) => (p, t) => { const w = ground(by, t), o = w > .001 && move(ref); if (!o) return; sample(o, .4, N); for (const k of LEGS) { const g = p[k] * N[k] + p[k + 1] * N[k + 1] + p[k + 2] * N[k + 2] + p[k + 3] * N[k + 3] < 0 ? -w : w; let l = 0; for (let i = 0; i < 4; i++) { p[k + i] = p[k + i] * (1 - w) + N[k + i] * g; l += p[k + i] ** 2; } l = Math.sqrt(l) || 1; for (let i = 0; i < 4; i++) p[k + i] /= l; } for (let i = P; i < P + 9; i++) p[i] += (N[i] - p[i]) * w; for (const k of [KN, KN + 3]) { let l = 0; for (let i = k; i < k + 3; i++) { p[i] += (N[i] - p[i]) * w; l += p[i] ** 2; } l = Math.sqrt(l) || 1; for (let i = k; i < k + 3; i++) p[i] /= l; } if (push) { p[P + 1] += ground(push.map((q) => [q[0], q[1]]), t); p[P + 2] += ground(push.map((q) => [q[0], q[2]]), t); } };
/** He who holds what he has begun is no picture of a man: from a to b his trunk gives and presses on, by so many degrees, once in so many seconds. As `f` of act(). */
const B8 = new Float64Array(8);
export const strains = (a, b, deg = 3, per = .9) => (p, t) => { if (t <= a || t >= b) return; const u = Math.min(1, (t - a) / .15, (b - t) / .15), w = deg * u * u * (3 - 2 * u), q = (t - a) / per * Math.PI * 2, x = Math.sin(q) * w, y = Math.sin(q * .5 + .6) * w * .8; for (let k = 1; k < 13; k++) { const h = k === BONE.spine ? .6 : 1; qEuler(B8, 0, x * h, y * h, 0); qMul(B8, 4, B8, 0, p, k * 4); for (let i = 0; i < 4; i++) p[k * 4 + i] = B8[4 + i]; } p[P + 1] -= Math.max(0, x) * .003; };
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. The sword stays in both hands. */
export const wince = (n, [a, b, c], by, hips, { f, ...o } = {}) => ({ ...reels(m(n), [[0, a], [.08, b], [.19, b + (c - b) * .15], [.52, c]], [], { up: [[0, O3], [.08, by, hips], [.19, by.map((v) => v * .85), hips], [.52, O3]], ...(f && { f }) }), fade: .035, home: .20, most: 1, ...o });
export const FISTS = fist(74, 74), OPEN = fist(32, 32);
