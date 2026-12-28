import { O3, act, deed as plain, poise , hit } from './kit.js';
import { deed } from './flow.js';
import { made, ramp, line } from './made.js';
import { REST } from '../motion.js';
import { qMul } from '../../core/math.js';
import { upright, told, flinch } from './tall.js';
import { limbs } from './poses.js';

// monk: a post driven into the ground: heels under him, back like a wall, the staff laid along the arm behind his shoulder and one open palm before his belly; he moves only when it hurts somebody
const MO = { aR: [.44, -.89, -.08], fR: [.46, -.80, -.38], hR: [.05, .97, -.23], aL: [.58, -.81, .04], fL: [.26, -.16, .95], hL: [0, .8, .6], hips: [0, -8, 0], spine: [-1, 0, 0], chest: [-3, 4, 0] }, mo = deed(MO, .035), sit = plain(MO), CAT = { root: [-.03, -.22, -.16], kL: [.02, 0, .08], kR: [.05, 0, -.12] }, KNEEL = { root: [0, -.52, .04], kL: [.05, 0, .30], kR: [.05, .05, -.34] }, SIT = { root: [0, -.80, -.14], kL: [.08, .03, .10], kR: [.10, .03, .10] };
// the trunk and the legs of a recorded kick or turn; the arms and the staff are told over it
const KICK = (at, mo = 'sword/kick', o = {}) => ({ parts: act(mo, at).parts, full: true, ...o });
// deeds told by the floor (tall.js): the right hand has the staff, the left the book
const tl = told({ ...MO, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] }, limbs([-.004, 1.406, .091], [[.032, 1.442, .091], [.184, 1.442, .031], [.262, 1.223, .035], [.391, 1.035, .103], [.440, .964, .129]], [[-.045, 1.442, .093], [-.199, 1.442, .030], [-.285, 1.219, .041], [-.411, 1.020, .105], [-.457, .947, .129]]), [1, 1, 1]);
const HELD = { aR: [.44, -.86, .24], fR: [.24, -.10, .96], hR: [.06, .99, .06], aL: [.52, -.80, .30], fL: [.10, .06, .99], hL: [0, .8, .6] };          // his arms while he is struck
// the same for a deed that ends with his right side turned away: the staff is told from the breast, and would end behind him
const turned = deed({ ...MO, aR: [.26, -.88, .40], fR: [-.10, .04, .99], hR: [.06, .99, .06] }, .035);
// how he plants himself: drawn back on the hind leg; the left knee forward; both knees wide, as on a horse
const BACK = { root: [-.05, -.16, -.10], kL: [.03, 0, .10], kR: [.08, 0, -.14] }, BOW = { root: [.03, -.28, .18], kL: [.05, 0, .36], kR: [.06, 0, -.16] }, HORSE = { root: [0, -.32, 0], kL: [.24, 0, .06], kR: [.24, 0, -.04] };
// a kicker tips away from his kick, but he does not lie down for it: whatever the back leans beyond so many degrees is taken off all of him over the hips, and the legs go where they went
const TQ = new Float64Array(8), LEAN = 34, upTo = (o, most = LEAN) => { let x = 0, z = 0, y = 0; for (const i of [4, 8]) { const a = o[i], b = o[i + 1], c = o[i + 2], w = o[i + 3]; x += 2 * (a * b - w * c); y += 1 - 2 * (a * a + c * c); z += 2 * (b * c + w * a); }
  const r = Math.hypot(x, z), A = Math.atan2(r, y) - most * Math.PI / 180; if (A <= 0 || r < 1e-6) return; const s = Math.sin(A / 2) / r; TQ[4] = -z * s; TQ[5] = 0; TQ[6] = x * s; TQ[7] = Math.cos(A / 2); for (let i = 0; i < 52; i += 4) { qMul(TQ, 0, TQ, 4, o, i); for (let c = 0; c < 4; c++) o[i + c] = TQ[c]; } };
