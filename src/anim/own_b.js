// What the other ten classes do that nobody else does: their own stance, walk, blows, guard, hurt and fall. Merged last into HEROES (heroes.js).
// Channels: rig.js. cut, reel, fall: cuts.js. `clip(dur, ev, keys, o)` writes one by hand.
import { cut, reel, fall, clip } from './cuts.js';

const O3 = [0, 0, 0], ARMS = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], LIMB = /^([afh][LR]|arms|fores|hands)$/;
/** Where an arm points when it was written for a straight back and the back is bent forward by p degrees. */
const tip = (p, v) => { const a = p * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c + v[2] * s, v[2] * c - v[1] * s]; }, bent = (p, S) => Object.fromEntries(Object.entries(S).map(([k, v]) => [k, LIMB.test(k) ? tip(p, v) : v]));
/** The way home: every joint back to how this body stands, so that no blow ends in a statue. */
const home = (S) => ({ chest: O3, spine: O3, hips: O3, neck: O3, head: O3, root: O3, kL: O3, kR: O3, ...Object.fromEntries(ARMS.map((k) => [k, S[k]])) });
/** A deed by hand that sets out from the stance (fade: how long the first pose takes) and goes back to it by its end. P: how far this back is bent as it stands; then all arms are written for a straight one. */
const deed = (S, P) => (dur, ev, keys, o = {}) => { const at = {}, K = P === undefined ? keys : keys.map(([t, v, e]) => { let p = P; for (const c of ['hips', 'spine', 'chest']) p += (at[c] = v[c]?.[0] ?? at[c] ?? 0); return [t, bent(p, v), e]; }); return clip(dur, ev, o.hold ? K : [...K, [dur, home(S)]], { fade: .1, out: .14, ...o }); };
/** A turn on the heel out of a recording, quicker than cut() lets a body spin: from a, struck at h, let go at b. */
const whirl = (mo, a, h, b, rate, back, o = {}) => { const at = Math.round((h - a) / rate * 1000) / 1000, end = Math.round((at + (b - h) / back) * 1000) / 1000; return { parts: [{ mo, from: a, rate, t0: 0, t1: at }, { mo, from: h, rate: back, t0: at, t1: end, same: true }], dur: end, ev: [[Math.max(.02, at - .1), 'whoosh'], [at, 'hit']], out: .16, fade: .06, ...o }; };

// ---- ranger: side on to what she hunts, bow low and ahead of her, weight on the back foot; everything she does goes along one line, from the back heel to the arrowhead
const RA = { aL: [.62, -.72, .30], fL: [.30, -.30, .90], hL: [-.22, .92, .32], aR: [.36, -.90, -.10], fR: [.10, -.50, .86], hR: [0, .80, .60] }, ra = deed(RA);
const HOOK = { fingR: [0, 0, 62], tipR: [0, 0, 74] }, OPEN = { fingR: [0, 0, 6], tipR: [0, 0, 6] };
const ranger = {
  stance: { ...RA, hips: [0, -34, 0], kL: [0, 0, .20], kR: [.02, 0, -.20], root: [0, -.05, -.03] },
  gait: { walk: 2.2, crouch: .04, armSwing: .14 },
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
      [.10, { hips: [-2, -14, 0], spine: [-4, -10, 0], chest: [4, -20, 0], neck: [6, 14, 0], head: [6, 30, -6], root: [0, -.14, -.16], kL: [0, 0, .04], kR: [.02, 0, -.06], aL: [.94, -.20, .26], fL: [.78, .20, .58], hL: [.60, .79, .08], aR: [.10, -.66, .74], fR: [-.80, .10, .60], hR: [0, .98, -.1] }, 'o'],
      [.28, { chest: [8, -18, 0], root: [0, -.17, -.19], hL: [.56, .83, .02], aL: [.94, -.24, .26] }]]),
    // the shoulder goes, then the rest of her after it
    hurt: ra(.50, [], [
      [.07, { hips: [0, -14, 0], spine: [-6, -10, 8], chest: [-12, -34, 10], neck: [-8, 10, 0], head: [-14, 20, 14], root: [0, -.04, -.10], kL: O3, kR: [.03, 0, -.10], aR: [.80, -.30, -.50], fR: [.60, .30, -.60], hR: [.1, .9, .4], aL: [.80, -.40, .30], fL: [.60, .20, .70], hL: [.30, .80, .50], ...OPEN }, 'o'],
      [.22, { hips: [8, -6, 0], spine: [12, 4, 0], chest: [20, 6, 0], neck: [6, 4, 0], head: [10, 8, 0], root: [0, -.16, -.10], kR: [.03, 0, -.08], aR: [.20, -.50, .84], fR: [-.90, .40, .20], hR: [.3, .9, .1], aL: [.56, -.80, .10], fL: [.30, -.60, .70], hL: [.30, .60, .70] }]]),
    // or it takes her in the middle: she folds, the foot of the bow finds the ground and holds her, and the eyes come up before the back does
    hurt2: ra(.52, [], [
      [.08, { hips: [16, 10, 0], spine: [16, 6, 0], chest: [18, 8, -6], neck: [4, 0, 0], head: [14, 0, -8], root: [0, -.14, -.20], kL: [0, 0, -.10], kR: [.02, .04, -.14], aR: [.20, -.84, .50], fR: [-.94, -.10, .30], hR: [0, .95, .3], aL: [.60, -.40, .70], fL: [.30, -.40, .86], hL: [.10, .90, -.42], ...OPEN }, 'o'],
      [.24, { hips: [18, 6, 0], spine: [16, 2, 0], chest: [16, 0, -2], head: [-26, 0, -4], root: [0, -.24, -.20], kR: [.03, 0, -.18], aL: [.56, -.50, .66], fL: [.26, -.50, .82], hL: [.06, .88, -.46] }]]),
    // struck from behind she is thrown a long step forward and catches it like a runner at the tape; from the bow's side she gives with the bow arm; from the other she spins on the front foot and looks at them past the string
    hurtB: ra(.48, [], [
      [.07, { hips: [-6, 8, 0], spine: [-12, 4, 0], chest: [-20, 8, 0], neck: [-6, 0, 0], head: [-18, -4, 0], root: [0, -.05, .20], kL: O3, kR: [0, .08, .44], aL: [.88, -.10, -.46], fL: [.80, -.10, .20], hL: [.30, .92, -.10], aR: [.84, -.20, -.50], fR: [.70, .30, -.40], hR: [.1, .9, .3], ...OPEN }, 'o'],
      [.22, { hips: [12, 4, 0], spine: [12, 0, 0], chest: [16, 0, 0], neck: O3, head: [-18, 0, 0], root: [0, -.20, .26], kR: [0, 0, .46], aL: [.66, -.50, .56], fL: [.40, -.30, .86], aR: [.40, -.80, .40], fR: [.10, -.60, .80] }]]),
    hurtL: ra(.46, [], [
      [.07, { hips: [0, 14, 6], spine: [4, 12, 10], chest: [6, 30, 16], neck: [0, -6, 6], head: [6, -14, 12], root: [-.16, -.06, -.04], kL: [-.10, 0, 0], kR: [.14, 0, 0], aL: [.30, -.70, -.60], fL: [.40, -.50, .50], hL: [.10, .96, .20], aR: [.80, -.30, .50], fR: [.50, .20, .80], hR: [.1, .9, .3] }, 'o'],
      [.21, { hips: [4, 4, 2], spine: [6, 2, 4], chest: [8, 8, 4], head: [0, 4, 2], root: [-.18, -.15, -.04], aL: [.60, -.70, .30], fL: [.34, -.30, .86] }]]),
    hurtR: ra(.50, [], [
      [.08, { hips: [0, -30, -6], spine: [2, -14, -8], chest: [0, -34, -12], neck: [0, 16, -4], head: [2, 44, -8], root: [.16, -.04, -.04], kL: [.12, 0, .04], kR: [-.06, .05, .10], aL: [.94, -.24, .10], fL: [.92, .0, .38], hL: [.66, .75, 0], aR: [.10, -.80, .60], fR: [-.70, -.20, .60], hR: [0, .9, .4] }, 'o'],
      [.24, { hips: [4, -10, -2], chest: [6, -14, -4], neck: [0, 8, 0], head: [0, 24, 0], root: [.16, -.14, -.05], kR: [-.04, 0, .10], aL: [.76, -.50, .36], fL: [.50, -.20, .80] }]]),
    // the blow turns her about; the hip goes down first, then the shoulder, and she lies on the side with the bow under her
    die: fall('~magic/react-death-right', .1, 3.2, 1.75, { keys: [[0, { neck: O3 }], [.18, { chest: [-10, -46, 6], head: [-16, -20, 10] }], [.5, { chest: [6, -20, 4], head: [6, -10, 8] }], [.9, { chest: [16, 0, 0], head: [20, 0, 6] }], [1.2, { kL: [.34, -.02, -.44], kR: [-.52, -.02, .56] }]], late: { kL: 1.0, kR: 1.05 } }),
  },
};

