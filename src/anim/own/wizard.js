import { reel, fall, O3, bent, deed } from './kit.js';

// wizard: an old man and his third leg: the staff stands on the floor and he goes round it; slow to set out, sure when he arrives, the open book always kept safe on the other side
const WI = bent(14, { aR: [.46, -.70, .54], fR: [.22, .06, .97], hR: [.05, 1, -.02], aL: [.70, -.71, -.02], fL: [.60, -.22, .77], hL: [0, .5, .8] }), wi = deed(WI, 14);
export default {
  stance: { ...WI, hips: [0, -6, 0], spine: [6, 0, 0], chest: [8, 6, 0], neck: [8, 0, 0], head: [-8, 2, 0], kL: [-.02, 0, .04], kR: [-.01, 0, -.08], root: [-.03, -.02, 0] },
  runPose: { aR: [.50, -.84, -.10], fR: [.20, -.34, .92], hR: [.24, .50, -.83], aL: [.34, -.80, .40], fL: [-.20, .24, .95] },
  gait: { step: 1.04, carry: { L: [4, 6], R: [5, 5], turn: [7, 7] }, walk: 2.3, lean: 6, runLean: 16, twist: .6, bob: 1.1, weave: .07, armSwing: .30, crouch: .03 },
  moves: { idle: ['magic/idle'], walk: { f: 'sword/walk', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, over: { walk: 'axe/unarmed-walk-forward' }, keep: { hips: [.7, .3, 0], spine: [.7, .6, .2], chest: [.7, .7, .3], neck: [.7, .7, .4], head: [.4, .5, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.9, .9, .8] }, rest: .7 },
  clips: {
    // the staff goes level under the arm and he leans his whole age behind it
    swing1: wi(.56, [[.10, 'whoosh'], [.21, 'cast']], [
      [.12, { hips: [0, -12, 0], spine: [0, -10, 0], chest: [-4, -24, 0], neck: [0, 12, 0], head: [4, 20, 0], root: [-.02, -.05, -.10], kL: [0, 0, .04], kR: O3, aR: [.60, -.58, -.44], fR: [.24, .06, .96], hR: [.04, .56, .83], aL: [.30, -.70, .60], fL: [-.30, .30, .90], hL: [0, .5, .8] }],
      [.215, { hips: [4, 12, 0], spine: [6, 8, 0], chest: [10, 16, 0], neck: [-4, -8, 0], head: [-8, -18, 0], root: [.01, -.15, .18], kL: [.02, 0, .30], kR: [0, .02, -.10], aR: [.10, -.16, .98], fR: [-.02, 0, 1], hR: [0, .10, .99], aL: [.56, -.74, -.10], fL: [.10, .16, .98] }, 'i'],
      [.31, { chest: [12, 22, 0], spine: [6, 10, 0], root: [.01, -.16, .19], hR: [0, .02, 1] }, 'o'],
      [.42, { hips: [2, 6, 0], spine: [6, 4, 0], chest: [8, 10, 0], head: [-6, -8, 0], root: [0, -.08, .10], kL: [.01, 0, .20], kR: [0, 0, -.02], aR: [.24, -.50, .82], fR: [.06, .06, .99], hR: [.02, .70, .70] }]]),
    // leaning on the staff he sweeps the book across them, and the page does the rest
    swing2: wi(.54, [[.08, 'whoosh'], [.19, 'cast']], [
      [.11, { hips: [2, -16, 0], spine: [4, -12, 0], chest: [8, -26, 0], neck: [2, 8, 0], head: [6, 12, 0], root: [-.06, -.08, -.03], kL: O3, kR: O3, aL: [.06, -.80, .60], fL: [-.80, -.10, .60], hL: [-.5, .5, .6], aR: [.52, -.60, .60], fR: [.10, .10, .99], hR: [.12, .99, .02] }],
      [.20, { hips: [2, 6, 0], spine: [2, 6, 0], chest: [4, 12, -4], neck: [0, 6, 0], head: [-4, 10, 0], root: [.04, -.06, .06], kL: [.02, 0, .10], kR: O3, aL: [.60, -.20, .78], fL: [.50, .10, .86], hL: [.3, .6, .7], aR: [.62, -.62, .30], fR: [.40, .10, .90], hR: [.16, .98, -.10] }, 'i'],
      [.31, { chest: [4, 20, -6], root: [.05, -.05, .06], aL: [.84, -.04, .54], fL: [.76, .20, .62] }, 'o']]),
    // the staff up as high as he can reach, and down on its foot: the floor hears it
    swing3: wi(.74, [[.14, 'whoosh'], [.29, 'cast']], [
      [.17, { hips: [-2, -4, 0], spine: [-8, -4, 0], chest: [-14, -8, 0], neck: [-4, 0, 0], head: [-6, 4, 0], root: [-.01, .05, -.03], kL: O3, kR: O3, aR: [.30, .86, .40], fR: [.10, .96, .26], hR: [.04, .99, -.10], aL: [.52, -.62, .58], fL: [.10, .40, .90], hL: [0, .5, .8] }],
      [.295, { hips: [6, 4, 0], spine: [14, 4, 0], chest: [20, 6, 0], neck: [-6, 0, 0], head: [-14, -4, 0], root: [0, -.26, .08], kL: [.03, 0, .16], kR: [.02, .04, -.16], aR: [.16, -.36, .92], fR: [.06, -.26, .96], hR: [.02, 1, .04], aL: [.80, -.20, .56], fL: [.50, .50, .70], hL: [.2, .5, .8] }, 'i'],
      [.40, { chest: [23, 6, 0], spine: [15, 4, 0], root: [0, -.29, .09], hR: [.02, .99, .10] }],
      [.56, { hips: [2, 0, 0], spine: [6, 0, 0], chest: [10, 2, 0], root: [0, -.12, .06], kL: [.01, 0, .10], kR: [0, 0, -.06], aR: [.30, -.60, .74], fR: [.14, 0, .99], hR: [.03, 1, .04], aL: [.44, -.70, .50] }]]),
    // the star is led once round over his head before it is let go
    cast: wi(.64, [[.08, 'whoosh'], [.24, 'cast']], [
      [.09, { hips: [0, 6, 0], spine: [0, 6, 0], chest: [0, 14, 0], neck: O3, head: [0, -10, 0], root: [-.02, -.04, -.04], kL: O3, kR: O3, aR: [.10, .30, .94], fR: [-.40, .80, .44], hR: [-.70, .70, .10], aL: [.30, -.74, .50], fL: [-.40, .20, .88], hL: [0, .5, .8] }],
      [.16, { hips: [-2, -12, 0], spine: [-6, -8, 0], chest: [-10, -18, 0], head: [0, 14, 0], root: [-.02, .02, -.08], aR: [.60, .66, -.10], fR: [.30, .90, -.10], hR: [.54, .62, -.56] }],
      [.25, { hips: [4, 8, 0], spine: [6, 8, 0], chest: [10, 16, 0], neck: O3, head: [-6, -12, 0], root: [0, -.10, .12], kL: [.02, 0, .20], kR: [0, 0, -.06], aR: [.14, .16, .98], fR: [0, .24, .97], hR: [0, .58, .81], aL: [.60, -.72, .10], fL: [.20, .20, .96] }, 'i'],
      [.40, { chest: [8, 20, 0], root: [0, -.09, .12], aR: [.16, .02, .98], fR: [.02, .20, .98], hR: [0, .74, .67] }, 'o']]),
    // the iron shoe of the staff is flicked up off the ground at them, as an old man deals with dogs
    throw: wi(.54, [[.08, 'whoosh'], [.20, 'throw']], [
      [.11, { hips: [2, -10, 0], spine: [4, -6, 0], chest: [4, -18, 0], neck: [0, 8, 0], head: [-2, 16, 0], root: [-.02, -.08, -.10], kL: [0, .02, .04], kR: O3, aR: [.60, -.70, -.34], fR: [.40, -.30, .86], hR: [.24, .86, .44], aL: [.60, -.60, .50], fL: [.40, .20, .90], hL: [0, .5, .8] }],
      [.205, { hips: [-6, 10, 0], spine: [-8, 6, 0], chest: [-12, 14, 0], neck: O3, head: [8, -12, 0], root: [.01, -.04, .10], kL: [.02, 0, .20], kR: [0, .03, -.06], aR: [.36, -.50, .79], fR: [.10, .20, .97], hR: [.10, .24, -.96], aL: [.84, -.40, -.20], fL: [.70, .20, .60] }, 'i'],
      [.31, { chest: [-16, 20, 0], root: [.01, -.02, .08], aR: [.40, -.34, .85], fR: [.10, .40, .91], hR: [.10, -.10, -.98] }, 'o']]),
    // the staff upright before him, the book held flat out as a ward
    guard: wi(.46, [], [
      [.10, { hips: [-2, 8, 0], spine: [-4, 6, 0], chest: [-4, 12, 0], neck: [2, 0, 0], head: [4, -14, 0], root: [-.01, -.10, -.12], kL: O3, kR: [0, 0, -.10], aL: [.26, -.10, .96], fL: [-.10, .16, .98], hL: [0, .5, .8], aR: [.44, -.54, .72], fR: [-.10, .24, .96], hR: [.06, .99, .10] }, 'o'],
      [.29, { chest: [-2, 14, 0], root: [-.01, -.13, -.15], aL: [.26, -.14, .95] }]]),
    // the blow bends him and the staff holds him up
    hurt: wi(.56, [], [
      [.08, { hips: [6, -6, 0], spine: [12, -6, 0], chest: [20, -10, 8], neck: [4, 0, 0], head: [12, 6, 6], root: [-.06, -.12, -.10], kL: O3, kR: [0, 0, -.08], aR: [.40, -.36, .84], fR: [.10, .20, .97], hR: [-.10, .98, .16], aL: [.80, -.44, .40], fL: [.70, .10, .70], hL: [0, .5, .8] }, 'o'],
      [.26, { spine: [14, -4, 0], chest: [26, -6, 4], head: [14, 4, 4], root: [-.08, -.19, -.08], aR: [.36, -.24, .90], fR: [.10, .26, .96], hR: [-.14, .97, .20] }]]),
    hurt2: reel('magic/react-small-from-front', .04, .85, 1.45),
    // he goes down as old men do: one knee, a hand on the wood, a while to think about it, and over
    die: fall('magic/react-death-forward', .1, 3.5, 2.0, { keys: [[.1, { aR: [.40, -.40, .82], fR: [.10, .50, .86], hR: [-.05, .99, .10] }], [.55, { aR: [.34, .10, .94], fR: [.05, .70, .70], hR: [-.04, .99, .14] }], [.85, { aR: [.36, .30, .88], fR: [.10, .60, .78], hR: [-.10, .90, .40] }], [1.25, { aR: [.50, .30, .80], fR: [.30, .10, .94], hR: [.1, .2, .97] }]] }),
  },
};