// a side kick that was thrown once, straight ahead: he stands on its heel and is turned a whole round with the leg out
const CRANE = made('great/kick2', .92, line([[0, .10], [.17, .50], [.27, .63], [.60, .63], [.77, 1.02], [.92, 1.50]]), (o, t, b) => {
  const k = ramp(t, .02, .22) * (1 - ramp(t, .70, .92)), w = ramp(t, .20, .29) * (1 - ramp(t, .60, .78)); b.go(o, -.22 * k, 0, -.60 * k);
  if (w > 0) { const F = [o[60] + .06, o[61] - .04, o[62] + 1.10], N = [-1, .1, 0]; for (let c = 0; c < 3; c++) { o[63 + c] += (F[c] - o[63 + c]) * w; o[71 + c] += (N[c] - o[71 + c]) * w; } }
  b.turn(o, [0, 360 * ramp(t, .18, .62), 0], [o[66], 0, o[68]]); upTo(o);
});
// the same kick thrown in the air: he lies on his side behind the heel, half his own height up, and the foot he jumped from is folded under him; then the heel comes down as his next step
const FLYING = made('great/kick2', .86, line([[0, .10], [.16, .34], [.24, .56], [.34, .78], [.52, .84], [.66, 1.16], [.86, 1.64]]), (o, t, b) => {
  const k = ramp(t, .02, .24) * (1 - ramp(t, .60, .84)), up = ramp(t, .20, .30) * (1 - ramp(t, .37, .50)); b.go(o, -.20 * k, .34 * up - .22 * ramp(t, .04, .14) * (1 - ramp(t, .16, .26)) - .05 * ramp(t, .46, .56) * (1 - ramp(t, .64, .80)), -.56 * k);
  if (up > 0) b.foot(o, 'R', [-.12, -.52, .10], [-.1, -.3, 1], up, 50);
  if (up < 1) for (const i of [64, 67]) o[i] = Math.max(o[i], REST[i - 60]); upTo(o, 38);
});
// a kick from where he stands: the recording steps into it, he does not. The boot he stands on is where it was, the other goes from its own place up into the kick and back down onto it. at: [[second, second of the recording]...], over: [[second, how far the hips are ahead of where they stand]...], go: [from, to] the boot leaves the floor, back: [from, to] it comes home
const SPOT = [[.25, .06, 14], [-.18, -.12, -27]], stand = (o, q, w) => {          // boot q (0 left, 1 right) on its own spot by w: where it is, how far it is turned out, its knee over it
  if (w <= 0) return; const [x, z, y] = SPOT[q], p = 63 + q * 3, k = 71 + q * 3, f = 52 + q * 4, a = y * Math.PI / 180, T = [0, Math.sin(a / 2), 0, Math.cos(a / 2)], g = o[f + 1] * T[1] + o[f + 3] * T[3] < 0 ? -1 : 1; let l = 0;
  [x, REST[p - 59], z].forEach((v, c) => { o[p + c] += (v - o[p + c]) * w; }); [Math.sin(a), 0, Math.cos(a)].forEach((v, c) => { o[k + c] += (v - o[k + c]) * w; }); for (let c = 0; c < 4; c++) { o[f + c] = o[f + c] * (1 - w) + T[c] * g * w; l += o[f + c] ** 2; } l = Math.sqrt(l) || 1; for (let c = 0; c < 4; c++) o[f + c] /= l;
};
const FROM_HERE = (mo, at, over, go, back) => made(mo, at.at(-1)[0], line(at), (o, t, b) => { b.go(o, 0, -.05 * ramp(t, .0, .05) * (1 - ramp(t, .08, .16)), line(over)(t) - o[62]); stand(o, 0, 1); stand(o, 1, 1 - ramp(t, ...go) + ramp(t, ...back)); upTo(o); });
const BALL = .13, onBall = (o, up) => {          // the right boot turns on its ball: the ball stays where it is when he stands, the heel comes up by so many degrees, and the ankle goes round it, and all of him with the ankle
  const [x, z, y] = SPOT[1], h = REST[7], a0 = y * Math.PI / 180, [qx, qy, qz, qw] = o.slice(56, 60), a = Math.atan2(2 * (qx * qz + qw * qy), 1 - 2 * (qx * qx + qy * qy)), p = up * Math.PI / 180, r = BALL * Math.cos(p) - h * Math.sin(p), sa = Math.sin(a / 2), ca = Math.cos(a / 2), sp = Math.sin(p / 2), cp = Math.cos(p / 2);
  o[56] = ca * sp; o[57] = sa * cp; o[58] = -sa * sp; o[59] = ca * cp;
  return [x + BALL * Math.sin(a0) - r * Math.sin(a), h * Math.cos(p) + BALL * Math.sin(p), z + BALL * Math.cos(a0) - r * Math.cos(a)];
};
// (`deep` and `flat` on a kick tell the rig to leave the boots where they are told: it pulls two boots that are too far apart towards each other, and a kick is nothing but that; it dragged him over the floor by the leg he stood on.)
// the wheel: recorded with his left side to them; he is turned to face them first and has the whole round before him, on the right boot, which turns on its ball where it stands
const WHEEL = made('monk/attack-wheel-heel', .84, line([[0, .02], [.14, .24], [.31, .565], [.42, .67], [.84, 1.03]]), (o, t, b) => {
  b.turn(o, [0, -73 * (1 - ramp(t, .0, .17)), 0], [o[66], 0, o[68]]); const w = 1 - ramp(t, .04, .16) + ramp(t, .62, .80), R = [o[66], o[67], o[68]]; stand(o, 1, w); const B = onBall(o, 24 * (ramp(t, .03, .10) - ramp(t, .66, .80))); [o[66], o[67], o[68]] = R; b.go(o, B[0] - R[0], 0, B[2] - R[2]); o[66] = B[0]; o[67] = B[1]; o[68] = B[2]; stand(o, 0, 1 - ramp(t, .04, .15) + ramp(t, .54, .70)); o[64] += .09 * ramp(t, .01, .05) * (1 - ramp(t, .07, .16)) + .05 * ramp(t, .54, .60) * (1 - ramp(t, .62, .70));
});
// over a whole recorded trunk the staff arm goes home to where it truly hangs before him, not to the word for it, which would put the staff behind his back for a moment
const round = deed({ ...MO, fL: [-.24, -.14, .96], aR: [.44, -.89, .12], fR: [.32, -.12, .94], hR: [0, .999, .04] }, .035);
export default upright({
  // the only one who stands on both feet alike, like a post: he sinks a finger's breadth with his breath and rises again
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(10.8, { root: [0, -.004, 0], aR: [.44, -.89, .12], fR: [.32, -.12, .94], hR: [0, 1, .04], aL: [.32, -.93, -.18], fL: [-.74, -.04, .67], hL: [-.8, .4, .45] }, { root: [0, -.018, 0], chest: [-1.5, 0, 0] }, null, .36),
  stance: { ...MO, neck: O3, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] },
  runPose: { aR: [.80, -.52, .30], fR: [.92, -.26, .10], hR: [.86, .50, -.10], aL: [.44, -.86, .26], fL: [.10, -.20, .97], chest: [0, 0, 0] },
  gait: { step: 1, carry: { L: [11, 13], R: [11, 12], turn: [24, 6], late: .10, hand: .3 }, walk: 2.2, lean: 0, runLean: 5, bob: .5, twist: .4, weave: 0, sway: .3, armSwing: .03, breathe: .8, breath: 1.16 },
  moves: { idle: ['axe/unarmed-idle'], track: { stand: .08, walk: .11, run: .08 }, walk: { f: 'plain/walkingb', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.9, 0, 0], spine: [.9, .8, .5], chest: [.9, .9, .6], neck: [.9, .8, .6], head: [.9, .8, .5], root: [.9, 0, 0], kL: [0, 0, 0], kR: [0, 0, 0], left: [1, 1, .9], right: 1 }, add: {}, rest: .6 },
  clips: {
    // the wheel of the law: the lotus goes over from right to left on nothing but two wrists and a hip, and comes back the way it went
    swing1: { ...act('strike/attack-two-handed-horizontal-swing', [[0, .20], [.09, .42], [.185, .60], [.28, .72], [.46, 1.02], [.68, 1.44]], hit(.185, .1), { out: .24, full: true, steps: [[.03, .16, 'L', .06], [.38, .54, 'L', .05, 0, 'home'], [.46, .62, 'R', .05, 0, 'home']] }), keys: [
      [.09, { aL: [.40, -.74, .54], fL: [-.30, .10, .95], hL: [0, .8, .6], aR: [.86, -.10, -.20], fR: [.72, .30, -.50], hR: [.70, .34, -.60] }],
      [.185, { aL: [.74, -.62, .26], fL: [.50, .10, .86], aR: [.24, -.14, .94], fR: [.14, .02, .98], hR: [.18, .04, .98] }, 'l'],
      [.30, { aL: [.84, -.52, -.14], fL: [.70, .10, .70], aR: [-.02, -.34, .92], fR: [-.40, -.14, .90], hR: [-.66, -.16, .74] }, 'o'],
      [.50, { aL: [.60, -.78, .10], fL: [.26, -.10, .96], aR: [.36, -.84, .40], fR: [.10, -.20, .97], hR: [-.10, .80, .58] }]] },
    // the bar of a gate: level, straight into the breastbone, front foot and lotus landing together
    swing2: act('strike/attack-staff-combo', [[0, .76], [.09, .86], [.19, 1.12], [.28, 1.26], [.46, 1.58], [.70, 1.96]], hit(.19, .1), { out: .26, full: true, steps: [[.03, .17, 'L', .06], [.28, .44, 'L', .06, 0, 'home'], [.36, .50, 'R', .05, 0, 'home']], keys: [[.19, { chest: [0, 0, 0] }], [.28, { chest: [0, 10, 0] }], [.42, { chest: [0, 0, 0] }]] }),
    // the crane: he lets them come, the knee, and the whole sole into the breastbone; the leg stays there as long as it takes to see it, and goes back to where it stood
    swing3: mo(.72, [[.08, 'whoosh'], [.20, 'hit']], [
      [.10, { aR: [.66, -.70, .20], fR: [.62, -.30, .60], hR: [.12, .99, .06], aL: [.30, -.60, .74], fL: [-.30, .30, .90] }],
      [.20, { aR: [.74, -.62, .14], fR: [.74, -.44, .40], hR: [.10, .95, .28], aL: [.54, -.80, -.30], fL: [.20, -.20, .95] }],
      [.34, { aR: [.76, -.62, .08], fR: [.76, -.44, .34], hR: [.16, .93, .32], aL: [.60, -.76, -.36], fL: [.30, -.06, .94] }],
      [.50, { aR: [.60, -.76, .10], fR: [.60, -.56, .40], hR: [.10, .98, .12], aL: [.56, -.80, -.10], fL: [.30, -.05, .95] }]], { parts: [FROM_HERE('sword/kick', [[0, .30], [.20, .54], [.34, .64], [.52, .76], [.72, .80]], [[0, .02], [.10, .02], [.20, .16], [.34, .15], [.52, .0], [.72, .0]], [.02, .13], [.35, .49])], full: true, flat: true, loose: true, fade: .09, out: .30 }),
    // the wheel: once right round on his own heel, all of it at once, and the other heel comes over at the height of their ears; the staff stays where it is, along the arm behind the shoulder: it is the axle. Then he stands as if nobody had moved
    swing4: round(.84, [[.14, 'whoosh'], [.27, 'hit']], [
      [.12, { aR: [.50, -.84, .20], fR: [.40, -.70, .30], hR: [.05, .99, .0], aL: [.30, -.60, .70], fL: [-.50, .10, .84] }],
      [.21, { aR: [.44, -.88, .10], fR: [.40, -.84, .10], hR: [.04, .99, .06], aL: [.20, -.94, -.20], fL: [.14, -.36, .92] }],
      [.30, { aL: [.22, -.94, -.20], fL: [.20, -.36, .91] }],
      [.44, { aR: [.46, -.88, .06], fR: [.42, -.84, .06], hR: [.05, .99, .02], aL: [.86, -.40, -.10], fL: [.80, .06, .40] }],
      [.64, { aL: [.60, -.74, .16], fL: [.24, -.06, .96] }]], { parts: [WHEEL], full: true, deep: true, loose: true, fade: .08, home: .74, out: .36 }),
    // the palm is drawn back to the hip with the whole shoulder behind it; then he steps, the staff goes away behind him, and the open hand goes out, slowly at the end, as one opens a door somebody sleeps behind
    cast: mo(.74, [[.12, 'whoosh'], [.26, 'cast']], [
      [.14, { root: [-.04, -.10, -.12], kL: [.02, 0, .02], kR: [.06, 0, -.08], hips: [0, 18, 0], spine: [0, 6, 0], chest: [-4, 26, 0], aL: [.70, -.66, -.28], fL: [.36, .30, .88], aR: [.50, -.50, .60], fR: [.44, .0, .90], hR: [.10, .99, .10] }],
      [.27, { root: [.03, -.26, .22], kL: [.04, 0, .42], kR: [.06, 0, -.14], hips: [8, -14, 0], spine: [6, -6, 0], chest: [8, -22, 0], aL: [.04, .02, .99], fL: [-.04, .10, .99], aR: [.88, -.20, -.44], fR: [.84, .0, -.54], hR: [.62, .54, -.57] }],
      [.44, { root: [.03, -.29, .25], hips: [8, -16, 0], spine: [6, -6, 0], chest: [10, -26, 0], aL: [.04, .06, .99], fL: [-.02, .20, .97], aR: [.88, -.20, -.44], fR: [.84, .04, -.54], hR: [.60, .60, -.53] }, 'o'],
      [.58, { root: [.01, -.14, .10], kL: [.02, 0, .24], hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 2, 0], aL: [.50, -.30, .80], fL: [.20, .10, .96], hR: [.30, .94, -.16] }]]),
    // one sows like this: the hand comes from the far shoulder, opens on the way and is empty before the arm is straight
    throw: mo(.50, [[.07, 'whoosh'], [.18, 'throw']], [
      [.09, { root: [-.03, -.12, -.06], kL: [.02, 0, .08], kR: [.06, 0, -.06], hips: [2, -20, 0], spine: [2, -8, 0], chest: [6, -28, 0], aL: [-.15, -.40, .90], fL: [-.88, .06, .44], aR: [.66, -.62, -.35], fR: [.60, -.50, -.55], hR: [.45, .80, -.40] }],
      [.185, { root: [.03, -.22, .12], kL: [.06, 0, .26], kR: [.04, 0, -.08], hips: [6, 10, 0], spine: [4, 6, 0], chest: [6, 14, 0], aL: [.28, -.10, .95], fL: [.32, .06, .94], hR: [.55, .74, -.38] }],
      [.26, { root: [.03, -.24, .13], hips: [4, 16, 0], chest: [2, 30, 0], aL: [.82, -.02, .52], fL: [.90, .10, .40] }, 'o'],
      [.36, { root: [.01, -.14, .06], hips: [2, 8, 0], chest: [0, 18, 0], aL: [.80, -.40, .40], fL: [.60, .10, .78] }]]),
    // he sits down to it: legs folded, the back stays straight for one breath more, the staff is laid down beside him like something lent; then the breath goes out of him, the forehead goes to the ground, he tips off it and one leg slides out from under him: he lies as long as he was
    die: sit(2.2, [[1.42, 'fall']], [
      [.14, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], neck: O3, head: [14, 0, 0], root: [0, -.16, -.04], kL: O3, kR: O3, aR: [.80, -.56, .16], fR: [.70, -.30, .64], hR: [.42, .90, .05], aL: [.30, -.70, .64], fL: [-.50, .30, .80], hL: [0, .8, .6] }, 'o'],
      [.54, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [0, 0, 0], head: [6, 0, 0], root: [0, -.84, -.10], kL: [.12, .10, .18], kR: [.14, .10, .22], aR: [.88, -.46, .06], fR: [.86, -.46, .20], hR: [.80, .06, .60], aL: [.50, -.80, .30], fL: [-.20, -.20, .96] }],
      [.80, { hips: [4, 0, -2], spine: [6, 0, -3], chest: [10, 0, -4], head: [18, 0, -6], root: [0, -.86, -.10], aR: [.88, -.48, .06], fR: [.88, -.46, .12], hR: [.80, -.03, .60] }],
      [1.10, { hips: [26, 0, 6], spine: [20, 0, 4], chest: [20, 0, 4], neck: [6, 0, 0], head: [8, 0, 0], root: [0, -.86, -.06], aR: [.88, -.20, .44], fR: [.86, -.24, .46], hR: [.80, .06, .60], aL: [.50, -.40, .76], fL: [.10, -.50, .86] }, 'i'],
      [1.42, { hips: [14, 14, 62], spine: [10, 0, 10], chest: [8, 0, 10], neck: O3, head: [0, 14, 8], root: [.22, -.92, -.02], kL: [.44, .10, .14], kR: [-.10, .10, .20], aR: [.40, .10, .90], fR: [.30, .0, .95], hR: [.30, .0, .95], aL: [.80, .0, .60], fL: [.40, -.20, .90] }, 'i'],
      [1.80, { hips: [6, 14, 82], spine: [6, 0, 6], chest: [4, 0, 4], head: [-6, 18, 6], root: [.28, -.95, -.02], kL: [.86, .03, .10], kR: [-.14, .06, .20], aR: [.40, .20, .88], fR: [.30, .10, .95], aL: [.70, -.10, .70], fL: [.30, -.40, .86] }, 'o']], { fade: .12, hold: true, full: true, stones: [[1.42, 2.4]] }),
    // head back, the hand high, and he lets it run into his mouth from up there so that nothing touches his lips; the staff waits
    drink: mo(.74, [[.3, 'cast']], [
      [.14, { root: [0, -.08, 0], hips: [2, -4, 0], spine: [2, 0, 0], chest: [6, -8, 0], neck: [6, 0, 0], head: [10, 6, 0], aL: [.30, -.70, .60], fL: [-.40, .20, .88], aR: [.60, -.74, -.10], fR: [.52, -.24, .80], hR: [.14, .99, .02] }],
      [.30, { root: [0, -.04, -.05], hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-8, -6, 0], neck: [-6, 0, 0], head: [-16, 4, 0], aL: [.20, .28, .94], fL: [-.22, .93, .28] }],
      [.44, { root: [0, -.03, -.06], chest: [-11, -6, 0], head: [-24, 4, 0], aL: [.18, .36, .92], fL: [-.26, .95, .16] }, 'o'],
      [.58, { root: [0, -.08, 0], hips: O3, spine: O3, chest: [4, 0, 0], neck: [4, 0, 0], head: [8, 0, 0], aL: [.44, -.70, .50], fL: [.10, .06, .98] }]]),
    // everything up: he gets out of his knees onto his toes, the lotus as high as it will go and the book beside it
    raise: mo(.84, [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { root: [0, -.30, -.02], kL: [.16, 0, .04], kR: [.16, 0, -.06], hips: [10, -6, 0], spine: [8, 0, 0], chest: [12, -10, 0], aR: [.56, -.60, .56], fR: [.30, .20, .90], hR: [.44, .86, .20], aL: [.30, -.80, .50], fL: [-.40, -.10, .90] }],
      [.36, { root: [0, .05, .04], kL: [.16, .06, .04], kR: [.16, .06, -.06], hips: [-6, 0, 0], spine: [-6, 0, 0], chest: [-10, 4, 0], neck: [-4, 0, 0], head: [-16, 0, 0], aR: [.52, .84, .10], fR: [.22, .97, .05], hR: [.08, .99, .05], aL: [.60, .60, .50], fL: [.34, .84, .42] }],
      [.52, { root: [0, .02, .02], chest: [-13, 6, 0], head: [-20, 0, 0], aR: [.60, .78, .04], fR: [.34, .93, 0], hR: [.16, .98, 0], aL: [.72, .50, .46], fL: [.50, .74, .44] }, 'o'],
      [.66, { root: [0, -.16, 0], kL: [.12, 0, .04], kR: [.12, 0, -.06], hips: [2, 0, 0], spine: O3, chest: [2, 0, 0], neck: O3, head: [-2, 0, 0], aR: [.84, -.20, .30], fR: [.70, .30, .60], hR: [.30, .95, 0], aL: [.80, -.40, .40], fL: [.50, .20, .84] }]]),
    // the foot of the staff on the ground before him, once, and both knees go out with it
    slam: tl(.84, [[.18, 'whoosh'], [.34, 'cast']], [
      [.18, { hips: [-4, -8, 0], chest: [-8, -12, 0], look: [-2, 0, 0], root: [.02, .03, -.05], kL: [.02, 0, .02], kR: [.05, .16, .06], R: [[-.44, .34, .80], [-.10, .74, .66], [-.16, .98, -.06]], L: [[.60, -.50, .60], [.20, .40, .88]] }],
      [.27, { hips: [2, -2, 0], chest: [2, -2, 0], look: [4, 0, 0], root: [0, -.06, .02], kR: [.05, .02, -.02], R: [[-.38, -.16, .90], [-.14, .20, .96], [-.08, .99, .06]] }, 'l'],
      [.34, { hips: [6, 2, 0], chest: [14, 4, 0], look: [6, 0, 0], root: [0, -.20, .06], kL: [.08, 0, .18], kR: [.09, 0, -.07], R: [[-.30, -.76, .58], [-.08, -.58, .81], [-.03, .995, .08]], L: [[.90, -.20, .38], [.80, .20, .56]] }, 'l'],
      [.50, { hips: [4, 2, 0], chest: [8, 4, 0], look: [0, 0, 0], root: [0, -.13, .05], R: [[-.32, -.72, .61], [-.09, -.48, .87], [-.03, .995, .07]], L: [[.94, -.06, .32], [.86, .30, .40]] }, 'o'],
      [.66, { hips: [0, -4, 0], chest: [0, 0, 0], root: [0, -.05, .02], kL: [.02, 0, .08], kR: [.03, 0, -.04], R: [[-.46, -.78, .42], [-.22, -.24, .95], [-.05, .99, .05]], L: [[.62, -.68, .40], [.26, 0, .96]] }]]),
    // the staff laid across, and the whole of him leans on it: a bar put before a door
    push: mo(.70, [[.14, 'whoosh'], [.26, 'cast']], [
      [.07, { root: [-.01, -.10, -.06], aR: [.82, -.50, .28], fR: [.60, -.16, .78], hR: [-.30, .50, .80] }, 'l'],
      [.14, { root: [-.02, -.20, -.12], kL: [.02, 0, .10], kR: [.10, 0, -.16], hips: [2, -8, 0], spine: [2, -4, 0], chest: [2, -10, 0], aR: [.62, -.70, .10], fR: [-.40, .10, .90], hR: [-.96, .22, .06], aL: [.66, -.74, -.06], fL: [.0, .36, .93] }],
      [.265, { root: [.02, -.28, .20], kL: [.05, 0, .38], kR: [.06, 0, -.16], hips: [10, 6, 0], spine: [6, 6, 0], chest: [8, 12, 0], aR: [-.02, -.34, .94], fR: [-.24, -.04, .97], hR: [-.98, .10, -.12], aL: [.46, -.20, .86], fL: [.20, .26, .95] }],
      [.44, { root: [.02, -.32, .25], hips: [12, 8, 0], chest: [10, 14, 0], aR: [-.04, -.30, .95], hR: [-.98, .04, -.16] }, 'o'],
      [.565, { root: [.01, -.14, .10], hips: [5, 2, 0], spine: [2, 2, 0], chest: [4, 6, 0], aR: [.70, -.50, .50], fR: [.60, -.20, .77], hR: [-.50, .50, .70] }]]),
    // he sits down on his heels, lays the staff over his knees and the book to his forehead, and gets up when he has finished
    pray: tl(2.2, [[.9, 'cast']], [
      [.30, { hips: [0, 0, 0], chest: [0, 0, 0], look: [4, 0, 0], root: [0, -.03, 0], kL: [.0, 0, .03], kR: [.01, 0, -.01], R: [[-.42, -.80, .42], [-.10, -.40, .91], [-.02, .998, .05]], L: [[.34, -.80, .50], [-.50, .30, .81]] }],
      [.58, { chest: [-3, 0, 0], look: [-6, 0, 0], root: [0, -.01, 0], L: [[.26, -.62, .74], [-.44, .70, .56]] }],
      [.92, { hips: [15, 0, 0], chest: [38, 0, 0], look: [40, 0, 0], root: [0, -.03, -.07], R: [[-.36, -.72, .60], [-.08, -.38, .92], [-.02, .996, .09]], L: [[.24, -.62, .74], [-.44, .55, .71]] }],
      [1.32, { hips: [15, 0, 0], chest: [40, 0, 0], look: [44, 0, 0], R: [[-.36, -.72, .60], [-.08, -.38, .92], [-.02, .996, .09]], L: [[.24, -.64, .73], [-.44, .53, .72]] }, 's'],
      [1.74, { hips: [0, 0, 0], chest: [-3, 0, 0], look: [-4, 0, 0], root: [0, -.02, 0], R: [[-.42, -.80, .42], [-.10, -.40, .91], [-.02, .998, .05]], L: [[.32, -.76, .56], [-.36, .34, .87]] }]]),
    // one short word: the knee up, the foot down so that the floor hears it, and the staff gone behind his back like a tail
    roar: mo(1.06, [[.2, 'roar'], [.34, 'cast']], [
      [.18, { root: [.09, -.06, -.02], kL: O3, kR: [.10, .50, .16], hips: [4, -10, 0], spine: [6, 0, 0], chest: [10, -14, 0], aR: [.40, -.40, .80], fR: [-.10, .40, .90], hR: [.50, .84, .10], aL: [.30, -.50, .80], fL: [-.50, .30, .80] }],
      [.335, { root: [-.02, -.38, .06], kL: [.20, 0, -.02], kR: [.26, 0, .16], hips: [2, -14, 0], spine: [-4, -8, 0], chest: [-8, -18, 0], neck: [-2, 14, 0], head: [-6, 26, 0], aR: [.84, -.30, -.44], fR: [.60, -.20, -.77], hR: [.46, .10, -.88], aL: [.50, .06, .86], fL: [.10, .60, .80] }],
      [.52, { root: [-.02, -.41, .08], spine: [-6, -10, 0], chest: [-11, -22, 0], head: [-10, 30, 0], aL: [.46, .16, .88], fL: [.14, .54, .84], hR: [.42, .20, -.88] }, 'o'],
      [.78, { root: [-.01, -.32, .05], chest: [-4, -14, 0], head: [-4, 20, 0], aL: [.50, -.20, .84], hR: [.40, .44, -.80] }]]),
    // he was sitting there all the time, legs folded, the staff over his knees; he opens his eyes, sets it upright and gets up along it
    wake: mo(2.6, [], [
      [.04, { root: [0, -.80, -.12], kL: [.08, .08, .10], kR: [.10, .08, .10], hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: [6, 0, 0], head: [16, 0, 0], aR: [.30, -.56, .77], fR: [-.20, .02, .98], hR: [-.98, .06, .10], aL: [.42, -.90, .08], fL: [.10, -.10, .99] }],
      [.80, { chest: [2, 0, 0], neck: O3, head: [2, 0, 0], root: [0, -.79, -.12] }],
      [1.30, { root: [0, -.76, -.12], chest: [2, -8, 0], head: [-6, 10, 0], aR: [.60, .36, .72], fR: [.24, .84, .46], hR: [.14, .99, 0] }],
      [1.75, { root: [0, -.40, 0], kL: [.06, 0, .22], kR: [.05, .05, -.20], hips: [16, 0, 0], spine: [8, 0, 0], chest: [8, -6, 0], aR: [.56, .10, .80], fR: [.30, .50, .80], hR: [.12, .99, 0] }],
      [2.15, { root: [0, -.08, .02], kL: [.02, 0, .10], kR: [.02, 0, -.04], hips: [2, 0, 0], spine: O3, chest: [-4, 4, 0], neck: O3, head: [-6, -6, 0], aR: [.60, -.70, .10], fR: [.50, -.30, .80] }]], { out: .4, full: true }),
    // struck: the breath goes, the back stays where it is
    hurt: flinch('magic/react-small-from-front', .04, .75, 1.6, { hips: [-3, 0, 0], spine: [-4, 0, 0], chest: [-4, 0, 0], neck: [0, 0, 0], head: [4, 0, 0], ...HELD }), hurt2: flinch('axe/react-large-from-left', .03, .7, 1.5, { hips: [-13, 0, 6], spine: [-13, 0, 4], chest: [-12, 0, 4], neck: [2, 0, 0], head: [6, 0, 0], ...HELD }),
    // the staff goes up before him like the post of a door, and the open palm behind it
    guard: tl(.36, [], [
      [.07, { hips: [2, -6, 0], chest: [4, 6, 0], look: [2, 0, 0], root: [0, -.07, -.05], kL: [.03, 0, .12], kR: [.05, 0, -.12], R: [[-.14, -.52, .84], [.16, .06, .98], [.22, .97, -.06]], L: [[.40, -.62, .68], [-.44, .40, .80]] }, 'o'],
      [.18, { hips: [0, -8, 0], chest: [0, 8, 0], root: [0, -.09, -.09], R: [[-.12, -.56, .82], [.18, .04, .98], [.24, .97, -.02]] }, 'o'],
      [.27, { hips: [0, -8, 0], chest: [-1, 6, 0], root: [0, -.07, -.03], kL: [.02, 0, .08], kR: [.03, 0, -.06], R: [[-.30, -.74, .60], [-.02, -.10, .99], [.10, .99, .0]], L: [[.48, -.76, .44], [0, .10, .99]] }]], { out: .16 }),

    // up with both knees and the staff over his head, down with all of it
    leap: tl(.86, [[.10, 'jump'], [.58, 'hit']], [
      [.10, { hips: [10, -8, 0], chest: [16, -12, 0], look: [-4, 0, 0], root: [0, -.26, .02], kL: [.05, 0, .10], kR: [.05, 0, -.10], R: [[-.56, -.70, -.44], [-.44, -.50, -.74], [-.50, .30, -.80]], L: [[.40, -.80, .40], [0, 0, .99]] }, 'o'],
      [.34, { hips: [-4, 0, 0], chest: [-10, -8, 0], look: [4, 0, 0], root: [0, .05, 0], kL: [.08, .44, .20], kR: [.08, .52, .04], R: [[-.40, .86, .10], [-.10, .97, -.10], [-.10, .70, -.70]], L: [[.70, .30, .60], [.40, .60, .70]] }],
      [.51, { hips: [4, 0, 0], chest: [6, 0, 0], look: [6, 0, 0], root: [0, -.04, .06], kL: [.08, .10, .26], kR: [.08, .14, -.06], R: [[-.30, .30, .90], [-.10, .20, .97], [-.05, .40, .91]] }, 'l'],
      [.585, { hips: [8, 6, 0], chest: [22, 10, 0], look: [6, 0, 0], root: [0, -.34, .12], kL: [.08, 0, .32], kR: [.09, 0, -.12], R: [[-.22, -.62, .75], [-.05, -.62, .78], [0, -.56, .83]], L: [[.84, -.20, -.30], [.80, .20, .50]] }, 'l'],
      [.68, { hips: [5, 4, 0], chest: [14, 8, 0], look: [0, 0, 0], root: [0, -.20, .10], R: [[-.26, -.66, .71], [-.08, -.50, .86], [-.02, -.20, .98]] }, 's'],
      [.76, { hips: [1, -4, 0], chest: [3, 4, 0], root: [0, -.08, .04], kL: [.03, 0, .14], kR: [.04, 0, -.06], R: [[-.42, -.80, .42], [-.20, -.30, .93], [-.10, .80, .60]], L: [[.60, -.74, .20], [.26, -.06, .96]] }]], { full: true }),
    // a shoulder put forward and the staff left behind: three steps of it are one
    dash: mo(.44, [[.02, 'whoosh']], [
      [.09, { root: [0, -.24, .16], kL: [0, .06, .52], kR: [.02, .10, -.40], hips: [18, 14, 0], spine: [8, 8, 0], chest: [10, 24, 0], aR: [.40, -.80, .40], fR: [.60, -.60, .50], hR: [.80, .10, -.60], aL: [.60, -.60, -.50], fL: [.40, .10, .90] }],
      [.24, { root: [0, -.30, .24], kL: [0, 0, .66], kR: [.02, .16, -.62], hips: [22, 20, 0], chest: [14, 30, 0], aR: [.30, -.84, .44], hR: [.76, .16, -.62], aL: [.66, -.40, -.62], fL: [.60, .10, .60] }],
      [.33, { root: [0, -.24, .10], kL: [.02, 0, .40], kR: [.04, .06, -.20], hips: [8, 4, 0], chest: [6, 8, 0], aL: [.50, -.60, .40], fL: [.20, 0, .97], aR: [.50, -.84, .10], fR: [.50, -.60, .30], hR: [.50, .70, -.50] }]]),
    // the broom of the great wind: he sits down into the first half of every round and rises on his toes in the second, the staff out one way and the book the other, and they change over between high and low
    whirl: { ...mo(.88, [], [
      [.01, { root: [0, -.30, 0], kL: [.16, 0, .10], kR: [.16, 0, -.10], hips: [8, 0, 6], spine: [4, 0, 4], chest: [6, 0, 6], neck: O3, head: [0, 0, -8], aR: [.97, .16, .10], fR: [.97, .20, .06], hR: [.95, .24, .20], aL: [.94, -.30, .10], fL: [.80, -.20, .56] }],
      [.22, { root: [.04, -.12, 0], kL: [.06, 0, .04], kR: [.08, .10, .02], hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], aR: [.98, .0, .16], fR: [.98, .02, .14], hR: [.98, .0, .16], aL: [.97, .10, .0], fL: [.90, .20, .36] }],
      [.44, { root: [.08, .03, 0], kL: [.0, .04, 0], kR: [.10, .44, .16], hips: [-2, 0, -6], spine: [-2, 0, -4], chest: [-4, 0, -6], head: [0, 0, 8], aR: [.94, -.30, .10], fR: [.94, -.24, .20], hR: [.94, -.30, .10], aL: [.92, .40, .0], fL: [.80, .56, .20] }],
      [.66, { root: [.04, -.14, 0], kL: [.08, 0, .04], kR: [.12, .12, .04], hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], aR: [.98, -.10, .10], fR: [.98, -.06, .14], hR: [.98, -.04, .16], aL: [.97, .06, .10], fL: [.90, .16, .40] }],
      [.88, { root: [0, -.30, 0], kL: [.16, 0, .10], kR: [.16, 0, -.10], hips: [8, 0, 6], spine: [4, 0, 4], chest: [6, 0, 6], neck: O3, head: [0, 0, -8], aR: [.97, .16, .10], fR: [.97, .20, .06], hR: [.95, .24, .20], aL: [.94, -.30, .10], fL: [.80, -.20, .56] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
    // he leans his palm against a door that gives by a hand's breadth and comes back, again and again
    channel: { ...mo(.86, [[.10, 'cast']], [
      [.01, { root: [.02, -.24, .10], kL: [.04, 0, .32], kR: [.06, 0, -.16], hips: [2, 6, 0], spine: [2, 2, 0], chest: [0, 2, 0], aL: [.36, -.40, .84], fL: [.0, .02, .99], aR: [.76, -.60, -.10], fR: [.70, -.20, .66], hR: [.14, .98, .06] }],
      [.40, { root: [.02, -.32, .22], hips: [8, 14, 0], spine: [6, 6, 0], chest: [8, 10, 0], aL: [.28, -.24, .93], fL: [.18, -.06, .98], aR: [.80, -.52, -.24], fR: [.76, -.10, .60], hR: [.26, .96, -.06] }],
      [.86, { root: [.02, -.24, .10], hips: [2, 6, 0], spine: [2, 2, 0], chest: [0, 2, 0], aL: [.36, -.40, .84], fL: [.0, .02, .99], aR: [.76, -.60, -.10], fR: [.70, -.20, .66], hR: [.14, .98, .06] }]], { loop: true, hold: true, fade: .14 }), hold: false },
  },
  // what everybody waits for
  signs: {
    // one palm for every quarter of the world. He sinks and is up again on one leg, the staff laid over his head like the beam of a gate and the flat hand under it; the foot that hung there is stamped down, and both arms go out to the sides; and the last one is for those who thought they stood behind him
    signature: mo(1.42, [[.28, 'whoosh'], [.38, 'cast'], [.46, 'whoosh'], [.62, 'whoosh']], [
      [.20, { root: [.04, -.36, -.10], kL: [.04, 0, .06], kR: [.08, 0, -.10], hips: [14, 14, 0], spine: [10, 8, 0], chest: [12, 24, 0], neck: O3, head: [-14, -30, 0], aL: [.74, -.60, -.36], fL: [.44, .10, .84], aR: [.70, -.56, .44], fR: [.60, -.20, .78], hR: [-.06, .76, .65] }],
      [.27, { root: [.05, -.40, -.10], hips: [16, 18, 0], chest: [14, 28, 0], aL: [.72, -.60, -.42], fL: [.50, .16, .80], aR: [.76, -.50, .40], fR: [.64, -.04, .77], hR: [-.10, .80, .59] }],
      [.38, { root: [.07, .04, .10], kL: [.04, .03, .06], kR: [-.02, .66, .42], hips: [-4, -10, 0], spine: [-2, -6, 0], chest: [0, -20, 0], neck: O3, head: [2, 30, 0], aL: [.10, -.02, .99], fL: [.04, .02, .99], aR: [.56, .82, .10], fR: [-.10, .98, .16], hR: [-.96, .14, .20] }, 'l'],
      [.47, { root: [.06, .05, .11], kL: [.04, .03, .06], kR: [.06, .60, .36], chest: [-2, -22, 0], aR: [.60, .78, .10], fR: [-.02, .98, .14], hR: [-.90, .26, .20] }, 'o'],
      [.515, { root: [-.08, -.12, .06], kL: [.14, .07, .07], kR: [.30, .22, .16] }, 'l'],
      [.55, { root: [-.16, -.34, .02], kL: [.24, 0, .08], kR: [.44, 0, .02], hips: [4, -14, 6], spine: [2, -6, 4], chest: [4, -14, 6], head: [0, 14, 0], aR: [.98, -.02, .12], fR: [.99, .04, .04], hR: [.99, .04, .04], aL: [.98, .06, .10], fL: [.99, .10, .0] }, 'l'],
      [.63, { root: [-.10, -.14, .0], kL: [.22, .12, -.14], kR: [.44, 0, .02], hips: [0, 14, 0], spine: [0, 8, 0], chest: [0, 18, 0], aR: [.80, .10, .56], fR: [.60, .30, .74], hR: [.30, .56, .77], aL: [.96, .10, -.20], fL: [.90, .30, -.30] }],
      [.71, { root: [-.06, -.26, -.10], kL: [.24, 0, -.36], kR: [.40, 0, .06], hips: [4, 46, 0], spine: [2, 20, 0], chest: [2, 40, 0], neck: [0, 24, 0], head: [-2, 44, 0], aL: [.62, .10, -.78], fL: [.44, .14, -.88], aR: [.86, -.10, .50], fR: [.68, .10, .72], hR: [-.12, .10, .99] }, 'l'],
      [.90, { root: [-.04, -.32, -.13], kL: [.24, 0, -.36], kR: [.40, 0, .06], hips: [4, 50, 0], spine: [2, 22, 0], chest: [4, 44, 0], aL: [.56, .16, -.82], fL: [.36, .24, -.90], hR: [-.16, .16, .97] }, 'o'],
      [1.00, { root: [-.08, -.22, -.08], kL: [.16, .08, -.18], kR: [.40, 0, .06], hips: [2, 28, 0], spine: [1, 12, 0], chest: [2, 24, 0], aR: [.92, -.24, .30], fR: [.86, .0, .51], hR: [-.30, .62, .72] }],
      [1.12, { root: [-.10, -.18, -.02], kL: [.02, 0, .0], kR: [.40, 0, .06], hips: [2, 10, 0], spine: [0, 4, 0], chest: [0, 12, 0], neck: O3, head: [0, -10, 0], aL: [.80, -.40, .30], fL: [.60, .10, .80], aR: [.62, -.50, .60], fR: [.50, -.10, .86], hR: [.10, .96, .24] }],
      [1.23, { root: [-.04, -.10, .0], kL: O3, kR: [.20, .08, .03] }], [1.33, { root: [-.01, -.04, .0], kR: O3 }]], { lag: .018, full: true }),
    // seven strokes of one brush, each from another side: the point, the mow, the heel, the butt, the scoop, the palm, and up; and then he signs: one leg along the ground, and the staff slapped down beside it as long as it is
    great: mo(1.66, [[.02, 'whoosh'], [.15, 'whoosh'], [.25, 'whoosh'], [.35, 'whoosh'], [.45, 'whoosh'], [.55, 'whoosh'], [.70, 'whoosh'], [.76, 'hit']], [
      [.045, { kL: [.03, .10, .20], kR: O3 }], [.09, { ...BOW, kR: [.02, 0, -.04], hips: [8, 20, 0], spine: [4, 10, 0], chest: [8, 28, 0], aR: [.24, .0, .97], fR: [.16, .06, .98], hR: [-.14, .06, .99], aL: [.70, -.50, -.50], fL: [.60, -.30, -.70] }, 'l'],
      [.19, { root: [-.10, -.52, .02], kL: [.42, 0, .10], kR: [.06, 0, -.05], hips: [18, -20, 0], spine: [10, -10, 0], chest: [12, -34, 0], aR: [.60, -.40, .70], fR: [.66, -.16, .74], hR: [.95, -.16, -.26], aL: [.30, .10, .94], fL: [.0, .50, .86] }, 'l'],
      [.24, { aR: [.86, -.12, .30], fR: [.92, .08, .20], hR: [.86, .26, -.42] }, 'l'], [.29, { root: [.08, .0, -.04], kL: [.06, 0, -.03], kR: [-.14, .94, 1.16], hips: [-30, 34, 0], spine: [-8, 4, 0], chest: [-4, 10, 0], head: [22, -30, 0], aR: [.90, -.16, -.40], fR: [.90, .16, -.40], hR: [.80, .40, -.44], aL: [.80, .06, .50], fL: [.60, .40, .66] }, 'l'],
      [.39, { root: [.02, -.30, .22], kL: [.06, 0, -.05], kR: [.04, 0, .46], hips: [6, 36, 0], spine: [4, 14, 0], chest: [6, 34, 0], aR: [.50, -.16, .85], fR: [-.36, .24, .90], hR: [.50, .60, -.62], aL: [.86, .0, -.50], fL: [.86, .20, -.46] }, 'l'],
      [.44, { root: [.02, -.26, .16], kL: [.06, .08, .14], kR: [.05, 0, .24] }, 'l'], [.49, { root: [.0, -.24, .12], kL: [.10, 0, .34], kR: [.08, 0, -.02], hips: [-4, 34, 0], spine: [-10, -14, 0], chest: [-14, -26, 0], head: [-14, 4, 0], aR: [.34, .72, .62], fR: [.18, .82, .54], hR: [.0, .80, .60], aL: [.80, -.56, -.20], fL: [.76, -.60, -.10] }, 'l'],
      [.54, { kL: [.09, .06, .46] }, 'l'], [.59, { root: [.02, -.36, .30], kL: [.08, 0, .56], kR: [.08, 0, -.12], hips: [12, -18, 0], spine: [8, -8, 0], chest: [8, -34, 0], aL: [.02, .04, .99], fL: [-.02, .10, .99], aR: [.92, .20, -.34], fR: [.90, .30, -.34], hR: [.80, .16, -.58] }, 'l'],
      [.63, { aR: [.78, .56, .10], fR: [.72, .68, .06], hR: [.60, .40, -.70] }, 'l'], [.67, { root: [0, .34, .04], kL: [.06, .66, .20], kR: [.06, .56, -.10], hips: [-6, 0, 0], spine: [-8, 0, 0], chest: [-12, -10, 0], head: [0, 6, 0], aR: [.30, .92, .10], fR: [.10, .97, -.20], hR: [.04, .60, -.80], aL: [.50, .80, .20], fL: [.20, .96, .10] }, 'l'],
      [.76, { root: [-.05, -.36, .06], kL: [.10, 0, .48], kR: [.12, 0, -.20], hips: [12, -24, 0], spine: [10, -6, 0], chest: [14, -4, 0], neck: [-6, 10, 0], head: [-20, 24, 0], aR: [.36, -.62, .70], fR: [.18, -.66, .73], hR: [-.10, -.30, .95], aL: [.80, .44, -.40], fL: [.76, .56, -.34] }, 'l'],
      [.92, { root: [-.05, -.28, .06], hips: [10, -24, 0], chest: [12, -6, 0], head: [-22, 24, 0], aL: [.84, .34, -.44], fL: [.80, .50, -.36], hR: [-.12, -.20, .97] }, 'o'],
      [1.12, { root: [-.03, -.20, .04], kL: [.08, 0, .36], kR: [.10, 0, -.18], hips: [8, -16, 0], spine: [4, -2, 0], chest: [8, -2, 0], aR: [.80, -.44, .42], fR: [.74, -.14, .66], hR: [-.04, .56, .83] }],
      [1.26, { root: [-.04, -.26, .0], kL: [.05, 0, .24], kR: [.18, 0, -.23], hips: [8, -8, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [-8, 6, 0], aR: [.80, -.52, .30], fR: [.70, -.28, .66], hR: [-.02, .98, .20], aL: [.80, -.20, .20], fL: [.60, .30, .70] }],
      [1.36, { root: [-.02, -.14, .02], kL: [.05, 0, .24], kR: [.08, .07, -.10] }], [1.45, { root: [-.01, -.08, .04], kL: [.05, 0, .24], kR: O3 }], [1.55, { kL: [.02, .06, .11] }]], { lag: .012, full: true }),
  },
  skills: {
    // down into the hind leg and off it; in the air he is all heel, laid out flat behind it, the other foot drawn up under him
    'Flying Kick': mo(.86, [[.12, 'whoosh'], [.24, 'jump']], [
      [.14, { aR: [.60, -.70, -.40], fR: [.60, -.20, -.70], hR: [.30, .60, -.74], aL: [.40, -.80, .50], fL: [-.10, .10, .99] }],
      [.32, { aR: [.80, .10, -.50], fR: [.80, .20, -.50], hR: [.84, .30, -.40], aL: [.80, -.40, -.30], fL: [.80, -.16, -.30] }],
      [.52, { aR: [.84, .20, -.40], fR: [.84, .30, -.40], hR: [.86, .36, -.30], aL: [.80, -.50, -.20], fL: [.80, -.20, .10] }],
      [.68, { aR: [.60, -.60, .30], fR: [.40, -.30, .86], hR: [.30, .90, .10], aL: [.50, -.70, .40], fL: [.10, .10, .99] }]], { parts: [FLYING], full: true, deep: true, fade: .08, out: .18, soles: [[.48, 1.0, 'LR']] }),
    // the staff stands still and he goes round it on one heel, the other leg out like the arm of a pair of compasses
    'Sweeping Crescent': mo(.90, [[.10, 'whoosh'], [.25, 'hit']], [
      [.10, { aR: [.50, -.30, .80], fR: [.10, .10, .99], hR: [.06, .99, .04], aL: [.80, -.40, -.30], fL: [.60, .10, .70] }],
      [.25, { aR: [.60, -.10, .80], fR: [.30, .10, .94], hR: [.10, .99, .10], aL: [.96, .06, -.10], fL: [.86, .30, .36] }],
      [.44, { aR: [.70, -.10, .70], fR: [.40, .16, .90], hR: [.16, .98, .06], aL: [.90, .16, .30], fL: [.74, .36, .50] }],
      [.60, { aR: [.60, -.60, .50], fR: [.40, -.10, .90], hR: [.20, .96, 0], aL: [.60, -.70, .30], fL: [.20, .05, .97] }]], KICK([[0, .30], [.10, .49], [.25, .69], [.40, .80], [.60, 1.02], [.90, 1.48]], 'great/kick', { fade: .12, out: .2, flat: true })),
    // five, and a fist is no longer than a forearm: right, left, right, left, right, the hip snapping round under each of them and the staff upright in the fist that has it
    'Hundred Fists': mo(.88, [[.06, 'whoosh'], [.15, 'hit']], [
      [.085, { ...HORSE, hips: [2, -20, 0], spine: [2, -8, 0], chest: [4, -20, 0], aR: [.60, -.66, -.44], fR: [.30, .0, .95], hR: [.16, .98, .0], aL: [.30, -.50, .84], fL: [-.10, .10, .98] }],
      [.15, { ...BOW, hips: [6, 18, 0], spine: [4, 8, 0], chest: [6, 22, 0], aR: [.06, -.04, .99], fR: [.0, .02, .99], hR: [.14, .97, -.20], aL: [.62, -.50, -.62], fL: [.10, .62, .74] }, 'l'],
      [.235, { root: [.02, -.36, .16], hips: [6, -20, 0], spine: [4, -8, 0], chest: [8, -26, 0], aR: [.66, -.40, -.62], fR: [.22, .50, .84], hR: [.20, .97, .10], aL: [.08, -.30, .95], fL: [.0, -.28, .96] }, 'l'],
      [.325, { root: [.02, -.26, .22], hips: [4, 22, 0], spine: [2, 8, 0], chest: [2, 26, 0], aR: [.08, .20, .97], fR: [.02, .24, .97], hR: [.20, .94, -.26], aL: [.66, -.44, -.62], fL: [.14, .66, .70] }, 'l'],
      [.415, { root: [.02, -.34, .20], hips: [6, -22, 0], spine: [4, -8, 0], chest: [6, -28, 0], aR: [.70, -.34, -.62], fR: [.26, .54, .80], hR: [.24, .96, .10], aL: [.08, .06, .99], fL: [.02, .10, .99] }, 'l'],
      [.505, { root: [.03, -.36, .36], kL: [.05, 0, .52], kR: [.06, 0, -.12], hips: [12, 26, 0], spine: [8, 10, 0], chest: [10, 32, 0], aR: [.04, -.12, .99], fR: [.0, -.08, .99], hR: [.10, .98, -.14], aL: [.70, -.38, -.62], fL: [.20, .66, .68] }, 'l'],
      [.60, { root: [.03, -.39, .39], hips: [14, 30, 0], chest: [12, 38, 0], aL: [.72, -.36, -.60] }, 'o'],
      [.72, { root: [.02, -.18, .16], kL: [.03, 0, .24], kR: [.04, 0, -.06], hips: [4, 6, 0], spine: [2, 2, 0], chest: [2, 8, 0], aR: [.44, -.60, .66], fR: [.36, -.20, .90], hR: [.14, .98, -.04], aL: [.54, -.80, .10], fL: [.20, -.10, .97] }]], { lag: .010 }),
    // up on his toes with the flat hand over his head, and then it simply falls, and he with it
    'Iron Palm': mo(.82, [[.14, 'whoosh'], [.28, 'hit']], [
      [.16, { root: [0, .05, -.04], kL: [.04, .05, .10], kR: [.06, .06, -.04], hips: [-6, 10, 0], spine: [-6, 6, 0], chest: [-10, 16, -6], aL: [.80, .58, -.06], fL: [.66, .74, -.12], aR: [.82, -.56, .04], fR: [.84, -.34, -.10], hR: [.78, .60, -.12] }],
      [.28, { root: [0, -.44, .12], kL: [.20, 0, .24], kR: [.22, 0, -.10], hips: [18, -6, 0], spine: [6, -6, 0], chest: [8, -14, 0], aL: [.14, -.78, .61], fL: [.06, -.30, .95], aR: [.93, .06, -.06], fR: [.88, .34, .10], hR: [.56, .80, .16] }, 'l'],
      [.46, { root: [0, -.48, .13], hips: [20, -8, 0], chest: [10, -17, 0], hR: [.50, .85, .16] }, 'o']], { full: true }),
    // a crane that turns on one leg: the heel goes out to the side as high as his hip and stays there a whole round, the staff on the other side of him to keep it up
    'Spinning Crane Kick': mo(.92, [[.12, 'whoosh'], [.34, 'cast'], [.48, 'whoosh']], [
      [.14, { aR: [.60, -.40, .50], fR: [.40, .10, .86], hR: [.60, .60, .30], aL: [.60, -.40, .60], fL: [-.30, .30, .90] }],
      [.28, { aR: [.80, .56, -.06], fR: [.78, .62, -.06], hR: [.60, .76, -.20], aL: [.90, .30, .20], fL: [.70, .60, .30] }],
      [.44, { aR: [.86, .50, .10], fR: [.84, .54, .06], hR: [.70, .70, .10], aL: [.94, .10, .10], fL: [.90, .24, .30] }],
      [.60, { aR: [.92, .06, .30], fR: [.90, .20, .36], hR: [.50, .84, .10], aL: [.94, -.06, .20], fL: [.80, .20, .50] }],
      [.76, { aR: [.60, -.70, .20], fR: [.50, -.40, .70], hR: [.30, .94, 0], aL: [.70, -.60, .20], fL: [.40, 0, .90] }]], { parts: [CRANE], full: true, flat: true, fade: .10, out: .2 }),
    // hardly a blow: he is there, two fingers, and he has turned away before the other knows it
    'Quivering Palm': mo(1.02, [[.18, 'whoosh'], [.31, 'hit']], [
      [.17, { ...CAT, hips: [0, -20, 0], spine: [0, -8, 0], chest: [-2, -24, 0], aL: [.50, -.40, .40], fL: [-.20, .70, .66], aR: [.84, -.52, .04], fR: [.90, -.30, -.04], hR: [.80, .58, -.10] }],
      [.31, { root: [.04, -.34, .34], kL: [.02, 0, .54], kR: [.03, 0, -.12], hips: [10, -30, 0], spine: [6, -10, 0], chest: [4, -26, 0], aL: [.04, .06, .99], fL: [0, .08, .99], aR: [.94, -.30, .06], fR: [.96, -.10, .12], hR: [.80, .58, .10] }, 'l'],
      [.44, { root: [.04, -.35, .35], chest: [5, -28, 0] }, 'o'],
      [.66, { root: [.02, -.10, .12], kL: [.04, 0, .16], kR: [.02, 0, .10], hips: [2, -56, 0], spine: [2, -14, 0], chest: [4, -30, 0], neck: [6, 10, 0], head: [14, 24, 0], aL: [.40, -.86, .30], fL: [-.30, -.10, .94], aR: [.90, -.40, .10], fR: [.94, -.16, .30], hR: [.62, .78, -.10] }]]),
    // the heel into the ground so that it is heard, and arms everywhere
    'Asura Stance': mo(1.14, [[.16, 'whoosh'], [.42, 'cast']], [
      [.24, { root: [-.10, -.04, 0], kL: [.10, .50, .16], kR: O3, hips: [6, 6, 0], spine: [6, 0, 0], chest: [14, 6, 0], aR: [.10, -.50, .80], fR: [-.70, .30, .60], hR: [-.10, .97, .20], aL: [.10, -.60, .76], fL: [-.60, .30, .74] }],
      [.42, { root: [0, -.42, .04], kL: [.34, 0, .08], kR: [.24, 0, -.06], hips: [2, 0, 0], spine: [-4, 0, 0], chest: [-10, -4, 0], aR: [.84, .50, .10], fR: [.60, .80, .10], hR: [.60, .74, -.30], aL: [.94, -.10, .34], fL: [.66, .60, .46] }, 'l'],
      [.62, { root: [0, -.46, .04], chest: [-14, -8, 0], aR: [.90, .36, -.10], fR: [.74, .66, 0], aL: [.80, .34, .50], fL: [.50, .80, .34], hR: [.70, .60, -.40] }, 'o'],
      [.86, { root: [0, -.34, .02], kL: [.24, 0, .06], kR: [.16, 0, -.04], chest: [-2, 0, 0], aR: [.80, -.30, .20], fR: [.70, -.10, .66], hR: [.30, .94, 0] }]], { full: true }),
    // he writes: across, down, a hook, four short dots, and the last stroke is drawn under it with everything he has
    'Grandmaster Flurry': mo(1.36, [[.06, 'whoosh'], [.14, 'hit']], [
      [.08, { ...CAT, hips: [2, 6, 0], spine: [2, 6, 0], chest: [2, 18, 0], aR: [.40, -.10, .84], fR: [.06, .30, .90], hR: [-.30, .80, .50], aL: [.70, -.50, -.40], fL: [.60, -.20, .70] }],
      [.14, { ...BOW, hips: [4, -4, 0], spine: [2, -4, 0], chest: [2, -20, 0], aR: [.50, .26, .80], fR: [.50, .30, .80], hR: [.60, .30, .74], aL: [.60, -.60, -.40] }, 'l'],
      [.225, { hips: [4, 8, 0], chest: [0, 6, 0], aR: [.14, .56, .80], fR: [0, .74, .66], hR: [0, .86, .50] }, 'l'],
      [.31, { root: [.02, -.36, .22], hips: [12, 6, 0], spine: [8, 4, 0], chest: [12, 6, 0], aR: [.14, -.50, .84], fR: [.04, -.50, .86], hR: [0, -.46, .88] }, 'l'],
      [.395, { hips: [8, 14, 0], chest: [8, 26, 0], aR: [-.16, -.24, .95], fR: [-.40, 0, .90], hR: [-.60, .30, .74] }, 'l'],
      [.48, { root: [.02, -.28, .22], hips: [6, -8, 0], spine: [4, -6, 0], chest: [4, -18, 0], aR: [.50, -.20, .84], fR: [.40, -.24, .88], hR: [.50, -.20, .84] }, 'l'],
      [.565, { chest: [6, 4, 0], hips: [6, 2, 0], aR: [.16, -.16, .97], fR: [.04, .10, .99], hR: [.10, .40, .91] }, 'l'],
      [.65, { chest: [8, 12, 0], aR: [.06, -.30, .95], fR: [-.04, -.24, .97], hR: [-.10, -.20, .97] }, 'l'],
      [.80, { root: [-.02, -.10, .02], kL: [.04, 0, .22], hips: [-4, -24, 0], spine: [-4, -12, 0], chest: [-8, -30, 0], aR: [.70, .20, .36], fR: [.40, .86, .30], hR: [.36, .90, .10], aL: [.30, -.10, .94], fL: [.10, .10, .98] }, 'l'],
      [.95, { root: [.04, -.42, .32], kL: [.06, 0, .50], kR: [.08, 0, -.16], hips: [14, 20, 0], spine: [8, 10, 0], chest: [14, 26, 0], aR: [.10, -.52, .84], fR: [-.10, -.44, .89], hR: [-.30, -.40, .86], aL: [.80, -.30, -.50], fL: [.80, 0, -.40] }, 'l'],
      [1.12, { root: [.04, -.45, .34], chest: [16, 34, 0], aR: [-.10, -.46, .88], hR: [-.60, -.30, .74] }, 'o']], { lag: .012, out: .22 }),
    // on one leg, and the palm goes out from the hip as if it only opened a window
    'Chi Bolt': mo(.62, [[.10, 'whoosh'], [.23, 'cast']], [
      [.12, { root: [.05, -.18, -.06], kL: O3, kR: [.04, .04, .06], hips: [4, 20, 0], spine: [4, 8, 0], chest: [6, 24, 0], aL: [.60, -.74, -.30], fL: [.40, -.10, .90], aR: [.40, -.50, .76], fR: [-.10, .20, .97], hR: [.10, .98, .10] }],
      [.23, { root: [.09, -.03, .06], kL: O3, kR: [-.02, .50, .20], hips: [-2, -20, 0], spine: [0, -10, 0], chest: [2, -24, 0], aL: [.06, .04, .99], fL: [0, .10, .99], aR: [.95, .08, -.02], fR: [.90, .34, .14], hR: [.34, .92, .12] }],
      [.36, { root: [.09, -.04, .08], kR: [-.02, .46, .22], chest: [4, -28, 0], hR: [.42, .89, .14] }, 'o']]),
    // down on one knee, the head bowed over the hand with the book, and what has opened over him shuts
    'Mantra of Healing': mo(1.10, [[.16, 'whoosh'], [.40, 'cast']], [
      [.20, { root: [0, -.20, 0], kL: [.04, 0, .20], kR: [.04, .02, -.16], hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], neck: O3, head: [-12, 0, 0], aL: [.84, .20, .40], fL: [.60, .60, .50], aR: [.70, -.10, .60], fR: [.40, .60, .70], hR: [.16, .98, 0] }],
      [.40, { ...KNEEL, hips: [8, 0, 0], spine: [4, 0, 0], chest: [8, 0, 0], neck: [-4, 0, 0], head: [-8, 0, 0], aL: [.36, -.80, .48], fL: [-.24, -.06, .97], aR: [.50, .10, .84], fR: [.24, .40, .88], hR: [.08, .99, .02] }],
      [.68, { hips: [10, 0, 0], chest: [11, 0, 0], head: [-6, 0, 0] }, 'o'],
      [.88, { root: [0, -.24, .02], kL: [.04, 0, .24], kR: [.04, .02, -.18], hips: [2, 0, 0], spine: O3, chest: O3, neck: O3, head: [-4, 0, 0], aL: [.50, -.60, .60], fL: [.10, .20, .97], aR: [.60, -.60, .40], fR: [.40, -.10, .90], hR: [.18, .98, 0] }]], { full: true }),
    // a pull at a rope that is not there; it comes down; and the beam goes in level from the hip
    'Radiant Bell': mo(1.16, [[.14, 'whoosh'], [.32, 'cast'], [.66, 'whoosh']], [
      [.16, { root: [.05, .05, .02], kL: [.02, .05, .06], kR: [.06, .22, .02], hips: [-4, 10, 6], spine: [-4, 4, 4], chest: [-8, 10, 8], neck: [-4, 0, 0], head: [-12, -10, -8], aL: [.62, .74, .30], fL: [.50, .84, .20], aR: [.70, -.60, .10], fR: [.60, 0, .76], hR: [.40, .86, .30] }],
      [.32, { ...CAT, root: [-.03, -.40, -.18], hips: [10, -24, 0], spine: [6, -8, 0], chest: [10, -22, 0], neck: O3, head: [-6, 40, 0], aL: [.34, -.70, .60], fL: [.0, .10, .99], aR: [.60, -.60, -.50], fR: [.50, -.30, -.76], hR: [.06, .02, .99] }, 'l'],
      [.60, { root: [-.05, -.32, -.24], hips: [4, -36, 0], spine: [2, -12, 0], chest: [0, -36, 0], head: [-4, 60, 0], aL: [.20, -.30, .92], fL: [-.10, .30, .94], aR: [.52, -.30, -.80], fR: [.44, -.10, -.88] }],
      [.735, { root: [.03, -.36, .38], kL: [.04, 0, .60], kR: [.05, 0, -.16], hips: [12, 22, 0], spine: [8, 10, 0], chest: [12, 28, 0], neck: O3, head: [-8, -36, 0], aL: [.74, -.40, -.50], fL: [.70, .10, -.60], aR: [.14, -.26, .95], fR: [.06, .04, .99], hR: [.06, .20, .98] }, 'l'],
      [.90, { root: [.03, -.40, .42], hips: [14, 26, 0], chest: [14, 34, 0], hR: [-.04, .22, .97] }, 'o'],
      [1.02, { root: [.0, -.20, .20], hips: [6, 10, 0], spine: [4, 4, 0], chest: [6, 14, 0], aR: [.80, -.36, .48], fR: [.70, .0, .71], hR: [-.24, .70, .67] }]], { full: true }),
    // a rake is drawn through sand: low, slowly, in one line from left to right, and he walks backwards from it
    'Inner Peace': mo(1.16, [[.18, 'whoosh'], [.40, 'cast']], [
      [.20, { root: [.04, -.26, .08], kL: [.06, 0, .30], kR: [.06, 0, -.08], hips: [16, 18, 0], spine: [10, 10, 0], chest: [14, 24, 0], neck: O3, head: [-8, -20, 0], aR: [-.20, -.60, .77], fR: [-.30, -.50, .80], hR: [-.30, -.66, .68], aL: [.60, -.74, -.20], fL: [.30, -.40, .86] }],
      [.40, { root: [.02, -.34, .04], hips: [20, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: [-4, 0, 0], head: [-12, 0, 0], aR: [.20, -.70, .68], fR: [.10, -.56, .82], hR: [.10, -.70, .70], aL: [.80, -.50, 0], fL: [.60, -.10, .80] }],
      [.66, { root: [-.08, -.38, -.10], kL: [.02, 0, .24], kR: [.16, 0, -.24], hips: [18, -20, 0], spine: [10, -10, 0], chest: [14, -24, 0], head: [-10, 10, 0], aR: [.70, -.64, .30], fR: [.60, -.60, .50], hR: [.60, -.60, .50], aL: [.60, -.30, .70], fL: [.30, .10, .95] }],
      [.84, { root: [-.03, -.20, -.10], kR: [.08, 0, -.16], hips: [6, -8, 0], spine: [4, 0, 0], chest: [4, -8, 0], aR: [.70, -.66, .10], fR: [.60, -.30, .70], hR: [.80, .50, .20] }]]),
    // the book goes to the left, the hand that opens it to the right, and what lies between them is long
    'Mantra of Retribution': mo(1.10, [[.20, 'whoosh'], [.42, 'cast']], [
      [.22, { root: [0, -.16, -.04], kL: [-.02, 0, .02], kR: [-.02, 0, 0], hips: [6, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], neck: [4, 0, 0], head: [12, 0, 0], aL: [.10, -.50, .86], fL: [-.60, .10, .80], aR: [.10, -.50, .86], fR: [-.60, .10, .80], hR: [-.06, .98, .20] }],
      [.42, { root: [0, -.02, .02], kL: [.06, 0, .02], kR: [.14, 0, 0], hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], neck: O3, head: [-6, -30, 0], aL: [.98, .02, .20], fL: [.96, .16, .20], aR: [.98, .02, .20], fR: [.96, .10, .24], hR: [.10, .99, .10] }],
      [.66, { root: [0, -.05, .02], chest: [-8, 0, 0], head: [-6, 30, 0], aL: [.96, .16, .10], fL: [.92, .34, .14], aR: [.96, .16, .10], fR: [.92, .30, .20], hR: [.22, .97, 0] }],
      [.86, { chest: [-2, 0, 0], neck: O3, head: [0, 10, 0], aL: [.70, -.60, .30], fL: [.40, 0, .90], aR: [.66, -.70, .20], fR: [.56, -.40, .70], hR: [.24, .96, -.10] }]]),
    // both hands go down among them and take hold, and he gets up with it, hand over hand, as one hauls a drowned net over the side
    'Spirit Chains': mo(1.0, [[.10, 'whoosh'], [.36, 'cast']], [
      [.18, { root: [0, -.52, .10], kL: [.18, 0, .24], kR: [.18, 0, .0], hips: [30, 8, 0], spine: [14, 0, 0], chest: [14, 10, 0], neck: [-6, 0, 0], head: [-26, -10, 0], aL: [.44, -.70, .60], fL: [.20, -.70, .70], aR: [.50, -.60, .64], fR: [.30, -.50, .80], hR: [.90, .10, .40] }],
      [.36, { root: [0, -.30, -.24], kL: [.18, 0, .20], kR: [.20, 0, -.04], hips: [-4, -16, 0], spine: [-4, -6, 0], chest: [-8, -20, 0], neck: O3, head: [-4, 24, 0], aL: [.44, -.20, .86], fL: [.16, .26, .95], aR: [.80, -.50, .20], fR: [.50, .10, .86], hR: [.86, .40, -.30] }, 'l'],
      [.52, { root: [0, -.36, -.18], hips: [6, 6, 0], spine: [2, 4, 0], chest: [2, 10, 0], head: [-6, -10, 0], aL: [.60, -.72, -.20], fL: [.30, -.10, .94], aR: [.40, -.30, .86], fR: [.20, .10, .97], hR: [.90, .24, .34] }],
      [.68, { root: [0, -.32, -.34], hips: [-6, 24, 0], spine: [-4, 8, 0], chest: [-10, 22, 0], head: [-4, -26, 0], aL: [.70, -.60, -.44], fL: [.40, .10, .90], aR: [.50, -.10, .84], fR: [.30, .40, .86], hR: [.86, .46, .20] }]], { full: true }),
    // from behind his heel along the ground and up over their heads: a long scoop, and he runs a step after it
    'Purifying Wave': mo(1.02, [[.20, 'whoosh'], [.38, 'cast']], [
      [.20, { root: [-.05, -.34, -.18], kL: [.02, 0, .10], kR: [.12, 0, -.22], hips: [12, -26, 0], spine: [6, -12, 0], chest: [8, -34, 0], aR: [.60, -.60, -.56], fR: [.50, -.60, -.60], hR: [.36, -.30, -.88], aL: [.30, -.40, .86], fL: [.10, .10, .98] }],
      [.30, { root: [.02, -.40, .10], kL: [.04, 0, .40], kR: [.08, 0, -.16], hips: [16, 4, 0], spine: [8, 0, 0], chest: [12, 0, 0], aR: [.34, -.86, .38], fR: [.24, -.80, .54], hR: [.16, -.44, .88] }, 'l'],
      [.38, { root: [.03, -.20, .34], kL: [.04, 0, .46], kR: [.02, 0, .04], hips: [-2, 18, 0], spine: [-4, 10, 0], chest: [-8, 22, 0], aR: [.36, .20, .90], fR: [.14, .60, .78], hR: [.02, .80, .60], aL: [.80, -.50, -.30], fL: [.70, 0, .70] }, 'l'],
      [.56, { root: [.03, -.12, .38], hips: [-6, 22, 0], chest: [-14, 26, 0], aR: [.44, .60, .66], fR: [.20, .90, .36], hR: [.10, .98, -.10] }, 'o'],
      [.76, { root: [0, -.12, .14], kL: [.02, 0, .20], kR: [.02, 0, 0], hips: [0, 8, 0], spine: O3, chest: [0, 6, 0], aR: [.60, -.30, .60], fR: [.40, .30, .86], hR: [.20, .97, 0] }]]),
    // the staff is a gatepost at arm's length and he leans into the gate with the flat of his other hand; it is heavy, and it gives, a hand's breadth at a time
    'Pillar of Nirvana': mo(2.76, [[.16, 'whoosh'], [.36, 'cast']], [
      [.22, { root: [.03, -.06, -.14], kL: [.02, 0, .06], kR: [.08, .22, .02], hips: [-2, -20, 0], spine: [-2, -8, 0], chest: [-6, -18, 0], aR: [.50, .16, .80], fR: [.14, .84, .52], hR: [.06, .99, -.06], aL: [.56, -.80, -.16], fL: [-.06, .30, .95] }],
      [.36, { root: [.02, -.32, .20], kL: [.04, 0, .38], kR: [.05, 0, -.20], hips: [10, -4, 0], spine: [6, 0, 0], chest: [8, 0, 0], aR: [.30, .0, .95], fR: [.10, .10, .99], hR: [.02, .99, .06], aL: [.30, -.10, .95], fL: [.18, .10, .98] }, 'l'],
      [.47, { root: [.02, -.36, .26], hips: [10, -16, 0], spine: [4, -8, 0], chest: [4, -20, 0], aR: [.72, -.10, .68], fR: [.56, .20, .80], hR: [.10, .99, .04], aL: [.06, .0, .99], fL: [.02, .06, .99] }],
      ...Array.from({ length: 4 }, (_, i) => [[.68 + i * .5, { root: [.03 - .05 * (i % 2), -.18 - .02 * i, .10 + .02 * i], hips: [2, 4, i % 2 ? -4 : 4], spine: [0, 4, 0], chest: [-4, 12, 0], aR: [.80, -.30, .50], fR: [.62, .0, .78], hR: [.16, .98, -.06], aL: [.36, -.80, .48], fL: [-.12, .34, .93] }],
        [.86 + i * .5, { root: [.02, -.38 - .02 * i, .28 + .02 * i], hips: [12, -18, 0], spine: [4, -8, 0], chest: [4 + i, -22 - 2 * i, 0], aR: [.72, -.08, .68], fR: [.56, .22, .80], hR: [.04, .99, .12], aL: [.05, .03, .99], fL: [.02, .10, .99] }]]).flat()]),
    // one hand to heaven, the other to the earth; he does not strain, he is lifted off the floor, legs folded, and set down again
    'Avatar of Enlightenment': mo(1.24, [[.20, 'whoosh'], [.42, 'cast']], [
      [.20, { root: [0, -.40, 0], kL: [-.02, 0, -.04], kR: [-.02, 0, .04], hips: [16, 0, 0], spine: [10, 0, 0], chest: [14, 0, 0], neck: O3, head: [2, 0, 0], aL: [.20, -.90, .30], fL: [-.40, -.30, .86], aR: [.86, -.20, .30], fR: [.84, .20, .40], hR: [.80, .56, .10] }],
      [.44, { root: [0, .16, .02], kL: [.06, .62, .14], kR: [.06, .64, .16], hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], neck: [-4, 0, 0], head: [-10, 0, 0], aL: [.56, .82, .10], fL: [.40, .90, .10], aR: [.70, -.70, .10], fR: [.56, -.80, .20], hR: [.64, -.74, .20] }],
      [.80, { root: [0, .24, .02], kL: [.08, .70, .12], kR: [.08, .72, .14], chest: [-12, 0, 0], head: [-16, 0, 0], aL: [.44, .90, 0], fL: [.30, .95, 0], aR: [.80, -.58, .06], fR: [.70, -.70, .10], hR: [.80, -.58, .10] }],
      [1.02, { root: [0, -.20, 0], kL: [.02, 0, .04], kR: [.02, 0, -.02], hips: [6, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [2, 0, 0], aL: [.80, -.20, .40], fL: [.50, .40, .76], aR: [.66, -.72, .10], fR: [.70, -.40, .50], hR: [.90, .36, .10] }]], { full: true }),
    // from where he stands, up on the ball of one foot, and the other goes past his own ear and back down to its place; both hands are pulled down as it goes up, the staff lies low across his back
    'Dragon Strike': turned(.74, [[.10, 'whoosh'], [.24, 'hit']], [
      [.12, { aR: [.70, -.60, .36], fR: [.60, -.10, .80], hR: [.20, .97, .10], aL: [.40, -.40, .80], fL: [-.30, .40, .86] }],
      [.18, { aR: [.80, -.56, -.16], fR: [.80, -.50, -.30], hR: [.40, .90, -.14] }], [.24, { aR: [.60, -.70, -.40], fR: [.50, -.60, -.60], hR: [.97, -.20, .10], aL: [.46, -.66, -.60], fL: [.06, -.98, .10] }],
      [.38, { aR: [.64, -.70, -.34], fR: [.54, -.66, -.50], hR: [.96, -.26, .04], aL: [.50, -.70, -.50], fL: [.14, -.98, .0] }],
      [.54, { aR: [.40, -.86, .24], fR: [.24, -.30, .90], hR: [.18, .97, .10], aL: [.50, -.76, .40], fL: [.10, .0, .99] }]], { parts: [FROM_HERE('bow/melee-kick', [[0, .30], [.10, .42], [.24, .60], [.38, .68], [.52, .80], [.74, .88]], [[0, .02], [.10, .0], [.24, .08], [.38, .10], [.52, .0], [.74, .0]], [.02, .13], [.44, .66])], full: true, flat: true, loose: true, fade: .09, out: .36 }),
    // on all fours for a blink; then as long as he is, hands first
    'Tiger Pounce': mo(.84, [[.10, 'whoosh'], [.24, 'jump']], [
      [.18, { root: [0, -.54, -.16], kL: [.14, 0, .06], kR: [.14, .04, -.20], hips: [40, 0, 0], spine: [12, 0, 0], chest: [4, 0, 0], neck: [-14, 0, 0], head: [-34, 0, 0], aL: [.44, -.80, .50], fL: [.10, -.70, .70], aR: [.50, -.76, .40], fR: [.40, -.50, .76], hR: [.86, .16, .40] }],
      [.30, { root: [0, -.04, .26], kL: [.06, .24, -.40], kR: [.06, .34, -.50], hips: [50, 0, 0], spine: [6, 0, 0], chest: [-6, 0, 0], neck: [-12, 0, 0], head: [-30, 0, 0], aL: [.40, .16, .90], fL: [.10, .16, .98], aR: [.44, .10, .90], fR: [.24, .06, .96], hR: [.90, .10, .40] }, 'l'],
      [.48, { root: [0, -.20, .30], kL: [.10, .10, .20], kR: [.08, .20, -.20], hips: [36, 0, 0], aL: [.30, -.30, .90], fL: [.10, -.30, .94], aR: [.40, -.20, .90], fR: [.30, -.30, .90] }],
      [.58, { root: [0, -.56, .14], kL: [.16, 0, .30], kR: [.12, .04, -.20], hips: [34, 6, 0], spine: [14, 0, 0], chest: [10, 6, 0], neck: [-10, 0, 0], head: [-30, 0, 0], aL: [.40, -.74, .54], fL: [.20, -.76, .60], aR: [.70, -.50, .50], fR: [.60, -.50, .60], hR: [.90, .16, -.40] }],
      [.68, { root: [0, -.50, .10], hips: [30, 6, 0] }, 'o']], { full: true }),
    // the legs crossed under him, two hands laid together low down; then they are petals
    'Flaming Lotus': mo(.76, [[.10, 'whoosh'], [.23, 'cast']], [
      [.12, { root: [0, -.24, 0], kL: [-.06, 0, .12], kR: [-.12, 0, -.10], hips: [10, 16, 0], spine: [8, 6, 0], chest: [14, 14, 0], neck: [4, 0, 0], head: [14, -20, 0], aL: [.10, -.84, .50], fL: [-.60, -.30, .74], aR: [.30, -.80, .50], fR: [-.40, -.40, .80], hR: [-.80, .50, .30] }],
      [.23, { root: [0, -.38, .02], kL: [-.10, 0, .16], kR: [-.20, 0, -.16], hips: [2, -14, 0], spine: [-2, -4, 0], chest: [-8, -10, 0], neck: O3, head: [-6, 20, 0], aL: [.90, -.36, .20], fL: [.84, .40, .30], aR: [.90, -.30, .24], fR: [.80, .46, .30], hR: [.62, .78, .06] }],
      [.33, { root: [0, -.42, .02], hips: [1, -17, 0], chest: [-11, -12, 0], aL: [.94, -.24, .12], fL: [.82, .50, .24], aR: [.92, -.26, .24], fR: [.88, .34, .30], hR: [.78, .61, .10] }, 'l'],
      [.46, { root: [0, -.46, .02], hips: [0, -20, 0], chest: [-15, -14, 0], aL: [.96, -.12, .04], fL: [.80, .58, .14], aR: [.94, -.24, .22], fR: [.94, .16, .30], hR: [.92, .38, .12] }, 'o']]),
    // a breath as deep as the man is wide; then his chin goes out over his toes and it comes, in pushes, from the left to the right and back, the staff levelled under it like a spear under a banner
    'Breath of the Wyrm': mo(2.0, [[.12, 'whoosh'], [.34, 'cast']], [
      [.22, { ...CAT, hips: [-8, 0, 0], spine: [-10, 0, 0], chest: [-20, 0, 0], neck: [-6, 0, 0], head: [-14, 0, 0], aL: [.80, -.30, -.30], fL: [.60, .50, .30], aR: [.80, -.40, -.40], fR: [.70, .0, .60], hR: [.40, .50, .74] }],
      [.35, { root: [0, -.34, .26], kL: [.12, 0, .44], kR: [.12, 0, -.20], hips: [14, 10, 0], spine: [6, 6, 0], chest: [2, 8, 0], neck: [6, 4, 0], head: [-20, 10, 0], aL: [.76, -.40, -.50], fL: [.70, -.30, -.60], aR: [.66, -.70, .10], fR: [.40, -.10, .90], hR: [.06, .02, .99] }, 'l'],
      [.56, { root: [0, -.30, .14], hips: [8, 4, 0], spine: [2, 0, 0], chest: [-6, 0, 0], head: [-10, 0, 0] }],
      [.74, { root: [0, -.38, .30], hips: [16, -8, 0], spine: [8, -6, 0], chest: [4, -14, 0], neck: [6, -8, 0], head: [-22, -14, 0], aL: [.84, -.20, -.50], fL: [.80, -.06, -.60], aR: [.60, -.60, .44], hR: [.12, .06, .99] }],
      [.96, { root: [0, -.32, .16], hips: [8, -2, 0], spine: [2, 0, 0], chest: [-6, -4, 0], neck: [4, 0, 0], head: [-10, -4, 0] }],
      [1.14, { root: [0, -.40, .30], hips: [16, 8, 0], spine: [8, 6, 0], chest: [6, 14, 0], neck: [6, 8, 0], head: [-24, 14, 0], aL: [.74, -.44, -.50], fL: [.70, -.30, -.60], aR: [.70, -.66, .0], hR: [-.06, .10, .99] }],
      [1.36, { root: [0, -.34, .18], hips: [8, 2, 0], spine: [4, 0, 0], chest: [-2, 4, 0], neck: [4, 0, 0], head: [-10, 0, 0] }],
      [1.54, { root: [0, -.44, .32], hips: [18, 0, 0], spine: [10, 0, 0], chest: [10, 0, 0], head: [-26, 0, 0], aR: [.66, -.70, .16], hR: [.04, .0, .99] }],
      [1.74, { root: [0, -.38, .16], hips: [16, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], neck: [4, 0, 0], head: [-6, 0, 0], aL: [.60, -.70, .10], fL: [.30, -.20, .90] }]], { strain: 9 }),
    // the shoulders go up round his ears, and down it comes: out of the belly, both arms bent like forelegs
    'Tiger Roar': mo(.98, [[.14, 'whoosh'], [.36, 'cast']], [
      [.20, { root: [0, -.02, -.10], kL: [.06, .10, .06], kR: [.08, 0, -.06], hips: [-6, -10, 0], spine: [-8, -4, 0], chest: [-18, -8, 0], neck: [-4, 0, 0], head: [-10, 10, 0], aL: [.60, .60, .20], fL: [.10, .90, .30], aR: [.66, .50, .20], fR: [.30, .84, .30], hR: [.86, .36, -.20] }],
      [.36, { root: [0, -.50, .10], kL: [.30, 0, .16], kR: [.26, 0, -.10], hips: [20, 0, 0], spine: [10, 0, 0], chest: [10, 0, 0], neck: [-8, 0, 0], head: [-36, 0, 0], aL: [.84, -.20, .50], fL: [.30, -.50, .80], aR: [.84, -.20, .44], fR: [.40, -.40, .80], hR: [.90, .10, .30] }, 'l'],
      [.52, { root: [0, -.52, .12], spine: [11, 8, 0], neck: [-8, 6, 0], head: [-38, 12, 4] }, 'o'],
      [.66, { root: [0, -.50, .12], spine: [10, -8, 0], neck: [-8, -6, 0], head: [-34, -14, -4], aL: [.80, -.30, .50] }]]),
    // up like a flame out of both knees, the thighs drawn up and the shins hanging, half round and back; and down on one knee with the hand flat on the floor
    'Fiery Ascent': mo(1.24, [[.06, 'whoosh'], [.14, 'jump'], [.76, 'hit']], [
      [.14, { root: [0, -.46, .02], kL: [.06, 0, .08], kR: [.06, 0, -.06], hips: [18, -24, 0], spine: [10, -10, 0], chest: [14, -30, 0], aR: [.70, -.70, .10], fR: [.60, -.66, .44], hR: [.80, -.30, .52], aL: [.40, -.70, .50], fL: [-.20, -.10, .96] }, 'o'],
      [.24, { root: [0, .08, 0], kL: [.02, .28, .28], kR: [.02, .22, .30], hips: [-4, 10, 0], spine: [-4, 6, 0], chest: [-8, 16, 0], neck: [-4, 0, 0], head: [-10, -14, 0], aR: [.40, .80, .40], fR: [.20, .90, .36], hR: [.10, .98, .10], aL: [.60, -.70, -.10], fL: [.50, -.80, -.10] }],
      [.40, { root: [0, .10, 0], kL: [.0, .40, .40], kR: [.02, .30, .24], hips: [-8, 30, 0], spine: [-6, 10, 0], chest: [-10, 28, 0], head: [-14, -30, 0], aR: [.36, .90, .16], fR: [.10, .97, .10], hR: [.02, .99, .04], aL: [.56, -.78, -.20], fL: [.44, -.80, -.40] }],
      [.58, { root: [0, .06, 0], kL: [.02, .28, .34], kR: [.02, .42, .30], hips: [6, -24, 0], spine: [4, -8, 0], chest: [6, -20, 0], neck: O3, head: [10, 26, 0], aR: [.86, .46, -.16], fR: [.82, .54, -.20], hR: [.80, .52, -.30], aL: [.50, .30, .70], fL: [.30, .60, .70] }],
      [.68, { root: [0, -.10, .06], kL: [.04, .12, .28], kR: [.04, .16, -.10], hips: [18, 0, 0], aL: [.34, -.30, .86], fL: [.20, -.40, .88] }, 'l'],
      [.76, { ...KNEEL, root: [0, -.56, .10], hips: [24, 10, 0], spine: [6, 6, 0], chest: [8, 16, 0], neck: O3, head: [-8, -12, 0], aL: [.20, -.90, .38], fL: [.10, -.42, .90], aR: [.93, .10, .04], fR: [.90, .36, .14], hR: [.72, .64, .24] }, 'l'],
      [.96, { root: [0, -.60, .11], hips: [27, 12, 0], chest: [9, 18, 0], head: [-20, -14, 0], hR: [.64, .73, .24] }, 'o']], { full: true, soles: [[.76, 1.08, 'R', 52]] }),
    // the arms wide open with the fire standing in both hands, and then he claps, once
    'Inferno Palm': mo(1.16, [[.16, 'whoosh'], [.37, 'cast']], [
      [.18, { root: [0, -.18, -.02], kL: [.04, 0, .06], kR: [.06, 0, -.06], hips: [6, 0, 0], spine: [4, 0, 0], chest: [10, 0, 0], neck: [4, 0, 0], head: [6, 0, 0], aL: [.50, -.86, .10], fL: [.10, -.60, .80], aR: [.50, -.86, .10], fR: [.10, -.60, .80], hR: [.30, .60, .74] }],
      [.37, { root: [0, -.10, -.08], kL: [.16, 0, .14], kR: [.16, 0, -.12], hips: [-6, 0, 0], spine: [-6, 0, 0], chest: [-14, 0, 0], neck: O3, head: [0, 0, 0], aL: [.96, .24, -.20], fL: [.84, .54, 0], aR: [.96, .24, -.20], fR: [.84, .54, 0], hR: [.20, .96, .16] }],
      [.62, { root: [0, -.12, -.12], chest: [-18, 0, 0], aL: [.94, .20, -.30], aR: [.94, .20, -.30], hR: [.24, .97, .06] }, 'o'],
      [.78, { root: [0, -.40, .22], kL: [.12, 0, .36], kR: [.14, 0, -.14], hips: [14, 0, 0], spine: [8, 0, 0], chest: [14, 0, 0], neck: O3, head: [-12, 0, 0], aL: [.10, -.06, .99], fL: [-.16, .06, .98], aR: [.10, -.06, .99], fR: [-.14, .06, .98], hR: [.10, .97, .20] }, 'l'],
      [.92, { root: [0, -.42, .24], chest: [16, 0, 0] }, 'o']]),
    // the staff over his head like the wheel of a mill, and he under it, once round
    'Nine-Dragon Gale': mo(.98, [[.12, 'whoosh'], [.34, 'cast']], [
      [.14, { aR: [.74, .40, .50], fR: [.50, .70, .50], hR: [.80, .30, .50], aL: [.80, -.50, .20], fL: [.60, -.10, .76] }],
      [.34, { aR: [.50, .86, .06], fR: [.34, .94, .02], hR: [.94, -.10, .30], aL: [.94, -.20, -.20], fL: [.90, .20, .30] }],
      [.58, { aR: [.48, .87, .06], fR: [.32, .94, .04], hR: [.80, -.26, -.54], aL: [.90, -.30, .10], fL: [.70, .20, .60] }],
      [.76, { aR: [.94, .20, .20], fR: [.90, .36, .20], hR: [.66, .56, -.50], aL: [.60, -.70, .20], fL: [.30, 0, .94] }]], KICK([[0, .72], [.34, 1.06], [.60, 1.40], [.98, 1.76]], 'axe/360-high', { fade: .22, home: .60, out: .30 })),
    // everything he has goes up, stays there while they look at it, and is let fall
    'Cataclysmic Dragon Slam': mo(1.40, [[.20, 'whoosh'], [.42, 'cast'], [.80, 'whoosh']], [
      [.20, { root: [-.02, -.36, -.06], kL: [.08, 0, .14], kR: [.14, 0, -.16], hips: [18, -20, 0], spine: [10, -8, 0], chest: [14, -26, 0], aR: [.50, -.80, -.20], fR: [.30, -.80, -.40], hR: [.30, -.20, -.93], aL: [.30, -.60, .70], fL: [.0, -.20, .96] }],
      [.44, { root: [0, .08, .02], kL: [.06, .07, .16], kR: [.08, .08, -.06], hips: [-12, 0, 0], spine: [-8, 0, 0], chest: [-14, 0, 0], neck: [-6, 0, 0], head: [-20, 0, 0], aR: [.24, .95, -.10], fR: [.04, .99, -.10], hR: [-.10, .97, -.20], aL: [.40, .90, .06], fL: [.10, .98, .10] }],
      [.74, { root: [0, .06, -.04], hips: [-14, 0, 0], chest: [-19, 0, 0], head: [-10, 0, 0], aR: [.30, .90, -.30], fR: [.10, .90, -.40], hR: [.0, .60, -.80] }, 'o'],
      [.90, { root: [0, -.62, .16], kL: [.10, 0, .40], kR: [.08, .05, -.30], hips: [30, 6, 0], spine: [16, 0, 0], chest: [20, 6, 0], neck: [-4, 0, 0], head: [-22, 0, 0], aR: [.20, -.40, .90], fR: [.06, -.40, .91], hR: [.02, -.10, .99], aL: [.90, -.10, -.40], fL: [.86, .20, -.40] }, 'l'],
      [1.10, { root: [0, -.65, .17], hips: [32, 8, 0], chest: [22, 8, 0] }, 'o']], { full: true, soles: [[.90, 1.20, 'R', 52]] }),
    // from the knee and up on one leg with it, half turned away, and the flat hand stops where the sun stands an hour after it has risen: ahead of him, beside his eyes
    'Palm of the Dawn': mo(.76, [[.10, 'whoosh'], [.24, 'hit']], [
      [.13, { root: [.02, -.44, -.02], kL: [.06, 0, .20], kR: [.10, 0, -.12], hips: [18, 18, 0], spine: [10, 8, 0], chest: [14, 22, 0], aL: [.30, -.94, .10], fL: [.10, -.80, .60], aR: [.70, -.20, .50], fR: [.50, .40, .70], hR: [.50, .80, .20] }],
      [.24, { root: [.08, .0, .16], kL: [.0, 0, .18], kR: [-.04, .58, .40], hips: [-4, -24, 0], spine: [-4, -10, 0], chest: [-4, -28, 0], aL: [.68, -.08, .73], fL: [.62, .12, .78], aR: [.90, -.42, .04], fR: [.94, -.24, .18], hR: [.92, .38, .06] }],
      [.40, { root: [.08, .03, .18], kR: [-.04, .64, .36], hips: [-6, -28, 0], chest: [-8, -32, 0], aL: [.72, .02, .69], fL: [.64, .22, .74], hR: [.86, .50, .08] }, 'o'],
      [.54, { root: [.03, -.12, .12], kL: [.01, 0, .14], kR: [.0, .06, .20], hips: [2, -8, 0], spine: O3, chest: [2, -8, 0], aL: [.40, -.40, .84], fL: [.10, .10, .98], aR: [.66, -.70, -.10], fR: [.60, -.40, .60], hR: [.30, .94, -.20] }]]),
    // the bell stands before his right foot: up on his toes, the book kept safe at his breast, and one blow straight down on its crown, no harder than needed; it throws the staff back up to him, the head goes over, and he listens to it die away
    'Resonating Bellstrike': mo(1.10, [[.20, 'whoosh'], [.36, 'cast']], [
      [.22, { root: [.02, .02, -.06], kL: [.04, .03, .10], kR: [.08, .10, -.06], hips: [-4, -14, 0], spine: [-4, -6, 0], chest: [-8, -12, 0], neck: O3, head: [4, 24, 0], aR: [.66, .70, .16], fR: [.40, .90, .06], hR: [.30, .80, -.52], aL: [.50, -.84, .20], fL: [-.62, .10, .78] }],
      [.36, { root: [-.08, -.24, .10], kL: [.03, 0, .02], kR: [.14, 0, .30], hips: [4, -20, 0], spine: [2, -6, 0], chest: [4, -10, -4], head: [2, 16, 0], aR: [.56, -.44, .70], fR: [.46, -.50, .73], hR: [.36, -.52, .78], aL: [.52, -.84, .16], fL: [-.66, .10, .74] }, 'l'],
      [.46, { root: [-.07, -.17, .06], chest: [-2, -8, -2], aR: [.58, -.30, .76], fR: [.48, -.10, .87], hR: [.40, .30, .87] }, 'o'],
      [.62, { root: [-.05, -.20, .03], hips: [2, -12, -3], spine: [2, -4, -2], chest: [2, -6, -4], neck: [2, 14, -10], head: [4, 30, -16], hR: [.38, .44, .81] }],
      [.84, { root: [-.05, -.16, .02], kR: [.13, 0, .16], chest: [0, -4, -5], neck: [2, 14, -12], head: [6, 30, -20], aR: [.58, -.50, .64], fR: [.44, -.20, .87], hR: [.30, .70, .64] }]]),
    // he puts his heels together and bows his head; whoever answers the bow answers a robe
    'Zen Dash': mo(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.12, { root: [0, 0, -.02], kL: [-.05, 0, -.05], kR: [-.05, 0, .03], hips: [2, 8, 0], spine: [4, 0, 0], chest: [8, 0, 0], neck: [8, 0, 0], head: [16, 0, 0], aL: [.30, -.80, .50], fL: [-.40, .10, .90], aR: [.30, -.80, .50], fR: [-.10, -.10, .98], hR: [.02, .99, .02] }],
      [.21, { root: [0, -.02, -.02], chest: [14, 0, 0], hips: [6, 8, 0], neck: [6, 0, 0], head: [16, 0, 0] }],
      [.32, { root: [0, -.30, .06], kL: [.10, 0, .20], kR: [.10, 0, -.18], hips: [6, -30, 0], spine: [2, -8, 0], chest: [2, -20, 0], neck: O3, head: [-4, 40, 0], aL: [.90, -.16, .30], fL: [.80, .20, .50], aR: [.80, -.40, -.40], fR: [.80, -.20, -.50], hR: [.40, .70, -.60] }, 'l']], { full: true }),
    // a string of beads is swung once round over his head with the left hand, wide, from the wrist, and let run
    'Orbiting Prayer Beads': mo(.98, [[.14, 'whoosh'], [.34, 'cast']], [
      [.11, { root: [-.03, -.12, -.04], kL: [.02, 0, .04], kR: [.06, 0, -.06], hips: [2, 16, 0], spine: [2, 8, 0], chest: [2, 16, 4], aL: [.94, -.10, -.34], fL: [.90, .30, -.30], aR: [.60, -.70, .30], fR: [.50, -.30, .80], hR: [.10, .99, .04] }],
      [.22, { root: [0, -.04, 0], hips: [-4, 4, 0], spine: [-4, 0, 0], chest: [-6, -4, -4], aL: [.40, .90, -.20], fL: [.0, .97, -.24], hR: [.14, .98, .04] }, 'l'],
      [.34, { root: [.03, -.16, .06], kL: [.03, 0, .16], hips: [4, -14, 0], spine: [2, -8, 0], chest: [4, -26, -4], aL: [.20, .92, .34], fL: [-.20, .94, .28], aR: [.74, -.60, 0], fR: [.70, -.30, .60], hR: [.20, .98, 0] }, 'l'],
      [.46, { root: [.03, -.18, .06], hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 4, 0], aL: [.76, .46, .46], fL: [.74, .56, .38] }, 'l'],
      [.62, { root: [0, -.16, .02], hips: [2, 14, 0], chest: [0, 26, 4], aL: [.96, .20, .20], fL: [.92, .36, .10] }, 'o']]),
    // a yard is swept: there, and back, from the hips, the feet following the broom
    'Sweeping Gale': round(1.02, [[.16, 'whoosh'], [.34, 'cast']], [
      [.18, { root: [-.08, -.26, .02], kL: [.02, 0, .10], kR: [.20, 0, -.06], hips: [14, -26, 0], spine: [8, -12, 0], chest: [10, -30, 0], neck: O3, head: [0, 34, 0], aR: [.86, -.44, .26], fR: [.80, -.36, .48], hR: [.42, -.66, .62], aL: [.20, -.70, .66], fL: [-.40, -.20, .90] }],
      [.25, { aR: [.54, -.34, .77], fR: [.42, -.40, .82], hR: [-.04, -.98, .18] }],
      [.35, { root: [.08, -.32, .06], kL: [.20, 0, .20], kR: [.10, 0, -.04], hips: [16, 24, 0], spine: [8, 10, 0], chest: [12, 28, 0], neck: O3, head: [0, -30, 0], aR: [-.20, -.74, .64], fR: [-.50, -.60, .62], hR: [-.70, -.56, .44], aL: [.80, -.40, .10], fL: [.70, .0, .70] }],
      [.44, { hips: [14, 28, 0], chest: [8, 32, 0], aR: [-.24, -.60, .76], hR: [-.84, -.24, .44] }, 'o'],
      [.53, { root: [.0, -.29, .07], hips: [14, 4, 0], chest: [8, 2, 0], aR: [.36, -.24, .90], fR: [.24, -.30, .92], hR: [-.24, -.94, .24] }],
      [.62, { root: [-.06, -.30, .10], kL: [.16, 0, .22], kR: [.20, 0, .10], hips: [16, -18, 0], spine: [8, -10, 0], chest: [10, -26, 0], neck: O3, head: [0, 28, 0], aR: [.78, -.46, .42], fR: [.66, -.44, .61], hR: [.30, -.76, .58], aL: [.30, -.60, .74], fL: [-.20, .0, .97] }],
      [.74, { hips: [12, -22, 0], chest: [4, -30, 0], aR: [.90, -.34, .26], fR: [.80, -.36, .48], hR: [.42, -.56, .71] }, 'o']]),
    // the mallet: from behind the shoulder, the whole back into it, and stopped dead where the first gong hangs
    'Wave of Light': mo(1.10, [[.24, 'whoosh'], [.39, 'cast']], [
      [.24, { root: [-.08, -.22, -.22], kL: [.02, 0, .04], kR: [.14, 0, -.26], hips: [-2, -36, 0], spine: [-4, -14, 0], chest: [-8, -40, 0], aR: [.74, .16, -.65], fR: [.50, .44, -.75], hR: [.40, .10, -.91], aL: [.10, -.10, .97], fL: [-.20, .10, .96] }],
      [.39, { root: [.03, -.36, .28], kL: [.05, 0, .46], kR: [.05, 0, -.10], hips: [10, 24, 0], spine: [8, 12, 0], chest: [12, 32, 0], aR: [.10, .0, .99], fR: [-.14, -.04, .98], hR: [-.40, .04, .91], aL: [.80, -.30, -.50], fL: [.76, .0, -.60] }, 'l'],
      [.58, { root: [.03, -.38, .30], chest: [13, 36, 0], hR: [-.46, .10, .88] }, 'o'],
      [.80, { root: [.02, -.22, .16], kL: [.03, 0, .26], kR: [.03, 0, -.04], hips: [4, 10, 0], spine: [2, 4, 0], chest: [4, 12, 0], aR: [.40, -.40, .80], fR: [.30, .10, .94], hR: [.30, .84, .46], aL: [.66, -.70, .10], fL: [.40, -.10, .90] }]]),
    // sitting, with nothing in the world to do, one hand going up past the seven of them: belly, breastbone, throat, brow
    'Chakras Open': tl(1.36, [[.16, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [5, 0, 0], chest: [16, 0, 0], look: [22, 0, 0], root: [0, -.12, 0], kL: [.05, 0, .05], kR: [.06, 0, -.04], L: [[.30, -.86, .42], [-.62, -.44, .65]], R: [[-.66, -.66, .36], [-.40, -.20, .89], [-.10, .99, .05]] }],
      [.42, { hips: [0, 0, 0], chest: [-2, 0, 0], look: [2, 0, 0], root: [0, -.03, 0], L: [[.44, -.70, .56], [-.60, .30, .74]], R: [[-.84, -.38, .38], [-.70, .22, .68], [-.24, .96, .10]] }],
      [.64, { hips: [-3, 0, 0], chest: [-9, 0, 0], look: [-10, 0, 0], root: [0, .02, 0], L: [[.44, .10, .89], [-.24, .78, .58]], R: [[-.92, -.04, .38], [-.84, .46, .30], [-.44, .88, .10]] }],
      [.90, { hips: [-4, 0, 0], chest: [-12, 0, 0], look: [-22, 0, 0], root: [0, .05, .02], kL: [.04, .06, .03], kR: [.05, .06, -.03], L: [[.30, .94, .12], [-.10, .99, .06]], R: [[-.92, .32, .22], [-.86, .50, .10], [-.50, .86, 0]] }],
      [1.12, { hips: [0, 0, 0], chest: [-3, 0, 0], look: [-6, 0, 0], root: [0, -.02, 0], kL: [.02, 0, .05], kR: [.03, 0, -.03], L: [[.90, .06, .42], [.72, .40, .56]], R: [[-.70, -.50, .50], [-.44, 0, .90], [-.12, .99, 0]] }]], { full: true }),
    // the palm is held up to the sky, turned over, and pressed down until his knee is on the ground
    'Heavenly Palm': mo(1.34, [[.18, 'whoosh'], [.40, 'cast']], [
      [.20, { root: [0, -.20, 0], kL: [.02, 0, .06], kR: [.04, 0, -.06], hips: [8, 14, 0], spine: [4, 6, 0], chest: [8, 14, 0], aL: [.30, -.70, .60], fL: [-.20, .40, .88], aR: [.70, -.50, .20], fR: [.60, .0, .76], hR: [.14, .98, .06] }],
      [.40, { root: [0, .05, .06], kL: [.02, 0, .10], kR: [.04, .07, -.04], hips: [-6, 14, 4], spine: [-6, 6, 4], chest: [-10, 18, 6], neck: [-4, 4, 0], head: [-14, -16, -6], aL: [.72, .66, .20], fL: [.60, .78, .16], aR: [.86, -.40, -.20], fR: [.84, -.20, .40], hR: [.30, .95, .0] }],
      [.62, { root: [0, .02, .02], chest: [-14, 24, 8], aL: [.80, .58, .06], fL: [.68, .72, .0] }],
      [.90, { root: [0, -.56, .08], kL: [.06, 0, .32], kR: [.05, .05, -.32], hips: [18, -6, 0], spine: [6, -4, 0], chest: [8, -10, 0], neck: O3, head: [-6, 10, 0], aL: [.14, -.74, .66], fL: [.06, -.40, .91], aR: [.92, -.10, .16], fR: [.84, .20, .44], hR: [.36, .93, .06] }],
      [1.08, { root: [0, -.62, .09], hips: [21, -8, 0], chest: [10, -12, 0], hR: [.30, .95, .06] }, 'o']], { full: true, soles: [[.92, 1.14, 'R', 52]] }),
    // he makes himself as small as a seed; then one leap, open from hand to hand like a cross, the staff level; he comes down on both feet and stands in it so, shaking with it; and he sinks for a long time, and the last of it he presses into the ground
    'Nirvana Flash': mo(1.52, [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { root: [0, -.52, -.04], kL: [.02, 0, .10], kR: [.04, 0, -.10], hips: [24, 0, 0], spine: [12, 0, 0], chest: [16, 0, 0], neck: [-10, 0, 0], head: [-18, 0, 0], aL: [.30, -.84, .44], fL: [-.80, -.16, .56], aR: [.36, -.50, .78], fR: [-.10, .0, .99], hR: [.96, .10, .20] }],
      [.30, { root: [0, -.62, -.06], kL: [.02, 0, .10], kR: [.04, 0, -.10], hips: [28, 0, 0], chest: [19, 0, 0], head: [-22, 0, 0] }],
      [.37, { root: [0, .22, .04], kL: [.0, .30, -.10], kR: [.02, .52, .26], hips: [-8, 0, 0], spine: [-8, 0, 0], chest: [-16, 0, 0], neck: [-4, 0, 0], head: [-16, 0, 0], aL: [.98, .16, -.04], fL: [.98, .18, .0], aR: [.99, .06, -.04], fR: [.99, .04, .0], hR: [.98, -.04, .16] }, 'l'],
      [.44, { root: [0, .34, .02], kL: [.0, .40, -.14], kR: [.02, .64, .26], chest: [-20, 0, 2], hR: [.99, .12, .06] }], [.56, { root: [.01, .02, .02], kL: [.10, 0, .10], kR: [.12, 0, -.08], chest: [-14, 4, -2], aL: [.96, .24, .0], fL: [.95, .28, .0], hR: [.99, .02, .10] }, 'i'],
      [.64, { root: [0, -.14, .02], hips: [-4, 0, 0], chest: [-14, -3, 2], aL: [.98, .18, -.06], hR: [.99, .12, .02] }, 'o'], [.76, { root: [0, -.10, .02], chest: [-18, 3, -1], head: [-20, 0, 0], aL: [.95, .28, -.04], hR: [.99, .04, .08] }],
      [.90, { root: [0, -.20, .02], kL: [.10, 0, .10], kR: [.12, 0, -.08], hips: [2, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], neck: O3, head: [-4, 0, 0], aL: [.90, .30, .30], fL: [.70, .60, .40], aR: [.90, .10, .30], fR: [.80, .30, .50], hR: [.80, .56, .20] }],
      [1.06, { root: [0, -.56, .06], kL: [.24, 0, .14], kR: [.24, 0, -.04], hips: [16, 0, 0], spine: [10, 0, 0], chest: [14, 0, 0], neck: O3, head: [-10, 0, 0], aL: [.34, -.70, .62], fL: [.16, -.74, .66], aR: [.90, .10, .40], fR: [.80, .40, .44], hR: [.30, .94, .10] }],
      [1.24, { root: [0, -.61, .07], hips: [19, 0, 0], chest: [17, 0, 0], aL: [.38, -.74, .56] }, 'o']], { full: true }),
  },
}, {
  '*': { by: [.62, .45, .75] }, great: { low: [[.75, .77]] },
  'Tiger Roar': { by: [.55, .4, .7], sink: .42 }, 'Tiger Pounce': { by: [.55, .4, .7], sink: .45 }, 'Fiery Ascent': { by: [.6, .45, .75], sink: .5 }, 'Cataclysmic Dragon Slam': { by: [.6, .5, .8], sink: .5 }, 'Heavenly Palm': { by: [.6, .45, .75], sink: .5 }, 'Nirvana Flash': { by: [.6, .45, .75], sink: .42 },
});