// ---- gunner: a man who has done this before breakfast: hip cocked, chest back, one muzzle at the sky and the other already on you; the kick goes through him down to the back heel
const GU = { aR: [.60, -.80, .04], fR: [.08, .46, .88], hR: [.10, .88, .46], aL: [.40, -.88, -.06], fL: [.04, -.30, .95], hL: [.04, -.12, .99] }, gu = deed(GU);
const gunner = {
  stance: { ...GU, hips: [-2, -14, -5], spine: [-2, 4, 4], chest: [-4, 10, 2], head: [2, 4, 0], kL: [.05, 0, .14], kR: [.05, 0, -.08], root: [-.05, -.03, -.03] },
  runPose: { aR: [.46, -.80, -.20], fR: [.16, -.36, .90], hR: [.05, -.30, .95], aL: [.46, -.80, -.20], fL: [.16, -.36, .90], hL: [.05, -.30, .95] },
  gait: { walk: 2.2, lean: 0, bob: 1.3, twist: 1.9, sway: .7, armSwing: .22 },
  moves: { idle: ['bow/unarmed-idle1'], walk: { f: 'axe/unarmed-walk-forward', b: 'bow/walk-back', l: 'bow/walk-left', r: 'bow/walk-right' }, keep: { hips: [.8, .3, 0], spine: [.6, .3, 0], chest: [.6, .7, 0], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], arms: 1, fores: 1, hands: 1 } },
  clips: {
    // the right one comes down out of the sky, speaks, and climbs back
    swing1: gu(.48, [[.14, 'cast']], [
      [.075, { hips: [0, -6, 0], spine: [0, -5, 0], chest: [2, -16, 0], neck: [0, 6, 0], head: [2, 18, 0], root: [.02, -.05, -.05], kL: O3, kR: O3, aR: [.40, -.40, .82], fR: [0, .66, .75], hR: [0, .80, .60], aL: [.44, -.84, -.24], fL: [.20, -.50, .84], hL: [.10, -.60, .80] }],
      [.145, { hips: [3, 16, 0], spine: [3, 10, 0], chest: [8, 18, 0], neck: [0, -4, 0], head: [2, -28, 0], root: [.06, -.09, .12], aR: [.05, .02, .99], fR: [-.04, .03, .99], hR: [0, .02, 1] }, 'i'],
      [.20, { hips: [-5, -2, 0], spine: [-8, -4, 0], chest: [-12, -20, -5], neck: [4, 4, 0], head: [10, 14, 0], root: [.02, -.13, -.13], kR: [0, 0, -.10], aR: [.22, .22, .94], fR: [.05, .66, .74], hR: [.05, .92, .38], aL: [.56, -.80, -.30], fL: [.30, -.40, .84], hL: [.20, -.50, .84] }, 'o'],
      [.30, { hips: [0, 6, 0], chest: [2, 4, 0], head: [2, -8, 0], root: [.05, -.07, .02], kR: [0, 0, -.06], aR: [.14, -.10, .98], fR: [0, .20, .97], hR: [0, .32, .94] }]]),
    // side on, like a duel at dawn: left arm one long line, the other gun at his heart
    swing2: gu(.50, [[.15, 'cast']], [
      [.08, { hips: [0, 2, 4], spine: [0, 0, 0], chest: [4, 12, 0], neck: [0, -2, 0], head: [2, -12, 0], root: [0, -.03, -.06], kL: [-.04, 0, .06], kR: [-.02, 0, -.06], aL: [.80, -.40, .40], fL: [.50, .70, .50], hL: [.30, .90, .20], aR: [.50, -.84, .10], fR: [-.60, .76, .30], hR: [-.10, .98, .10] }],
      [.15, { hips: [0, -30, 4], spine: [0, -18, 0], chest: [2, -28, 0], neck: [0, 22, 0], head: [2, 38, 0], root: [0, -.02, .07], aL: [.98, .0, .18], fL: [.98, .0, .16], hL: [.99, .0, .14] }, 'i'],
      [.205, { hips: [-4, -24, 0], spine: [-6, -12, 0], chest: [-8, -12, -8], neck: [0, 14, 0], head: [6, 24, 4], root: [-.02, -.09, -.15], kR: [-.02, 0, -.16], aL: [.92, .34, .20], fL: [.80, .60, .10], hL: [.62, .78, -.05], aR: [.56, -.80, -.20], fR: [-.50, .80, .30], hR: [-.10, .98, -.10] }, 'o'],
      [.33, { hips: [0, -26, 2], spine: [0, -14, 0], chest: [0, -22, 0], head: [2, 30, 0], root: [-.01, -.02, -.02], kR: [-.02, 0, -.10], aL: [.94, -.06, .34], fL: [.86, .16, .48], hL: [.80, .24, .54] }]]),
    // both at once, from the hip; it throws his arms over his head and him half a step back
    swing3: gu(.66, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { hips: [4, 6, 5], spine: [6, 0, -4], chest: [14, 0, -2], neck: [-4, 0, 0], head: [-8, 0, 0], root: [.05, -.16, -.04], kL: [.02, 0, 0], kR: [.02, 0, 0], arms: [.56, -.66, -.50], fores: [.10, .10, .99], hands: [.05, .30, .95] }],
      [.175, { hips: [6, 8, 5], spine: [4, 0, -4], chest: [8, 0, -2], head: [-6, 0, 0], root: [.05, -.24, .14], kL: [.03, 0, .16], kR: [.04, 0, -.04], arms: [.22, -.62, .74], fores: [-.04, .02, .99], hands: [0, .03, 1] }, 'i'],
      [.24, { hips: [-6, 4, 5], spine: [-10, 0, -4], chest: [-16, 0, -2], neck: [6, 0, 0], head: [10, 0, 0], root: [.04, -.12, -.14], kL: [.03, 0, .10], kR: [.04, 0, -.20], arms: [.62, .52, .54], fores: [.30, .92, .10], hands: [.22, .90, -.30] }, 'o'],
      [.40, { hips: [0, 0, 5], spine: [2, 0, -2], chest: [8, 0, 0], neck: O3, head: [-4, 0, 0], root: [.05, -.14, -.12], kL: [.03, 0, .02], kR: [.04, 0, -.18], arms: [.56, -.40, .60], fores: [.16, .60, .78], hands: [.12, .74, .60] }]]),
    // the off gun goes under the wrist that aims: feet planted, both arms one bar of iron
    cast: gu(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [2, 6, 5], spine: [2, 0, -4], chest: [6, -6, -2], neck: O3, head: [4, 0, 0], root: [.05, -.14, -.02], kL: [.06, 0, .06], kR: [.06, 0, -.08], aR: [.50, -.60, .60], fR: [.10, .44, .88], hR: [.10, .80, .58], aL: [.36, -.62, .70], fL: [-.40, .40, .82], hL: [-.60, .60, .50] }],
      [.22, { hips: [4, 10, 5], spine: [4, 4, -4], chest: [10, 0, -2], head: [2, -8, 4], root: [.05, -.22, .08], kL: [.06, 0, .12], kR: [.06, 0, -.10], aR: [.10, -.22, .97], fR: [.0, .0, .99], hR: [-.02, .04, 1], aL: [.16, -.40, .90], fL: [-.42, .10, .90], hL: [-.84, .30, .44] }, 'i'],
      [.29, { hips: [0, 8, 5], spine: [-2, 2, -4], chest: [-2, -4, -2], head: [6, -4, 4], root: [.05, -.20, -.04], aR: [.16, -.10, .97], fR: [.02, .16, .98], hR: [0, .40, .92], aL: [.18, -.30, .93], fL: [-.40, .40, .82], hL: [-.80, .50, .30] }, 'o'],
      [.44, { chest: [8, 0, 0], root: [.05, -.16, .02], aR: [.14, -.26, .95], fR: [.0, .04, .99], hR: [-.03, .16, .98], aL: [.14, -.40, .90], fL: [-.30, .06, .94], hL: [-.60, .20, .70] }]]),
    // under-arm, from the belt, while the other gun keeps them honest
    throw: gu(.54, [[.08, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [4, 16, 4], spine: [6, 10, 0], chest: [12, 18, 0], neck: O3, head: [-4, -24, 0], root: [.02, -.12, -.06], kL: O3, kR: O3, aL: [.52, -.66, -.60], fL: [.30, -.70, -.60], hL: [.20, .20, -.96], aR: [.30, -.70, .60], fR: [-.05, .10, .99], hR: [0, .06, 1] }],
      [.21, { hips: [0, -18, 4], spine: [-2, -10, 0], chest: [-6, -20, 0], head: [2, 26, 0], root: [.04, -.06, .10], kL: [.02, 0, .04], kR: [.02, 0, .16], aL: [.46, .02, .88], fL: [.36, .40, .84], hL: [.20, .80, .50], aR: [.44, -.80, .10], fR: [.10, .20, .97], hR: [.05, .20, .97] }, 'i'],
      [.33, { chest: [-8, -26, 0], root: [.04, -.05, .08], kR: [.02, 0, .14], aL: [.66, .30, .68], fL: [.50, .74, .44], hL: [.30, .92, -.10] }, 'o']]),
    // barrels crossed under the chin
    guard: gu(.44, [], [
      [.09, { hips: [4, 2, 5], spine: [6, 0, -4], chest: [12, -4, -2], neck: O3, head: [4, 0, 0], root: [.04, -.16, -.10], kL: O3, kR: [.02, 0, -.08], arms: [.34, -.70, .62], fores: [-.80, .10, .58], hands: [-.80, .50, .30] }, 'o'],
      [.27, { chest: [16, -2, -2], root: [.04, -.19, -.13], arms: [.34, -.74, .58], fores: [-.78, .06, .62] }]]),
    // it lands; he folds an inch, spits, and stands up straighter than before
    hurt: gu(.52, [], [
      [.07, { hips: [6, 6, 5], spine: [10, 6, -4], chest: [18, 20, -10], neck: [4, 0, 0], head: [10, -14, -8], root: [.02, -.10, -.10], kL: O3, kR: [.03, 0, -.12], aR: [.30, -.80, .50], fR: [-.70, -.10, .70], hR: [-.50, -.50, .70], aL: [.70, -.60, -.40], fL: [.60, -.30, .50], hL: [.50, -.60, .50] }, 'o'],
      [.20, { spine: [12, 2, -2], chest: [20, 10, -6], head: [14, -6, 0], root: [.02, -.16, -.12] }],
      [.36, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], neck: O3, head: [-8, 0, 0], root: [0, .01, -.04], aR: [.40, -.80, .30], fR: [.06, .30, .94], hR: [.06, .40, .90], aL: [.46, -.86, -.10], fL: [.10, -.40, .90], hL: [.06, -.50, .86] }]]),
    hurt2: reel('bow/react-small-from-front', .04, .80, 1.45),
    // in the back: the hat goes forward, both guns go out like a man on ice, two quick steps and he has turned it into a swagger
    hurtB: gu(.52, [], [
      [.07, { hips: [6, 0, 5], spine: [-6, 0, -4], chest: [-16, 0, 0], neck: [6, 0, 0], head: [22, 0, 0], root: [.02, -.04, .18], kL: [0, .06, .30], kR: O3, arms: [.90, -.24, .20], fores: [.86, .30, .20], hands: [.70, .60, .30] }, 'o'],
      [.22, { hips: [8, 6, 0], spine: [6, 0, 0], chest: [10, 6, 0], head: [-4, -4, 0], root: [.02, -.15, .26], kL: [0, 0, .36], kR: [0, .04, .20], arms: [.70, -.66, .10], fores: [.40, .10, .90], hands: [.20, .30, .92] }],
      [.36, { hips: [-2, 0, 0], chest: [-4, 0, 0], head: [2, 0, 0], root: [.02, -.03, .10], kL: [0, 0, .16], kR: O3 }]]),
    // on the left: the gun arm on that side drops dead for a moment, the other one already points there
    hurtL: gu(.50, [], [
      [.07, { hips: [2, 16, 8], spine: [4, 10, 8], chest: [8, 34, 14], neck: O3, head: [6, -10, 14], root: [-.12, -.08, -.04], kL: O3, kR: [.12, 0, 0], aL: [.40, -.90, -.20], fL: [.20, -.96, .10], hL: [.10, -.98, .10], aR: [.10, -.40, .90], fR: [-.70, .10, .70], hR: [-.80, .10, .60] }, 'o'],
      [.24, { hips: [2, 8, 4], chest: [6, 20, 6], head: [4, 10, 4], root: [-.12, -.13, -.05], aR: [-.10, -.20, .97], fR: [-.60, .06, .80], hR: [-.74, .04, .66] }]]),
    // on the right: he is turned right round his hip, elbow in to the ribs, the muzzle comes up beside the ear
    hurtR: gu(.48, [], [
      [.07, { hips: [0, -20, -4], spine: [4, -12, -10], chest: [10, -28, -18], neck: O3, head: [8, 16, -12], root: [.14, -.10, -.06], kL: [.10, 0, 0], kR: O3, aR: [.14, -.98, .10], fR: [.10, .90, .40], hR: [.10, .98, -.10], aL: [.94, -.20, .20], fL: [.90, -.10, .40], hL: [.80, .10, .60] }, 'o'],
      [.22, { hips: [0, -8, 0], spine: [2, -4, -4], chest: [6, -10, -6], head: [2, 8, -2], root: [.12, -.12, -.05], aL: [.60, -.76, .20], fL: [.40, -.20, .90] }]]),
    // shot: every bullet turns him a little; he bends back over his own heels and goes down on his back, one arm wide
    die: fall('dead/death', .1, 2.9, 1.5, { keys: [[.9, { aL: [.90, -.10, .30], fL: [.90, 0, .30] }], [1.5, { aL: [.96, .10, .10], fL: [.98, .05, .10] }]] }),
  },
};

