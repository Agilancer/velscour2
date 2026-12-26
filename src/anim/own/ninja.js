import { O3, bent, deed, whirl } from './kit.js';

// ninja: a drawn spring, side on: weight far down on the back leg, the sword lying level behind the shoulder with its point at them, the empty-looking hand out in front to measure; every blow is over before it is seen
const NI = bent(26, { aR: [.72, .28, -.58], fR: [-.06, .82, .56], hR: [-.12, .10, .98], aL: [.36, -.50, .80], fL: [.10, .16, .98], hL: [0, .5, .86] }), ni = deed(NI, 26);
export default {
  stance: { ...NI, hips: [10, -40, 0], spine: [8, -8, 0], chest: [8, -14, 0], neck: [-4, 24, 0], head: [-18, 36, 0], kL: [-.02, 0, .30], kR: [.04, 0, -.30], root: [-.05, -.26, -.10] },
  runPose: { ...bent(86, { aR: [.44, -.20, -.88], fR: [.34, -.16, -.93], hR: [.22, .06, -.97], aL: [.40, -.56, -.72], fL: [.30, -.20, -.93], hL: [0, .2, -.98] }), spine: [18, 0, 0], chest: [26, 14, 0], neck: [-14, -10, 0], head: [-34, -20, 0] },
  gait: { carry: { L: [8, 9], R: [7, 8], turn: [7, 0] }, walk: 1.8, runAt: 4.2, lean: 6, runLean: 20, bob: .3, twist: .5, crouch: .22, runCrouch: .18, armSwing: .04, weave: 0 },
  moves: { idle: ['magic/crouch-idle'], walk: { f: '~magic/crouch-walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'sword/run' }, keep: { hips: [.9, .4, .2], spine: [.9, .95, .8], chest: [.9, 1, .9], neck: [.9, .9, .8], head: [.9, .9, .8], root: [.9, .3, .3], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, .9, 1], right: [1, .9, 1] }, add: {}, rest: .5 },
  clips: {
    // drawn from the left hip as if out of a sheath, up and through, one long step past them
    swing1: ni(.42, [[.05, 'whoosh'], [.13, 'hit']], [
      [.07, { hips: [4, 34, 0], spine: [2, 10, 0], chest: [6, 26, 0], neck: [0, -10, 0], head: [-6, -50, 0], root: [.02, -.06, .04], kL: O3, kR: [0, .04, .16], aR: [-.30, -.66, .68], fR: [-.86, -.30, .40], hR: [-.60, -.30, -.74], aL: [.50, -.80, .20], fL: [-.10, -.10, .99], hL: [0, .5, .86] }],
      [.135, { hips: [2, 24, 0], spine: [2, 2, 0], chest: [2, 4, 0], neck: O3, head: [-4, -20, 0], root: [.02, -.08, .26], kL: O3, kR: [-.04, 0, .82], aR: [.30, -.10, .95], fR: [.20, .10, .97], hR: [.10, .20, .97], aL: [.70, -.50, -.50], fL: [.50, -.30, -.80] }, 'i'],
      [.20, { hips: [0, 10, 0], spine: [0, -6, 0], chest: [-4, -16, 0], head: [-2, 10, 0], root: [.02, -.10, .32], aR: [.84, .40, .36], fR: [.80, .54, .24], hR: [.70, .70, -.10], aL: [.80, -.40, -.44] }, 'o'],
      [.30, { hips: [2, 4, 0], chest: [0, -4, 0], head: O3, root: [0, -.04, .12], kR: [0, .08, .30], aR: [.86, .20, 0], fR: [.50, .70, .50], hR: [.20, .40, .89], aL: [.56, -.60, .56], fL: [.30, 0, .95] }]]),
    // his back to them for the blink it takes, and the reverse edge comes round with it
    swing2: whirl('sword/attack2', .16, .60, .98, 2.3, 1.7, { keys: [[.04, { aR: [.10, -.30, .95], fR: [-.70, .10, .70], hR: [-.60, -.10, .80] }], [.10, { aR: [.70, -.10, .70], fR: [.60, 0, .80], hR: [.80, 0, .60], aL: [.60, -.50, -.60], fL: [.40, -.40, -.80] }], [.195, { aR: [.80, .02, .60], fR: [.86, .04, .50], hR: [.80, .06, .60], aL: [.70, -.40, -.60], fL: [.50, -.30, -.80] }, 'i'], [.32, { aR: [.90, .10, -.30], fR: [.90, .30, -.20], hR: [.76, .60, -.20], aL: [.40, -.40, .82], fL: [.10, .20, .97] }]] }),
    // under everything: down to one hand, the blade a hand's breadth over the stones
    swing3: ni(.46, [[.06, 'whoosh'], [.15, 'hit']], [
      [.08, { hips: [12, -10, 0], spine: [10, -8, 0], chest: [12, -18, 0], neck: O3, head: [-26, 24, 0], root: [-.04, -.26, -.04], kL: [.02, 0, -.04], kR: [.14, 0, -.06], aR: [.80, -.40, -.46], fR: [.80, -.20, -.56], hR: [.80, -.10, -.60], aL: [.20, -.90, .40], fL: [0, -.94, .34], hL: [0, -.3, .95] }],
      [.155, { hips: [14, 40, 0], spine: [10, 10, 0], chest: [14, 26, 0], neck: O3, head: [-30, -48, 0], root: [.02, -.36, .12], kL: [.02, 0, .02], kR: [.30, 0, .30], aR: [.30, -.40, .86], fR: [.14, -.20, .97], hR: [.10, -.06, .99], aL: [.40, -.90, .20], fL: [.10, -.98, .10] }, 'i'],
      [.23, { hips: [12, 58, 0], chest: [10, 40, 0], head: [-26, -74, 0], root: [.04, -.34, .14], aR: [-.40, -.30, .86], fR: [-.70, 0, .70], hR: [-.90, .14, .40] }, 'o'],
      [.33, { hips: [4, 20, 0], spine: [2, 4, 0], chest: [2, 10, 0], head: [-6, -26, 0], root: [0, -.12, .06], kL: O3, kR: [.06, .04, .12], aR: [.30, -.20, .93], fR: [0, .60, .80], hR: [-.30, .50, .80], aL: [.44, -.66, .60], fL: [.20, -.20, .96] }]]),
    // two fingers up before the lips, the sword gone behind the back: then the hand opens and it is done
    cast: ni(.50, [[.07, 'whoosh'], [.19, 'cast']], [
      [.10, { hips: [-6, 26, 0], spine: [-6, 8, 0], chest: [-8, 14, 0], neck: O3, head: [16, -36, 0], root: [.02, .14, .04], kL: [0, 0, -.16], kR: [0, 0, .20], aL: [.30, -.60, .74], fL: [-.56, .80, .26], hL: [-.2, .5, -.84], aR: [.60, -.70, -.40], fR: [.40, -.40, -.82], hR: [.30, .20, -.93], fingL: [0, 0, -10] }],
      [.20, { hips: [4, 20, 0], spine: [2, 0, 0], chest: [4, -4, 0], head: [2, -12, 0], root: [0, -.06, .10], kL: [0, 0, 0], kR: [.02, 0, .06], aL: [.26, 0, .96], fL: [.16, .16, .97], hL: [0, .98, -.2], aR: [.70, -.40, -.60], fR: [.60, .10, -.80], hR: [.40, .40, -.80] }, 'i'],
      [.32, { chest: [4, -10, 0], root: [0, -.08, .12], aL: [.34, .06, .94], fL: [.28, .20, .94] }, 'o']]),
    // off the left hip and flat, the arm unrolling like a whip
    throw: ni(.40, [[.05, 'whoosh'], [.14, 'throw']], [
      [.07, { hips: [2, -10, 0], spine: [2, -8, 0], chest: [6, -22, 0], neck: O3, head: [0, 40, 0], root: [-.02, -.04, -.06], kL: O3, kR: O3, aL: [-.20, -.44, .87], fL: [-.90, .20, .36], hL: [-.4, .8, -.4], aR: [.76, .10, -.60], fR: [.20, .70, .66], hR: [.10, .30, .95] }],
      [.145, { hips: [0, 22, 0], spine: [0, 6, 0], chest: [0, 14, 0], head: [0, -30, 0], root: [.01, -.05, .10], kL: [0, 0, .08], kR: O3, aL: [.40, -.04, .91], fL: [.44, .06, .90], hL: [.2, .95, .2], aR: [.70, -.30, -.60], fR: [.40, .20, -.86], hR: [.30, .50, -.80] }, 'i'],
      [.22, { hips: [0, 28, 0], chest: [0, 26, 0], head: [0, -46, 0], root: [.01, -.05, .10], aL: [.88, .06, .46], fL: [.90, .10, .40], hL: [.3, .9, -.3] }, 'o']]),
    // the blade hung over the back of the arm, point down: let it slide off
    guard: ni(.42, [], [
      [.07, { hips: [0, 20, 0], spine: [0, 4, 0], chest: [2, 8, 0], neck: O3, head: [2, -26, 0], root: [.02, -.06, -.14], kL: O3, kR: [0, 0, -.06], aR: [.40, .34, .84], fR: [-.60, .56, .56], hR: [-.60, -.70, .40], aL: [.30, -.70, .64], fL: [-.40, .10, .90], hL: [0, .5, .86] }, 'o'],
      [.25, { chest: [6, 10, 0], root: [.02, -.10, -.18], hR: [-.50, -.80, .30] }]]),
    // struck, he goes with it: a skip back on the front foot, one hand to the ground
    hurt: ni(.44, [], [
      [.07, { hips: [4, 10, 6], spine: [8, 6, 6], chest: [12, 10, 8], neck: O3, head: [4, -10, 10], root: [.02, .02, -.20], kL: [0, .10, -.12], kR: [0, .04, -.14], aR: [.80, -.20, -.40], fR: [.60, .30, .74], hR: [.40, .50, .76], aL: [.40, -.80, .30], fL: [.10, -.80, .60], hL: [0, 0, 1] }, 'o'],
      [.20, { hips: [12, 4, 0], spine: [12, 0, 0], chest: [14, 0, 0], head: [-16, 0, 0], root: [-.02, -.24, -.24], kL: [.02, 0, -.06], kR: [.04, 0, -.16], aL: [.30, -.94, .20], fL: [.06, -.98, .16] }]]),
    // or turned half about by it, the front knee on the stones, the blade already between them again
    hurt2: ni(.48, [], [
      [.08, { hips: [6, 44, -6], spine: [8, 10, -6], chest: [6, 22, -10], neck: O3, head: [0, -40, -8], root: [.04, -.06, -.14], kL: [.02, 0, -.10], kR: [.02, .06, -.06], aR: [.30, -.50, .80], fR: [-.50, -.30, .80], hR: [-.60, -.50, .60], aL: [.80, -.30, -.50], fL: [.60, -.30, -.70], hL: [0, .5, .86] }, 'o'],
      [.22, { hips: [10, 30, 0], spine: [8, 6, 0], chest: [8, 14, 0], head: [-14, -34, 0], root: [.02, -.34, -.10], kL: [0, 0, -.12], kR: [.02, .05, -.20], aR: [.34, -.20, .92], fR: [-.40, .40, .82], hR: [-.70, .64, .30], aL: [.60, -.80, .10], fL: [.20, -.90, .30] }],
      [.32, { chest: [6, 8, 0], root: [.01, -.28, -.06] }]]),
    // no cry and no stagger: a knee, a hand, the shoulder, and he is lying on his side as if he had been laid there
    die: ni(1.9, [[1.16, 'fall']], [
      [.12, { hips: [6, 20, 0], spine: [8, 6, 0], chest: [10, 10, 0], neck: O3, head: [10, -20, 0], root: [.02, -.10, 0], kL: [0, 0, -.12], kR: O3, aR: [.60, -.60, .50], fR: [.20, -.10, .97], hR: [.20, .10, .97], aL: [.10, -.70, .70], fL: [-.80, 0, .60], hL: [0, .5, .86] }, 'o'],
      [.42, { hips: [2, 30, 0], spine: [6, 6, 0], chest: [8, 10, 0], head: [0, -24, 0], root: [.02, -.34, .02], kL: [0, 0, -.06], kR: [.04, .06, .04], aR: [.50, -.80, .30], fR: [.20, -.60, .76], hR: [.30, -.40, .86] }, 'i'],
      [.70, { hips: [30, 20, 14], spine: [16, 0, 6], chest: [18, -6, 10], head: [20, -10, 6], root: [.12, -.42, .06], kL: [0, 0, -.14], kR: [.04, .06, .04], aL: [.44, -.60, .66], fL: [.20, -.90, .40], hL: [0, .2, .98], aR: [.60, -.50, .60], fR: [.30, -.70, .64] }],
      [1.14, { hips: [-10, 20, 62], spine: [6, 0, 10], chest: [6, 0, 10], neck: O3, head: [4, -6, 8], root: [.36, -.66, .04], kL: [-.02, .06, -.16], kR: [.02, .16, -.04], aL: [.80, .60, .10], fL: [.60, .60, .50], aR: [.10, -.50, .86], fR: [-.20, -.70, .70] }, 'i'],
      [1.45, { hips: [-10, 20, 80], root: [.40, -.68, .04] }, 'o']], { fade: .1, hold: true, full: true }),
  },
};
