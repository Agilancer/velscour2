import { reel, O3, deed } from './kit.js';

// monk: a post driven into the ground: heels under him, back like a wall, the staff laid along the arm behind his shoulder and one open palm before his belly; he moves only when it hurts somebody
const MO = { aR: [.42, -.90, -.10], fR: [.44, -.74, -.50], hR: [.24, .93, -.28], aL: [.58, -.81, .04], fL: [.26, -.16, .95], hL: [0, .8, .6] }, mo = deed(MO);
export default {
  stance: { ...MO, hips: [0, -8, 0], spine: [-1, 0, 0], chest: [-3, 4, 0], neck: O3, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] },
  runPose: { aR: [.40, -.88, -.24], fR: [.36, -.60, -.70], hR: [.16, .60, -.78], aL: [.44, -.86, .26], fL: [.10, -.20, .97], chest: [0, 0, 0] },
  gait: { step: 1.03, carry: { L: [7, 8], R: [9, 8], turn: [13, 0] }, walk: 2.2, lean: 0, runLean: 5, bob: .5, twist: .4, weave: 0, sway: .3, armSwing: .03, breathe: .8, breath: 5.4 },
  moves: { idle: ['plain/idle4', 'plain/idle'], walk: { f: 'sword/walk', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.9, 0, 0], spine: [.9, .8, .5], chest: [.9, .9, .6], neck: [.9, .8, .6], head: [.9, .8, .5], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, 1, .9], right: 1 }, add: {}, rest: .6 },
  clips: {
    // the broom: the staff comes round at the height of their knees with the whole of him sitting under it
    swing1: mo(.56, [[.10, 'whoosh'], [.19, 'hit']], [
      [.10, { hips: [4, -24, 0], spine: [4, -14, 0], chest: [6, -28, 0], neck: [0, 10, 0], head: [-6, 40, 0], root: [-.06, -.18, -.06], kL: [.05, 0, .06], kR: [.12, 0, -.08], aR: [.80, -.40, -.44], fR: [.76, -.30, -.56], hR: [.76, .02, -.64], aL: [.62, -.70, .34], fL: [.30, -.30, .90], hL: [0, .8, .6] }],
      [.195, { hips: [4, 12, 0], spine: [6, 8, 0], chest: [12, 20, 0], neck: [0, -4, 0], head: [-14, -12, 0], root: [.05, -.34, .10], kL: [.10, 0, .20], kR: [.10, 0, -.10], aR: [.20, -.56, .80], fR: [.10, -.24, .96], hR: [.10, -.10, .99], aL: [.90, -.10, -.40], fL: [.80, .10, -.50] }, 'i'],
      [.30, { hips: [2, 18, 0], spine: [4, 10, 0], chest: [8, 26, 0], head: [-10, -28, 0], root: [.07, -.31, .10], aR: [-.30, -.50, .82], fR: [-.60, -.10, .78], hR: [-.88, .16, .44], aL: [.92, .10, -.30] }, 'o'],
      [.42, { hips: [0, 6, 0], spine: [0, 4, 0], chest: [0, 10, 0], neck: O3, head: [0, -14, 0], root: [.02, -.12, .04], kL: [.04, 0, .10], kR: [.04, 0, -.02], aR: [.20, -.76, .60], fR: [0, .10, .99], hR: [-.40, .90, .10], aL: [.70, -.66, .20], fL: [.30, -.20, .93] }]]),
    // the post: one straight line from the back heel to the butt of the staff, and it stops an inch past them
    swing2: mo(.50, [[.08, 'whoosh'], [.17, 'hit']], [
      [.09, { hips: [2, -18, 0], spine: [0, -10, 0], chest: [0, -26, 0], neck: [0, 10, 0], head: [2, 36, 0], root: [-.02, -.14, -.14], kL: [0, .05, .02], kR: [.02, 0, -.04], aR: [.60, -.50, -.62], fR: [.10, -.10, .99], hR: [0, .04, .99], aL: [.10, -.20, .97], fL: [.10, .20, .97], hL: [0, .9, .3] }],
      [.17, { hips: [4, 16, 0], spine: [4, 8, 0], chest: [6, 22, 0], neck: [0, -8, 0], head: [-6, -26, 0], root: [.02, -.24, .22], kL: [.02, 0, .36], kR: [.03, 0, -.10], aR: [.06, -.10, .99], fR: [0, .02, 1], hR: [0, .10, .99], aL: [.40, -.70, -.60], fL: [.10, -.10, .99] }, 'i'],
      [.27, { hips: [4, 20, 0], chest: [6, 28, 0], head: [-6, -36, 0], root: [.02, -.26, .26], aR: [0, -.04, .99], fR: [-.06, .06, .99], hR: [-.08, .14, .99] }, 'o'],
      [.38, { hips: [0, 0, 0], spine: O3, chest: [0, 0, 0], neck: O3, head: O3, root: [0, -.10, .08], kL: [0, .03, .14], kR: O3, aR: [.40, -.70, .30], fR: [.10, .20, .97], hR: [-.06, .92, .40], aL: [.44, -.80, .10], fL: [0, 0, 1] }]]),
    // the crane: one foot against the breastbone of whoever is nearest, the staff put out behind for a balance, and the foot comes down as the next step
    swing3: mo(.66, [[.12, 'whoosh'], [.23, 'hit']], [
      [.12, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [-4, 0, 0], root: [.07, -.08, .02], kL: O3, kR: [0, .52, .16], aR: [.70, -.40, -.50], fR: [.60, .20, .76], hR: [.40, .90, -.10], aL: [.30, -.50, .80], fL: [-.30, .60, .74], hL: [0, .9, .3] }],
      [.23, { hips: [-22, 8, 0], spine: [-6, 4, 0], chest: [-4, 6, 0], neck: [10, 0, 0], head: [16, -14, 0], root: [.08, -.05, .10], kL: O3, kR: [-.12, 1.0, 1.3], aR: [.90, .10, -.40], fR: [.80, .30, -.50], hR: [.70, .50, -.50], aL: [.80, .10, .50], fL: [.60, .40, .70] }, 'i'],
      [.33, { hips: [-20, 10, 0], root: [.08, -.09, .12], kR: [-.12, .96, 1.26], aR: [.92, .16, -.40], aL: [.84, .16, .40] }, 'o'],
      [.48, { hips: [4, 4, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [-4, -4, 0], root: [.02, -.18, .16], kL: O3, kR: [0, .02, .36], aR: [.60, -.66, .20], fR: [.40, -.10, .90], hR: [.24, .96, .10], aL: [.40, -.60, .66], fL: [0, .20, .97] }]]),
    // both feet planted, the palm pressed slowly outwards: the bell is rung without touching it
    cast: mo(.70, [[.12, 'whoosh'], [.26, 'cast']], [
      [.13, { hips: [2, -10, 0], spine: [2, -4, 0], chest: [4, -12, 0], neck: [4, 0, 0], head: [12, 16, 0], root: [0, -.12, -.06], kL: O3, kR: [.03, 0, -.03], aL: [.30, -.76, .10], fL: [-.20, .80, .56], hL: [0, .6, -.8], aR: [.60, -.76, -.10], fR: [.44, -.40, .80], hR: [.16, .98, .06] }],
      [.27, { hips: [2, 8, 0], spine: [2, 6, 0], chest: [2, 8, 0], neck: O3, head: [-4, -10, 0], root: [.01, -.22, .10], kL: [.03, 0, .18], kR: [.04, 0, -.10], aL: [.24, -.16, .96], fL: [.12, .10, .99], hL: [0, .99, .1], aR: [.80, -.40, -.20], fR: [.70, .20, .60], hR: [.24, .97, 0] }, 'i'],
      [.44, { chest: [2, 12, 0], head: [-6, -14, 0], root: [.01, -.24, .13], aL: [.20, -.08, .98], fL: [.12, .14, .98], aR: [.84, -.30, -.24], fR: [.74, .30, .56] }]]),
    // the edge of the open hand, straight down through the air: what it cuts loose goes on by itself; the staff has not moved
    throw: mo(.48, [[.07, 'whoosh'], [.18, 'throw']], [
      [.10, { hips: [-4, -10, 0], spine: [-4, -6, 0], chest: [-6, -14, 0], neck: O3, head: [2, 20, 0], root: [0, .02, -.04], kL: O3, kR: O3, aL: [.40, .84, .30], fL: [.10, .97, -.10], hL: [0, .2, -.98], aR: [.56, -.80, -.24], fR: [.50, -.66, -.50], hR: [.30, .90, -.30] }, 'o'],
      [.185, { hips: [8, 4, 0], spine: [8, 2, 0], chest: [12, -4, 0], neck: O3, head: [-16, 2, 0], root: [0, -.24, .12], kL: [.03, 0, .22], kR: [.03, 0, -.12], aL: [.34, -.30, .89], fL: [.24, -.24, .94], hL: [0, .97, .2], aR: [.64, -.64, -.40], fR: [.56, -.44, -.70], hR: [.40, .80, -.44] }, 'i'],
      [.30, { chest: [14, -8, 0], root: [0, -.27, .13], aL: [.44, -.56, .70], fL: [.34, -.44, .83] }, 'o']]),
    // the staff stands upright an arm's length off, in both hands' reach, and does not give
    guard: mo(.46, [], [
      [.08, { hips: [2, 12, 0], spine: [0, 6, 0], chest: [0, 14, 0], neck: O3, head: [0, -20, 0], root: [0, -.17, -.05], kL: [.05, 0, .07], kR: [.06, 0, -.08], aR: [.22, -.40, .89], fR: [-.10, .16, .98], hR: [-.30, .95, .06], aL: [.40, -.50, .76], fL: [-.10, .50, .86], hL: [0, .9, .3] }, 'o'],
      [.28, { chest: [2, 16, 0], root: [0, -.20, -.08], hR: [-.36, .93, .04] }]]),
    // he rides it: the shoulders go, the feet do not
    hurt: mo(.48, [], [
      [.07, { hips: [-2, -10, 4], spine: [-6, -10, 6], chest: [-10, -24, 10], neck: [0, 4, 4], head: [-6, 10, 10], root: [.05, -.12, -.10], kL: O3, kR: O3, aR: [.70, -.66, -.20], fR: [.60, -.60, .50], hR: [.30, .93, -.10], aL: [.60, -.70, .40], fL: [.40, .10, .90], hL: [0, .8, .6] }, 'o'],
      [.22, { hips: [2, 4, 0], spine: [2, 4, 0], chest: [6, 8, -2], neck: O3, head: [4, -4, 0], root: [.01, -.18, -.04] }]]),
    hurt2: reel('~axe/react-large-gut', .06, .98, 1.55),
    // he sits down to it: legs folded, the back stays straight for one breath more, then the forehead goes to the ground and he tips off it
    die: mo(2.2, [[1.52, 'fall']], [
      [.14, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], neck: O3, head: [14, 0, 0], root: [0, -.16, -.04], kL: O3, kR: O3, aR: [.40, -.80, .40], fR: [-.30, -.20, .93], hR: [0, .94, .30], aL: [.30, -.70, .64], fL: [-.50, .30, .80], hL: [0, .8, .6] }, 'o'],
      [.54, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [0, 0, 0], head: [6, 0, 0], root: [0, -.84, -.10], kL: [.12, .10, .18], kR: [.14, .10, .22], aR: [.60, -.76, .20], fR: [.20, -.40, .90], hR: [.10, .98, .10], aL: [.50, -.80, .30], fL: [-.20, -.20, .96] }],
      [.88, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [10, 0, 0], root: [0, -.86, -.10], aR: [.50, -.84, .20], fR: [0, -.40, .92], hR: [0, .90, .40] }],
      [1.20, { hips: [30, 0, 0], spine: [22, 0, 0], chest: [22, 0, 0], neck: [10, 0, 0], head: [20, 0, 0], root: [0, -.86, -.06], aR: [.40, -.30, .86], fR: [.10, -.50, .86], aL: [.40, -.40, .82], fL: [0, -.60, .80] }, 'i'],
      [1.50, { hips: [20, -20, -60], spine: [20, 0, -10], chest: [20, 0, -10], head: [18, 0, -6], root: [-.24, -.93, -.04], kL: [-.06, .16, .22], kR: [.14, .04, .24], aR: [.80, .20, .50], fR: [.40, .10, .90], aL: [.10, -.40, .90], fL: [-.40, -.40, .80] }, 'i'],
      [1.85, { hips: [16, -20, -80], spine: [18, 0, -8], root: [-.30, -.95, -.04], kL: [-.12, .08, .24], kR: [.10, .02, .26] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};
