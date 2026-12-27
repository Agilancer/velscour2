// How the people of the Bellfounder's Yard go, strike and fall, in the words of anim/vale.js; what only one of them does has keys of its own (own_foes.js explains them). The channels are explained in rig.js and beast.js.
import { Quad, Beast } from '../../anim/beast.js';
import { MAKE } from '../../anim/beasts.js';
import { qMul, qEuler, qRot, clamp, wob, DEG, TAU } from '../../core/math.js';
const { walk, trot, gallop, K, struck, about, shake, tail } = MAKE;
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (w, runAt, o = {}) => ({ walk: w, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
export const YARD_WHO = {
  slag_man: [G(1.15, 6, { limp: .24, bob: 1.3, sway: .8 }), go('great/idle2', 'plain/walkingb', 'great/run', { limp: .10, rest: .5, add: { spine: [3, 0, 5], chest: [7, 0, 7], neck: [0, 0, -6], head: [-3, 0, -7] } }), { atk: 'heave+~maul@.62', atk2: 'hack+sweep@.70' }],
  eleventh_harper: [G(1.1, 7, { bob: .3, sway: .8, weave: .10 }), go('magic/idle3', 'magic/walk-forward', 'magic/run-forward', { over: { walk: 'dead/walk', w: .30 }, rest: .7, add: { spine: [-3, 0, 0], chest: [5, 0, 0], neck: [6, 0, -7], head: [2, 0, -9] }, keep: { arms: [1, 1, .9], fores: [1, 1, .9], hands: [1, 1, 1] } }), {}],
  hung_clapper: [G(1.35, 5, { bob: 1.5, sway: 1.6, weave: .16, twitch: .3 }), go('plain/idle2', 'plain/walkingb', 'plain/running', { rest: .8, add: {}, keep: { arms: [1, 1, 1], fores: [1, 1, 1], hands: [1, 1, 1] } }), {}],
};
export const YARD_DIE = {};
/** How heavy, and what they are made of (brood.js). */
export const YARD_IS = { slag_man: { w: 1, feel: 'heavy', steel: 1 }, eleventh_harper: { w: 0, feel: 'calm' }, hung_clapper: { w: 1, feel: 'loose', hangs: ['L', 'R'].map((q) => ({ bones: ['arm' + q, 'fore' + q, 'hand' + q], stiff: 1.2, grav: 11, drag: 1.7, len: .16, wind: .2, wall: true })) } };
export const YARD_FALLS = { slag_man: 'B2 B,F5 F,S2', eleventh_harper: 'B4 B3,F4 F2,S S3', hung_clapper: 'B B2,F2 F,S2 S' };
/** What only one of them does: how it takes a blow, how it comes up, how its breath goes, and the one deed that has its name on it. */
export const YARD_OWN = {
  slag_man: { fist: { R: { way: 'fist' } }, hurts: ['load', { s: 1, k: 1.15 }], rise: ['heave', { s: 1, dur: 1.9 }], beat: [['chest', [3, 0, 3], .05], ['hips', [0, 0, 3], 0]], clips: {
    // the ladle goes up over the shoulder and he sits down under it; then he gives it away, low, as far as it will go
    pour: { dur: 1.75, own: true, ev: [[.80, 'whoosh'], [.98, 'hit']], keys: [
      [.34, { root: [.03, -.05, -.08], hips: [0, -12, 0], spine: [-5, -12, -2], chest: [-8, -16, -5], eyes: [4, 4, 0], aR: [.60, .05, .60], fR: [.10, .62, .74], hR: [.10, .95, .10], aL: [.86, -.10, .45], fL: [.40, .10, .90], hL: [.2, .1, .95], kR: [.05, 0, -.14] }],
      [.80, { root: [.05, -.12, -.15], hips: [0, -18, -2], spine: [-7, -16, -3], chest: [-12, -22, -7], eyes: [7, 6, 0], aR: [.66, .22, .42], fR: [.12, .80, .55], hR: [.18, .86, -.46], aL: [.80, .05, .58], fL: [.30, .24, .92], hL: [.1, .25, .95], kR: [.07, 0, -.18] }],
      [.98, { root: [-.02, -.13, .12], hips: [6, 12, 0], spine: [12, 12, 2], chest: [22, 16, 5], eyes: [12, 0, 0], aR: [.30, -.62, .72], fR: [.02, -.90, .42], hR: [.02, -.22, .97], aL: [.92, -.10, -.35], fL: [.80, -.42, .30], hL: [.6, -.7, .3], kL: [.02, 0, .12] }, 'i'],
      [1.18, { root: [-.03, -.17, .16], hips: [8, 16, 0], spine: [15, 15, 2], chest: [27, 20, 6], eyes: [16, 0, 0], aR: [.34, -.66, .66], fR: [.04, -.95, .28], hR: [-.12, -.48, .87], aL: [.94, -.02, -.34], fL: [.84, -.36, .28], hL: [.6, -.7, .3] }, 'o'],
      [1.45, { root: [0, -.09, .06], hips: [3, 4, 0], spine: [6, 4, 0], chest: [12, 6, 2], eyes: [5, 0, 0], aR: [.44, -.62, .60], fR: [.10, -.55, .82], hR: [.06, .20, .97] }]] } } },
  /** She stands to her frame as one stands to a loom; the left hand keeps it from falling, the right one is never quite off the ropes. */
  eleventh_harper: { stance: { aL: [.30, -.93, .20], fL: [-.20, .10, .97], hL: [-.10, .55, .83], aR: [.42, -.72, .55], fR: [-.50, .42, .76], hR: [-.62, .40, .68] }, hurts: ['crawl', { s: -1, k: 1.0 }], rise: ['drag', { s: 1, dur: 1.8 }], sway: [['chest', [2, 5, 4], .19], ['head', [3, 7, 6], .27, .5]], beat: [['chest', [0, 0, 4], 0], ['head', [0, 6, 5], .3]], clips: {
    // eleven ropes: the hand goes up to the shortest, stays there as long as a breath lasts, and comes down over all of them; then, on the way back, up again over those it had left out
    pluck: { dur: 2.0, own: true, ev: [[.70, 'whoosh'], [.86, 'cast']], keys: [
      [.30, { root: [-.02, .01, -.06], hips: [0, 6, 0], spine: [-4, 6, 2], chest: [-7, 10, 4], eyes: [-4, 6, -12], aR: [.62, .10, .72], fR: [-.10, .86, .50], hR: [-.35, .80, .48], aL: [.36, -.88, .30], fL: [-.12, .24, .96] }],
      [.70, { root: [-.03, .02, -.10], hips: [0, 9, 1], spine: [-6, 9, 3], chest: [-11, 15, 6], eyes: [-9, 8, -18], aR: [.60, .42, .66], fR: [-.06, .96, .26], hR: [-.30, .92, .20], aL: [.40, -.86, .32], fL: [-.10, .30, .95] }],
      [.86, { root: [.02, -.05, .10], hips: [2, -8, 0], spine: [6, -8, -2], chest: [14, -14, -5], eyes: [8, -4, 8], aR: [.52, -.74, .42], fR: [-.42, -.52, .74], hR: [-.66, -.62, .40], aL: [.34, -.90, .24], fL: [-.18, .06, .98] }, 'i'],
      [1.02, { root: [.03, -.07, .12], hips: [3, -11, 0], spine: [7, -11, -3], chest: [17, -19, -6], eyes: [12, -6, 12], aR: [.66, -.72, .20], fR: [-.10, -.80, .58], hR: [-.40, -.86, .30] }, 'o'],
      [1.26, { root: [0, -.01, 0], hips: [0, 4, 0], spine: [-2, 4, 1], chest: [-3, 7, 3], eyes: [0, 4, -8], aR: [.60, .05, .78], fR: [-.24, .84, .48], hR: [-.50, .76, .40] }, 'i'],
      [1.55, { root: [0, 0, 0], hips: [0, 2, 0], chest: [0, 3, 1], eyes: [0, 2, -6], aR: [.50, -.40, .74], fR: [-.42, .60, .68], hR: [-.60, .52, .60] }]] },
    // one of the ropes she lets go of, and it knows whose neck it was made for
    noose: { dur: 1.65, own: true, ev: [[.60, 'whoosh'], [.74, 'cast']], keys: [
      [.28, { root: [.02, -.03, -.05], hips: [0, -14, 0], spine: [2, -14, 0], chest: [6, -22, 0], eyes: [2, 10, 6], aR: [.50, -.60, -.55], fR: [.10, -.30, -.92], hR: [-.20, -.10, -.95] }],
      [.60, { root: [.03, -.06, -.10], hips: [0, -19, 0], spine: [2, -19, 0], chest: [8, -30, 0], eyes: [2, 14, 9], aR: [.62, -.30, -.72], fR: [.20, .20, -.95], hR: [-.05, .30, -.90] }],
      [.74, { root: [-.02, -.03, .14], hips: [2, 14, 0], spine: [6, 14, 0], chest: [12, 24, 0], eyes: [4, -4, -4], aR: [.24, .10, .97], fR: [.02, .20, .98], hR: [0, .05, .99] }, 'i'],
      [.92, { root: [-.02, -.04, .16], hips: [3, 17, 0], spine: [7, 17, 0], chest: [15, 29, 0], eyes: [6, -6, -6], aR: [.18, .02, .98], fR: [-.06, .10, .99], hR: [-.10, -.30, .95] }, 'o'],
      [1.18, { root: [.02, -.04, -.10], hips: [-4, -8, 0], spine: [-4, -8, 0], chest: [-6, -12, 0], eyes: [4, 4, 6], aR: [.52, -.72, -.10], fR: [.02, -.10, .98], hR: [-.10, .20, .96] }, 'i']] },
    // the frame is as heavy as she is, and it has two ends
    atk: { dur: 1.35, own: true, ev: [[.44, 'whoosh'], [.56, 'hit']], keys: [
      [.24, { root: [.04, -.04, -.10], hips: [0, 16, -2], spine: [-4, 14, -3], chest: [-8, 24, -8], eyes: [0, -8, 6], aL: [.50, -.55, .66], fL: [-.10, .50, .86], aR: [.60, -.60, .52], fR: [-.40, .30, .86] }],
      [.44, { root: [.06, -.07, -.15], hips: [0, 22, -3], spine: [-6, 19, -4], chest: [-11, 32, -11], eyes: [0, -12, 8], aL: [.55, -.42, .72], fL: [-.06, .60, .80], aR: [.66, -.50, .56], fR: [-.36, .40, .84] }],
      [.56, { root: [-.03, -.10, .20], hips: [6, -16, 4], spine: [12, -16, 5], chest: [28, -26, 12], eyes: [10, 6, -6], aL: [.30, -.70, .64], fL: [-.30, -.10, .94], aR: [.48, -.74, .46], fR: [-.50, .0, .86] }, 'i'],
      [.72, { root: [-.04, -.12, .22], hips: [7, -21, 5], spine: [14, -21, 6], chest: [32, -34, 14], eyes: [14, 8, -8], aL: [.26, -.76, .58], fL: [-.34, -.18, .92], aR: [.46, -.78, .40], fR: [-.50, -.10, .84] }, 'o'],
      [1.0, { root: [0, -.03, .04], hips: [2, -5, 0], spine: [3, -5, 0], chest: [8, -8, 3], eyes: [4, 2, -4] }]] } } },
  /** His hands are his feet and his feet are up there in the iron. Whatever he does the bell does a moment later, and more of it. */
  hung_clapper: { flat: .9, hurts: ['light', { s: 1, k: 1.2, w: 1.3 }], rise: ['heave', { s: -1, dur: 1.6 }], sway: [['chest', [5, 0, 6], .42], ['spine', [2, 0, 3], .42, .2]], beat: [['spine', [0, 0, 5], .05], ['chest', [4, 0, 11], .22], ['hips', [0, 0, -3], 0]], runs: [['chest', [9, 0, 0]]], clips: {
    // he swings himself: back, forth, further back; then his hands let go of the floor
    swing: { dur: 2.1, own: true, full: true, ev: [[.50, 'whoosh'], [.72, 'jump']], keys: [
      [.20, { root: [0, -.10, -.10], hips: [-6, 0, 0], spine: [-7, 0, 0], chest: [-14, 0, 3], eyes: [6, 0, 0] }],
      [.40, { root: [0, -.06, .10], hips: [6, 0, 0], spine: [7, 0, 0], chest: [15, 0, -3], eyes: [-4, 0, 0] }],
      [.62, { root: [0, -.30, -.20], hips: [-10, 0, 0], spine: [-10, 0, 0], chest: [-25, 0, 4], eyes: [10, 0, 0], kL: [.05, 0, .04], kR: [.05, 0, .04] }],
      [.76, { root: [0, .16, .16], hips: [12, 0, 0], spine: [10, 0, 0], chest: [22, 0, 0], eyes: [-10, 0, 0], kL: [.02, .16, -.24], kR: [.02, .16, -.20] }, 'i'],
      [1.00, { root: [0, .22, .08], hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], eyes: [0, 0, 0], kL: [.18, .52, .10], kR: [.18, .52, .06] }, 'o'],
      [1.20, { root: [0, -.62, .02], hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], eyes: [6, 0, 0], kL: [.26, 0, .08], kR: [.26, 0, .02] }, 'i'],
      [1.34, { root: [0, -.66, .02], hips: [2, 0, 2], spine: [2, 0, 3], chest: [5, 0, 6], eyes: [6, 0, 0], kL: [.27, 0, .10], kR: [.27, 0, .02] }, 'o'],
      [1.50, { root: [0, -.60, .02], hips: [-1, 0, -2], spine: [-2, 0, -2], chest: [-4, 0, -5], eyes: [4, 0, 0], kL: [.24, 0, .08], kR: [.24, 0, .02] }],
      [1.80, { root: [0, -.16, 0], hips: [0, 0, 1], chest: [2, 0, 3], kL: [.06, 0, .03], kR: [.06, 0, 0] }]] },
    // the rim, from the side: he turns on one hand
    atk: { dur: 1.3, own: true, ev: [[.42, 'whoosh'], [.54, 'hit']], keys: [
      [.24, { root: [.06, -.08, -.08], hips: [-4, -24, 6], spine: [-4, -12, 6], chest: [-10, -16, 14], eyes: [4, 14, 0], kR: [.10, 0, -.10] }],
      [.42, { root: [.09, -.12, -.12], hips: [-6, -33, 8], spine: [-6, -16, 8], chest: [-14, -22, 20], eyes: [4, 20, 0], kR: [.14, .02, -.16] }],
      [.54, { root: [-.05, -.06, .16], hips: [8, 24, -8], spine: [10, 14, -8], chest: [26, 18, -20], eyes: [2, -10, 0], kR: [.05, .05, .22] }, 'i'],
      [.68, { root: [-.07, -.09, .18], hips: [9, 32, -10], spine: [12, 18, -10], chest: [30, 24, -25], eyes: [4, -16, 0], kR: [.05, 0, .26] }, 'o'],
      [.95, { root: [0, -.03, .04], hips: [2, 8, -2], spine: [2, 4, 0], chest: [4, 5, 4], kR: [.02, 0, .06] }]] },
    // the hooks: down goes the bell on one side, round goes the chain on the other
    atk2: { dur: 1.55, own: true, ev: [[.54, 'whoosh'], [.70, 'hit']], keys: [
      [.30, { root: [-.05, -.06, -.04], hips: [0, 30, -4], spine: [0, 18, -4], chest: [-4, 24, -12], eyes: [0, -16, 0], kL: [.06, 0, -.08] }],
      [.54, { root: [-.08, -.10, -.06], hips: [0, 44, -6], spine: [0, 26, -6], chest: [-6, 36, -17], eyes: [0, -26, 0], kL: [.10, .02, -.12] }],
      [.70, { root: [.04, -.02, .10], hips: [4, -40, 6], spine: [4, -26, 8], chest: [10, -40, 18], eyes: [0, 20, 0], kL: [.04, .10, .20] }, 'i'],
      [.86, { root: [.05, -.05, .11], hips: [4, -58, 7], spine: [4, -34, 9], chest: [10, -56, 21], eyes: [0, 32, 0], kL: [.06, 0, .22] }, 'o'],
      [1.18, { root: [.02, -.02, .04], hips: [0, -20, 2], spine: [0, -10, 2], chest: [2, -14, 4], eyes: [0, 10, 0], kL: [.02, 0, .08] }]] } } },
};

