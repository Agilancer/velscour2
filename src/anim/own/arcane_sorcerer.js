import { reel, fall, O3, deed } from './kit.js';

// arcane_sorcerer: he conducts: chin up, chest out, feet like a dancer's; one long line from the orb held high on the left to the wand held low on the right, and every spell turns that line over
const AS = { aL: [.93, -.36, .06], fL: [.80, .26, .54], hL: [0, .5, .8], aR: [.58, -.80, -.14], fR: [.56, -.60, .57], hR: [.70, -.40, .59] }, as = deed(AS);
export default {
  stance: { ...AS, hips: [0, -18, 3], spine: [-4, -2, 0], chest: [-6, 2, -5], neck: [0, 6, 0], head: [0, 12, 2], kL: [-.03, 0, .12], kR: [-.01, 0, -.05], root: [.01, .01, -.02] },
  runPose: { aR: [.60, -.60, -.52], fR: [.50, -.40, -.77], hR: [.50, .10, -.86], aL: [.66, -.30, .68], fL: [.30, .40, .86], chest: [2, 0, 0] },
  gait: { step: 1.0, carry: { L: [4, 7], R: [9, 10], turn: [11, 7] }, walk: 2.2, lean: -2, runLean: 10, bob: 1.1, twist: .6, weave: .02, armSwing: .08 },
  moves: { idle: ['magic/idle4', 'magic/idle2'], walk: { f: 'plain/walkingb', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.8, 0, 0], spine: [.8, .5, 0], chest: [.8, .6, .2], neck: [.8, .5, .2], head: [.6, .5, .2], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.9, .9, .9], right: [.9, .9, .9] }, add: {}, rest: .9 },
  clips: {
    // the upbeat: from over the left shoulder, a whip of the wrist high out to the right, up on his toes
    swing1: as(.50, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { hips: [0, 14, 0], spine: [2, 8, 0], chest: [6, 22, 6], neck: [0, -6, 0], head: [2, -16, 0], root: [.02, -.08, -.02], kL: O3, kR: O3, aR: [-.30, .20, .93], fR: [-.70, .66, .26], hR: [-.60, .60, -.50], aL: [.80, -.50, .20], fL: [.50, .10, .86], hL: [0, .5, .8] }],
      [.185, { hips: [0, -4, 0], spine: [-4, -4, 0], chest: [-6, -12, -8], neck: O3, head: [-2, 8, 0], root: [-.01, .05, .06], kL: [0, 0, .02], kR: [0, 0, .04], aR: [.44, .30, .84], fR: [.36, .34, .87], hR: [.30, .24, .92], aL: [.80, -.30, .50], fL: [.50, .30, .80] }, 'i'],
      [.27, { hips: [0, -10, 0], chest: [-8, -24, -10], head: [-2, 16, 0], root: [-.02, .05, .05], aR: [.80, .42, .40], fR: [.76, .60, .20], hR: [.70, .70, 0] }, 'o'],
      [.38, { hips: [0, -2, 0], spine: O3, chest: [0, -8, -2], root: [0, .01, .02], aR: [.76, -.40, .20], fR: [.70, -.10, .60], hR: [.76, .10, .64] }]]),
    // the downbeat: a fencer's lunge with the wand flat over the floor and the orb left hanging behind
    swing2: as(.62, [[.10, 'whoosh'], [.21, 'cast']], [
      [.12, { hips: [0, -16, 0], spine: [-2, -10, 0], chest: [-4, -24, 0], neck: [0, 10, 0], head: [2, 24, 0], root: [0, -.04, -.08], kL: [0, .06, .04], kR: O3, aR: [.90, .10, -.30], fR: [.70, .50, -.40], hR: [.70, .40, -.60], aL: [.60, .10, .80], fL: [.40, .30, .86], hL: [0, .5, .8] }],
      [.215, { hips: [6, 24, 0], spine: [6, 10, 0], chest: [10, 26, 0], neck: [-2, -10, 0], head: [-8, -24, 0], root: [.02, -.30, .24], kL: [.02, 0, .40], kR: [0, .03, -.18], aR: [.12, -.24, .96], fR: [.02, -.10, .99], hR: [0, .04, 1], aL: [.86, .30, -.40], fL: [.70, .60, -.30] }, 'i'],
      [.33, { hips: [6, 30, 0], chest: [12, 34, 0], root: [.02, -.33, .27], aR: [-.04, -.28, .96], fR: [-.14, -.16, .97], hR: [-.24, -.02, .97], aL: [.84, .40, -.40] }, 'o'],
      [.47, { hips: [2, 8, 0], spine: [2, 4, 0], chest: [2, 8, 0], neck: O3, head: [-2, -6, 0], root: [.01, -.12, .12], kL: [0, .02, .20], kR: O3, aR: [.40, -.60, .70], fR: [.30, -.40, .86], hR: [.36, -.20, .90], aL: [.86, .10, .20], fL: [.60, .50, .60] }]]),
    // the last chord: wand and orb are brought together over his head, he leaves the floor with them, and comes down on it with the whole orchestra
    swing3: as(.72, [[.12, 'whoosh'], [.27, 'cast']], [
      [.11, { hips: [4, 4, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: O3, head: [4, 0, 0], root: [0, -.24, -.02], kL: O3, kR: O3, aR: [.60, -.70, -.30], fR: [.50, -.60, .60], hR: [.50, -.40, .76], aL: [.70, -.70, .10], fL: [.60, -.20, .76], hL: [0, .5, .8] }],
      [.19, { hips: [-6, 6, 0], spine: [-10, 0, 0], chest: [-14, 6, 0], neck: O3, head: [-6, 0, 0], root: [0, .26, .08], kL: [0, .22, -.14], kR: [0, .34, -.10], aR: [.40, .90, .16], fR: [-.10, .98, .16], hR: [-.30, .94, -.10], aL: [.46, .86, .20], fL: [.10, .97, .20], hL: [0, .3, -.9] }, 'o'],
      [.275, { hips: [10, 10, 0], spine: [8, 4, 0], chest: [14, 10, 0], neck: O3, head: [-18, -14, 0], root: [0, -.34, .18], kL: [.05, 0, .30], kR: [.06, .02, -.20], aR: [.34, -.10, .94], fR: [.20, .04, .98], hR: [.10, .20, .97], aL: [.94, .20, -.20], fL: [.84, .54, 0], hL: [0, .5, .8] }, 'i'],
      [.40, { hips: [8, 2, 0], chest: [10, -14, 0], head: [-14, 6, 0], root: [0, -.38, .20], aR: [.70, -.20, .66], fR: [.66, -.06, .74], hR: [.70, .10, .70], aL: [.92, .30, -.10] }, 'o'],
      [.54, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], head: O3, root: [0, -.12, .10], kL: [0, .02, .14], kR: O3, aR: [.70, -.60, .30], fR: [.60, -.40, .68], hR: [.70, -.20, .66] }]]),
    // the orb itself is pressed at them on the flat of the hand; the wand draws back over his head like a bow over strings
    cast: as(.62, [[.10, 'whoosh'], [.23, 'cast']], [
      [.12, { hips: [0, 10, 0], spine: [-2, 6, 0], chest: [-4, 18, 0], neck: [0, -6, 0], head: [2, -18, 0], root: [.01, -.05, -.08], kL: O3, kR: O3, aL: [.60, -.60, -.10], fL: [.10, .50, .86], hL: [0, .5, .8], aR: [.20, -.10, .97], fR: [-.10, .10, .99], hR: [-.10, .20, .97] }],
      [.235, { hips: [4, -10, 0], spine: [4, -4, 0], chest: [8, -10, 0], neck: [0, 6, 0], head: [-6, 14, 0], root: [0, -.14, .18], kL: [0, 0, .24], kR: [0, .02, -.06], aL: [.44, -.26, .86], fL: [.30, -.04, .95], hL: [.3, .5, .8], aR: [.70, .56, -.40], fR: [.20, .96, -.20], hR: [.20, .80, .56] }, 'i'],
      [.36, { hips: [4, -14, 0], chest: [8, -18, 0], root: [0, -.15, .20], aL: [.54, -.20, .82], fL: [.46, 0, .89], aR: [.76, .56, -.46], fR: [.30, .93, -.20], hR: [.40, .60, .70] }, 'o']]),
    // tossed off the back of the wand hand, almost without looking
    throw: as(.50, [[.07, 'whoosh'], [.19, 'throw']], [
      [.10, { hips: [0, 12, 0], spine: [0, 6, 0], chest: [2, 18, 4], neck: O3, head: [0, -20, 0], root: [.01, -.05, -.04], kL: O3, kR: O3, aR: [-.10, -.50, .86], fR: [-.84, .10, .54], hR: [-.80, .40, -.40], aL: [.80, -.30, .40], fL: [.60, .20, .76], hL: [0, .5, .8] }],
      [.195, { hips: [0, -10, 0], spine: [-2, -6, 0], chest: [-2, -14, -4], neck: O3, head: [0, 20, 0], root: [-.01, -.03, .08], kL: O3, kR: [0, 0, .12], aR: [.40, .02, .91], fR: [.44, .10, .89], hR: [.50, .30, .80], aL: [.84, -.20, .40], fL: [.60, .30, .70] }, 'i'],
      [.30, { chest: [-4, -26, -6], root: [-.02, -.02, .07], aR: [.86, .10, .40], fR: [.86, .30, .30], hR: [.80, .50, -.10] }, 'o']]),
    // the wand draws a ring in the air a forearm away from him; the orb stands in the middle of it
    guard: as(.46, [], [
      [.08, { hips: [-2, -6, 0], spine: [-2, -4, 0], chest: [2, -8, 0], neck: O3, head: [2, 12, 0], root: [0, -.06, -.12], kL: O3, kR: [0, 0, -.08], aR: [.24, -.40, .88], fR: [-.20, .40, .90], hR: [-.50, .84, .20], aL: [.40, -.50, .76], fL: [.10, .06, .99], hL: [0, .5, .8] }, 'o'],
      [.18, { hR: [.40, .86, .30], root: [0, -.08, -.14] }], [.28, { hR: [.80, .10, .58], fR: [.04, .20, .98], aR: [.30, -.46, .84], root: [0, -.09, -.15] }]]),
    // the pride is hurt first: the head snaps aside, the orb swings wide, he gathers himself
    hurt: as(.52, [], [
      [.07, { hips: [0, 10, -4], spine: [4, 8, -8], chest: [8, 22, -14], neck: [0, 10, -10], head: [4, 34, -14], root: [-.05, -.06, -.10], kL: O3, kR: [.05, 0, -.10], aL: [.94, .20, -.20], fL: [.80, .50, .20], hL: [0, .5, .8], aR: [.20, -.70, .66], fR: [-.80, .30, .50], hR: [-.60, .60, .50] }, 'o'],
      [.24, { hips: [4, 6, 0], spine: [8, 4, -2], chest: [14, 10, -4], neck: O3, head: [10, 10, -4], root: [-.04, -.12, -.10], aL: [.80, -.40, .40], fL: [.50, .10, .86], aR: [.16, -.76, .62], fR: [-.86, .16, .46] }]]),
    hurt2: reel('~magic/react-large-from-right', .10, 1.02, 1.5),
    // the arm that carries the orb gives way, and he goes down after it, sideways, reaching
    die: fall('magic/react-death-left', .1, 3.3, 1.75, { keys: [[.12, { aL: [.80, -.20, .54], fL: [.50, .20, .84] }], [.45, { aL: [.90, -.30, .30], fL: [.80, -.40, .44], chest: [2, 10, 10], head: [4, 20, 8] }], [.80, { aL: [.90, -.40, .20], fL: [.90, -.40, .10], chest: [8, 14, 16], head: [10, 24, 12] }], [1.3, { aL: [.94, .10, .30], fL: [.94, .10, .30] }]] }),
  },
};
