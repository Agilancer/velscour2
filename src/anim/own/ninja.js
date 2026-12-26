import { O3, bent, act } from './kit.js';
import { deed } from './flow.js';

// ninja: a drawn spring, side on: weight far down on the back leg, the sword lying level behind the shoulder with its point at them, the empty-looking hand out in front to measure; every blow is over before it is seen
const NI = { ...bent(26, { aR: [.72, .28, -.58], fR: [-.06, .82, .56], hR: [-.12, .10, .98], aL: [.36, -.50, .80], fL: [.10, .16, .98], hL: [0, .5, .86] }), hips: [10, -40, 0], spine: [8, -8, 0], chest: [8, -14, 0] }, blow = deed(NI, .014);
// the same way of writing as the monk's; what he holds in his left hand lies along the forearm unless a pose says otherwise
// a key that ends in 'o' is a hold: whatever it does not name stays where it was
const ni = (dur, ev, keys, o) => { let was = {}; return blow(dur, ev, keys.map(([t, k, e]) => { const v = { ...k, ...(k.fL && !k.hL && { hL: k.fL }) }, turn = v.hips || v.spine || v.chest; if (turn && !v.head) { delete was.neck; delete was.head; } was = { ...was, ...v }; return [t, e === 'o' ? { ...was } : v, e]; }), { fade: .05, out: .12, ...o }); };
// his feet and his weight, counted from how he stands: gathered on the back leg; the long lunge on the front one; the back foot gone past the front one; tall and narrow; down on the back knee; sitting between his heels
const COIL = { root: [-.03, -.10, -.12], kL: [0, 0, -.08], kR: O3 }, LUNGE = { root: [.04, -.12, .30], kL: [0, 0, .30], kR: [-.02, 0, .04] }, PASS = { root: [.05, -.06, .36], kL: O3, kR: [-.04, 0, .92] }, TALL = { root: [.04, .22, .06], kL: [.02, 0, -.26], kR: [-.02, 0, .26] }, KNEE = { root: [.04, -.36, .08], kL: [0, 0, .04], kR: [0, .05, .08] }, LOW = { root: [.04, -.38, .04], kL: [.10, 0, -.16], kR: [.12, 0, .14] };
const OVER = (mo, at, o) => ({ parts: act(mo, at).parts, full: true, ...o });
export default {
  stance: { ...NI, neck: [-4, 24, 0], head: [-18, 36, 0], kL: [-.02, 0, .30], kR: [.04, 0, -.30], root: [-.05, -.26, -.10] },
  runPose: { ...bent(86, { aR: [.44, -.20, -.88], fR: [.34, -.16, -.93], hR: [.22, .06, -.97], aL: [.36, -.90, -.10], fL: [.02, -.30, .95], hL: [-.20, .30, .93] }), spine: [18, 0, 0], chest: [26, 14, 0], neck: [-14, -10, 0], head: [-34, -20, 0] },
  gait: { carry: { L: [15, 34], R: [13, 15], turn: [16, 0], late: .09, hand: .7, nod: [2, 2] }, walk: 1.8, runAt: 4.2, lean: 6, runLean: 20, bob: .3, twist: .5, crouch: .22, runCrouch: .18, armSwing: .04, weave: 0 },
  moves: { idle: ['magic/crouch-idle'], walk: { f: '~magic/crouch-walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'sword/run' }, keep: { hips: [.9, .4, .2], spine: [.9, .95, .8], chest: [.9, 1, .9], neck: [.9, .9, .8], head: [.9, .9, .8], root: [.9, .3, .3], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, .9, 1], right: [1, .9, 1] }, add: {}, rest: .5 },
  clips: {
    // drawn from the left hip as if out of a sheath, up and through, one long step past them; there he stands for a breath with the blade high
    swing1: ni(.50, [[.08, 'whoosh'], [.18, 'hit']], [
      [.108, { ...COIL, hips: [4, 32, 0], spine: [4, 12, 0], chest: [8, 30, 0], aR: [.54, -.46, .60], fR: [-.16, -.10, .95], hR: [-.86, -.20, .30], aL: [.50, -.84, -.20], fL: [-.10, -.40, .90] }],
      [.18, { ...PASS, hips: [2, 40, 0], spine: [2, 6, 0], chest: [2, 14, 0], aR: [.20, -.10, .97], fR: [.20, .10, .97], hR: [.30, .20, .93], aL: [.60, -.60, -.50], fL: [.50, -.30, -.80] }],
      [.225, { hips: [0, 30, 0], spine: [0, -2, 0], chest: [-4, -6, 0], aR: [.70, .50, .50], fR: [.66, .70, .26], hR: [.44, .88, .10] }, 'l'],
      [.335, { root: [.05, -.04, .40], chest: [-8, -14, 0], aR: [.74, .60, .30], fR: [.66, .74, .10], hR: [.40, .90, -.20], aL: [.70, -.50, -.50] }, 'o']]),
    // his back to them for the blink it takes, and the reverse edge comes round with it
    swing2: ni(.56, [[.08, 'whoosh'], [.22, 'hit']], [
      [.10, { aR: [.66, .0, .60], fR: [.0, .50, .80], hR: [-.30, .20, .90], aL: [.50, -.60, .60], fL: [.0, -.10, .99] }],
      [.22, { aR: [.80, .04, .60], fR: [.86, .06, .50], hR: [.80, .10, .60], aL: [.70, -.40, -.60], fL: [.50, -.30, -.80] }],
      [.34, { aR: [.92, .14, -.20], fR: [.90, .30, -.20], hR: [.76, .60, -.20], aL: [.60, -.60, .30], fL: [.30, .0, .95] }]], OVER('sword/attack2', [[0, .06], [.22, .60], [.56, 1.16]], { fade: .085 })),
    // under everything: down on one hand, the blade a hand's breadth over the stones from his right heel to his left
    swing3: ni(.52, [[.08, 'whoosh'], [.17, 'hit']], [
      [.09, { root: [-.02, -.34, -.06], kL: [.04, 0, -.10], kR: [.10, 0, -.02], hips: [16, 10, 0], spine: [10, 0, 0], chest: [12, -4, 0], aR: [.80, -.50, -.20], fR: [.84, -.34, -.40], hR: [.66, -.10, -.74], aL: [.30, -.94, .16], fL: [.10, -.97, .20] }],
      [.17, { root: [.04, -.42, .10], kL: [.04, 0, .06], kR: [.30, 0, .36], hips: [18, 46, 0], spine: [10, 12, 0], chest: [14, 20, 0], aR: [.30, -.70, .64], fR: [.16, -.56, .80], hR: [.10, -.12, .98], aL: [.50, -.84, -.10], fL: [.30, -.94, .10] }],
      [.225, { hips: [16, 64, 0], chest: [10, 36, 0], aR: [-.24, -.56, .80], fR: [-.60, -.30, .74], hR: [-.86, -.04, .50] }, 'l'],
      [.35, { root: [.05, -.38, .12], hips: [14, 68, 0], chest: [6, 40, 0], aR: [-.30, -.40, .86], fR: [-.74, -.06, .66], hR: [-.94, .20, .24], aL: [.70, -.60, -.30], fL: [.50, -.60, -.50] }, 'o']]),
    // two fingers up before the lips, the sword gone behind his back; then the hand opens and it is done
    cast: ni(.54, [[.08, 'whoosh'], [.20, 'cast']], [
      [.10, { ...TALL, hips: [-6, 34, 0], spine: [-4, 10, 0], chest: [-4, 14, 0], neck: O3, head: [16, -40, 0], aL: [.10, -.56, .82], fL: [-.52, .74, .42], aR: [.64, -.70, -.30], fR: [.40, -.60, -.70], hR: [.30, -.20, -.93] }],
      [.20, { root: [.03, -.02, .20], kL: [0, 0, .14], kR: O3, hips: [4, 18, 0], spine: [2, 0, 0], chest: [6, -4, 0], aL: [.12, .04, .99], fL: [.04, .16, .98], aR: [.74, -.50, -.46], fR: [.70, -.10, -.70], hR: [.40, .20, -.90] }],
      [.34, { root: [.03, -.05, .24], chest: [6, -10, 0], aL: [.26, .10, .95], fL: [.20, .24, .94], hR: [.44, .30, -.84] }, 'o']]),
    // off the right hip and flat, the arm unrolling like a whip
    throw: ni(.44, [[.05, 'whoosh'], [.15, 'throw']], [
      [.075, { ...COIL, hips: [4, -10, 0], spine: [4, -10, 0], chest: [8, -20, 0], aL: [-.24, -.50, .83], fL: [-.80, -.20, .56], aR: [.80, .10, -.50], fR: [.50, .60, -.40], hR: [.30, .60, .74] }],
      [.15, { root: [.03, -.10, .16], kL: [0, 0, .16], kR: O3, hips: [2, 34, 0], spine: [2, 8, 0], chest: [4, 16, 0], aL: [.20, -.10, .97], fL: [.26, .0, .96], aR: [.70, -.40, -.60], fR: [.60, -.10, -.80], hR: [.40, .30, -.86] }],
      [.24, { root: [.03, -.11, .18], hips: [0, 42, 0], chest: [2, 28, 0], aL: [.84, .06, .50], fL: [.90, .16, .34] }, 'o']]),
    // the blade hangs slantwise before him from a high fist, point low and out to the left: whatever comes slides off it
    guard: ni(.46, [], [
      [.08, { root: [-.02, -.02, -.10], kL: O3, kR: O3, hips: [2, 20, 0], spine: [0, 4, 0], chest: [2, 8, 0], aR: [.80, .30, .30], fR: [.40, .60, .70], hR: [-.60, .10, .80], aL: [.30, -.76, .50], fL: [.0, -.30, .95] }],
      [.15, { root: [-.03, -.12, -.24], kL: [0, 0, -.06], kR: [.02, 0, -.12], hips: [4, 26, 0], spine: [-4, 6, 0], chest: [-4, 12, 0], aR: [.80, -.30, .52], fR: [.20, .10, .97], hR: [-.97, -.10, .18] }],
      [.27, { root: [-.02, -.08, -.16], hips: [4, 16, 0], chest: [4, 4, 0], aR: [.80, -.24, .54], fR: [.26, .14, .95], hR: [-.97, -.02, .20] }]]),
    // struck, he goes with it: a skip back off the front foot, one hand to the ground
    hurt: ni(.44, [], [
      [.06, { root: [.02, .02, -.20], kL: [0, .10, -.12], kR: [0, .04, -.14], hips: [-10, 10, 6], spine: [-8, 6, 6], chest: [-16, 10, 8], neck: [6, 0, 0], head: [16, -8, 12], aR: [.50, .30, -.80], fR: [.70, .70, -.10], hR: [.80, .50, .20], aL: [.40, -.10, .90], fL: [.10, .50, .86] }],
      [.18, { root: [-.02, -.30, -.30], kL: [.02, 0, -.10], kR: [.04, 0, -.22], hips: [16, 4, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: O3, head: [-20, 4, 0], aR: [.80, .10, -.60], fR: [.84, .50, -.20], hR: [.60, .74, -.30], aL: [.30, -.94, .20], fL: [.10, -.98, .16] }],
      [.30, { root: [-.01, -.18, -.16], hips: [8, 2, 0], spine: [4, 0, 0], chest: [6, 0, 0], head: [-8, 0, 0], aL: [.40, -.70, .60], fL: [.10, -.20, .97] }]], { lag: -.02, fade: .04 }),
    // or turned half about by it, the front knee nearly on the stones, the blade already out behind him for the answer
    hurt2: ni(.50, [], [
      [.08, { root: [.06, -.08, -.14], kL: [.02, 0, -.10], kR: [.02, .06, -.06], hips: [10, 40, -6], spine: [10, 10, -6], chest: [12, 22, -10], neck: [0, 4, -6], head: [8, 0, -14], aR: [.80, .10, -.40], fR: [.84, .30, .20], hR: [.90, .10, .40], aL: [.60, -.50, .50], fL: [.40, -.40, .80] }],
      [.20, { root: [.03, -.36, -.12], kL: [0, 0, -.12], kR: [.02, .05, -.20], hips: [18, 30, 0], spine: [10, 6, 0], chest: [12, 12, 0], neck: O3, head: [-18, -36, 0], aR: [.90, -.10, -.10], fR: [.86, .20, -.40], hR: [.60, .10, -.80], aL: [.40, -.90, .20], fL: [.10, -.90, .40] }],
      [.34, { root: [.01, -.26, -.06], hips: [12, 16, 0], chest: [8, 6, 0], head: [-14, -10, 0], aR: [.86, .10, -.40], fR: [.70, .40, -.50], hR: [.40, .40, -.80] }]], { lag: -.02, fade: .04 }),
    // from behind: thrown on, he makes a stride of it, low, and looks back over his shoulder
    hurtB: ni(.46, [], [
      [.06, { root: [.02, .02, .14], kL: O3, kR: O3, hips: [-10, 6, 0], spine: [-8, 4, 0], chest: [-18, 6, 0], neck: [-6, 0, 0], head: [-16, 0, 0], aR: [.40, .10, -.90], fR: [.60, .50, -.50], hR: [.70, .60, -.20], aL: [.40, .10, .86], fL: [.10, .50, .86] }],
      [.17, { root: [.04, -.24, .34], kL: O3, kR: [-.02, 0, .74], hips: [22, 20, 0], spine: [10, 6, 0], chest: [10, 6, 0], neck: [0, 16, 0], head: [-12, 40, 0], aR: [.90, -.10, .10], fR: [.80, -.10, -.50], hR: [.50, .0, -.86], aL: [.40, -.80, .40], fL: [.10, -.70, .70] }],
      [.30, { root: [.02, -.16, .20], kR: [0, .05, .34], hips: [10, 8, 0], spine: [4, 2, 0], chest: [6, 2, 0], neck: O3, head: [-10, 16, 0], aL: [.40, -.40, .82], fL: [.10, .0, .99] }]], { lag: -.018, fade: .04 }),
    // from his left, the shoulder he shows them: it folds, and the right foot catches him a yard to the side
    hurtL: ni(.44, [], [
      [.06, { root: [-.12, -.02, -.02], kL: O3, kR: O3, hips: [2, -10, 8], spine: [2, -8, 10], chest: [6, -18, 16], neck: [0, 6, -12], head: [4, 14, -22], aL: [-.20, -.80, .50], fL: [-.60, -.20, .76], aR: [.60, .20, -.74], fR: [.74, .64, .0], hR: [.70, .60, .30] }],
      [.16, { root: [-.30, -.20, -.06], kR: [.36, 0, .10], kL: [-.06, 0, -.04], hips: [8, -6, 6], spine: [6, -4, 4], chest: [10, -6, 4], neck: O3, head: [-6, 12, 8], aL: [.40, -.80, .44], fL: [.0, -.50, .86], aR: [.90, .20, -.36], fR: [.84, .50, .0], hR: [.40, .86, -.20] }],
      [.29, { root: [-.14, -.14, -.02], kR: [.18, 0, .04], kL: O3, hips: [4, 0, 0], spine: O3, chest: [4, 0, 0], head: [-4, 0, 0], aL: [.44, -.30, .84], fL: [.10, .10, .98] }]], { lag: -.018, fade: .04 }),
    // from his right, against the sword arm: it is driven across him and he spins off it on the front foot
    hurtR: ni(.46, [], [
      [.06, { root: [.12, -.02, 0], kL: O3, kR: O3, hips: [2, 24, -8], spine: [2, 12, -10], chest: [4, 26, -16], neck: [0, -8, 12], head: [4, -10, 22], aR: [.70, .0, -.50], fR: [.60, .30, .70], hR: [.60, .0, .80], aL: [.40, -.50, .70], fL: [.20, .0, .97] }],
      [.17, { root: [.26, -.22, .04], kL: [.30, 0, -.10], kR: [-.10, 0, .10], hips: [10, 34, -4], spine: [6, 10, -4], chest: [10, 20, -4], neck: O3, head: [-8, -44, -6], aR: [.60, -.60, .50], fR: [.30, -.40, .86], hR: [.40, -.30, .86], aL: [.80, -.50, .20], fL: [.70, -.40, .60] }],
      [.31, { root: [.10, -.14, .02], kL: [.14, 0, -.04], hips: [4, 12, 0], spine: [2, 2, 0], chest: [4, 4, 0], head: [-4, -16, 0], aR: [.70, .0, .60], fR: [.40, .50, .70], hR: [.10, .60, .80] }]], { lag: -.018, fade: .04 }),
    // no cry and no stagger: a knee, a hand, the shoulder, and he is lying on his side as if he had been laid there; the sword goes to the floor before he does
    die: ni(1.9, [[1.16, 'fall']], [
      [.12, { hips: [0, 24, 0], spine: [4, 6, 0], chest: [6, 10, 0], neck: O3, head: [16, -16, 0], root: [.02, -.06, 0], kL: [0, 0, -.12], kR: O3, aR: [.80, -.50, .20], fR: [.70, -.20, .60], hR: [.70, .20, .60], aL: [.10, -.66, .74], fL: [-.80, -.20, .56] }, 'o'],
      [.42, { hips: [6, 36, 0], spine: [6, 6, 0], chest: [10, 12, 0], head: [10, -24, 0], root: [.02, -.36, .02], kL: [0, 0, -.06], kR: [.04, .06, .04], aR: [.74, -.66, .10], fR: [.60, -.60, .50], hR: [.80, -.10, .60] }],
      [.72, { hips: [34, 26, 12], spine: [16, 0, 4], chest: [16, -4, 8], neck: [6, 0, 0], head: [22, -6, 4], root: [.12, -.46, .06], kL: [0, 0, -.14], kR: [.04, .06, .04], aL: [.44, -.80, .40], fL: [.20, -.94, .30], aR: [.70, -.68, .20], fR: [.60, -.76, .20], hR: [.94, -.06, .30] }],
      [1.14, { hips: [-6, 24, 62], spine: [6, 0, 10], chest: [6, 0, 10], neck: O3, head: [6, -6, 8], root: [.36, -.66, .04], kL: [-.02, .06, -.16], kR: [.02, .16, -.04], aL: [.80, .10, .58], fL: [.60, .10, .78], aR: [.10, -.60, .80], fR: [-.10, -.80, .60], hR: [.90, -.10, .40] }, 'l'],
      [1.40, { hips: [-8, 22, 80], head: [10, -8, 14], root: [.40, -.68, .04] }, 'o']], { fade: .1, hold: true, full: true, lag: 0, slide: true }),
    // a gourd at his belt, the head thrown back, the eyes still on them out of their corners
    drink: ni(.70, [[.3, 'cast']], [
      [.13, { root: [0, .06, -.02], kL: [0, 0, -.10], kR: [0, 0, .06], hips: [0, 10, 0], spine: [0, 0, 0], chest: [6, 4, 0], neck: O3, head: [8, -8, 0], aL: [.50, -.80, .10], fL: [-.10, -.60, .80], aR: [.80, -.40, -.30], fR: [.70, .10, -.60], hR: [.40, .30, -.86] }],
      [.30, { root: [0, .10, -.06], hips: [-6, 10, 0], spine: [-4, 0, 0], chest: [-10, 6, 0], neck: [-6, 0, 0], head: [-24, 10, 0], aL: [.50, .10, .84], fL: [-.40, .80, .40], hL: [-.60, .50, -.40] }],
      [.44, { chest: [-13, 6, 0], head: [-30, 12, 0], aL: [.50, .22, .80], fL: [-.42, .84, .26] }, 'o'],
      [.56, { root: [0, .02, 0], hips: O3, spine: O3, chest: [4, 0, 0], neck: O3, head: [4, 0, 0], aL: [.60, -.60, .40], fL: [.30, -.30, .90] }]]),
    // the blade goes up in one line with the back leg and stays there, thin as a mast
    raise: ni(.78, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { ...LOW, hips: [16, 30, 0], spine: [8, 6, 0], chest: [12, 10, 0], aR: [.40, -.80, .40], fR: [.20, -.80, .56], hR: [.30, -.40, .86], aL: [.50, -.76, .40], fL: [.10, -.60, .80] }],
      [.36, { root: [.04, .20, .12], kL: [0, 0, -.10], kR: [-.02, .04, .10], hips: [-8, 34, 0], spine: [-6, 6, 0], chest: [-8, 8, 0], aR: [.24, .94, .20], fR: [.06, .99, .06], hR: [.02, .99, -.04], aL: [.70, -.60, -.30], fL: [.60, -.60, -.50] }],
      [.54, { root: [.04, .17, .13], chest: [-11, 10, 0], hR: [.06, .98, -.16], aL: [.76, -.50, -.36] }, 'o']]),
    // a knee and the point of the sword, both into the ground at once
    slam: ni(.80, [[.18, 'whoosh'], [.34, 'cast']], [
      [.18, { ...TALL, hips: [-8, 30, 0], spine: [-6, 6, 0], chest: [-10, 10, 0], aR: [.40, .60, .70], fR: [.10, .90, .40], hR: [.0, -.50, .86], aL: [.40, .10, .90], fL: [-.10, .60, .80] }],
      [.34, { ...KNEE, hips: [22, 34, 0], spine: [12, 6, 0], chest: [16, 10, 0], aR: [.34, -.10, .92], fR: [.10, -.24, .96], hR: [.0, -.96, .26], aL: [.80, -.40, -.40], fL: [.70, -.20, -.70] }, 'l'],
      [.52, { root: [.04, -.39, .08], hips: [25, 34, 0], chest: [18, 10, 0], aL: [.84, -.26, -.46] }, 'o']]),
    // no strength in it: the open hand, the hip behind it, and he is already leaning away again
    push: ni(.62, [[.12, 'whoosh'], [.26, 'cast']], [
      [.13, { ...COIL, hips: [0, -14, 0], spine: [0, -8, 0], chest: [2, -20, 0], aL: [.50, -.70, -.40], fL: [.10, .20, .97], aR: [.80, -.20, -.50], fR: [.70, .30, -.60], hR: [.40, .60, -.70] }],
      [.26, { ...LUNGE, hips: [8, 26, 0], spine: [4, 8, 0], chest: [6, 14, 0], aL: [.06, -.06, .99], fL: [.0, .04, .99], hL: [.70, .60, .40], aR: [.80, -.40, -.40], fR: [.80, -.20, -.56], hR: [.50, .0, -.86] }],
      [.38, { root: [.04, -.04, .12], hips: [-2, 14, 0], chest: [-4, 2, 0], aL: [.14, .20, .96], fL: [.06, .40, .90] }]]),
    // down on both knees, the sword laid before him, the brow over it; as quickly as he does everything else he is up again
    pray: ni(2.2, [[.9, 'cast']], [
      [.30, { root: [.04, -.40, .06], kL: [0, 0, -.06], kR: [0, .05, .10], hips: [10, 40, 0], spine: [4, 8, 0], chest: [4, 14, 0], aR: [.60, -.60, .40], fR: [.40, -.30, .86], hR: [.0, .10, .99], aL: [.40, -.70, .50], fL: [.0, -.30, .95] }],
      [.62, { root: [.04, -.50, .02], kL: [.04, .06, -.40], kR: [.04, .06, .14], hips: [10, 38, 0], spine: [6, 8, 0], chest: [8, 14, 0], aR: [.30, -.60, .74], fR: [.10, -.60, .80], hR: [-.98, -.04, .10], aL: [.20, -.60, .76], fL: [-.20, -.40, .90] }],
      [.94, { root: [.04, -.52, -.02], hips: [34, 38, 0], spine: [16, 8, 0], chest: [14, 14, 0], neck: O3, head: [10, -50, 0], aR: [.40, -.60, .70], fR: [.10, -.80, .60], aL: [.40, -.60, .70], fL: [.0, -.80, .60] }],
      [1.40, { hips: [36, 38, 0], chest: [16, 14, 0] }],
      [1.72, { root: [.04, -.46, .04], hips: [8, 36, 0], spine: [4, 6, 0], chest: [4, 12, 0], neck: O3, head: [-4, -40, 0], aR: [.50, -.50, .70], fR: [.30, -.10, .95], hR: [-.30, .60, .74], aL: [.40, -.70, .60], fL: [.10, -.10, .99] }]], { full: true }),
    // he does not shout: he lets his breath go through his teeth and shows them the whole length of the blade
    roar: ni(.94, [[.2, 'roar'], [.34, 'cast']], [
      [.17, { ...TALL, hips: [-2, 30, 0], spine: [0, 8, 0], chest: [6, 12, 0], aR: [.10, -.30, .90], fR: [-.70, .20, .66], hR: [-.60, .60, .50], aL: [.20, -.40, .88], fL: [-.60, .20, .76] }],
      [.34, { root: [-.04, -.18, -.02], kL: [.06, 0, .10], kR: [.10, 0, -.12], hips: [6, 10, 0], spine: [6, 0, 0], chest: [10, -4, 0], neck: [6, 4, 0], head: [-20, 4, 0], aR: [.94, .20, -.10], fR: [.94, .30, .0], hR: [.90, .40, .10], aL: [.60, -.40, .66], fL: [.10, -.10, .99] }],
      [.60, { root: [-.05, -.21, -.02], chest: [12, -8, 0], head: [-26, 6, 6], hR: [.84, .52, .0] }, 'o']]),
    // he was a heap of cloth beside the road; the heap stands up and has a sword
    wake: ni(2.6, [], [
      [.04, { root: [.04, -.54, .04], kL: [.04, .04, -.20], kR: [.06, .05, .06], hips: [30, 40, 0], spine: [18, 8, 0], chest: [20, 14, 0], neck: [10, 0, 0], head: [30, -10, 0], aR: [.40, -.76, .50], fR: [-.10, -.70, .70], hR: [-.90, -.06, .30], aL: [.30, -.80, .50], fL: [-.40, -.60, .70] }],
      [1.0, { root: [.04, -.52, .04], hips: [28, 40, 0], chest: [18, 14, 0], head: [16, -16, 0] }],
      [1.35, { hips: [22, 38, 0], spine: [12, 6, 0], chest: [10, 10, 0], neck: O3, head: [-18, -44, 0], aR: [.60, -.70, .30], fR: [.40, -.50, .76], hR: [.0, -.06, .99] }],
      [1.75, { root: [.02, -.26, .04], kL: [0, 0, -.06], kR: [0, 0, .02], hips: [10, 20, 0], spine: [6, 2, 0], chest: [8, 4, 0], head: [-14, -22, 0], aR: [.84, -.40, -.10], fR: [.80, .10, -.50], hR: [.60, .20, -.76], aL: [.40, -.50, .76], fL: [.0, -.10, .99] }]], { fade: .3, out: .3, full: true }),
    // up with his knees under his chin, down like a stone
    leap: ni(.84, [[.10, 'jump'], [.58, 'hit']], [
      [.10, { root: [0, -.26, .04], kL: [0, 0, -.06], kR: [0, 0, .10], hips: [18, 10, 0], spine: [8, 0, 0], chest: [10, 0, 0], aR: [.70, -.60, -.40], fR: [.60, -.60, -.50], hR: [.40, -.30, -.86], aL: [.50, -.70, -.40], fL: [.30, -.50, -.76] }],
      [.32, { root: [.04, .16, .04], kL: [.04, .50, -.10], kR: [.04, .56, .30], hips: [4, 30, 0], spine: [4, 4, 0], chest: [6, 8, 0], aR: [.40, .80, .10], fR: [.20, .90, -.30], hR: [.10, .30, -.94], aL: [.60, .20, .70], fL: [.30, .50, .80] }],
      [.50, { root: [.04, .06, .06], kL: [.02, .10, .10], kR: [.02, .20, .20], hips: [10, 34, 0], aR: [.30, .50, .80], fR: [.10, .60, .80], hR: [.0, .60, .80] }, 'l'],
      [.58, { ...LOW, hips: [20, 36, 0], spine: [10, 6, 0], chest: [12, 10, 0], aR: [.24, -.50, .83], fR: [.06, -.50, .86], hR: [.0, -.30, .95], aL: [.70, -.60, -.30], fL: [.60, -.50, -.60] }, 'l'],
      [.70, { root: [.04, -.41, .05], chest: [14, 12, 0] }, 'o']], { full: true }),
    // flat over the front knee, the sword a line behind him
    dash: ni(.38, [[.02, 'whoosh']], [
      [.08, { root: [.02, -.10, .20], hips: [30, 20, 0], spine: [6, 4, 0], chest: [4, 8, 0], neck: [-6, 0, 0], head: [-34, -20, 0], aR: [.40, .10, -.90], fR: [.50, .20, -.80], hR: [.40, .20, -.90], aL: [.30, -.60, .70], fL: [.10, -.40, .90] }],
      [.24, { root: [.02, -.14, .24], hips: [34, 24, 0], aL: [.60, -.60, -.50], fL: [.50, -.50, -.70], hR: [.24, .16, -.95] }]]),
    // the hand out, the fingers never quite still
    channel: { ...ni(1, [[.10, 'cast']], [
      [.01, { root: [.03, -.04, .22], kL: [0, 0, .18], kR: O3, hips: [6, 16, 0], spine: [2, 0, 0], chest: [6, -4, 0], aL: [.14, .02, .99], fL: [.06, .14, .98], aR: [.76, -.40, -.50], fR: [.70, .10, -.70], hR: [.40, .40, -.82] }],
      [.5, { root: [.03, -.08, .25], chest: [8, 2, 0], aL: [.20, .08, .97], fL: [.0, .24, .97], hR: [.44, .50, -.74] }],
      [1, { root: [.03, -.04, .22], chest: [6, -4, 0], aL: [.14, .02, .99], fL: [.06, .14, .98], hR: [.40, .40, -.82] }]], { loop: true, hold: true, fade: .14 }), hold: false },
    // the body is turned for him; he only has to be a wheel: sword one way, the other hand the other, up and down with every round
    whirl: { ...ni(.84, [], [
      [.01, { root: [.03, .02, .02], kL: [.02, 0, -.14], kR: [0, 0, .12], hips: [4, 30, 0], spine: [2, 4, 0], chest: [4, 8, 0], neck: O3, head: [0, -30, 0], aR: [.96, .10, .10], fR: [.96, .14, .10], hR: [.95, .16, .20], aL: [.92, -.10, -.30], fL: [.90, .0, -.40] }],
      [.42, { root: [.03, -.16, .02], hips: [12, 30, 0], chest: [10, 10, 0], aR: [.94, -.24, .16], fR: [.94, -.20, .20], hR: [.95, -.10, .28], aL: [.90, .20, -.30], fL: [.86, .36, -.30] }],
      [.84, { root: [.03, .02, .02], hips: [4, 30, 0], chest: [4, 8, 0], aR: [.96, .10, .10], fR: [.96, .14, .10], hR: [.95, .16, .20], aL: [.92, -.10, -.30], fL: [.90, .0, -.40] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
  },
  skills: {
    // out of a crouch and straight through them, no higher than a table; the blade lies across him until he is past, and only then opens
    "Swallow's Flight": ni(.86, [[.10, 'whoosh'], [.22, 'jump']], [
      [.16, { root: [.0, -.34, -.12], kL: [0, 0, -.10], kR: [.02, 0, -.04], hips: [22, 10, 0], spine: [8, 4, 0], chest: [8, 6, 0], aR: [.30, -.40, .84], fR: [-.50, -.10, .86], hR: [-.90, .04, -.40], aL: [.60, -.60, -.40], fL: [.50, -.40, -.76] }],
      [.28, { root: [.04, -.20, .34], kL: [.0, .26, .30], kR: [0, .20, -.44], hips: [44, 20, 0], spine: [6, 6, 0], chest: [2, 12, 0], aR: [.10, -.20, .96], fR: [-.70, .0, .70], hR: [-.94, .10, -.30], aL: [.50, -.10, -.86], fL: [.40, .0, -.90] }, 'l'],
      [.38, { kL: [0, .10, -.30], kR: [-.02, .24, .60], aR: [.60, -.10, .80], fR: [.50, .0, .86], hR: [.30, .04, .95] }, 'l'],
      [.46, { root: [.04, -.26, .30], kL: [0, 0, .10], kR: [0, 0, .20], hips: [30, 30, 0], chest: [4, 6, 0], aR: [.94, .20, .10], fR: [.94, .26, -.10], hR: [.84, .20, -.50], aL: [.40, -.40, .80], fL: [.0, -.10, .99] }, 'l'],
      [.62, { root: [.04, -.24, .20], hips: [16, 24, 0], hR: [.74, .26, -.60] }, 'o']], { full: true }),
    // from under the bucket to over the moon: his whole length goes up after the edge until only one toe is left on the ground
    'Rising Moon': ni(.72, [[.11, 'whoosh'], [.23, 'hit']], [
      [.13, { ...LOW, hips: [20, -14, 0], spine: [8, -6, 0], chest: [10, -14, 0], aR: [.60, -.80, -.10], fR: [.50, -.80, -.30], hR: [.40, -.24, -.88], aL: [.20, -.60, .76], fL: [-.30, -.30, .90] }],
      [.19, { root: [.04, -.10, .14], hips: [6, 20, 0], spine: [4, 4, 0], chest: [2, 8, 0], aR: [.30, -.50, .80], fR: [.20, -.30, .93], hR: [.10, -.10, .99] }, 'l'],
      [.25, { root: [.05, .24, .18], kL: [.0, .05, -.02], kR: [-.02, .24, .50], hips: [-14, 40, 0], spine: [-8, 8, 0], chest: [-12, 12, 0], aR: [.20, .80, .56], fR: [.06, .96, .24], hR: [-.10, .99, .10], aL: [.60, -.70, -.40], fL: [.50, -.60, -.60] }, 'l'],
      [.40, { root: [.05, .20, .18], kR: [-.02, .18, .46], hips: [-16, 46, 0], chest: [-16, 16, 0], aR: [.10, .92, .30], fR: [-.14, .97, -.10], hR: [-.34, .60, -.72] }, 'o']], { full: true }),
    // nothing. The hand on the hilt, the head down. Then he is standing in one long line and the sword is already out of the other side of them
    Iaido: ni(1.16, [[.27, 'whoosh'], [.31, 'cast']], [
      [.14, { root: [.0, -.12, -.12], kL: [0, 0, -.10], kR: [0, 0, .10], hips: [10, 44, 0], spine: [6, 14, 0], chest: [12, 30, 0], neck: O3, head: [30, -40, 0], aR: [.30, -.66, .66], fR: [-.60, -.50, .60], hR: [-.80, -.30, -.40], aL: [.40, -.90, .10], fL: [-.30, -.40, .86] }],
      [.255, { root: [.0, -.16, -.14], chest: [14, 32, 0], head: [32, -42, 0] }],
      [.32, { root: [.06, -.20, .50], kL: [0, 0, .06], kR: [-.04, 0, 1.06], hips: [8, 26, 0], spine: [2, 0, 0], chest: [2, -10, 0], neck: O3, head: [-4, -10, 0], aR: [.60, -.04, .80], fR: [.70, .04, .70], hR: [.80, .06, .60], aL: [.60, -.60, -.50], fL: [.50, -.50, -.70] }, 'l'],
      [.38, { chest: [0, -18, 0], aR: [.94, .06, .30], fR: [.96, .10, .20], hR: [.98, .12, -.06] }, 'l'],
      [.70, { root: [.06, -.21, .51], chest: [0, -20, 0], hR: [.98, .14, -.12] }, 'o'],
      [.92, { root: [.02, -.10, .20], kL: O3, kR: [-.02, 0, .40], hips: [4, 20, 0], chest: [6, 10, 0], neck: O3, head: [16, -20, 0], aR: [.50, -.50, .60], fR: [-.30, -.20, .90], hR: [-.60, -.40, .64], aL: [.44, -.86, .20], fL: [-.20, -.40, .90] }]], { full: true }),
    // three doors slammed in three walls: left to right, right to left, and the last one downwards on his knee
    'Crossing Blades': ni(1.24, [[.08, 'whoosh'], [.18, 'jump'], [.44, 'whoosh'], [.72, 'whoosh']], [
      [.13, { root: [.0, -.20, -.06], hips: [14, 30, 0], spine: [6, 8, 0], chest: [6, 20, 0], aR: [.20, -.30, .90], fR: [-.60, .0, .80], hR: [-.90, .10, -.30], aL: [.50, -.70, -.40], fL: [.20, -.50, .80] }],
      [.27, { root: [.04, -.16, .30], kL: [0, 0, .10], kR: [-.04, 0, .70], hips: [22, 10, 0], spine: [4, 0, 0], chest: [2, -14, 0], aR: [.80, .06, .50], fR: [.90, .10, .20], hR: [.94, .10, -.20], aL: [.50, -.60, .60], fL: [.0, -.30, .94] }, 'l'],
      [.42, { root: [.0, -.22, .10], kL: [0, 0, -.06], kR: [0, 0, .10], hips: [18, -20, 0], spine: [6, -8, 0], chest: [6, -20, 0], aR: [.90, .20, -.30], fR: [.70, .60, -.30], hR: [.40, .60, -.70] }],
      [.55, { root: [.04, -.18, .30], kL: [0, 0, .10], kR: [-.04, 0, .70], hips: [22, 50, 0], spine: [6, 8, 0], chest: [6, 20, 0], aR: [.0, -.20, .97], fR: [-.70, -.06, .70], hR: [-.96, -.04, .20], aL: [.80, -.40, -.40], fL: [.80, -.20, -.50] }, 'l'],
      [.70, { root: [.04, .06, .14], kL: O3, kR: [0, .10, .30], hips: [-4, 30, 0], spine: [-4, 4, 0], chest: [-6, 6, 0], aR: [.20, .90, .30], fR: [.0, .97, -.10], hR: [-.10, .50, -.86] }],
      [.83, { ...KNEE, root: [.06, -.44, .20], kL: [0, 0, .16], hips: [26, 34, 0], spine: [10, 6, 0], chest: [12, 10, 0], aR: [.24, -.50, .83], fR: [.0, -.50, .86], hR: [-.10, -.20, .97], aL: [.80, -.50, -.30], fL: [.70, -.40, -.60] }, 'l'],
      [1.02, { root: [.06, -.46, .20], hips: [30, 34, 0], neck: [6, 0, 0], head: [10, -46, 0] }, 'o']], { full: true }),
    // two hands' weight on one point: up with the sword held like a stake, down behind it
    "Heaven's Drop": ni(1.10, [[.06, 'whoosh'], [.12, 'jump'], [.64, 'hit']], [
      [.12, { ...LOW, hips: [20, 20, 0], spine: [8, 4, 0], chest: [8, 8, 0], aR: [.60, -.70, .20], fR: [.40, -.60, .66], hR: [.20, -.50, .84], aL: [.50, -.80, .20], fL: [.20, -.70, .66] }],
      [.36, { root: [.04, .20, .0], kL: [.04, .36, -.30], kR: [.04, .44, -.10], hips: [-14, 40, 0], spine: [-10, 6, 0], chest: [-14, 10, 0], neck: O3, head: [20, -40, 0], aR: [.30, .90, .20], fR: [-.10, .94, .20], hR: [-.04, -.92, .36], aL: [.30, .84, .40], fL: [-.20, .90, .30] }],
      [.52, { root: [.04, .10, .0], kL: [.02, .10, -.20], kR: [.02, .06, .10], hips: [8, 40, 0], aR: [.30, .60, .70], fR: [.0, .60, .80], hR: [.0, -.97, .20] }, 'l'],
      [.64, { ...KNEE, root: [.04, -.40, .04], hips: [26, 38, 0], spine: [10, 6, 0], chest: [10, 10, 0], neck: [6, 0, 0], head: [8, -50, 0], aR: [.40, .0, .90], fR: [.04, .10, .98], hR: [.0, -.88, .46], aL: [.40, .0, .90], fL: [-.10, .10, .98] }, 'l'],
      [.82, { root: [.04, -.43, .04], hips: [28, 38, 0] }, 'o']], { full: true }),
    // water that finds its own way round him: the weight goes over from one leg to the other, the blade tips out on the left and fills again on the right
    'Flowing Water': ni(1.16, [[.18, 'whoosh'], [.42, 'cast']], [
      [.20, { root: [-.10, .04, .0], kL: [0, 0, -.06], kR: [.04, 0, .06], hips: [2, 20, 0], spine: [2, 4, 0], chest: [2, 0, 0], aR: [.70, .50, .30], fR: [.50, .80, .20], hR: [.20, .60, .76], aL: [.60, -.40, .60], fL: [.30, .20, .90] }],
      [.42, { root: [.12, -.12, .06], kL: [.06, 0, .04], kR: [.02, 0, .02], hips: [6, 40, 0], spine: [4, 8, 0], chest: [6, 16, 0], aR: [.0, .10, .99], fR: [-.50, .20, .84], hR: [-.60, -.70, .40], aL: [.70, -.60, -.10], fL: [.50, -.40, .70] }],
      [.64, { root: [.04, -.20, .0], hips: [10, 20, 0], chest: [10, 0, 0], aR: [.40, -.70, .60], fR: [.20, -.66, .70], hR: [.30, -.44, .84], aL: [.80, -.20, .20], fL: [.80, .10, .50] }],
      [.86, { root: [-.08, .02, -.02], hips: [2, 6, 0], spine: O3, chest: [0, -10, 0], aR: [.90, .10, .0], fR: [.80, .50, .20], hR: [.50, .84, .10], aL: [.40, -.40, .80], fL: [.10, .20, .97] }]]),
    // the ground turns him; his arms float up and sink as petals do, and at the end he lets the sword hang
    'Falling Petals': ni(2.5, [[.16, 'whoosh'], [.28, 'cast']], [
      [.18, { root: [.04, .02, .0], kL: [.0, 0, -.18], kR: [0, 0, .20], hips: [2, 34, 0], spine: [0, 6, 0], chest: [2, 12, 0], neck: O3, head: [4, -40, 0], aR: [.30, -.50, .80], fR: [-.20, -.10, .97], hR: [.20, .10, .97], aL: [.30, -.60, .70], fL: [-.30, .10, .94] }],
      [.44, { root: [.04, .16, .0], kL: [0, 0, -.24], kR: [0, .04, .26], hips: [-4, 36, 0], chest: [-6, 14, 0], head: [-10, -40, 0], aR: [.94, .30, .10], fR: [.94, .34, .06], hR: [.97, .20, .10], aL: [.90, .40, .10], fL: [.80, .60, .20] }],
      [.96, { root: [.04, -.20, .0], kL: [.06, 0, -.10], kR: [.06, 0, .14], hips: [14, 30, 0], spine: [6, 4, 0], chest: [8, 8, 0], head: [0, -30, 0], aR: [.90, -.40, .20], fR: [.90, -.36, .24], hR: [.94, -.26, .24], aL: [.84, -.50, .10], fL: [.80, -.40, .40] }],
      [1.50, { root: [.04, .12, .0], kL: [0, .04, -.24], kR: [0, 0, .24], hips: [-6, 36, 0], spine: [-4, 6, 0], chest: [-8, 12, 0], head: [-14, -40, 0], aR: [.70, .70, .10], fR: [.60, .80, .0], hR: [.90, .40, .10], aL: [.96, .10, .10], fL: [.94, .30, .10] }],
      [2.02, { root: [.04, -.30, .0], kL: [.08, 0, -.06], kR: [.08, 0, .10], hips: [18, 30, 0], spine: [8, 4, 0], chest: [10, 8, 0], head: [4, -30, 0], aR: [.90, -.30, .30], fR: [.90, -.20, .40], hR: [.90, -.10, .40], aL: [.70, -.60, .30], fL: [.60, -.60, .50] }],
      [2.26, { root: [.04, -.24, .0], aR: [.80, -.56, .20], fR: [.70, -.60, .40], hR: [.50, -.50, .70] }]], { slide: true }),
    // he writes them off: five strokes nobody can count, and the sixth is his back, and the sword held out for the blood to run off
    'Hundred-Cut Reckoning': ni(1.30, [[.12, 'whoosh'], [.32, 'cast'], [.46, 'whoosh'], [.62, 'whoosh']], [
      [.16, { root: [.0, -.14, -.12], kL: [0, 0, -.06], kR: [.02, 0, .02], hips: [6, -6, 0], spine: [4, -6, 0], chest: [4, -16, 0], aR: [.70, .60, -.20], fR: [.40, .86, -.30], hR: [.10, .50, -.86], aL: [.20, -.30, .93], fL: [-.20, .10, .97] }],
      [.32, { ...LUNGE, hips: [10, 34, 0], spine: [6, 8, 0], chest: [8, 20, 0], aR: [.10, -.30, .95], fR: [-.30, -.40, .86], hR: [-.50, -.44, .74], aL: [.70, -.50, -.40], fL: [.60, -.30, -.70] }, 'l'],
      [.42, { hips: [6, 20, 0], chest: [4, -6, 0], aR: [.70, .30, .60], fR: [.70, .50, .50], hR: [.60, .74, .30] }, 'l'],
      [.52, { root: [.06, .02, .26], hips: [2, 44, 0], spine: [2, 10, 0], chest: [0, 30, 0], aR: [-.10, .20, .97], fR: [-.70, .30, .60], hR: [-.90, .36, -.20] }, 'l'],
      [.62, { root: [.05, -.10, .30], hips: [8, 20, 0], spine: [6, 6, 0], chest: [4, -8, 0], aR: [.70, -.30, .64], fR: [.76, -.10, .64], hR: [.86, .20, .46] }, 'l'],
      [.72, { root: [.04, -.26, .34], hips: [16, 38, 0], chest: [12, 20, 0], aR: [.10, -.60, .80], fR: [-.10, -.60, .80], hR: [-.20, -.40, .88] }, 'l'],
      [.90, { root: [.04, .10, .20], kL: [0, 0, -.06], kR: [-.02, 0, .50], hips: [-2, 70, 0], spine: [-2, 16, 0], chest: [0, 30, 0], neck: O3, head: [10, 0, 0], aR: [.70, -.60, .30], fR: [.70, -.60, .30], hR: [.74, -.60, .20], aL: [.40, -.86, .20], fL: [.0, -.70, .70] }],
      [1.06, { chest: [0, 34, 0], hR: [.70, -.66, .16] }, 'o']], { full: true }),
    // he folds into his own shadow, and out of it on the other side comes the sword first
    'Shadow Step': ni(.62, [[.10, 'whoosh'], [.22, 'cast']], [
      [.14, { root: [.02, -.40, -.04], kL: [.04, 0, -.18], kR: [.04, 0, .14], hips: [28, 30, 0], spine: [14, 10, 0], chest: [18, 20, 0], neck: [8, 0, 0], head: [24, -20, 0], aR: [.10, -.60, .80], fR: [-.56, -.24, .80], hR: [-.86, .06, .50], aL: [.10, -.50, .84], fL: [-.80, .10, .50] }],
      [.215, { root: [.02, -.48, -.04], hips: [32, 30, 0] }],
      [.32, { root: [-.04, -.22, .16], kL: [0, 0, .20], kR: [.06, 0, -.06], hips: [10, 0, 0], spine: [4, -4, 0], chest: [6, -10, 0], neck: O3, head: [-6, 10, 0], aR: [.80, .0, .50], fR: [.80, .10, .50], hR: [.70, .10, .70], aL: [.70, -.60, .20], fL: [.50, -.40, .76] }, 'l'],
      [.40, { root: [-.04, -.24, .17] }, 'o']], { full: true }),
    // the blade before his face like a mirror, edge on; he draws it aside, and the others are standing there
    'Mirror Shadows': ni(1.08, [[.20, 'whoosh'], [.42, 'cast']], [
      [.22, { ...TALL, hips: [-6, 38, 0], spine: [-2, 8, 0], chest: [0, 14, 0], neck: O3, head: [8, -56, 0], aR: [.20, -.40, .88], fR: [-.24, .10, .96], hR: [-.06, .99, .10], aL: [.20, -.60, .76], fL: [-.40, .20, .88] }],
      [.42, { root: [.04, .18, .04], hips: [-8, 40, 0], spine: [-4, 8, 0], chest: [-6, 14, 0], head: [4, -58, 0], aR: [.94, -.10, .30], fR: [.90, .30, .30], hR: [.16, .98, .10], aL: [.94, -.10, .30], fL: [.90, .30, .30], hL: [.16, .98, .10] }],
      [.64, { root: [.04, .15, .04], chest: [-9, 14, 0], hR: [.26, .96, .04], hL: [.26, .96, .04] }, 'o'],
      [.84, { root: [.02, .02, .0], kL: [.02, 0, -.12], kR: [0, 0, .12], hips: [0, 20, 0], chest: [2, 4, 0], neck: O3, head: [0, -20, 0], aR: [.90, .10, -.20], fR: [.60, .70, .10], hR: [.30, .70, .60], aL: [.60, -.50, .60], fL: [.30, -.10, .95] }]]),
    // the hook goes out over his shoulder; he waits for the tug; and then he sits back and hauls
    'Grappling Hook': ni(.94, [[.10, 'whoosh'], [.24, 'cast'], [.48, 'whoosh']], [
      [.13, { ...COIL, hips: [-2, 50, 0], spine: [-2, 14, 0], chest: [-4, 34, 0], aL: [.70, .60, -.30], fL: [.40, .84, -.30], aR: [.70, -.40, .50], fR: [.70, -.20, .66], hR: [.70, .10, .70] }],
      [.24, { ...LUNGE, hips: [10, 12, 0], spine: [6, 0, 0], chest: [6, -6, 0], aL: [.10, .10, .99], fL: [.0, .0, .99], aR: [.80, -.20, -.50], fR: [.80, .10, -.56], hR: [.60, .30, -.74] }],
      [.40, { root: [.04, -.10, .32], aL: [.06, .04, .99] }, 'o'],
      [.54, { root: [-.06, -.36, -.30], kL: [0, 0, .10], kR: [.06, 0, -.14], hips: [-14, 50, 0], spine: [-6, 14, 0], chest: [-8, 30, 0], aL: [.60, -.40, -.30], fL: [.10, .10, .97], aR: [.80, -.10, .40], fR: [.80, .20, .50], hR: [.76, .50, .40] }, 'l'],
      [.70, { root: [-.06, -.38, -.32], hips: [-16, 54, 0] }, 'o']], { full: true }),
    // straight down between his own feet, and the sleeve goes up over his eyes
    'Smoke Bomb': ni(.90, [[.14, 'whoosh'], [.34, 'cast']], [
      [.20, { root: [.04, .16, .0], kL: [0, 0, -.16], kR: [0, .06, .20], hips: [-4, 30, 0], spine: [-4, 6, 0], chest: [-6, 14, 0], aL: [.50, .80, .20], fL: [.10, .96, .20], aR: [.80, -.40, .10], fR: [.80, -.30, .40], hR: [.70, -.30, .60] }],
      [.33, { root: [.04, -.34, .0], kL: [.06, 0, -.14], kR: [.06, 0, .14], hips: [28, 30, 0], spine: [12, 6, 0], chest: [16, 10, 0], neck: [6, 0, 0], head: [16, -40, 0], aL: [.20, -.90, .30], fL: [.0, -.98, .20], aR: [.90, .20, -.10], fR: [.80, .50, -.20], hR: [.60, .50, -.60] }, 'l'],
      [.50, { root: [.0, -.42, -.10], hips: [24, 10, 0], spine: [10, -4, 0], chest: [14, -10, 0], neck: O3, head: [20, 20, 0], aL: [.30, -.10, .90], fL: [-.80, .30, .50], aR: [.90, .0, -.30], fR: [.86, .20, -.40], hR: [.60, .10, -.80] }],
      [.64, { root: [.0, -.40, -.12], fL: [-.80, .40, .40] }, 'o']], { full: true }),
    // paper is pinned to the ground by its shadow: down on the knee, the flat of the left hand, the sword held away behind
    'Shadow Bind': ni(.92, [[.16, 'whoosh'], [.34, 'cast']], [
      [.18, { root: [.03, .12, -.02], kL: [0, 0, -.12], kR: [0, 0, .10], hips: [-2, 10, 0], spine: [-2, 0, 0], chest: [-4, -8, 0], aL: [.24, .60, .76], fL: [-.20, .80, .50], aR: [.50, -.80, .10], fR: [.50, -.20, .80], hR: [.60, .10, .80] }],
      [.34, { ...KNEE, root: [.05, -.44, .14], kL: [0, 0, .18], hips: [38, 26, 0], spine: [12, 6, 0], chest: [10, 12, 0], neck: O3, head: [-34, -30, 0], aL: [.14, -.80, .58], fL: [.0, -.86, .50], hL: [.10, -.30, .95], aR: [.80, .40, -.40], fR: [.76, .50, -.40], hR: [.60, .60, -.52] }, 'l'],
      [.52, { root: [.05, -.47, .15], hips: [41, 26, 0], hR: [.56, .66, -.50] }, 'o'],
      [.70, { root: [.03, -.30, .08], hips: [20, 16, 0], chest: [8, 6, 0], neck: O3, head: [-20, -20, 0], aL: [.30, -.50, .80], fL: [.0, -.20, .97] }]], { full: true }),
    // one hand on the rope, the feet ahead of him: he hangs, he swings, and the rope is already somebody else's trouble
    'Hook Swing': ni(1.06, [[.04, 'whoosh'], [.10, 'jump'], [.65, 'hit']], [
      [.10, { root: [.02, -.10, .0], hips: [4, 20, 0], spine: [0, 4, 0], chest: [-2, 6, 0], aL: [.30, .60, .70], fL: [.10, .84, .50], aR: [.70, -.50, -.40], fR: [.60, -.20, -.70], hR: [.40, .10, -.90] }],
      [.28, { root: [.04, .16, -.10], kL: [.02, .30, .20], kR: [.0, .36, .70], hips: [-34, 36, 0], spine: [-8, 6, 0], chest: [-6, 10, 0], neck: O3, head: [16, -40, 0], aL: [.16, .98, .10], fL: [.0, .99, .0], aR: [.80, -.40, -.30], fR: [.80, -.20, -.50], hR: [.60, -.10, -.80] }],
      [.46, { root: [.04, .10, .06], kL: [.0, .40, .44], kR: [.0, .40, .96], hips: [-44, 40, 0], aL: [.20, .92, -.30], fL: [.06, .94, -.30] }],
      [.60, { root: [.04, .0, .10], kL: [.0, .10, .16], kR: [.0, .20, .70], hips: [-10, 40, 0], spine: O3, chest: [0, 14, 0], neck: O3, head: [0, -44, 0], aL: [.70, .40, -.50], fL: [.60, .50, -.60], aR: [.80, .0, .50], fR: [.80, .20, .50], hR: [.70, .60, .30] }, 'l'],
      [.70, { root: [.06, -.36, .30], kL: [0, 0, .06], kR: [-.02, 0, .74], hips: [24, 44, 0], spine: [8, 8, 0], chest: [10, 20, 0], aR: [.20, -.40, .88], fR: [-.10, -.40, .90], hR: [-.30, -.30, .90], aL: [.80, -.40, -.40], fL: [.80, -.20, -.50] }, 'l'],
      [.82, { root: [.06, -.38, .31] }, 'o']], { full: true }),
    // he does not move. He only shows them, with the point of the sword, where to go
    'Umbral Legion': ni(1.0, [[.18, 'whoosh'], [.32, 'cast']], [
      [.17, { ...TALL, hips: [-6, 44, 0], spine: [-4, 8, 0], chest: [-4, 16, 0], neck: O3, head: [4, -60, 0], aR: [.50, .80, .10], fR: [.30, .94, .0], hR: [.20, .97, -.10], aL: [.10, -.60, .80], fL: [-.60, .50, .60] }],
      [.33, { root: [.04, .16, .12], hips: [-2, 24, 0], spine: [0, 0, 0], chest: [2, -6, 0], neck: O3, head: [0, -10, 0], aR: [.20, .10, .97], fR: [.10, .06, .99], hR: [.02, .0, .99], aL: [.16, -.66, .74], fL: [-.56, .60, .56] }],
      [.66, { root: [.04, .15, .14], chest: [3, -9, 0], hR: [-.10, .0, .99] }, 'o']], { full: true }),
    // a cloak that nobody sees is drawn round him from the left; what is left above it are the eyes
    'Eclipse Veil': ni(1.10, [[.20, 'whoosh'], [.42, 'cast']], [
      [.20, { root: [-.04, -.02, -.04], hips: [0, 40, 0], spine: [0, 10, 0], chest: [-4, 26, 0], aL: [.96, .10, -.20], fL: [.86, .50, -.10], aR: [.60, -.70, .30], fR: [.30, -.50, .80], hR: [.40, -.20, .90] }],
      [.42, { root: [.02, -.36, -.06], kL: [.04, 0, -.14], kR: [.04, 0, .04], hips: [18, -20, 0], spine: [8, -10, 0], chest: [12, -26, 0], neck: O3, head: [-12, 50, 0], aL: [-.20, .10, .97], fL: [-.94, .10, .30], hL: [-.97, .10, .10], aR: [.40, -.70, -.60], fR: [.20, -.60, -.76], hR: [.0, -.10, -.99] }],
      [.66, { root: [.02, -.40, -.08], chest: [14, -30, 0], head: [-14, 56, 0] }, 'o'],
      [.86, { root: [.0, -.14, -.02], hips: [6, -4, 0], spine: [2, 0, 0], chest: [4, -6, 0], neck: O3, head: [-4, 10, 0], aL: [.60, -.30, .70], fL: [.30, .0, .95], aR: [.80, -.20, -.50], fR: [.60, .30, -.70], hR: [.50, .40, -.70] }]]),
    // arms out as far as they go, one to the sky and one to the ground, until the light is gone; then a single cut across the dark
    'Thousand Shadows': ni(1.28, [[.18, 'whoosh'], [.37, 'cast'], [.76, 'whoosh']], [
      [.18, { ...LOW, hips: [18, 34, 0], spine: [8, 8, 0], chest: [12, 14, 0], neck: O3, head: [16, -40, 0], aR: [.10, -.70, .70], fR: [-.50, -.30, .80], hR: [-.30, .60, .70], aL: [.10, -.70, .70], fL: [-.50, -.40, .76] }],
      [.38, { ...TALL, root: [.04, .24, .04], hips: [-8, 36, 0], spine: [-4, 8, 0], chest: [-8, 12, -10], neck: O3, head: [-6, -50, 0], aR: [.70, .70, .10], fR: [.66, .74, .06], hR: [.70, .70, .0], aL: [.74, -.66, .10], fL: [.72, -.68, .10] }],
      [.68, { root: [.04, .22, .02], chest: [-10, 14, -13], hR: [.66, .74, -.10] }, 'o'],
      [.79, { ...LUNGE, root: [.05, -.24, .34], hips: [16, 40, 0], spine: [8, 8, 0], chest: [10, 22, 0], aR: [.10, -.16, .97], fR: [-.40, -.10, .90], hR: [-.80, -.04, .60], aL: [.80, -.30, -.50], fL: [.80, -.20, -.50] }, 'l'],
      [.98, { root: [.05, -.27, .36], chest: [10, 28, 0], hR: [-.94, .0, .30] }, 'o']], { full: true }),
    // three from behind the ear, thrown as one throws a hat onto a peg
    Shuriken: ni(.52, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { root: [-.02, .02, -.10], kL: [0, .05, -.04], kR: O3, hips: [-4, 46, 0], spine: [-2, 10, 0], chest: [-4, 30, 0], aL: [.80, .30, .10], fL: [.0, .94, -.10], aR: [.50, -.40, .70], fR: [.60, -.10, .76], hR: [.70, .10, .70] }],
      [.18, { root: [.03, -.12, .20], kL: [0, 0, .16], kR: O3, hips: [10, 10, 0], spine: [6, 0, 0], chest: [10, -8, 0], aL: [.12, .10, .98], fL: [.0, -.10, .99], aR: [.80, -.10, -.50], fR: [.76, .20, -.60], hR: [.50, .40, -.76] }],
      [.28, { root: [.03, -.14, .21], chest: [12, -14, 0], aL: [-.10, -.30, .94], fL: [-.40, -.40, .80] }, 'o']]),
    // he goes backwards and sows as he goes, a full arm's breadth, close over the ground
    Caltrops: ni(.98, [[.22, 'whoosh'], [.40, 'cast']], [
      [.20, { root: [.02, -.16, .06], hips: [12, -6, 0], spine: [6, -8, 0], chest: [10, -22, 0], aL: [-.30, -.70, .64], fL: [-.80, -.40, .40], aR: [.80, .10, -.30], fR: [.70, .60, -.20], hR: [.40, .80, .30] }],
      [.40, { root: [-.04, -.28, -.24], kL: [.02, 0, -.10], kR: [.06, 0, -.34], hips: [18, 26, 0], spine: [8, 6, 0], chest: [12, 14, 0], neck: O3, head: [6, -20, 0], aL: [.30, -.60, .74], fL: [.40, -.56, .72], aR: [.86, .20, -.40], fR: [.80, .40, -.40], hR: [.56, .60, -.56] }],
      [.52, { root: [-.05, -.28, -.32], hips: [16, 40, 0], chest: [8, 30, 0], aL: [.90, -.30, .30], fL: [.92, -.24, .20] }],
      [.72, { root: [-.03, -.14, -.22], kR: [.04, 0, -.20], hips: [6, 14, 0], chest: [4, 8, 0], neck: O3, head: [-4, -10, 0], aL: [.70, -.50, .50], fL: [.40, -.10, .90] }]]),
    // from beside the knee and upwards, all three spread like a hand of cards; he is still rising when they are gone
    'Kunai Burst': ni(.60, [[.08, 'whoosh'], [.20, 'cast']], [
      [.11, { root: [.0, -.30, -.08], kL: [0, 0, -.10], kR: O3, hips: [20, 40, 0], spine: [8, 10, 0], chest: [10, 26, 0], aL: [.50, -.80, -.40], fL: [.30, -.80, -.50], aR: [.70, .10, .50], fR: [.50, .50, .70], hR: [.40, .60, .70] }],
      [.20, { root: [.03, .08, .16], kL: [0, 0, .06], kR: [-.02, .06, .22], hips: [-8, 14, 0], spine: [-4, 0, 0], chest: [-8, -6, 0], aL: [.10, .30, .94], fL: [.0, .60, .80], aR: [.80, -.50, -.30], fR: [.80, -.40, -.50], hR: [.60, -.30, -.74] }],
      [.32, { root: [.03, .06, .17], chest: [-11, -10, 0], aL: [.20, .70, .66], fL: [.20, .90, .36] }, 'o']], { full: true }),
    // the big one needs all of him: he winds himself up like a discus thrower, turns out of the hip, and watches it go so that he will be there when it comes back
    'Windmill Shuriken': ni(.92, [[.14, 'whoosh'], [.24, 'cast']], [
      [.14, { root: [-.08, -.24, -.10], kL: [0, 0, -.10], kR: [.06, 0, .0], hips: [10, 70, 0], spine: [6, 18, 0], chest: [6, 40, 0], aL: [.80, -.20, -.60], fL: [.70, .0, -.70], aR: [.40, -.10, .90], fR: [.40, .10, .90], hR: [.50, .20, .84] }],
      [.24, { root: [.06, -.14, .28], kL: [0, 0, .10], kR: [-.04, 0, .74], hips: [8, 14, 0], spine: [4, -6, 0], chest: [4, -30, 0], aL: [.0, .0, .99], fL: [-.20, .06, .97], aR: [.80, .0, -.56], fR: [.80, .20, -.56], hR: [.70, .20, -.70] }, 'l'],
      [.34, { root: [.06, -.16, .30], hips: [6, 0, 0], chest: [2, -44, 0], neck: O3, head: [0, 60, 0], aL: [-.70, .10, .70], fL: [-.90, .20, .30] }, 'o'],
      [.62, { root: [.05, -.10, .26], hips: [2, 6, 0], spine: O3, chest: [0, -14, 0], neck: O3, head: [-4, 10, 0], aL: [.20, .10, .96], fL: [.10, .40, .90], aR: [.80, -.30, -.40], hR: [.60, .10, -.80] }]], { full: true }),
    // off both feet and back over his own hips, the knees to his chest; what he had in the hand is where he was
    'Backflip Scatter': ni(1.0, [[.05, 'whoosh'], [.11, 'jump'], [.60, 'hit']], [
      [.11, { root: [.02, -.30, -.04], kL: [0, 0, -.10], kR: [0, 0, .10], hips: [20, 26, 0], spine: [8, 6, 0], chest: [10, 10, 0], aL: [.40, -.80, .40], fL: [.0, -.70, .70], aR: [.70, -.60, .30], fR: [.70, -.50, .50], hR: [.70, -.20, .70] }],
      [.28, { root: [.04, .20, -.10], kL: [.0, .60, .10], kR: [.0, .70, .50], hips: [-60, 34, 0], spine: [-10, 6, 0], chest: [-10, 10, 0], neck: O3, head: [34, -40, 0], aL: [.30, -.20, .92], fL: [.30, -.50, .80], aR: [.94, .10, .10], fR: [.94, .20, .0], hR: [.80, .50, -.30] }],
      [.44, { root: [.04, .14, -.08], kL: [.0, .50, .0], kR: [.0, .60, .40], hips: [-50, 34, 0], aL: [.90, -.20, .30], fL: [.90, -.30, .20] }],
      [.61, { root: [.03, -.42, .02], kL: [.06, 0, -.06], kR: [.08, 0, .04], hips: [26, 24, 0], spine: [10, 4, 0], chest: [12, 6, 0], neck: O3, head: [-20, -20, 0], aL: [.40, -.80, .40], fL: [.20, -.90, .40], aR: [.90, .30, -.30], fR: [.84, .40, -.36], hR: [.60, .50, -.60] }, 'l'],
      [.76, { root: [.03, -.44, .02], hips: [28, 24, 0] }, 'o']], { full: true }),
    // three slips of paper, three quick pats on the ground, left, middle and right, and he is up before the last one sticks
    'Blast Tags': ni(1.10, [[.20, 'whoosh'], [.36, 'cast'], [.52, 'whoosh'], [.68, 'whoosh']], [
      [.24, { ...KNEE, hips: [22, 30, 0], spine: [10, 6, 0], chest: [10, 16, 0], neck: O3, head: [0, -40, 0], aL: [.60, -.40, .60], fL: [.40, .10, .90], aR: [.80, -.30, -.40], fR: [.80, .10, -.56], hR: [.50, .30, -.80] }],
      [.36, { root: [.10, -.46, .10], kL: [.06, 0, .10], hips: [36, 44, 0], spine: [12, 10, 0], chest: [12, 24, 0], head: [10, -50, 0], aL: [.60, -.74, .30], fL: [.56, -.80, .20], hL: [.80, -.20, .40] }, 'l'],
      [.45, { hips: [26, 34, 0], aL: [.40, -.40, .80], fL: [.20, .0, .97] }, 'l'],
      [.52, { root: [.05, -.46, .14], hips: [38, 26, 0], chest: [12, 10, 0], head: [6, -30, 0], aL: [.16, -.80, .56], fL: [.04, -.88, .46], hL: [.10, -.20, .97] }, 'l'],
      [.61, { hips: [26, 20, 0], aL: [.10, -.40, .90], fL: [-.20, .0, .97] }, 'l'],
      [.68, { root: [.0, -.46, .12], hips: [36, 8, 0], spine: [12, 0, 0], chest: [12, -10, 0], head: [6, 0, 0], aL: [-.20, -.80, .56], fL: [-.50, -.76, .40], hL: [-.60, -.20, .76] }, 'l'],
      [.84, { root: [.0, -.14, -.12], kL: [0, 0, -.06], kR: O3, hips: [4, 10, 0], spine: O3, chest: [2, 0, 0], neck: O3, head: [-4, -10, 0], aL: [.50, -.50, .66], fL: [.10, .10, .98] }]], { full: true }),
    // everything he has goes straight up; he looks after it, and then, quite calmly, holds the flat of the sword over his head
    'Storm of Steel': ni(1.20, [[.24, 'whoosh'], [.44, 'cast']], [
      [.24, { ...LOW, hips: [24, 30, 0], spine: [12, 6, 0], chest: [14, 12, 0], neck: O3, head: [10, -40, 0], aL: [.50, -.86, .10], fL: [.30, -.90, .20], aR: [.60, -.74, .20], fR: [.50, -.60, .60], hR: [.50, -.20, .80] }],
      [.44, { root: [.04, .24, .04], kL: [0, .05, -.22], kR: [0, .05, .26], hips: [-12, 36, 0], spine: [-8, 6, 0], chest: [-14, 12, 0], neck: [-4, 0, 0], head: [-26, -50, 0], aL: [.30, .93, .10], fL: [.10, .98, .0], aR: [.60, .74, .10], fR: [.50, .84, .0], hR: [.50, .80, -.24] }],
      [.60, { root: [.04, .21, .02], chest: [-17, 12, 0], head: [-32, -50, 0], aL: [.46, .86, -.10] }, 'o'],
      [.84, { root: [.02, -.18, -.04], kL: [.02, 0, -.10], kR: [.02, 0, .06], hips: [8, 24, 0], spine: [6, 4, 0], chest: [10, 6, 0], neck: O3, head: [4, -30, 0], aR: [.60, .70, .40], fR: [-.10, .86, .50], hR: [-.98, .16, .10], aL: [.40, -.70, .50], fL: [-.10, -.10, .97] }],
      [.98, { root: [.02, -.21, -.04] }, 'o']], { full: true }),
    // the pipe at his lips, the cheeks full, and his whole back in it eight times, small and quick
    'Poison Darts': ni(.96, [[.10, 'whoosh'], [.20, 'cast']], [
      [.12, { root: [-.02, -.16, -.10], kL: [0, 0, -.06], kR: O3, hips: [0, 30, 0], spine: [-4, 6, 0], chest: [-8, 14, 0], neck: O3, head: [-10, -36, 0], aL: [.20, .04, .97], fL: [-.56, .50, .66], hL: [.0, .06, .99], aR: [.70, -.50, -.40], fR: [.60, -.10, -.76], hR: [.40, .10, -.90] }],
      [.20, { root: [.02, -.22, .08], hips: [8, 28, 0], spine: [6, 4, 0], chest: [8, 10, 0], head: [-14, -34, 0] }, 'l'],
      [.27, { root: [.0, -.20, .02], chest: [2, 14, 0], head: [-12, -44, 0] }, 'l'], [.34, { root: [.02, -.23, .10], chest: [9, 6, 0], head: [-14, -26, 0] }, 'l'],
      [.41, { root: [.0, -.21, .04], chest: [2, 8, 0], head: [-12, -24, 0] }, 'l'], [.48, { root: [.02, -.24, .11], chest: [10, 14, 0], head: [-16, -46, 0] }, 'l'],
      [.55, { root: [.0, -.22, .05], chest: [3, 12, 0] }, 'l'], [.62, { root: [.02, -.25, .13], hips: [10, 28, 0], chest: [12, 8, 0], head: [-20, -34, 0] }, 'l'],
      [.76, { root: [-.01, -.10, -.02], hips: [2, 16, 0], spine: O3, chest: [2, 4, 0], neck: O3, head: [0, -18, 0], aL: [.50, -.30, .80], fL: [.10, .30, .94], hL: [.10, .40, .90] }]]),
    // round his head once, twice, on a cord nobody sees; then the hand opens and it goes on by itself
    'Demon Wind Shuriken': ni(.98, [[.10, 'whoosh'], [.35, 'cast']], [
      [.12, { root: [-.06, -.10, -.02], kL: [.04, 0, -.04], kR: [.06, 0, .0], hips: [2, 50, 4], spine: [0, 10, 4], chest: [0, 30, 8], aL: [.80, .40, -.40], fL: [.60, .70, -.40], hL: [.90, .20, -.40], aR: [.80, -.40, .30], fR: [.80, -.20, .50], hR: [.86, .0, .50] }],
      [.20, { root: [.0, -.06, .0], hips: [-4, 36, 0], chest: [-8, 14, 0], aL: [.20, .97, -.10], fL: [-.30, .94, .0], hL: [-.60, .30, -.70] }, 'l'],
      [.27, { root: [.06, -.10, .04], hips: [4, 20, -4], spine: [4, 0, -4], chest: [4, -10, -8], aL: [-.10, .80, .60], fL: [-.60, .60, .50], hL: [-.90, .10, .40] }, 'l'],
      [.35, { root: [.04, -.16, .10], kL: [.04, 0, .10], hips: [6, 30, 0], spine: [4, 4, 0], chest: [4, 8, 0], aL: [.30, .30, .90], fL: [.30, .30, .90], hL: [.30, .10, .94], aR: [.90, -.20, -.20], fR: [.90, .10, -.30], hR: [.80, .20, -.56] }, 'l'],
      [.50, { root: [.0, -.18, .08], hips: [4, 50, 0], chest: [2, 34, 4], aL: [.94, .26, .0], fL: [.94, .30, -.10], hL: [.96, .10, -.20] }, 'o'],
      [.70, { root: [.0, -.10, .02], hips: [2, 20, 0], chest: [2, 8, 0], aL: [.70, -.20, .60], fL: [.40, .20, .90], hL: [.30, .40, .86] }]]),
    // four with the two short woods, wrist and elbow only: out, back, over, and up from underneath; between them they hang under his arm
    'Nunchaku Flurry': ni(.86, [[.07, 'whoosh'], [.15, 'hit'], [.24, 'whoosh'], [.35, 'whoosh'], [.46, 'whoosh']], [
      [.08, { ...COIL, hips: [2, 0, 0], spine: [2, -6, 0], chest: [4, -20, 0], aL: [-.10, -.20, .96], fL: [-.86, .20, .40], hL: [-.60, .60, -.40], aR: [.70, .0, -.60], fR: [.60, .50, -.50], hR: [.60, .60, .10] }],
      [.15, { root: [.03, -.12, .14], kL: [0, 0, .14], hips: [4, 34, 0], spine: [4, 6, 0], chest: [4, 10, 0], aL: [.30, .0, .94], fL: [.36, .04, .92], hL: [.50, .0, .86] }, 'l'],
      [.205, { hips: [4, 44, 0], chest: [2, 26, 0], aL: [.70, .10, .70], fL: [.90, .20, .30], hL: [.90, .20, -.30] }, 'l'],
      [.26, { root: [.03, -.16, .18], hips: [6, 26, 0], chest: [6, 0, 0], aL: [.30, -.10, .94], fL: [.10, -.10, .98], hL: [-.40, -.06, .90] }, 'l'],
      [.32, { root: [.03, .0, .12], hips: [-4, 40, 0], spine: [-2, 8, 0], chest: [-6, 20, 0], aL: [.50, .80, .30], fL: [.20, .96, -.10], hL: [.0, .30, -.94] }, 'l'],
      [.375, { root: [.03, -.22, .22], kL: [0, 0, .20], hips: [14, 28, 0], spine: [8, 4, 0], chest: [12, 4, 0], aL: [.20, .0, .97], fL: [.06, -.30, .95], hL: [.0, -.40, .91] }, 'l'],
      [.43, { root: [.03, -.26, .20], hips: [16, 34, 0], chest: [12, 16, 0], aL: [.40, -.80, .20], fL: [.30, -.90, .20], hL: [.20, -.90, -.30] }, 'l'],
      [.49, { root: [.03, -.02, .22], hips: [-2, 18, 0], spine: [-2, 0, 0], chest: [-6, -8, 0], aL: [.10, .20, .97], fL: [.0, .60, .80], hL: [.0, .90, .40] }, 'l'],
      [.62, { root: [.02, -.04, .12], hips: [2, 24, 0], chest: [0, 12, 0], aL: [.60, -.50, .40], fL: [.0, .20, .97], hL: [.10, -.60, -.70] }]], { lag: .006 }),
    // a wheel in each hand, held out at arm's length like buckets, turned from the wrist until they burn
    'Art of the Fire Wheels': ni(1.10, [[.14, 'whoosh'], [.34, 'cast']], [
      [.17, { root: [.0, -.26, .0], kL: [.04, 0, -.14], kR: [.06, 0, .12], hips: [10, 34, 0], spine: [6, 8, 0], chest: [10, 14, 0], neck: O3, head: [6, -46, 0], aL: [.40, -.80, .40], fL: [-.50, -.20, .80], hL: [-.60, .40, .60], aR: [.40, -.80, .40], fR: [-.50, -.20, .80], hR: [.30, .60, .70] }],
      [.34, { root: [.04, .10, .0], kL: [.02, 0, -.20], kR: [.04, 0, .20], hips: [-4, 36, 0], spine: [-2, 8, 0], chest: [-6, 14, 0], neck: O3, head: [-4, -50, 0], aL: [.97, .20, .0], fL: [.90, .40, .10], hL: [.40, .10, .90], aR: [.97, .20, .0], fR: [.90, .40, .10], hR: [.40, .10, .90] }],
      [.48, { hips: [0, 36, 0], root: [.04, .04, .0], fL: [.94, .10, .30], hL: [.40, -.80, .30], fR: [.94, .10, .30], hR: [.40, .86, .30] }, 'l'],
      [.62, { hips: [2, 36, 0], root: [.04, .0, .0], fL: [.96, .0, -.10], hL: [.40, -.10, -.90], fR: [.96, .30, -.10], hR: [.40, .60, -.70] }, 'l'],
      [.76, { root: [.03, -.10, .0], hips: [4, 28, 0], chest: [2, 8, 0], aL: [.80, -.40, .40], fL: [.50, .0, .86], hL: [.20, .70, .60], aR: [.90, -.10, -.10], fR: [.80, .40, .20], hR: [.40, .60, .60] }, 'l']]),
    // lightning does not run straight: a jerk to the left, one to the right, and it has struck, point first
    'Thunder Step': ni(.80, [[.10, 'whoosh'], [.22, 'jump']], [
      [.15, { root: [.10, -.24, -.10], kL: [.06, 0, -.06], kR: [.0, 0, .04], hips: [14, 20, -14], spine: [6, 4, -4], chest: [6, 4, -6], aR: [.70, -.20, -.66], fR: [.60, .0, -.80], hR: [.30, .20, -.93], aL: [.60, -.60, .40], fL: [.30, -.50, .80] }],
      [.28, { root: [-.20, -.20, .20], kL: [-.10, .10, .20], kR: [.10, .10, -.10], hips: [26, 10, 20], spine: [4, 0, 6], chest: [2, -4, 8], aR: [.80, .10, -.60], fR: [.60, .10, -.80], hR: [.20, .10, -.97] }, 'l'],
      [.38, { root: [.22, -.22, .30], kL: [.20, .06, .10], kR: [-.10, .12, .40], hips: [28, 30, -18], spine: [4, 6, -4], chest: [2, 10, -6], aR: [.60, -.20, -.70] }, 'l'],
      [.47, { root: [.05, -.24, .46], kL: [0, 0, .10], kR: [-.04, 0, .98], hips: [16, 46, 0], spine: [6, 8, 0], chest: [8, 18, 0], aR: [.06, -.04, .99], fR: [.0, .0, .99], hR: [-.02, .02, .99], aL: [.70, -.30, -.60], fL: [.70, -.10, -.70] }, 'l'],
      [.60, { root: [.05, -.27, .48], chest: [9, 22, 0] }, 'o']], { full: true }),
    // the long flail is swung from low: he sits down into every round, the arm with the woods out like a crane's, the sword folded behind his back
    'Dragon Flail': ni(2.9, [[.14, 'whoosh'], [.28, 'cast']], [
      [.16, { ...LOW, hips: [16, 20, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: O3, head: [0, -16, 0], aL: [.10, -.60, .76], fL: [-.60, -.30, .70], hL: [-.80, .0, .50], aR: [.50, -.70, -.40], fR: [-.10, -.40, -.90], hR: [-.60, .60, -.50] }],
      [.36, { root: [.0, -.20, .0], hips: [10, 40, 6], spine: [4, 8, 4], chest: [4, 20, 6], head: [0, -50, 0], aL: [.97, .06, .10], fL: [.98, .10, .0], hL: [.99, .0, -.10] }],
      [.90, { root: [.04, -.40, .0], hips: [22, 40, 0], spine: [8, 8, 0], chest: [10, 20, 0], aL: [.94, -.30, .06], fL: [.95, -.26, .0], hL: [.97, -.16, -.10] }],
      [1.44, { root: [.0, .0, .0], kL: [.02, .04, -.16], kR: [.04, 0, .16], hips: [-4, 40, 8], spine: [-2, 8, 4], chest: [-6, 20, 8], aL: [.80, .60, .0], fL: [.80, .60, -.06], hL: [.96, .20, -.16] }],
      [1.98, { ...LOW, root: [.04, -.42, .0], hips: [24, 40, 0], spine: [8, 8, 0], chest: [12, 20, 0], aL: [.92, -.36, .06], fL: [.94, -.32, .0], hL: [.97, -.20, -.10] }],
      [2.40, { root: [.0, -.18, .0], hips: [8, 40, 4], chest: [2, 20, 4], aL: [.96, .20, .10], fL: [.96, .24, .0], hL: [.98, .10, -.10] }],
      [2.66, { root: [.0, -.20, .0], hips: [6, 20, 0], chest: [4, 4, 0], neck: O3, head: [-2, -20, 0], aL: [.70, -.40, .50], fL: [.40, -.10, .90], aR: [.80, -.30, -.40], fR: [.60, .30, -.60], hR: [.40, .50, -.40] }]], { slide: true }),
    // a fist before the mouth to make the flame narrow, a breath from the heels up, and he bends it all out through his hand
    'Art of the Inferno': ni(.86, [[.12, 'whoosh'], [.25, 'cast']], [
      [.15, { root: [-.04, .06, -.16], kL: [0, 0, -.10], kR: [.02, 0, -.04], hips: [-14, 30, 0], spine: [-10, 6, 0], chest: [-20, 14, 0], neck: [-4, 0, 0], head: [-12, -40, 0], aL: [.50, -.30, .70], fL: [-.50, .80, .20], hL: [-.20, .90, -.30], aR: [.80, -.40, .10], fR: [.80, -.20, .40], hR: [.70, .10, .60] }],
      [.25, { root: [.03, -.26, .20], kL: [0, 0, .20], kR: [.02, 0, -.06], hips: [20, 26, 0], spine: [12, 4, 0], chest: [18, 8, 0], neck: [4, 0, 0], head: [-30, -36, 0], aL: [.10, .10, .97], fL: [-.60, .50, .60], hL: [-.30, .60, .70], aR: [.80, -.10, -.50], fR: [.80, .10, -.56], hR: [.60, .20, -.76] }, 'l'],
      [.44, { root: [.03, -.30, .23], hips: [22, 26, 0], chest: [20, 4, 0], head: [-34, -30, 0] }, 'o'],
      [.60, { root: [.02, -.12, .10], hips: [6, 14, 0], spine: [2, 0, 0], chest: [6, 0, 0], neck: O3, head: [-6, -12, 0], aL: [.40, -.40, .80], fL: [.10, .10, .97], hL: [.10, .30, .94] }]]),
    // an archer without a bow: one finger out, the blade drawn back level beside the ear, everything on one line
    'Art of the Piercing Void': ni(.88, [[.12, 'whoosh'], [.25, 'cast']], [
      [.14, { ...COIL, hips: [2, 10, 0], spine: [2, 0, 0], chest: [0, -6, 0], aL: [.30, -.60, .60], fL: [-.40, .50, .70], hL: [-.20, .60, .70], aR: [.60, .0, .70], fR: [.10, .30, .94], hR: [.0, .10, .99] }],
      [.25, { ...LUNGE, root: [.02, -.20, .16], kR: [.02, 0, -.12], hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, -10, 0], aL: [.02, .04, .99], fL: [.0, .04, .99], hL: [.0, .0, .99], aR: [.60, .30, -.74], fR: [-.10, .30, .40], hR: [.06, .04, .99] }],
      [.44, { root: [.02, -.22, .12], chest: [0, -14, 0], aR: [.56, .34, -.78], hR: [.10, .02, .99] }, 'o'],
      [.62, { root: [.0, -.10, .04], kL: [0, 0, .10], hips: [2, 4, 0], chest: [2, -2, 0], aL: [.30, -.30, .90], fL: [.0, .20, .97], hL: [.0, .40, .90], aR: [.70, .30, -.60], fR: [.20, .84, .30], hR: [.10, .40, .90] }]]),
    // the sky for a moment, then the heel, straight and slantwise down, with all of him behind it
    'Lightning Kick': ni(1.04, [[.05, 'whoosh'], [.11, 'jump'], [.62, 'hit']], [
      [.11, { ...LOW, hips: [18, 20, 0], spine: [8, 4, 0], chest: [8, 6, 0], aR: [.70, -.60, -.30], fR: [.70, -.40, -.50], hR: [.50, .0, -.86], aL: [.50, -.80, .10], fL: [.20, -.70, .60] }],
      [.30, { root: [.04, .20, -.04], kL: [.02, .50, -.10], kR: [.02, .56, .40], hips: [6, 30, 0], spine: [2, 6, 0], chest: [0, 10, 0], aR: [.80, .50, -.20], fR: [.80, .60, -.20], hR: [.60, .70, -.40], aL: [.70, .50, .40], fL: [.60, .70, .40] }],
      [.42, { root: [.04, .16, .04], kL: [.02, .54, -.20], kR: [-.02, .24, 1.10], hips: [-24, 40, 0], spine: [-4, 6, 0], chest: [-2, 10, 0], aR: [.80, .40, -.50], fR: [.76, .50, -.50], hR: [.50, .40, -.80], aL: [.80, .30, -.40], fL: [.80, .40, -.40] }, 'l'],
      [.60, { root: [.04, .06, .06], kR: [-.02, .10, 1.10], hips: [-28, 42, 0] }],
      [.70, { root: [.06, -.38, .30], kL: [.04, 0, -.02], kR: [.0, 0, .80], hips: [20, 40, 0], spine: [8, 6, 0], chest: [10, 12, 0], aR: [.90, .10, -.30], fR: [.86, .20, -.40], hR: [.70, .10, -.70], aL: [.60, -.70, .30], fL: [.40, -.80, .40] }, 'l'],
      [.82, { root: [.06, -.41, .31] }, 'o']], { full: true }),
    // three signs, and he stands quite still between them: before the breast, before the brow, and flat on the wind; the fourth is the sword
    'Ninpo Trance': ni(1.46, [[.20, 'whoosh'], [.42, 'cast']], [
      [.22, { ...TALL, hips: [-2, 40, 0], spine: [0, 8, 0], chest: [6, 14, 0], neck: O3, head: [14, -60, 0], aL: [.70, -.60, .30], fL: [.40, -.10, .90], hL: [.20, .40, .90], aR: [.70, -.60, .30], fR: [.60, -.30, .70], hR: [.40, .10, .90] }],
      [.42, { hips: [-4, 40, 0], chest: [2, 14, 0], head: [10, -60, 0], aL: [.20, -.60, .76], fL: [-.60, .30, .74], hL: [-.10, .99, .10], aR: [.40, -.50, .76], fR: [-.20, .04, .97], hR: [.10, .97, .20] }],
      [.58, { chest: [4, 14, 0] }, 'o'],
      [.70, { root: [.04, .20, .02], hips: [-8, 40, 0], spine: [-4, 8, 0], chest: [-6, 14, 0], head: [2, -60, 0], aL: [.40, .30, .84], fL: [-.60, .74, .30], hL: [-.80, .40, .20], aR: [.60, .30, .74], fR: [.0, .80, .60], hR: [.30, .94, .10] }],
      [.86, { chest: [-8, 14, 0] }, 'o'],
      [.98, { root: [.04, -.04, .04], kL: [.02, 0, -.10], kR: [.02, 0, .10], hips: [6, 34, 0], spine: [4, 6, 0], chest: [8, 10, 0], neck: O3, head: [-4, -44, 0], aL: [.10, -.30, .94], fL: [-.80, -.10, .56], hL: [-.97, .0, .20], aR: [.50, -.40, .76], fR: [-.20, -.30, .90], hR: [-.90, .10, .40] }],
      [1.16, { root: [.0, -.20, .0], hips: [6, 20, 0], chest: [4, 0, 0], neck: O3, head: [-8, -16, 0], aR: [.90, .30, .10], fR: [.90, .40, .0], hR: [.80, .56, .20], aL: [.60, -.40, .60], fL: [.30, -.10, .94] }]], { full: true }),
    // the dragon's own shape: low and long on one leg, the blade level over his crown with the point at them, the claw held out beneath it
    'True Dragon Technique': ni(1.24, [[.16, 'whoosh'], [.32, 'cast']], [
      [.17, { root: [.02, -.10, .10], kL: [0, 0, .04], kR: O3, hips: [14, 30, 0], spine: [6, 6, 0], chest: [8, 16, 0], aR: [.40, -.70, .60], fR: [.20, -.70, .66], hR: [.10, -.36, .93], aL: [.60, -.30, -.30], fL: [.40, .30, .80] }],
      [.33, { root: [-.08, -.46, -.26], kL: [.04, 0, .40], kR: [.10, 0, -.10], hips: [-4, 10, 0], spine: [0, 0, 0], chest: [0, -4, 0], neck: O3, head: [0, -6, 0], aR: [.50, .80, -.30], fR: [-.10, .80, .50], hR: [-.04, .04, .99], aL: [.10, .06, .98], fL: [.0, .24, .96], hL: [.40, .80, .40] }],
      [.80, { root: [-.08, -.50, -.28], hips: [-6, 10, 0], chest: [-2, -8, 0], hR: [.0, -.06, .99], aL: [.10, .16, .97] }, 'o']], { full: true }),
  },
};
