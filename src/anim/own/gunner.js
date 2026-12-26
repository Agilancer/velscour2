import { reel, fall, O3, deed } from './kit.js';

// gunner: a man who has done this before breakfast: hip cocked, chest back, one muzzle at the sky and the other already on you; the kick goes through him down to the back heel
const GU = { aR: [.60, -.80, .04], fR: [.08, .46, .88], hR: [.10, .88, .46], aL: [.40, -.88, -.06], fL: [.04, -.30, .95], hL: [.04, -.12, .99] }, gu = deed(GU);
export default {
  stance: { ...GU, hips: [-2, -14, -5], spine: [-2, 4, 4], chest: [-4, 10, 2], head: [2, 4, 0], kL: [.05, 0, .14], kR: [.05, 0, -.08], root: [-.05, -.03, -.03] },
  runPose: { aR: [.46, -.80, -.20], fR: [.16, -.36, .90], hR: [.05, -.30, .95], aL: [.46, -.80, -.20], fL: [.16, -.36, .90], hL: [.05, -.30, .95] },
  gait: { step: 1.04, carry: { L: [12, 8], R: [12, 5], turn: [9, 0] }, walk: 2.2, lean: 0, bob: 1.3, twist: 1.3, sway: .7, armSwing: .16 },
  moves: { idle: ['bow/unarmed-idle1'], walk: { f: 'axe/unarmed-walk-forward', b: 'bow/walk-back', l: 'bow/walk-left', r: 'bow/walk-right' }, keep: { hips: [.8, .3, 0], spine: [.6, .3, 0], chest: [.6, .5, 0], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], arms: 1, fores: 1, hands: 1 } },
  clips: {
    // the right one comes down out of the sky, speaks, and climbs back
    swing1: gu(.48, [[.14, 'cast']], [
      [.07, { hips: [0, 8, 0], spine: [2, 6, 0], chest: [6, 4, 0], neck: O3, head: [2, -8, 0], root: [.05, -.04, .05], kL: O3, kR: O3, aR: [.30, -.30, .90], fR: [0, .66, .75], hR: [0, .80, .60], aL: [.44, -.84, -.24], fL: [.20, -.50, .84], hL: [.10, -.60, .80] }],
      [.145, { hips: [2, 12, 0], spine: [2, 8, 0], chest: [6, 12, 0], head: [2, -18, 0], root: [.06, -.07, .08], aR: [.05, .02, .99], fR: [-.04, .03, .99], hR: [0, .02, 1] }, 'i'],
      [.19, { hips: [-4, 2, 0], spine: [-6, 0, 0], chest: [-8, -8, -4], neck: [4, 0, 0], head: [8, 4, 0], root: [.03, -.10, -.06], kR: [0, 0, -.06], aR: [.22, .22, .94], fR: [.05, .66, .74], hR: [.05, .92, .38], aL: [.56, -.80, -.30], fL: [.30, -.40, .84], hL: [.20, -.50, .84] }, 'o'],
      [.30, { hips: [0, 6, 0], chest: [2, 4, 0], head: [2, -8, 0], root: [.05, -.07, .02], kR: [0, 0, -.06], aR: [.14, -.10, .98], fR: [0, .20, .97], hR: [0, .32, .94] }]]),
    // side on, like a duel at dawn: left arm one long line, the other gun at his heart
    swing2: gu(.50, [[.15, 'cast']], [
      [.08, { hips: [0, -20, 4], spine: [0, -14, 0], chest: [2, -18, 0], neck: [0, 14, 0], head: [2, 22, 0], root: [0, .02, -.02], kL: [-.04, 0, .06], kR: [-.02, 0, -.06], aL: [.80, -.40, .40], fL: [.50, .70, .50], hL: [.30, .90, .20], aR: [.50, -.84, .10], fR: [-.60, .76, .30], hR: [-.10, .98, .10] }],
      [.145, { hips: [0, -30, 4], spine: [0, -18, 0], chest: [0, -26, 0], neck: [0, 22, 0], head: [2, 36, 0], root: [0, .02, .02], aL: [.98, .04, .18], fL: [.98, .05, .16], hL: [.98, .04, .16] }, 'i'],
      [.19, { hips: [-3, -36, 0], spine: [-4, -20, 0], chest: [-4, -34, -6], head: [4, 40, 4], root: [-.02, -.05, -.08], kR: [-.02, 0, -.12], aL: [.92, .34, .20], fL: [.80, .60, .10], hL: [.62, .78, -.05], aR: [.56, -.80, -.20], fR: [-.50, .80, .30], hR: [-.10, .98, -.10] }, 'o'],
      [.33, { hips: [0, -26, 2], spine: [0, -14, 0], chest: [0, -22, 0], head: [2, 30, 0], root: [-.01, -.02, -.02], kR: [-.02, 0, -.10], aL: [.94, -.06, .34], fL: [.86, .16, .48], hL: [.80, .24, .54] }]]),
    // both at once, from the hip; it throws his arms over his head and him half a step back
    swing3: gu(.66, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { hips: [4, 6, 5], spine: [6, 0, -4], chest: [14, 0, -2], neck: [-4, 0, 0], head: [-8, 0, 0], root: [.05, -.16, -.04], kL: [.02, 0, 0], kR: [.02, 0, 0], arms: [.56, -.66, -.50], fores: [.10, .10, .99], hands: [.05, .30, .95] }],
      [.175, { hips: [6, 8, 5], spine: [4, 0, -4], chest: [8, 0, -2], head: [-6, 0, 0], root: [.05, -.24, .14], kL: [.03, 0, .16], kR: [.04, 0, -.04], arms: [.22, -.62, .74], fores: [-.04, .02, .99], hands: [0, .03, 1] }, 'i'],
      [.24, { hips: [-6, 4, 5], spine: [-10, 0, -4], chest: [-16, 0, -2], neck: [6, 0, 0], head: [10, 0, 0], root: [.04, -.12, -.14], kL: [.03, 0, .10], kR: [.04, 0, -.20], arms: [.62, .52, .54], fores: [.30, .92, .10], hands: [.22, .90, -.30] }, 'o'],
      [.40, { hips: [0, 0, 5], spine: [2, 0, -2], chest: [8, 0, 0], neck: O3, head: [-4, 0, 0], root: [.05, -.14, -.12], kL: [.03, 0, .02], kR: [.04, 0, -.18], arms: [.56, -.40, .60], fores: [.16, .60, .78], hands: [.12, .74, .60] }]]),
    // the off gun goes under the wrist that aims: feet planted, both arms one bar of iron
    cast: gu(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [2, 6, 5], spine: [2, 0, -4], chest: [6, -6, -2], neck: O3, head: [4, 0, 0], root: [.05, -.14, -.02], kL: [.06, 0, .06], kR: [.06, 0, -.08], aR: [.34, -.50, .80], fR: [-.30, .60, .74], hR: [-.10, .90, .40], aL: [.36, -.62, .70], fL: [-.40, .40, .82], hL: [-.60, .60, .50] }],
      [.22, { hips: [4, 10, 5], spine: [4, 4, -4], chest: [10, 0, -2], head: [2, -8, 4], root: [.05, -.22, .08], kL: [.06, 0, .12], kR: [.06, 0, -.10], aR: [-.08, .04, .99], fR: [-.14, .06, .98], hR: [-.04, .05, 1], aL: [.06, -.22, .97], fL: [-.42, .10, .90], hL: [-.84, .30, .44] }, 'i'],
      [.29, { hips: [0, 8, 5], spine: [-2, 2, -4], chest: [-2, -4, -2], head: [6, -4, 4], root: [.05, -.20, -.04], aR: [.06, .22, .97], fR: [-.10, .42, .90], hR: [-.04, .60, .80], aL: [.10, -.10, .98], fL: [-.40, .40, .82], hL: [-.80, .50, .30] }, 'o'],
      [.44, { chest: [8, 0, 0], root: [.05, -.16, .02], aR: [.02, -.08, .99], fR: [-.10, .10, .98], hR: [-.03, .16, .98], aL: [.14, -.40, .90], fL: [-.30, .06, .94], hL: [-.60, .20, .70] }]]),
    // under-arm, from the belt, while the other gun keeps them honest
    throw: gu(.54, [[.08, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [4, 16, 4], spine: [6, 10, 0], chest: [12, 18, 0], neck: O3, head: [-4, -24, 0], root: [.02, -.12, -.06], kL: O3, kR: O3, aL: [.52, -.66, -.60], fL: [.30, -.70, -.60], hL: [.20, .20, -.96], aR: [.30, -.70, .60], fR: [-.05, .10, .99], hR: [0, .06, 1] }],
      [.21, { hips: [0, -18, 4], spine: [-2, -10, 0], chest: [-6, -20, 0], head: [2, 26, 0], root: [.04, -.06, .10], kL: [.02, 0, .04], kR: [.02, 0, .16], aL: [.20, .10, .96], fL: [.10, .56, .82], hL: [0, .92, .30], aR: [.44, -.80, .10], fR: [.10, .20, .97], hR: [.05, .20, .97] }, 'i'],
      [.33, { chest: [-8, -26, 0], root: [.04, -.05, .08], kR: [.02, 0, .14], aL: [.30, .46, .84], fL: [.10, .90, .40], hL: [0, .94, -.20] }, 'o']]),
    // barrels crossed under the chin
    guard: gu(.44, [], [
      [.09, { hips: [4, 2, 5], spine: [6, 0, -4], chest: [12, -4, -2], neck: O3, head: [4, 0, 0], root: [.04, -.16, -.10], kL: O3, kR: [.02, 0, -.08], arms: [.24, -.56, .80], fores: [-.74, .36, .56], hands: [-.66, .74, .14] }, 'o'],
      [.27, { chest: [16, -2, -2], root: [.04, -.19, -.13], arms: [.24, -.62, .76], fores: [-.72, .32, .60] }]]),
    // it lands; he folds an inch, spits, and stands up straighter than before
    hurt: gu(.52, [], [
      [.07, { hips: [6, 6, 5], spine: [10, 6, -4], chest: [18, 20, -10], neck: [4, 0, 0], head: [10, -14, -8], root: [.02, -.10, -.10], kL: O3, kR: [.03, 0, -.12], aR: [.30, -.80, .50], fR: [-.70, -.10, .70], hR: [-.50, -.50, .70], aL: [.70, -.60, -.40], fL: [.60, -.30, .50], hL: [.50, -.60, .50] }, 'o'],
      [.20, { spine: [12, 2, -2], chest: [20, 10, -6], head: [14, -6, 0], root: [.02, -.16, -.12] }],
      [.36, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], neck: O3, head: [-8, 0, 0], root: [0, .01, -.04], aR: [.40, -.80, .30], fR: [.06, .30, .94], hR: [.06, .40, .90], aL: [.46, -.86, -.10], fL: [.10, -.40, .90], hL: [.06, -.50, .86] }]]),
    hurt2: reel('bow/react-small-from-front', .04, .80, 1.45),
    // shot: every bullet turns him a little; he bends back over his own heels and goes down on his back, one arm wide
    die: fall('dead/death', .1, 2.9, 1.5, { keys: [[.9, { aL: [.90, -.10, .30], fL: [.90, 0, .30] }], [1.5, { aL: [.96, .10, .10], fL: [.98, .05, .10] }]] }),
  },
};
