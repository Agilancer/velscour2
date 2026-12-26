import { fall, O3, deed, HOOK, OPEN } from './kit.js';

// ranger: side on to what she hunts, bow low and ahead of her, weight on the back foot; everything she does goes along one line, from the back heel to the arrowhead
const RA = { aL: [.62, -.72, .30], fL: [.30, -.30, .90], hL: [-.22, .92, .32], aR: [.36, -.90, -.10], fR: [.10, -.50, .86], hR: [0, .80, .60] }, ra = deed(RA);
export default {
  stance: { ...RA, hips: [0, -34, 0], kL: [0, 0, .20], kR: [.02, 0, -.20], root: [0, -.05, -.03] },
  gait: { step: 1.04, carry: { L: [6, 7], R: [12, 8], turn: [6, 2] }, walk: 2.2, crouch: .04, armSwing: .14 },
  moves: { walk: { f: 'sword/walk', b: 'bow/walk-back', l: 'bow/walk-left', r: 'bow/walk-right' }, over: { walk: 'bow/walk-forward' }, keep: { hips: [.6, 0, 0], root: [.8, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.7, .75, .8], hR: .6 } },
  clips: {
    // a full draw, standing: bow up, string to the corner of the mouth, a breath, and the hand springs away past the ear
    swing1: ra(.62, [[.05, 'draw'], [.27, 'cast']], [
      [.09, { hips: [0, -8, 0], spine: [2, -8, 0], chest: [2, -20, 0], neck: [0, 16, 0], head: [0, 26, 0], root: [0, -.02, -.02], kL: [0, 0, .04], kR: O3, aL: [.72, -.10, .68], fL: [.60, .05, .80], hL: [-.05, .98, .10], aR: [-.10, -.10, .98], fR: [-.55, .10, .82], hR: [-.1, .98, .1], ...HOOK }],
      [.21, { hips: [0, -10, 0], spine: [-2, -12, 0], chest: [-2, -22, 0], neck: [0, 18, 0], head: [2, 34, -4], root: [0, -.03, -.05], kL: [0, 0, .06], kR: O3, aL: [.97, .10, .22], fL: [.97, .10, .20], hL: [0, 1, 0], aR: [.84, .10, .10], fR: [-.86, .22, .46], hR: [.1, .95, -.2], ...HOOK }, 'o'],
      [.265, { chest: [-3, -24, 0], aR: [.90, .12, .02], fR: [-.84, .24, .44], aL: [.98, .11, .18], fL: [.98, .11, .16], hL: [0, 1, 0], ...HOOK }],
      [.31, { chest: [-6, -32, 0], spine: [-4, -14, 0], root: [0, -.03, -.09], aR: [.86, .22, -.46], fR: [-.30, .62, -.66], hR: [0, .5, -.86], aL: [.98, .04, .20], fL: [.98, .02, .20], hL: [.06, .96, -.26], ...OPEN }, 'o'],
      [.42, { chest: [0, -22, 0], spine: [0, -10, 0], head: [0, 28, 0], root: [0, -.03, -.05], aR: [.60, .60, -.50], fR: [-.10, .70, -.70], hR: [0, .1, -.99], aL: [.92, -.20, .32], fL: [.84, -.20, .50], hL: [.10, .94, -.20] }]]),
    // from the knee: she drops under the return shot, cants the bow over and lets it go flat along the floor
    swing2: ra(.60, [[.04, 'draw'], [.22, 'cast']], [
      [.11, { hips: [8, -6, 0], spine: [6, -6, 0], chest: [6, -18, 0], neck: [0, 14, 0], head: [-6, 24, 0], root: [0, -.34, -.02], kL: [.02, 0, .14], kR: [.02, .04, -.16], aL: [.76, -.24, .60], fL: [.70, -.05, .70], hL: [.46, .86, .10], aR: [.10, -.40, .90], fR: [-.50, .30, .80], hR: [0, .95, -.2], ...HOOK }],
      [.20, { hips: [6, -10, 0], spine: [6, -10, 0], chest: [4, -24, 0], neck: [0, 18, 0], head: [-6, 32, -8], root: [0, -.45, .02], kL: [.02, 0, .18], kR: [.02, .07, -.22], aL: [.97, .04, .24], fL: [.97, .06, .22], hL: [.62, .78, 0], aR: [.80, -.24, .10], fR: [-.80, .50, .46], hR: [.4, .86, -.2], ...HOOK }, 'o'],
      [.26, { chest: [0, -34, 0], spine: [2, -12, 0], root: [0, -.44, -.03], aR: [.88, -.10, -.44], fR: [.20, .10, -.96], hR: [.1, .9, -.4], aL: [.98, -.03, .20], fL: [.98, -.04, .20], hL: [.72, .64, -.24], ...OPEN }, 'o'],
      [.40, { hips: [6, -6, 0], chest: [8, -18, 0], root: [0, -.40, .02], kR: [.02, .06, -.20], aR: [.60, -.60, -.50], fR: [.20, -.30, -.60], aL: [.90, -.34, .30], fL: [.80, -.30, .50], hL: [.40, .88, .10] }]]),
    // the snap: off the front foot, half a draw at the ribs, the bow all but level, and gone
    swing3: ra(.46, [[.02, 'draw'], [.14, 'cast']], [
      [.07, { hips: [-2, 4, 0], spine: [-4, -4, 0], chest: [4, -10, 4], neck: [0, 10, 0], head: [2, 16, 0], root: [0, .02, -.10], kL: [.02, .16, -.10], kR: [.02, 0, -.14], aL: [.54, -.34, .78], fL: [.44, -.05, .90], hL: [.86, .48, .10], aR: [.10, -.60, .80], fR: [-.50, .10, .86], hR: [0, .98, .1], ...HOOK }],
      [.135, { hips: [-4, -6, 0], spine: [-6, -8, 0], chest: [-2, -26, 6], neck: [0, 14, 0], head: [4, 26, 0], root: [0, -.06, -.22], kL: [.02, .03, -.16], kR: [.02, 0, -.24], aL: [.90, -.12, .42], fL: [.92, .02, .38], hL: [.95, .30, 0], aR: [.72, -.66, -.10], fR: [-.60, .20, .78], hR: [.1, .96, .1], ...HOOK }, 'o'],
      [.19, { chest: [-8, -32, 6], spine: [-6, -10, 0], root: [0, -.09, -.25], kL: [.02, 0, -.16], aR: [.80, -.46, -.42], fR: [.50, .30, -.70], hR: [.2, .8, .4], aL: [.92, -.04, .36], fL: [.94, .10, .30], hL: [.90, .20, -.36], ...OPEN }, 'o'],
      [.31, { chest: [4, -14, 2], root: [0, -.07, -.14], kL: [.02, 0, -.06], kR: [.02, 0, -.14], aR: [.56, -.80, -.24], fR: [.24, -.40, .60], aL: [.80, -.40, .44], fL: [.60, -.24, .74], hL: [.40, .88, .20] }]]),
    // two fingers to the lips, then the whole arm says where; the bow stays low before the front knee
    cast: ra(.58, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [2, 4, 0], spine: [2, 4, 0], chest: [6, 4, 0], neck: [0, 8, 0], head: [6, 10, 0], root: [0, -.08, -.06], kL: O3, kR: O3, aR: [.40, -.50, .74], fR: [-.60, .76, .20], hR: [.2, .5, -.8], aL: [.44, -.80, .40], fL: [.30, -.50, .80], hL: [.30, .80, .50], fingR: [0, 0, 20], tipR: [0, 0, 20] }],
      [.23, { hips: [2, 34, 0], spine: [6, 14, 0], chest: [6, 34, 0], neck: [0, -8, 0], head: [-4, -12, 0], root: [0, -.10, .10], kL: [.02, 0, .10], kR: [.02, 0, .02], aR: [.12, .16, .98], fR: [0, .24, .97], hR: [-.3, .92, -.1], aL: [.50, -.82, .10], fL: [.30, -.60, .70], hL: [.40, .60, .70], ...OPEN }, 'i'],
      [.36, { chest: [4, 42, 0], root: [0, -.08, .10], aR: [.16, .34, .92], fR: [.10, .52, .84], hR: [-.3, .80, -.4] }, 'o']]),
    // side-arm, low and flat, like a stone over water
    throw: ra(.52, [[.08, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [4, -20, 0], spine: [6, -14, 0], chest: [10, -30, -8], neck: [0, 20, 0], head: [-4, 34, 4], root: [0, -.12, -.10], kL: [0, 0, .06], kR: O3, aR: [.84, -.40, -.50], fR: [.60, .10, -.80], hR: [.1, .98, .2], aL: [.50, -.60, .64], fL: [.36, -.40, .84], hL: [.30, .80, .50] }],
      [.21, { hips: [6, 30, 0], spine: [8, 16, 0], chest: [14, 40, -8], neck: [0, -10, 0], head: [-8, -20, 4], root: [0, -.20, .16], kL: [.02, 0, .22], kR: [.02, .03, -.04], aR: [.44, -.30, .86], fR: [.20, -.12, .97], hR: [-.5, .84, .2], aL: [.62, -.76, .20], fL: [.30, -.60, .74], hL: [.50, .50, .70], ...OPEN }, 'i'],
      [.33, { chest: [16, 54, -6], root: [0, -.18, .14], aR: [-.30, -.20, .90], fR: [-.70, .05, .70], hR: [-.3, .94, .2] }, 'o']]),
    // she makes herself thin: the bow upright between them, the free hand on its belly, head behind the wood
    guard: ra(.44, [], [
      [.10, { hips: [-2, -14, 0], spine: [-4, -10, 0], chest: [4, -20, 0], neck: [6, 14, 0], head: [6, 30, -6], root: [0, -.14, -.16], kL: [0, 0, .04], kR: [.02, 0, -.06], aL: [.80, -.20, .56], fL: [.50, .30, .80], hL: [-.20, .97, .06], aR: [.10, -.66, .74], fR: [-.80, .10, .60], hR: [0, .98, -.1] }, 'o'],
      [.28, { chest: [8, -18, 0], root: [0, -.17, -.19], hL: [-.30, .94, -.05], aL: [.80, -.26, .54] }]]),
    // the shoulder goes, then the rest of her after it
    hurt: ra(.50, [], [
      [.07, { hips: [0, -14, 0], spine: [-6, -10, 8], chest: [-12, -34, 10], neck: [-8, 10, 0], head: [-14, 20, 14], root: [0, -.04, -.10], kL: O3, kR: [.03, 0, -.10], aR: [.80, -.30, -.50], fR: [.60, .30, -.60], hR: [.1, .9, .4], aL: [.80, -.40, .30], fL: [.60, .20, .70], hL: [.30, .80, .50], ...OPEN }, 'o'],
      [.22, { hips: [8, -6, 0], spine: [12, 4, 0], chest: [20, 6, 0], neck: [6, 4, 0], head: [10, 8, 0], root: [0, -.16, -.10], kR: [.03, 0, -.08], aR: [.20, -.50, .84], fR: [-.90, .40, .20], hR: [.3, .9, .1], aL: [.56, -.80, .10], fL: [.30, -.60, .70], hL: [.30, .60, .70] }]]),
    // or it takes her in the middle: she folds, the foot of the bow finds the ground and holds her, and the eyes come up before the back does
    hurt2: ra(.52, [], [
      [.08, { hips: [16, 10, 0], spine: [16, 6, 0], chest: [18, 8, -6], neck: [4, 0, 0], head: [14, 0, -8], root: [0, -.14, -.20], kL: [0, 0, -.10], kR: [.02, .04, -.14], aR: [.20, -.84, .50], fR: [-.94, -.10, .30], hR: [0, .95, .3], aL: [.60, -.40, .70], fL: [.30, -.40, .86], hL: [.10, .90, -.42], ...OPEN }, 'o'],
      [.24, { hips: [18, 6, 0], spine: [16, 2, 0], chest: [16, 0, -2], head: [-26, 0, -4], root: [0, -.24, -.20], kR: [.03, 0, -.18], aL: [.56, -.50, .66], fL: [.26, -.50, .82], hL: [.06, .88, -.46] }]]),
    // the blow turns her about; the hip goes down first, then the shoulder, and she lies on the side with the bow under her
    die: fall('~magic/react-death-right', .1, 3.2, 1.75, { keys: [[0, { neck: O3 }], [.18, { chest: [-10, -46, 6], head: [-16, -20, 10] }], [.5, { chest: [6, -20, 4], head: [6, -10, 8] }], [.9, { chest: [16, 0, 0], head: [20, 0, 6] }]] }),
  },
};