// ------------------------------------------------------------------------------------------------ the rung man: a bell that walks on its rim, and somebody growing out of the top of it
/** Whatever stands on a round rim. It is walked as one walks a barrel: tipped on to one side of the rim, turned about that, tipped on to the other. However far it tips, its lowest point is on the floor and stays where it is. */
export class Rim extends Beast {
  constructor(inst, def, model) { super(inst, def, model); this.low = this.ch.map(() => false); this.phi = Math.random() * TAU; this.rock = [0, 0, 0, 0]; this.A = new Float64Array(8); this.feet = []; this.hub0 = this.rp[this.id.hips * 3 + 1]; }
  update(dt, st) {
    this.sense(dt, st); const { cur, ci, id, lq, tp, A, def, rock: r } = this, t = this.t, h = Math.min(dt, .034), dead = !!st.still, go = this.sp > .25 && !dead; this.moveW += ((go ? 1 : 0) - this.moveW) * (1 - Math.exp(-7 * dt)); const mw = this.moveW, R = def.R || .62, H0 = this.hub0;
    if (go) this.phi += this.sp / (def.step || .46) * Math.PI * dt; const s = Math.sin(this.phi), c = Math.cos(this.phi), late = Math.sin(this.phi - .7), k0 = this.k;
    if (!dead) { const th = (def.tip || 10) * mw, w = wob(t * .6 + this.seed); this.add('hips', 3.5 * mw + w * 1.2 * (1 - mw), 21 * mw * c, th * s + Math.sin(t * .9) * 1.4 * (1 - mw)); this.add('spine', -1.5 * mw, -9 * mw * c, -th * .55 * late); this.add('chest', Math.sin(t * 1.7) * 1.7 + 3 * mw, -9 * mw * c, -th * .62 * late); this.add('neck', w * 3, this.look * .3, th * .2 * late); this.add('head', wob(t * 1.3) * 4, this.look * .4, wob(t * .8 + 3) * 5 + th * .25 * late); this.add('armL', 20 * mw * c - 4 * w, 0, 5 * mw * Math.abs(s)); this.add('armR', -14 * mw * c + 3 * w, 0, -5 * mw * Math.abs(s)); this.add('foreL', -9 * mw * (1 + c), 0, 0); this.add('foreR', -6 * mw * (1 - c), 0, 0); }
    // a blow sets it rocking, and bronze rocks for a while
    for (const i of [0, 1]) { r[2 + i] += (-r[i] * 52 - r[2 + i] * 4.2 + k0[3 + i] * (i ? -.62 : .62)) * h; r[i] = clamp(r[i] + r[2 + i] * h, -19, 19); } if (!dead) this.add('hips', r[0], 0, r[1]);
    this.fidget(dt, mw, st); this.act(dt, mw); const q = ci.hips * 3, i = id.hips * 3, o = ci.root * 3; qEuler(A, 0, cur[q], cur[q + 1], cur[q + 2]); qRot(A, 4, A, 0, 0, 1, 0); const co = clamp(A[5], -1, 1), si = Math.sqrt(1 - co * co), l = Math.hypot(A[4], A[6]) || 1, far = R * (1 - co) + H0 * si;
    tp[i] = A[4] / l * far + cur[o]; tp[i + 1] = H0 * co + R * si - H0 + cur[o + 1]; tp[i + 2] = A[6] / l * far + cur[o + 2];
    for (let b = 0; b < this.n; b++) { this.eul(b); this.fk(b); const z = this.sprOf[b]; if (z >= 0) { this.dangle(this.spr[z], dt); this.turn(b); } }
    this.show(st);
  }
}
const hurtRung = struck(.5, { hips: [-9, 0, 0], spine: [-10, 0, 0], chest: [-20, 10, 0], neck: [-14, 0, 0], head: [-26, 0, 12], armL: [-34, 0, 26], armR: [-24, 0, -20] }, { hips: [10, 0, 0], spine: [14, 0, 0], chest: [20, -8, 0], head: [-30, 0, 0], armL: [30, 0, 16], armR: [26, 0, -16] }, { hips: [0, 0, 9], spine: [0, 0, 12], chest: [0, 20, 18], head: [0, -20, 22], armL: [-10, 0, 50], armR: [0, 0, -14] });
const rungClips = {
  ...hurtRung,
  /** The tongue goes back over the shoulder, the rim comes up behind him, and then all of it goes forward. */
  atk: K([[0, {}], [.24, { hips: [-7, -10, 0], spine: [-6, -14, 0], chest: [-12, -26, -4], head: [6, 26, 0], armR: [-118, 0, -34], foreR: [-46, 0, 0], armL: [-30, 0, 24] }, 'o'], [.44, { hips: [-11, -14, 0], spine: [-9, -18, 0], chest: [-17, -32, -6], head: [10, 32, 0], armR: [-146, 0, -40], foreR: [-58, 0, 0], armL: [-38, 0, 30] }], [.58, { root: [0, 0, .12], hips: [13, 10, 0], spine: [16, 14, 0], chest: [26, 24, 6], neck: [-10, 0, 0], head: [-16, -8, 0], armR: [-58, 0, 6], foreR: [-6, 0, 0], handR: [18, 0, 0], armL: [26, 0, 22] }, 'i'], [.70, { root: [0, 0, .14], hips: [15, 14, 0], spine: [20, 18, 0], chest: [32, 30, 8], neck: [-12, 0, 0], head: [-18, -12, 0], armR: [-34, 0, 14], foreR: [-4, 0, 0], handR: [24, 0, 0], armL: [30, 0, 24] }, 'o'], [.95, { hips: [4, 4, 0], spine: [8, 6, 0], chest: [12, 10, 2], armR: [-20, 0, 0], armL: [8, 0, 8] }], [1.3, {}]], { ev: [[.46, 'whoosh'], [.58, 'hit']] }),
  /** He leans back until the rim stands on its heel, and lets it fall on your foot. */
  heelrim: K([[0, {}], [.30, { hips: [-15, 0, 4], spine: [8, 0, 0], chest: [16, 0, 0], head: [-14, 0, 0], armL: [-40, 0, 40], armR: [-34, 0, -40] }, 'o'], [.62, { hips: [-23, 0, -3], spine: [12, 0, 0], chest: [22, 0, 0], head: [-18, 0, 0], armL: [-54, 0, 58], armR: [-46, 0, -56] }], [.76, { root: [0, 0, .24], hips: [2, 0, 0], spine: [18, 0, 0], chest: [26, 0, 0], head: [-24, 0, 0], armL: [16, 0, 20], armR: [12, 0, -20] }, 'i'], [.88, { root: [0, 0, .22], hips: [6, 0, 3], spine: [12, 0, 0], chest: [18, 0, 0], head: [-12, 0, 0], armL: [20, 0, 16], armR: [16, 0, -16] }, 'o'], [1.02, { root: [0, 0, .12], hips: [-3, 0, -2], spine: [4, 0, 0], chest: [6, 0, 0] }], [1.35, {}]], { ev: [[.64, 'whoosh'], [.76, 'hit']] }),
  /** Three times, with the tongue, against himself. One sees that he does not like it. */
  knell: K([[0, {}], [.30, { hips: [0, -8, -5], spine: [4, -14, 4], chest: [8, -28, 6], head: [-6, 20, -10], armR: [-52, 0, -78], foreR: [-34, 0, 0], armL: [-24, 0, 30] }, 'o'], [.54, { hips: [0, -11, -8], spine: [6, -18, 6], chest: [11, -34, 9], head: [-10, 26, -14], armR: [-62, 0, -96], foreR: [-40, 0, 0], armL: [-34, 0, 40] }], [.66, { hips: [4, 9, 9], spine: [10, 12, -8], chest: [18, 20, -10], neck: [-10, 0, 0], head: [-34, -10, 14], armR: [-26, 0, 10], foreR: [-20, 0, 0], armL: [-60, 0, 20], foreL: [-70, 0, 0] }, 'i'],
    [.92, { hips: [0, -9, -7], spine: [6, -14, 5], chest: [10, -28, 8], head: [-12, 20, -12], armR: [-60, 0, -84], foreR: [-36, 0, 0], armL: [-46, 0, 30], foreL: [-50, 0, 0] }], [1.04, { hips: [5, 10, 10], spine: [12, 12, -9], chest: [20, 20, -11], neck: [-12, 0, 0], head: [-38, -10, 18], armR: [-24, 0, 12], foreR: [-20, 0, 0], armL: [-74, 0, 16], foreL: [-84, 0, 0] }, 'i'],
    [1.30, { hips: [-3, -11, -9], spine: [6, -18, 6], chest: [8, -34, 10], head: [-14, 24, -14], armR: [-70, 0, -100], foreR: [-40, 0, 0], armL: [-60, 0, 30], foreL: [-70, 0, 0] }], [1.43, { hips: [7, 13, 13], spine: [16, 16, -12], chest: [26, 24, -14], neck: [-14, 0, 0], head: [-44, -12, 22], armR: [-20, 0, 16], foreR: [-20, 0, 0], armL: [-92, 0, 12], foreL: [-100, 0, 0] }, 'i'], [1.72, { hips: [-2, 4, -6], spine: [10, 6, 4], chest: [16, 8, 4], head: [-10, 0, -8], armR: [-8, 0, -6], armL: [-50, 0, 14], foreL: [-60, 0, 0] }], [2.15, {}]], { ev: [[.56, 'whoosh'], [.66, 'hit']] }),
  sway2: K([[0, {}], [.6, { hips: [0, 6, 7], spine: [0, 0, -5], head: [6, 0, -14] }], [1.3, { hips: [0, -6, -7], spine: [0, 0, 6], head: [4, 0, 14] }], [1.9, { hips: [0, 2, 3] }], [2.4, {}]], { idle: true }),
  listen: K([[0, {}], [.5, { spine: [10, 0, 0], chest: [24, 10, 0], neck: [16, 0, 10], head: [10, 0, 26], armL: [-20, 0, 6], foreL: [-60, 0, 0] }], [1.7, { spine: [12, 0, 0], chest: [27, 12, 0], neck: [18, 0, 12], head: [12, 0, 30], armL: [-24, 0, 6], foreL: [-66, 0, 0] }], [2.3, {}]], { idle: true }),
  /** From where they had put him down: first the rim, then who is in it. */
  rise: K([[0, { root: [0, 0, .45], hips: [-107, 0, 10], spine: [-10, 0, 0], chest: [-14, 0, 8], neck: [-10, 0, 0], head: [-20, 30, 10], armL: [-10, 0, 70], armR: [-10, 0, -60] }], [.34, { root: [0, 0, .45], hips: [-100, 0, -6], spine: [20, 0, 0], chest: [30, 0, 0], head: [20, 0, 0], armL: [-80, 0, 30], armR: [-80, 0, -30] }, 'o'], [.66, { root: [0, 0, .45], hips: [-104, 0, 4], spine: [-4, 0, 0], chest: [0, 0, 0], armL: [-120, 0, 20], armR: [-110, 0, -20] }], [1.06, { root: [0, 0, .1], hips: [-26, 10, 0], spine: [18, 0, 0], chest: [30, 0, 0], head: [10, 0, 0], armL: [-60, 0, 30], armR: [-60, 0, -30] }, 'i'], [1.28, { root: [0, 0, .04], hips: [15, -8, 5], spine: [-8, 0, 0], chest: [-12, 0, 0], head: [-10, 0, 0], armL: [20, 0, 26], armR: [16, 0, -26] }, 'o'], [1.52, { hips: [-8, 4, -4], spine: [6, 0, 0], chest: [8, 0, 0], armL: [-14, 0, 10], armR: [-10, 0, -10] }], [1.9, {}]], { full: true, ev: [[1.12, 'thud']] }),
  /** Struck from before: back on to the heel of the rim, a moment there, arms going; then the floor. It rings until somebody holds it. */
  dieB: K([[0, {}], [.14, { hips: [-20, 0, 0], spine: [-10, 0, 0], chest: [-20, 0, 0], head: [-26, 0, 0], armL: [-60, 0, 60], armR: [-50, 0, -60] }, 'o'], [.46, { root: [0, 0, .12], hips: [-38, 8, 0], spine: [14, 0, 0], chest: [22, 0, 0], head: [10, 0, 0], armL: [-120, 0, 40], armR: [-110, 0, -44] }], [.80, { root: [0, 0, .5], hips: [-108, 14, 0], spine: [-14, 0, 0], chest: [-22, 6, 0], neck: [-16, 0, 0], head: [-30, 0, 0], armL: [-150, 0, 40], armR: [-140, 0, -40] }, 'i'], [.94, { root: [0, 0, .5], hips: [-99, 16, 0], spine: [-6, 0, 0], chest: [-12, 6, 0], head: [-14, 0, 6], armL: [-130, 0, 60], armR: [-120, 0, -60] }, 'o'], [1.10, { root: [.02, 0, .55], hips: [-107, 20, 6], spine: [-10, 0, 0], chest: [-16, 8, 6], neck: [-10, 0, 0], head: [-22, 20, 10], armL: [-140, 0, 80], armR: [-130, 0, -74] }, 'i'], [1.7, { root: [.06, 0, .6], hips: [-107, 26, 13], spine: [-10, 0, 0], chest: [-15, 10, 8], neck: [-12, 0, 0], head: [-24, 34, 14], armL: [-140, 0, 90], armR: [-130, 0, -84] }]], { hold: true, full: true, ev: [[.80, 'boom'], [1.10, 'thud']] }),
  /** From behind: on to the front of the rim and over it. The bell comes to lie on what he had left of ribs. */
  dieF: K([[0, {}], [.14, { hips: [18, 0, 0], spine: [16, 0, 0], chest: [14, 0, 0], head: [-34, 0, 0], armL: [-70, 0, 40], armR: [-60, 0, -40] }, 'o'], [.40, { root: [0, 0, -.1], hips: [44, -6, 0], spine: [-10, 0, 0], chest: [-16, 0, 0], head: [-34, 0, 0], armL: [-130, 0, 30], armR: [-120, 0, -30] }], [.68, { root: [0, 0, -.5], hips: [104, -10, 0], spine: [4, 0, 0], chest: [8, 0, 0], neck: [-14, 0, 0], head: [-20, 20, 0], armL: [-150, 0, 50], armR: [-140, 0, -50] }, 'i'], [.82, { root: [0, 0, -.5], hips: [97, -12, 0], spine: [8, 0, 0], chest: [10, 0, 0], head: [-6, 40, 0], armL: [-120, 0, 70], armR: [-120, 0, -64] }, 'o'], [.98, { root: [0, 0, -.5], hips: [106, -16, -8], spine: [2, 0, 0], chest: [2, 0, 0], head: [-8, 60, 0], armL: [-120, 0, 90], armR: [-110, 0, -80] }, 'i'], [1.6, { root: [-.05, 0, -.6], hips: [106, -22, -14], spine: [2, 0, 0], chest: [2, 0, 0], head: [-6, 64, 0], armL: [-120, 0, 96], armR: [-110, 0, -86] }]], { hold: true, full: true, ev: [[.68, 'boom'], [.98, 'thud']] }),
  /** From the side: round on the rim like a coin, lower and lower, and down. */
  dieS: K([[0, {}], [.16, { hips: [0, 30, 26], spine: [0, 0, 16], chest: [0, 0, 20], head: [0, 0, 24], armL: [0, 0, 80], armR: [0, 0, 20] }, 'o'], [.44, { hips: [26, 120, 22], spine: [-6, 0, -10], chest: [-8, 0, -10], head: [0, 0, -10], armL: [-20, 0, 90], armR: [-20, 0, -80] }, 'l'], [.72, { hips: [10, 230, -40], spine: [0, 0, 10], chest: [0, 0, 14], armL: [-20, 0, 100], armR: [-20, 0, -90] }, 'l'], [.96, { root: [-.35, 0, -.3], hips: [0, 300, -107], spine: [0, 0, -10], chest: [0, 0, -14], neck: [0, 0, -10], head: [0, 20, -16], armL: [-10, 0, 120], armR: [-40, 0, -40] }, 'i'], [1.10, { root: [-.4, 0, -.34], hips: [0, 306, -99], spine: [0, 0, -4], chest: [0, 0, -8], head: [0, 20, -10], armL: [-10, 0, 100], armR: [-30, 0, -50] }, 'o'], [1.26, { root: [-.42, 0, -.36], hips: [0, 312, -107], spine: [0, 0, -8], chest: [0, 0, -12], head: [10, 24, -18], armL: [-10, 0, 110], armR: [-30, 0, -56] }, 'i'], [1.8, { root: [-.45, 0, -.38], hips: [0, 322, -107], spine: [0, 0, -8], chest: [0, 0, -12], head: [12, 30, -20], armL: [-10, 0, 116], armR: [-30, 0, -60] }]], { hold: true, full: true, ev: [[.96, 'boom'], [1.26, 'thud']] }),
};
export const YARD_BEASTS = {
  rung_man: { kind: Rim, R: .62, H: 1.0, step: .47, tip: 11, wander: 0, speed: 1.7, stance: { chest: [5, 0, 0], neck: [6, 0, 0] }, chains: [{ bones: ['rope1', 'rope2', 'rope3'], stiff: 7, grav: 1, drag: 3.2, wind: .5, max: 46 }], idles: ['sway2', 'listen'], gaits: [{ n: 'walk', v: 1.1 }, { n: 'run', v: 1.7 }], clips: { ...rungClips, die: rungClips.dieB }, attacks: ['atk', 'heelrim', 'knell'] },
};