// ---- wizard: an old man and his third leg: the staff stands on the floor and he goes round it; slow to set out, sure when he arrives, the open book always kept safe on the other side
const WI = bent(14, { aR: [.46, -.58, .67], fR: [.22, .06, .97], hR: [.10, .99, .10], aL: [.70, -.71, -.02], fL: [.60, -.22, .77], hL: [0, .5, .8] }), wi = deed(WI, 14);
const wizard = {
  stance: { ...WI, hips: [0, -6, 0], spine: [6, 0, 0], chest: [8, 6, 0], neck: [8, 0, 0], head: [-8, 2, 0], kL: [-.02, 0, .04], kR: [-.01, 0, -.08], root: [-.03, -.02, 0] },
  runPose: { aR: [.50, -.84, -.10], fR: [.20, -.34, .92], hR: [.24, .50, -.83], aL: [.54, -.80, .26], fL: [.16, .10, .98] },
  gait: { walk: 2.3, lean: 6, runLean: 16, twist: .6, bob: 1.1, weave: .07, armSwing: .24, crouch: .03, cane: -.26 },
  moves: { idle: ['magic/idle'], walk: { f: 'sword/walk', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, over: { walk: 'axe/unarmed-walk-forward' }, keep: { hips: [.7, .3, 0], spine: [.7, .6, .2], chest: [.7, .7, .3], neck: [.7, .7, .4], head: [.4, .5, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.9, .9, .8] }, rest: .7 },
  clips: {
    // the staff goes level under the arm and he leans his whole age behind it
    swing1: wi(.56, [[.10, 'whoosh'], [.21, 'cast']], [
      [.12, { hips: [0, -12, 0], spine: [0, -10, 0], chest: [-4, -24, 0], neck: [0, 12, 0], head: [4, 20, 0], root: [-.02, -.05, -.10], kL: [0, 0, .04], kR: O3, aR: [.60, -.58, -.44], fR: [.24, .06, .96], hR: [.04, .56, .83], aL: [.30, -.70, .60], fL: [-.30, .30, .90], hL: [0, .5, .8] }],
      [.215, { hips: [4, 12, 0], spine: [6, 8, 0], chest: [10, 16, 0], neck: [-4, -8, 0], head: [-8, -18, 0], root: [.01, -.15, .18], kL: [.02, 0, .30], kR: [0, .02, -.10], aR: [.40, -.34, .85], fR: [.10, -.06, .99], hR: [.02, .08, .99], aL: [.56, -.74, -.10], fL: [.10, .16, .98] }, 'i'],
      [.31, { chest: [12, 22, 0], spine: [6, 10, 0], root: [.01, -.16, .19], hR: [0, .02, 1] }, 'o'],
      [.42, { hips: [2, 6, 0], spine: [6, 4, 0], chest: [8, 10, 0], head: [-6, -8, 0], root: [0, -.08, .10], kL: [.01, 0, .20], kR: [0, 0, -.02], aR: [.44, -.56, .70], fR: [.14, .06, .99], hR: [.14, .72, .68] }]]),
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
      [.25, { hips: [4, 8, 0], spine: [6, 8, 0], chest: [10, 16, 0], neck: O3, head: [-6, -12, 0], root: [0, -.10, .12], kL: [.02, 0, .20], kR: [0, 0, -.06], aR: [.50, .10, .86], fR: [.30, .20, .93], hR: [.20, .56, .80], aL: [.60, -.72, .10], fL: [.20, .20, .96] }, 'i'],
      [.40, { chest: [8, 20, 0], root: [0, -.09, .12], aR: [.54, -.04, .84], fR: [.32, .16, .93], hR: [.24, .72, .65] }, 'o']]),
    // the iron shoe of the staff is flicked up off the ground at them, as an old man deals with dogs
    throw: wi(.54, [[.08, 'whoosh'], [.20, 'throw']], [
      [.11, { hips: [2, -10, 0], spine: [4, -6, 0], chest: [4, -18, 0], neck: [0, 8, 0], head: [-2, 16, 0], root: [-.02, -.08, -.10], kL: [0, .02, .04], kR: O3, aR: [.60, -.70, -.34], fR: [.40, -.30, .86], hR: [.24, .86, .44], aL: [.60, -.60, .50], fL: [.40, .20, .90], hL: [0, .5, .8] }],
      [.205, { hips: [-6, 10, 0], spine: [-8, 6, 0], chest: [-12, 14, 0], neck: O3, head: [8, -12, 0], root: [.01, -.04, .10], kL: [.02, 0, .20], kR: [0, .03, -.06], aR: [.36, -.50, .79], fR: [.10, .20, .97], hR: [.10, .24, -.96], aL: [.84, -.40, -.20], fL: [.70, .20, .60] }, 'i'],
      [.31, { chest: [-16, 20, 0], root: [.01, -.02, .08], aR: [.40, -.34, .85], fR: [.10, .40, .91], hR: [.10, -.10, -.98] }, 'o']]),
    // the staff upright before him, the book held flat out as a ward
    guard: wi(.46, [], [
      [.10, { hips: [-2, 8, 0], spine: [-4, 6, 0], chest: [-4, 12, 0], neck: [2, 0, 0], head: [4, -14, 0], root: [-.01, -.10, -.12], kL: O3, kR: [0, 0, -.10], aL: [.26, -.10, .96], fL: [-.10, .16, .98], hL: [0, .5, .8], aR: [.84, -.40, .36], fR: [.62, .16, .77], hR: [.42, .90, .10] }, 'o'],
      [.29, { chest: [-2, 14, 0], root: [-.01, -.13, -.15], aL: [.26, -.14, .95] }]]),
    // the blow bends him and the staff holds him up
    hurt: wi(.56, [], [
      [.08, { hips: [6, -6, 0], spine: [12, -6, 0], chest: [20, -10, 8], neck: [4, 0, 0], head: [12, 6, 6], root: [-.06, -.12, -.10], kL: O3, kR: [0, 0, -.08], aR: [.40, -.36, .84], fR: [.10, .20, .97], hR: [-.10, .98, .16], aL: [.80, -.44, .40], fL: [.70, .10, .70], hL: [0, .5, .8] }, 'o'],
      [.26, { spine: [14, -4, 0], chest: [26, -6, 4], head: [14, 4, 4], root: [-.08, -.19, -.08], aR: [.36, -.24, .90], fR: [.10, .26, .96], hR: [-.14, .97, .20] }]]),
    hurt2: reel('magic/react-small-from-front', .04, .85, 1.45),
    // from behind: he falls on to his staff and it takes him, bent over the top of it like washing
    hurtB: wi(.60, [], [
      [.08, { hips: [4, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], neck: [8, 0, 0], head: [18, 0, 0], root: [0, -.05, .14], kL: O3, kR: O3, aR: [.24, -.10, .96], fR: [.10, .30, .95], hR: [.02, .98, .20], aL: [.90, -.20, -.40], fL: [.80, .20, .30], hL: [0, .5, .8] }, 'o'],
      [.26, { hips: [14, 0, 0], spine: [16, 0, 0], chest: [24, 0, 0], head: [6, 0, 0], root: [0, -.20, .18], kR: [0, .02, .20], aR: [.20, .10, .97], fR: [0, .40, .92], hR: [0, .97, -.24], aL: [.60, -.70, .40], fL: [.40, .10, .90] }]]),
    // from the side of the book: it is clutched in under the beard, and he goes round the staff like a door on its post
    hurtL: wi(.56, [], [
      [.08, { hips: [2, 12, 4], spine: [8, 10, 8], chest: [14, 24, 12], neck: O3, head: [12, -10, 12], root: [-.14, -.09, -.03], kL: [-.06, 0, 0], kR: [.10, 0, 0], aL: [.20, -.98, .06], fL: [-.60, -.24, .76], hL: [-.3, .5, .8], aR: [.70, -.30, .60], fR: [.40, .20, .90], hR: [.30, .94, .10] }, 'o'],
      [.26, { chest: [18, 14, 6], root: [-.16, -.16, -.03], hR: [.34, .92, .14] }]]),
    // from the side of the staff: one foot off the floor, the whole old man hanging from the wood by one hand
    hurtR: wi(.58, [], [
      [.08, { hips: [0, -12, -8], spine: [2, -8, -8], chest: [4, -18, -14], neck: O3, head: [0, 14, -14], root: [.16, -.06, -.02], kL: [.10, 0, .04], kR: [.06, .16, 0], aR: [.86, -.10, .50], fR: [.80, .20, .56], hR: [.36, .93, 0], aL: [.90, .10, .30], fL: [.80, .50, .30], hL: [0, .5, .8] }, 'o'],
      [.25, { hips: [2, -6, -3], chest: [10, -8, -6], head: [4, 6, -6], root: [.12, -.14, -.02], kR: [.02, 0, 0], aL: [.70, -.60, .30], fL: [.50, .10, .86] }]]),
    // he goes down as old men do: one knee, a hand on the wood, a while to think about it, and over
    die: fall('magic/react-death-forward', .1, 3.5, 2.0, { keys: [[.1, { aR: [.40, -.40, .82], fR: [.10, .50, .86], hR: [-.05, .99, .10] }], [.55, { aR: [.34, .10, .94], fR: [.05, .70, .70], hR: [-.04, .99, .14] }], [.85, { aR: [.36, .30, .88], fR: [.10, .60, .78], hR: [-.10, .90, .40] }], [1.25, { aR: [.50, .30, .80], fR: [.30, .10, .94], hR: [.1, .2, .97] }]] }),
  },
};

