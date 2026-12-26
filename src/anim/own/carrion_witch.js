import { O3, bent, deed } from './kit.js';

// carrion_witch: bent double, chin up out of the bend, one hand hanging on the crook she has planted beside her, the lantern held low before her feet; one hip is bad, and she never straightens but to curse
const CW = bent(48, { aR: [.70, -.36, .62], fR: [.42, .06, .90], hR: [.12, .99, -.02], aL: [.44, -.66, .62], fL: [.06, -.10, .99], hL: [0, .8, .6] }), cw = deed(CW, 48);
export default {
  stance: { ...CW, hips: [12, 6, 0], spine: [16, 0, 2], chest: [20, -4, 2], neck: [4, 0, -4], head: [-42, 6, -8], kL: [.03, 0, .12], kR: [.02, 0, -.14], root: [-.03, -.17, -.05] },
  runPose: { ...bent(52, { aR: [.50, -.80, -.24], fR: [.30, -.50, .80], hR: [.34, .22, -.91], aL: [.40, -.50, .76], fL: [.04, .06, .99] }) },
  gait: { step: 1.04, carry: { L: [6, 8], R: [6, 8], turn: [13, 9] }, walk: 2.2, lean: 2, runLean: 6, twist: .8, bob: 1.2, weave: .09, sway: 1.5, armSwing: .10, crouch: .14, breathe: 1.5 },
  moves: { idle: ['dead/idle', 'magic/crouch-idle'], walk: { f: 'axe/walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'dead/run', b: 'magic/run-back', l: 'magic/run-left', r: 'magic/run-right' }, keep: { hips: [.8, .6, .4], spine: [.8, .9, .7], chest: [.8, .9, .7], neck: [.8, .9, .7], head: [.7, .8, .6], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.8, .9, .8] }, add: {}, limp: .05, rest: .9 },
  clips: {
    // a rake: the hook goes out over them as far as she reaches, and is hauled in to the hip
    swing1: cw(.58, [[.12, 'whoosh'], [.22, 'cast']], [
      [.13, { hips: [-4, 14, 0], spine: [-6, 8, 0], chest: [-10, 14, 0], neck: [4, -4, 0], head: [10, -10, 0], root: [.02, -.02, .12], kL: [.02, 0, .18], kR: [0, .03, -.04], aR: [.26, .30, .92], fR: [.04, .30, .95], hR: [.04, .66, .75], aL: [.60, -.70, -.40], fL: [.30, -.30, .90], hL: [0, .8, .6] }],
      [.18, { chest: [0, 14, 0], root: [.01, -.08, .10], aR: [.22, .04, .97], fR: [.02, .02, 1], hR: [0, -.12, .99] }, 'i'],
      [.25, { hips: [2, -10, 0], spine: [4, -8, 0], chest: [4, -16, 4], neck: [0, 6, 0], head: [-2, 18, 0], root: [-.02, -.12, -.12], kL: [.02, 0, .12], kR: [0, 0, -.06], aR: [.62, -.56, -.44], fR: [.20, -.16, .97], hR: [.10, -.10, .99], aL: [.40, -.40, .82], fL: [.04, .10, .99] }],
      [.36, { chest: [6, -22, 4], root: [-.03, -.14, -.16], aR: [.66, -.50, -.60], fR: [.26, -.10, .96], hR: [.20, .10, .97] }, 'o']]),
    // the lantern whirled over her head on its ring and out at them
    swing2: cw(.60, [[.10, 'whoosh'], [.24, 'cast']], [
      [.10, { hips: [0, 16, 0], spine: [0, 10, 0], chest: [0, 22, -6], neck: O3, head: [2, -20, 0], root: [.02, -.06, -.06], kL: O3, kR: O3, aL: [.70, -.40, -.60], fL: [.60, -.40, -.68], hL: [.3, .8, .4], aR: [.70, -.50, .50], fR: [.40, .10, .90], hR: [.20, .98, .06] }],
      [.17, { hips: [-6, 4, 0], spine: [-12, 0, 0], chest: [-18, 4, -4], head: [8, -4, 0], root: [.01, .04, -.02], aL: [.52, .84, .06], fL: [.20, .97, .10], hL: [0, .3, -.9] }, 'l'],
      [.25, { hips: [2, -16, 0], spine: [2, -10, 0], chest: [0, -24, 6], neck: O3, head: [0, 26, 0], root: [-.01, -.12, .10], kL: [.02, 0, .10], kR: O3, aL: [.40, .10, .91], fL: [.24, -.06, .97], hL: [0, .8, .6] }, 'l'],
      [.38, { chest: [6, -34, 8], root: [-.02, -.14, .08], aL: [-.20, -.60, .78], fL: [-.40, -.40, .82] }, 'o']]),
    // up on her toes with it, down on her hams: the foot of the crook goes into the ground beside her
    swing3: cw(.76, [[.14, 'whoosh'], [.29, 'cast']], [
      [.17, { hips: [-6, 0, 0], spine: [-14, 0, 0], chest: [-18, -8, 0], neck: [2, 0, 0], head: [14, 6, 0], root: [0, .10, -.02], kL: O3, kR: O3, aR: [.60, .70, .40], fR: [.30, .90, .30], hR: [.26, .96, .04], aL: [.60, -.50, .60], fL: [.30, .10, .95], hL: [0, .8, .6] }],
      [.295, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [2, 8, 0], neck: O3, head: [-6, -8, 0], root: [-.02, -.30, .02], kL: [.05, 0, .06], kR: [.06, 0, -.02], aR: [.70, -.30, .65], fR: [.40, -.56, .72], hR: [.30, .95, .05], aL: [.80, -.10, .58], fL: [.50, .50, .70] }, 'i'],
      [.42, { chest: [6, 10, 0], root: [-.02, -.34, .02], hR: [.36, .93, .10] }],
      [.58, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], head: [-2, 0, 0], root: [-.02, -.14, .01], aR: [.72, -.44, .54], fR: [.42, -.10, .90], hR: [.18, .98, 0], aL: [.56, -.50, .66], fL: [.20, .10, .97] }]]),
    // the curse: down into the rags first, then the back comes up one bone at a time and the head last of all, with the light held over everything
    cast: cw(.84, [[.18, 'roar'], [.33, 'cast']], [
      [.14, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], head: [30, 0, 0], root: [-.02, -.20, -.04], kL: O3, kR: O3, aL: [.10, -.70, .70], fL: [-.40, -.30, .86], hL: [0, .8, .6], aR: [.66, -.60, .46], fR: [.30, -.30, .90], hR: [.10, .99, .04] }],
      [.24, { hips: [-12, 0, 0], spine: [-10, 0, 0], chest: [4, 0, 0], neck: [10, 0, 0], head: [34, 0, 0], root: [-.01, .02, 0], aL: [.40, .10, .90], fL: [.10, .30, .95] }],
      [.35, { hips: [-16, 0, 0], spine: [-24, 0, 0], chest: [-32, 0, 0], neck: [-14, 0, 0], head: [16, 0, 0], root: [0, .15, .06], aL: [.40, .88, .30], fL: [.10, .97, .20], hL: [0, .4, -.9], aR: [.90, .10, .40], fR: [.80, .50, .30], hR: [.30, .95, 0] }],
      [.54, { spine: [-28, 0, 0], chest: [-38, 0, 0], neck: [-20, 0, 0], head: [10, 0, 6], root: [0, .16, .04], aL: [.46, .88, .10], fL: [.20, .98, .06], aR: [.94, .20, .28] }]]),
    // from low behind her, as one empties a bucket
    throw: cw(.54, [[.08, 'whoosh'], [.21, 'throw']], [
      [.11, { hips: [2, -16, 0], spine: [4, -10, 0], chest: [6, -24, -4], neck: [0, 8, 0], head: [-2, 24, 0], root: [-.03, -.12, -.08], kL: O3, kR: O3, aR: [.66, -.64, -.50], fR: [.40, -.50, -.76], hR: [.36, -.20, -.91], aL: [.40, -.40, .82], fL: [.10, .10, .99], hL: [0, .8, .6] }],
      [.215, { hips: [-4, 14, 0], spine: [-8, 8, 0], chest: [-12, 22, 4], neck: O3, head: [8, -18, 0], root: [.02, -.02, .12], kL: [.02, 0, .10], kR: [0, .02, -.02], aR: [.36, -.02, .93], fR: [.16, .40, .90], hR: [.10, .74, .66], aL: [.70, -.60, -.30], fL: [.40, -.20, .88] }],
      [.33, { chest: [-16, 28, 6], root: [.02, .01, .10], aR: [.40, .40, .82], fR: [.10, .86, .50], hR: [.04, .96, -.26] }, 'o']]),
    // she goes to ground behind the slanted crook
    guard: cw(.46, [], [
      [.10, { hips: [2, 10, 0], spine: [2, 6, 0], chest: [4, 12, 0], neck: [2, 0, 0], head: [-2, -16, 8], root: [0, -.24, -.14], kL: [.03, 0, .04], kR: [.03, 0, -.10], aR: [.40, -.44, .80], fR: [-.40, .30, .86], hR: [.66, .74, .10], aL: [.60, -.74, -.20], fL: [.40, -.30, .86], hL: [0, .8, .6] }, 'o'],
      [.29, { chest: [6, 12, 0], root: [0, -.28, -.17], hR: [.72, .68, .12] }]]),
    // back like a cat from water, the light swinging wild
    hurt: cw(.54, [], [
      [.08, { hips: [-6, 12, 0], spine: [-10, 8, 0], chest: [-14, 18, 10], neck: [0, 0, 0], head: [16, 0, 14], root: [.03, -.02, -.18], kL: [0, .05, -.04], kR: [.02, 0, -.12], aL: [.80, .10, .50], fL: [.70, .40, .50], hL: [0, .8, .6], aR: [.60, -.40, .70], fR: [.10, .10, .99], hR: [-.10, .98, .20] }, 'o'],
      [.26, { hips: [4, 4, 0], spine: [6, 2, 0], chest: [8, 6, 2], head: [6, 0, 6], root: [0, -.18, -.18], kL: [0, 0, -.02], aL: [.30, -.70, .64], fL: [-.40, -.10, .90], aR: [.70, -.40, .60], hR: [.04, .99, .10] }]]),
    // or her knees go: a bundle on the ground with a stick in it, and then the stick pulls the bundle up again
    hurt2: cw(.58, [], [
      [.09, { hips: [6, -8, 0], spine: [6, -4, 0], chest: [8, -14, -8], neck: [6, 0, 0], head: [22, 8, -16], root: [.02, -.34, -.10], kL: [.06, 0, .02], kR: [.06, 0, -.10], aR: [.56, .10, .82], fR: [.20, .40, .90], hR: [-.10, .99, .12], aL: [.90, -.30, .30], fL: [.80, -.20, .56], hL: [0, .8, .6] }, 'o'],
      [.24, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [8, -4, 0], head: [16, 0, -4], root: [.02, -.40, -.12], aR: [.50, .24, .84], aL: [.60, -.60, .50], fL: [.20, -.10, .97] }],
      [.40, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-4, 0, 0], neck: O3, head: [2, 0, 0], root: [0, -.12, -.04], kL: O3, kR: O3, aR: [.66, -.20, .72], fR: [.38, .20, .90], hR: [.06, .99, .06] }]]),
    // a heap: the legs go both ways at once, she slides down the crook with the hand still on it, and what is left tips off its hip
    die: cw(2.1, [[1.30, 'fall']], [
      [.12, { hips: [-8, 0, 0], spine: [-14, 0, 0], chest: [-18, -10, -8], neck: O3, head: [20, 10, -10], root: [0, -.02, -.08], kL: O3, kR: O3, aR: [.60, -.20, .76], fR: [.20, .20, .96], hR: [.04, .99, .10], aL: [.80, -.20, .50], fL: [.60, -.10, .80], hL: [0, .8, .6] }, 'o'],
      [.48, { hips: [2, -10, -6], spine: [2, 0, -4], chest: [4, 0, -6], head: [26, 0, -10], root: [-.04, -.52, -.04], kL: [.16, .02, .08], kR: [.16, .02, -.04], aR: [.50, .40, .76], fR: [.20, .60, .77], hR: [.10, .99, .10], aL: [.60, -.70, .30], fL: [.40, -.60, .70] }, 'i'],
      [.80, { hips: [4, -20, -16], spine: [10, 0, -8], chest: [14, 0, -10], neck: [10, 0, 0], head: [34, 0, -14], root: [-.10, -.82, -.10], kL: [.10, .04, .10], kR: [.22, .04, .06], aR: [.60, .70, .40], fR: [.30, .60, .74], hR: [.50, .80, .30] }],
      [1.28, { hips: [-10, -30, -66], spine: [12, 0, -12], chest: [16, 0, -14], neck: [6, 0, -10], head: [30, 0, -10], root: [-.34, -.94, -.12], kL: [-.10, .14, .20], kR: [.16, .03, .20], aR: [.90, .30, .30], fR: [.80, -.10, .60], aL: [.10, -.50, .86], fL: [-.40, -.60, .70] }, 'i'],
      [1.70, { hips: [-10, -30, -80], spine: [14, 0, -10], chest: [22, 0, -10], root: [-.38, -.95, -.12], kL: [-.16, .08, .24], kR: [.12, .02, .24] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};
