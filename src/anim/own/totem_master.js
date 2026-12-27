import { act, hit, cast, late, poise } from './kit.js';
import { aloft, on, plain, stand } from './line.js';

// ---- The totem master: a heavy priest with a tree for a third leg. He leans on the pole, back round, the idol held up so that it looks at you before he does; he stamps, mows and fells like a woodsman and never waves a wand.
// Told by the floor (see line.js): [outwards, up, forwards] for arms, pole and idol, [pitch, yaw, roll] for hips, back and eyes. The pole is held in the middle: .9 m of it hang below the fist, so a fist at .9 m stands it on the stones.
const S = { hips: [6, -18, -3], spine: [18, 6, 4], chest: [8, 8, 2], look: [-8, 4, 0], root: [-.02, -.21, .02], kL: [.06, 0, .20], kR: [.10, 0, -.14],
  aR: [.52, -.78, .36], fR: [.18, -.64, .75], hR: [.12, .98, -.16], aL: [.44, -.76, .48], fL: [-.16, .56, .81], hL: [0, 1, .06] };
const L = plain(S, {}, true);
const A = aloft(S, { hips: [0, 1.313, .006], L: { h: [.182, 1.185, .006], f: [.320, .200, 0] }, R: { h: [-.176, 1.188, .006], f: [-.310, .199, 0] } }, {}, true);          // this skeleton, for what leaves the floor or turns right round on it

// what his deeds are put together from: where the pole is, where the idol is, what the back does
const PLANT = { aR: S.aR, fR: S.fR, hR: S.hR }, STAND = { aR: [.50, -.20, .84], fR: [.10, .20, .97], hR: [.04, 1, -.02] }, LIFT = { aR: [.50, .30, .80], fR: [.08, .90, .44], hR: [.05, .99, .08] }, SKYR = { aR: [.60, .78, .14], fR: [.30, .94, .10], hR: [.24, .96, .06] },
  IDOL = { aL: S.aL, fL: S.fL, hL: S.hL }, SKYL = { aL: [.42, .88, .26], fL: [.10, .96, .24], hL: [.10, .98, .16] }, SHOW = { aL: [.30, -.04, .95], fL: [.0, .06, .99], hL: [0, .94, .34] }, ASIDE = { aL: [.74, -.26, .62], fL: [.44, -.02, .90], hL: [.1, .96, .26] }, BELT = { aL: [.50, -.86, .10], fL: [-.76, -.10, .64], hL: [0, .8, .6] },
  SQUAT = { root: [0, -.42, .02], hips: [16, -12, 0], spine: [30, 4, 0], chest: [14, 4, 0] }, ERECT = { root: [0, -.02, .06], hips: [-6, -10, 0], spine: [0, 4, 0], chest: [-12, 4, 0] }, KNEEL = { root: [0, -.60, .08], kL: [.10, 0, .42], kR: [.14, .08, -.28], hips: [12, -14, 0], spine: [28, 6, 0], chest: [16, 6, 0] };