// ---- necromancer: a comma in a coat: the neck comes first, elbows in, feet together, the skull always near his mouth. Nothing about him is quick except the last inch of the wand
const NE = bent(40, { aR: [.28, -.90, -.34], fR: [-.06, .04, .99], hR: [-.04, .16, .98], aL: [.66, -.74, .10], fL: [.50, -.02, .87], hL: [0, .5, .8] }), ne = deed(NE, 40);
const necromancer = {
  stance: { ...NE, hips: [8, -8, 0], spine: [14, -2, 0], chest: [18, -4, 0], neck: [26, 2, 0], head: [-34, 8, 0], kL: [-.02, 0, .05], kR: [-.01, 0, -.06], root: [0, -.12, -.05] },
  runPose: { ...bent(44, { aR: [.36, -.80, -.48], fR: [.10, -.30, .95], hR: [.04, -.20, .98], aL: [.66, -.74, .20], fL: [.44, -.10, .90] }), neck: [6, 0, 0] },
  gait: { walk: 1.5, runAt: 4.2, lean: 2, runLean: 12, twist: .35, bob: .5, weave: .03, armSwing: .09, crouch: .10, breath: 1.2, step: .92 },
  moves: { idle: ['dead/idle', 'magic/idle3'], walk: { f: 'bow/walk-forward', b: 'axe/unarmed-walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, low: .55, keep: { hips: [.8, .8, .3], spine: [.8, .9, .7], chest: [.8, .9, .7], neck: [.8, .9, .8], head: [.6, .8, .7], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.9, .95, .9], right: [.9, .95, .8] }, add: {}, rest: .7 },
  clips: {
    // the wand is drawn back slowly, slowly; then it is simply in you
    swing1: ne(.62, [[.17, 'whoosh'], [.26, 'cast']], [
      [.10, { hips: [0, -8, 0], spine: [2, -8, 0], chest: [2, -14, 0], neck: [0, 6, 0], head: [0, 10, 0], root: [0, -.03, -.04], kL: O3, kR: O3, aR: [.40, -.80, -.44], fR: [-.04, .10, .99], hR: [0, .10, .99], aL: [.60, -.70, .40], fL: [.40, .0, .92], hL: [0, .5, .8] }],
      [.21, { hips: [0, -16, 0], spine: [2, -12, 0], chest: [4, -26, 0], neck: [2, 14, 0], head: [2, 22, 0], root: [0, -.06, -.10], aR: [.46, -.56, -.70], fR: [.06, -.10, .99], hR: [0, .04, 1], aL: [.66, -.56, .50], fL: [.50, .06, .86] }],
      [.265, { hips: [4, 14, 0], spine: [2, 10, 0], chest: [0, 24, 0], neck: [2, -8, 0], head: [4, -18, 0], root: [0, -.12, .16], kL: [.01, 0, .22], kR: [0, .02, -.06], aR: [.02, .04, .99], fR: [-.04, .08, .99], hR: [0, .06, 1], aL: [.60, -.76, -.26], fL: [.10, .20, .97] }, 'i'],
      [.36, { chest: [0, 30, 0], root: [0, -.13, .19], aR: [0, .06, .99], fR: [-.06, .10, .99], hR: [-.02, .12, .99] }, 'o'],
      [.48, { hips: [2, 4, 0], chest: [2, 10, 0], root: [0, -.07, .08], kL: [0, 0, .12], kR: O3, aR: [.10, -.40, .91], fR: [-.14, .16, .97], hR: [-.06, .30, .95] }]]),
    // drawn across, low left to high right, the way one opens a throat; the skull looks on
    swing2: ne(.54, [[.10, 'whoosh'], [.20, 'cast']], [
      [.12, { hips: [2, 14, 0], spine: [2, 8, 0], chest: [4, 20, 4], neck: [0, -6, 0], head: [0, -14, 0], root: [.02, -.05, -.02], kL: O3, kR: O3, aR: [-.46, -.56, .70], fR: [-.90, -.20, .36], hR: [-.90, -.30, .20], aL: [.30, -.60, .74], fL: [-.10, .74, .66], hL: [0, .5, .8] }],
      [.205, { hips: [0, -10, 0], spine: [-4, -6, 0], chest: [-6, -14, -6], neck: [0, 6, 0], head: [6, 10, 0], root: [-.02, -.06, .10], kL: O3, kR: [.02, 0, .16], aR: [.56, .16, .81], fR: [.60, .26, .74], hR: [.60, .40, .68], aL: [.34, -.70, .60], fL: [-.10, .60, .78] }, 'i'],
      [.30, { hips: [0, -16, 0], chest: [-8, -24, -8], root: [-.02, -.05, .10], aR: [.86, .30, .30], fR: [.80, .54, .20], hR: [.70, .70, -.10] }, 'o'],
      [.42, { chest: [0, -8, 0], root: [0, -.03, .04], kR: [0, 0, .06], aR: [.56, -.60, .20], fR: [.20, .30, .90], hR: [.10, .60, .78] }]]),
    // he asks the skull; then he goes down, knees and back together, and puts the point of the bone to the floor at their feet, and the skull is held up behind him to see it
    swing3: ne(.68, [[.14, 'whoosh'], [.27, 'cast']], [
      [.08, { hips: [2, 2, 0], spine: [2, 2, 0], chest: [2, 4, 0], neck: O3, head: [4, 10, 2], root: [0, -.04, -.04], kL: O3, kR: O3, aL: [.60, -.70, .40], fL: [.30, .30, .90], hL: [0, .5, .8], aR: [.60, -.60, .20], fR: [.40, .50, .76], hR: [.30, .90, .30] }],
      [.17, { hips: [-4, -8, 0], spine: [-6, -6, 0], chest: [-8, -16, 0], neck: O3, head: [8, 24, 4], root: [0, .02, -.08], kL: O3, kR: O3, aL: [.56, -.60, .56], fL: [.20, .56, .80], hL: [0, .5, .8], aR: [.70, .36, -.10], fR: [.40, .90, .0], hR: [.30, .90, -.30] }],
      [.27, { hips: [12, 14, 0], spine: [10, 6, 0], chest: [14, 18, 0], neck: O3, head: [-14, -22, 0], root: [.02, -.36, .14], kL: [.03, 0, .26], kR: [.03, .06, -.16], aR: [.20, -.52, .83], fR: [.04, -.72, .70], hR: [.0, -.86, .50], aL: [.90, .04, -.30], fL: [.76, .60, .10], hL: [.3, .8, .3] }, 'i'],
      [.42, { hips: [12, 18, 0], chest: [16, 22, 0], head: [-14, -30, 0], root: [.03, -.40, .15], hR: [-.10, -.90, .42], aL: [.92, .12, -.30], fL: [.76, .64, .04] }, 'o'],
      [.55, { hips: [4, 4, 0], spine: [2, 2, 0], chest: [4, 6, 0], head: [-2, -6, 0], root: [.01, -.14, .05], kL: [0, 0, .10], kR: O3, aR: [.30, -.76, .56], fR: [.04, -.26, .96], hR: [0, -.10, .99], aL: [.72, -.60, .20], fL: [.50, .20, .84] }]]),
    // from the floor up: he bends to them, hooks a finger under, and lifts
    cast: ne(.70, [[.14, 'whoosh'], [.29, 'cast']], [
      [.16, { hips: [10, 0, 0], spine: [12, 0, 0], chest: [18, 8, 0], neck: [-6, 0, 0], head: [-8, -4, 0], root: [0, -.26, -.06], kL: [.02, 0, .04], kR: [.02, 0, -.06], aR: [.24, -.86, .46], fR: [0, -.80, .60], hR: [-.10, -.50, .86], aL: [.30, -.84, .30], fL: [-.20, .20, .96], hL: [0, .5, .8] }],
      [.30, { hips: [-4, -4, 0], spine: [-14, -4, 0], chest: [-20, -8, 0], neck: [-10, 0, 0], head: [4, 6, 0], root: [0, .02, .04], aR: [.36, .40, .84], fR: [.06, .94, .34], hR: [-.20, .90, .40], aL: [.74, -.50, .44], fL: [.50, .40, .77] }],
      [.46, { chest: [-26, -18, -4], head: [8, 12, 0], root: [-.01, .04, .02], aR: [.70, .56, .44], fR: [.30, .95, -.10], hR: [.10, .90, -.40], aL: [.80, -.36, .48] }, 'o']]),
    // a flick from behind the ear, wrist only
    throw: ne(.48, [[.08, 'whoosh'], [.18, 'throw']], [
      [.10, { hips: [0, -10, 0], spine: [0, -6, 0], chest: [-4, -16, 0], neck: [0, 6, 0], head: [2, 12, 0], root: [0, -.04, -.06], kL: O3, kR: O3, aR: [.70, .10, .20], fR: [-.10, .90, -.40], hR: [-.10, .10, -.99], aL: [.60, -.70, .40], fL: [.34, .20, .92], hL: [0, .5, .8] }],
      [.185, { hips: [2, 10, 0], spine: [4, 6, 0], chest: [6, 18, 0], neck: O3, head: [-2, -14, 0], root: [0, -.08, .08], kL: [0, 0, .12], kR: O3, aR: [.24, -.06, .97], fR: [0, .20, .98], hR: [0, .06, 1], aL: [.30, -.90, .20], fL: [-.30, .50, .80] }, 'i'],
      [.29, { chest: [8, 22, 0], root: [0, -.09, .08], aR: [.10, -.24, .96], fR: [-.10, -.10, .99], hR: [-.10, -.40, .91] }, 'o']]),
    // the skull is held out to them and he is somewhere behind it
    guard: ne(.46, [], [
      [.10, { hips: [2, -20, 0], spine: [4, -12, 0], chest: [6, -20, 0], neck: [6, 12, 0], head: [4, 34, 0], root: [0, -.16, -.16], kL: O3, kR: [0, 0, -.12], aL: [.76, -.02, .64], fL: [.66, .26, .70], hL: [.3, .6, .7], aR: [.50, -.80, -.30], fR: [.30, .10, .94], hR: [.60, .74, .30] }, 'o'],
      [.29, { chest: [10, -18, 0], root: [0, -.20, -.19], aL: [.74, -.06, .66] }]]),
    // he curls round the skull, not round himself
    hurt: ne(.54, [], [
      [.08, { hips: [6, 14, 0], spine: [10, 10, 0], chest: [16, 24, 0], neck: [4, 0, 0], head: [16, -6, -8], root: [.02, -.14, -.10], kL: O3, kR: [0, 0, -.06], aL: [.02, -.80, .60], fL: [-.70, .50, .50], hL: [0, .5, .8], aR: [.20, -.90, .40], fR: [-.80, -.40, .44], hR: [-.90, -.20, .36] }, 'o'],
      [.26, { chest: [22, 28, 0], root: [.02, -.20, -.10], head: [20, -4, -8] }]]),
    hurt2: reel('~great/impact2', .12, 1.0, 1.6),
    // from behind: the coat goes over him; he runs two steps after his own skull, holding it out so that it shall not fall
    hurtB: ne(.58, [], [
      [.08, { hips: [2, 0, 0], spine: [-10, 0, 0], chest: [-18, 0, 0], neck: [4, 0, 0], head: [-10, 0, 0], root: [0, -.03, .16], kL: [0, .05, .30], kR: O3, aL: [.40, -.10, .91], fL: [.30, .10, .95], hL: [0, .5, .8], aR: [.86, -.30, -.50], fR: [.80, .10, -.50], hR: [.70, .30, -.60] }, 'o'],
      [.27, { hips: [10, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], head: [-10, 0, 0], root: [0, -.20, .24], kL: [0, 0, .36], kR: [0, .04, .10], aL: [.44, -.40, .80], fL: [.30, -.10, .95], aR: [.60, -.76, -.20], fR: [.40, -.20, .88] }]]),
    // on the skull's side: he turns his back to it and has the skull on the far side already
    hurtL: ne(.54, [], [
      [.08, { hips: [4, -28, 6], spine: [6, -16, 8], chest: [10, -30, 12], neck: O3, head: [10, 20, 12], root: [-.12, -.12, -.06], kL: [-.06, 0, 0], kR: [.06, 0, 0], aL: [-.20, -.60, .77], fL: [-.80, .10, .60], hL: [0, .5, .8], aR: [.70, -.70, .10], fR: [.60, -.10, .80], hR: [.70, .20, .70] }, 'o'],
      [.26, { chest: [14, -24, 6], head: [6, 24, 4], root: [-.12, -.19, -.06] }]]),
    // on the other: the bone arm is folded in against the ribs like a broken wing, and he hisses at them over it
    hurtR: ne(.54, [], [
      [.08, { hips: [2, -14, -6], spine: [2, -10, -8], chest: [2, -26, -14], neck: O3, head: [-8, 30, -12], root: [.14, -.10, -.08], kL: [.08, 0, .04], kR: O3, aR: [.10, -.98, .10], fR: [-.40, .70, .60], hR: [-.60, .70, -.30], aL: [.94, -.10, .10], fL: [.80, .30, .50], hL: [0, .5, .8] }, 'o'],
      [.26, { chest: [6, -20, -8], head: [-12, 26, -6], root: [.13, -.18, -.08], aL: [.84, -.40, .30] }]]),
    // knees, heels, forehead: he folds up over what he carries, sits there, and only then tips over
    die: ne(2.1, [[1.38, 'fall']], [
      [.14, { hips: [8, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], neck: O3, head: [16, 0, 0], root: [0, -.16, -.04], kL: O3, kR: O3, aL: [.04, -.80, .60], fL: [-.60, .60, .54], hL: [0, .5, .8], aR: [.10, -.80, .60], fR: [-.90, .20, .40], hR: [-.50, .80, .30] }, 'o'],
      [.50, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [22, 0, 0], root: [0, -.48, .06], kL: [.01, .05, -.32], kR: [.02, .05, -.26] }, 'i'],
      [.66, { hips: [-4, 0, 0], spine: [6, 0, 0], chest: [10, 0, 0], root: [0, -.58, .10], kL: [.02, .06, -.34], kR: [.03, .06, -.28] }],
      [.98, { hips: [26, 0, 0], spine: [26, 0, 0], chest: [30, 0, 0], neck: [6, 0, 0], head: [30, 0, 0], root: [0, -.80, -.20], kL: [.02, .06, -.34], kR: [.03, .06, -.28], aR: [.30, -.60, .74], fR: [-.70, -.40, .60] }],
      [1.40, { hips: [30, 0, 64], spine: [20, 0, 6], chest: [24, 0, 6], neck: [4, 0, 8], head: [22, 0, 10], root: [-.20, -.92, -.10], kL: [.10, .16, -.20], kR: [-.10, .04, -.12], aR: [.40, -.40, .80], fR: [-.50, -.40, .76] }, 'i'],
      [1.75, { hips: [24, 0, 84], spine: [12, 0, 4], chest: [16, 0, 4], root: [-.24, -.95, -.10], kL: [.06, .12, -.14], kR: [-.12, .02, 0] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};

// ---- carrion_witch: bent double, chin up out of the bend, one hand hanging on the crook she has planted beside her, the lantern held low before her feet; one hip is bad, and she never straightens but to curse
const CW = bent(48, { aR: [.68, -.26, .72], fR: [.46, .06, .88], hR: [.20, .95, .26], aL: [.44, -.66, .62], fL: [.06, -.10, .99], hL: [0, .8, .6] }), cw = deed(CW, 48);
const carrion_witch = {
  stance: { ...CW, hips: [12, 6, 0], spine: [16, 0, 2], chest: [20, -4, 2], neck: [4, 0, -4], head: [-42, 6, -8], kL: [.03, 0, .12], kR: [.02, 0, -.14], root: [-.03, -.17, -.05] },
  runPose: { ...bent(52, { aR: [.50, -.80, -.24], fR: [.30, -.50, .80], hR: [.42, .50, -.76], aL: [.40, -.50, .76], fL: [.04, .06, .99] }) },
  gait: { walk: 2.2, lean: 2, runLean: 6, twist: .8, bob: 1.2, weave: .09, sway: 1.5, armSwing: .14, crouch: .14, breathe: 1.5, cane: -.36 },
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
      [.14, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], head: [30, 0, 0], root: [-.02, -.20, -.04], kL: O3, kR: O3, aL: [.70, -.66, .30], fL: [.40, -.40, .82], hL: [0, .8, .6], aR: [.66, -.60, .46], fR: [.30, -.30, .90], hR: [.10, .99, .04] }],
      [.24, { hips: [-12, 0, 0], spine: [-10, 0, 0], chest: [4, 0, 0], neck: [10, 0, 0], head: [34, 0, 0], root: [-.01, .02, 0], aL: [.84, .06, .54], fL: [.60, .30, .74] }],
      [.35, { hips: [-16, 0, 0], spine: [-24, 0, 0], chest: [-32, 0, 0], neck: [-14, 0, 0], head: [16, 0, 0], root: [0, .15, .06], aL: [.66, .72, .24], fL: [.40, .90, .16], hL: [0, .4, -.9], aR: [.90, .10, .40], fR: [.80, .50, .30], hR: [.30, .95, 0] }],
      [.54, { spine: [-28, 0, 0], chest: [-38, 0, 0], neck: [-20, 0, 0], head: [10, 0, 6], root: [0, .16, .04], aL: [.70, .70, .10], fL: [.46, .88, .06], aR: [.94, .20, .28] }]]),
    // from low behind her, as one empties a bucket
    throw: cw(.54, [[.08, 'whoosh'], [.21, 'throw']], [
      [.11, { hips: [2, -16, 0], spine: [4, -10, 0], chest: [6, -24, -4], neck: [0, 8, 0], head: [-2, 24, 0], root: [-.03, -.12, -.08], kL: O3, kR: O3, aR: [.66, -.64, -.50], fR: [.40, -.50, -.76], hR: [.36, -.20, -.91], aL: [.40, -.40, .82], fL: [.10, .10, .99], hL: [0, .8, .6] }],
      [.215, { hips: [-4, 14, 0], spine: [-8, 8, 0], chest: [-12, 22, 4], neck: O3, head: [8, -18, 0], root: [.02, -.02, .12], kL: [.02, 0, .10], kR: [0, .02, -.02], aR: [.36, -.02, .93], fR: [.16, .40, .90], hR: [.10, .74, .66], aL: [.70, -.60, -.30], fL: [.40, -.20, .88] }],
      [.33, { chest: [-16, 28, 6], root: [.02, .01, .10], aR: [.40, .40, .82], fR: [.10, .86, .50], hR: [.04, .96, -.26] }, 'o']]),
    // she goes to ground behind the slanted crook
    guard: cw(.46, [], [
      [.10, { hips: [2, 10, 0], spine: [2, 6, 0], chest: [4, 12, 0], neck: [2, 0, 0], head: [-2, -16, 8], root: [0, -.24, -.14], kL: [.03, 0, .04], kR: [.03, 0, -.10], aR: [.60, -.50, .62], fR: [.10, .10, .99], hR: [.72, .66, .22], aL: [.60, -.74, -.20], fL: [.40, -.30, .86], hL: [0, .8, .6] }, 'o'],
      [.29, { chest: [6, 12, 0], root: [0, -.28, -.17], hR: [.78, .58, .24] }]]),
    // back like a cat from water, the light swinging wild
    hurt: cw(.54, [], [
      [.08, { hips: [-6, 12, 0], spine: [-10, 8, 0], chest: [-14, 18, 10], neck: [0, 0, 0], head: [16, 0, 14], root: [.03, -.02, -.18], kL: [0, .05, -.04], kR: [.02, 0, -.12], aL: [.80, .10, .50], fL: [.70, .40, .50], hL: [0, .8, .6], aR: [.80, -.30, .52], fR: [.50, .10, .86], hR: [.24, .94, .24] }, 'o'],
      [.26, { hips: [4, 4, 0], spine: [6, 2, 0], chest: [8, 6, 2], head: [6, 0, 6], root: [0, -.18, -.18], kL: [0, 0, -.02], aL: [.30, -.70, .64], fL: [-.40, -.10, .90], aR: [.76, -.34, .56], hR: [.22, .95, .22] }]]),
    // or her knees go: a bundle on the ground with a stick in it, and then the stick pulls the bundle up again
    hurt2: cw(.58, [], [
      [.09, { hips: [6, -8, 0], spine: [6, -4, 0], chest: [8, -14, -8], neck: [6, 0, 0], head: [22, 8, -16], root: [.02, -.34, -.10], kL: [.06, 0, .02], kR: [.06, 0, -.10], aR: [.56, .10, .82], fR: [.20, .40, .90], hR: [-.10, .99, .12], aL: [.90, -.30, .30], fL: [.80, -.20, .56], hL: [0, .8, .6] }, 'o'],
      [.24, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [8, -4, 0], head: [16, 0, -4], root: [.02, -.40, -.12], aR: [.50, .24, .84], aL: [.60, -.60, .50], fL: [.20, -.10, .97] }],
      [.40, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-4, 0, 0], neck: O3, head: [2, 0, 0], root: [0, -.12, -.04], kL: O3, kR: O3, aR: [.66, -.20, .72], fR: [.38, .20, .90], hR: [.06, .99, .06] }]]),
    // in the back: she goes down on the lantern hand like something with four legs, and looks round under her own arm
    hurtB: cw(.58, [], [
      [.08, { hips: [8, 0, 0], spine: [-6, 0, 0], chest: [-10, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, -.12, .16], kL: [.02, 0, .24], kR: O3, aR: [.80, .06, .60], fR: [.60, .20, .76], hR: [.20, .96, .20], aL: [.60, -.70, .40], fL: [.20, -.60, .76], hL: [0, .8, .6] }, 'o'],
      [.27, { hips: [14, 0, -4], spine: [8, 10, -4], chest: [8, 24, -8], head: [10, 40, -20], root: [.02, -.32, .18], kR: [.04, .03, .06], aL: [.40, -.88, .30], fL: [.10, -.92, .40], aR: [.80, .20, .56] }]]),
    // on the lantern side: the light flies out at the end of the arm and drags her after it
    hurtL: cw(.56, [], [
      [.08, { hips: [0, 10, 6], spine: [-4, 8, 8], chest: [-6, 22, 14], neck: O3, head: [8, -6, 20], root: [-.14, -.04, -.04], kL: [-.02, .10, 0], kR: [.10, 0, 0], aL: [.94, -.34, .0], fL: [.90, -.30, .30], hL: [.2, .8, .5], aR: [.90, -.10, .42], fR: [.70, .10, .70], hR: [.36, .92, .16] }, 'o'],
      [.26, { hips: [4, 4, 2], spine: [4, 2, 2], chest: [6, 6, 4], head: [2, 0, 6], root: [-.16, -.18, -.04], kL: O3, aL: [.60, -.76, .20], fL: [.40, -.50, .76] }]]),
    // on the crook side: round the planted crook she swings, both feet hopping, cackling at them
    hurtR: cw(.56, [], [
      [.08, { hips: [-4, -24, -6], spine: [-8, -10, -6], chest: [-12, -22, -10], neck: [-6, 0, 0], head: [2, 26, -16], root: [.14, .02, -.02], kL: [.10, .08, .06], kR: [.04, .06, .06], aR: [.86, .10, .50], fR: [.70, .30, .64], hR: [.44, .89, .10], aL: [.30, -.80, .50], fL: [-.30, -.50, .80], hL: [0, .8, .6] }, 'o'],
      [.24, { hips: [2, -10, 0], spine: [4, -4, 0], chest: [4, -8, 0], head: [-4, 14, -10], root: [.12, -.16, -.02], kL: [.06, 0, .04], kR: O3, aL: [.50, -.76, .40], fL: [.20, -.50, .84] }]]),
    // a heap: the legs go both ways at once, she slides down the crook with the hand still on it, and what is left tips off its hip
    die: cw(2.1, [[1.30, 'fall']], [
      [.12, { hips: [-8, 0, 0], spine: [-14, 0, 0], chest: [-18, -10, -8], neck: O3, head: [20, 10, -10], root: [0, -.02, -.08], kL: O3, kR: O3, aR: [.60, -.20, .76], fR: [.20, .20, .96], hR: [.04, .99, .10], aL: [.80, -.20, .50], fL: [.60, -.10, .80], hL: [0, .8, .6] }, 'o'],
      [.48, { hips: [2, -10, -6], spine: [2, 0, -4], chest: [4, 0, -6], head: [26, 0, -10], root: [-.04, -.52, -.04], kL: [.16, .02, .08], kR: [.16, .02, -.04], aR: [.50, .40, .76], fR: [.20, .60, .77], hR: [.10, .99, .10], aL: [.60, -.70, .30], fL: [.40, -.60, .70] }, 'i'],
      [.80, { hips: [4, -20, -16], spine: [10, 0, -8], chest: [14, 0, -10], neck: [10, 0, 0], head: [34, 0, -14], root: [-.10, -.82, -.10], kL: [.10, .04, .10], kR: [.22, .04, .06], aR: [.60, .70, .40], fR: [.30, .60, .74], hR: [.50, .80, .30] }],
      [1.28, { hips: [-10, -30, -66], spine: [12, 0, -12], chest: [16, 0, -14], neck: [6, 0, -10], head: [30, 0, -10], root: [-.34, -.94, -.12], kL: [-.10, .14, .20], kR: [.16, .03, .20], aR: [.90, .30, .30], fR: [.80, -.10, .60], aL: [.10, -.50, .86], fL: [-.40, -.60, .70] }, 'i'],
      [1.70, { hips: [-10, -30, -80], spine: [14, 0, -10], chest: [22, 0, -10], root: [-.38, -.95, -.12], kL: [-.16, .08, .24], kR: [.12, .02, .24] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};

// ---- arcane_sorcerer: he conducts: chin up, chest out, feet like a dancer's; one long line from the orb held high on the left to the wand held low on the right, and every spell turns that line over
const AS = { aL: [.93, -.36, .06], fL: [.80, .26, .54], hL: [0, .5, .8], aR: [.58, -.80, -.14], fR: [.56, -.60, .57], hR: [.70, -.40, .59] }, as = deed(AS);
const arcane_sorcerer = {
  stance: { ...AS, hips: [0, -18, 3], spine: [-4, -2, 0], chest: [-6, 2, -5], neck: [0, 6, 0], head: [0, 12, 2], kL: [-.03, 0, .12], kR: [-.01, 0, -.05], root: [.01, .01, -.02] },
  runPose: { aR: [.60, -.60, -.52], fR: [.50, -.40, -.77], hR: [.50, .10, -.86], aL: [.66, -.30, .68], fL: [.30, .40, .86], chest: [2, 0, 0] },
  gait: { walk: 2.2, lean: -2, runLean: 10, bob: 1.1, twist: .6, weave: .02, armSwing: .08 },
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
    // from behind: an interrupted bow, taken as if it had been meant: the wand sweeps down and out, the orb stays where it was
    hurtB: as(.54, [], [
      [.07, { hips: [-4, 0, 0], spine: [-10, 0, 0], chest: [-16, 4, 0], neck: O3, head: [-14, 0, 0], root: [0, .03, .14], kL: [0, 0, .24], kR: [0, .06, -.06], aL: [.94, .10, .10], fL: [.80, .50, .30], hL: [0, .5, .8], aR: [.90, -.10, -.40], fR: [.90, .10, -.40], hR: [.80, .30, -.50] }, 'o'],
      [.24, { hips: [10, 0, 0], spine: [14, 0, 0], chest: [20, -10, 0], head: [-6, 6, 0], root: [0, -.12, .16], kR: [0, 0, -.06], aR: [.40, -.90, .10], fR: [.40, -.80, .44], hR: [.60, -.70, .30], aL: [.90, -.10, .40] }]]),
    // on the side of the orb: it is passed high over, away from them, on the longest arm in the house
    hurtL: as(.50, [], [
      [.07, { hips: [0, 10, 6], spine: [-2, 8, 8], chest: [-4, 16, 14], neck: O3, head: [0, -20, 10], root: [-.14, -.02, -.02], kL: [-.10, 0, 0], kR: [.10, 0, 0], aL: [.56, .80, .20], fL: [.10, .98, .10], hL: [0, .5, .8], aR: [.86, -.50, .10], fR: [.80, -.40, .40], hR: [.84, -.20, .50] }, 'o'],
      [.23, { hips: [0, 4, 2], chest: [0, 6, 4], head: [0, -8, 4], root: [-.12, -.08, -.02], aL: [.76, .30, .40], fL: [.50, .60, .60] }]]),
    // on the side of the wand: a turn on the toes, and the wand comes out of it pointing at whoever did that
    hurtR: as(.52, [], [
      [.07, { hips: [0, -26, -4], spine: [-2, -10, -6], chest: [-6, -26, -10], neck: [0, 10, 0], head: [2, 34, -6], root: [.14, .04, -.04], kL: [.08, 0, .06], kR: [.02, .06, .06], aR: [.10, -.70, .70], fR: [-.60, -.30, .74], hR: [-.70, -.10, .70], aL: [.96, -.20, -.10], fL: [.90, .30, .20], hL: [0, .5, .8] }, 'o'],
      [.24, { hips: [0, -14, 0], chest: [-4, -14, -4], head: [2, 26, 0], root: [.12, -.03, -.03], kR: O3, aR: [.80, -.10, .58], fR: [.80, .06, .58], hR: [.84, .06, .52] }]]),
    // the arm that carries the orb gives way, and he goes down after it, sideways, reaching
    die: fall('magic/react-death-left', .1, 3.3, 1.75, { keys: [[.12, { aL: [.80, -.20, .54], fL: [.50, .20, .84] }], [.45, { aL: [.90, -.30, .30], fL: [.80, -.40, .44], chest: [2, 10, 10], head: [4, 20, 8] }], [.80, { aL: [.90, -.40, .20], fL: [.90, -.40, .10], chest: [8, 14, 16], head: [10, 24, 12] }], [1.3, { aL: [.94, .10, .30], fL: [.94, .10, .30] }]] }),
  },
};

// ---- bard: he plays to the back row: hip out, head up and on one side, never still between two beats; the whole man is the instrument, the lute only makes it loud
const BA = { aR: [.60, -.76, .10], fR: [-.64, -.14, .75], hR: [-.70, -.10, .70], aL: [.50, -.70, .50], fL: [.20, .50, .80], hL: [0, .8, .6] }, ba = deed(BA);
const bard = {
  stance: { ...BA, hips: [-2, 10, 7], spine: [-4, -4, -6], chest: [-4, -8, -3], neck: [-2, -4, 4], head: [2, -8, 8], kL: [.01, 0, -.04], kR: [.07, 0, .14], root: [.06, -.01, 0] },
  gait: { walk: 2.1, lean: -2, runLean: 8, bob: 1.9, twist: 1.5, weave: .07, sway: 2.2, breath: 2.6, breathe: .8 },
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
    // the lute itself, by the neck and by the belly, held out flat between him and them, his face turned away and one eye on it
    guard: ba(.46, [], [
      [.09, { hips: [2, -6, 0], spine: [-2, -4, 0], chest: [-6, -8, 0], neck: [2, 6, 0], head: [10, 26, 10], root: [.01, -.12, -.14], kL: [.02, 0, .04], kR: [.02, 0, -.16], aR: [.40, -.40, .82], fR: [.10, .10, .99], hR: [-.30, .60, .74], aL: [.44, -.30, .85] }, 'o'],
      [.29, { chest: [-4, -6, 0], head: [12, 30, 12], root: [.01, -.17, -.17] }]], { out3: [[.0, -.08, .54], [-.10, 0, -1.40], .0, .34] }),
    // a wrong note: folded round the lute, one leg off the floor
    hurt: ba(.54, [], [
      [.08, { hips: [14, -4, 0], spine: [16, -8, 0], chest: [26, -22, 8], neck: [6, 0, 0], head: [10, 18, 12], root: [0, -.10, -.24], kL: [0, 0, -.04], kR: [0, .24, -.30], aR: [.90, -.10, -.30], fR: [.86, .30, .10], hR: [.60, .70, .30], fingR: [0, 0, -20] }, 'o'],
      [.27, { hips: [8, 0, 0], spine: [14, 0, 0], chest: [25, -6, 2], head: [8, 6, 6], root: [0, -.22, -.26], kL: [0, 0, -.06], kR: [0, 0, -.42], aR: [.70, -.40, .50], fR: [.10, .10, .99], hR: [-.20, .60, .76] }]]),
    hurt2: reel('~great/impact3', .08, 1.04, 1.5),
    // from behind: three steps of a dance nobody taught him, the free arm out over the footlights
    hurtB: ba(.58, [], [
      [.07, { hips: [-6, 6, 0], spine: [-10, 4, 0], chest: [-18, 10, 0], neck: O3, head: [-16, 0, 8], root: [.02, -.02, .18], kL: [0, 0, .06], kR: [0, .14, .44], aR: [.70, .50, .40], fR: [.40, .86, .20], hR: [.20, .80, -.56], fingR: [0, 0, -20] }, 'o'],
      [.22, { hips: [8, 14, 0], spine: [6, 6, 0], chest: [8, 14, 0], head: [-6, -12, 0], root: [-.02, -.12, .28], kL: [0, .08, .30], kR: [0, 0, .40], aR: [.90, .10, .30], fR: [.90, .20, .30], hR: [.40, .60, -.60] }],
      [.38, { hips: [0, 4, 0], chest: [2, 4, 0], head: [-2, -4, 0], root: [0, -.05, .14], kL: [0, 0, .20], kR: [0, 0, .14] }]]),
    // from the neck of the lute: he takes it round out of the way, body and all, and pulls a face at them over the shoulder
    hurtL: ba(.52, [], [
      [.07, { hips: [2, -30, 4], spine: [4, -14, 8], chest: [8, -30, 12], neck: [0, 10, 6], head: [0, 40, 14], root: [-.14, -.06, -.02], kL: [-.06, 0, .06], kR: [.08, 0, -.04], aR: [.30, -.60, .74], fR: [-.70, .20, .60], hR: [-.60, .60, .50] }, 'o'],
      [.25, { hips: [2, -16, 2], chest: [8, -16, 6], head: [0, 26, 8], root: [-.14, -.14, -.02] }]]),
    // from the strumming side: the hand is struck off the strings and shaken like a burnt one
    hurtR: ba(.54, [], [
      [.07, { hips: [0, -10, -6], spine: [2, -10, -8], chest: [6, -20, -14], neck: O3, head: [6, 18, -14], root: [.14, -.05, -.04], kL: [.10, 0, 0], kR: [.02, .12, 0], aR: [.96, .10, .10], fR: [.80, .50, .10], hR: [.60, .40, -.60], fingR: [0, 0, -24] }, 'o'],
      [.18, { aR: [.70, -.30, .60], fR: [.10, .60, .78], hR: [.50, .60, .40] }], [.26, { chest: [6, -8, -6], head: [8, 8, -4], root: [.12, -.12, -.04], kR: O3, fR: [.30, .50, .80], hR: [-.40, .80, .30] }], [.34, { hR: [.40, .70, .50] }]]),
    // the last bow is backwards: both arms flung out to the gallery, a step he does not have, and the floor
    die: fall('magic/react-death-backward', .15, 3.5, 1.95, { keys: [[.12, { aR: [.80, .10, .60], fR: [.70, .50, .50], hR: [.20, .60, -.77] }], [.42, { aR: [.20, -.40, .90], fR: [-.70, .70, .20], hR: [0, .3, -.95], head: [-10, 0, 0] }], [.85, { aR: [.60, .50, .60], fR: [.30, .90, .30], hR: [.2, .2, -.96] }], [1.35, { aR: [.95, .20, .20], fR: [.95, .20, .20], hR: [.3, .9, .1] }]] }),
  },
};

// ---- monk: a post driven into the ground: heels under him, back like a wall, the staff laid along the arm behind his shoulder and one open palm before his belly; he moves only when it hurts somebody
const MO = { aR: [.42, -.90, -.10], fR: [.44, -.74, -.50], hR: [.24, .93, -.28], aL: [.58, -.81, .04], fL: [.26, -.16, .95], hL: [0, .8, .6] }, mo = deed(MO);
const monk = {
  stance: { ...MO, hips: [0, -8, 0], spine: [-1, 0, 0], chest: [-3, 4, 0], neck: O3, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] },
  runPose: { aR: [.40, -.88, -.24], fR: [.36, -.60, -.70], hR: [.16, .60, -.78], aL: [.44, -.86, .26], fL: [.10, -.20, .97], chest: [0, 0, 0] },
  gait: { walk: 2.2, lean: 0, runLean: 5, bob: .5, twist: .4, weave: 0, sway: .3, armSwing: .03, breathe: .8, breath: 5.4 },
  moves: { idle: ['plain/idle4', 'plain/idle'], walk: { f: 'sword/walk', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.9, 0, 0], spine: [.9, .8, .5], chest: [.9, .9, .6], neck: [.9, .8, .6], head: [.9, .8, .5], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, 1, .9], right: 1 }, add: {}, rest: .6 },
  clips: {
    // the broom: the staff comes round at the height of their knees with the whole of him sitting under it
    swing1: mo(.56, [[.10, 'whoosh'], [.19, 'hit']], [
      [.10, { hips: [4, -24, 0], spine: [4, -14, 0], chest: [6, -28, 0], neck: [0, 10, 0], head: [-6, 40, 0], root: [-.06, -.18, -.06], kL: [.05, 0, .06], kR: [.12, 0, -.08], aR: [.80, -.40, -.44], fR: [.76, -.30, -.56], hR: [.76, .02, -.64], aL: [.62, -.70, .34], fL: [.30, -.30, .90], hL: [0, .8, .6] }],
      [.195, { hips: [4, 12, 0], spine: [6, 8, 0], chest: [12, 20, 0], neck: [0, -4, 0], head: [-14, -12, 0], root: [.05, -.34, .10], kL: [.10, 0, .20], kR: [.10, 0, -.10], aR: [.20, -.56, .80], fR: [.10, -.24, .96], hR: [.10, -.10, .99], aL: [.86, -.48, -.20], fL: [.84, -.20, .30] }, 'i'],
      [.30, { hips: [2, 18, 0], spine: [4, 10, 0], chest: [8, 26, 0], head: [-10, -28, 0], root: [.07, -.31, .10], aR: [-.30, -.50, .82], fR: [-.60, -.10, .78], hR: [-.88, .16, .44], aL: [.90, -.40, -.24], fL: [.86, -.10, .34] }, 'o'],
      [.42, { hips: [0, 6, 0], spine: [0, 4, 0], chest: [0, 10, 0], neck: O3, head: [0, -14, 0], root: [.02, -.12, .04], kL: [.04, 0, .10], kR: [.04, 0, -.02], aR: [.20, -.76, .60], fR: [0, .10, .99], hR: [-.40, .90, .10], aL: [.70, -.66, .20], fL: [.30, -.20, .93] }]]),
    // the post: one straight line from the back heel to the butt of the staff, and it stops an inch past them
    swing2: mo(.50, [[.08, 'whoosh'], [.17, 'hit']], [
      [.09, { hips: [2, -18, 0], spine: [0, -10, 0], chest: [0, -26, 0], neck: [0, 10, 0], head: [2, 36, 0], root: [-.02, -.14, -.14], kL: [0, .05, .02], kR: [.02, 0, -.04], aR: [.60, -.50, -.62], fR: [.10, -.10, .99], hR: [0, .04, .99], aL: [.60, -.56, .56], fL: [.44, -.06, .90], hL: [0, .9, .3] }],
      [.17, { hips: [4, 16, 0], spine: [4, 8, 0], chest: [6, 22, 0], neck: [0, -8, 0], head: [-6, -26, 0], root: [.02, -.24, .22], kL: [.02, 0, .36], kR: [.03, 0, -.10], aR: [.06, -.10, .99], fR: [0, .02, 1], hR: [0, .10, .99], aL: [.40, -.70, -.60], fL: [.10, -.10, .99] }, 'i'],
      [.27, { hips: [4, 20, 0], chest: [6, 28, 0], head: [-6, -36, 0], root: [.02, -.26, .26], aR: [0, -.04, .99], fR: [-.06, .06, .99], hR: [-.08, .14, .99] }, 'o'],
      [.38, { hips: [0, 0, 0], spine: O3, chest: [0, 0, 0], neck: O3, head: O3, root: [0, -.10, .08], kL: [0, .03, .14], kR: O3, aR: [.40, -.70, .30], fR: [.10, .20, .97], hR: [-.06, .92, .40], aL: [.44, -.80, .10], fL: [0, 0, 1] }]]),
    // the crane: one foot against the breastbone of whoever is nearest, the staff put out behind for a balance, and the foot comes down as the next step
    swing3: mo(.66, [[.12, 'whoosh'], [.23, 'hit']], [
      [.12, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [-4, 0, 0], root: [.07, -.08, .02], kL: O3, kR: [0, .52, .16], aR: [.70, -.40, -.50], fR: [.60, .20, .76], hR: [.40, .90, -.10], aL: [.74, -.50, .46], fL: [.54, .10, .84], hL: [0, .9, .3] }],
      [.23, { hips: [-22, 8, 0], spine: [-6, 4, 0], chest: [-4, 6, 0], neck: [10, 0, 0], head: [16, -14, 0], root: [.08, -.05, .10], kL: O3, kR: [-.12, 1.0, 1.3], aR: [.90, .10, -.40], fR: [.80, .30, -.50], hR: [.70, .50, -.50], aL: [.80, .10, .50], fL: [.60, .40, .70] }, 'i'],
      [.33, { hips: [-20, 10, 0], root: [.08, -.09, .12], kR: [-.12, .96, 1.26], aR: [.92, .16, -.40], aL: [.84, .16, .40] }, 'o'],
      [.48, { hips: [4, 4, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [-4, -4, 0], root: [.02, -.18, .16], kL: O3, kR: [0, .02, .36], aR: [.60, -.66, .20], fR: [.40, -.10, .90], hR: [.24, .96, .10], aL: [.40, -.60, .66], fL: [0, .20, .97] }]]),
    // both feet planted, the palm pressed slowly outwards: the bell is rung without touching it
    cast: mo(.70, [[.12, 'whoosh'], [.26, 'cast']], [
      [.13, { hips: [2, -10, 0], spine: [2, -4, 0], chest: [4, -12, 0], neck: [4, 0, 0], head: [12, 16, 0], root: [0, -.12, -.06], kL: O3, kR: [.03, 0, -.03], aL: [.66, -.72, -.10], fL: [.44, .24, .86], hL: [0, .8, .2], aR: [.60, -.76, -.10], fR: [.44, -.40, .80], hR: [.16, .98, .06] }],
      [.27, { hips: [2, 8, 0], spine: [2, 6, 0], chest: [2, 8, 0], neck: O3, head: [-4, -10, 0], root: [.01, -.22, .10], kL: [.03, 0, .18], kR: [.04, 0, -.10], aL: [.24, -.16, .96], fL: [.12, .10, .99], hL: [0, .99, .1], aR: [.80, -.40, -.20], fR: [.70, .20, .60], hR: [.24, .97, 0] }, 'i'],
      [.44, { chest: [2, 12, 0], head: [-6, -14, 0], root: [.01, -.24, .13], aL: [.20, -.08, .98], fL: [.12, .14, .98], aR: [.84, -.30, -.24], fR: [.74, .30, .56] }]]),
    // the edge of the open hand, straight down through the air: what it cuts loose goes on by itself; the staff has not moved
    throw: mo(.48, [[.07, 'whoosh'], [.18, 'throw']], [
      [.10, { hips: [-4, -10, 0], spine: [-4, -6, 0], chest: [-6, -14, 0], neck: O3, head: [2, 20, 0], root: [0, .02, -.04], kL: O3, kR: O3, aL: [.40, .84, .30], fL: [.10, .97, -.10], hL: [0, .2, -.98], aR: [.56, -.80, -.24], fR: [.50, -.66, -.50], hR: [.30, .90, -.30] }, 'o'],
      [.185, { hips: [8, 4, 0], spine: [8, 2, 0], chest: [12, -4, 0], neck: O3, head: [-16, 2, 0], root: [0, -.24, .12], kL: [.03, 0, .22], kR: [.03, 0, -.12], aL: [.34, -.30, .89], fL: [.24, -.24, .94], hL: [0, .97, .2], aR: [.64, -.64, -.40], fR: [.56, -.44, -.70], hR: [.40, .80, -.44] }, 'i'],
      [.30, { chest: [14, -8, 0], root: [0, -.27, .13], aL: [.44, -.56, .70], fL: [.34, -.44, .83] }, 'o']]),
    // the staff stands upright an arm's length off, in both hands' reach, and does not give
    guard: mo(.46, [], [
      [.08, { hips: [2, 12, 0], spine: [0, 6, 0], chest: [0, 14, 0], neck: O3, head: [0, -20, 0], root: [0, -.17, -.05], kL: [.05, 0, .07], kR: [.06, 0, -.08], aR: [.60, -.36, .72], fR: [.44, .10, .90], hR: [-.10, .99, .06], aL: [.40, -.50, .76], fL: [-.10, .50, .86], hL: [0, .9, .3] }, 'o'],
      [.28, { chest: [2, 16, 0], root: [0, -.20, -.08], hR: [-.14, .98, .04] }]]),
    // he rides it: the shoulders go, the feet do not
    hurt: mo(.48, [], [
      [.07, { hips: [-2, -10, 4], spine: [-6, -10, 6], chest: [-10, -24, 10], neck: [0, 4, 4], head: [-6, 10, 10], root: [.05, -.12, -.10], kL: O3, kR: O3, aR: [.70, -.66, -.20], fR: [.60, -.60, .50], hR: [.30, .93, -.10], aL: [.60, -.70, .40], fL: [.40, .10, .90], hL: [0, .8, .6] }, 'o'],
      [.22, { hips: [2, 4, 0], spine: [2, 4, 0], chest: [6, 8, -2], neck: O3, head: [4, -4, 0], root: [.01, -.18, -.04] }]]),
    hurt2: reel('~axe/react-large-gut', .06, .98, 1.55),
    // from behind: nothing goes but the head and the staff's head; then one stamp forward, and he stands there instead
    hurtB: mo(.50, [], [
      [.07, { hips: [2, 0, 0], spine: [-6, 0, 0], chest: [-8, 0, 0], neck: [8, 0, 0], head: [16, 0, 0], root: [0, -.06, .08], kL: O3, kR: [0, .16, .30], aR: [.50, -.86, .10], fR: [.40, -.60, .70], hR: [.14, .90, .40], aL: [.70, -.70, .10], fL: [.50, 0, .86], hL: [0, .8, .6] }, 'o'],
      [.18, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: O3, head: [-4, 0, 0], root: [0, -.22, .16], kR: [.02, 0, .36], hR: [.18, .97, -.10] }, 'i'], [.30, { root: [0, -.20, .14] }]]),
    // from the open side: the shoulder rolls under it and gives it back
    hurtL: mo(.46, [], [
      [.07, { hips: [0, 16, 4], spine: [2, 10, 6], chest: [4, 30, 10], neck: O3, head: [2, -34, 4], root: [-.08, -.16, -.02], kL: [.02, 0, 0], kR: [.10, 0, 0], aL: [.30, -.90, -.30], fL: [.40, -.30, .86], hL: [0, .8, .6], aR: [.60, -.80, .10], fR: [.50, -.60, .40], hR: [.30, .94, 0] }, 'o'],
      [.19, { hips: [0, -8, 0], spine: [0, -6, 0], chest: [2, -20, -2], head: [2, 26, 0], root: [-.02, -.18, .03], aL: [.70, -.60, .40], fL: [.50, -.10, .86] }]]),
    // from the staff side: he leans on it, one knee comes up, and for that long he stands on two sticks
    hurtR: mo(.50, [], [
      [.08, { hips: [0, -8, -6], spine: [2, -4, -6], chest: [2, -10, -8], neck: O3, head: [0, 16, 2], root: [.10, -.04, 0], kL: [.02, 0, 0], kR: [.06, .30, .10], aR: [.80, -.50, .20], fR: [.76, -.30, .50], hR: [.40, .91, 0], aL: [.60, -.80, .10], fL: [.34, -.10, .93], hL: [0, .8, .6] }, 'o'],
      [.26, { hips: [2, -2, -2], chest: [4, -4, -2], head: [2, 8, 0], root: [.06, -.18, 0], kR: [.10, 0, 0], hR: [.30, .95, .06] }]]),
    // he sits down to it: legs folded, the back stays straight for one breath more, then the forehead goes to the ground and he tips off it
    die: mo(2.2, [[1.52, 'fall']], [
      [.14, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], neck: O3, head: [14, 0, 0], root: [0, -.16, -.04], kL: O3, kR: O3, aR: [.40, -.80, .40], fR: [-.30, -.20, .93], hR: [0, .94, .30], aL: [.30, -.70, .64], fL: [-.50, .30, .80], hL: [0, .8, .6] }, 'o'],
      [.54, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [0, 0, 0], head: [6, 0, 0], root: [0, -.84, -.10], kL: [.12, .10, .18], kR: [.14, .10, .22], aR: [.88, -.44, .18], fR: [.60, -.24, .76], hR: [.16, .98, .06], aL: [.50, -.80, .30], fL: [-.20, -.20, .96] }],
      [.88, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [10, 0, 0], root: [0, -.86, -.10], aR: [.86, -.50, .14], fR: [.56, -.34, .76], hR: [.20, .96, .14] }],
      [1.20, { hips: [30, 0, 0], spine: [22, 0, 0], chest: [22, 0, 0], neck: [10, 0, 0], head: [20, 0, 0], root: [0, -.86, -.06], aR: [.40, -.30, .86], fR: [.10, -.50, .86], aL: [.40, -.40, .82], fL: [0, -.60, .80] }, 'i'],
      [1.50, { hips: [20, -20, -60], spine: [20, 0, -10], chest: [20, 0, -10], head: [18, 0, -6], root: [-.24, -.93, -.04], kL: [-.06, .16, .22], kR: [.14, .04, .24], aR: [.80, .20, .50], fR: [.40, .10, .90], aL: [.10, -.40, .90], fL: [-.40, -.40, .80] }, 'i'],
      [1.85, { hips: [16, -20, -80], spine: [18, 0, -8], root: [-.30, -.95, -.04], kL: [-.12, .08, .24], kR: [.10, .02, .26] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};

// ---- ninja: a drawn spring, side on: weight far down on the back leg, the sword lying level behind the shoulder with its point at them, the empty-looking hand out in front to measure; every blow is over before it is seen
const NI = bent(26, { aR: [.72, .28, -.58], fR: [-.06, .82, .56], hR: [-.12, .10, .98], aL: [.36, -.50, .80], fL: [.10, .16, .98], hL: [0, .5, .86] }), ni = deed(NI, 26);
const ninja = {
  stance: { ...NI, hips: [10, -40, 0], spine: [8, -8, 0], chest: [8, -14, 0], neck: [-4, 24, 0], head: [-18, 36, 0], kL: [-.02, 0, .30], kR: [.04, 0, -.30], root: [-.05, -.26, -.10] },
  runPose: { ...bent(86, { aR: [.44, -.20, -.88], fR: [.34, -.16, -.93], hR: [.22, .06, -.97], aL: [.40, -.56, -.72], fL: [.30, -.20, -.93], hL: [0, .2, -.98] }), spine: [18, 0, 0], chest: [26, 14, 0], neck: [-14, -10, 0], head: [-34, -20, 0] },
  gait: { walk: 1.8, runAt: 4.2, lean: 6, runLean: 20, bob: .3, twist: .5, crouch: .22, runCrouch: .18, armSwing: .27, weave: 0, step: 1.12 },
  moves: { idle: ['magic/crouch-idle'], walk: { f: '~magic/crouch-walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'sword/run' }, keep: { hips: [.9, .4, .2], spine: [.9, .95, .8], chest: [.9, 1, .9], neck: [.9, .9, .8], head: [.9, .9, .8], root: [.9, .3, .3], kL: [1, 0, 0], kR: [1, 0, 0], left: 1, right: 1 }, add: {}, rest: .5 },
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
      [.10, { hips: [-6, 26, 0], spine: [-6, 8, 0], chest: [-8, 14, 0], neck: O3, head: [16, -36, 0], root: [.02, .14, .04], kL: [0, 0, -.16], kR: [0, 0, .20], aL: [.36, -.84, .40], fL: [-.60, .44, .66], hL: [-.2, .8, -.54], aR: [.60, -.70, -.40], fR: [.40, -.40, -.82], hR: [.30, .20, -.93], fingL: [0, 0, -10] }],
      [.20, { hips: [4, 20, 0], spine: [2, 0, 0], chest: [4, -4, 0], head: [2, -12, 0], root: [0, -.06, .10], kL: [0, 0, 0], kR: [.02, 0, .06], aL: [.54, -.20, .82], fL: [.42, .04, .90], hL: [0, .98, -.2], aR: [.70, -.40, -.60], fR: [.60, .10, -.80], hR: [.40, .40, -.80] }, 'i'],
      [.32, { chest: [4, -10, 0], root: [0, -.08, .12], aL: [.62, -.12, .78], fL: [.54, .08, .84] }, 'o']]),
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
    // from behind: over the shoulder with it, down on the fingertips, and up again facing the other way in all but the feet
    hurtB: ni(.50, [], [
      [.07, { hips: [10, 10, 0], spine: [6, 0, 0], chest: [-6, 0, 0], neck: O3, head: [-10, -10, 0], root: [0, -.06, .22], kL: O3, kR: [0, .08, .60], aL: [.50, -.30, .82], fL: [.30, -.50, .80], hL: [0, 0, 1], aR: [.90, .10, -.40], fR: [.60, .60, -.50], hR: [.40, .70, -.60] }, 'o'],
      [.20, { hips: [20, 40, 0], spine: [12, 14, 0], chest: [14, 40, 0], head: [-10, 20, 0], root: [.02, -.34, .24], kR: [.06, 0, .56], aL: [.40, -.90, .20], fL: [.10, -.98, .10], aR: [.70, .20, -.68], fR: [.50, .30, -.80], hR: [.40, .20, -.89] }],
      [.34, { hips: [6, 10, 0], spine: [4, 0, 0], chest: [6, 6, 0], head: [-4, -4, 0], root: [0, -.12, .10], kR: [.02, 0, .24] }]]),
    // from the empty hand: he drops out of its way more than it moves him, a split of the legs and the sword straight up
    hurtL: ni(.44, [], [
      [.06, { hips: [4, 14, 8], spine: [6, 6, 8], chest: [6, 20, 12], neck: O3, head: [2, -30, 10], root: [-.16, -.10, 0], kL: [.04, 0, 0], kR: [.24, 0, 0], aL: [.30, -.80, .50], fL: [-.50, -.40, .76], hL: [0, .5, .86], aR: [.70, .60, .10], fR: [.20, .97, .10], hR: [.10, .98, -.10] }, 'o'],
      [.19, { hips: [8, 6, 4], chest: [8, 8, 4], head: [-6, -14, 4], root: [-.20, -.26, 0], kR: [.30, 0, 0] }]]),
    // from the sword hand: a whole sidestep, foot over foot, the point never off their throat
    hurtR: ni(.46, [], [
      [.07, { hips: [2, 22, -6], spine: [2, 8, -8], chest: [2, 26, -10], neck: O3, head: [0, -44, -6], root: [.18, .02, -.04], kL: [.20, .06, 0], kR: [-.04, .04, .08], aR: [.20, -.40, .89], fR: [-.40, .10, .90], hR: [-.50, .20, .84], aL: [.90, -.30, -.10], fL: [.80, -.40, .30], hL: [0, .5, .86] }, 'o'],
      [.20, { hips: [6, 12, -2], chest: [6, 12, -4], head: [-4, -20, -2], root: [.22, -.20, -.04], kL: [.24, 0, 0], kR: [-.10, 0, .10], aR: [.30, -.30, .90], fR: [-.10, .30, .95], hR: [-.30, .10, .95] }]]),
    // no cry and no stagger: a knee, a hand, the shoulder, and he is lying on his side as if he had been laid there
    die: ni(1.9, [[1.16, 'fall']], [
      [.12, { hips: [6, 20, 0], spine: [8, 6, 0], chest: [10, 10, 0], neck: O3, head: [10, -20, 0], root: [.02, -.10, 0], kL: [0, 0, -.12], kR: O3, aR: [.60, -.60, .50], fR: [.20, -.10, .97], hR: [.20, .10, .97], aL: [.10, -.70, .70], fL: [-.80, 0, .60], hL: [0, .5, .86] }, 'o'],
      [.42, { hips: [2, 30, 0], spine: [6, 6, 0], chest: [8, 10, 0], head: [0, -24, 0], root: [.02, -.34, .02], kL: [0, 0, -.06], kR: [.04, .06, .04], aR: [.50, -.80, .30], fR: [.20, -.60, .76], hR: [.30, -.40, .86] }, 'i'],
      [.70, { hips: [30, 20, 14], spine: [16, 0, 6], chest: [18, -6, 10], head: [20, -10, 6], root: [.12, -.42, .06], kL: [0, 0, -.14], kR: [.04, .06, .04], aL: [.44, -.60, .66], fL: [.20, -.90, .40], hL: [0, .2, .98], aR: [.60, -.50, .60], fR: [.30, -.70, .64] }],
      [1.14, { hips: [-10, 20, 62], spine: [6, 0, 10], chest: [6, 0, 10], neck: O3, head: [4, -6, 8], root: [.36, -.66, .04], kL: [-.02, .06, -.16], kR: [.02, .16, -.04], aL: [.80, .60, .10], fL: [.60, .60, .50], aR: [.10, -.50, .86], fR: [-.20, -.70, .70] }, 'i'],
      [1.45, { hips: [-10, 20, 80], root: [.40, -.68, .04] }, 'o']], { fade: .1, hold: true, full: true }),
  },
};

