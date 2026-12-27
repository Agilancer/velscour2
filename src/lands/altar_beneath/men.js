// The five of the Altar Beneath the Meat that still go on two legs: what each stands and walks like, and what it does with the one thing about it that has stopped being its own
// (bones a man does not have: tools/blend/altarfolk.py, limbs()). Channels and words: src/anim/own_foes.js. The numbers of the deeds are in foes.js, what they do to the floor in deeds.js.
import { deed } from '../../anim/own_foes.js';
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o }), O = [0, 0, 0];
/** What it does anyway, with its own part joining in. */
const plus = (n, more, o = {}) => (W) => ({ ...W[n], more, ...o });
/** The part of its own when he is hit (P: {bone: [pitch, yaw, roll]} at the worst moment) and when he falls (D: the same for each way of falling, B on his back, F on his face, S on his side: how it comes to lie). */
const flinch = (P, D = {}) => (r) => { for (const L of r.layers) { const h = /^hurt/.test(L.name), d = h ? P : D[/^die(.)/.exec(L.name)?.[1]]; if (!d) continue; const u = Math.min(1, Math.max(0, h ? L.t / .42 : (L.t - .55) / .75)), k = (h ? Math.sin(u * Math.PI) : u * u * (3 - 2 * u)) * L.w; for (const b in d) { const i = r.ci[b]; if (i !== undefined) d[b].forEach((v, j) => { r.plus[i * 3 + j] += v * k; }); } } };
export const MEN_WHO = {
  tooth_pilgrim: [G(1.8, 2.7, { limp: .22, loll: 5, twitch: .35 }), go('plain/idle3', 'plain/walkingb', 'dead/run', { limp: .07, rest: .75, add: { chest: [14, 0, -3], neck: [-4, 0, 5], head: [-10, 0, 6] } }), { atk: 'maul+rake@.48', atk2: 'crown+~claw@.52' }],
};
export const MEN_DIE = {};
export const MEN_IS = { tooth_pilgrim: { w: 0, feel: 'lax' } };
export const MEN_FALLS = { tooth_pilgrim: 'B3 B,F3 F4,S S3' };
export const MEN_OWN = {
  // The trap on his back: `trapa` is the half behind his head (+ goes forward over it), `trapb` the half on his breast (- comes up). Both ajar as he walks; they work with his step.
  tooth_pilgrim: { extra: ['trapa', 'trapb'], hurts: ['whip', { s: -1, k: 1.5, w: 1 }], pose: flinch({ trapa: [-34, 0, 9], trapb: [26, 0, -7], chest: [-7, 0, 0] }, { B: { trapa: [-22, 0, 8], trapb: [6, 0, 0] }, F: { trapa: [44, 0, 6], trapb: [-18, 0, 0] }, S: { trapa: [12, 0, 12], trapb: [-30, 0, 6] } }), rise: ['claw', { s: -1 }], beat: [['trapa', [8, 0, 0], 1, .12, 1.4], ['trapb', [-7, 0, 0], 1, .20, 1.6], ['chest', [0, 0, 5], 1, .06], ['chest', [3, 0, 0], 2, .1]], sway: [['trapa', [5, 0, 0], .31], ['trapb', [-6, 0, 0], .31, .6], ['chest', [1.6, 0, 1.5], .23]], clips: {
    // He bows as one bows before an altar, and goes on bowing; it rises over his head, wide open, looks for whoever stands there, and shuts.
    snap: deed(1.22, [[.16, 'roar'], [.44, 'whoosh'], [.55, 'hit']], [
      [.12, { root: [0, .01, -.07], hips: [-4, 0, 0], chest: [-9, 0, 0], neck: [10, 0, 0], head: [12, 0, 0], arms: [.46, -.84, .28], fores: [.10, -.50, .86], hands: [0, -.3, .95], trapa: [-14, 0, 0], trapb: [10, 0, 0], kL: [.05, 0, .06], kR: [.05, 0, -.06] }],
      [.30, { root: [0, -.12, -.10], hips: [22, 0, 0], spine: [10, 0, 0], chest: [22, 0, 0], neck: [-8, 0, 0], head: [-12, 0, 0], arms: [.82, -.50, -.28], fores: [.60, -.74, .30], hands: [.4, -.7, .6], trapa: [-40, 0, 3], trapb: [22, 0, -3], kL: [.06, .05, .12] }, 'o'],
      [.44, { root: [0, -.20, -.02], hips: [32, 0, 0], spine: [14, 0, 0], chest: [32, 0, 0], neck: [-14, 0, 0], head: [-18, 0, 0], arms: [.90, -.30, -.42], fores: [.78, -.55, -.10], trapa: [-52, 0, -3], trapb: [30, 0, 3], kL: [.05, .02, .34] }],
      [.55, { root: [0, -.26, .34], hips: [34, 0, 0], spine: [14, 0, 0], chest: [34, 0, 0], neck: [-10, 0, 0], head: [-6, 0, 0], arms: [.84, -.40, -.60], fores: [.60, -.60, -.50], trapa: [58, 0, 0], trapb: [-78, 0, 0], kL: [.05, 0, .58], kR: [.05, 0, -.20] }, 'i'],
      [.66, { root: [0, -.28, .37], chest: [38, 0, 8], neck: [-6, 0, 0], head: [0, 0, 6], trapa: [50, 0, 0], trapb: [-70, 0, 0] }], [.76, { chest: [34, 0, -9], head: [-4, 0, -8], trapa: [62, 0, 0], trapb: [-84, 0, 0] }], [.87, { root: [0, -.22, .28], hips: [26, 0, 0], chest: [30, 0, 5], trapa: [44, 0, 0], trapb: [-58, 0, 0] }],
      [1.02, { root: [0, -.10, .10], hips: [10, 0, 0], spine: [4, 0, 0], chest: [16, 0, 0], neck: [0, 0, 0], head: [-4, 0, 0], arms: [.50, -.84, .10], fores: [.16, -.70, .70], trapa: [8, 0, 0], trapb: [-10, 0, 0], kL: [.05, 0, .20] }]], { home: .98, live: [['chest', [0, 5, 0], 6, .58, .9]] }),
    atk: plus('atk', { trapa: [[0, O], [.30, [-16, 0, 0]], [.50, [26, 0, 0], 'i'], [.62, [4, 0, 0]], [.9, O]], trapb: [[0, O], [.30, [10, 0, 0]], [.52, [-24, 0, 0], 'i'], [.66, [-4, 0, 0]], [.9, O]] }),
    atk2: plus('atk2', { trapa: [[0, O], [.34, [-22, 0, 0]], [.54, [14, 0, 0], 'i'], [.80, [-4, 0, 0]], [1., O]], trapb: [[0, O], [.34, [14, 0, 0]], [.56, [-18, 0, 0], 'i'], [.80, O]] }) } },
};