export default {
  // the pole carries a third of him
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(10.2, { root: [-.13, -.01, .03], hips: [0, -4, -7], spine: [0, 0, 2], chest: [-2, 3, 7], neck: [-2, 0, 0], head: [-4, 0, -9], kL: [.06, 0, .05], aL: [.40, -.91, .10], fL: [.42, .70, .58] }, { root: [-.07, -.03, 0], hips: [0, -2, -4], chest: [1, 6, 4], head: [-3, -10, -3] }, null, .36),
  stance: stand(S, true),
  runPose: { aR: [.62, -.70, .34], fR: [.10, .30, .95], hR: [.12, .90, .42], aL: [.60, -.72, .24], fL: [-.18, .10, .98], hL: [0, .9, .44] },
  gait: { step: 1.02, leap: 1.06, carry: { L: [8, 12], R: [7, 9], turn: [10, 7], late: .09, nod: [2, 2] }, armSwing: .10, twist: .8, sway: 1.6, lean: 4, runLean: 13 }, moves: { idle: ['axe/unarmed-idle', 'axe/unarmed-idle-looking2'], walk: { f: 'axe/unarmed-walk-forward', b: 'axe/unarmed-walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'plain/running', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, keep: { hips: [.88, 0, 0], spine: [.8, .4, .5], chest: [.8, .3, .5], neck: [.8, .5, .4], head: [.6, .5, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: 1 }, rest: .8 },
  clips: {
    // the pole goes ahead like a ram, the god is held tight to the belt
    dash: L(.38, [[.02, 'whoosh']], [
      [.04, { aR: [.72, -.50, .48], fR: [.40, .20, .89], hR: [.24, .86, .44] }],
      [.10, { root: [0, -.30, .18], hips: [18, -14, 0], spine: [26, 6, 0], chest: [10, 6, 0], look: [-2, 2, 0], ...BELT, aR: [.66, -.70, .28], fR: [.34, -.06, .94], hR: [.14, .34, .93], kL: [.05, .10, .52], kR: [.08, .06, -.50] }],
      [.27, { still: 1, root: [0, -.32, .22], hips: [22, -10, 0], hR: [.12, .28, .95] }]], { fade: .05 }),
    // the stamp: knee and pole go up together and come down together; the stones answer
    swing1: L(.82, hit(.31, .12), [
      [.17, { root: [-.05, .0, -.06], kL: [.08, .44, .26], hips: [-4, -26, -4], spine: [4, 4, 0], chest: [-6, 0, 0], look: [8, 2, 0], aR: [.50, .10, .86], fR: [.06, .84, .54], hR: [.04, .99, .10], aL: [.60, -.74, -.30], fL: [.10, -.10, .99], hL: [0, .9, .4] }],
      [.31, { root: [0, -.52, .16], kL: [.10, 0, .44], kR: [.10, 0, -.20], hips: [14, -4, 0], spine: [26, 10, 0], chest: [16, 12, 0], look: [6, 0, 0], aR: [.34, -.44, .84], fR: [.04, -.24, .97], hR: [.02, .74, .67], aL: [.66, -.70, -.20], fL: [-.50, .0, .86], hL: [0, .9, .4] }, 'i'],
      [.43, { root: [0, -.48, .15], kL: [.10, 0, .44], look: [-8, 0, 0], chest: [14, 14, 0], fR: [.04, -.20, .99], hR: [.02, .70, .71] }],
      [.56, { root: [0, -.28, .10], kL: [.10, 0, .44], hips: [8, -10, 0] }]], { full: true }),
    // the scythe: the right foot comes through, the tree mows from hip to hip, and he walks out of the turn behind it
    swing2: L(.92, hit(.35, .13), [
      [.17, { root: [-.05, -.20, -.10], hips: [8, -54, -4], spine: [16, -10, 0], chest: [8, -22, 0], look: [4, 6, 0], aR: [.86, -.30, -.42], fR: [.70, .04, -.70], hR: [.56, .10, -.82], aL: [.50, -.86, .10], fL: [-.76, -.10, .64], hL: [0, .8, .6] }],
      [.27, { root: [0, -.16, .10], kR: [.14, .12, .10], hips: [8, -20, 0], aR: [.96, -.24, .10], fR: [.92, -.08, .38], hR: [.98, -.04, .20] }],
      [.35, { root: [.02, -.26, .22], kR: [.12, 0, .42], hips: [12, 22, 4], spine: [20, 14, 0], chest: [10, 28, 0], look: [6, -10, 0], aR: [.40, -.62, .68], fR: [.14, -.20, .97], hR: [.44, -.02, .90], aL: [.88, -.26, -.40], fL: [.86, .10, -.20], hL: [.3, .94, 0] }],
      [.45, { root: [.05, -.28, .24], kR: [.12, 0, .42], hips: [12, 46, 6], chest: [10, 42, 0], look: [4, -20, 0], aR: [-.10, -.62, .78], fR: [-.70, -.14, .70], hR: [-.92, .02, .40], aL: [.90, -.16, -.40], fL: [.90, .24, -.10] }],
      [.58, { root: [.03, -.18, .16], kR: [.12, 0, .42], hips: [8, 30, 2], chest: [8, 22, 0], look: [2, -4, 0], aR: [.14, -.60, .78], fR: [-.36, -.04, .93], hR: [-.86, .36, .36], aL: [.80, -.46, .10], fL: [.60, .10, .60] }],
      [.72, { root: [0, -.10, .06], kR: [.13, .10, .08], hips: [6, 0, 0], aR: [.54, -.56, .62], fR: [.16, .0, .98], hR: [-.24, .96, .16], aL: [.46, -.80, .36], fL: [-.30, .30, .90] }]]),
    // the felling: the tree goes up over the shoulder, stands there for a breath, and falls
    swing3: L(1.04, hit(.44, .16), [
      [.16, { root: [0, -.18, -.08], hips: [2, -30, -4], spine: [10, 0, 0], chest: [0, -8, 0], look: [-4, 4, 0], aR: [.70, .10, .70], fR: [.30, .90, .30], hR: [.26, .94, -.20], aL: [.60, -.70, .40], fL: [-.40, .10, .91] }],
      [.31, { root: [-.03, -.02, -.12], kL: [.08, .16, .34], hips: [-8, -36, -4], spine: [-6, 0, 0], chest: [-14, -10, 0], look: [6, 4, 0], aR: [.62, .76, -.12], fR: [.30, .78, -.55], hR: [.20, .50, -.84], aL: [.56, -.10, .82], fL: [-.10, .50, .86], hL: [0, .9, -.2] }],
      [.385, { root: [0, -.20, .16], kL: [.09, .10, .56], hips: [6, -18, 0], aR: [.40, .62, .60], fR: [.08, .62, .50], hR: [.10, .66, .30] }],
      [.44, { root: [.0, -.50, .34], kL: [.10, 0, .66], kR: [.12, .02, -.34], hips: [22, 2, 0], spine: [30, 10, 0], chest: [20, 12, 0], look: [16, 0, 0], aR: [.26, -.36, .90], fR: [.02, -.56, .83], hR: [.02, -.42, .91], aL: [.86, -.30, -.40], fL: [.80, .0, -.40], hL: [.3, .94, 0] }],
      [.56, { root: [.0, -.47, .32], kL: [.10, 0, .66], hips: [20, 4, 0], look: [4, 0, 0], hR: [.06, -.34, .94], aL: [.88, -.20, -.40] }],
      [.74, { root: [.0, -.30, .16], kL: [.08, .05, .44], hips: [12, -10, 0], spine: [24, 6, 0], chest: [10, 6, 0], look: [4, 2, 0], aR: [.60, -.66, .44], fR: [.36, -.20, .91], hR: [.34, .60, .72], aL: [.50, -.80, .20], fL: [-.30, .20, .93] }],
      [.90, { root: [-.01, -.14, .04], kL: [.06, 0, .22], hR: [.16, .97, .16] }]], { full: true }),
    // he shows it to the sky: idol up at arm's length, all his weight hanging on the pole
    cast: L(.74, cast(.29, .12), [
      [.14, { root: [-.02, -.26, .02], hips: [12, -10, 0], spine: [26, 4, 0], chest: [16, 0, 0], look: [30, 6, 0], aL: [.34, -.56, .75], fL: [-.40, .72, .56], hL: [0, .96, -.28], hR: [.12, .97, -.24], fR: [.16, -.40, .90] }],
      [.29, { root: [-.05, -.03, .06], hips: [-2, -6, -5], spine: [2, 6, -4], chest: [-10, 6, -4], look: [-30, 14, 0], aL: [.42, .88, .26], fL: [.10, .96, .24], hL: [.10, .98, .16], aR: [.64, -.74, .20], fR: [.30, -.70, .64], hR: [.24, .96, -.10] }],
      [.46, { root: [-.05, -.05, .06], look: [-26, 8, 0], chest: [-8, 10, -4], aL: [.48, .84, .28], hL: [.24, .94, .22] }],
      [.58, { root: [-.02, -.13, .02], aL: [.56, -.20, .80], fL: [.0, .70, .70], look: [0, 6, 0] }]]),
    // from below, round the pole as round a doorpost: the left arm swings back and lets go
    throw: L(.74, cast(.26, .1, 'throw'), [
      [.14, { root: [-.05, -.18, -.06], hips: [6, 12, 0], spine: [18, 16, 0], chest: [10, 24, 0], look: [2, -8, 0], aL: [.50, -.62, -.60], fL: [.40, -.70, -.58], hL: [.2, .8, -.5], hR: [.10, .97, -.20] }],
      [.26, { root: [-.02, -.14, .20], kL: [.08, 0, .46], hips: [8, -26, 0], spine: [14, -4, 0], chest: [6, -20, 0], look: [-2, 0, 0], aL: [.30, -.10, .95], fL: [.04, .30, .95], hL: [0, .7, .7], aR: [.70, -.70, -.10], fR: [.40, -.60, .69], hR: [.20, .95, -.24] }],
      [.38, { root: [-.02, -.12, .22], kL: [.08, 0, .46], hips: [6, -34, 0], chest: [2, -26, 0], look: [-8, 0, 0], aL: [.50, -.36, .80], fL: [.20, .20, .96], hL: [0, .9, .3] }],
      [.54, { root: [-.02, -.12, .10], kL: [.07, .05, .30], aL: [.50, -.60, .62], fL: [.0, .30, .94] }]], { gone: { L: [.26, .52] } }),
    // the tree across his breast, under the chin, the other forearm behind it; he sinks and is shoved back a hand
    guard: L(.50, [], [
      [.08, { root: [0, -.26, .02], hips: [10, -8, 0], spine: [24, 4, 0], chest: [12, 4, 0], look: [6, 0, 0], aR: [.70, -.70, .20], fR: [.16, -.10, .98], hR: [-.80, .50, .34], aL: [.52, -.74, .40], fL: [-.20, -.06, .98], hL: [-.3, .9, .2] }],
      [.17, { root: [0, -.32, -.14], hips: [4, -10, 0], spine: [26, 4, 0], chest: [16, 4, 0], look: [-4, 2, 0], hR: [-.88, .32, .34], fR: [.10, -.04, .99], fL: [-.24, .06, .97] }],
      [.31, { root: [0, -.24, -.06], look: [2, 2, 0], aR: [.72, -.60, .36], fR: [.24, .0, .97], hR: [-.56, .80, .22] }], [.40, { aR: [.74, -.46, .50], fR: [.36, .06, .93], hR: [-.16, .97, .16] }]], { out: .18 }),
    // the pole stays where it stands, he swings on it like a gate
    hurt: L(.56, [], [
      [.07, { root: [0, -.06, -.20], kL: [.06, .06, .10], hips: [-10, -14, 0], spine: [24, 6, 0], chest: [26, 6, 0], look: [36, 6, 0], aR: [.58, -.10, .80], fR: [.16, .14, .97], hR: [.08, .94, -.34], aL: [.60, -.30, .74], fL: [.10, .30, .95], hL: [.3, .9, .3] }],
      [.13, { still: 1, root: [0, -.10, -.24], look: [30, 6, 0] }], [.21, { still: 1, root: [-.02, -.18, -.20], kL: [.06, 0, .10], hips: [0, -20, -2], spine: [16, 6, 0], chest: [4, 8, 0], look: [-8, 2, 4], aL: [.56, -.70, .30], fL: [-.20, .16, .97], hL: [.1, .9, .4] }],
      [.31, { root: [-.02, -.34, -.08], kL: [.06, .04, .16], hips: [12, -18, -3], spine: [26, 6, 4], chest: [14, 8, 2], look: [8, 2, 0], aR: S.aR, fR: S.fR, hR: S.hR }], [.40, { still: 1, root: [-.02, -.24, -.02] }]]),
    // over the pole: the wind goes out of him, he folds round it
    hurt2: L(.54, [], [
      [.08, { root: [-.06, -.24, -.06], hips: [16, -22, -6], spine: [32, 8, -4], chest: [20, 10, -4], look: [34, 8, -8], aR: [.60, -.50, .62], fR: [-.20, -.20, .96], hR: [.20, .97, .10], aL: [.30, -.94, .10], fL: [-.90, .0, .44], hL: [-.4, .8, .4] }],
      [.14, { still: 1, root: [-.08, -.28, -.08] }], [.24, { root: [-.05, -.32, -.02], hips: [16, -18, -4], look: [6, -6, 6], hR: [.16, .97, -.06] }],
      [.37, { root: [-.03, -.18, .02], hips: [8, -18, -3], look: [-2, 6, 0], chest: [6, 8, 2] }]]),
    // from behind: the pole catches him; he hangs over it on both arms
    hurtB: L(.56, [], [
      [.07, { root: [0, -.10, .18], hips: [14, -14, 0], spine: [6, 6, 0], chest: [-16, 6, 0], look: [-26, 4, 0], aR: [.56, -.70, -.10], fR: [.20, -.70, .66], hR: [.10, .96, .26], aL: [.80, -.20, .30], fL: [.60, .40, .60], hL: [.4, .9, -.1] }],
      [.12, { still: 1, root: [0, -.12, .22], chest: [-14, 6, 0] }], [.22, { root: [0, -.26, .26], kL: [.06, 0, .44], hips: [20, -16, 0], spine: [30, 6, 0], chest: [16, 8, 0], look: [22, 4, 0], aR: [.50, -.46, .70], fR: [.10, -.26, .96], hR: [.06, .97, .06], aL: [.50, -.60, .60], fL: [-.20, .20, .96] }],
      [.38, { root: [-.01, -.16, .10], kL: [.06, .06, .28], hips: [8, -18, -2], look: [0, 6, 0] }]]),
    // from the left: he is pushed on to his third leg and it holds
    hurtL: L(.56, [], [
      [.07, { root: [-.18, -.12, .0], kL: [-.02, .08, .20], hips: [6, -22, 14], spine: [16, 0, 18], chest: [8, -14, 18], look: [6, -20, 26], aR: [.90, -.10, .30], fR: [.60, .10, .79], hR: [-.04, .98, -.18], aL: [.50, -.86, .10], fL: [.30, -.30, .90], hL: [.2, .95, .2] }],
      [.13, { still: 1, root: [-.21, -.15, .0], look: [8, -16, 28] }], [.21, { root: [-.14, -.24, .0], kL: [-.02, 0, .20], hips: [8, -14, 4], spine: [22, 8, 0], look: [6, 20, 0], hR: [.02, .98, -.18] }],
      [.32, { root: [-.05, -.34, .02], kL: [.04, .05, .20], look: [6, 10, 0], aR: S.aR, fR: S.fR, hR: S.hR }], [.41, { still: 1, root: [-.03, -.24, .02] }]]),
    // from the right: the pole is knocked out from under him; the left foot has to do its work, then he sets it down again
    hurtR: L(.58, [], [
      [.07, { root: [.14, -.14, .0], hips: [4, -10, -16], spine: [18, 14, -16], chest: [8, 30, -14], look: [6, 24, -26], aR: [.34, -.44, .83], fR: [-.36, .24, .90], hR: [.50, .86, .10], aL: [.86, -.30, .40], fL: [.60, .50, .60], hL: [.5, .8, .2] }],
      [.13, { still: 1, root: [.17, -.17, .0], look: [8, 20, -28] }], [.22, { root: [.12, -.28, .0], kL: [.18, 0, .20], hips: [10, -24, 2], spine: [22, 2, 4], look: [4, -12, 4], aR: [.60, -.50, .62], fR: [.20, .10, .97], hR: [.40, .90, -.20], aL: [.56, -.66, .50] }],
      [.34, { ...PLANT, root: [.02, -.33, .02], kL: [.11, .05, .20], look: [2, 0, 0] }]]),
    // he does not let go of either: the pole holds him till the knees are down, the idol goes to the floor before his face and he reaches for it
    die: late(act('~bow/death-forward1', [[0, .20], [.45, .95], [1.0, 1.60], [1.30, 1.98], [1.55, 2.25], [2.1, 3.0]], [[1.45, 'fall']], { hold: true, full: true, fade: .12, soon: { spine: .36, chest: .36, neck: .38, head: .38 } }), () => [
      [.06, { spine: [12, 6, 0], chest: [6, 4, 0], neck: [4, 0, 0], head: [2, 0, 0] }], [.20, { spine: [14, 6, 0], chest: [6, 4, 0], neck: [12, 0, 0], head: [8, 0, 0] }], [.36, { spine: [14, 4, 0], chest: [6, 2, 0], neck: [0, 0, 4], head: [-10, 0, 4] }],
      [.15, on([50, 15, 2], { aR: [.50, -.50, .70], fR: [.10, .0, .99], hR: [.05, .99, .10], aL: [.44, -.88, .10], fL: [-.80, .20, .56], hL: [-.2, .9, .3] })],
      [.45, on([50, 6, 10], { aR: [.44, -.20, .88], fR: [.04, .20, .98], hR: [.03, .99, .12], aL: [.40, -.90, .16], fL: [-.78, .24, .58], hL: [-.2, .9, .3] })],
      [.76, on([15, -3, 3], { aR: [.40, .56, .72], fR: [.08, .72, .69], hR: [.06, .97, .22], aL: [.44, -.84, .30], fL: [-.60, .10, .79], hL: [-.1, .9, .4] })],
      [1.0, on([39, -11, -5], { aR: [.52, .06, .85], fR: [.12, -.10, .98], hR: [.10, .80, .60], aL: [.52, -.62, .58], fL: [-.20, -.40, .89], hL: [0, .8, .6] })],
      [1.21, on([85, -11, -2], { aR: [.62, -.40, .67], fR: [.24, -.60, .76], hR: [.20, .30, .93], aL: [.60, -.50, .62], fL: [.0, -.66, .75], hL: [0, .7, .7] })],
      [1.46, on([96, -14, -37], { aR: [.74, -.14, .65], fR: [.36, -.06, .93], hR: [.30, .10, .95], aL: [.60, -.10, .79], fL: [-.42, -.04, .90], hL: [0, .9, .4] })],
      [2.05, on([94, -42, -10], { aR: [.78, -.14, .60], fR: [.40, -.05, .91], hR: [.30, .10, .95], aL: [.52, -.10, .84], fL: [-.30, -.03, .95], hL: [0, .9, .4] })]]),
    // out of the skull he carries: tipped like a cup, wiped with the back of the hand
    drink: L(.98, [[.36, 'cast']], [
      [.22, { root: [-.03, -.10, .0], hips: [2, -16, -4], spine: [12, 6, 0], chest: [2, 4, 0], look: [-2, 6, 0], aL: [.56, -.34, .74], fL: [-.60, .76, -.10], hL: [-.2, .9, -.3] }],
      [.38, { root: [-.05, -.06, -.04], spine: [6, 6, 0], chest: [-8, 4, 0], look: [-34, 6, 6], aL: [.60, .0, .80], fL: [-.62, .74, -.12], hL: [-.60, .30, -.74] }],
      [.60, { chest: [-10, 4, 0], look: [-40, 6, 6], aL: [.62, .06, .78], hL: [-.66, .0, -.75] }],
      [.76, { root: [-.02, -.16, .04], spine: [22, 6, 0], chest: [10, 6, 0], look: [16, 6, 0], aL: [.60, -.56, .56], fL: [-.30, .50, .81], hL: [0, .9, .3] }]]),
    // twice the pole on the stones, and at the third the idol is thrust into their faces and both of them bellow
    roar: L(1.10, [[.10, 'whoosh'], [.36, 'roar'], [.40, 'cast']], [
      [.10, { root: [-.02, -.04, -.02], hips: [2, -20, -3], fR: [.16, .10, .97], aR: [.54, -.56, .62], hR: [.08, .99, -.10], look: [6, 4, 0] }],
      [.17, { root: [-.02, -.20, .02], hips: [10, -18, -3], fR: [.16, -.56, .81], aR: [.52, -.74, .40], hR: [.10, .98, -.16], look: [16, 4, 0] }],
      [.26, { root: [-.02, -.12, -.06], hips: [10, -20, -3], spine: [22, 2, 0], chest: [12, 6, 0], fR: [.16, .10, .97], aR: [.54, -.56, .62], hR: [.08, .99, -.10], look: [16, 4, 0], aL: [.60, -.76, -.10], fL: [.10, -.10, .99] }],
      [.38, { root: [-.02, -.26, .24], kL: [.12, 0, .50], hips: [2, -30, 0], spine: [2, -4, 0], chest: [-16, -14, 0], look: [-26, 0, 0], aR: [.70, -.70, .10], fR: [.40, -.56, .72], hR: [.24, .95, -.18], aL: [.88, .0, .48], fL: [.72, .26, .64], hL: [.2, .97, .1] }],
      [.45, { still: 1, root: [-.02, -.20, .20], chest: [-13, -16, 4], look: [-30, 4, 5], hL: [.36, .92, .1] }], [.52, { still: 1, root: [-.02, -.30, .27], hips: [5, -30, 0], chest: [-18, -12, -4], look: [-24, -4, -5], aL: [.90, .10, .42], fL: [.74, .36, .56], hL: [-.10, .99, .1] }],
      [.59, { still: 1, root: [-.02, -.23, .22], hips: [2, -31, 0], chest: [-14, -16, 3], look: [-30, 3, 4], hL: [.36, .92, .1] }], [.67, { still: 1, root: [-.02, -.31, .26], hips: [6, -29, 0], chest: [-16, -12, -2], look: [-22, 0, -3], aL: [.88, -.10, .46], fL: [.70, .14, .70] }],
      [.86, { root: [-.02, -.24, .12], kL: [.08, 0, .32], hips: [6, -22, -2], spine: [14, 4, 2], chest: [-2, 2, 0], look: [-8, 4, 0], aL: [.62, -.66, .40], fL: [.20, -.10, .97], hL: [0, 1, .06] }]]),
    // tree and idol up to the sky, the belly out, and he sways under them
    raise: L(.98, [[.14, 'whoosh'], [.40, 'cast']], [
      [.18, { root: [0, -.38, .0], hips: [16, -10, 0], spine: [30, 4, 0], chest: [16, 4, 0], look: [20, 2, 0], aR: [.54, -.40, .74], fR: [.14, .0, .99], hR: [.10, .97, .10], aL: [.50, -.80, .30], fL: [-.10, -.40, .91], hL: [0, .8, .6] }],
      [.40, { root: [0, .0, .08], hips: [-10, -8, 0], spine: [-4, 4, 0], chest: [-14, 4, 0], look: [-34, 0, 0], aR: [.60, .78, .14], fR: [.30, .94, .10], hR: [.24, .96, .06], aL: [.60, .78, .14], fL: [.30, .94, .10], hL: [.2, .97, .1] }],
      [.56, { root: [.04, -.02, .08], hips: [-10, -8, 5], chest: [-14, 4, 6], look: [-32, 4, 6], hR: [.10, .99, .06], hL: [.36, .92, .1] }],
      [.70, { root: [-.04, -.03, .08], hips: [-8, -10, -5], chest: [-12, 4, -6], look: [-30, -4, -6], hR: [.38, .92, .06], hL: [.06, .99, .1] }]]),
    // down on one knee with the whole man on top of the pole: it goes into the ground
    slam: L(.98, [[.14, 'whoosh'], [.40, 'hit']], [
      [.22, { root: [0, .04, .02], hips: [-4, -16, 0], spine: [2, 6, 0], chest: [-8, 6, 0], look: [16, 0, 0], aR: [.46, .70, .56], fR: [.06, .96, .26], hR: [.04, .99, .06], aL: [.90, .06, .44], fL: [.70, .50, .50], hL: [.2, .97, 0], kL: [.06, .04, .24] }],
      [.40, { root: [0, -.58, .10], kL: [.10, 0, .44], kR: [.14, .08, -.26], hips: [14, -10, 0], spine: [30, 6, 0], chest: [18, 6, 0], look: [22, 0, 0], aR: [.40, -.10, .91], fR: [-.04, .22, .97], hR: [.02, 1, .02], aL: [.66, -.50, .56], fL: [.10, -.10, .99], hL: [-.1, .98, .1] }, 'i'],
      [.56, { still: 1, root: [0, -.55, .10], look: [0, 0, 0], hR: [.06, .99, -.04] }],
      [.76, { root: [-.01, -.24, .04], kL: [.07, .04, .28], kR: [.11, .03, -.18], hips: [8, -16, 0] }]], { full: true }),
    // the idol looks at them from close by: a step, the left arm out, a turn of its head
    push: L(.70, cast(.24, .12), [
      [.12, { root: [-.02, -.16, -.08], hips: [6, 6, 0], spine: [18, 12, 0], chest: [8, 18, 0], look: [4, -4, 0], aL: [.70, -.60, -.38], fL: [-.40, .60, .70], hL: [0, .9, -.4] }],
      [.24, { root: [-.02, -.18, .18], kL: [.08, 0, .44], hips: [10, -38, 0], spine: [16, -4, 0], chest: [6, -18, 0], look: [0, 0, 0], aL: [.30, -.04, .95], fL: [.0, .06, .99], hL: [0, .94, .34], aR: [.60, -.76, -.20], fR: [.30, -.60, .74], hR: [.20, .96, -.18] }],
      [.36, { root: [-.02, -.18, .20], kL: [.08, 0, .44], hL: [.50, .84, .2], look: [0, 6, 6] }], [.48, { hL: [-.30, .94, .2], kL: [.08, .05, .36], root: [-.02, -.15, .12] }]]),
    // on both knees, brow against the pole, the idol on the floor in front of them
    pray: L(2.4, [[.95, 'cast']], [
      [.50, { root: [0, -.64, .06], kL: [.10, .08, -.28], kR: [.14, .08, -.34], hips: [8, -4, 0], spine: [26, 4, 0], chest: [14, 2, 0], look: [36, 0, 0], aR: [.40, -.24, .88], fR: [-.10, .36, .93], hR: [.04, .99, -.06], aL: [.40, -.70, .60], fL: [-.40, -.30, .86], hL: [0, .98, .1] }],
      [1.0, { still: 1, root: [0, -.65, .06], spine: [32, 4, 0], look: [50, 0, 0], aR: [.40, .0, .92] }], [1.35, { still: 1, spine: [26, 4, 0], look: [26, 0, 0] }],
      [1.75, { still: 1, root: [0, -.64, .06], spine: [32, 4, 0], look: [50, 0, 0] }]]),
    // asleep on his feet, hung over the pole; it slips, he catches himself and looks round who has seen it
    wake: L(2.6, [], [
      [.01, { root: [-.05, -.22, .06], hips: [12, -10, -6], spine: [34, 4, -4], chest: [18, 4, -4], look: [54, -6, -14], aR: [.50, -.70, .50], fR: [.0, -.20, .98], hR: [.08, .98, -.14], aL: [.34, -.94, .0], fL: [-.10, -.92, .38], hL: [0, .4, .9] }],
      [.80, { still: 1, spine: [30, 4, -4], look: [50, -6, -12] }], [1.0, { still: 1, root: [-.10, -.32, .10], hips: [18, -10, -10], hR: [.24, .95, .18], look: [58, -6, -20] }],
      [1.16, { root: [.0, -.06, .0], hips: [2, -16, 0], spine: [8, 6, 0], chest: [-4, 6, 0], look: [-12, 6, 0], hR: [.06, .99, -.08], aL: [.70, -.40, .60], fL: [.0, .60, .80], hL: [0, .98, .1] }],
      [1.50, { look: [0, 40, 0], root: [-.02, -.12, .02] }], [1.95, { look: [2, -36, 0], hL: [-.2, .95, .1] }]], { fade: .05, out: .3 }),
    // the hill gets up: a long squat, off both feet with the pole under his arm like a mast, knees up, and down flat on both soles so that everything he hangs with rattles
    leap: A(1.06, [[.16, 'jump'], [.66, 'hit']], [
      [.13, { root: [0, -.62, -.04], kL: [.08, 0, .20], kR: [.12, 0, -.06], hips: [30, -10, 0], spine: [34, 4, 0], chest: [12, 4, 0], look: [-14, 0, 0], aR: [.60, -.16, .74], fR: [.22, .30, .93], hR: [.10, .97, .16], aL: [.60, -.70, -.40], fL: [.30, -.60, .30], hL: [.2, .9, .2] }],
      [.27, { root: [0, .04, .04], lL: [.10, -.86, -.20], lR: [.12, -.90, -.10], hips: [2, -6, 0], spine: [2, 4, 0], chest: [-12, 4, 0], look: [-20, 0, 0], aR: [.60, .30, .70], fR: [.30, .70, .60], hR: [.10, .97, -.20], aL: [.80, .30, .40], fL: [.60, .70, .30], hL: [.2, .97, 0] }],
      [.44, { lL: [.34, -.34, .50, 10], lR: [.34, -.34, .50, 10], hips: [20, 0, 0], spine: [26, 4, 0], chest: [8, 4, 0], look: [10, 0, 0], aR: [.60, .10, .70], fR: [.20, .50, .80], hR: [.04, .99, .10] }],
      [.61, { still: 1, lL: [.26, -.78, .30, 0], lR: [.26, -.78, .20, 0], hips: [10, 0, 0] }],
      [.69, { root: [0, -.66, .02], kL: [.20, 0, .24], kR: [.24, 0, .0], hips: [30, 0, 0], spine: [36, 4, 0], chest: [14, 4, 0], look: [-10, 0, 0], aR: [.54, .18, .82], fR: [.12, .40, .91], hR: [.04, .99, .06], aL: [.80, -.50, .20], fL: [.40, -.10, .90], hL: [.1, .95, .2] }],
      [.84, { still: 1, root: [0, -.52, .02], hips: [22, -6, 0], look: [-14, 0, 0] }]], { full: true }),
    // the maypole: the tree laid out level on one side, the little god on the other to hold the balance, and he stamps round under them, one knee up at every half turn
    whirl: Object.assign(L(.84, [], [
      [.01, { root: [.03, -.18, 0], kL: [.10, 0, .14], kR: [.12, .30, .10], hips: [8, 0, 5], spine: [14, 6, 3], chest: [6, 10, 3], look: [6, 26, 0], aR: [.92, .10, .20], fR: [.94, .14, .20], hR: [.97, .16, .10], aL: [.90, -.30, .10], fL: [.86, .20, .30], hL: [.3, .94, 0] }],
      [.21, { root: [0, -.38, 0], kL: [.14, .0, .06], kR: [.16, .0, -.06], hips: [16, 0, 0], aR: [.92, -.16, .20], fR: [.96, -.10, .20], hR: [.98, .0, .10], aL: [.92, .0, .10], fL: [.84, .40, .20] }],
      [.42, { root: [-.03, -.18, 0], kL: [.12, .30, .10], kR: [.12, 0, -.10], hips: [8, 0, -5], spine: [14, 6, -3], chest: [6, 10, -3], look: [4, 26, 0], aR: [.90, -.34, .20], fR: [.94, -.24, .20], hR: [.97, -.14, .10], aL: [.88, .34, .10], fL: [.60, .76, .10] }],
      [.63, { root: [0, -.38, 0], kL: [.14, .0, .06], kR: [.16, .0, -.06], hips: [16, 0, 0], aR: [.92, -.16, .20], fR: [.96, -.10, .20], hR: [.98, .0, .10], aL: [.92, .0, .10], fL: [.84, .40, .20] }],
      [.84, { root: [.03, -.18, 0], kL: [.10, 0, .14], kR: [.12, .30, .10], hips: [8, 0, 5], spine: [14, 6, 3], chest: [6, 10, 3], look: [6, 26, 0], aR: [.92, .10, .20], fR: [.94, .14, .20], hR: [.97, .16, .10], aL: [.90, -.30, .10], fL: [.86, .20, .30], hL: [.3, .94, 0] }]], { loop: true, hold: true, slide: true, full: true, fade: .12, lead: 0 }), { hold: false }),
    // the idol speaks, he only holds it: at every word it kicks him in the shoulder, and he sets the pole behind him and leans in again
    channel: Object.assign(L(.86, [[.10, 'cast']], [
      [.01, { root: [0, -.30, .14], kL: [.08, 0, .44], kR: [.12, 0, -.30], hips: [12, -22, 0], spine: [24, 4, 0], chest: [8, 0, 0], look: [0, 6, 0], aR: [.60, -.70, -.10], fR: [.40, -.60, .30], hR: [.20, .90, .40], ...ASIDE }],
      [.21, { root: [0, -.34, -.04], hips: [2, -38, 0], spine: [12, 0, 0], chest: [-8, -14, 0], look: [4, 4, 0], aL: [.92, -.20, .32], fL: [.52, .40, .76], hL: [.1, .98, -.16] }],
      [.43, { root: [0, -.34, .20], hips: [15, -16, 0], spine: [26, 6, 0], chest: [10, 4, 0], look: [-4, -6, 0], ...ASIDE, aL: [.66, -.22, .72] }], [.64, { root: [0, -.40, -.06], hips: [0, -40, 0], spine: [10, 0, 0], chest: [-10, -16, 0], look: [4, 10, 0], aL: [.94, -.10, .28], fL: [.56, .46, .70], hL: [.20, .97, -.16] }],
      [.86, { root: [0, -.30, .14], kL: [.08, 0, .44], kR: [.12, 0, -.30], hips: [12, -22, 0], spine: [24, 4, 0], chest: [8, 0, 0], look: [0, 6, 0], aR: [.60, -.70, -.10], fR: [.40, -.60, .30], hR: [.20, .90, .40], ...ASIDE }]], { loop: true, hold: true, fade: .10, lead: 0 }), { hold: false }),
  },  // every deed is something one does with a tree and a small god
  // what everybody waits for
  signs: {
    // he has it by the hair and it is fast in the ground: down between his own knees, one heave with a straight back, it slips back, he spits, and with the second it comes, and he with it, up along himself on to his toes, till he is as long and as straight as what stands there. Then he has to step back to see the top of it
    signature: A(1.52, [[.30, 'whoosh'], [.62, 'whoosh'], [.80, 'cast']], [
      [.10, { root: [.02, -.34, -.02], kL: [.16, .06, .14], hips: [14, -8, 0], spine: [24, 4, 0], chest: [10, 4, 0], look: [14, 0, 0], aR: [.72, -.44, .54], fR: [.44, -.10, .89], hR: [.10, .99, -.04], aL: [.40, -.80, .46], fL: [.0, -.50, .86], hL: [0, .8, .6] }],
      [.24, { root: [.0, -.74, -.06], kL: [.26, 0, .16], kR: [.24, 0, .02], hips: [34, 0, 0], spine: [30, 2, 0], chest: [10, 0, 0], look: [14, 0, 0], aR: [.80, .10, .60], fR: [.44, .40, .80], hR: [.10, .99, -.02], aL: [.10, -.86, .50], fL: [-.16, -.92, .36], hL: [0, .3, .95] }],
      [.42, { still: 1, root: [.0, -.46, -.12], hips: [30, 0, 0], spine: [6, 2, 0], chest: [-8, 0, 0], look: [-20, 0, 0], aR: [.80, -.20, .56], fR: [.44, .10, .89], aL: [.14, -.84, .52], fL: [-.10, -.78, .62] }],
      [.54, { still: 1, root: [.07, -.74, -.02], hips: [34, 20, 6], spine: [28, 8, 2], chest: [8, 6, 0], look: [2, 14, -10], hR: [-.24, .96, .16], aL: [.54, -.66, .52], fL: [.40, -.76, .51] }],
      [.70, { kL: [.18, .05, .14], kR: [.17, .05, .02] }],
      [.80, { root: [.0, .05, .02], kL: [.10, 0, .12, 38], kR: [.10, 0, .02, 38], hips: [-8, -6, 0], spine: [-6, 0, -2], chest: [-14, 0, -4], look: [-42, 0, 0], aR: [.84, -.50, .24], fR: [.60, -.60, .52], hR: [.14, .98, .06], aL: [.56, .82, .04], fL: [.26, .96, -.04], hL: [.1, .99, .0] }, 'i'],
      [.95, { still: 1, root: [.0, .02, -.01], kL: [.10, 0, .12, 16], kR: [.10, 0, .02, 16], look: [-48, 0, 8], chest: [-22, 0, -8], aL: [.40, .92, .0], fL: [.10, .99, -.04] }],
      [1.03, { kR: [.13, .07, -.20, 0] }],
      [1.12, { root: [-.05, -.16, -.22], kL: [.08, 0, .20, 0], kR: [.16, 0, -.40, 0], hips: [-4, -22, 0], spine: [2, 2, 0], chest: [-10, 2, 0], look: [-40, 10, 0], aR: [.60, -.50, .62], fR: [.20, -.20, .96], hR: [.06, .99, .10], aL: [.50, -.10, .86], fL: [.20, .60, .77], hL: [0, .96, .2] }],
      [1.28, { root: [-.03, -.24, -.10], kL: [.08, 0, .20], kR: [.16, 0, -.40], hips: [4, -20, -2], spine: [12, 6, 2], chest: [2, 8, 2], look: [-4, 6, -8], aR: [.52, -.68, .50], fR: [.16, -.44, .88], hR: [.08, .98, -.10], aL: [.46, -.66, .60], fL: [-.12, .40, .90], hL: [0, 1, .06] }],
      [1.40, { kR: [.14, .07, -.28, 0] }]], { full: true }),
    // he fetches a cedar out of the ground and opens it like a book: down with bent knees and up on to his toes, till it stands; the sky does the splitting; and he has both fists in the crack before it has cooled, pole in the one and idol in the
    // other, the brow against the wood, and tears it apart, arms out, breast out, one leg far behind, till both halves lie. Then he puts his own face where the others open their eyes, and shouts with them
    great: A(1.78, [[.16, 'whoosh'], [.58, 'whoosh'], [.76, 'cast'], [1.02, 'whoosh']], [
      [.11, { root: [.0, -.46, .06], kL: [.12, 0, .28], kR: [.16, 0, -.16], hips: [20, -8, 0], spine: [32, 2, 0], chest: [14, 2, 0], look: [16, 0, 0], aR: [.50, -.72, .48], fR: [.24, -.50, .83], hR: [.86, .42, .30], aL: [.40, -.80, .44], fL: [-.08, -.64, .76], hL: [0, .8, .6] }],
      [.27, { root: [.0, .05, -.05], kL: [.10, 0, .26, 28], kR: [.13, 0, -.14, 28], hips: [-8, -4, 0], spine: [-2, 0, 0], chest: [-14, 0, 0], look: [-30, 0, 0], aR: [.50, .78, .38], fR: [.22, .94, .26], hR: [.16, .98, .08], aL: [.46, .82, .34], fL: [.20, .94, .26], hL: [0, .98, .2] }],
      [.40, { still: 1, root: [.0, .02, -.10], hips: [-11, -4, 0], look: [-34, 0, 0] }],
      [.50, { root: [.0, -.34, .24], kL: [.10, 0, .60], kR: [.15, 0, -.26, 16], hips: [14, -4, 0], spine: [15, 2, 0], chest: [4, 0, 0], look: [-4, 0, 0], aR: [.20, -.16, .97], fR: [-.14, .16, .98], hR: [.14, .98, .12], aL: [.36, -.22, .90], fL: [.10, .20, .97], hL: [0, .98, .2] }, 'i'],
      [.58, { still: 1, root: [.0, -.42, .26], hips: [18, -4, 0], look: [0, 0, 0], aR: [.34, -.20, .92], aL: [.44, -.24, .87] }],
      [.68, { kR: [.18, .05, -.40, 10] }],
      [.76, { root: [.0, -.40, -.10], kL: [.12, 0, .60], kR: [.18, 0, -.52, 20], hips: [-4, -4, 0], spine: [2, 0, 0], chest: [-20, 0, 0], look: [-16, 0, 0], aR: [.94, .14, .32], fR: [.92, .24, .30], hR: [.44, .88, .16], aL: [.94, .14, .32], fL: [.92, .24, .30], hL: [.3, .94, .1] }, 'i'],
      [.90, { still: 1, root: [.0, -.50, -.16], chest: [-28, 0, 0], look: [-22, 0, 0], aR: [.96, -.02, -.28], fR: [.95, .12, -.28], hR: [.56, .82, -.10], aL: [.96, -.02, -.28], fL: [.95, .12, -.28], hL: [.4, .9, 0] }],
      [1.06, { root: [.0, -.44, .26], kR: [.18, 0, -.52, 34], hips: [20, -4, 0], spine: [18, 0, 0], chest: [-8, 0, 0], look: [-12, 0, 8], aR: [.90, -.26, -.36], fR: [.90, .06, -.42], hR: [.50, .86, -.10], aL: [.90, -.26, -.36], fL: [.88, .16, -.44] }],
      [1.22, { still: 1, root: [-.03, -.50, .30], hips: [23, 6, -3], look: [-14, 8, -10] }],
      [1.40, { root: [-.01, -.28, .08], kL: [.07, .08, .32], kR: [.18, 0, -.50, 16], hips: [12, -10, -2], spine: [22, 4, 2], chest: [6, 6, 2], look: [-4, 4, 0], aR: [.66, -.56, .50], fR: [.26, -.20, .94], hR: [.14, .98, .10], aL: [.60, -.70, .38], fL: [.10, .30, .95], hL: [0, 1, .06] }],
      [1.56, { kL: [.06, 0, .20], kR: [.15, .08, -.34, 0] }]], { full: true }),
  },
  skills: {
    // he goes down on one knee by the pole and presses the little one into the earth with his flat weight; it does not want to; he leans on it again, and draws the hand away slowly, to see whether it stands
    'Elemental Totem': A(1.40, cast(.42, .2), [
      [.20, { root: [-.03, -.18, -.02], hips: [2, -4, -4], spine: [10, 4, -2], chest: [-2, 4, 0], look: [20, 16, 0], ...PLANT, aL: [.80, -.20, .56], fL: [.36, .56, .74], hL: [0, 1, 0] }],
      [.42, { root: [-.06, -.86, .12], kL: [.12, 0, .46], kR: [.14, .02, -.26, 55], hips: [22, -20, -8], spine: [32, 2, -8], chest: [16, -10, -6], look: [6, 6, 0], aR: [.90, .10, .42], fR: [.78, .36, .52], hR: [.34, .94, .04], aL: [.24, -.80, .56], fL: [.04, -.80, .60], hL: [.0, .98, .18] }],
      [.56, { still: 1, root: [-.04, -.78, .10], hips: [17, -20, -4], look: [-2, 4, 6] }], [.70, { still: 1, root: [-.07, -.89, .14], hips: [24, -22, -10], look: [8, 6, -4] }],
      [.92, { aR: [.72, .0, .68], fR: [.40, .20, .90], hR: [.16, .98, .0], root: [-.02, -.62, .04], hips: [18, -14, -4], spine: [28, 4, -4], chest: [8, 0, 0], look: [26, 14, 12], aL: [.44, -.70, .56], fL: [.10, -.40, .92], hL: [0, .8, .6] }],
      [1.12, { root: [-.02, -.34, .03], kL: [.08, 0, .30], kR: [.12, 0, -.18], hips: [10, -16, -3], spine: [22, 6, 2], chest: [8, 6, 0], look: [10, 10, 0], aR: [.52, -.44, .72], fR: [.14, -.36, .91], hR: S.hR, aL: [.44, -.74, .50], fL: [-.10, .20, .97], hL: [0, .97, .2] }]]),
    // poured out: the idol is a jug; it is filled low behind his left knee, lifted, and emptied in a long bow across them, and he goes round after it on the other foot
    'Healing Stream Totem': L(1.05, cast(.42, .2), [
      [.20, { root: [.05, -.34, -.04], kL: [.12, 0, .14], kR: [.14, 0, -.16], hips: [14, 14, 8], spine: [22, 10, 6], chest: [8, 12, 4], look: [18, 30, 0], aL: [.72, -.60, -.34], fL: [.60, -.76, -.24], hL: [.3, .3, .9] }],
      [.42, { root: [-.05, -.06, .12], kL: [.08, 0, .34], kR: [.12, 0, -.24], hips: [0, -34, 0], spine: [8, 0, 0], chest: [-6, -8, 0], look: [6, 10, 0], aL: [.66, .20, .72], fL: [.44, .26, .86], hL: [.20, -.20, .96] }],
      [.60, { root: [-.09, -.26, .16], kR: [.20, .0, .02], hips: [12, -56, 4], spine: [18, -4, 0], chest: [6, -10, 0], look: [18, -14, 0], aL: [.44, -.40, .80], fL: [.10, -.40, .91], hL: [.0, -.50, .86] }],
      [.76, { root: [-.05, -.34, .10], kR: [.16, .04, -.08], hips: [16, -36, 0], spine: [20, 2, 0], look: [12, -8, 0], aL: [.36, -.76, .54], fL: [-.16, -.36, .92], hL: [.0, .30, .95] }]], { full: true }),
    // he stands up straight to it: the pole goes down over his shoulder like a post into a hole, and then the empty claw of the left hand rakes three furrows up out of the ground
    'Stoneclaw Totem': L(1.25, cast(.42, .16), [
      [.22, { root: [.0, .02, -.08], kL: [.06, .0, .24], hips: [-8, -34, 0], spine: [0, 0, 0], chest: [-14, -8, 0], look: [6, 6, 0], aR: [.60, .76, -.20], fR: [.20, .96, -.10], hR: [.10, .96, .24], aL: [.50, -.60, .60], fL: [-.20, .20, .96], hL: [0, 1, 0] }],
      [.42, { root: [.02, -.16, .10], kL: [.08, 0, .34], hips: [10, -4, 0], spine: [20, 6, 0], chest: [6, 6, 0], look: [18, 4, 0], aR: [.50, -.20, .84], fR: [.10, -.10, .99], hR: [.0, .97, .22], aL: [.60, -.80, .10], fL: [.20, -.90, .40], hL: [.2, .2, .96] }],
      [.56, { still: 1, root: [-.06, -.40, .10], hips: [20, 6, -10], spine: [34, 10, -8], chest: [10, 10, -6], look: [24, 20, 0], aR: [.50, .06, .86], fR: [.10, .20, .97], aL: [.40, -.90, .30], fL: [.10, -.94, .34] }],
      [.76, { still: 1, root: [-.02, -.04, -.04], hips: [-4, 0, 4], spine: [4, 6, 4], chest: [-12, 16, 4], look: [-14, 20, 0], aR: [.50, -.30, .80], fR: [.10, .0, .99], aL: [.80, .50, .40], fL: [.50, .86, .10], hL: [.3, .9, -.3] }], [.92, { still: 1, root: [-.02, -.10, .0], look: [-6, 14, 0], aL: [.74, .26, .60] }]]),
    // the idol goes round his head on a long arm till the wind has hold of it
    'Windfury Totem': L(1.0, cast(.42, .2), [
      [.12, { root: [0, -.24, .0], ...BELT, aL: [.70, -.60, -.30], fL: [.50, -.20, .60], look: [0, 10, 0] }], [.22, { root: [-.03, -.08, .04], look: [-10, 0, 0], chest: [-4, -10, 0], aL: [.60, .70, .60], fL: [.30, .50, .82], hL: [.2, .6, .76] }], [.31, { aL: [.20, .97, .20], fL: [-.76, .40, .40], hL: [-.8, .5, .3], chest: [-6, -4, 0] }], [.37, { aL: [.50, .86, -.10], fL: [.10, .60, -.80], hL: [.1, .5, -.85], chest: [-8, 10, 0] }],
      [.44, { root: [-.03, -.02, .08], look: [-24, 6, 0], chest: [-10, 8, 0], ...SKYL, aL: [.60, .80, .10], fL: [.50, .86, .10], hL: [.5, .86, .1] }], [.66, { still: 1, look: [-28, 10, 0], hL: [.3, .95, .1] }]]),
    // down on one knee, the tree across them all like a yoke; both fists on it, and he presses, and what stood up under it lies down again
    'Earthbind Totem': A(1.35, [[.20, 'whoosh'], [.42, 'cast']], [
      [.06, { aR: [.84, -.44, .30], fR: [.56, .0, .83], hR: [.30, .94, .10] }], [.18, { root: [0, -.12, -.02], hips: [-4, -10, 0], spine: [6, 4, 0], chest: [-6, 4, 0], look: [4, 0, 0], aR: [.60, .20, .76], fR: [.10, .50, .86], hR: [-.86, .40, .30], aL: [.60, .10, .80], fL: [-.10, .50, .86], hL: [0, 1, 0] }],
      [.42, { root: [0, -.80, .06], kL: [.10, 0, .44], kR: [.10, .04, -.30, 60], hips: [26, -4, 0], spine: [36, 4, 0], chest: [18, 2, 0], look: [18, 0, 0], aR: [.50, -.76, .50], fR: [.06, -.50, .86], hR: [-.99, .04, .10], aL: [.46, -.80, .50], fL: [-.10, -.46, .88], hL: [-.6, .8, 0] }],
      [.56, { still: 1, root: [0, -.72, .02], look: [6, 0, 0], hips: [20, -4, 0] }], [.70, { still: 1, root: [.03, -.84, .08], look: [16, 0, 0], hips: [30, -4, 6], hR: [-.98, -.08, .10] }], [.86, { still: 1, root: [-.03, -.80, .06], hips: [26, -4, -6], look: [-6, 0, 0], hR: [-.98, .14, .10] }],
      [1.08, { root: [0, -.34, .04], kL: [.08, 0, .34], kR: [.10, 0, -.18], hips: [10, -14, 0], spine: [24, 6, 0], chest: [10, 6, 0], look: [-4, 4, 0], aR: [.50, -.50, .70], fR: [.10, -.10, .99], hR: [-.30, .90, .20], aL: [.44, -.70, .56], fL: [-.20, .30, .90], hL: [0, 1, 0] }]]),
    // everything he has planted comes home into his arm: he whistles them in with the idol held out low, and folds them against his ribs, tree and all, and his back goes round over them
    'Totemic Recall': L(1.05, cast(.37, .16), [
      [.17, { root: [-.05, -.26, .16], kL: [.08, 0, .44], hips: [12, -40, 0], spine: [18, -4, 0], chest: [2, -14, 0], look: [-4, 20, 0], aL: [.60, -.40, .70], fL: [.50, .0, .86], hL: [.5, .5, .7], aR: [.80, -.50, -.20], fR: [.60, -.30, .70], hR: [.30, .94, -.10] }],
      [.37, { root: [.02, -.10, -.18], kL: [.07, 0, .24], kR: [.12, 0, -.40], hips: [-4, -6, 0], spine: [10, 6, 0], chest: [2, 6, 0], look: [10, -14, 0], aL: [.52, -.80, .30], fL: [-.76, .06, .64], hL: [-.3, .94, .1], aR: [.62, -.72, .30], fR: [-.52, .14, .84], hR: [.46, .88, .06] }],
      [.50, { still: 1, root: [.02, -.36, -.10], hips: [14, 14, 0], spine: [30, 8, 0], chest: [12, 8, 0], look: [22, -10, 0], aR: [.60, -.78, .20], fR: [-.56, .20, .80], hR: [.50, .86, .10] }], [.62, { still: 1, root: [.0, -.28, -.08], hips: [8, 4, 4], look: [10, 0, 10] }],
      [.80, { still: 1, root: [.02, -.20, -.02], hips: [2, -14, 0], spine: [14, 8, 0], chest: [-4, 10, 0], look: [-8, 6, 0], aR: S.aR, fR: S.fR, hR: S.hR, aL: S.aL, fL: S.fL }]]),
    // he stirs the ground like a kettle and pulls the ladle out
    'Magma Totem': L(1.05, cast(.44, .2), [
      [.12, { ...SQUAT, look: [20, 0, 0], ...BELT, aR: [.50, -.30, .80], fR: [.30, -.20, .93], hR: [-.20, .90, -.36] }], [.21, { still: 1, hR: [-.10, .90, .40], hips: [16, -20, 4], fR: [.10, -.20, .97] }], [.29, { still: 1, hR: [.36, .90, .16], hips: [16, -10, -4], fR: [-.10, -.10, .99] }], [.35, { still: 1, hR: [.10, .92, -.36], fR: [.20, -.20, .95] }],
      [.46, { ...ERECT, root: [0, -.08, -.06], look: [6, 0, 0], ...LIFT, aR: [.56, .40, .72], hR: [.10, .90, -.40], ...BELT }], [.58, { still: 1, root: [.03, -.17, -.02], hips: [-1, -14, 4], chest: [-4, -2, 3], look: [10, 2, 0], hR: [.34, .90, -.24] }], [.70, { still: 1, root: [-.03, -.03, -.08], hips: [-8, -6, -4], chest: [-16, 12, -3], look: [8, 12, 0], hR: [-.06, .97, -.24] }], [.82, { still: 1, root: [0, -.15, -.02], chest: [-6, 6, 0], hR: [.16, .98, -.10] }]]),
    // small god and big god are wound up behind his two hips, knocked together before him, and spring apart from the knock; and then he holds them brow to brow
    'Spirit Link Totem': L(1.20, cast(.42, .2), [
      [.22, { root: [0, -.04, -.10], hips: [-8, 0, 0], spine: [0, 4, 0], chest: [-16, 4, 0], look: [4, 0, 0], aL: [.90, -.30, -.24], fL: [.84, .30, .20], hL: [.5, .86, 0], aR: [.92, -.30, -.20], fR: [.90, .10, .30], hR: [.60, .80, .0] }],
      [.42, { root: [0, -.40, .14], kL: [.08, 0, .40], hips: [16, -10, 0], spine: [28, 6, 0], chest: [10, 2, 0], look: [10, 0, 0], aL: [.30, -.30, .90], fL: [-.56, .20, .80], hL: [-.40, .9, 0], aR: [.46, -.40, .80], fR: [-.30, .0, .95], hR: [-.24, .97, .06] }],
      [.52, { still: 1, root: [0, -.30, .02], hips: [6, -10, 0], chest: [-4, 2, 0], look: [-2, 0, 0], aL: [.70, -.20, .70], fL: [.10, .40, .90], hL: [.3, .95, 0], aR: [.80, -.30, .56], fR: [.40, .10, .90], hR: [.34, .94, .0] }],
      [.72, { still: 1, root: [0, -.40, .10], hips: [16, -10, 0], spine: [26, 6, 0], chest: [6, 2, 0], look: [12, 0, 0], aL: [.36, -.40, .84], fL: [-.40, .30, .86], hL: [-.20, .97, 0], aR: [.56, -.44, .70], fR: [-.10, .06, .99], hR: [-.10, .99, .04] }], [.90, { still: 1, root: [0, -.30, .06], look: [-4, 0, 0], chest: [0, 4, 0] }]]),
    // a lintel on two arms: he heaves the tree over his head like the beam of a gate, his knees give, he heaves again, and then the whole pantheon is stood on its foot before them with one blow
    'Grand Pantheon Totem': A(1.95, [[.22, 'whoosh'], [.44, 'cast']], [
      [.06, { aR: [.84, -.44, .30], fR: [.56, .0, .83], hR: [.30, .94, .10], root: [0, -.26, .02], hips: [10, -14, 0] }], [.20, { root: [0, -.60, .02], kL: [.14, 0, .20], kR: [.18, 0, -.10], hips: [26, 0, 0], spine: [34, 4, 0], chest: [14, 0, 0], look: [6, 0, 0], aR: [.60, -.74, .30], fR: [.20, -.60, .76], hR: [-.90, .06, .40], aL: [.60, -.74, .30], fL: [.10, -.60, .80], hL: [0, 1, 0] }],
      [.46, { root: [0, -.02, .02], kL: [.14, 0, .16, 20], kR: [.18, 0, -.08, 20], hips: [-8, 0, 0], spine: [-4, 2, 0], chest: [-14, 0, 0], look: [-30, 0, 0], aR: [.50, .84, .20], fR: [.16, .97, .16], hR: [-.98, .10, .10], aL: [.54, .82, .20], fL: [.14, .98, .16], hL: [0, .99, .1] }],
      [.66, { still: 1, root: [.05, -.24, .0], kL: [.14, 0, .16, 0], kR: [.18, 0, -.08, 0], hips: [2, 0, 8], spine: [6, 2, 4], look: [-20, 0, 0], hR: [-.96, -.20, .10], aR: [.64, .74, .20], aL: [.60, .74, .20] }],
      [.90, { still: 1, root: [-.02, .04, .02], kL: [.14, 0, .16, 30], kR: [.18, 0, -.08, 30], hips: [-10, 0, -4], spine: [-6, 2, -2], chest: [-18, 0, 0], look: [-36, 0, 0], hR: [-.97, .16, .10], aR: [.40, .90, .16], aL: [.46, .87, .16] }],
      [1.08, { root: [0, .02, -.06], hips: [-10, -24, 0], spine: [-4, 0, 0], chest: [-16, -4, 0], look: [-10, 4, 0], aR: [.50, .84, .20], fR: [.20, .94, .10], hR: [-.10, .96, -.20], aL: [.60, .20, .76], fL: [.10, .60, .80], kL: [.10, .24, .40] }],
      [1.24, { root: [0, -.66, .20], kL: [.14, 0, .54], kR: [.18, 0, -.24, 30], hips: [30, 0, 0], spine: [34, 6, 0], chest: [16, 6, 0], look: [-4, 0, 0], aR: [.44, .20, .88], fR: [.0, .48, .87], hR: [.0, .99, .10], aL: [.40, -.56, .74], fL: [-.40, -.20, .90], hL: [0, 1, 0] }],
      [1.42, { still: 1, root: [0, -.56, .18], look: [-16, 0, 0] }], [1.66, { root: [0, -.22, .06], kL: [.08, 0, .28], kR: [.12, 0, -.16], hips: [6, -14, 0], spine: [16, 6, 0], chest: [4, 8, 0], look: [-10, 4, 0], aR: [.52, -.50, .66], fR: [.12, -.20, .96], hR: [.06, .99, .0], aL: [.44, -.70, .56], fL: [-.20, .40, .88] }]]),
    // one hand on the ground, he sniffs; then the throat goes up
    'Spirit Wolf': L(1.10, [[.42, 'cast'], [.46, 'roar']], [
      [.24, { ...KNEEL, spine: [36, 6, 0], chest: [24, 6, 0], look: [44, 10, 0], aL: [.44, -.76, .48], fL: [.0, -.90, .44], hL: [0, .9, .4], aR: [.40, .14, .90], fR: [.0, .40, .92], hR: [.06, .99, .0] }], [.44, { still: 1, spine: [8, 6, 0], chest: [-8, 6, 0], hips: [2, -14, 0], look: [-44, 0, 0], aL: [.60, -.76, -.20], fL: [.30, -.90, .30] }], [.56, { still: 1, root: [0, -.53, .06], chest: [-13, 2, 0], look: [-50, -10, -6], hR: [.12, .99, .04] }], [.70, { still: 1, root: [0, -.59, .08], chest: [-6, 10, 0], look: [-40, 14, 8], spine: [6, 6, 0], hR: [.0, .99, .08] }], [.82, { still: 1, root: [0, -.48, .06], look: [-20, 6, 0], hR: [.08, .99, -.04] }]], { full: true }),
    // the pole is levelled at them from the hip like a beam that breaks a gate
    'Ancestral Bolt': L(.80, cast(.30, .14), [
      [.06, { aR: [.80, -.50, .20], fR: [.44, .0, .90], hR: [.20, .90, .38] }],
      [.16, { root: [0, -.20, -.12], hips: [6, -54, 0], spine: [16, -8, 0], chest: [6, -18, 0], look: [2, 6, 0], ...BELT, aR: [.70, -.50, -.50], fR: [.10, -.20, .97], hR: [.10, .40, .91] }], [.30, { root: [0, -.26, .22], kL: [.08, 0, .52], hips: [12, -6, 0], spine: [22, 10, 0], chest: [10, 16, 0], look: [4, 0, 0], ...BELT, aR: [.20, -.30, .93], fR: [.0, .06, .99], hR: [.02, .10, .99] }], [.41, { still: 1, root: [0, -.22, .10], aR: [.40, -.50, .76], hR: [.04, .20, .98] }]]),
    // the pole draws the ring he stands in
    'Spirit Shield': L(1.10, cast(.44, .24), [
      [.15, { ...SQUAT, look: [10, -20, 0], hips: [14, -60, 0], ...BELT, aR: [.90, -.40, .0], fR: [.80, -.20, .50], hR: [-.36, .84, .30] }], [.30, { still: 1, hips: [14, -10, 0], chest: [12, 14, 0], look: [10, 0, 0], aR: [.50, -.36, .79], fR: [.30, -.10, .95], hR: [-.10, .84, -.50] }], [.44, { still: 1, hips: [12, 36, 0], chest: [10, 26, 0], look: [8, 24, 0], aR: [-.10, -.30, .95], fR: [-.50, .0, .86], hR: [.44, .84, -.20] }], [.62, { ...ERECT, ...STAND, look: [-4, 0, 0], ...SKYL, aL: [.70, .20, .68], fL: [.10, .90, .42] }]]),
    // the head on one side, the idol jerks three times in his fist: you, you, you
    'Hex': L(.90, [[.14, 'whoosh'], [.34, 'cast']], [
      
      [.12, { root: [-.05, -.24, -.10], hips: [4, 16, -6], spine: [14, 12, -4], chest: [2, 24, 0], look: [4, -8, 24], aL: [.70, -.30, .30], fL: [-.60, .76, .10], hL: [-.4, .9, -.3], ...PLANT }], [.20, { root: [.03, -.14, .10], kL: [.02, 0, .22], kR: [.04, .34, .06], hips: [12, -26, 0], spine: [24, 0, 0], chest: [8, -10, 0], look: [2, 0, 26], ...SHOW }],
      [.27, { still: 1, root: [.02, -.06, .02], kR: [.06, .40, -.02], chest: [0, 6, 0], aL: [.50, .10, .80], fL: [-.40, .84, .36], hL: [.4, .9, -.2] }], [.35, { still: 1, root: [.04, -.18, .14], kR: [.04, .32, .10], chest: [10, -16, 0], look: [2, 0, -24], ...SHOW, aL: [.20, -.16, .96] }], [.43, { still: 1, root: [.02, -.06, .04], kR: [.06, .40, .0], chest: [0, 6, 0], aL: [.60, .10, .74], fL: [-.40, .84, .36], hL: [-.4, .9, -.2] }], [.51, { still: 1, root: [-.02, -.30, .20], kR: [.10, 0, .10], chest: [8, -12, 0], look: [2, 0, 24], ...SHOW, aL: [.40, .10, .91] }], [.68, { root: [-.02, -.20, .08], kL: [.05, .0, .24], kR: [.10, .08, -.06] }]], { full: true }),
    // a bow before one who is older; he makes room, sweeps the floor before him with the flat of his arm, and bows again, not so deep: now they are two
    'Ancestral Guardian': L(1.55, cast(.44, .24), [
      [.24, { root: [0, -.20, -.10], hips: [28, -14, 0], spine: [34, 4, 0], chest: [12, 4, 0], look: [22, 0, 0], ...STAND, aR: [.66, .06, .74], ...BELT, aL: [.50, -.80, .30], fL: [-.60, -.10, .80] }],
      [.44, { ...ERECT, root: [-.05, -.06, -.04], hips: [-2, -36, 0], look: [-6, -30, 0], ...STAND, aL: [.84, -.10, .52], fL: [.56, .36, .74], hL: [.3, .9, .1] }],
      [.66, { still: 1, root: [.06, -.20, -.06], kR: [.20, 0, -.20], hips: [4, 10, 4], spine: [12, 8, 4], chest: [0, 20, 0], look: [10, 40, 0], aL: [.96, -.16, .10], fL: [.94, -.10, .30], hL: [.5, .8, .1] }],
      [.92, { still: 1, root: [.06, -.24, -.04], hips: [18, 12, 4], spine: [26, 8, 2], chest: [8, 14, 0], look: [30, 36, 0], aL: [.80, -.50, .30], fL: [.50, -.20, .84] }], [1.16, { still: 1, root: [.02, -.16, .0], hips: [2, -10, 0], spine: [10, 6, 0], chest: [-2, 8, 0], look: [-10, 10, 0], aL: [.50, -.70, .48], fL: [-.16, .50, .84], hL: [0, 1, 0] }]]),
    // a step into somebody who is not there, and out of him again on the other foot
    'Spirit Walk': L(.90, [[.08, 'whoosh'], [.22, 'cast']], [
      [.10, { root: [0, -.26, -.10], hips: [10, -30, 0], look: [12, 0, 0], ...BELT }], [.22, { root: [0, -.12, .30], kL: [.06, .10, .56], kR: [.10, .04, -.40], hips: [16, 0, 0], spine: [26, 8, 0], chest: [4, 10, 0], look: [-14, 0, 0], aR: [.70, -.50, -.50], fR: [.50, -.20, -.80], hR: [.10, .70, -.70], aL: [.80, -.30, .50], fL: [.50, -.10, .86], hL: [.2, .9, .3] }],
      [.34, { root: [.02, .0, .30], kL: [.06, .02, .30], kR: [.12, .40, .30], hips: [-4, 24, 0], spine: [0, 8, 0], chest: [-10, 10, 0], look: [-12, 0, 0], aR: [.90, -.34, -.10], fR: [.80, .10, .50], hR: [.44, .89, -.10], aL: [.86, -.40, -.30], fL: [.80, -.40, -.44], hL: [.4, .8, .4] }],
      [.47, { root: [-.04, -.30, .30], kR: [.12, 0, .56], kL: [.10, .03, -.14], hips: [10, 40, 0], spine: [14, 8, 0], chest: [0, 14, 0], look: [6, -12, 0], aR: [.60, -.44, .66], fR: [.24, .06, .97], hR: [.10, .99, -.06], aL: [.88, -.46, .0], fL: [.80, -.36, .46], hL: [.3, .9, .2] }],
      [.66, { root: [.0, -.16, .10], kR: [.13, .10, .10], kL: [.07, 0, .10], hips: [2, 0, 0], spine: [12, 6, 0], chest: [2, 8, 0], look: [-8, 2, 0], ...PLANT, aL: [.62, -.72, .30], fL: [.10, .0, .99], hL: [0, 1, .06] }]], { full: true }),
    // out of the ground like something green
    'Rebirth': L(1.10, cast(.42, .26), [
      [.20, { ...KNEEL, root: [0, -.62, .02], spine: [26, 6, 0], look: [18, 0, 0], ...STAND, aR: [.66, .10, .74], fR: [.0, .50, .87], ...BELT, aL: [.30, -.90, .30] }], [.42, { still: 1, root: [0, -.30, .04], spine: [14, 6, 0], chest: [-4, 6, 0], hips: [4, -14, 0], look: [-10, 0, 0], ...STAND, aL: [.60, -.30, .74], fL: [.10, .60, .79], hL: [0, 1, 0], kL: [.08, 0, .30], kR: [.12, .0, -.20] }], [.64, { ...ERECT, root: [0, .03, .06], kL: [.06, 0, .20], kR: [.10, 0, -.14], look: [-26, 0, 0], ...STAND, ...SKYL, aL: [.70, .60, .40] }]], { full: true }),
    // up on his hind legs, twice as broad as before, and down with both paws
    'Spirit Bear': L(1.10, [[.30, 'roar'], [.42, 'cast']], [
      [.24, { ...ERECT, root: [0, .02, -.06], look: [-10, 0, 0], aR: [.90, .40, .10], fR: [.50, .86, .10], hR: [.60, .76, -.20], aL: [.90, .40, .10], fL: [.50, .86, .10], hL: [.4, .9, .1] }], [.32, { still: 1, root: [0, .04, -.02], look: [-20, 0, 6] }],
      [.43, { ...SQUAT, root: [0, -.50, .26], kL: [.12, 0, .56], hips: [24, -6, 0], spine: [34, 6, 0], look: [4, 0, 0], aR: [.50, -.30, .82], fR: [.10, -.36, .93], hR: [.50, .60, .62], aL: [.50, -.40, .77], fL: [.0, -.60, .80], hL: [0, .7, .7] }], [.62, { still: 1, root: [0, -.46, .24], look: [-14, 0, -6] }]], { full: true }),
    // to the four winds: at every quarter he stamps, holds the little one out to them, and turns on; when he has been all round it is not he alone who stands there
    'Council of Elders': A(2.10, [[.16, 'whoosh'], [.44, 'cast']], [
      [.16, { root: [0, .0, .0], kL: [.0, 0, .10], lR: [.20, -.46, .50, 10], hips: [-4, -4, 0], spine: [6, 4, 0], chest: [-6, 4, 0], look: [-4, 0, 0], aR: [.50, .10, .84], fR: [.10, .60, .78], hR: [.0, .99, .06], aL: [.44, -.70, .50], fL: [-.40, .50, .76], hL: [0, 1, 0] }],
      [.32, { root: [0, -.30, .06], lL: [.16, -.66, .20, 0], lR: [.18, -.66, .10, 0], hips: [10, 0, 0], spine: [22, 4, 0], chest: [8, 2, 0], look: [6, 0, 0], own: 1, aR: [.50, -.60, .60], fR: [.10, -.02, .99], hR: [.0, .95, -.30], aL: [.16, .06, .98], fL: [.0, .20, .98], hL: [0, .9, -.4] }],
      [.52, { root: [0, -.04, .0], lL: [.14, -.88, .10, 0], lR: [.20, -.40, .50, 10], hips: [-4, 80, 0], spine: [6, 4, 0], chest: [-6, 4, 0], look: [0, 90, 0], own: 1, aR: [.50, .10, .84], fR: [.10, .50, .86], hR: [.0, .99, .0], aL: [.60, -.50, .60], fL: [-.50, .50, .70], hL: [0, 1, 0] }],
      [.66, { root: [0, -.32, .0], lL: [.16, -.64, .20, 0], lR: [.18, -.64, .10, 0], hips: [10, 90, 0], spine: [22, 4, 0], chest: [8, 2, 0], look: [6, 92, 0], own: 1, aR: [.50, -.60, .60], fR: [.10, -.02, .99], hR: [.0, .95, -.30], aL: [.16, .06, .98], fL: [.0, .20, .98], hL: [0, .9, -.4] }],
      [.84, { root: [0, -.04, .0], lL: [.14, -.88, .10, 0], lR: [.20, -.40, .50, 10], hips: [-4, 170, 0], spine: [6, 4, 0], chest: [-6, 4, 0], look: [0, 180, 0], own: 1, aR: [.50, .10, .84], fR: [.10, .50, .86], hR: [.0, .99, .0], aL: [.60, -.50, .60], fL: [-.50, .50, .70], hL: [0, 1, 0] }],
      [.98, { root: [0, -.34, .0], lL: [.16, -.62, .20, 0], lR: [.18, -.62, .10, 0], hips: [10, 180, 0], spine: [22, 4, 0], chest: [8, 2, 0], look: [6, 182, 0], own: 1, aR: [.50, -.60, .60], fR: [.10, -.02, .99], hR: [.0, .95, -.30], aL: [.16, .06, .98], fL: [.0, .20, .98], hL: [0, .9, -.4] }],
      [1.18, { root: [0, -.04, .0], lL: [.14, -.88, .10, 0], lR: [.20, -.40, .50, 10], hips: [-4, 280, 0], spine: [6, 4, 0], chest: [-6, 4, 0], look: [0, 290, 0], own: 1, aR: [.50, .10, .84], fR: [.10, .50, .86], hR: [.0, .99, .0], aL: [.60, -.50, .60], fL: [-.50, .50, .70], hL: [0, 1, 0] }],
      [1.40, { root: [0, -.40, .06], kL: [.16, 0, .30], kR: [.22, 0, -.10], hips: [14, 350, 0], spine: [26, 6, 0], chest: [10, 6, 0], look: [-6, 360, 0], own: 0, aR: [.60, -.50, .60], fR: [.20, -.30, .92], hR: [.04, .99, .06], aL: [.20, .30, .92], fL: [.0, .50, .86], hL: [0, .99, .1] }],
      [1.62, { root: [0, -.02, .04], kL: [.10, 0, .24], kR: [.14, 0, -.12], hips: [-6, 346, 0], spine: [0, 6, 0], chest: [-14, 8, 0], look: [-24, 360, 0], aR: [.60, -.30, .74], fR: [.20, .10, .97], aL: [.50, .80, .30], fL: [.20, .96, .20], hL: [.1, .99, .1] }], [1.82, { still: 1, root: [0, -.10, .03], look: [-12, 362, 0], aL: [.60, .40, .66] }]]),
    // from the clouds to them: the pole reaches up, hooks something and pulls it down
    'Storm Lattice': L(.80, cast(.26, .12), [
      [.13, { ...ERECT, look: [-20, 0, 0], ...SKYR, hR: [.10, .96, .26], ...BELT }], [.26, { root: [0, -.34, .16], hips: [12, -4, 0], spine: [24, 10, 0], chest: [10, 14, 0], look: [2, 0, 0], aR: [.30, .0, .95], fR: [.10, -.10, .99], hR: [.06, .50, .86], ...SHOW }], [.38, { still: 1, root: [0, -.31, .15], hR: [.0, .42, .90], hL: [.3, .9, .3] }]]),
    // both feet, one after the other, like the fat men who wrestle
    'Primal Stomp': L(1.0, [[.16, 'whoosh'], [.36, 'cast']], [
      [.17, { root: [-.16, -.10, .0], kR: [.50, .40, .0], kL: [.10, 0, .10], hips: [4, -4, 22], spine: [12, 0, -14], chest: [0, 0, -8], look: [0, 0, 0], ...SKYR, aR: [.80, .50, .20], ...BELT }], [.36, { ...SQUAT, root: [0, -.50, .04], kR: [.34, 0, .0], kL: [.26, 0, .10], hips: [14, -4, 0], look: [-4, 0, 0], ...STAND, aR: [.70, -.40, .59], fR: [.20, -.10, .97], aL: [.80, -.50, .30], fL: [.30, .20, .93] }], [.48, { still: 1, root: [0, -.42, .04] }], [.60, { still: 1, root: [0, -.47, .04], look: [-10, 0, 0] }]], { full: true }),
    // a shovel full of the hot stuff
    'Lava Burst': L(.80, hit(.26, .13), [
      [.13, { ...SQUAT, root: [0, -.46, -.10], hips: [18, -50, 0], look: [10, 10, 0], ...BELT, aR: [.70, -.70, -.10], fR: [.30, -.70, .64], hR: [.30, -.30, .90] }], [.26, { root: [0, -.16, .20], kL: [.08, 0, .50], hips: [2, 4, 0], spine: [8, 12, 0], chest: [-6, 18, 0], look: [-8, 0, 0], ...BELT, aR: [.30, .10, .95], fR: [.06, .60, .80], hR: [.0, .66, .75] }], [.38, { still: 1, root: [0, -.12, .20], aR: [.20, .50, .84], fR: [-.10, .86, .50], hR: [-.10, .96, .20], chest: [-10, 22, 0] }]]),
    // the idol is a rattle; he shakes the clouds awake with it
    'Weeping Sky': L(1.10, [[.20, 'whoosh'], [.42, 'cast']], [
      [.16, { ...ERECT, look: [-26, 10, 0], ...SKYL, hL: [.5, .86, .0], ...STAND }], [.23, { still: 1, hL: [-.4, .9, .1], root: [0, -.08, .05] }], [.30, { still: 1, hL: [.5, .86, .0], root: [0, -.02, .06] }], [.37, { still: 1, hL: [-.4, .9, .1], root: [0, -.08, .05] }], [.44, { still: 1, hL: [.1, .99, .0], aL: [.36, .92, .16], root: [0, .02, .07], look: [-36, 10, 0] }], [.64, { still: 1, root: [0, -.12, .04], look: [-10, 8, 0], aL: [.80, .10, .58], fL: [.60, .0, .80], hL: [.4, .7, .6] }]]),
    // the pole goes round over his head like a millstone, and then it points
    'Thunderhead': L(.95, hit(.36, .18), [
      [.05, { aR: [.70, .0, .60], fR: [.40, .50, .77], hR: [.40, .90, .0] }], [.12, { ...SKYR, aR: [.56, .82, .20], hR: [.30, .60, .74], ...BELT, look: [-8, 0, 0], root: [0, -.10, .02] }], [.21, { still: 1, hR: [-.86, .40, .30], chest: [-8, 14, 4] }], [.29, { still: 1, hR: [-.10, .40, -.90], chest: [-10, 4, 0] }], [.37, { root: [0, -.34, .20], kL: [.08, 0, .48], hips: [12, -4, 0], spine: [24, 10, 0], chest: [10, 16, 0], look: [4, 0, 0], ...BELT, aR: [.36, .10, .93], fR: [.10, .0, .99], hR: [.04, -.10, .99] }], [.52, { still: 1, hR: [.06, .0, 1], root: [0, -.31, .18] }]]),
    // the pole is a lever: its foot goes under the stones, and he throws himself back on the other end with both hands and a long back, his heels in the ground, and once more, till it comes
    'Earthen Wall': L(1.10, cast(.44, .2), [
      [.18, { root: [0, -.30, .20], kL: [.08, 0, .52], kR: [.12, .02, -.30], hips: [18, -10, 0], spine: [22, 4, 0], chest: [8, 4, 0], look: [14, 0, 0], aL: [.50, -.60, .62], fL: [-.30, -.20, .93], hL: [0, .9, .3], aR: [.46, -.10, .88], fR: [.10, .0, .99], hR: [.06, .80, -.60] }], [.31, { still: 1, root: [0, -.46, .28], hips: [24, -8, 0], hR: [.06, .90, -.42] }],
      [.44, { root: [0, -.40, -.44], kL: [.08, .06, .40], kR: [.12, 0, .16], hips: [-20, -16, 0], spine: [-4, 4, 0], chest: [-12, 4, 0], look: [-6, 0, 0], aR: [.40, -.24, .88], fR: [.06, -.16, .98], hR: [.24, .56, -.79], aL: [.44, -.34, .83], fL: [-.06, -.30, .95], hL: [0, .9, .3] }],
      [.56, { still: 1, root: [0, -.32, -.34], hips: [-14, -18, 0], spine: [2, 4, 0], look: [-10, 0, 0], hR: [.22, .66, -.71] }], [.70, { still: 1, root: [0, -.50, -.50], kL: [.08, .0, .42], hips: [-24, -14, 0], spine: [-4, 4, 0], look: [-14, 0, 6], hR: [.26, .46, -.85] }],
      [.88, { root: [0, -.28, -.12], kL: [.07, 0, .28], kR: [.11, 0, -.06], hips: [2, -18, 0], spine: [14, 6, 0], chest: [2, 8, 0], look: [-8, 4, 0], aR: [.50, -.50, .70], fR: [.12, -.20, .97], hR: [.12, .94, -.30], aL: [.44, -.72, .52], fL: [-.16, .10, .98], hL: [0, 1, .06] }]], { full: true }),
    // he takes hold of the weather with both hands: flung open on his toes, and it goes through him from the pole to the idol, once, twice, a third time that lifts him, and he throws what is left of it at his own feet
    'Avatar of Storms': A(1.90, [[.24, 'whoosh'], [.44, 'cast']], [
      [.20, { root: [.04, -.46, -.04], kL: [.10, 0, .24], kR: [.16, 0, -.16], hips: [14, -40, 0], spine: [28, -4, 0], chest: [12, -14, 0], look: [16, 20, 0], aR: [.80, -.50, -.20], fR: [.76, -.30, -.40], hR: [.80, .50, -.30], aL: [.30, -.80, .50], fL: [-.60, -.20, .76], hL: [0, 1, 0] }],
      [.44, { root: [0, .02, .02], kL: [.10, 0, .16, 30], kR: [.14, 0, -.08, 30], hips: [-10, -10, 0], spine: [-6, 4, 0], chest: [-20, 4, 0], look: [-34, 0, 0], aR: [.92, .34, .06], fR: [.84, .52, .10], hR: [.24, .96, .06], aL: [.92, .34, .10], fL: [.86, .48, .16], hL: [.2, .97, 0] }],
      [.58, { still: 1, root: [.05, -.14, .0], hips: [2, -26, 8], spine: [6, -4, 6], chest: [-8, -16, 6], look: [-10, -30, 10], aR: [.90, .0, .40], fR: [.70, .60, .40], hR: [.30, .90, .30], aL: [.90, .40, -.20], fL: [.90, .40, -.10] }],
      [.72, { still: 1, root: [-.05, -.06, .02], hips: [-6, 16, -8], spine: [-2, 8, -6], chest: [-18, 20, -6], look: [-26, 34, -10], aR: [.90, .40, -.20], fR: [.80, .60, -.10], hR: [.40, .90, -.20], aL: [.90, .0, .40], fL: [.70, .50, .50] }],
      [.90, { root: [0, .26, .02], lL: [.20, -.76, -.40, 60], lR: [.24, -.70, -.46, 60], hips: [-16, 0, 0], spine: [-14, 4, 0], chest: [-26, 0, 0], look: [-50, 0, 0], aR: [.90, .44, -.10], fR: [.80, .60, -.06], hR: [.30, .95, .0], aL: [.90, .44, -.10], fL: [.80, .60, -.06], hL: [.2, .97, 0] }],
      [1.04, { still: 1, root: [0, .30, .02], look: [-44, 0, 6], chest: [-22, 0, 4] }],
      [1.22, { root: [0, -.68, .10], kL: [.18, 0, .30], kR: [.22, 0, -.06], hips: [34, 0, 0], spine: [36, 4, 0], chest: [18, 2, 0], look: [4, 0, 0], aR: [.60, .24, .76], fR: [.30, .50, .81], hR: [.10, .99, .10], aL: [.60, -.70, .40], fL: [.20, -.86, .46], hL: [.1, .6, .8] }],
      [1.40, { still: 1, root: [0, -.58, .08], look: [-12, 10, 0] }], [1.66, { root: [0, -.24, .03], kL: [.08, 0, .22], kR: [.12, 0, -.14], hips: [8, -16, -2], spine: [20, 6, 2], chest: [8, 8, 2], look: [-8, 4, 0], aR: [.52, -.70, .40], fR: [.16, -.50, .84], hR: [.08, .97, -.16], aL: [.46, -.76, .44], fL: [-.14, .40, .90] }]]),
    // the idol is dropped into the belt and the flat hand goes through them
    'Ghostpalm Strike': L(.72, hit(.24, .12), [
      [.12, { root: [0, -.24, -.12], hips: [6, 26, 0], spine: [18, 16, 0], chest: [8, 26, 0], look: [4, -10, 0], aL: [.60, -.70, -.40], fL: [-.30, .30, .90], hL: [0, 1, 0], aR: [.54, -.64, .54], fR: [.16, -.40, .90], hR: [.12, .96, -.22] }], [.24, { root: [-.02, -.34, .40], kL: [.02, 0, .80], hips: [16, -66, 0], spine: [18, -10, 0], chest: [4, -32, 0], look: [0, 4, 0], aL: [.10, .04, .99], fL: [.0, .06, .99], hL: [0, 1, .1], aR: [.80, -.40, -.50], fR: [.80, -.20, -.40], hR: [.56, .46, -.70] }], [.34, { still: 1, root: [-.02, -.37, .44], chest: [6, -38, 0] }], [.46, { root: [-.02, -.24, .12], ...PLANT, kL: [.06, .05, .36], hips: [8, -24, 0] }]], { full: true, gone: { L: [.10, .56] } }),
    // he fills his chest, bends right over the little one lying on his palm, and blows it off into their faces; the pole swings out behind him to hold the balance and one foot leaves the ground
    'Wisp Bolt': A(.84, cast(.24, .1), [
      [.12, { root: [0, .0, -.12], hips: [-10, 0, 0], spine: [-2, 6, 0], chest: [-22, 4, 0], look: [-24, 0, 0], aR: [.70, -.66, .30], fR: [.30, -.30, .90], hR: [.20, .96, .20], aL: [.30, -.66, .66], fL: [-.40, .50, .76], hL: [0, .4, .9] }],
      [.24, { root: [0, -.30, .30], kL: [.06, 0, .44], lR: [.16, -.60, -.70, 40], hips: [34, -8, 0], spine: [28, 4, 0], chest: [6, 0, 0], look: [-10, 0, 0], aR: [.80, -.20, -.50], fR: [.84, .10, -.40], hR: [.70, .60, -.30], aL: [.30, -.50, .80], fL: [-.20, .10, .97], hL: [0, .1, .99] }],
      [.38, { still: 1, root: [0, -.24, .28], hips: [28, -8, 0], look: [-20, 0, 0], aL: [.44, -.30, .84], fL: [.04, .20, .97] }],
      [.56, { root: [0, -.22, .10], kL: [.07, .0, .32], kR: [.12, .04, -.16], hips: [10, -14, 0], spine: [20, 6, 0], chest: [6, 8, 0], look: [-6, 4, 0], ...PLANT, aL: [.44, -.70, .54], fL: [-.16, .40, .90], hL: [0, .9, .4] }]]),
    // over the pole as over a ditch
    'Ancestral Step': L(.78, [[.10, 'whoosh'], [.22, 'jump']], [
      [.10, { ...SQUAT, look: [4, 0, 0], ...STAND, aR: [.44, -.30, .85], ...BELT }], [.24, { root: [0, .16, .22], kL: [.06, .44, .44], kR: [.10, .24, -.20], hips: [-4, -20, 0], spine: [8, 6, 0], chest: [-6, 6, 0], look: [6, 0, 0], aR: [.44, -.40, .80], fR: [.10, -.60, .79], hR: [.10, .90, -.40], aL: [.86, .0, .50], fL: [.70, .50, .50] }], [.42, { root: [0, -.40, .16], kL: [.08, 0, .40], kR: [.10, 0, -.14], hips: [14, -14, 0], ...PLANT, aR: [.52, -.40, .75] }]], { full: true }),
    // long, short, short, long: the ground is the skin and he has the stick, and the little one keeps time on his thigh
    'Soul Drum': L(1.25, [[.16, 'whoosh'], [.28, 'whoosh'], [.42, 'cast']], [
      [.09, { root: [0, -.10, .02], ...LIFT, aR: [.52, .30, .80], fR: [.10, .76, .64], look: [0, 4, 6] }], [.17, { root: [.03, -.30, .04], ...STAND, aR: [.46, -.50, .73], fR: [.06, -.20, .97], look: [12, 4, -4], aL: [.40, -.90, .16], fL: [.0, -.70, .71], hL: [.0, .7, .7] }], [.23, { still: 1, root: [.0, -.18, .02], aR: [.52, .14, .84], fR: [.10, .60, .79], look: [2, 4, 4], aL: [.76, -.60, .20], fL: [.60, .0, .80], hL: [.1, .95, .2] }], [.29, { still: 1, root: [-.03, -.30, .04], aR: [.46, -.50, .73], fR: [.06, -.20, .97], look: [12, 4, -4], aL: [.40, -.90, .16], fL: [.0, -.70, .71], hL: [.0, .7, .7] }], [.35, { still: 1, root: [0, -.12, .02], aR: [.52, .40, .76], fR: [.10, .86, .50], look: [-6, 4, 6], aL: [.86, -.40, .30], fL: [.76, .30, .56], hL: [.1, .95, .2] }],
      [.43, { still: 1, root: [0, -.40, .08], hips: [10, 10, 0], aR: [.44, -.50, .74], fR: [.04, -.20, .98], look: [14, 0, 0], aL: [.42, -.90, .12], fL: [.02, -.74, .67], hL: [.0, .7, .7] }], [.58, { still: 1, root: [.02, -.16, .02], hips: [4, -36, 0], kR: [.18, .14, -.10], aR: [.52, .34, .78], fR: [.10, .80, .59], look: [-4, 4, 6], aL: [.84, -.44, .30], fL: [.74, .20, .64], hL: [.1, .95, .2] }], [.70, { still: 1, root: [-.05, -.34, .05], hips: [10, 8, 0], kR: [.26, 0, -.06], aR: [.46, -.50, .73], fR: [.06, -.20, .97], look: [10, 0, -6], aL: [.42, -.90, .12], fL: [.02, -.74, .67], hL: [.0, .7, .7] }], [.88, { root: [-.02, -.20, .02], hips: [6, -12, 0], kR: [.17, .10, -.12], aL: [.56, -.74, .36], fL: [.0, .10, .99], hL: [0, 1, .06] }]], { full: true }),
    // thrown out on a long arm, hooked, and hauled in with the back
    'Spirit Chain': L(.90, cast(.24, .12), [
      [.12, { root: [0, -.20, -.10], hips: [6, -50, 0], chest: [6, -16, 0], look: [0, 4, 0], ...BELT, aR: [.80, .10, -.50], fR: [.50, .80, .10], hR: [.36, .90, -.20] }], [.24, { root: [0, -.24, .26], kL: [.08, 0, .54], hips: [14, -2, 0], spine: [26, 10, 0], chest: [12, 18, 0], look: [4, 0, 0], ...BELT, aR: [.24, .10, .96], fR: [.0, .10, .99], hR: [-.10, .30, .95] }],
      [.33, { still: 1, hR: [-.34, .16, .92] }], [.48, { root: [0, -.36, -.22], kL: [.08, 0, .54], hips: [0, -46, 0], spine: [12, -2, 0], chest: [0, -10, 0], look: [6, 6, 0], ...BELT, aR: [.70, -.60, -.36], fR: [.20, .10, .97], hR: [-.10, .70, .70] }]]),
    // the tree is swung wide from one side of the sky to the other, twice, at arm's length
    'Ghostly Gale': L(.95, cast(.34, .18), [
      [.13, { root: [0, -.16, -.04], hips: [2, -56, 0], spine: [8, -8, 0], chest: [-4, -20, 0], look: [-4, 0, 0], aR: [.90, .20, -.36], fR: [.90, .40, -.10], hR: [.86, .46, -.20], aL: [.50, -.20, .84], fL: [-.30, .40, .87] }], [.24, { root: [0, -.14, .08], hips: [4, -10, 0], chest: [-4, 8, 0], aR: [.60, .72, .34], fR: [.36, .90, .26], hR: [.36, .90, .24] }], [.36, { root: [.05, -.18, .10], hips: [4, 34, 0], spine: [10, 14, 0], chest: [0, 26, 0], look: [-4, 0, 0], aR: [.06, .74, .67], fR: [-.50, .80, .34], hR: [-.92, .30, .24], aL: [.90, -.30, -.20], fL: [.80, .20, .30] }],
      [.50, { root: [0, -.12, .06], hips: [2, 0, 0], chest: [-6, 6, 0], aR: [.40, .70, .60], fR: [.10, .90, .40], hR: [.0, .99, .10] }], [.62, { still: 1, hips: [2, -34, 0], chest: [-6, -10, 0], aR: [.90, .30, .20], fR: [.80, .50, .30], hR: [.70, .70, .10] }]]),
    // up it goes, turns in the air, and what he catches is another one: he swings his hips away with it, a step to the side, to look at it in peace, and comes back when he believes it
    'Totem Transmute': L(1.15, [[.12, 'whoosh'], [.34, 'cast']], [
      [.10, { ...SQUAT, root: [0, -.30, .0], look: [6, 10, 0], aL: [.50, -.80, .30], fL: [-.10, -.10, .99], hL: [0, 1, 0] }], [.21, { ...ERECT, look: [-34, 14, 0], aL: [.60, .30, .74], fL: [.26, .90, .36], hL: [0, .9, .2] }], [.38, { still: 1, root: [0, -.08, .02], look: [-40, 14, 0], aL: [.70, .10, .70], fL: [.40, .74, .54] }],
      [.48, { still: 1, root: [.07, -.18, .02], kL: [.22, .12, .08], hips: [4, 6, 0], chest: [-4, 10, 0], look: [0, 30, 0], aL: [.86, -.24, .44], fL: [.60, .20, .77] }], [.60, { still: 1, root: [.20, -.26, .0], kL: [.42, 0, .06], kR: [.12, .03, -.16], hips: [-2, 22, -10], spine: [10, 10, -4], chest: [-8, 18, -4], look: [6, 44, 10], aL: [.90, -.30, .30], fL: [.72, .16, .67] }],
      [.74, { still: 1, root: [.21, -.20, .0], hips: [-6, 26, -12], look: [2, 40, -12], fL: [.70, .30, .64], hL: [.3, .95, 0] }], [.93, { root: [.03, -.20, .02], kL: [.16, .10, .14], hips: [4, -4, 0], spine: [14, 6, 2], chest: [2, 8, 2], look: [-6, 10, 0], aL: [.60, -.70, .38], fL: [.0, .30, .95], hL: [0, 1, .06] }]], { full: true, gone: { L: [.20, .46] } }),
    // two hands' worth of anger: over the left shoulder and slantwise into the ground
    'Ancestral Wrath': L(1.0, hit(.38, .18), [
      [.19, { root: [.04, -.14, -.10], hips: [0, 24, 0], spine: [8, 14, 0], chest: [-6, 26, 0], look: [2, -14, 0], aR: [.10, .88, .46], fR: [-.50, .86, .0], hR: [-.66, .50, -.56], ...BELT }], [.30, { aR: [.40, .74, .54], fR: [.0, .86, .50], hR: [-.10, .90, .42], hips: [8, 0, 0], root: [0, -.20, .10] }], [.38, { root: [0, -.48, .26], kL: [.12, 0, .56], hips: [22, -34, 0], spine: [30, -2, 0], chest: [16, -12, 0], look: [14, 8, 0], aR: [.66, -.30, .69], fR: [.40, -.50, .77], hR: [.44, -.36, .82], ...BELT }], [.50, { still: 1, root: [0, -.45, .24], look: [0, 6, 0], hR: [.48, -.28, .83] }], [.70, { root: [0, -.28, .08], kL: [.08, .05, .36], hips: [10, -24, 0], hR: [.30, .76, .57], fR: [.20, .0, .97] }]], { full: true }),
    // both hands on the planted tree, brow against it; then his head goes back and his feet let go of the ground, and he streams from the shaft like a flag, once up, once down, once higher, till it sets him on his knee
    'Astral Ascendance': A(2.40, [[.18, 'whoosh'], [.44, 'cast']], [
      [.06, { aR: [.66, -.60, .44], fR: [.30, -.20, .93], hR: [.16, .98, -.10] }], [.18, { root: [0, -.30, .10], kL: [.08, 0, .26], kR: [.12, 0, -.06], hips: [14, -6, 0], spine: [24, 2, 0], chest: [10, 0, 0], look: [36, 0, 0], aR: [.46, -.16, .87], fR: [-.26, .30, .90], hR: [.06, .99, .06], aL: [.34, -.36, .90], fL: [-.50, .0, .86], hL: [-.3, .95, 0] }],
      [.46, { root: [0, .02, -.14], lL: [.14, -.64, .22, 40], lR: [.10, -.95, -.04, 60], hips: [12, 18, 0], spine: [4, 2, 0], chest: [-14, 0, 0], look: [-22, 0, 0], aR: [.40, -.30, .87], fR: [-.10, -.36, .93], hR: [.0, .99, .0], aL: [.44, -.50, .74], fL: [-.10, -.40, .91], hL: [-.2, .97, 0] }],
      [.76, { still: 1, root: [.02, .20, -.26], hips: [22, 30, 0], spine: [-4, 2, 0], chest: [-16, 0, 0], look: [-16, 6, 0], lL: [.16, -.50, .36, 40], lR: [.10, -.97, -.06, 65], aR: [.40, -.56, .73], fR: [.10, -.84, .54], aL: [.80, -.40, .44], fL: [.44, -.30, .84] }],
      [1.02, { still: 1, root: [-.02, .08, -.20], hips: [12, 24, 0], look: [-8, -8, 0], lL: [.15, -.72, .22, 45], lR: [.10, -.96, .02, 65], fR: [.10, -.76, .64], fL: [.36, -.20, .91] }],
      [1.32, { still: 1, root: [.0, .30, -.30], hips: [32, 34, 0], chest: [-26, 0, 0], look: [-26, 0, 0], lL: [.18, -.40, .46, 35], lR: [.08, -.97, -.10, 70], fR: [.10, -.88, .46], aL: [.86, -.24, .44], fL: [.56, -.20, .80] }],
      [1.54, { root: [0, -.34, -.10], lL: [.10, -.76, .20, 20], lR: [.12, -.60, -.40, 30], hips: [24, 0, 0], spine: [14, 2, 0], chest: [-4, 0, 0], look: [-4, 0, 0], aR: [.40, -.10, .90], fR: [-.10, .0, .99], aL: [.40, -.30, .86], fL: [-.40, .0, .90] }],
      [1.66, { root: [0, -.72, .06], kL: [.10, 0, .40], kR: [.14, .02, -.26, 60], hips: [20, -6, 0], spine: [30, 4, 0], chest: [14, 2, 0], look: [30, 0, 0], aR: [.44, .14, .88], fR: [-.10, .34, .93], hR: [.02, .99, .06], aL: [.40, -.60, .70], fL: [-.40, .0, .90] }],
      [1.84, { still: 1, root: [0, -.64, .05], look: [-8, 0, 0], spine: [22, 4, 0] }], [2.10, { root: [0, -.24, .03], kL: [.07, 0, .24], kR: [.11, 0, -.14], hips: [6, -16, -2], spine: [18, 6, 3], chest: [6, 8, 2], look: [-10, 4, 0], aR: [.50, -.60, .60], fR: [.10, -.30, .95], hR: [.06, .98, -.10], aL: [.44, -.74, .48], fL: [-.18, .40, .88] }]]),
    // the pole goes into the ground slantwise ahead of him, and he puts his back behind it; at every shudder it throws him up, and he stands on it again with both feet
    'Thunderroot': L(1.75, [[.14, 'whoosh'], [.30, 'cast']], [
      [.08, { aR: [.88, -.10, .30], fR: [.70, .30, .64], hR: [.40, .90, .16] }], [.18, { root: [0, -.08, -.14], kL: [.08, 0, .30], hips: [-6, -34, 0], spine: [4, 0, 0], chest: [-10, -8, 0], look: [2, 6, 0], aR: [.80, .50, .10], fR: [.60, .74, .10], hR: [.30, -.60, .70], aL: [.60, .10, .76], fL: [.10, .60, .78], hL: [0, 1, 0] }],
      [.31, { root: [0, -.44, .20], kL: [.10, 0, .58], kR: [.14, 0, -.40], hips: [20, -14, 0], spine: [30, 4, 0], chest: [10, 4, 0], look: [-6, 0, 0], aR: [.74, -.20, .62], fR: [.40, -.10, .90], hR: [.10, -.66, .74], aL: [.36, -.40, .84], fL: [-.40, .10, .90], hL: [-.2, .97, 0] }],
      [.50, { still: 1, root: [0, -.14, .0], hips: [0, -26, 0], spine: [8, 2, 0], chest: [-10, 0, 0], look: [-8, 8, 0], aR: [.78, .16, .60], hR: [.12, -.60, .79] }], [.68, { still: 1, root: [0, -.54, .28], hips: [24, -8, 0], spine: [32, 4, 0], chest: [12, 6, 0], look: [-8, -6, 0], aR: [.74, -.24, .60], hR: [.06, -.68, .72] }],
      [.87, { still: 1, root: [.05, -.12, -.02], hips: [-2, -30, 6], spine: [6, 2, 2], chest: [-12, -4, 2], look: [-10, -10, 0], aR: [.78, .20, .58], hR: [.14, -.58, .80] }], [1.05, { still: 1, root: [-.02, -.58, .30], hips: [26, -4, -4], spine: [32, 4, 0], chest: [12, 6, 0], look: [-10, 4, 0], aR: [.74, -.24, .60], hR: [.06, -.68, .72] }],
      [1.24, { still: 1, root: [-.03, -.28, .08], hips: [8, -22, -4], spine: [20, 2, 0], chest: [0, 0, 0], look: [-4, 8, 0], aR: [.78, .0, .60], hR: [.12, -.60, .79] }], [1.44, { root: [0, -.26, .06], kL: [.08, 0, .34], kR: [.12, 0, -.22], hips: [6, -18, 0], spine: [18, 6, 0], chest: [4, 8, 0], look: [-6, 4, 0], aR: [.86, -.36, .36], fR: [.74, .16, .65], hR: [.70, .60, .30], aL: [.44, -.70, .50], fL: [-.20, .40, .88], hL: [0, 1, 0] }]], { strain: 9 }),
  },
};
