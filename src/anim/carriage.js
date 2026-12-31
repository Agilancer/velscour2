// How every foe carries himself while he stands: what bearing.js is for the heroes, laid over creatures.js, own_foes.js, brood.js, the lands (learn) and the folk of quickfolk.js at the very end.
// The recordings of standing were taken from fighters who sat down in their knees with both fists before the belly; a hundred foes who all borrow that squat are one foe. So each is of one of six KINDS, and has a line of his own besides.
//   shamble  the dead: one shoulder dropped, the neck lolling, one arm that hangs and one that gropes, a foot that drags        zeal    the devout: narrow, the head thrust out, hands or weapon held to the breast, breath in jerks
//   brute    the heavy: shoulders slumped, long arms, the weight sunk into one hip, one heave in five seconds                    guard   iron: upright and half turned, one foot before the other, shield ahead, weapon low beside him
//   stalk    who hunts: knees soft, on the balls of his feet, the head low and level                                            float   what hangs: a back like a weed in water, two wrists that never do the same
// A line: { as: kind, side: 1 (stands on his left leg) or -1, stance: {…}, keep: {…}, poise: {…} so much more on trunk and boots, tall: how much of the recorded squat is taken out (0 to 1), T: seconds of one shift of weight, air: seconds a breath, stir: as in stir.js, wide: how far each ankle is outside its hip, in leg lengths, own: 0 leaves him alone, floor: 'R' or 'L': what this hand holds stands on the floor (rig.js, leaned; after a new one: node tools/motion/tips.mjs) }
//   stand: { on, over, boots, hips, chest, head, aL … hR, then }: how he stands, written from nothing in the room as for the heroes (stand.js). It wins over kind, stance and poise while he stands; those are then only what shows through when he walks.
// Directions of arms are [out, up, ahead] seen from his own breast; whatever he holds already (keep of .4 and more on an arm) is not touched unless his line says so.
import { poise } from './own/kit.js';
import { dice } from './dice.js';
import undead from './lines/undead.js';
import church from './lines/church.js';
import wild from './lines/wild.js';
import iron from './lines/iron.js';
import guardians from './lines/guardians.js';
import company from './lines/company.js';

