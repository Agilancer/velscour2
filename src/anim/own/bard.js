import { reel, fall, O3, deed } from './kit.js';

// bard: he plays to the back row: hip out, head up and on one side, never still between two beats; the whole man is the instrument, the lute only makes it loud
const BA = { aR: [.60, -.76, .10], fR: [-.64, -.14, .75], hR: [-.70, -.10, .70], aL: [.50, -.70, .50], fL: [.20, .50, .80], hL: [0, .8, .6] }, ba = deed(BA);
export default {
  stance: { ...BA, hips: [-2, 10, 7], spine: [-4, -4, -6], chest: [-4, -8, -3], neck: [-2, -4, 4], head: [2, -8, 8], kL: [.01, 0, -.04], kR: [.07, 0, .14], root: [.06, -.01, 0] },
  gait: { step: 1.02, carry: { L: [3, 3], R: [5, 5], turn: [13, 0] }, walk: 2.1, lean: -2, runLean: 8, bob: 1.9, twist: 1.5, weave: .07, sway: 2.2, breath: 2.6, breathe: .8 },
  moves: { idle: ['plain/idle3'], walk: { f: 'plain/walking', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.8, 0, 0], spine: [.9, .4, .3], chest: [1, .7, .5], neck: [.9, .6, .4], head: [.8, .6, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: 1, right: 1 }, add: {}, rest: 1.3 },
  clips: {
    // the chord: the foot comes up, the arm goes over, and both come down on the beat; the neck of the lute jumps
    swing1: ba(.54, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { hips: [-4, -8, 0], spine: [-6, -6, 0], chest: [-8, -14, -6], neck: [-2, 0, 0], head: [-6, 8, 0], root: [-.02, .02, -.05], kL: O3, kR: [0, .20, .04], aR: [.80, .40, .40], fR: [.10, .90, .40], hR: [.20, .40, -.88], fingR: [0, 0, -14] }],
      [.185, { hips: [6, 10, 0], spine: [10, 8, 4], chest: [14, 16, 12], neck: [2, 0, 0], head: [16, -8, 8], root: [0, -.18, .10], kL: O3, kR: [0, 0, .14], aR: [.54, -.80, .30], fR: [-.70, -.60, .40], hR: [-.60, -.70, .40], fingR: [0, 0, 20] }, 'i'],
      [.27, { hips: [-4, -2, 0], spine: [-4, 0, 6], chest: [-6, -4, 22], neck: O3, head: [-12, 8, 14], root: [-.03, -.06, .10], aR: [.86, -.50, -.10], fR: [.80, -.60, -.06], hR: [.60, .80, -.06], fingR: [0, 0, -20] }, 'o'],
      [.40, { hips: [2, 4, 0], spine: [2, 0, 2], chest: [4, 4, 8], head: [8, 0, 4], root: [0, -.11, .06], kR: [0, 0, .10], aR: [.80, -.50, .30], fR: [.40, -.10, .90], hR: [.10, .90, .30] }]]),
    // the windmill: a whole circle of the arm, leaning away from his own noise
    swing2: ba(.62, [[.10, 'whoosh'], [.24, 'cast']], [
      [.08, { hips: [-2, -4, -4], spine: [-4, -4, 0], chest: [-6, -8, -4], neck: O3, head: [-4, 4, 0], root: [-.04, -.04, -.04], kL: O3, kR: O3, aR: [.50, -.20, .84], fR: [.30, .10, .95], hR: [.30, .90, -.10], fingR: [0, 0, -14] }],
      [.14, { spine: [-10, -8, 0], chest: [-14, -14, -8], head: [-10, 8, 0], root: [-.06, -.02, -.10], aR: [.50, .86, .10], fR: [.40, .90, .10], hR: [.30, .20, -.90] }, 'l'],
      [.19, { spine: [-10, -10, 0], chest: [-14, -20, -8], aR: [.80, .10, -.60], fR: [.70, .10, -.70], hR: [.40, -.90, -.10] }, 'l'],
      [.245, { hips: [-6, 4, 0], spine: [-10, 0, 4], chest: [-16, 4, 8], neck: O3, head: [-14, 0, 6], root: [-.05, -.12, -.12], kL: [.02, 0, .06], aR: [.50, -.80, .20], fR: [-.50, -.40, .76], hR: [-.50, -.30, .80], fingR: [0, 0, 20] }, 'l'],
      [.34, { chest: [-12, 10, 12], aR: [.40, .10, .90], fR: [.20, .60, .77], hR: [.20, .70, -.60], fingR: [0, 0, -10] }, 'o'],
      [.48, { hips: O3, spine: [-2, 0, 0], chest: [-4, 0, 4], head: [-4, 0, 0], root: [-.02, -.04, -.04], aR: [.60, -.40, .60], fR: [-.30, .10, .95], hR: [-.30, .30, .90] }]]),
    // down on both knees in front of everybody, bent back till his hair touches his heels
    swing3: ba(.88, [[.12, 'whoosh'], [.27, 'cast']], [
      [.12, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [12, 0, 0], neck: O3, head: [6, 0, 0], root: [-.06, -.20, .02], kL: [.02, 0, .04], kR: [-.02, 0, -.14], aR: [.76, .50, .20], fR: [.10, .90, .40], hR: [.20, .30, -.90], fingR: [0, 0, -14] }],
      [.28, { hips: [-14, 0, -7], spine: [-16, 4, 6], chest: [-18, 8, 6], neck: [-10, 0, 0], head: [-14, 4, 0], root: [-.06, -.56, .16], kL: [.06, .06, -.26], kR: [.06, .06, -.42], aR: [.60, -.76, .20], fR: [-.60, -.50, .60], hR: [-.60, -.50, .60], fingR: [0, 0, 20] }, 'i'],
      [.42, { hips: [-18, 0, -7], spine: [-20, 4, 6], chest: [-22, 12, 14], head: [-18, 0, 8], root: [-.06, -.60, .20], aR: [.92, .10, .20], fR: [.80, .50, .20], hR: [.60, .40, -.60], fingR: [0, 0, -10] }, 'o'],
      [.62, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 4, 2], neck: O3, head: [2, 0, 0], root: [-.04, -.34, .06], kL: [.02, .02, -.02], kR: [0, .03, -.24], aR: [.60, -.60, .50], fR: [-.30, 0, .95], hR: [-.40, .20, .90] }]]),
    // the high note is given away with the open hand, from the breastbone out over all their heads
    cast: ba(.66, [[.10, 'whoosh'], [.24, 'cast']], [
      [.12, { hips: [0, 8, 0], spine: [4, 6, 0], chest: [6, 14, 0], neck: O3, head: [10, -6, -4], root: [-.02, -.08, -.04], kL: O3, kR: O3, aR: [.30, -.60, .74], fR: [-.90, .30, .30], hR: [-.30, .94, .10], fingR: [0, 0, -10] }],
      [.25, { hips: [-4, -6, 0], spine: [-6, -4, 0], chest: [-10, -10, 0], neck: [-4, 0, 0], head: [-12, 8, 6], root: [0, .02, .10], kL: O3, kR: [0, 0, .14], aR: [.56, .24, .80], fR: [.50, .30, .81], hR: [.20, .60, -.77], fingR: [0, 0, -28], tipR: [0, 0, -10] }],
      [.44, { chest: [-14, -22, 0], head: [-14, 18, 6], root: [-.01, .04, .09], aR: [.88, .34, .34], fR: [.86, .46, .20], hR: [.30, .50, -.80] }, 'o']]),
    // a coin back to the crowd: backhand, from the far hip
    throw: ba(.50, [[.07, 'whoosh'], [.19, 'throw']], [
      [.10, { hips: [2, 14, 0], spine: [4, 8, 0], chest: [8, 20, 0], neck: O3, head: [2, -24, 0], root: [-.02, -.10, -.02], kL: O3, kR: O3, aR: [-.20, -.70, .68], fR: [-.90, -.20, .40], hR: [-.30, .90, .20] }],
      [.195, { hips: [0, -8, 0], spine: [-2, -6, 0], chest: [-4, -16, 0], neck: O3, head: [0, 20, 0], root: [-.03, -.03, .08], kL: O3, kR: [0, 0, .12], aR: [.40, -.06, .91], fR: [.40, .10, .91], hR: [.10, .97, -.10], fingR: [0, 0, -20] }, 'i'],
      [.31, { chest: [-6, -28, 0], root: [-.04, -.02, .06], aR: [.84, .20, .50], fR: [.80, .40, .44], hR: [.20, .80, -.50] }, 'o']]),
    // turned away over the lute: he will take it himself before the strings do
    guard: ba(.46, [], [
      [.10, { hips: [6, 30, 0], spine: [8, 16, 0], chest: [10, 26, 0], neck: [4, -6, 0], head: [8, -34, 0], root: [.02, -.18, -.12], kL: [0, 0, -.04], kR: [0, 0, -.06], aR: [.50, .10, .86], fR: [-.40, .80, .44], hR: [-.30, .50, -.80] }, 'o'],
      [.29, { chest: [14, 28, 0], root: [.02, -.22, -.14] }]]),
    // a wrong note: folded round the lute, one leg off the floor
    hurt: ba(.54, [], [
      [.07, { hips: [10, 0, 0], spine: [14, -4, 0], chest: [20, -10, 6], neck: [6, 0, 0], head: [16, 8, 10], root: [0, -.06, -.14], kL: [0, 0, -.06], kR: [0, .22, -.04], aR: [.30, -.70, .64], fR: [-.80, -.10, .60], hR: [-.80, .10, .60] }, 'o'],
      [.25, { hips: [6, 0, 0], spine: [12, 0, 0], chest: [22, 0, 2], head: [14, 0, 6], root: [0, -.18, -.14], kR: [0, 0, -.20] }]]),
    hurt2: reel('~great/impact3', .08, 1.04, 1.5),
    // the last bow is backwards: both arms flung out to the gallery, a step he does not have, and the floor
    die: fall('magic/react-death-backward', .15, 3.5, 1.95, { keys: [[.12, { aR: [.80, .10, .60], fR: [.70, .50, .50], hR: [.20, .60, -.77] }], [.42, { aR: [.20, -.40, .90], fR: [-.70, .70, .20], hR: [0, .3, -.95], head: [-10, 0, 0] }], [.85, { aR: [.60, .50, .60], fR: [.30, .90, .30], hR: [.2, .2, -.96] }], [1.35, { aR: [.95, .20, .20], fR: [.95, .20, .20], hR: [.3, .9, .1] }]] }),
  },
};