// ---- vampire: one black column with the heels together: he stands as people stand who have been painted; the foil hangs from two fingers, the cup is carried as if there were guests; to strike costs him an arm, never his posture
const VA = { aR: [.40, -.90, .10], fR: [.32, -.86, .40], hR: [.30, -.56, .77], aL: [.70, -.71, 0], fL: [.56, .20, .80], hL: [0, .98, .2] }, va = deed(VA);
const vampire = {
  stance: { ...VA, hips: [-1, -26, 0], spine: [-3, 0, 0], chest: [-5, 2, 0], neck: [2, 10, 0], head: [6, 16, -3], kL: [-.06, 0, .08], kR: [-.05, 0, -.04], root: [0, .02, 0] },
  runPose: { aR: [.44, -.84, -.32], fR: [.34, -.72, -.60], hR: [.24, -.30, -.92], aL: [.66, -.70, .30], fL: [.44, .34, .83], chest: [2, 0, 0], head: [-2, 0, 0] },
  gait: { walk: 2.2, lean: -3, runLean: 9, bob: .4, twist: .4, weave: 0, sway: .4, armSwing: .16, breathe: .2, breath: 6, step: 1.12 },
  moves: { idle: ['plain/idle2'], walk: { f: 'magic/walk-forward', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, run: { f: 'magic/run-forward' }, keep: { hips: [.9, 0, 0], spine: [1, .8, .5], chest: [1, .9, .6], neck: [1, .8, .6], head: [1, .8, .6], root: [1, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, 1, .95], right: 1 }, add: {}, rest: .4 },
  clips: {
    // the lunge of the schools: the arm first, the foot after it, the cup thrown up behind for a counterweight and not a drop lost
    swing1: va(.54, [[.07, 'whoosh'], [.17, 'hit']], [
      [.08, { hips: [0, -8, 0], spine: [0, -4, 0], chest: [0, -4, 0], neck: O3, head: [0, 14, 0], root: [0, -.06, -.04], kL: O3, kR: [0, .08, .10], aR: [.40, -.40, .82], fR: [.04, .20, .98], hR: [0, .10, .99], aL: [.70, -.40, -.60], fL: [.30, .80, -.50], hL: [0, .98, .2] }],
      [.17, { hips: [4, 40, 0], spine: [4, 10, 0], chest: [6, 18, 0], neck: [-2, -16, 0], head: [-6, -44, 0], root: [-.02, -.27, .30], kL: [.10, 0, -.36], kR: [.08, 0, .62], aR: [.26, .02, .97], fR: [.10, .02, .99], hR: [.04, .02, 1], aL: [.64, .36, -.68], fL: [.30, .86, -.40] }, 'i'],
      [.27, { hips: [4, 42, 0], chest: [6, 24, 0], head: [-6, -52, 0], root: [-.02, -.30, .34], aR: [.22, .06, .97], hR: [.02, .06, 1] }, 'o'],
      [.40, { hips: [0, 10, 0], spine: O3, chest: [0, 4, 0], neck: O3, head: [0, -10, 0], root: [0, -.08, .10], kL: [.02, 0, -.04], kR: [.02, .05, .20], aR: [.40, -.50, .76], fR: [.20, .10, .97], hR: [.10, .60, .79], aL: [.70, -.50, -.10], fL: [.40, .60, .69] }]]),
    // two turns of the wrist across a face, standing perfectly still; that they are cut they find out later
    swing2: va(.46, [[.05, 'whoosh'], [.14, 'hit']], [
      [.06, { hips: [0, 16, 0], spine: [0, 5, 0], chest: [1, 18, 0], neck: [0, -4, 0], head: [2, -24, -4], root: [0, -.02, -.07], kL: O3, kR: O3, aR: [.10, -.30, .95], fR: [-.60, .60, .54], hR: [-.90, .40, .10], aL: [.76, -.64, -.10], fL: [.60, .20, .77], hL: [0, .98, .2] }],
      [.14, { hips: [0, -2, 0], spine: [0, -3, 0], chest: [-2, -12, 0], neck: [0, 4, 0], head: [2, 18, 4], root: [0, -.01, .15], kL: O3, kR: [.02, 0, .24], aR: [.40, -.12, .91], fR: [.34, .10, .94], hR: [.16, -.02, .99] }, 'l'],
      [.18, { hips: [0, -7, 0], spine: [0, -5, 0], chest: [-3, -26, 0], neck: [0, 8, 0], head: [4, 32, 4], aR: [.66, 0, .75], fR: [.76, .20, .62], hR: [.94, -.20, .30] }, 'o'],
      [.25, { chest: [-3, -10, 0], head: [6, 14, 6], aR: [.50, -.20, .84], fR: [.40, .56, .72], hR: [.10, .99, .06] }],
      [.34, { hips: [0, 2, 0], chest: [-3, -14, 0], head: [6, 14, 6], root: [0, .02, .05], aR: [.60, -.50, .60], fR: [.60, -.30, .74], hR: [.70, -.60, .40] }, 'i']]),
    // a waltz step: once about on the heel, the coat a hand behind him, and the foil comes out of it level
    swing3: cut('gyre', { at: .24, wind: 1.2, after: 1.5, as: 'hit', fade: .08, keys: [[.05, { aR: [.20, -.60, .76], fR: [-.60, .20, .76], hR: [-.70, .40, .50], aL: [.70, -.60, .30], fL: [.40, .60, .69] }], [.16, { aR: [.60, -.20, .76], fR: [.40, 0, .90], hR: [.70, .02, .70], aL: [.86, -.10, .40], fL: [.60, .70, .30] }], [.245, { aR: [.70, .02, .70], fR: [.76, .04, .64], hR: [.80, .02, .60], aL: [.90, .10, -.30], fL: [.60, .80, 0] }, 'i'], [.42, { aR: [.86, -.10, .10], fR: [.80, -.30, .40], hR: [.70, -.40, .56], aL: [.76, -.56, .10], fL: [.40, .50, .77], chest: [-4, 0, 0], head: [-2, 0, 0] }]] }),
    // your health: the cup goes out and up to them at the length of the arm, the foil makes its little bow behind
    cast: va(.66, [[.08, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [0, 14, 0], spine: [2, 4, 0], chest: [6, 10, 0], neck: O3, head: [14, -14, -6], root: [0, -.03, -.04], kL: O3, kR: O3, aL: [.70, -.64, .30], fL: [.30, .10, .95], hL: [0, .98, .2], aR: [.60, -.76, -.10], fR: [.40, -.60, .66], hR: [.30, -.40, .86] }],
      [.23, { hips: [-2, -6, 0], spine: [-4, -4, 0], chest: [-6, -10, 0], neck: O3, head: [-4, 16, 4], root: [0, .05, .08], kL: [0, 0, .16], kR: O3, aL: [.72, .0, .70], fL: [.60, .26, .76], aR: [.70, -.50, -.50], fR: [.66, -.50, -.56], hR: [.60, -.44, -.66] }, 'i'],
      [.40, { chest: [-8, -16, 0], head: [-6, 22, 6], root: [0, .05, .08], aL: [.76, .16, .62], fL: [.66, .40, .64], aR: [.76, -.40, -.50], fR: [.74, -.40, -.54] }, 'o']]),
    // what is left in the cup, over them, from the elbow
    throw: va(.50, [[.07, 'whoosh'], [.18, 'throw']], [
      [.10, { hips: [0, -10, 0], spine: [0, -4, 0], chest: [2, -20, 0], neck: O3, head: [2, 30, 0], root: [0, -.03, -.03], kL: O3, kR: O3, aL: [-.06, -.56, .83], fL: [-.86, .20, .46], hL: [0, .98, .2], aR: [.56, -.80, -.20], fR: [.40, -.80, .40], hR: [.30, -.50, .80] }],
      [.185, { hips: [0, 12, 0], spine: [0, 4, 0], chest: [-2, 12, 0], neck: O3, head: [0, -20, 0], root: [0, 0, .08], kL: [0, 0, .14], kR: O3, aL: [.44, -.16, .88], fL: [.46, .06, .88], hL: [.2, .6, .76] }, 'i'],
      [.28, { chest: [-2, 22, 0], head: [0, -28, 0], aL: [.86, 0, .50], fL: [.90, .06, .42], hL: [.8, .5, .2] }, 'o']]),
    // a beat aside with the strong of the blade, the head drawn back from the noise
    guard: va(.44, [], [
      [.07, { hips: [-2, 14, 0], spine: [-5, 5, 0], chest: [-6, 16, 0], neck: [0, -4, 0], head: [2, -24, -8], root: [0, -.05, -.15], kL: O3, kR: [0, 0, -.14], aR: [.40, -.46, .79], fR: [-.10, .30, .94], hR: [-.30, .90, .30], aL: [.80, -.56, -.20], fL: [.60, .40, .69], hL: [0, .98, .2] }, 'o'],
      [.16, { hR: [.40, .86, .30], fR: [.20, .24, .95], hips: [-2, 4, 0], chest: [-6, -10, 0], head: [2, 8, -4], root: [0, -.06, -.17] }], [.27, { hR: [.50, .80, .30], root: [0, -.06, -.18] }]]),
    // more insulted than hurt: the sword hand to the side, and a look at what it brings away
    hurt: va(.54, [], [
      [.07, { hips: [4, 10, 0], spine: [6, 4, -6], chest: [8, 10, -8], neck: O3, head: [8, 14, -12], root: [-.03, -.06, -.12], kL: [0, 0, -.06], kR: [0, 0, -.14], aR: [.40, -.80, .40], fR: [-.70, .10, .70], hR: [.40, -.80, .40], aL: [.86, -.20, .30], fL: [.60, .50, .60], hL: [0, .98, .2] }, 'o'],
      [.26, { hips: [0, 4, 0], spine: [0, 0, -2], chest: [2, 4, -2], head: [22, -14, -4], root: [-.02, -.03, -.12], fR: [-.60, .20, .77], aL: [.70, -.60, .20], fL: [.40, .40, .82] }]]),
    // the other cheek: the face goes round with the blow, the cup out to the end of the arm to save it, and the face comes back
    hurt2: va(.54, [], [
      [.08, { hips: [-4, -12, 4], spine: [-6, -8, 6], chest: [-10, -18, 8], neck: [0, -14, 8], head: [-8, -36, 12], root: [.06, -.05, -.14], kL: [.06, 0, -.10], kR: [0, .05, -.04], aL: [.92, .20, .30], fL: [.86, .40, .30], hL: [.2, .95, 0], aR: [.70, -.66, -.30], fR: [.60, -.60, -.50], hR: [.50, -.60, -.60] }, 'o'],
      [.25, { hips: [0, -6, 0], spine: [2, -4, 2], chest: [4, -10, 2], neck: O3, head: [8, -20, 4], root: [.04, -.08, -.15], kR: [0, 0, -.10], aL: [.86, -.30, .40], fL: [.70, .30, .60], aR: [.60, -.80, -.10] }],
      [.38, { chest: [0, -2, 0], head: [-6, 4, 0], root: [.02, -.01, -.08] }]]),
    // from behind: he stops, very straight; only the coat goes on; then the head comes round by itself, over the shoulder, to see who dared
    hurtB: va(.60, [], [
      [.07, { hips: [-3, 0, 0], spine: [-8, 0, 0], chest: [-14, 0, 0], neck: [-4, 0, 0], head: [-14, 0, 0], root: [0, .03, .12], kL: [0, 0, .20], kR: O3, aR: [.70, -.70, -.10], fR: [.60, -.76, .20], hR: [.50, -.60, .60], aL: [.80, -.50, .30], fL: [.60, .30, .74], hL: [0, .98, .2] }, 'o'],
      [.24, { hips: [0, 14, 0], spine: [0, 12, 0], chest: [-4, 30, 0], neck: [0, 26, 0], head: [4, 46, -4], root: [0, .02, .12], kR: [0, 0, .06] }], [.40, { chest: [-4, 24, 0], neck: [0, 20, 0], head: [6, 38, -6] }]]),
    // on the side of the cup: it is lifted over the blow as one lifts a skirt over a puddle
    hurtL: va(.50, [], [
      [.07, { hips: [0, 8, 5], spine: [0, 4, 6], chest: [0, 10, 10], neck: O3, head: [4, -20, 10], root: [-.10, 0, -.02], kL: [-.04, 0, 0], kR: [.08, 0, 0], aL: [.70, .60, .30], fL: [.40, .90, .10], hL: [0, .98, .2], aR: [.56, -.80, .10], fR: [.50, -.80, .30], hR: [.60, -.60, .50] }, 'o'],
      [.24, { hips: [0, 2, 2], chest: [-2, 4, 4], head: [8, -12, 4], root: [-.08, .01, -.02], aL: [.80, .10, .40], fL: [.50, .60, .60] }]]),
    // on the side of the foil: a half turn away and the blade comes up between them, hilt at the hip, all without unbending
    hurtR: va(.48, [], [
      [.07, { hips: [0, 34, -4], spine: [0, 8, -6], chest: [0, 20, -8], neck: [0, -14, 0], head: [2, -40, -8], root: [.12, .02, -.06], kL: [.06, 0, -.04], kR: [.02, 0, .12], aR: [.50, -.80, -.20], fR: [.10, .10, .99], hR: [-.10, .60, .78], aL: [.92, -.30, .10], fL: [.80, .40, .40], hL: [0, .98, .2] }, 'o'],
      [.23, { hips: [0, 22, 0], chest: [-3, 10, -3], head: [4, -26, -4], root: [.11, .01, -.06], hR: [-.10, .84, .52] }]]),
    // the proudest fall of all: the cup is brought to the heart, one knee, the head the last thing to be lowered
    die: va(2.2, [[1.50, 'fall']], [
      [.14, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-10, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, .02, -.04], kL: O3, kR: O3, aR: [.80, -.50, .10], fR: [.60, -.70, .30], hR: [.50, -.70, .40], aL: [.36, -.92, .10], fL: [-.76, -.10, .64], hL: [0, .98, .2] }, 'o'],
      [.56, { hips: [0, 20, 0], spine: [0, 0, 0], chest: [-2, 0, 0], head: [-6, -10, 0], root: [0, -.46, .02], kL: [.06, 0, .30], kR: [.04, .06, -.30], aR: [.66, -.70, .20], fR: [.40, -.80, .40], hR: [.40, -.30, .86] }],
      [.92, { hips: [2, 20, 0], spine: [4, 0, 0], chest: [6, 0, 0], head: [14, -10, 0], root: [0, -.48, 0] }],
      [1.16, { hips: [8, 20, -24], spine: [8, 0, -8], chest: [8, 0, -10], head: [16, -8, -10], root: [-.14, -.56, 0], kL: [.06, 0, .24], kR: [.02, .04, -.30], aR: [.80, -.50, .30], fR: [.60, -.76, .20] }, 'i'],
      [1.50, { hips: [-4, 10, -74], spine: [0, 0, -8], chest: [2, 0, -8], neck: O3, head: [10, 0, -12], root: [-.38, -.92, 0], kL: [-.20, .14, .10], kR: [-.10, .04, -.10], aR: [.70, .70, .20], fR: [.60, .76, .20] }, 'i'],
      [1.85, { hips: [-4, 10, -82], root: [-.40, -.94, 0] }, 'o']], { fade: .12, hold: true, full: true }),
  },
};

export const OWN_B = { ranger, gunner, wizard, necromancer, carrion_witch, arcane_sorcerer, bard, monk, ninja, vampire };