const flip = (v) => [v[0], -v[1], -v[2]], TRUNK = ['hips', 'spine', 'chest', 'neck', 'head'];
/** Written for somebody who stands on his left leg. near: the arm on that side, far: the other one; swapped for who stands on the right. */
export const KINDS = {
  shamble: { root: [.035, -.030, 0], hips: [3, -7, 5], spine: [7, 0, -4], chest: [12, 6, -7], neck: [7, 3, 7], head: [-6, -5, 11], kn: [.005, 0, .09], kf: [.03, 0, -.13], near: [[.16, -.98, .10], [.02, -.97, .24], [0, -.98, .20]], far: [[.24, -.93, .28], [-.08, -.42, .90], [-.05, -.82, .57]], T: 7.4, air: 6.4, heel: [0, 7], sway: { root: [-.05, 0, 0], hips: [0, 3, -7], chest: [2, -5, 7], head: [4, 7, -13] } },
  zeal: { root: [.03, -.012, .01], hips: [-2, -10, 4], spine: [3, 0, -3], chest: [6, 8, -4], neck: [8, 2, 3], head: [-9, 4, 6], kn: [-.005, 0, .05], kf: [.01, 0, -.09], near: [[.16, -.94, .30], [-.52, .26, .81], [-.42, .50, .76]], far: [[.20, -.95, .22], [-.62, -.04, .78], [-.50, .20, .84]], T: 5.2, air: 2.6, heel: [0, 9], sway: { root: [-.03, 0, -.02], chest: [3, -4, 3], head: [-4, -9, -8] } },
  brute: { root: [.050, -.035, 0], hips: [2, -8, 6], spine: [7, 0, -4], chest: [11, 7, -6], neck: [3, 0, 3], head: [-13, -3, 3], kn: [.02, 0, .07], kf: [.05, 0, -.10], near: [[.32, -.94, .12], [.04, -.90, .43], [0, -.93, .36]], far: [[.38, -.90, .22], [-.04, -.70, .71], [0, -.86, .51]], T: 8.4, air: 5.0, heel: [0, 0], sway: { root: [-.045, 0, 0], hips: [0, 3, -5], chest: [-3, -5, 5], head: [2, 6, -3] } },
  guard: { root: [.030, -.010, 0], hips: [0, -12, 4], spine: [0, -4, -2], chest: [2, -12, -4], neck: [0, 10, 2], head: [-3, 14, 2], kn: [.005, 0, .11], kf: [.02, 0, -.12], near: [[.26, -.88, .40], [-.34, -.02, .94], [-.30, .10, .95]], far: [[.30, -.94, -.14], [.14, -.44, .89], [.20, -.30, .93]], T: 7.8, air: 4.6, heel: [0, 0], sway: { root: [-.025, 0, 0], hips: [0, 2, -3], chest: [0, 4, 3], head: [0, -8, -2] } },
  stalk: { root: [.025, -.085, .02], hips: [7, -12, 3], spine: [7, 0, -2], chest: [12, 8, -3], neck: [-6, 3, 2], head: [-20, 4, 6], kn: [.01, 0, .13], kf: [.02, 0, -.16], near: [[.26, -.80, .54], [-.10, -.16, .98], [-.06, -.46, .89]], far: [[.32, -.92, -.20], [.02, -.44, .90], [.04, -.70, .71]], T: 4.6, air: 2.9, heel: [6, 13], sway: { root: [-.035, .012, -.015], hips: [0, 6, -4], chest: [3, -8, 4], neck: [0, 6, 0], head: [-3, 13, -9] } },
  float: { root: [0, 0, 0], hips: [-4, -8, 4], spine: [4, 0, -4], chest: [7, 7, -5], neck: [6, 0, 4], head: [-5, -4, 8], kn: [0, 0, 0], kf: [0, 0, 0], near: [[.24, -.86, .45], [.02, -.12, .99], [0, -.66, .75]], far: [[.30, -.95, .05], [.12, -.84, .53], [.05, -.93, .36]], T: 5.8, air: 6.8, heel: [0, 0], sway: { hips: [6, 5, -6], spine: [-6, 0, 6], chest: [-5, -7, 7], neck: [4, 4, -4], head: [3, 7, -12] } },
};
/** A guard's leading arm carries a shield; one who has none lets it hang. */
const HANGS = [[.24, -.95, .16], [-.06, -.90, .42], [0, -.93, .36]];
const WIDE = { shamble: .13, zeal: .11, brute: .17, guard: .13, stalk: .16, float: .08 };
const FEELS = { lax: 'shamble', loose: 'shamble', heavy: 'brute', fat: 'brute', iron: 'guard', lithe: 'stalk', calm: 'zeal', ghost: 'float' }, GAIT = { shuffle: 'shamble', stagger: 'shamble', drag: 'shamble', totter: 'shamble', limp: 'shamble', stalk: 'stalk', scuttle: 'stalk', prowl: 'stalk', march: 'guard', stride: 'guard', lurch: 'brute', wade: 'brute', burden: 'brute', glide: 'float', skip: 'zeal', puppet: 'zeal' };

/** Whose line says more than his kind. */
import TIPS from './lines/tips.js';
export const LINES = { ...undead, ...church, ...wild, ...iron, ...guardians, ...company };
export const lines = (L) => Object.assign(LINES, L);

