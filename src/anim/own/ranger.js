import { act, bent, fist, late, poise } from './kit.js';
import { acts, limbs } from './poses.js';

// ranger: side on to what she hunts, bow low and ahead of her, weight on the back foot; everything she does goes along one line, from the back heel to the arrowhead
const RA = { hips: [0, -34, 0], chest: [2, -18, 0], head: [2, 6, 0], kL: [0, 0, .20], kR: [.02, 0, -.20], root: [0, -.05, -.03], aL: [.80, -.60, .10], fL: [.04, -.40, .92], hL: [-.50, .80, .34], aR: [.36, -.90, -.10], fR: [.10, -.50, .86], hR: [0, .80, .60], ...fist(74, 12) };
const ra = acts(RA, limbs([0, 1.362, -.013], [[.035, 1.405, -.016], [.177, 1.405, -.006], [.261, 1.186, -.032], [.403, .975, .011], [.431, .913, .022]], [[-.035, 1.401, -.013], [-.173, 1.401, .002], [-.277, 1.171, -.024], [-.399, .959, .032], [-.427, .902, .043]]));
const PULL = 92, FREE = 4, LOW = [[.60, -.74, .26], [.34, -.52, .78], [.02, .86, .50]], AWAY = [[.70, -.62, -.36], [.70, -.68, .20], [.16, .44, .88]], BACK = [[.66, -.74, .12], [.44, -.70, .56], [-.04, .40, .92]];                                                                        // three fingers hooked round the string, the same hand once it is gone; the bow at rest before the front knee, swept back out of the way of the other arm, and on its way home: the upper limb goes round ahead of her, no higher than her breast, so that it does not go across her face
/** A recorded body with her own arms on it. hips and chest of a key say how the recording lies in that moment, so that bow and hand can be told by the floor as everywhere here; only arms and fingers are laid over it, and what is under `own`: feet and hips where they are to stand otherwise than recorded; `stoop`: her back too is told here. */
const over = (mo, at, ev, keys, o) => { const c = act(mo, at, ev, { out: .24, ...o }), K = ra(c.dur, ev, keys); return late(c, () => [...K.keys.map(([t, v, e]) => [t, Object.fromEntries(Object.entries(v).filter(([k]) => /^([afh]|fing|tip)[LR]$/.test(k) || (keys.some((q) => q[0] === t && q[1].stoop) && /^(spine|chest|neck|head)$/.test(k)))), e]), ...keys.filter((k) => k[1].own).map(([t, v, e]) => [t, v.own, e])].sort((a, b) => a[0] - b[0])); };
export default {
  // one hip out over the front foot, the bow's side
  poise: poise(8.6, { root: [.16, 0, 0], hips: [0, -8, 9], spine: [0, 2, -6], chest: [-4, 6, -7], neck: [0, -2, 0], head: [-6, -4, 7], kR: [.05, 0, -.04] }, { root: [.10, 0, -.02], hips: [0, -5, 6], chest: [-3, 4, -4], head: [-5, 12, 2] }),
  stance: RA,
  runPose: { spine: [-18, 0, 0], chest: [-24, 18, 0], head: [-8, 0, 0], ...bent(23, { aL: [.66, -.72, -.20], fL: [.08, -.46, .88], hL: [.24, .10, .96], aR: [.32, -.86, -.40], fR: [.10, -.30, .95], hR: [0, .60, .80] }) },
  gait: { step: 1.04, carry: { L: [7, 14], R: [15, 13], turn: [8, 3] }, walk: 2.2, crouch: .04, armSwing: .14 },
  moves: { walk: { f: 'great/walk', b: 'bow/walk-back', l: 'bow/walk-left', r: 'bow/walk-right' }, keep: { hips: [.6, 0, 0], spine: [0, 0, .4], chest: [0, 0, .4], root: [.8, .3, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.7, .75, .8], right: [.9, .9, .9] }, track: { run: .085, toes: 46 }, gaze: { by: .85, most: 46, up: 26, low: 18 } },
  clips: {
    // a full draw, standing: the weight goes back over the rear heel while the rib cage opens like a door, the string comes to the jaw, a breath, and hip and front knee rock after the arrow; the hand slips back past the ear with the elbow still out at the shoulder, and comes down round the outside
    swing1: ra(.62, [[.05, 'draw'], [.27, 'cast']], [
      [.09, { hips: [3, -12, 0], chest: [8, -2, 2], look: [0, 0, 0], root: [0, -.10, .08], kL: [.02, .05, .34], kR: [.02, 0, -.20], bow: { aim: [-12, 4], draw: .04, up: [-.30, 1, 0] }, fR: PULL }],
      [.21, { hips: [0, -62, 0], chest: [-4, -68, 0], look: [-7, 0, -6], root: [0, -.10, -.11], kL: [.02, 0, .34], bow: { aim: [2, 0], draw: .98, up: [-.16, 1, 0] } }, 'o'],
      [.27, { hips: [0, -63, 0], chest: [-5, -74, 0], root: [0, -.11, -.13], bow: { aim: [1, 0], draw: 1.04, up: [-.16, 1, 0] } }, 'l'],
      [.37, { hips: [2, -40, 0], chest: [-2, -70, -2], look: [-9, 0, -3], root: [0, -.13, .04], kR: [.02, .05, -.24], bow: { aim: [0, 0], draw: 1, up: [-.10, .96, .26] }, R: [[-.84, -.22, -.50], [.26, .24, .93]], fR: FREE }, 'l'],
      [.47, { hips: [0, -38, 0], chest: [2, -56, 0], look: [-10, 0, 0], root: [0, -.09, .01], kL: [.02, 0, .26], kR: [.02, 0, -.20], bow: { aim: [-14, 2], draw: 1, up: [-.12, .90, .42] }, R: [[-.76, -.62, -.20], [-.30, -.20, .90]], fR: 4 }]]),
    // from the knee: she drops under the return shot, cants the bow over and lets it go flat along the floor
    swing2: ra(.64, [[.04, 'draw'], [.22, 'cast']], [
      [.10, { hips: [10, -14, 0], chest: [26, -16, 0], look: [-2, 0, 0], root: [0, -.40, .02], kL: [.04, 0, .34], kR: [.05, .09, -.40], bow: { aim: [-8, 6], draw: .15, up: [-.70, .70, 0] }, fR: PULL }],
      [.20, { hips: [4, -58, 0], chest: [6, -74, 6], look: [-12, 0, -12], root: [0, -.60, -.10], kL: [.05, 0, .36], kR: [.07, .04, -.58], bow: { aim: [2, 0], draw: .98, up: [-.84, .54, 0] } }, 'o'],
      [.30, { hips: [8, -40, 0], chest: [10, -78, 6], look: [-12, 0, -6], root: [0, -.57, .02], bow: { aim: [1, 0], draw: 1, up: [-.78, .56, .22] }, R: [[-.56, -.36, -.74], [-.86, -.10, -.50]], fR: FREE }, 'l'],
      [.42, { hips: [6, -38, 0], chest: [12, -58, 2], look: [-10, 0, 0], root: [0, -.38, .02], kL: [.02, 0, .30], kR: [.04, .06, -.36], bow: { aim: [-16, 4], draw: 1, up: [-.50, .84, .30] }, R: [[-.50, -.70, -.50], [-.30, -.60, -.70]], fR: 4 }]]),
    // the snap: she gives ground while she shoots. The front foot skips back, half a draw at the ribs, the bow all but level, and gone
    swing3: ra(.52, [[.02, 'draw'], [.14, 'cast']], [
      [.065, { hips: [-2, -26, 0], chest: [4, -34, 5], look: [2, 0, 0], root: [0, .02, -.14], kL: [.02, .10, .06], kR: [.03, .05, -.40], bow: { aim: [-24, 4], draw: .20, up: [-.92, .40, 0], reach: .90 }, fR: PULL }],
      [.13, { hips: [-4, -40, 0], chest: [-6, -52, 7], look: [3, 0, -4], root: [0, -.03, -.30], kL: [.02, .02, -.04], kR: [.04, 0, -.58], bow: { aim: [-13, 0], draw: .74, up: [-.96, .28, 0], reach: .97, pole: [-.6, -.1, -.8] } }, 's'],
      [.22, { hips: [-8, -50, 0], chest: [-18, -68, 8], look: [4, 0, 0], root: [0, -.08, -.38], kL: [.02, 0, -.04], bow: { aim: [-9, 0], draw: .74, up: [-.98, .12, .20] }, R: [[-.56, -.70, -.46], [-.78, -.36, -.50]], fR: FREE }, 'l'],
      [.32, { hips: [-1, -38, 0], chest: [2, -46, 3], look: [-8, 0, 0], root: [0, -.07, -.18], kL: [.01, .06, .10], kR: [.02, .0, -.40], bow: { aim: [-30, 6], draw: 1, up: [-.60, .70, .30] }, R: [[-.50, -.80, -.30], [-.40, -.55, .20]], fR: 20 }]]),
    // the push: the arrow is on the string before they are ready for it. She has it out in front of her in both hands, walks through it with the other foot, and bow and string are torn apart from the middle, one hand at the foe, one to the jaw; what is left of the turn goes into the shoulder
    swing4: over('ranger/attack-push-draw', [[0, .02], [.09, .13], [.22, .36], [.31, .44], [.43, .58], [.58, .78]], [[.05, 'draw'], [.22, 'cast']], [
      [.08, { own: { kL: [0, 0, .06], root: [0, -.10, .08] }, hips: [2, 62, -1], chest: [-4, 62, -6], L: { to: [.18, -.24, .36], pole: [.8, -.6, 0], h: [-.34, .90, .20] }, R: { to: [.03, -.20, .46], pole: [-.8, -.5, .2] }, fR: PULL }],
      [.14, { hips: [1, 36, -1], chest: [-3, 38, 2], bow: { aim: [-8, 4], draw: .25, up: [-.66, .75, 0], reach: .84 } }],
      [.20, { hips: [4, 4, 0], chest: [2, 0, 8], bow: { aim: [1, 0], draw: .92, up: [-.66, .75, 0] } }, 'l'],
      [.225, { own: { kL: [0, 0, -.04], root: [-.03, -.17, .18] }, hips: [7, -8, 0], chest: [8, -18, 8], bow: { aim: [1, 0], draw: 1.02, up: [-.66, .75, 0] } }, 'l'],
      [.33, { hips: [9, -11, 0], chest: [13, -29, 6], bow: { aim: [0, 0], draw: 1, up: [-.60, .76, .24] }, R: [[-.86, -.10, -.50], [-.20, .34, .92]], fR: FREE }, 'l'],
      [.45, { own: { kL: [0, 0, .06], root: [-.01, -.10, .06] }, hips: [9, 0, 0], chest: [15, -16, 4], L: BACK, R: [[-.76, -.62, -.10], [-.36, -.20, .90]], fR: 4 }]], { fade: .07, home: .40, nock: [.15, .22], steps: [[.01, .13, 'R', .07], [.12, .21, 'L', .04], [.38, .53, 'R', .06, 0, 'home'], [.52, .66, 'L', .05, 0, 'home']] }),
    // two fingers to the lips, then the whole arm says where; the bow stays low before the front knee, and is brought home round the outside of her shoulder
    cast: ra(.58, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [2, -44, 0], chest: [10, -46, 0], look: [8, -6, 0], root: [0, -.10, -.07], kL: [0, 0, .16], R: { to: [-.05, .10, .19], pole: [-.8, -.5, .1] }, L: [[.42, -.84, .34], [.20, -.55, .80], [.05, .80, .60]], fR: 30 }],
      [.17, { hips: [2, -16, 0], chest: [10, -14, 0], look: [2, 0, 0], root: [0, -.12, .04], kL: [.02, .05, .26], R: { to: [-.20, .06, .42], pole: [-.8, -.6, 0] } }, 'l'],
      [.225, { hips: [2, 2, 0], chest: [8, 18, 0], look: [-2, 0, 0], root: [0, -.13, .10], kL: [.02, 0, .32], R: [[-.10, .08, .99], [.02, .14, .99]], L: [[.66, -.66, -.36], [.62, -.76, .10], [.10, .44, .90]], fR: FREE }, 'l'],
      [.36, { hips: [2, 4, 0], chest: [3, 25, 0], look: [-4, 0, 0], root: [0, -.10, .10], R: [[-.12, .30, .94], [-.02, .46, .88]] }, 'o'],
      [.46, { hips: [1, -16, 0], chest: [2, -4, 0], look: [0, 0, 0], root: [0, -.07, .02], kL: [.01, 0, .24], R: [[-.44, -.66, .50], [-.20, -.10, .95]], L: BACK, fR: 4 }, 's']]),
    // side-arm, low and flat, like a stone over water
    throw: ra(.54, [[.09, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [4, -56, 0], chest: [14, -82, -6], look: [0, 0, 0], root: [0, -.12, -.10], kL: [0, 0, .20], R: [[-.62, -.34, -.70], [-.86, .06, -.50]], L: [[.40, -.66, .62], [.05, -.35, .93], [-.10, .88, .40]], fR: 40 }],
      [.15, { hips: [5, -22, 0], chest: [18, -40, -8], root: [0, -.18, .06], kL: [.02, .04, .34], R: [[-.86, -.40, .10], [-.95, -.20, .20]] }, 'l'],
      [.20, { hips: [6, 6, 0], chest: [22, 12, -8], look: [-2, 0, 0], root: [0, -.21, .16], kL: [.02, 0, .42], kR: [.02, .03, -.24], R: [[-.55, -.40, .74], [-.34, -.16, .93]], L: [[.68, -.62, -.40], [.70, -.70, .10], [.16, .40, .90]], fR: FREE }, 'l'],
      [.26, { hips: [6, 12, 0], chest: [22, 34, -6], root: [0, -.20, .17], R: [[.04, -.24, .97], [.40, -.02, .92]] }, 'l'],
      [.36, { hips: [4, 4, 0], chest: [18, 40, -3], root: [0, -.17, .12], L: BACK, R: [[.30, -.30, .90], [.80, .10, .58]] }, 'o']]),
    // she steps back out of it and sets the bow between: the grip at her breastbone, the upper limb past her left shoulder, the other hand on the lower one, as one holds a door against the wind; it is driven in at her and she gives another hand's breadth
    guard: ra(.46, [], [
      [.08, { hips: [3, -8, 0], chest: [8, 2, 0], look: [2, 0, 0], root: [0, -.16, -.10], kL: [.04, .08, -.02], kR: [.06, 0, .02], L: { to: [.02, -.05, .44], pole: [.8, -.5, .1], h: [.66, .74, .12] }, R: { to: [-.25, -.32, .38], pole: [-.8, -.5, 0] }, fR: 60 }, 'o'],
      [.18, { hips: [6, 6, 0], chest: [16, 14, 0], look: [8, 0, 0], root: [0, -.30, -.24], kL: [.06, 0, -.34], kR: [.06, 0, .10], L: { to: [.02, -.10, .34], pole: [.8, -.5, .1], h: [.60, .79, .06] }, R: { to: [-.24, -.43, .34], pole: [-.8, -.4, 0] } }, 'o'],
      [.31, { hips: [3, -10, 0], chest: [8, -4, 0], look: [2, 0, 0], root: [0, -.18, -.10], kL: [.03, .05, -.04], kR: [.04, 0, -.08], L: BACK, R: { to: [-.26, -.30, .34], pole: [-.8, -.5, 0] }, fR: 30 }]]),
    // like a deer from a snapping twig: down into both knees with the bow across her, and off and away from it, one long hop backwards, and she stands
    guard2: over('ranger/block-spring-back', [[0, .06], [.09, .20], [.16, .30], [.27, .45], [.38, .60], [.58, .84]], [], [
      [.08, { hips: [-4, 1, 4], chest: [13, 6, 6], L: { to: [.02, -.04, .44], pole: [.8, -.5, .1], h: [.62, .78, .10] }, R: { to: [-.25, -.34, .38], pole: [-.8, -.5, 0] }, fR: 60 }, 'o'],
      [.17, { hips: [-6, 1, 5], chest: [15, 12, 8], L: { to: [.04, -.08, .36], pole: [.8, -.5, .1], h: [.56, .82, .04] }, R: { to: [-.22, -.42, .34], pole: [-.8, -.4, 0] } }, 'o'],
      [.30, { hips: [-5, -10, 5], chest: [8, 12, 7], L: { to: [.12, -.10, .42], pole: [.8, -.5, .1], h: [.44, .88, .16] }, R: [[-.90, -.36, .10], [-.76, -.10, .64]], fR: 12 }],
      [.44, { hips: [-1, -22, 3], chest: [-4, -4, 4], L: BACK, R: [[-.60, -.76, .10], [-.36, -.40, .84]], fR: 4 }]], { fade: .06, home: .40 }),
    // the front shoulder is knocked round, the hip goes after it, the front foot loses the floor; the head is the last to know
    hurt: ra(.44, [], [
      [.055, { hips: [-6, -8, 0], chest: [-24, 26, 10], look: [-4, 0, 0], root: [0, -.05, -.16], kL: [.02, .05, .12], kR: [.03, 0, -.34], L: [[.80, -.42, -.44], [.84, -.44, .34], [.50, .80, .30]], R: [[-.50, -.60, .62], [-.62, .10, .76]], fR: 8 }, 'o'],
      [.13, { hips: [0, -4, 0], chest: [-14, 34, 14], look: [-26, 30, 12], root: [0, -.16, -.24], kL: [.02, 0, .10], kR: [.03, 0, -.42], L: [[.76, -.60, -.30], [.80, -.54, .30], [.46, .80, .36]], R: [[-.50, -.76, .40], [-.40, -.34, .86]] }, 'o'],
      [.26, { hips: [6, -24, 0], chest: [18, -16, 2], look: [12, 6, 4], root: [0, -.17, -.14], kR: [.03, 0, -.34], L: BACK }]]),
    // or it takes her in the middle: she folds over it, the free hand goes there, and the eyes come up before the back does
    hurt2: ra(.46, [], [
      [.06, { hips: [22, -28, 0], chest: [50, -30, -4], look: [40, -10, -4], root: [0, -.08, -.24], kL: [0, 0, .06], kR: [.02, .05, -.40], R: { to: [-.02, -.44, .16], pole: [-.9, -.2, -.3] }, L: [[.72, -.36, .60], [.52, -.20, .82], [.40, .90, .10]], fR: 20 }, 'o'],
      [.12, { hips: [26, -30, 0], chest: [56, -32, -4], look: [30, -4, -4], root: [0, -.20, -.29], kR: [.03, 0, -.48] }], [.20, { hips: [22, -32, 3], chest: [50, -38, -2], look: [8, 2, -4], root: [.02, -.29, -.27], kR: [.03, 0, -.48], R: { to: [-.03, -.44, .10], pole: [-.9, -.2, -.3] }, L: [[.64, -.60, .48], [.40, -.56, .74], [.30, .90, -.10]] }, 'o'],
      [.29, { hips: [12, -32, 0], chest: [32, -42, 0], look: [-8, 0, 0], root: [0, -.18, -.17], L: BACK, kL: [0, 0, .14], kR: [.02, 0, -.36] }]]),
    // between the shoulder blades: the chest is thrown out over the front foot, the arms are left behind, and the front foot has to run after them
    hurtB: ra(.42, [], [
      [.055, { hips: [-12, -40, 0], chest: [-28, -46, 0], look: [-34, -10, 0], root: [0, -.05, .14], kL: [.02, .05, .34], L: [[.82, -.30, -.34], [.90, -.20, .20], [.60, .76, .20]], R: [[-.70, -.40, -.56], [-.84, -.10, -.46]], fR: 8 }, 'o'],
      [.14, { hips: [12, -34, 0], chest: [34, -34, 0], look: [22, -4, 0], root: [0, -.24, .32], kL: [.02, 0, .64], kR: [.02, .05, -.20], L: [[.70, -.56, .30], [.60, -.30, .70], [.40, .84, .36]], R: [[-.76, -.50, .10], [-.60, -.10, .76]] }, 'o'],
      [.27, { hips: [8, -32, 0], chest: [16, -42, 0], look: [0, 0, 0], root: [0, -.15, .16], L: BACK, kL: [.02, 0, .46], kR: [.02, 0, -.20] }]]),
    // from her left, over the bow arm: the ribs close on that side, the hips are pushed out to the right and the right foot has to catch them; the bow is hugged low
    hurtL: ra(.42, [], [
      [.055, { hips: [0, -44, -14], chest: [4, -58, -28], look: [2, -20, -34], root: [-.16, -.05, 0], kR: [.14, .05, -.20], L: [[.60, -.70, .40], [-.10, -.60, .80], [-.10, .80, .60]], R: [[-.94, -.10, .10], [-.80, .50, .40]], fR: 8 }, 'o'],
      [.14, { hips: [2, -50, -16], chest: [14, -76, -20], look: [10, -28, -12], root: [-.27, -.20, -.02], kR: [.28, 0, -.24], L: [[.50, -.80, .34], [-.10, -.66, .74], [-.20, .80, .56]], R: [[-.90, -.44, .10], [-.84, -.06, .52]] }, 'o'],
      [.27, { hips: [0, -42, -5], chest: [9, -58, -5], look: [2, -6, 0], root: [-.13, -.13, -.03], kR: [.14, 0, -.20] }]]),
    // from her right, into the open side: she is spun half round to face it, the bow swings out wide, the free arm comes up too late
    hurtR: ra(.42, [], [
      [.055, { hips: [0, -12, 13], chest: [2, 14, 26], look: [2, 30, 34], root: [.16, -.05, -.02], kL: [.14, .05, .20], R: [[-.10, -.90, .42], [.55, -.40, .74]], L: [[.94, -.30, .16], [.90, -.10, .40], [.50, .80, .30]], fR: 8 }, 'o'],
      [.14, { hips: [4, -2, 15], chest: [16, 24, 18], look: [8, -6, 10], root: [.27, -.20, -.02], kL: [.30, 0, .20], R: { to: [-.12, .02, .28], pole: [-.7, -.7, .1] }, L: [[.90, -.44, .10], [.84, -.34, .40], [.46, .80, .40]] }, 'o'],
      [.27, { hips: [2, -22, 5], chest: [10, -22, 5], look: [2, 0, 0], root: [.12, -.13, -.03], kL: [.12, 0, .20] }]]),
    // the bow held across by belly and limb, and shoved off from the chest like a boat from a jetty
    push: ra(.68, [[.13, 'whoosh'], [.26, 'cast']], [
      [.13, { hips: [0, -30, 0], chest: [-6, -22, 0], look: [2, 0, 0], root: [0, -.12, -.12], kL: [0, 0, .16], L: { to: [.20, -.10, .24], h: [.94, .34, 0] }, R: { to: [-.18, -.18, .24], pole: [-.8, -.5, -.3] }, fR: 66 }],
      [.26, { hips: [10, -20, 0], chest: [24, -8, 0], look: [0, 0, 0], root: [0, -.22, .22], kL: [.03, 0, .50], L: { to: [.22, .02, .56], h: [.96, .26, 0] }, R: { to: [-.18, -.06, .54], pole: [-.8, -.6, 0] } }, 's'],
      [.42, { hips: [9, -22, 0], chest: [20, -12, 0], root: [0, -.19, .18], L: BACK, R: { to: [-.18, -.12, .52], pole: [-.8, -.6, 0] } }, 'o']]),
    // the bow goes straight up at the end of her arm, the other hand after it; the heels leave the ground
    raise: ra(.86, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [8, -30, 0], chest: [22, -30, 0], look: [16, 0, 0], root: [0, -.26, 0], L: [[.40, -.86, .30], [.10, -.76, .64], [.60, .60, .50]], R: [[-.30, -.86, .40], [.10, -.60, .80]], fR: 50 }],
      [.36, { hips: [-5, -36, 0], chest: [-16, -46, 0], look: [-34, 0, 0], root: [0, .05, .02], kL: [.02, .05, .16], kR: [.02, .05, -.16], L: [[.20, .94, .26], [.10, .97, .20], [-.50, .84, -.16]], R: [[-.70, .50, .50], [-.50, .80, .34]], fR: 6 }, 's'],
      [.56, { hips: [-4, -34, 0], chest: [-12, -40, 0], look: [-30, 0, 0], root: [0, -.02, .01], L: [[.26, .90, .34], [.16, .94, .30], [-.36, .92, -.06]], R: [[-.80, .26, .50], [-.60, .70, .40]] }, 'o']]),
    // the horn foot of the bow is driven into the floor beside her front boot
    slam: ra(.82, [[.18, 'whoosh'], [.34, 'cast']], [
      [.19, { hips: [-6, -30, 0], chest: [-16, -30, 0], look: [-8, 0, 0], root: [0, .06, -.04], kL: [.02, .12, .16], L: { to: [.22, .40, .30], h: [.10, 1, -.10] }, R: { to: [.04, .20, .34], pole: [-.8, -.3, .2] }, fR: 72 }],
      [.34, { hips: [18, -20, 0], chest: [40, -16, 0], look: [20, 0, 0], root: [0, -.44, .12], kL: [.05, 0, .36], kR: [.05, .06, -.28], L: { to: [.20, -.34, .40], h: [.16, .98, .10] }, R: { to: [.02, -.10, .36], pole: [-.8, -.3, .2] } }, 's'],
      [.50, { hips: [16, -22, 0], chest: [36, -20, 0], look: [8, 0, 0], root: [0, -.39, .10], L: { to: [.22, -.32, .42], h: [.12, .98, .14] } }, 'o'],
      [.65, { hips: [7, -28, 0], chest: [16, -34, 0], look: [0, 0, 0], root: [0, -.20, .04], kL: [.03, 0, .30], kR: [.03, 0, -.24], L: BACK, R: [[-.56, -.76, .20], [-.30, -.44, .84]], fR: 4 }]]),
    // one hand hollowed at her mouth: a hunter calls, she does not roar
    roar: ra(1.02, [[.19, 'roar'], [.34, 'cast']], [
      [.16, { hips: [-3, -30, 0], chest: [-12, -36, 0], look: [-8, 0, 0], root: [0, .02, -.10], R: { to: [-.12, .10, .26], pole: [-.9, -.2, 0] }, L: LOW, fR: 20 }],
      [.34, { hips: [8, -26, 0], chest: [18, -20, 0], look: [-4, 0, 0], root: [0, -.14, .10], kL: [.02, 0, .32], R: { to: [-.09, .13, .22], pole: [-.9, .2, 0] }, L: AWAY, jaw: [16, 0, 0] }, 's'],
      [.62, { hips: [7, -20, 0], chest: [14, -6, 0], look: [-8, 12, 0], root: [.02, -.10, .10], R: { to: [-.06, .14, .23], pole: [-.9, .2, 0] }, jaw: [20, 0, 0] }, 's'],
      [.80, { hips: [2, -30, 0], chest: [6, -26, 0], look: [0, 0, 0], root: [0, -.08, 0], R: [[-.60, -.50, .60], [-.40, -.10, .90]], L: BACK, fR: 4, jaw: [0, 0, 0] }]]),
    // cork out with the teeth, head back, one swallow, and the back of the hand across the mouth
    drink: ra(.76, [[.30, 'cast']], [
      [.13, { chest: [6, -44, 0], look: [10, -10, 0], root: [0, -.08, -.04], R: { to: [-.10, -.04, .26], pole: [-.9, -.5, 0] }, L: LOW, fR: 66 }],
      [.28, { hips: [-2, -34, 0], chest: [-12, -36, 0], look: [-26, -8, 0], root: [0, -.03, -.09], R: { to: [-.02, .17, .22], pole: [-.8, .4, 0] } }, 's'],
      [.46, { chest: [-16, -34, 0], look: [-34, -8, 0], root: [0, -.02, -.10], R: { to: [-.01, .21, .20], pole: [-.8, .5, 0] } }],
      [.60, { hips: [2, -34, 0], chest: [6, -42, 0], look: [2, 0, 0], root: [0, -.08, -.03], R: { to: [-.18, .10, .24], pole: [-.8, .1, 0] } }]]),
    // down on the back knee, the bow laid over the front one, the brow to her fist and the fist to the earth
    pray: ra(2.20, [[.90, 'cast']], [
      [.34, { hips: [8, -30, 0], chest: [16, -26, 0], look: [16, 0, 0], root: [0, -.50, -.02], kL: [.05, 0, .32], kR: [.06, .08, -.40], R: { to: [-.14, -.10, .30], pole: [-.8, -.6, 0] }, L: { to: [.24, -.34, .30], h: [.86, .10, .50] }, fR: 40 }],
      [.80, { hips: [10, -24, 0], chest: [26, -16, 0], look: [40, 0, 0], root: [0, -.62, 0], kR: [.08, .12, -.44], R: { to: [-.02, .06, .24], pole: [-.8, -.3, 0] }, fR: 72 }],
      [1.10, { chest: [28, -14, 0], look: [44, 0, 0], root: [0, -.64, 0], R: { to: [-.02, .05, .23], pole: [-.8, -.3, 0] } }],
      [1.46, { hips: [22, -20, 0], chest: [48, 0, 0], look: [30, 0, 0], root: [0, -.64, .05], R: { to: [-.04, -.50, .34], pole: [-.9, 0, -.2] }, fR: 6 }],
      [1.80, { hips: [8, -30, 0], chest: [18, -28, 0], look: [0, 0, 0], root: [0, -.40, -.02], kR: [.05, .05, -.30], R: [[-.50, -.80, .30], [-.20, -.50, .84]], L: LOW }]]),
    // she has slept sitting on one heel with the bow across her knees. The head comes first, then the bow, then all of her, and she looks left and right before she is up
    wake: ra(2.60, [], [
      [0, { hips: [12, -20, 0], chest: [40, -14, 6], look: [52, 6, 8], root: [0, -.66, -.04], kL: [.08, 0, .26], kR: [.08, .12, -.44], R: { to: [-.10, -.36, .30], pole: [-.8, -.3, 0] }, L: { to: [.24, -.36, .28], h: [.94, .04, .30] }, fR: 20 }],
      [.70, { chest: [36, -14, 4], look: [40, 0, 4], root: [0, -.65, -.04] }],
      [1.10, { hips: [8, -26, 0], chest: [20, -26, 0], look: [0, 26, 0], root: [0, -.60, -.04], L: { to: [.26, -.26, .40], h: [.70, .60, .40] } }],
      [1.50, { chest: [18, -34, 0], look: [0, -30, 0], root: [0, -.56, -.02], R: { to: [-.12, -.40, .34], pole: [-.8, -.3, 0] }, L: LOW }],
      [2.00, { hips: [6, -34, 0], chest: [14, -40, 0], look: [-2, -4, 0], root: [0, -.20, .02], kL: [.02, 0, .22], kR: [.03, 0, -.24], R: [[-.44, -.86, .20], [-.16, -.60, .78]] }]], { full: true, out: .6 }),
    // under a branch at a run: one long lunge with the rear leg trailing, then the other knee comes through, and the bow never leaves her side
    dash: ra(.40, [[.02, 'whoosh']], [
      [.05, { hips: [18, -30, 0], chest: [46, -40, 0], look: [-2, 0, 0], root: [0, -.30, .10], kL: [.02, .06, .52], kR: [.03, .04, -.50], R: [[-.36, -.60, -.71], [-.10, -.96, -.26]], L: [[.40, -.88, -.30], [.18, -.97, .10], [.10, .12, .98]], fR: 40 }, 'o'],
      [.15, { hips: [14, 0, 0], chest: [40, 10, 0], root: [0, -.18, .10], kL: [.02, .10, .02], kR: [.02, .22, .10], R: [[-.36, -.88, -.30], [.10, -.16, .98]], L: [[.36, -.92, -.16], [.16, -.98, .12], [.06, .13, .99]] }, 's'],
      [.27, { hips: [14, 16, 0], chest: [36, 24, 0], root: [0, -.28, .12], kL: [.02, .10, -.50], kR: [.02, .03, .48], R: [[-.34, -.90, .26], [.16, .10, .98]], L: [[.40, -.90, .0], [.16, -.96, .22], [.02, .24, .97]] }, 's']], { fade: .04, full: true }),
    // off the back foot: the front knee comes up to the ribs, the other leg is left hanging behind like a deer's; she comes down on one heel, goes deep into that knee with a hand on the floor, and rises out of it
    leap: ra(.98, [[.10, 'jump'], [.58, 'hit']], [
      [.09, { hips: [14, -30, 0], chest: [34, -34, 0], look: [-4, 0, 0], root: [0, -.42, -.06], kL: [.03, 0, .20], kR: [.04, 0, -.24], R: [[-.50, -.40, -.77], [-.50, -.10, -.86]], L: LOW, fR: 20 }],
      [.22, { hips: [6, -26, 0], chest: [8, -20, 0], look: [6, 0, 0], root: [0, .12, .06], kL: [.05, .56, .40], kR: [.05, .16, -.62], R: [[-.84, .16, -.50], [-.90, .10, -.40]], L: [[.60, -.06, .80], [.44, .10, .90], [.40, .90, .10]] }, 's'],
      [.40, { hips: [14, -22, 0], chest: [26, -16, 0], look: [16, 0, 0], root: [0, .10, .04], kL: [.06, .66, .34], kR: [.06, .40, -.56], R: [[-.90, -.06, .20], [-.80, -.20, .56]], L: [[.76, -.14, -.60], [.80, -.10, -.56], [.40, .76, .50]] }, 's'],
      [.53, { hips: [10, -18, 0], chest: [20, -10, 0], look: [16, 0, 0], root: [0, .02, .02], kL: [.05, .10, .34], kR: [.07, .26, -.36], R: [[-.60, -.40, .68], [-.40, -.60, .70]] }, 's'],
      [.63, { hips: [24, -18, 0], chest: [54, 0, 0], look: [14, 0, 0], root: [0, -.66, .08], kL: [.08, 0, .34], kR: [.10, .10, -.44], R: { to: [-.14, -.58, .34], pole: [-.9, 0, -.2] }, L: AWAY, fR: 4 }, 'l'],
      [.75, { hips: [20, -22, 0], chest: [44, -10, 0], look: [2, 0, 0], root: [0, -.58, .07], R: { to: [-.18, -.52, .34], pole: [-.9, 0, -.2] } }, 'l']], { full: true }),
    // the bow is held out ahead and flat like a yoke, the other hand open against the grip, and whatever goes through it leans on her: rear knee, front knee, rear knee
    channel: { ...ra(1, [[.10, 'cast']], [
      [.01, { hips: [6, -18, 0], chest: [14, -8, 0], look: [0, 0, 0], root: [0, -.18, .12], kL: [.03, 0, .40], kR: [.04, 0, -.28], L: { to: [.12, .00, .60], h: [-.96, .26, .06] }, R: { to: [-.02, .00, .55], pole: [-.8, -.6, 0] }, fR: 12 }],
      [.25, { hips: [0, -26, 0], chest: [-4, -20, -4], look: [2, 0, 0], root: [0, -.28, -.08], L: { to: [.14, .02, .54], h: [-.98, .10, .06] }, R: { to: [-.02, .02, .49], pole: [-.8, -.6, 0] } }, 's'],
      [.55, { hips: [10, -14, 0], chest: [20, -2, 3], look: [0, 0, 0], root: [0, -.24, .20], L: { to: [.10, .03, .60], h: [-.92, .36, .06] }, R: { to: [-.04, .03, .55], pole: [-.8, -.6, 0] } }, 's'],
      [.78, { hips: [2, -24, 0], chest: [2, -16, -3], root: [0, -.20, -.02], L: { to: [.14, .04, .56], h: [-.98, .16, .06] }, R: { to: [-.02, .04, .51], pole: [-.8, -.6, 0] } }, 's'],
      [1, { hips: [6, -18, 0], chest: [14, -8, 0], look: [0, 0, 0], root: [0, -.18, .12], L: { to: [.12, .00, .60], h: [-.96, .26, .06] }, R: { to: [-.02, .00, .55], pole: [-.8, -.6, 0] } }, 's']], { loop: true, stay: true, fade: .14 }) },
    // round on the balls of her feet with the bow held out flat for a scythe and the other hand low against it; with every half turn the knees change and the arms change places in height
    whirl: { ...ra(.74, [], [
      [.01, { hips: [6, -6, 4], chest: [12, 6, 6], look: [4, 20, 0], root: [.02, -.22, 0], kL: [.10, 0, .12], kR: [.08, .22, -.14], L: [[.90, .16, .40], [.96, .20, .20], [.90, .16, -.40]], R: [[-.86, -.46, -.20], [-.80, -.50, -.34]], fR: 12 }],
      [.185, { hips: [10, 8, -4], chest: [18, 22, -6], look: [8, 34, 0], root: [-.02, -.32, 0], kL: [.08, .20, .14], kR: [.12, 0, -.12], L: [[.90, -.34, .26], [.94, -.26, .20], [.92, -.10, -.38]], R: [[-.94, .20, -.26], [-.92, .30, -.26]] }, 's'],
      [.37, { hips: [4, -8, 5], chest: [6, 4, 8], look: [2, 18, 0], root: [.02, -.14, 0], kL: [.10, 0, -.10], kR: [.08, .26, .12], L: [[.86, .34, .36], [.92, .36, .16], [.90, .30, -.32]], R: [[-.80, -.56, -.10], [-.86, -.44, -.26]] }, 's'],
      [.555, { hips: [12, 10, -5], chest: [22, 20, -8], look: [10, 32, 0], root: [-.02, -.34, 0], kL: [.08, .24, -.12], kR: [.12, 0, .12], L: [[.90, -.40, .10], [.94, -.34, .06], [.90, -.20, -.40]], R: [[-.92, .10, -.40], [-.90, .16, -.42]] }, 's'],
      [.74, { hips: [6, -6, 4], chest: [12, 6, 6], look: [4, 20, 0], root: [.02, -.22, 0], kL: [.10, 0, .12], kR: [.08, .22, -.14], L: [[.90, .16, .40], [.96, .20, .20], [.90, .16, -.40]], R: [[-.86, -.46, -.20], [-.80, -.50, -.34]] }, 's']], { loop: true, stay: true, slide: true, fade: .12 }) },
    // the blow turns her about; the hip goes down first, then the shoulder, and she lies on the side with the bow under her
    die: act('~magic/react-death-right', [[0, .1], [.44, .80], [.80, 1.14], [1.08, 1.30], [1.18, 1.35], [1.54, 1.76], [1.74, 1.98], [1.88, 2.17], [2.56, 2.22]], [[1.62, 'fall']], { hold: true, full: true, fade: .08, keys: [[0, { neck: [0, 0, 0] }], [.18, { chest: [-10, -46, 6], head: [-16, -20, 10] }], [.5, { chest: [6, -20, 4], head: [6, -10, 8] }], [1.30, { chest: [16, 0, 0], head: [20, 0, 6] }]] }),
  },
  // what everybody waits for
  signs: {
    // her hand is the bird: spread out over her head it turns with it once; it shuts and drops, and all of her goes down behind it; it takes hold, and then she tears, back on her heels, once and once more, until something comes off, and up goes the hand with it, open, and she looks after it
    signature: ra(1.52, [[.10, 'whoosh'], [.44, 'whoosh'], [.55, 'cast'], [1.0, 'whoosh']], [
      [.13, { hips: [6, -40, 0], chest: [16, -54, 4], look: [-10, 0, 0], root: [-.02, -.22, -.08], kL: [.02, 0, .18], kR: [.06, 0, -.26], R: [[-.50, -.80, -.30], [-.50, -.60, .60]], L: [[.86, -.50, .10], [.80, -.36, .48], [.12, .70, .70]], fR: 10 }],
      [.24, { hips: [-4, -24, 2], chest: [-14, -22, 4], look: [-20, 2, 0], root: [.0, .0, -.06], R: { to: [-.03, .10, .19], pole: [-.95, .1, .2], h: [.7, .6, .2] }, L: [[.94, -.20, .10], [.92, -.10, .36], [.30, .80, .52]], fR: 46 }],
      [.33, { hips: [-6, -20, 3], chest: [-20, -14, 8], look: [-30, 4, 0], root: [.02, .07, -.06], kL: [.04, .04, .10], kR: [.06, .04, -.20], R: { to: [-.03, .13, .17], pole: [-.95, .2, .1], h: [.7, .6, .2] }, L: [[.94, .06, -.30], [.96, .10, -.24], [0.57, 0.80, -0.19]], fR: 46 }],
      [.44, { hips: [-6, 6, 6], chest: [-22, 28, 14], look: [-30, 8, 0], root: [.04, .10, -.04], R: [[-.40, .90, .10], [-.16, .97, .16]], L: [[.90, .04, -.44], [.90, .10, -.42], [0.46, 0.87, -0.18]], fR: 0 }],
      [.55, { hips: [22, 24, 0], chest: [48, 42, -4], look: [-34, 0, 0], root: [.02, -.48, .36], kL: [.04, 0, .58], kR: [.06, .04, -.36], R: [[-.06, -.34, .94], [.0, -.48, .87]], L: [[.80, .16, -.58], [.78, .24, -.58], [0.21, 0.98, -0.01]], fR: 30 }, 'l'],
      [.62, { hips: [24, 24, 0], chest: [52, 42, -4], look: [-36, 0, 0], root: [.02, -.52, .39], kR: [.06, .04, -.38], R: [[-.08, -.42, .90], [.02, -.58, .81]], fR: 74 }, 'o'],
      [.74, { hips: [-2, -34, 0], chest: [-12, -58, 0], look: [4, 0, 0], root: [-.02, -.34, -.22], kL: [.04, 0, .50], kR: [.10, .0, -.34], R: [[-.72, -.10, -.68], [-.24, .10, .96]], L: [[.88, -.06, .46], [.90, -.10, .42], [-.06, .92, .38]] }, 'l'],
      [.85, { hips: [12, -8, 0], chest: [22, -18, 0], look: [-4, 0, 0], root: [0, -.38, .02], R: [[-.50, -.70, .40], [-.10, -.44, .90]], L: [[.80, -.30, .50], [.74, -.30, .60], [.0, .90, .44]] }],
      [.97, { hips: [-4, -40, 2], chest: [-18, -68, 6], look: [2, 0, 0], root: [-.04, -.36, -.28], kL: [.04, 0, .50], kR: [.10, 0, -.34], R: [[-.76, .02, -.64], [-.30, .24, .92]], L: [[.62, -.44, .64], [.44, -.50, .74], [.30, .84, .46]] }, 'l'],
      [1.10, { hips: [-8, -10, -4], chest: [-24, -4, -10], look: [-44, -6, 0], root: [.0, .06, -.06], kL: [.03, 0, .20], kR: [.10, 0, -.34], R: [[-.50, .80, .34], [-.40, .86, .30]], L: [[.80, -.56, -.20], [.76, -.60, .20], [.36, .80, .48]], fR: 0 }],
      [1.24, { hips: [-6, -14, -2], chest: [-20, -10, -6], look: [-40, -4, 0], root: [.0, .02, -.05], kR: [.05, .0, -.16], R: [[-.62, .70, .34], [-.50, .80, .34]], L: BACK }, 'o']], { soles: [[.52, .70, 'R', 45]] }),
    // the whole line of dead archers looks at her bow. Down behind her with it; up as a standard, on her toes and one knee, until nobody breathes; and it is cut down to the ground, and she goes as far after it as her legs are long
    great: ra(1.70, [[.22, 'whoosh'], [.68, 'whoosh'], [.76, 'cast']], [
      [.20, { hips: [8, -46, 0], chest: [22, -72, 6], look: [4, 0, 0], root: [-.04, -.36, -.14], kL: [.02, 0, .16], kR: [.10, 0, -.28], L: [[.90, -.40, .20], [.82, -.24, .52], [.10, .50, .86]], R: [[-.70, -.50, -.50], [-.80, -.30, -.40]], fR: 30 }],
      [.33, { hips: [0, -34, 0], chest: [2, -42, 2], look: [-10, 0, 0], root: [-.01, -.12, -.06], kL: [.02, .24, .26], L: [[.82, .44, .36], [.70, .62, .36], [.20, .92, .34]] }],
      [.385, { hips: [-4, -27, 0], chest: [-9, -26, 1], look: [-17, 0, 0], root: [.0, -.03, -.04], kL: [.01, .37, .30], kR: [.06, .02, -.14], L: [[.64, .68, .36], [.40, .82, .40], [.72, .60, -.35]] }],
      [.44, { hips: [-8, -20, 0], chest: [-20, -10, 0], look: [-24, 0, 0], root: [.0, .06, -.02], kL: [.0, .50, .34], kR: [.02, .03, -.02], L: [[.44, .86, .26], [.10, .98, .16], [.99, .10, .05]], R: [[-.66, -.70, -.20], [-.50, -.80, .20]], fR: 60 }],
      [.64, { hips: [-10, -16, 0], chest: [-26, -4, 2], look: [-28, 0, 0], root: [.0, .10, -.06], kL: [.0, .60, .36], kR: [.02, .07, -.02], L: [[.42, .88, .20], [.04, .99, .08], [.99, .04, .10]], R: [[-.70, -.66, -.30], [-.60, -.76, .10]], fR: 74 }],
      [.70, { hips: [6, -6, 0], chest: [12, 6, 0], look: [-20, 0, 0], root: [.01, -.16, .16], kL: [.02, .30, .56], L: [[.22, .34, .92], [.08, .36, .93], [.99, .06, .10]] }, 'l'],
      [.76, { hips: [22, 6, 0], chest: [42, 18, 0], look: [-34, 0, 0], root: [.02, -.54, .40], kL: [.04, 0, .70], kR: [.06, .05, -.44], L: [[.16, -.50, .86], [.08, -.62, .78], [.98, .10, .10]], R: [[-.60, .50, -.64], [-.50, .66, -.56]], fR: 4 }, 'l'],
      [.96, { hips: [24, 8, 0], chest: [46, 24, 0], look: [-36, -6, 0], root: [.02, -.60, .43], kL: [.04, 0, .71], kR: [.06, .06, -.46], L: [[.20, -.56, .80], [.12, -.66, .74], [.98, .06, .12]], R: [[-.62, .40, -.68], [-.52, .54, -.66]] }, 'o'],
      [1.05, { hips: [20, 0, 0], chest: [38, 10, 0], look: [-34, 0, 0], root: [.02, -.52, .36], L: [[.66, .0, .75], [.66, .12, .74], [.66, .74, .14]] }],
      [1.13, { hips: [16, -8, 0], chest: [34, -4, 0], look: [-34, 0, 0], root: [.01, -.42, .27], L: [[.84, -.10, .54], [.84, -.04, .54], [.06, .95, .30]] }, 's'],
      [1.30, { hips: [6, -20, 0], chest: [12, -24, 0], look: [-6, 0, 0], root: [0, -.22, .10], kL: [.02, 0, .34], kR: [.04, 0, -.24], L: [[.90, -.38, .22], [.86, -.24, .44], [.0, .60, .80]], R: [[-.56, -.80, .0], [-.40, -.56, .70]], fR: 4 }]], { soles: [[.74, 1.06, 'R', 45]] }),
  },
  skills: {
    // three on the string, the bow laid flat: she sinks wide, and the loose fans out with her hips
    'Multishot': ra(.66, [[.05, 'draw'], [.22, 'cast']], [
      [.09, { hips: [2, -52, 0], chest: [6, -64, 0], look: [2, 0, 0], root: [-.04, -.12, -.04], kL: [.06, 0, .24], kR: [.10, 0, -.24], bow: { aim: [-6, -8], draw: .1, up: [-1, .10, 0] }, fR: PULL }],
      [.21, { hips: [2, -60, 0], chest: [2, -80, -4], look: [2, 6, -4], root: [-.06, -.24, -.08], kL: [.10, 0, .30], kR: [.16, 0, -.28], bow: { aim: [0, -14], draw: .95, up: [-1, .04, 0] } }, 'o'],
      [.30, { hips: [2, -30, 0], chest: [0, -48, 4], look: [2, 0, 0], root: [.04, -.26, .04], bow: { aim: [0, 16], draw: 1, up: [-.98, .06, .2] }, R: [[-.88, -.20, -.40], [-.98, .02, -.10]], fR: FREE }, 'l'],
      [.42, { hips: [2, -26, 0], chest: [4, -38, 2], root: [.05, -.18, .02], kR: [.08, 0, -.22], bow: { aim: [-14, 26], draw: 1, up: [-.86, .46, .2] }, R: [[-.80, -.50, -.30], [-.86, -.36, .30]], fR: 14 }]]),
    // the long one: the whole body is drawn like the bow is, back over the back leg, and goes after the arrow when it leaves
    'Piercing Arrow': ra(.74, [[.05, 'draw'], [.27, 'cast']], [
      [.10, { hips: [-2, -44, 0], chest: [0, -56, 0], look: [2, 0, 0], root: [0, -.10, -.10], kL: [0, .03, .30], kR: [.02, 0, -.26], bow: { aim: [6, 0], draw: .15, up: [-.10, 1, 0] }, fR: PULL }],
      [.255, { hips: [-6, -54, 0], chest: [-14, -78, 0], look: [4, 0, -8], root: [0, -.20, -.26], kL: [0, 0, .40], kR: [.04, 0, -.32], bow: { aim: [3, 0], draw: 1.12, up: [-.10, 1, 0] } }, 'o'],
      [.34, { hips: [8, -46, 0], chest: [12, -74, 0], look: [2, 0, 0], root: [0, -.30, .20], kL: [.02, 0, .56], kR: [.04, .06, -.34], bow: { aim: [2, 0], draw: 1, up: [-.06, .92, .38] }, R: [[-.36, -.14, -.92], [-.50, .02, -.86]], fR: FREE }, 'l'],
      [.50, { hips: [6, -40, 0], chest: [10, -60, 0], root: [0, -.22, .15], kL: [.02, 0, .46], bow: { aim: [-10, 0], draw: 1, up: [-.06, .80, .60] }, R: [[-.50, -.40, -.76], [-.36, -.10, -.92]], fR: 14 }]]),
    // the bird needs no aim, only a throw: from the toes, well out to her left and wide of everything; then she turns back, bow down, and leads it across with two fingers until it is where she wants it
    'Guided Arrow': ra(.78, [[.03, 'draw'], [.22, 'cast']], [
      [.09, { hips: [2, -26, 0], chest: [8, -18, 0], look: [-2, 24, 0], root: [.02, -.12, .02], kL: [.02, 0, .28], bow: { aim: [-6, 44], draw: .10, up: [-.20, .97, 0] }, fR: PULL }],
      [.215, { hips: [-4, -12, 0], chest: [-12, -20, -8], look: [-12, 42, 0], root: [.05, .03, -.05], kL: [.03, .05, .26], kR: [.03, .05, -.20], bow: { aim: [8, 54], draw: .96, up: [-.12, .97, 0] } }, 'o'],
      [.31, { hips: [-2, -8, 0], chest: [-8, -24, -6], look: [-12, 42, 0], root: [.06, -.03, .04], bow: { aim: [4, 56], draw: 1, up: [0, .97, .2] }, R: [[-.84, -.22, -.50], [.10, .30, .94]], fR: 40 }, 'l'],
      [.41, { hips: [6, 4, 0], chest: [12, 30, 0], look: [-4, 22, 0], root: [.02, -.18, .14], kR: [.03, .03, -.24], R: [[.14, -.10, .98], [.52, .06, .84]], L: AWAY }, 's'],
      [.55, { hips: [3, -12, 0], chest: [8, 4, 0], look: [-2, -10, 0], root: [0, -.12, .08], R: [[-.46, -.06, .88], [-.34, .04, .92]] }, 'l'],
      [.66, { hips: [2, -26, 0], chest: [4, -24, 0], look: [0, -16, 0], root: [-.02, -.08, .02], R: [[-.78, -.30, .56], [-.76, -.16, .62]], L: BACK }]]),
    // four plucks in one breath from a low straddle: the hand hardly leaves the string, the shoulders rattle, and she creeps sideways while it lasts
    'Strafe': ra(.80, [[.04, 'draw'], [.12, 'cast']], [
      [.055, { hips: [6, -46, 0], chest: [12, -58, 0], look: [0, 0, 0], root: [-.04, -.18, 0], kL: [.08, 0, .20], kR: [.14, 0, -.20], bow: { aim: [-3, 10], draw: .22, up: [-.46, .88, 0] }, fR: PULL }],
      [.12, { chest: [8, -70, 3], root: [-.06, -.22, -.03], bow: { aim: [0, 9], draw: .60, up: [-.46, .88, 0] } }, 's'],
      ...[[.18, .24, 4], [.30, .36, -2], [.42, .48, -9]].flatMap(([a, b, y], i) => [[a, { chest: [14, -56 + y, -2], hips: [6, -42 + y * .6, 0], root: [-.02 + i * .03, -.25, .02], kL: [.10 + i * .02, 0, .20], bow: { aim: [-3, y], draw: .22, up: [-.46, .88, 0] } }, 's'], [b, { chest: [7, -72 + y, 4], root: [-.03 + i * .03, -.22, -.03], bow: { aim: [0, y], draw: .58, up: [-.46, .88, 0] } }, 's']]),
      [.56, { hips: [2, -40, 0], chest: [2, -66, 0], look: [0, 0, 0], root: [0, -.16, -.04], bow: { aim: [-6, -6], draw: 1, up: [-.40, .88, .24] }, R: [[-.76, -.24, -.60], [-.92, -.04, -.40]], fR: FREE }, 'l']], { nock: [.06, .48] }),
    // up over the hedge: she leans back from the front knee until the arrowhead has the clouds in it, and stays to see it go
    'Rain of Arrows': ra(.98, [[.08, 'draw'], [.32, 'cast']], [
      [.14, { hips: [4, -40, 0], chest: [10, -54, 0], look: [-6, 0, 0], root: [0, -.16, -.02], kL: [.02, 0, .24], kR: [.04, 0, -.26], bow: { aim: [14, 0], draw: .1, up: [-.3, 1, 0] }, fR: PULL }],
      [.31, { hips: [-10, -50, 0], chest: [-30, -70, 0], look: [-40, 0, 0], root: [0, -.20, -.14], kL: [.02, 0, .36], kR: [.05, 0, -.30], bow: { aim: [56, 0], draw: 1, up: [-.2, .5, -.8] } }, 'o'],
      [.39, { hips: [-10, -54, 0], chest: [-36, -80, 0], look: [-44, 0, 0], root: [0, -.14, -.18], bow: { aim: [54, 0], draw: 1, up: [-.2, .7, -.5] }, R: [[-.50, -.50, -.70], [-.50, -.10, -.86]], fR: FREE }, 'l'],
      [.62, { hips: [-6, -46, 0], chest: [-22, -66, 0], look: [-34, 0, 0], root: [0, -.08, -.08], kL: [.02, 0, .28], bow: { aim: [30, 6], draw: 1, up: [-.2, .9, 0] }, R: [[-.60, -.74, -.30], [-.54, -.60, .30]], fR: 4 }]]),
    // down on the back knee, cheek to the string, and then nothing at all for as long as she dares
    'Sniper Shot': ra(1.10, [[.10, 'draw'], [.56, 'cast']], [
      [.17, { hips: [8, -44, 0], chest: [14, -56, 0], look: [2, 0, 0], root: [0, -.44, -.02], kL: [.04, 0, .40], kR: [.06, .08, -.40], bow: { aim: [-8, 0], draw: .08, up: [-.10, 1, 0] }, fR: PULL }],
      [.42, { hips: [4, -52, 0], chest: [4, -76, 0], look: [-4, 0, -12], root: [0, -.60, -.05], kL: [.04, 0, .44], kR: [.08, .12, -.46], bow: { aim: [0, 0], draw: 1.02, up: [-.06, 1, 0] } }, 'o'],
      [.555, { hips: [3, -53, 0], chest: [2, -80, 0], look: [-3, 0, -14], root: [0, -.62, -.07], bow: { aim: [0, 0], draw: 1.10, up: [-.06, 1, 0] } }, 'l'],
      [.63, { hips: [0, -56, 0], chest: [-8, -88, 0], look: [-8, 0, -4], root: [0, -.57, -.13], bow: { aim: [2, 0], draw: 1, up: [-.04, .95, .30] }, R: [[-.44, -.20, -.88], [-.80, -.06, -.60]], fR: FREE }, 'l'],
      [.82, { hips: [4, -46, 0], chest: [4, -66, 0], look: [-10, 0, 0], root: [0, -.44, -.05], kR: [.05, .07, -.38], bow: { aim: [-14, 0], draw: 1, up: [-.10, .84, .50] }, R: [[-.56, -.56, -.60], [-.44, -.40, -.60]], fR: 4 }]]),
    // she blows out the clock in her right hand: a long breath in, lips to the fingers, and then she goes up on her toes with the arm after the seeds
    'Windrunner': ra(.98, [[.18, 'whoosh'], [.34, 'cast']], [
      [.18, { hips: [-4, -34, 0], chest: [-14, -34, 0], look: [-4, -4, 0], root: [0, -.02, -.10], kL: [0, 0, .16], R: { to: [-.04, .10, .30], pole: [-.8, -.6, 0] }, L: LOW, fR: 62 }],
      [.34, { hips: [8, -30, 0], chest: [20, -30, 0], look: [16, -4, 0], root: [0, -.12, .06], kL: [0, 0, .24], R: { to: [-.03, .12, .24], pole: [-.8, -.6, 0] } }, 's'],
      [.44, { hips: [0, -10, 0], chest: [2, 0, 0], look: [-4, 0, 0], root: [0, .04, .12], kL: [.02, 0, .28], kR: [.02, .06, -.18], R: { to: [-.12, .18, .52], pole: [-.8, -.6, 0] }, L: AWAY, fR: 10 }, 's'],
      [.66, { hips: [-4, 2, 0], chest: [-10, 14, 0], look: [-14, -6, 0], root: [0, .07, .10], L: BACK, R: [[-.62, .56, .54], [-.52, .80, .30]], fR: 0 }, 'o']]),
    // she folds up small under the bow, and opens straight up like a jack-knife: one arrow, for the swifts. It is so far over that she has to take a step back to stay under it
    'Arrow Storm': ra(1.26, [[.14, 'draw'], [.42, 'cast']], [
      [.17, { hips: [20, -26, 0], chest: [42, -40, 0], look: [18, 0, 0], root: [0, -.46, 0], kL: [.08, 0, .18], kR: [.10, 0, -.20], bow: { aim: [-34, 10], draw: .06, up: [-.5, .86, .3], reach: .94 }, fR: PULL }],
      [.30, { hips: [0, -40, 0], chest: [-6, -56, 0], look: [-24, 4, 0], root: [0, -.12, 0], bow: { aim: [36, 14], draw: .60, up: [-.6, .7, -.4] } }, 's'],
      [.415, { hips: [-10, -44, 0], chest: [-34, -64, -6], look: [-50, 4, 0], root: [0, .05, -.04], kL: [.04, .05, .18], kR: [.06, .05, -.20], bow: { aim: [68, 24], draw: 1.02, up: [-.7, 0, -.7] } }, 'o'],
      [.51, { hips: [-10, -44, 0], chest: [-38, -70, -8], look: [-54, 4, 0], root: [0, -.10, -.22], kL: [.04, 0, .16], kR: [.06, .10, -.48], bow: { aim: [70, 26], draw: 1, up: [-.6, .1, -.8] }, R: [[-.66, -.60, -.46], [-.76, -.56, -.30]], fR: FREE }, 'l'],
      [.68, { hips: [-4, -40, 0], chest: [-24, -60, -4], look: [-48, 4, 0], root: [0, -.22, -.32], kR: [.07, 0, -.60], bow: { aim: [52, 30], draw: 1, up: [-.5, .6, -.5] }, R: [[-.80, -.50, -.10], [-.86, -.40, .30]], fR: 6 }, 's'],
      [.92, { hips: [2, -36, 0], chest: [0, -44, 0], look: [-30, 0, 0], root: [0, -.12, -.16], kL: [.02, 0, .14], kR: [.03, 0, -.40], bow: { aim: [8, 14], draw: 1, up: [-.4, .8, -.2] }, R: [[-.64, -.76, .10], [-.50, -.70, .50]], fR: 14 }]]),
    // nobody whistles for a wolf: the flat hand on the thigh, twice, the second time from the knees; and then it is held out low over the floor, about as high as they will be: here, both of you
    'Wolf Companion': ra(.94, [[.14, 'whoosh'], [.30, 'cast']], [
      [.10, { hips: [2, -20, 0], chest: [4, -14, 4], look: [4, 14, 0], root: [.02, -.06, -.03], kR: [.08, 0, -.16], R: [[-.86, -.44, .24], [-.80, -.10, .60]], L: AWAY, fR: 4 }],
      [.17, { hips: [6, -16, 0], chest: [14, -10, -6], look: [2, 14, 0], root: [.0, -.20, .0], R: { to: [-.27, -.52, .16], pole: [-.9, .1, -.5] } }, 'l'],
      [.235, { hips: [6, -14, 0], chest: [8, -6, 2], look: [0, 10, 0], root: [.0, -.17, .02], R: [[-.80, -.56, .20], [-.66, -.40, .64]] }, 'o'],
      [.32, { hips: [4, -14, 0], chest: [8, -6, -4], look: [0, 8, 0], root: [.0, -.52, .02], kL: [.05, 0, .34], kR: [.07, .10, -.42], R: [[-.44, -.60, .66], [-.10, -.10, .99]] }, 'l'],
      [.46, { hips: [6, -4, 0], chest: [14, 10, -4], look: [-6, 10, 0], root: [.0, -.58, .06], R: [[-.30, -.50, .81], [-.06, .06, .99]] }, 'o'],
      [.60, { hips: [5, -8, 0], chest: [10, 4, 4], look: [-8, 18, 6], root: [.0, -.55, .04], R: [[-.40, -.56, .72], [-.20, -.04, .98]] }, 's'],
      [.76, { hips: [4, -20, 0], chest: [8, -14, 0], look: [-2, 4, 0], root: [0, -.24, .02], kL: [.03, 0, .28], kR: [.05, .03, -.24], R: [[-.54, -.76, .34], [-.30, -.56, .77]], L: BACK }]]),
    // the foot of the bow goes into the ground before her front boot, both hands on it, and she turns it like a key
    'Entangling Roots': ra(.92, [[.20, 'whoosh'], [.34, 'cast']], [
      [.15, { hips: [-2, -26, 0], chest: [-6, -16, 0], look: [4, 0, 0], root: [0, .02, -.04], kL: [.02, 0, .10], L: { to: [.10, .10, .44], h: [.10, 1, 0] }, R: { to: [-.02, -.10, .42], pole: [-.8, -.6, 0] }, fR: 70 }],
      [.26, { hips: [14, -20, 0], chest: [28, -10, 0], look: [20, 0, 0], root: [0, -.30, .06], kL: [.04, 0, .20], kR: [.04, .03, -.24], L: { to: [.14, -.38, .46], h: [-.24, .94, .20] }, R: { to: [-.02, -.20, .40], pole: [-.8, -.6, 0] } }, 'l'],
      [.35, { hips: [16, -6, 0], chest: [32, 20, -6], look: [22, 0, 0], root: [0, -.38, .08], L: { to: [.20, -.42, .44], h: [-.52, .80, .24] }, R: { to: [-.02, -.24, .44], pole: [-.8, -.6, 0] } }, 'l'],
      [.50, { hips: [16, 2, 0], chest: [32, 34, -8], look: [14, 0, 0], root: [0, -.40, .08], L: { to: [.22, -.42, .42], h: [-.62, .76, .20] }, R: { to: [.02, -.27, .48], pole: [-.8, -.6, 0] } }, 'o'],
      [.66, { hips: [10, -14, 0], chest: [18, 6, 0], look: [0, 0, 0], root: [0, -.24, .04], L: BACK, R: [[-.50, -.80, .30], [-.10, -.50, .86]], fR: 20 }]]),
    // out of the hip, and from far too low: the bow comes up with the shot like a cat's paw
    'Poison Ivy Shot': ra(.62, [[.06, 'draw'], [.25, 'cast']], [
      [.10, { hips: [10, -50, 0], chest: [24, -66, 0], look: [6, 0, 0], root: [0, -.24, -.10], kL: [0, 0, .24], kR: [.04, 0, -.28], bow: { aim: [-40, 6], draw: .2, up: [-.74, .60, .3] }, fR: PULL }],
      [.20, { hips: [6, -54, 0], chest: [16, -78, 4], look: [2, 0, -4], root: [0, -.30, -.14], bow: { aim: [-26, 4], draw: .80, up: [-.80, .56, .2], pole: [-.5, -.2, -.9] } }, 'o'],
      [.25, { hips: [0, -46, 0], chest: [2, -68, 0], look: [0, 0, 0], root: [0, -.14, .02], kL: [.02, 0, .32], bow: { aim: [6, 0], draw: .84, up: [-.66, .74, 0], pole: [-.5, -.2, -.9] } }, 'l'],
      [.32, { hips: [-4, -42, 0], chest: [-12, -66, 0], look: [-2, 0, 0], root: [0, -.04, .10], kR: [.03, .06, -.22], bow: { aim: [24, 0], draw: 1, up: [-.50, .84, -.2] }, R: [[-.56, -.70, -.44], [-.60, -.40, -.60]], fR: FREE }, 'l']]),
    // the wrist is a perch: fist closed, forearm level, held out to the side and still while she looks up; then somebody lands on it, the arm goes down with the weight and springs up again; it treads, she gives with the elbow, and they look at each other
    'Hawk Companion': ra(1.04, [[.20, 'whoosh'], [.32, 'cast']], [
      [.14, { hips: [4, -28, 0], chest: [16, -4, 4], look: [6, 0, 0], root: [0, -.16, .02], R: { to: [.10, -.16, .30], pole: [-.7, -.7, .2] }, L: LOW, fR: 74 }],
      [.25, { hips: [0, -36, 0], chest: [-6, -34, 0], look: [-32, -20, 0], root: [0, -.03, -.04], kL: [.02, .03, .16], R: [[-.86, .10, .40], [-.20, .94, .20]], L: [[.62, -.76, -.20], [.70, -.66, .26], [.50, .60, .62]] }, 'l'],
      [.34, { hips: [-2, -38, 0], chest: [-12, -40, 0], look: [-40, -30, 0], root: [.01, .01, -.05], R: [[-.84, .26, .40], [-.16, .96, .20]] }, 'l'],
      [.43, { hips: [4, -44, -6], chest: [8, -48, 14], look: [-8, -44, 0], root: [-.05, -.20, -.05], kL: [.02, 0, .18], R: [[-.80, -.46, .36], [-.56, .70, .44]] }, 'l'],
      [.56, { hips: [-1, -42, -1], chest: [-4, -46, 0], look: [-18, -44, 8], root: [-.01, -.06, -.03], R: [[-.86, -.20, .40], [-.50, .76, .40]] }, 'o'],
      [.70, { hips: [2, -36, -3], chest: [6, -36, 4], look: [0, -44, -6], root: [-.03, -.12, -.03], R: [[-.80, -.44, .40], [-.70, .40, .60]] }, 's'],
      [.84, { hips: [0, -34, -1], chest: [2, -30, 2], look: [-4, -24, 2], root: [-.01, -.07, -.03], R: [[-.76, -.56, .36], [-.60, .10, .78]], L: BACK, fR: 60 }, 's']]),
    // she stands up as he stands up, elbows wide and hands hanging like paws, sways once from foot to foot, and comes down with everything she weighs, both fists to the ground, knees wide; there she rocks and shows her teeth
    'Great Bear': ra(1.20, [[.26, 'roar'], [.50, 'cast']], [
      [.17, { hips: [-4, -10, -4], chest: [-10, -4, -8], look: [2, 0, 0], root: [-.05, .02, -.04], kL: [.08, .10, .10], kR: [.14, 0, -.10], R: [[-.90, .10, .42], [-.40, -.70, .60]], L: [[.90, .06, .42], [.56, -.62, .56], [.90, .10, .40]], fR: 40 }],
      [.28, { hips: [-8, -6, 5], chest: [-20, 4, 10], look: [-10, 0, 0], root: [.06, .04, -.05], kL: [.12, 0, .10], kR: [.14, .10, -.06], R: [[-.86, .34, .38], [-.44, -.46, .77]], L: [[.86, .30, .40], [.60, -.40, .70], [.84, .40, .30]], jaw: [16, 0, 0] }, 's'],
      [.50, { hips: [22, -4, 0], chest: [50, 0, 0], look: [-12, 0, 0], root: [0, -.62, .10], kL: [.24, 0, .16], kR: [.28, 0, -.12], R: { to: [-.32, -.62, .34], pole: [-.9, .3, -.2] }, L: { to: [.34, -.56, .36], h: [.96, .02, .26], pole: [.9, .3, -.2] }, fR: 74, jaw: [6, 0, 0] }, 's'],
      [.66, { hips: [22, 6, 6], chest: [48, 10, 12], look: [-18, -8, 0], root: [.10, -.58, .10], R: { to: [-.34, -.54, .38], pole: [-.9, .4, -.2] }, L: { to: [.34, -.56, .32], h: [.96, .02, .26], pole: [.9, .3, -.2] }, jaw: [20, 0, 0] }, 'o'],
      [.84, { hips: [18, -8, -6], chest: [42, -8, -12], look: [-16, 8, 0], root: [-.10, -.50, .06], R: { to: [-.34, -.56, .30], pole: [-.9, .3, -.2] }, L: { to: [.36, -.44, .38], h: [.96, .10, .26], pole: [.9, .4, -.2] }, jaw: [10, 0, 0] }, 's']]),
    // hand hollowed at her mouth, chin up: she fills herself, calls to the right, takes breath, and calls again over to the left where the answer comes from
    "Hunter's Call": ra(1.24, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [6, -36, 0], chest: [14, -44, 0], look: [10, -10, 0], root: [0, -.14, -.02], R: { to: [-.06, .00, .30], pole: [-.9, -.2, .1] }, L: LOW, fR: 40 }],
      [.32, { hips: [-5, -42, 0], chest: [-18, -52, 0], look: [-14, -30, 0], root: [0, .04, -.10], kL: [.02, 0, .26], R: { to: [-.10, .10, .22], pole: [-.8, -.5, 0] }, L: [[.80, -.56, -.20], [.74, -.60, .30], [.30, .70, .64]] }, 's'],
      [.44, { hips: [4, -36, 0], chest: [-4, -40, 0], look: [-16, -32, 0], root: [.01, -.08, .06], R: { to: [-.09, .13, .20], pole: [-.8, -.4, .1] }, jaw: [18, 0, 0] }, 's'],
      [.60, { hips: [2, -32, 0], chest: [-6, -34, 0], look: [-20, -22, 0], root: [.01, -.05, .05], R: { to: [-.08, .14, .19], pole: [-.8, -.4, .1] }, jaw: [22, 0, 0] }, 's'],
      [.74, { hips: [-5, -20, 0], chest: [-20, -12, 0], look: [-14, 4, 0], root: [.03, .04, -.07], R: { to: [-.02, .10, .24], pole: [-.8, -.5, 0] }, jaw: [2, 0, 0] }, 's'],
      [.88, { hips: [4, -6, 0], chest: [-4, 8, 0], look: [-18, 28, 0], root: [.04, -.08, .06], R: { to: [.02, .13, .20], pole: [-.8, -.4, .1] }, jaw: [22, 0, 0] }, 's'],
      [1.04, { hips: [2, -14, 0], chest: [2, 0, 0], look: [-8, 24, 0], root: [.02, -.05, .02], R: { to: [-.16, -.06, .34], pole: [-.8, -.5, 0] }, L: BACK, jaw: [0, 0, 0], fR: 4 }, 's']]),
    // boots apart, the bow planted beside her like a staff, the hand on her breastbone: it beats twice, slowly, and she sinks a little deeper each time
    'Heart of the Oak': ra(1.06, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [-2, -20, 0], chest: [-8, -14, 0], look: [-4, 0, 0], root: [0, .02, 0], kL: [.10, 0, .10], kR: [.14, 0, -.12], R: { to: [-.24, .04, .34], pole: [-.9, -.3, 0] }, L: { to: [.42, -.24, .26], h: [.06, 1, 0] }, fR: 8 }],
      [.42, { hips: [2, -16, 0], chest: [10, -10, 0], look: [22, 0, 0], root: [0, -.24, 0], R: { to: [-.02, -.04, .17], pole: [-.9, -.3, 0] }, L: { to: [.42, -.12, .24], h: [.04, 1, 0] } }, 's'],
      [.56, { hips: [-4, -18, 3], chest: [-12, -12, 4], look: [-8, 0, 5], root: [.03, -.02, 0], R: { to: [-.24, .06, .34], pole: [-.9, -.3, 0] } }, 's'],
      [.70, { hips: [6, -14, -2], chest: [20, -8, -2], look: [30, 0, -3], root: [-.02, -.42, 0], R: { to: [-.02, -.04, .17], pole: [-.9, -.3, 0] }, L: { to: [.42, -.08, .24], h: [.04, 1, 0] } }, 's'],
      [.92, { hips: [0, -26, 0], chest: [2, -30, 0], look: [-2, 0, 0], root: [0, -.08, 0], kL: [.04, 0, .16], kR: [.06, 0, -.16], R: [[-.50, -.84, .10], [-.20, -.50, .84]], L: BACK, fR: 4 }, 's']]),
    // a runner's start: she goes down behind the rear leg with both arms drawn back and her head low like a horn, charges one long step, and throws everything she has forwards along the floor
    'Ghost Stampede': ra(.98, [[.30, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [14, -44, 0], chest: [40, -52, 0], look: [22, 0, 0], root: [0, -.40, -.26], kL: [.02, 0, .30], kR: [.05, .04, -.36], R: [[-.40, -.30, -.86], [-.30, .10, -.95]], L: [[.50, -.40, -.76], [.44, -.10, -.90], [.10, .60, .80]], fR: 60 }],
      [.28, { hips: [18, -30, 0], chest: [48, -34, 0], look: [26, 0, 0], root: [0, -.42, -.18], kL: [.02, .18, .34], R: [[-.44, -.20, -.88], [-.30, .20, -.93]] }, 'l'],
      [.35, { hips: [16, -8, 0], chest: [38, -6, 0], look: [6, 0, 0], root: [0, -.24, .16], kL: [.02, .08, .60], kR: [.03, .02, -.40], R: [[-.60, -.76, .10], [-.30, -.60, .74]], L: [[.60, -.74, .10], [.40, -.60, .70], [.70, .60, .40]] }, 'l'],
      [.42, { hips: [16, 6, 0], chest: [38, 12, 0], look: [2, 0, 0], root: [0, -.38, .38], kL: [.03, 0, .76], kR: [.03, .08, -.40], R: [[-.30, -.04, .95], [-.16, -.10, .98]], L: [[.40, -.10, .92], [.30, -.16, .94], [.90, .40, .10]], fR: 0 }, 'l'],
      [.62, { hips: [14, 0, 0], chest: [30, 4, 0], root: [0, -.32, .33], kR: [.03, .03, -.30], R: [[-.56, -.34, .74], [-.40, -.40, .82]], L: BACK }, 'o']]),
    // it hurts. It bends her backwards first, then throws her on one hand, a leg flung out behind, and there her back arches like a cat's; the head comes up slowly between the shoulders and it is not her face. She takes one step on that hand, and gets up on two feet as if that were the odd thing to do
    'Avatar of the Wild': ra(1.72, [[.28, 'whoosh'], [.56, 'cast']], [
      [.15, { hips: [-8, -20, 0], chest: [-34, -24, -8], look: [-42, 0, -10], root: [0, .02, -.10], kL: [.04, 0, .16], kR: [.06, 0, -.20], R: [[-.60, -.50, -.60], [-.40, .30, -.86]], L: [[.60, -.60, -.52], [.50, -.30, -.80], [.20, .60, .76]], fR: 60 }],
      [.30, { hips: [-10, -14, 0], chest: [-44, -8, 8], look: [-50, 0, 12], root: [.02, -.08, -.14], R: [[-.70, -.30, -.64], [-.60, .30, -.74]], L: [[.80, -.30, -.50], [.80, .10, -.56], [.40, .90, -.10]], fR: 74, jaw: [14, 0, 0] }],
      [.44, { hips: [30, -14, 0], chest: [70, 0, 0], look: [70, 0, 0], root: [0, -.56, .16], kL: [.14, 0, .34], kR: [.10, .16, -.60], R: { to: [-.16, -.58, .40], pole: [-.9, .4, -.1] }, L: [[.94, .30, -.34], [.90, .50, -.30], [.40, .50, -.76]], fR: 30, jaw: [0, 0, 0] }, 's'],
      [.57, { hips: [38, -16, 0], chest: [54, -4, 6], look: [40, 0, 0], root: [0, -.62, .14], kL: [.16, 0, .36], kR: [.12, .06, -.86], R: { to: [-.18, -.56, .42], pole: [-.9, .5, -.1] }, L: [[.80, .44, -.40], [.70, .64, -.30], [.36, .56, -.75]] }, 'l'],
      [.72, { hips: [36, -20, 0], chest: [44, -18, 10], look: [0, -14, 8], root: [.04, -.60, .12] }, 's'],
      [.88, { hips: [32, -8, 0], chest: [32, 0, 0], look: [-20, 6, 4], root: [0, -.62, .16], R: { to: [-.18, -.58, .46], pole: [-.9, .6, -.1] }, L: [[.86, .34, -.38], [.76, .60, -.24], [.30, .60, -.74]], jaw: [22, 0, 0] }, 's'],
      [1.06, { hips: [30, 4, 0], chest: [42, 14, -10], look: [-14, -16, -6], root: [-.06, -.56, .24], kL: [.16, 0, .36], kR: [.14, .12, -.50], R: { to: [-.10, -.44, .56], pole: [-.9, .4, -.1] }, L: [[.92, .06, -.38], [.84, .30, -.44], [.36, .66, -.66]], jaw: [16, 0, 0] }, 's'],
      [1.30, { hips: [14, -8, 0], chest: [30, -2, -4], look: [-8, 8, 0], root: [0, -.28, .12], kL: [.08, 0, .28], kR: [.10, 0, -.26], R: [[-.76, -.52, .40], [-.30, -.50, .80]], L: BACK, fR: 44, jaw: [4, 0, 0] }, 's']], { full: true }),
    // planted like a bulb: down on her haunches over the place, the bow held clear in front; the plate goes in under the flat of her hand, her whole shoulder on it, and the hand sweeps the earth over it before she gets up
    'Spike Trap': over('ranger/plant-snare', [[0, .16], [.22, .60], [.38, 1.0], [.56, 1.40], [.66, 1.70], [.94, 2.2]], [[.22, 'whoosh'], [.40, 'cast']], [
      [.02, { stoop: 1, own: { hips: RA.hips }, hips: RA.hips, chest: RA.chest, look: [4, 0, 0] }],
      [.20, { stoop: 1, own: { hips: [22, -8, -1] }, hips: [22, -8, -1], chest: [40, 4, 0], look: [24, 0, 0], R: { to: [-.12, -.40, .34], pole: [-.9, .1, -.2] }, L: { to: [.32, -.34, .16], pole: [.8, -.4, -.4], h: [.80, .20, .56] }, fR: 40 }],
      [.38, { stoop: 1, own: { hips: [46, -5, 0] }, hips: [46, -5, 0], chest: [84, 10, 0], look: [44, 0, 0], R: { to: [-.04, -.60, .16], pole: [-.9, .3, -.2] }, L: { to: [.36, -.24, .16], pole: [.8, -.4, -.4], h: [.84, .16, .52] }, fR: 6 }, 'l'],
      [.48, { stoop: 1, own: { hips: [44, -5, 0] }, hips: [44, -5, 0], chest: [80, 20, 0], look: [40, 0, 0], R: { to: [.20, -.56, .18], pole: [-.9, .3, -.2] } }, 's'],
      [.60, { stoop: 1, own: { hips: [40, -5, 0] }, hips: [40, -5, 0], chest: [74, -8, 0], look: [36, 0, 0], R: { to: [-.28, -.54, .20], pole: [-.9, .3, -.2] } }, 's'],
      [.74, { stoop: 1, own: { hips: [22, -14, 0] }, hips: [22, -14, 0], chest: [36, -8, 0], look: [12, 0, 0], R: [[-.60, -.70, .40], [-.30, -.40, .86]], L: LOW, fR: 4 }],
      [.90, { stoop: 1, own: { hips: [4, -30, 0] }, hips: [4, -30, 0], chest: [6, -20, 0], look: [2, 0, 0] }]], { fade: .10, home: .74, full: true }),
    // sowing: a handful out of the bag at her hip, and one long flat sweep from left to right while she walks into it
    'Bramble Bed': ra(.92, [[.20, 'whoosh'], [.42, 'cast']], [
      [.16, { hips: [4, -14, 0], chest: [16, 16, 0], look: [14, 0, 0], root: [0, -.12, -.04], kL: [0, 0, .12], R: { to: [.18, -.30, .22], pole: [-.8, -.5, .3] }, L: AWAY, fR: 70 }],
      [.29, { hips: [6, -8, 0], chest: [20, 24, 0], look: [6, 0, 0], root: [0, -.20, .12], kL: [.02, 0, .38], R: [[.10, -.30, .95], [.60, -.20, .76]] }, 's'],
      [.42, { hips: [4, -26, 0], chest: [16, -22, 0], look: [6, 0, 0], root: [0, -.24, .18], R: [[-.40, -.24, .88], [-.30, -.26, .92]], fR: 10 }, 's'],
      [.54, { hips: [2, -42, 0], chest: [10, -56, 4], look: [8, -20, 0], root: [0, -.20, .16], R: [[-.86, -.10, .10], [-.96, -.06, -.10]] }, 'o'],
      [.70, { hips: [2, -40, 0], chest: [8, -50, 2], look: [2, -6, 0], root: [0, -.14, .10], kL: [.02, 0, .30], R: [[-.80, -.50, .02], [-.84, -.30, .20]] }]]),
    // one corner of the cloak in her fist, pulled across her like a door and thrown open the other way, all the way round to the back
    'Smoke Screen': ra(.76, [[.14, 'whoosh'], [.30, 'hit']], [
      [.13, { hips: [-2, -20, 0], chest: [-8, -8, 0], look: [4, 0, 0], root: [0, -.02, .02], kL: [.04, 0, .20], R: [[-.60, .60, .40], [-.10, .90, .30]], L: LOW, fR: 74 }],
      [.22, { hips: [8, -22, 0], chest: [20, -10, -4], look: [10, 0, 0], root: [0, -.18, .06], R: [[-.40, .10, .90], [-.10, -.30, .94]], L: [[.70, -.60, .40], [.60, -.50, .60], [.40, .80, .40]] }, 'l'],
      [.30, { hips: [14, -24, 0], chest: [32, -14, -4], look: [8, 0, 0], root: [0, -.34, .02], kR: [.06, 0, -.26], R: [[-.40, -.80, .40], [-.06, -.94, .30]], L: [[.86, -.46, .20], [.84, -.40, .36], [.60, .76, .24]], fR: 4 }, 'l'],
      [.44, { hips: [2, -56, 0], chest: [6, -74, -8], look: [0, 10, 0], root: [0, -.30, -.18], R: { to: [-.10, .06, .32], pole: [-.9, -.2, 0] }, L: [[.90, -.36, .24], [.88, -.30, .36], [.66, .70, .26]], fR: 20 }, 'o'],
      [.62, { hips: [1, -44, 0], chest: [4, -40, 0], look: [0, 2, 0], root: [0, -.14, -.07], kR: [.03, 0, -.24], R: [[-.56, -.80, .10], [-.30, -.40, .86]], L: BACK, fR: 4 }, 's']]),
    // out of the pouch at the back of her belt and down on one knee with it: it is set before the front boot with one hand, turned until it clicks, and left; the bow stays behind her, out of the way
    'Explosive Trap': ra(.90, [[.18, 'whoosh'], [.38, 'cast']], [
      [.16, { hips: [2, -44, 0], chest: [10, -56, 0], look: [2, 0, 0], root: [0, -.12, -.10], kL: [0, .06, .20], R: [[-.44, -.56, -.70], [.30, -.76, -.56]], L: [[.70, -.64, -.30], [.62, -.74, .26], [.40, .56, .72]], fR: 60 }],
      [.27, { hips: [10, -24, 0], chest: [26, -30, -4], look: [8, 0, 0], root: [0, -.36, .10], kL: [.02, 0, .56], kR: [.04, .03, -.26], R: [[-.50, -.86, .0], [-.24, -.90, .36]], L: [[.66, -.54, -.52], [.62, -.68, -.38], [.72, .62, .30]] }, 'l'],
      [.38, { hips: [18, -4, 0], chest: [46, 10, -10], look: [-4, 0, 0], root: [0, -.66, .18], kL: [.04, 0, .64], kR: [.06, .07, -.34], R: { to: [-.06, -.50, .34], pole: [-.9, .2, -.2] }, L: [[.62, -.30, -.72], [.40, -.30, -.86], [.82, .54, .19]], fR: 30 }, 'l'],
      [.52, { hips: [16, -8, 0], chest: [42, -4, -14], look: [-8, 0, 4], root: [0, -.62, .17], R: { to: [-.12, -.48, .36], pole: [-.9, .5, -.1] }, fR: 6 }, 'o'],
      [.68, { hips: [10, -20, 0], chest: [22, -20, 0], look: [-2, 0, 0], root: [0, -.32, .10], kL: [.02, 0, .44], kR: [.03, 0, -.24], R: [[-.60, -.70, .30], [-.40, -.44, .80]], L: BACK }]], { soles: [[.36, .56, 'R', 60]] }),
    // she slips out of the coat backwards: shoulders first, then a hop, and it goes on standing there without her
    'Decoy': ra(.82, [[.12, 'whoosh'], [.24, 'jump']], [
      [.12, { hips: [8, -30, 0], chest: [28, -24, 0], look: [8, 0, 0], root: [0, -.26, .06], kL: [.04, 0, .20], kR: [.04, 0, -.18], R: { to: [-.08, -.02, .22], pole: [-.9, -.3, 0] }, L: [[.60, -.50, .62], [-.10, -.20, .96], [.50, .84, .20]], fR: 60 }],
      [.24, { hips: [-6, -36, 0], chest: [-16, -40, 0], look: [-2, 0, 0], root: [0, .14, -.10], kL: [.04, .26, .10], kR: [.04, .20, -.10], R: [[-.60, .06, .80], [-.40, .16, .90]], L: [[.66, -.10, .74], [.50, .10, .86], [.60, .80, 0]], fR: 4 }, 's'],
      [.40, { hips: [6, -40, 0], chest: [20, -48, 0], look: [4, 0, 0], root: [0, -.30, -.12], kL: [.05, 0, .16], kR: [.06, 0, -.30], R: [[-.70, -.50, .50], [-.60, -.20, .76]], L: [[.70, -.60, .40], [.50, -.40, .76], [.10, .90, .40]] }, 's'],
      [.56, { hips: [4, -38, 0], chest: [14, -44, 0], root: [0, -.20, -.09], L: BACK, R: [[-.56, -.76, .20], [-.40, -.50, .76]] }]], { full: true }),
    // up, with one hand, and down into the ground to the wrist; then she lets go of it as one lets go of a hot pan
    'Lightning Pylon': ra(1.02, [[.26, 'whoosh'], [.42, 'cast']], [
      [.23, { hips: [-6, -22, 0], chest: [-20, -14, 0], look: [-14, 0, 0], root: [0, .05, -.06], kL: [.03, .12, .14], R: { to: [-.05, .52, .10], pole: [-.9, .2, .2] }, L: { to: [.12, .50, .14], h: [.98, .10, .14], pole: [.9, .2, .2] }, fR: 74 }],
      [.33, { hips: [6, -14, 0], chest: [14, -4, 0], look: [0, 0, 0], root: [0, -.16, .06], kL: [.04, 0, .30], R: { to: [-.05, .10, .50], pole: [-.9, -.2, 0] }, L: { to: [.12, .06, .50], h: [.98, .10, .14], pole: [.9, -.2, 0] } }, 'l'],
      [.42, { hips: [20, -10, 0], chest: [44, 0, 0], look: [-4, 0, 0], root: [0, -.46, .10], kR: [.05, .06, -.32], R: { to: [-.05, -.46, .42], pole: [-.9, .2, -.2] }, L: { to: [.12, -.44, .42], h: [.98, .06, .18], pole: [.9, .2, -.2] } }, 'l'],
      [.50, { hips: [21, -10, 0], chest: [46, 0, 0], look: [-8, 0, 0], root: [0, -.50, .10], R: { to: [-.05, -.50, .42], pole: [-.9, .3, -.2] }, L: { to: [.12, -.48, .42], h: [.98, .06, .18], pole: [.9, .3, -.2] } }],
      [.66, { hips: [8, -26, 0], chest: [28, -20, 0], look: [-6, 0, 0], root: [0, -.32, -.08], kL: [.02, 0, .16], kR: [.03, 0, -.32], R: [[-.80, -.40, .44], [-.66, -.10, .74]], L: BACK, fR: 0 }, 's'],
      [.80, { hips: [2, -36, 0], chest: [8, -38, 0], look: [2, 0, 0], root: [0, -.15, -.10], R: [[-.60, -.70, .36], [-.30, -.50, .80]] }, 's']]),
    // through a door that is too low for her: shoulder first, head tucked under the bow arm, and gone
    'Dusk Stride': ra(.60, [[.05, 'whoosh'], [.20, 'jump']], [
      [.10, { hips: [8, -60, 0], chest: [22, -76, -8], look: [10, 0, -10], root: [0, -.30, -.10], kL: [0, 0, .24], kR: [.03, 0, -.26], R: { to: [.10, .02, .20], pole: [-.8, -.6, .1] }, L: { to: [.32, .06, .50], h: [.80, .30, .52] }, fR: 20 }],
      [.20, { hips: [18, -50, 0], chest: [44, -70, -14], look: [16, 10, -14], root: [0, -.34, .30], kL: [.02, .05, .70], kR: [.04, .10, -.30], L: { to: [.44, -.16, .50], h: [.92, .06, .38] } }, 's'],
      [.34, { hips: [10, -30, 0], chest: [22, -20, 6], look: [2, 0, 0], root: [0, -.26, .10], kL: [.03, 0, .36], kR: [.04, 0, -.24], R: [[-.80, -.30, .40], [-.70, -.30, .60]], L: [[.78, -.40, .46], [.66, -.40, .64], [.50, .56, .66]], fR: 8 }, 'o'],
      [.46, { hips: [4, -32, 0], chest: [10, -36, 2], root: [0, -.13, .03], kL: [.01, 0, .26], kR: [.03, 0, -.21], R: [[-.60, -.70, .20], [-.40, -.44, .80]], L: BACK, fR: 4 }]], { full: true }),
    // both hands full out of the bag, and up it goes over the shoulder like corn for the birds
    'Cluster Minefield': ra(.86, [[.20, 'whoosh'], [.32, 'cast']], [
      [.14, { hips: [8, -44, 0], chest: [22, -66, -6], look: [8, 0, 0], root: [0, -.22, -.12], kR: [.03, 0, -.26], R: { to: [-.24, -.36, -.02], pole: [-.8, .1, -.6] }, L: LOW, fR: 74 }],
      [.23, { hips: [2, -30, 0], chest: [4, -44, 0], look: [0, 0, 0], root: [0, -.12, 0], R: [[-.86, -.10, -.30], [-.70, .60, -.30]] }, 'l'],
      [.32, { hips: [-2, 0, 0], chest: [-4, 6, 6], look: [-4, 0, 0], root: [0, 0, .14], kL: [.02, 0, .34], kR: [.02, .06, -.20], R: [[-.44, .70, .56], [-.16, .80, .60]], L: AWAY, fR: 4 }, 'l'],
      [.42, { hips: [4, 10, 0], chest: [14, 30, 6], look: [0, 0, 0], root: [0, -.10, .18], R: [[.06, .04, .99], [.20, -.10, .97]] }, 'l'],
      [.56, { hips: [6, 4, 0], chest: [18, 30, 2], root: [0, -.16, .14], L: BACK, kR: [.02, 0, -.20], R: [[.24, -.44, .86], [.50, -.30, .80]] }, 'o']]),
    // a line in the ground, one boot braced, and she hauls it up hand over hip until it stands
    'Death Machine': ra(1.10, [[.26, 'whoosh'], [.50, 'cast']], [
      [.20, { hips: [18, -8, 0], chest: [44, 10, 0], look: [16, 0, 0], root: [0, -.34, .14], kL: [.05, 0, .40], kR: [.05, 0, -.16], R: { to: [-.02, -.42, .46], pole: [-.9, .1, 0] }, L: [[.70, -.60, .40], [.50, -.50, .70], [.70, .60, .30]], fR: 78 }],
      [.36, { hips: [4, -24, 0], chest: [12, -30, 0], look: [4, 0, 0], root: [0, -.30, -.14], R: { to: [-.18, -.26, .36], pole: [-.8, -.1, -.6] } }, 's'],
      [.50, { hips: [-6, -46, 0], chest: [-16, -66, 0], look: [-4, 0, 0], root: [0, -.24, -.34], kR: [.06, 0, -.30], R: { to: [-.36, .02, -.02], pole: [-.6, .1, -.9] } }, 's'],
      [.66, { hips: [-8, -50, 0], chest: [-22, -74, 0], look: [-14, 0, 0], root: [0, -.20, -.38], R: { to: [-.40, .08, -.12], pole: [-.6, .1, -.9] } }, 'o'],
      [.82, { hips: [0, -40, 0], chest: [-2, -50, 0], look: [-10, 0, 0], root: [0, -.12, -.18], kL: [.02, 0, .24], kR: [.03, 0, -.22], R: [[-.60, -.70, .10], [-.40, -.60, .60]], fR: 20 }]]),
    // the arrow is fetched down from the sky: bow high, a smooth fall of all of her, it goes in the middle of that, and she comes down after it on to the back knee. The second time she lets it go from the toes, turning
    'Starlight Arrow': [ra(.60, [[.03, 'draw'], [.16, 'cast']], [
      [.07, { hips: [-2, -44, 0], chest: [-10, -58, 0], look: [-14, 0, 0], root: [0, .05, -.04], kL: [.02, .04, .16], kR: [.02, .04, -.18], bow: { aim: [34, 0], draw: .30, up: [-.3, .8, -.5] }, fR: PULL }],
      [.16, { hips: [0, -52, 0], chest: [-2, -72, 0], look: [0, 0, -4], root: [0, -.02, 0], kL: [.02, 0, .24], bow: { aim: [3, 0], draw: .94, up: [-.24, 1, 0] } }, 's'],
      [.25, { hips: [14, -46, 0], chest: [34, -66, 0], look: [-6, 0, 0], root: [0, -.44, .16], kL: [.03, 0, .46], kR: [.05, .08, -.38], bow: { aim: [-20, 0], draw: 1, up: [-.2, .94, .3] }, R: [[-.50, .10, -.86], [-.60, .36, -.72]], fR: FREE }, 'l'],
      [.36, { hips: [16, -40, 0], chest: [40, -54, 0], look: [-10, 0, 0], root: [0, -.52, .18], bow: { aim: [-40, 6], draw: 1, up: [-.2, .8, .6] }, R: [[-.60, -.10, -.80], [-.70, .16, -.70]], fR: 10 }, 's']]), ra(.52, [[.03, 'draw'], [.16, 'cast']], [
      [.07, { hips: [4, -64, 0], chest: [8, -84, 0], look: [2, 10, 0], root: [0, -.12, -.06], kL: [-.02, 0, .18], kR: [.04, 0, -.18], bow: { aim: [-8, -26], draw: .30, up: [-.66, .74, 0] }, fR: PULL }],
      [.16, { hips: [-2, -50, 0], chest: [-4, -70, 4], look: [0, 0, -6], root: [.02, .06, -.08], kL: [0, .40, .26], kR: [.03, .05, -.10], bow: { aim: [2, 0], draw: .94, up: [-.56, .84, 0] } }, 's'],
      [.23, { hips: [-3, -28, 0], chest: [-6, -50, 4], look: [0, 0, 0], root: [.03, .07, -.04], kL: [0, .30, .30], bow: { aim: [2, 18], draw: 1, up: [-.6, .8, .1] }, R: [[-.80, .50, -.34], [-.60, .80, .0]], fR: FREE }, 'l'],
      [.34, { hips: [0, -30, 0], chest: [2, -40, 0], root: [.01, -.10, .06], kL: [0, 0, .28], kR: [.02, 0, -.18], bow: { aim: [-24, 30], draw: 1, up: [-.4, .9, .1] }, R: [[-.60, .78, .10], [-.30, .94, .16]], fR: 12 }]])],
    // she burns through them on one string: a full draw that is not let go for as long as the light lasts. It hammers her: at every beat the shoulders are knocked back and the front knee gives, she leans in again a little lower, until the back knee is on the ground; the string hand trembles, and the last of it goes with a snap
    'Lunar Flare': ra(1.62, [[.03, 'draw'], [.16, 'cast']], [
      [.07, { hips: [4, -40, 0], chest: [10, -48, 0], look: [-2, 0, 0], root: [0, -.14, .04], kL: [.02, 0, .30], kR: [.03, 0, -.22], bow: { aim: [10, 0], draw: .10, up: [-.20, 1, 0] }, fR: PULL }],
      [.16, { hips: [-2, -54, 0], chest: [-6, -74, 0], look: [-8, 0, -6], root: [0, -.30, -.06], bow: { aim: [4, 0], draw: 1.02, up: [-.66, .75, 0] } }, 'o'],
      ...[[.32, -.26, -.22, -20, -86, 12, .34, -.32], [.46, -.12, .10, 10, -58, -2, .34, -.32], [.60, -.32, -.26, -20, -90, 14, .34, -.54], [.75, -.24, .04, 14, -58, 0, .34, -.54], [.90, -.50, -.26, -18, -90, 14, .30, -.54], [1.05, -.44, 0, 16, -60, 2, .30, -.54], [1.20, -.64, -.24, -14, -88, 14, .30, -.54], [1.35, -.58, -.02, 14, -62, 4, .30, -.54]].map(([t, y, z, p, w, l, a, b], i) => [t, { hips: [p * .4, w * .72, 0], chest: [p, w, i % 2 ? 4 : -6], look: [l, 0, -6], root: [0, y, z], kL: [.03, 0, a], kR: [.05, i > 3 ? .06 : 0, b], bow: { aim: [i % 2 ? -3 : 9, i % 2 ? -4 : 3], draw: i % 2 ? .94 : 1.10, up: [i % 2 ? -.04 : -.40, 1, 0] } }, 's']),
      [1.46, { hips: [8, -40, 0], chest: [12, -66, 0], look: [0, 0, 0], root: [0, -.30, 0], kR: [.04, .05, -.40], bow: { aim: [-4, 0], draw: 1, up: [-.10, .94, .30] }, R: [[-.80, -.24, -.54], [-.30, .10, .60]], fR: FREE }, 'l']], { strain: .22 }),
    // on one knee with the bow laid flat under her chin: three quick ones, each to its own corner of the sky, left along the ground, straight up over her head, and right; the head goes round with them
    'Constellation Shot': ra(1.00, [[.02, 'draw'], [.20, 'cast']], [
      [.08, { hips: [10, -30, 0], chest: [22, -28, 0], look: [-4, 16, 0], root: [0, -.34, 0], kL: [.05, 0, .32], kR: [.06, .06, -.32], bow: { aim: [-14, 30], draw: .14, up: [-1, .20, 0] }, fR: PULL }],
      ...[[.19, .27, 44, 0, -10], [.37, .44, 4, 66, -6], [.55, .62, -30, 0, 10]].flatMap(([a, b, y, u, r], i) => [[a, { hips: [-u * .08, -40 + y * .5, 0], chest: [8 - u * .6, -54 + y * .8, r * .8], look: [-u * .7, y * .7, r], root: [y * .001, u ? -.36 : -.52, -.05], kR: [.08, .10, -.38], bow: { aim: [u, y], draw: .84, up: [-1, .10, 0] } }, 's'], [b, { hips: [4, -34 + y * .5, 0], chest: [12 - u * .4, -44 + y * .8, 0], root: [y * .001, -.42, .03], bow: { aim: [u - 8, y - 14], draw: .22, up: [-1, .16, .1] } }, 's']]).slice(0, -1),
      [.65, { hips: [2, -48, 0], chest: [2, -80, -6], look: [-8, -24, 0], root: [-.03, -.40, -.02], bow: { aim: [-4, -28], draw: 1, up: [-1, .10, .1] }, R: [[-.86, -.20, -.46], [-.60, .10, -.60]], fR: FREE }, 'l'],
      [.81, { hips: [4, -40, 0], chest: [8, -52, 0], look: [-6, -10, 0], root: [0, -.24, 0], kR: [.04, .03, -.26], bow: { aim: [-16, 4], draw: 1, up: [-.50, .80, .2] }, R: [[-.60, -.76, -.10], [-.50, -.60, .40]], fR: 4 }]], { nock: [.02, .58] }),
    // off the ground: knees up, three between the fingers, loosed at the top of the jump
    'Nova Arrow': ra(.76, [[.05, 'draw'], [.27, 'cast']], [
      [.09, { hips: [10, -40, 0], chest: [26, -50, 0], look: [4, 0, 0], root: [0, -.30, -.04], kL: [.03, 0, .18], kR: [.04, 0, -.18], bow: { aim: [-24, 4], draw: .1, up: [-.6, .8, 0], reach: .94 }, fR: PULL }],
      [.25, { hips: [-4, -52, 0], chest: [-6, -74, 0], look: [2, 0, -4], root: [0, .30, 0], kL: [.03, .46, .22], kR: [.05, .28, -.34], bow: { aim: [-4, 0], draw: .96, up: [-.6, .8, 0] } }, 'o'],
      [.34, { hips: [-6, -56, 0], chest: [-14, -84, 0], look: [4, 0, 0], root: [0, .26, -.08], kL: [.03, .36, .28], kR: [.05, .20, -.36], bow: { aim: [-6, 0], draw: 1, up: [-.66, .70, .2] }, R: [[-.86, -.12, -.50], [.10, .36, .90]], fR: FREE }, 'l'],
      [.46, { hips: [10, -44, 0], chest: [20, -56, 0], look: [2, 0, 0], root: [0, -.30, -.06], kL: [.04, 0, .26], kR: [.06, 0, -.28], bow: { aim: [-20, 4], draw: 1, up: [-.5, .8, .3] }, R: [[-.84, -.44, -.30], [-.50, .04, .84]], fR: 10 }, 'i'],
      [.58, { hips: [6, -40, 0], chest: [14, -48, 0], root: [0, -.20, -.04] }]], { full: true }),
    // the bow stands before her chest in both hands, wound up over the far hip; and then she tears it sideways like a shutter, both arms, one heel stamped wide, and stands there open with the light going out of her
    'Solar Flare': ra(1.06, [[.24, 'whoosh'], [.44, 'cast']], [
      [.16, { hips: [6, -40, 0], chest: [16, -58, 0], look: [8, 0, 0], root: [-.04, -.20, -.06], kL: [.04, 0, .18], kR: [.10, 0, -.18], L: { to: [.12, -.06, .36], h: [.74, .66, 0], pole: [.7, -.7, 0] }, R: { to: [.00, -.17, .32], pole: [-.8, -.6, 0] }, fR: 74 }],
      [.33, { hips: [10, -56, 0], chest: [26, -82, 0], look: [14, 10, 0], root: [-.08, -.38, -.10], kL: [.05, .14, .16], kR: [.14, 0, -.20], L: { to: [.06, -.10, .32], h: [.80, .58, .1], pole: [.7, -.7, 0] }, R: { to: [-.05, -.20, .28], pole: [-.8, -.6, 0] } }, 's'],
      [.44, { hips: [-4, -4, 0], chest: [-10, 12, 0], look: [-4, 0, 0], root: [.04, -.24, .06], kL: [.24, 0, .24], kR: [.18, 0, -.18], L: [[.96, -.06, .26], [.98, -.04, .16], [.30, .94, .10]], R: [[-.96, -.10, .20], [-.98, -.06, .10]], fR: 4 }, 'l'],
      [.60, { hips: [-6, 4, 0], chest: [-18, 22, 0], look: [-8, 0, 0], root: [.06, -.30, .08], L: [[.90, -.20, -.38], [.92, -.14, -.36], [.20, .92, .30]], R: [[-.90, -.26, -.30], [-.92, -.30, -.20]] }, 'o'],
      [.80, { hips: [2, -10, 0], chest: [4, 0, 0], look: [0, 0, 0], root: [.02, -.18, .02], kL: [.12, 0, .20], kR: [.08, 0, -.18], L: BACK, R: [[-.70, -.70, .10], [-.60, -.70, .36]], fR: 4 }]]),
    // on her toes and straight down into it, as one shoots a fish
    'Black Hole Arrow': ra(.94, [[.08, 'draw'], [.32, 'cast']], [
      [.14, { hips: [-2, -44, 0], chest: [-6, -58, 0], look: [6, 0, 0], root: [0, .04, -.06], kL: [0, .04, .18], kR: [.03, .04, -.18], bow: { aim: [14, 0], draw: .12, up: [-.5, .86, 0] }, fR: PULL }],
      [.31, { hips: [6, -52, 0], chest: [18, -74, 0], look: [32, 0, -4], root: [0, .06, .02], bow: { aim: [-38, 0], draw: .96, up: [-.5, .7, .5] } }, 'o'],
      [.41, { hips: [2, -52, 0], chest: [6, -72, 0], look: [30, 0, 0], root: [0, -.02, -.08], kL: [0, 0, .20], kR: [.03, 0, -.22], bow: { aim: [-34, 0], draw: 1, up: [-.6, .7, .4] }, R: [[-.84, -.32, -.44], [-.24, -.06, .97]], fR: FREE }, 'l'],
      [.58, { hips: [8, -44, 0], chest: [20, -56, 0], look: [24, 0, 0], root: [0, -.20, -.08], bow: { aim: [-46, 8], draw: 1, up: [-.4, .7, .6] }, R: [[-.80, -.54, -.24], [-.50, -.30, .60]], fR: 4 }],
      [.80, { hips: [2, -36, 0], chest: [6, -30, 0], look: [2, 0, 0], root: [0, -.08, -.03], R: [[-.56, -.80, 0], [-.20, -.50, .84]], L: BACK }, 's']]),
    // over the shoulder, nearly backwards, and she watches it over her own elbow: what goes up there does not come down alone
    'Falling Stars': ra(1.14, [[.14, 'draw'], [.36, 'cast']], [
      [.17, { hips: [2, -64, 0], chest: [6, -86, 0], look: [-10, 0, 0], root: [-.04, -.18, -.02], kL: [.06, 0, .22], kR: [.10, 0, -.22], bow: { aim: [24, -30], draw: .1, up: [-.9, .4, 0] }, fR: PULL }],
      [.355, { hips: [-6, -56, 6], chest: [-22, -78, 12], look: [-46, 0, 0], root: [.08, -.26, -.08], kL: [.12, 0, .30], bow: { aim: [66, 10], draw: .98, up: [-1, 0, 0] } }, 'o'],
      [.44, { hips: [-6, -50, 6], chest: [-26, -70, 14], look: [-50, 0, 0], root: [.10, -.22, -.10], bow: { aim: [66, 14], draw: 1, up: [-.9, .1, -.4] }, R: [[-.60, -.60, -.50], [-.76, -.50, -.40]], fR: FREE }, 'l'],
      [.58, { hips: [-3, -42, 4], chest: [-16, -52, 8], look: [-42, 0, 0], root: [.07, -.19, -.06], bow: { aim: [34, 58], draw: 1, up: [-.6, .6, -.1] }, R: [[-.68, -.20, .30], [-.60, .20, .50]], fR: 6 }],
      [.70, { hips: [0, -36, 0], chest: [-6, -40, 4], look: [-34, 0, 0], root: [.04, -.16, -.02], kL: [.06, 0, .24], kR: [.06, 0, -.22], bow: { aim: [8, 56], draw: 1, up: [-.3, .92, 0] }, R: [[-.70, .10, .70], [-.40, .60, .70]], fR: 6 }]]),
    // very straight, feet together: the bow is lifted to him over her head on both hands, he takes the other end, and she comes down with it drawn
    "Orion's Bow": ra(1.36, [[.20, 'whoosh'], [.42, 'cast']], [
      [.20, { hips: [8, -10, 0], chest: [22, 0, 0], look: [22, 0, 0], root: [0, -.12, 0], kL: [-.04, 0, .06], kR: [-.02, 0, -.06], L: { to: [.20, -.16, .42], h: [1, .06, 0] }, R: { to: [-.16, -.18, .40], pole: [-.8, -.6, 0] }, fR: 66 }],
      [.42, { hips: [-4, -8, 0], chest: [-12, 0, 0], look: [-34, 0, 0], root: [0, .07, .01], kL: [-.04, .05, .05], kR: [-.02, .05, -.05], L: { to: [.18, .56, .12], h: [1, 0, .04] }, R: { to: [-.18, .56, .12], pole: [-.8, .3, .2] } }, 's'],
      [.62, { hips: [-4, -10, 0], chest: [-14, -4, 0], look: [-38, 0, 0], root: [0, .09, .01], L: { to: [.19, .60, .08], h: [1, 0, .02] }, R: { to: [-.17, .60, .08], pole: [-.8, .3, .2] } }],
      [.92, { hips: [0, -46, 0], chest: [0, -68, 0], look: [-2, 0, 0], root: [0, -.04, -.04], kL: [0, 0, .26], kR: [.03, 0, -.20], bow: { aim: [16, 0], draw: .90, up: [-.1, 1, 0] }, fR: 60 }],
      [1.08, { hips: [0, -48, 0], chest: [-2, -70, 0], root: [0, -.06, -.05], bow: { aim: [12, 0], draw: .96, up: [-.1, 1, 0] } }]]),
    // the one that shot the sun: flat on the back leg, the bow braced to the sky, a draw that shakes her. It lifts her off the floor and throws her two yards back; she lands on one knee and one hand, the bow flung wide, sliding, and only then looks up to see what she has done
    'Supernova Barrage': ra(1.70, [[.16, 'draw'], [.44, 'cast']], [
      [.18, { hips: [8, -44, 0], chest: [16, -58, 0], look: [-6, 0, 0], root: [0, -.40, .04], kL: [.05, 0, .50], kR: [.07, 0, -.34], bow: { aim: [4, 0], draw: .12, up: [-.4, .9, 0] }, fR: PULL }],
      [.36, { hips: [-10, -54, 0], chest: [-36, -78, 0], look: [-28, 0, 0], root: [0, -.50, -.28], bow: { aim: [40, 0], draw: 1.08, up: [-.5, .7, -.3] } }, 'o'],
      [.435, { hips: [-11, -55, 1], chest: [-40, -82, 0], look: [-29, 0, -4], root: [0, -.54, -.30], bow: { aim: [42, 0], draw: 1.16, up: [-.5, .7, -.3] } }, 'l'],
      [.54, { hips: [-10, -50, 0], chest: [-40, -84, 0], look: [-20, 0, 0], root: [0, -.06, -.62], kL: [.06, .36, .10], kR: [.08, .22, -.66], bow: { aim: [40, 14], draw: 1, up: [-.4, .8, -.3] }, R: [[-.60, -.40, -.70], [-.70, -.30, -.60]], fR: FREE }, 'l'],
      [.68, { hips: [16, -44, 0], chest: [40, -70, 0], look: [6, 0, 0], root: [0, -.66, -.70], kL: [.10, 0, -.14], kR: [.14, .10, -1.10], R: { to: [-.50, -.62, .10], pole: [-.8, .4, -.4] }, L: [[.80, .16, .56], [.84, .36, .40], [.30, .84, -.45]] }, 's'],
      [.86, { hips: [16, -42, 0], chest: [42, -64, 0], look: [16, 0, 0], root: [0, -.68, -.84], kL: [.10, 0, -.26], kR: [.14, .10, -1.24], R: { to: [-.46, -.62, .14], pole: [-.8, .4, -.4] }, L: [[.84, -.02, .52], [.90, .16, .40], [.40, .80, -.45]] }, 'o'],
      [1.08, { hips: [10, -40, 0], chest: [26, -56, 0], look: [-20, 0, 0], root: [0, -.60, -.80], R: { to: [-.44, -.50, .20], pole: [-.8, .4, -.4] }, L: [[.80, -.24, .56], [.80, -.10, .60], [.36, .90, -.20]] }, 's'],
      [1.36, { hips: [6, -40, 0], chest: [14, -46, 0], look: [-6, 0, 0], root: [0, -.26, -.44], kL: [.04, 0, -.14], kR: [.05, 0, -.62], R: [[-.60, -.76, .20], [-.40, -.60, .66]], L: BACK }, 's']], { full: true }),
  },
};
