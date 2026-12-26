import { cut, O3, deed } from './kit.js';

// vampire: one black column with the heels together: he stands as people stand who have been painted; the foil hangs from two fingers, the cup is carried as if there were guests; to strike costs him an arm, never his posture
const VA = { aR: [.40, -.90, .10], fR: [.32, -.86, .40], hR: [.30, -.56, .77], aL: [.70, -.71, 0], fL: [.56, .20, .80], hL: [0, .98, .2] }, va = deed(VA);
export default {
  stance: { ...VA, hips: [-1, -26, 0], spine: [-3, 0, 0], chest: [-5, 2, 0], neck: [2, 10, 0], head: [6, 16, -3], kL: [-.06, 0, .08], kR: [-.05, 0, -.04], root: [0, .02, 0] },
  runPose: { aR: [.44, -.84, -.32], fR: [.34, -.72, -.60], hR: [.24, -.30, -.92], aL: [.66, -.70, .30], fL: [.44, .34, .83], chest: [2, 0, 0], head: [-2, 0, 0] },
  gait: { carry: { L: [5, 6], R: [9, 12], turn: [12, 8] }, walk: 2.2, lean: -3, runLean: 9, bob: .4, twist: .4, weave: 0, sway: .4, armSwing: .05, breathe: .2, breath: 6 },
  moves: { idle: ['plain/idle2'], walk: { f: 'magic/walk-forward', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, run: { f: 'magic/run-forward' }, keep: { hips: [.9, 0, 0], spine: [1, .8, .5], chest: [1, .9, .6], neck: [1, .8, .6], head: [1, .8, .6], root: [1, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, 1, .95], right: 1 }, add: {}, rest: .4 },
  clips: {
    // the lunge of the schools: the arm first, the foot after it, the cup thrown up behind for a counterweight and not a drop lost
    swing1: va(.54, [[.07, 'whoosh'], [.17, 'hit']], [
      [.08, { hips: [0, -8, 0], spine: [0, -4, 0], chest: [0, -4, 0], neck: O3, head: [0, 14, 0], root: [0, -.06, -.04], kL: O3, kR: [0, .08, .10], aR: [.40, -.40, .82], fR: [.04, .20, .98], hR: [0, .10, .99], aL: [.70, -.40, -.60], fL: [.30, .80, -.50], hL: [0, .98, .2] }],
      [.17, { hips: [4, 40, 0], spine: [4, 10, 0], chest: [6, 18, 0], neck: [-2, -16, 0], head: [-6, -44, 0], root: [-.02, -.27, .30], kL: [.10, 0, -.36], kR: [.08, 0, .62], aR: [.26, .02, .97], fR: [.10, .02, .99], hR: [.04, .02, 1], aL: [.64, .36, -.68], fL: [.30, .86, -.40] }, 'i'],
      [.27, { hips: [4, 42, 0], chest: [6, 24, 0], head: [-6, -52, 0], root: [-.02, -.30, .34], aR: [.22, .06, .97], hR: [.02, .06, 1] }, 'o'],
      [.40, { hips: [0, 10, 0], spine: O3, chest: [0, 4, 0], neck: O3, head: [0, -10, 0], root: [0, -.08, .10], kL: [.02, 0, -.04], kR: [.02, .05, .20], aR: [.40, -.50, .76], fR: [.20, .10, .97], hR: [.10, .60, .79], aL: [.70, -.50, -.10], fL: [.40, .60, .69] }]]),
    // two turns of the wrist across a face, standing perfectly still; that they are cut they find out later
    swing2: va(.46, [[.05, 'whoosh'], [.14, 'hit']], [
      [.06, { hips: [0, 14, 0], spine: [0, 4, 0], chest: [0, 12, 0], neck: O3, head: [2, -16, -4], root: [0, .02, .02], kL: O3, kR: O3, aR: [.10, -.30, .95], fR: [-.60, .60, .54], hR: [-.90, .40, .10], aL: [.76, -.64, -.10], fL: [.60, .20, .77], hL: [0, .98, .2] }],
      [.14, { hips: [0, 4, 0], spine: [0, 0, 0], chest: [-2, -4, 0], head: [2, 8, 4], root: [0, 0, .13], kL: O3, kR: [.02, 0, .24], aR: [.40, -.12, .91], fR: [.34, .10, .94], hR: [.16, -.02, .99] }, 'l'],
      [.18, { chest: [-3, -12, 0], aR: [.66, 0, .75], fR: [.76, .20, .62], hR: [.94, -.20, .30] }, 'o'],
      [.25, { chest: [-3, -6, 0], head: [6, 6, 6], aR: [.50, -.20, .84], fR: [.40, .56, .72], hR: [.10, .99, .06] }],
      [.34, { chest: [-3, -10, 0], head: [6, 8, 6], root: [0, .02, .05], aR: [.60, -.50, .60], fR: [.60, -.30, .74], hR: [.70, -.60, .40] }, 'i']]),
    // a waltz step: once about on the heel, the coat a hand behind him, and the foil comes out of it level
    swing3: cut('gyre', { at: .24, wind: 1.2, after: 1.5, as: 'hit', fade: .08, keys: [[.05, { aR: [.20, -.60, .76], fR: [-.60, .20, .76], hR: [-.70, .40, .50], aL: [.70, -.60, .30], fL: [.40, .60, .69] }], [.16, { aR: [.60, -.20, .76], fR: [.40, 0, .90], hR: [.70, .02, .70], aL: [.86, -.10, .40], fL: [.60, .70, .30] }], [.245, { aR: [.70, .02, .70], fR: [.76, .04, .64], hR: [.80, .02, .60], aL: [.90, .10, -.30], fL: [.60, .80, 0] }, 'i'], [.42, { aR: [.86, -.10, .10], fR: [.80, -.30, .40], hR: [.70, -.40, .56], aL: [.76, -.56, .10], fL: [.40, .50, .77], chest: [-4, 0, 0], head: [-2, 0, 0] }]] }),
    // your health: the cup goes out and up to them at the length of the arm, the foil makes its little bow behind
    cast: va(.66, [[.08, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [0, 14, 0], spine: [2, 4, 0], chest: [6, 10, 0], neck: O3, head: [14, -14, -6], root: [0, -.03, -.04], kL: O3, kR: O3, aL: [.40, -.70, .56], fL: [-.30, .30, .90], hL: [0, .98, .2], aR: [.60, -.76, -.10], fR: [.40, -.60, .66], hR: [.30, -.40, .86] }],
      [.23, { hips: [-2, -6, 0], spine: [-4, -4, 0], chest: [-6, -10, 0], neck: O3, head: [-4, 16, 4], root: [0, .05, .08], kL: [0, 0, .16], kR: O3, aL: [.40, .10, .91], fL: [.24, .30, .92], aR: [.70, -.50, -.50], fR: [.66, -.50, -.56], hR: [.60, -.44, -.66] }, 'i'],
      [.40, { chest: [-8, -16, 0], head: [-6, 22, 6], root: [0, .05, .08], aL: [.44, .30, .85], fL: [.30, .44, .85], aR: [.76, -.40, -.50], fR: [.74, -.40, -.54] }, 'o']]),
    // what is left in the cup, over them, from the elbow
    throw: va(.50, [[.07, 'whoosh'], [.18, 'throw']], [
      [.10, { hips: [0, -10, 0], spine: [0, -4, 0], chest: [2, -20, 0], neck: O3, head: [2, 30, 0], root: [0, -.03, -.03], kL: O3, kR: O3, aL: [-.06, -.56, .83], fL: [-.86, .20, .46], hL: [0, .98, .2], aR: [.56, -.80, -.20], fR: [.40, -.80, .40], hR: [.30, -.50, .80] }],
      [.185, { hips: [0, 12, 0], spine: [0, 4, 0], chest: [-2, 12, 0], neck: O3, head: [0, -20, 0], root: [0, 0, .08], kL: [0, 0, .14], kR: O3, aL: [.44, -.16, .88], fL: [.46, .06, .88], hL: [.2, .6, .76] }, 'i'],
      [.28, { chest: [-2, 22, 0], head: [0, -28, 0], aL: [.86, 0, .50], fL: [.90, .06, .42], hL: [.8, .5, .2] }, 'o']]),
    // a beat aside with the strong of the blade, the head drawn back from the noise
    guard: va(.44, [], [
      [.07, { hips: [-2, 6, 0], spine: [-4, 2, 0], chest: [-6, 4, 0], neck: O3, head: [2, -6, -8], root: [0, -.02, -.10], kL: O3, kR: [0, 0, -.10], aR: [.40, -.46, .79], fR: [-.10, .30, .94], hR: [-.30, .90, .30], aL: [.80, -.56, -.20], fL: [.60, .40, .69], hL: [0, .98, .2] }, 'o'],
      [.16, { hR: [.40, .86, .30], fR: [.20, .24, .95], chest: [-6, -4, 0], root: [0, -.03, -.12] }], [.27, { hR: [.50, .80, .30], root: [0, -.03, -.13] }]]),
    // more insulted than hurt: the sword hand to the side, and a look at what it brings away
    hurt: va(.54, [], [
      [.07, { hips: [4, 10, 0], spine: [6, 4, -6], chest: [8, 10, -8], neck: O3, head: [8, 14, -12], root: [-.03, -.06, -.12], kL: [0, 0, -.06], kR: [0, 0, -.14], aR: [.40, -.80, .40], fR: [-.70, .10, .70], hR: [.40, -.80, .40], aL: [.86, -.20, .30], fL: [.60, .50, .60], hL: [0, .98, .2] }, 'o'],
      [.26, { hips: [0, 4, 0], spine: [0, 0, -2], chest: [2, 4, -2], head: [22, -14, -4], root: [-.02, -.03, -.12], fR: [-.60, .20, .77], aL: [.70, -.60, .20], fL: [.40, .40, .82] }]]),
    // the other cheek: the face goes round with the blow, the cup out to the end of the arm to save it, and the face comes back
    hurt2: va(.54, [], [
      [.08, { hips: [-4, -12, 4], spine: [-6, -8, 6], chest: [-10, -18, 8], neck: [0, -14, 8], head: [-8, -36, 12], root: [.06, -.05, -.14], kL: [.06, 0, -.10], kR: [0, .05, -.04], aL: [.92, .20, .30], fL: [.86, .40, .30], hL: [.2, .95, 0], aR: [.70, -.66, -.30], fR: [.60, -.60, -.50], hR: [.50, -.60, -.60] }, 'o'],
      [.25, { hips: [0, -6, 0], spine: [2, -4, 2], chest: [4, -10, 2], neck: O3, head: [8, -20, 4], root: [.04, -.08, -.15], kR: [0, 0, -.10], aL: [.86, -.30, .40], fL: [.70, .30, .60], aR: [.60, -.80, -.10] }],
      [.38, { chest: [0, -2, 0], head: [-6, 4, 0], root: [.02, -.01, -.08] }]]),
    // the proudest fall of all: the cup is brought to the heart, one knee, the head the last thing to be lowered
    die: va(2.2, [[1.50, 'fall']], [
      [.14, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-10, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, .02, -.04], kL: O3, kR: O3, aR: [.80, -.50, .10], fR: [.60, -.70, .30], hR: [.50, -.70, .40], aL: [.36, -.92, .10], fL: [-.76, -.10, .64], hL: [0, .98, .2] }, 'o'],
      [.56, { hips: [0, 20, 0], spine: [0, 0, 0], chest: [-2, 0, 0], head: [-6, -10, 0], root: [0, -.46, .02], kL: [.06, 0, .30], kR: [.04, .06, -.30], aR: [.66, -.70, .20], fR: [.40, -.80, .40], hR: [.40, -.30, .86] }],
      [.92, { hips: [2, 20, 0], spine: [4, 0, 0], chest: [6, 0, 0], head: [14, -10, 0], root: [0, -.48, 0] }],
      [1.16, { hips: [8, 20, -24], spine: [8, 0, -8], chest: [8, 0, -10], head: [16, -8, -10], root: [-.14, -.56, 0], kL: [.06, 0, .24], kR: [.02, .04, -.30], aR: [.80, -.50, .30], fR: [.60, -.76, .20] }, 'i'],
      [1.50, { hips: [-4, 10, -74], spine: [0, 0, -8], chest: [2, 0, -8], neck: O3, head: [10, 0, -12], root: [-.38, -.92, 0], kL: [-.20, .14, .10], kR: [-.10, .04, -.10], aR: [.70, .70, .20], fR: [.60, .76, .20] }, 'i'],
      [1.85, { hips: [-4, 10, -82], root: [-.40, -.94, 0] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};