const stood = (v) => (Array.isArray(v) ? v[0] : v ?? 0), keeps = (K, c) => { let w = 0; for (const [n, L] of [['arms', 'aL aR'], ['fores', 'fL fR'], ['hands', 'hL hR'], ['left', 'aL fL hL'], ['right', 'aR fR hR'], [c, c]]) if (n in K && L.split(' ').includes(c)) w = stood(K[n]); return w; }, wide = (K, c) => { let v = 0; for (const [n, L] of [['arms', 'aL aR'], ['fores', 'fL fR'], ['hands', 'hL hR'], ['left', 'aL fL hL'], ['right', 'aR fR hR'], [c, c]]) if (n in K && L.split(' ').includes(c)) v = K[n]; return Array.isArray(v) ? v : [v, v, v]; };
/** One foe with his carriage laid over him. In place, once. */
export function carry(name, D) {
  const I = LINES[name] || {}; if (!D || D.quad || D.carried || I.own === 0 || !D.moves || D.kind?.name !== 'Foe') return D; D.carried = true; D.was = { stance: D.stance, moves: D.moves, gait: D.gait, poise: D.poise };
  const as = I.as || (D.drift ? 'float' : GAIT[D.goes] || FEELS[D.feel?.of || D.feel] || 'brute'), Q = KINDS[as], r = dice(name, 77), s = I.side || (D.weapon ? (r() < .6 ? 1 : -1) : r() < .5 ? 1 : -1), j = () => .8 + r() * .4, n = s > 0 ? 'L' : 'R', f = s > 0 ? 'R' : 'L', turn = (v) => (s > 0 ? v : flip(v)), M = D.moves, K = { ...M.keep }, tall = I.tall ?? (as === 'stalk' ? .75 : .9), S = { ...D.stance }, was = D.stance || {}, G = D.gait || {}, A = {}, B = {}, goes = (c) => Math.max(...wide(M.keep || {}, c).slice(1)) > .1;          // `goes`: he walks with it told by hand as well: then it stays as it was told, and standing is laid on top
  S.root = [Q.root[0] * s * j(), Q.root[1], Q.root[2]]; for (const c of TRUNK) S[c] = turn(Q[c]).map((v) => +(v * j()).toFixed(1)); S['k' + n] = [...Q.kn]; S['k' + f] = [...Q.kf]; const mine = {};
  for (const [side, A] of [[n, as === 'guard' && !D.plate && !LINES[name] ? HANGS : Q.near], [f, Q.far]]) ['a', 'f', 'h'].forEach((c, i) => { const q = c + side; if (keeps(K, q) >= .4 || (D.weapon && side === 'R' && c === 'h')) return; S[q] = A[i].map((v, e) => v + (r() - .5) * (e === 0 ? .10 : .08)); mine[q] = 1; });
  Object.assign(S, I.stance); for (const q in I.stance) if (/^[afh][LR]$/.test(q)) mine[q] = 1;
  for (const q in mine) { A[q] = S[q]; B[q] = S[q].map((v, i) => v + (r() - .5) * [.10, .06, .12][i]); if (was[q]) S[q] = was[q]; else delete S[q]; }          // arms: where they point while he stands, and never quite still
  const old = (c, w) => [w, ...(c in K ? (Array.isArray(K[c]) ? [K[c][1], K[c][2] ?? K[c][1]] : [K[c], K[c]]) : [0, 0])];
  for (const c of ['root', 'kL', 'kR']) K[c] = old(c, D.drift ? 0 : tall); for (const c of TRUNK) K[c] = old(c, .85); Object.assign(K, I.keep);
  const add = M.add || {}, back = {}; for (const c of TRUNK) if (add[c]) back[c] = add[c].map((v) => -v * (I.lay ?? .85));          // what was laid over the recorded back for walking is not laid over a back that is told by hand
  for (const c of TRUNK) if (goes(c)) { const o = was[c] || [0, 0, 0]; back[c] = (back[c] || [0, 0, 0]).map((v, i) => v + S[c][i] - o[i]); S[c] = o; }
  const w = Q.sway; for (const c of new Set([...Object.keys(w), ...Object.keys(back), ...Object.keys(I.poise || {})])) { const b = back[c] || [0, 0, 0], p = I.poise?.[c] || [0, 0, 0], k = c === 'root' ? (v) => [v[0] * s, v[1], v[2]] : turn; A[c] = b.map((v, i) => v + p[i]); B[c] = w[c] ? k(w[c]).map((v, i) => v * (I.sway ?? 1) * .8 + A[c][i]) : A[c]; }
  if (I.also) for (const c in I.also) B[c] = (A[c] || [0, 0, 0]).map((v, i) => v + I.also[c][i]);
  D.poise = poise(I.T || Q.T * (.88 + r() * .24), A, B, I.heel || (s > 0 ? Q.heel : [Q.heel[1], Q.heel[0]]), .5);
  if (I.stand) D.stand = I.stand;
  if (I.floor && TIPS[name]) D.floor = { s: I.floor, tip: TIPS[name] }; D.stance = S; D.moves = { ...M, keep: K, track: { toes: 36, ...((w) => ({ stand: w, ...(D.folk ? { walk: w * .95, run: w * .8, side: w * 1.5 } : {}) }))(I.wide ?? D.wide ?? WIDE[as]), ...M.track } }; /* many were modelled with their legs apart: standing, each boot is brought under its hip */ D.gait = { ...G, breath: Math.PI * 2 / (I.air || Q.air * (.9 + r() * .2)), breathe: I.breathe ?? ({ brute: 1.5, zeal: 1.15, float: .8, shamble: .7 }[as] || 1), ...(I.stir !== undefined ? { stir: I.stir } : { stir: { every: as === 'zeal' || as === 'stalk' ? [4, 9] : [6, 14], s: as === 'brute' ? 1.3 : 1.1, ...(as === 'float' && { of: ['scan', 'roll'] }) } }) };
  return D;
}
/** The same body before anything of this was laid over it: for who borrows it under another name (live/company.js, live/pirates.js) and gets a line of his own. */
export const plain = (D) => ({ ...D, ...D.was, was: undefined, carried: false });
export const settle = (C, only) => { for (const k of only || Object.keys(C)) carry(k, C[k]); };
