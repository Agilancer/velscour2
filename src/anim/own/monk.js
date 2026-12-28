import { O3, act, deed as plain, poise , hit, warded } from './kit.js'; import WARD from './monk_ward.js';
import { deed } from './flow.js';
import { made, ramp, line } from './made.js';
import { REST } from '../motion.js';
import { qMul } from '../../core/math.js';
import { upright, told, flinch, ram } from './tall.js';
import { limbs } from './poses.js';

// monk: a post driven into the ground: heels under him, back like a wall, the staff laid along the arm behind his shoulder and one open palm before his belly; he moves only when it hurts somebody
const MO = { aR: [.44, -.89, -.08], fR: [.46, -.80, -.38], hR: [.05, .97, -.23], aL: [.58, -.81, .04], fL: [.26, -.16, .95], hL: [0, .8, .6], hips: [0, -8, 0], spine: [-1, 0, 0], chest: [-3, 4, 0] }, mo = deed(MO, .035), sit = plain(MO), CAT = { root: [-.03, -.22, -.16], kL: [.02, 0, .08], kR: [.05, 0, -.12] }, KNEEL = { root: [0, -.52, .04], kL: [.05, 0, .30], kR: [.05, .05, -.34] }, SIT = { root: [0, -.80, -.14], kL: [.08, .03, .10], kR: [.10, .03, .10] };
// the trunk and the legs of a recorded kick or turn; the arms and the staff are told over it
const KICK = (at, mo = 'sword/kick', o = {}) => ({ parts: act(mo, at).parts, full: true, ...o });
// deeds told by the floor (tall.js): the right hand has the staff, the left the book
const tl = told({ ...MO, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] }, limbs([-.004, 1.406, .091], [[.032, 1.442, .091], [.184, 1.442, .031], [.262, 1.223, .035], [.391, 1.035, .103], [.440, .964, .129]], [[-.045, 1.442, .093], [-.199, 1.442, .030], [-.285, 1.219, .041], [-.411, 1.020, .105], [-.457, .947, .129]]), [1, 1, 1]);
// a fist on the staff that stands on the floor by itself: where it is, from between the shoulders, in metres (measured so that the staff stays on its spot while he turns and leans beside it)
const on = (x, y, z) => ({ to: [x, y, z], pole: [-.6, -.7, -.2], h: [-.02, .999, -.03] });
// where the staff stands by itself while he works with the other hand; where the book is put away in his sash and fetched out of it again (the clip says from when to when it is away: gone; and when the bare palm looks at them: palm)
const POST = [[-.46, -.78, .42], [-.14, -.36, .92], [-.02, .998, .05]], SASH = [[.56, -.80, -.22], [-.44, -.10, .89]];
const HELD = { aR: [.44, -.86, .24], fR: [.24, -.10, .96], hR: [.06, .99, .06], aL: [.52, -.80, .30], fL: [.10, .06, .99], hL: [0, .8, .6] };          // his arms while he is struck
// the same for a deed that ends with his right side turned away: the staff is told from the breast, and would end behind him
const turned = deed({ ...MO, aR: [.26, -.88, .40], fR: [-.10, .04, .99], hR: [.06, .99, .06] }, .035);
// how he plants himself: drawn back on the hind leg; the left knee forward; both knees wide, as on a horse
const BACK = { root: [-.05, -.16, -.10], kL: [.03, 0, .10], kR: [.08, 0, -.14] }, BOW = { root: [.03, -.28, .18], kL: [.05, 0, .36], kR: [.06, 0, -.16] }, HORSE = { root: [0, -.32, 0], kL: [.24, 0, .06], kR: [.24, 0, -.04] };
// a kicker tips away from his kick, but he does not lie down for it: whatever the back leans beyond so many degrees is taken off all of him over the hips, and the legs go where they went
const TQ = new Float64Array(8), LEAN = 34, upTo = (o, most = LEAN) => { let x = 0, z = 0, y = 0; for (const i of [4, 8]) { const a = o[i], b = o[i + 1], c = o[i + 2], w = o[i + 3]; x += 2 * (a * b - w * c); y += 1 - 2 * (a * a + c * c); z += 2 * (b * c + w * a); }
  const r = Math.hypot(x, z), A = Math.atan2(r, y) - most * Math.PI / 180; if (A <= 0 || r < 1e-6) return; const s = Math.sin(A / 2) / r; TQ[4] = -z * s; TQ[5] = 0; TQ[6] = x * s; TQ[7] = Math.cos(A / 2); for (let i = 0; i < 52; i += 4) { qMul(TQ, 0, TQ, 4, o, i); for (let c = 0; c < 4; c++) o[i + c] = TQ[c]; } };
// a side kick that was thrown once, straight ahead: he stands on its heel and is turned a whole round with the leg out
const CRANE = made('great/kick2', .92, line([[0, .10], [.17, .50], [.27, .63], [.56, .63], [.80, 1.05], [.92, 1.50]]), (o, t, b) => {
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
export default warded(upright({
  // the only one who stands on both feet alike, like a post: he sinks a finger's breadth with his breath and rises again
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(10.8, { root: [0, -.004, 0], aR: [.44, -.89, .12], fR: [.32, -.12, .94], hR: [0, 1, .04], aL: [.32, -.93, -.18], fL: [-.74, -.04, .67], hL: [-.8, .4, .45] }, { root: [0, -.018, 0], chest: [-1.5, 0, 0] }, null, .36),
  stance: { ...MO, neck: O3, head: [3, 4, 0], kL: [.01, 0, .05], kR: [.02, 0, -.03], root: [0, -.05, 0] },
  runPose: { aR: [.80, -.52, .30], fR: [.92, -.26, .10], hR: [.86, .50, -.10], aL: [.44, -.86, .26], fL: [.10, -.20, .97], chest: [0, 0, 0] },
  gait: { step: 1, carry: { L: [11, 13], R: [11, 12], turn: [24, 6], late: .10, hand: .3 }, walk: 2.2, lean: 0, runLean: 5, bob: .5, twist: .4, weave: 0, sway: .3, armSwing: .03, breathe: .8, breath: 1.16 },
  moves: { ward: true, idle: ['axe/unarmed-idle'], track: { stand: .08, walk: .11, run: .08 }, walk: { f: 'plain/walkingb', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.9, 0, 0], spine: [.9, .8, .5], chest: [.9, .9, .6], neck: [.9, .8, .6], head: [.9, .8, .5], root: [.9, 0, 0], kL: [0, 0, 0], kR: [0, 0, 0], left: [1, 1, .9], right: 1 }, add: {}, rest: .6 },
  clips: {
    // the wheel of the law: the lotus goes over from right to left on nothing but two wrists and a hip, and comes back the way it went
    swing1: { ...act('strike/attack-two-handed-horizontal-swing', [[0, .20], [.09, .42], [.185, .60], [.28, .72], [.46, 1.02], [.68, 1.44]], hit(.185, .1), { out: .24, full: true, steps: [[.03, .16, 'L', .06], [.38, .54, 'L', .05, 0, 'home'], [.46, .62, 'R', .05, 0, 'home']] }), keys: [
      [.09, { aL: [.40, -.74, .54], fL: [-.30, .10, .95], hL: [0, .8, .6], aR: [.86, -.10, -.20], fR: [.72, .30, -.50], hR: [.70, .34, -.60] }],
      [.185, { aL: [.74, -.62, .26], fL: [.50, .10, .86], aR: [.24, -.14, .94], fR: [.14, .02, .98], hR: [.18, .04, .98] }, 'l'],
      [.30, { aL: [.84, -.52, -.14], fL: [.70, .10, .70], aR: [-.02, -.34, .92], fR: [-.40, -.14, .90], hR: [-.66, -.16, .74] }, 'o'],
      [.39, { hR: [-.60, .44, .67] }],
      [.50, { aL: [.60, -.78, .10], fL: [.26, -.10, .96], aR: [.36, -.84, .40], fR: [.10, -.20, .97], hR: [-.02, .97, .22] }]] },
    // the bar of a gate: level, straight into the breastbone, front foot and lotus landing together
    swing2: act('strike/attack-staff-combo', [[0, .76], [.09, .86], [.19, 1.12], [.28, 1.26], [.46, 1.58], [.70, 1.96]], hit(.19, .1), { out: .26, full: true, steps: [[.03, .17, 'L', .06], [.28, .44, 'L', .06, 0, 'home'], [.36, .50, 'R', .05, 0, 'home']], keys: [[.19, { chest: [0, 0, 0] }], [.28, { chest: [0, 10, 0] }], [.42, { chest: [0, 0, 0] }]], aim: [[0, { aL: null, fL: null }], [.12, { aL: [.56, -.80, -.20], fL: [.30, -.06, .95] }], [.44, { aL: [.60, -.78, -.16], fL: [.34, -.06, .94] }], [.70, { aL: [.42, -.90, -.10], fL: [-.40, -.06, .91] }]] }),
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
    // the book goes into the sash, and he drinks as they do at a spring: from the hollow of his hand, the head back, without letting go of the staff
    drink: tl(.74, [[.3, 'cast']], [
      [.10, { hips: [0, 0, 0], chest: [2, 0, 0], look: [12, 0, 0], root: [0, -.03, 0], L: SASH, R: on(-.35, -.21, .29) }],
      [.22, { chest: [4, -2, 0], look: [16, 0, 0], L: { to: [.08, -.04, .24], pole: [.8, -.6, 0] }, R: on(-.35, -.20, .29) }],
      [.32, { hips: [-1, 0, 0], chest: [-5, -4, 0], look: [-16, 0, 0], root: [0, .0, -.02], L: { to: [.04, .10, .17], pole: [.9, -.3, .1] }, R: on(-.35, -.21, .32) }],
      [.46, { hips: [-1, 0, 0], chest: [-8, -4, 0], look: [-26, 0, 0], L: { to: [.04, .12, .15], pole: [.9, -.2, .1] }, R: on(-.35, -.21, .33) }, 'o'],
      [.62, { hips: [0, 0, 0], chest: [2, 0, 0], look: [2, 0, 0], root: [0, -.02, 0], L: SASH, R: on(-.35, -.20, .29) }]], { gone: { L: [.11, .64] }, post: [0, .66] }),
    // everything up: he gets out of his knees onto his toes, the lotus as high as it will go and the book beside it
    raise: mo(.84, [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { root: [0, -.30, -.02], kL: [.16, 0, .04], kR: [.16, 0, -.06], hips: [10, -6, 0], spine: [8, 0, 0], chest: [12, -10, 0], aR: [.56, -.60, .56], fR: [.30, .20, .90], hR: [.44, .86, .20], aL: [.30, -.80, .50], fL: [-.40, -.10, .90] }],
      [.36, { root: [0, .05, .04], kL: [.16, .06, .04], kR: [.16, .06, -.06], hips: [-6, 0, 0], spine: [-6, 0, 0], chest: [-10, 4, 0], neck: [-4, 0, 0], head: [-16, 0, 0], aR: [.52, .84, .10], fR: [.22, .97, .05], hR: [.08, .99, .05], aL: [.60, .60, .50], fL: [.34, .84, .42] }],
      [.52, { root: [0, .02, .02], chest: [-13, 6, 0], head: [-20, 0, 0], aR: [.60, .78, .04], fR: [.34, .93, 0], hR: [.16, .98, 0], aL: [.72, .50, .46], fL: [.50, .74, .44] }, 'o'],
      [.66, { root: [0, -.16, 0], kL: [.12, 0, .04], kR: [.12, 0, -.06], hips: [2, 0, 0], spine: O3, chest: [2, 0, 0], neck: O3, head: [-2, 0, 0], aR: [.84, -.20, .30], fR: [.70, .30, .60], hR: [.30, .95, 0], aL: [.80, -.40, .40], fL: [.50, .20, .84] }]]),
    // the foot of the staff on the ground before him, once, so that they feel it in their knees; it stands there and he leans on it, the free arm with the book thrown out for the balance
    slam: tl(.84, [[.18, 'whoosh'], [.34, 'cast']], [
      [.18, { hips: [-4, -8, 0], chest: [-8, -12, 0], look: [-2, 0, 0], root: [.02, .03, -.05], kL: [.02, 0, .02], kR: [.05, .16, .06], R: [[-.44, .34, .80], [-.10, .74, .66], [-.16, .98, -.06]], L: [[.60, -.50, .60], [.20, .40, .88]] }],
      [.27, { hips: [2, -2, 0], chest: [4, -2, 0], look: [4, 0, 0], root: [0, -.06, .02], kR: [.05, .02, -.02], R: [[-.38, -.40, .83], [-.14, -.10, .98], [-.08, .99, .06]] }, 'l'],
      [.34, { hips: [7, 4, 0], chest: [20, 8, 0], look: [8, 0, 0], root: [0, -.20, .06], kL: [.08, 0, .18], kR: [.09, 0, -.07], R: [[-.30, -.92, .26], [-.06, -.91, .42], [-.03, .995, .08]], L: [[.90, -.20, .38], [.80, .10, .59]] }, 'l'],
      [.52, { hips: [6, 4, 0], chest: [17, 9, 0], look: [2, 0, 0], root: [0, -.19, .06], R: [[-.30, -.92, .26], [-.06, -.91, .42], [-.03, .995, .08]], L: [[.94, -.10, .32], [.84, .16, .52]] }, 'o'],
      [.68, { hips: [0, -4, 0], chest: [0, 0, 0], root: [0, -.05, .02], kL: [.02, 0, .08], kR: [.03, 0, -.04], R: POST, L: [[.62, -.68, .40], [.26, 0, .96]] }]]),
    // the staff laid across, and the whole of him leans on it: a bar put before a door
    push: mo(.70, [[.14, 'whoosh'], [.26, 'cast']], [
      [.07, { root: [-.01, -.10, -.06], aR: [.82, -.50, .28], fR: [.60, -.16, .78], hR: [-.30, .50, .80] }, 'l'],
      [.14, { root: [-.02, -.20, -.12], kL: [.02, 0, .10], kR: [.10, 0, -.16], hips: [2, -8, 0], spine: [2, -4, 0], chest: [2, -10, 0], aR: [.62, -.70, .10], fR: [-.40, .10, .90], hR: [-.96, .22, .06], aL: [.66, -.74, -.06], fL: [.0, .36, .93] }],
      [.265, { root: [.02, -.28, .20], kL: [.05, 0, .38], kR: [.06, 0, -.16], hips: [10, 6, 0], spine: [6, 6, 0], chest: [8, 12, 0], aR: [-.02, -.34, .94], fR: [-.24, -.04, .97], hR: [-.98, .10, -.12], aL: [.46, -.20, .86], fL: [.20, .26, .95] }],
      [.44, { root: [.02, -.32, .25], hips: [12, 8, 0], chest: [10, 14, 0], aR: [-.04, -.30, .95], hR: [-.98, .04, -.16] }, 'o'],
      [.565, { root: [.01, -.14, .10], hips: [5, 2, 0], spine: [2, 2, 0], chest: [4, 6, 0], aR: [.70, -.50, .50], fR: [.60, -.20, .77], hR: [-.50, .50, .70] }]]),
    // he sits down on his heels, lays the staff over his knees and the book to his forehead, and gets up when he has finished
    pray: tl(2.2, [[.9, 'cast']], [
      [.30, { hips: [0, 0, 0], chest: [0, 0, 0], look: [4, 0, 0], root: [0, -.03, 0], kL: [.0, 0, .03], kR: [.01, 0, -.01], R: on(-.35, -.18, .30), L: [[.34, -.80, .50], [-.50, .30, .81]] }],
      [.58, { chest: [-3, 0, 0], look: [-6, 0, 0], root: [0, -.01, 0], R: on(-.33, -.17, .33), L: [[.26, -.62, .74], [-.44, .70, .56]] }],
      [.92, { hips: [15, 0, 0], chest: [38, 0, 0], look: [40, 0, 0], root: [0, -.03, -.07], R: on(-.34, -.14, .22), L: [[.24, -.62, .74], [-.44, .55, .71]] }],
      [1.32, { hips: [15, 0, 0], chest: [40, 0, 0], look: [44, 0, 0], R: on(-.37, -.12, .20), L: [[.24, -.64, .73], [-.44, .53, .72]] }, 's'],
      [1.74, { hips: [0, 0, 0], chest: [-3, 0, 0], look: [-4, 0, 0], root: [0, -.02, 0], R: on(-.35, -.17, .30), L: [[.32, -.76, .56], [-.36, .34, .87]] }]], { post: [0, 1.80] }),
    // one short word: the knee up, the foot down so that the floor hears it, the lotus out at arm's length to his right and the book at his belt, so that nothing is before the mouth it comes from
    roar: tl(1.06, [[.2, 'roar'], [.34, 'cast']], [
      [.18, { hips: [2, -8, 0], chest: [10, -12, 0], look: [14, 0, 0], root: [.06, -.03, -.02], kL: [.0, 0, .04], kR: [.05, .34, .16], R: [[-.60, -.20, .77], [-.34, .66, .67], [-.14, .98, .10]], L: [[.50, -.82, .28], [-.36, .0, .93]] }],
      [.335, { hips: [0, 2, 0], chest: [-8, 4, 0], look: [-14, 0, 0], root: [-.02, -.17, .04], kL: [.10, 0, .02], kR: [.16, 0, .14], R: [[-.93, -.20, .30], [-.84, .20, .50], [-.22, .97, .06]], L: [[.66, -.74, -.12], [.12, -.16, .98]] }, 'l'],
      [.54, { hips: [0, 4, 0], chest: [-12, 6, 0], look: [-20, 0, 0], root: [-.02, -.18, .05], R: [[-.95, -.12, .28], [-.86, .26, .44], [-.26, .96, .04]], L: [[.70, -.70, -.14], [.18, -.12, .98]] }, 'o'],
      [.82, { hips: [0, 0, 0], chest: [-2, 0, 0], look: [-2, 0, 0], root: [-.01, -.08, .02], kL: [.04, 0, .04], kR: [.05, 0, .02], R: [[-.60, -.72, .34], [-.30, -.10, .95], [-.06, .998, .02]], L: [[.54, -.80, .24], [.10, .0, .99]] }]]),
    // he was sitting there all the time, legs folded, the staff over his knees; he opens his eyes, sets it upright and gets up along it
    wake: mo(2.6, [], [
      [.04, { root: [0, -.80, -.12], kL: [.08, .08, .10], kR: [.10, .08, .10], hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: [6, 0, 0], head: [16, 0, 0], aR: [.30, -.56, .77], fR: [-.20, .02, .98], hR: [-.98, .06, .10], aL: [.42, -.90, .08], fL: [.10, -.10, .99] }],
      [.80, { chest: [2, 0, 0], neck: O3, head: [2, 0, 0], root: [0, -.79, -.12] }],
      [1.30, { root: [0, -.76, -.12], chest: [2, -8, 0], head: [-6, 10, 0], aR: [.60, .36, .72], fR: [.24, .84, .46], hR: [.14, .99, 0] }],
      [1.75, { root: [0, -.40, 0], kL: [.06, 0, .22], kR: [.05, .05, -.20], hips: [16, 0, 0], spine: [8, 0, 0], chest: [8, -6, 0], aR: [.56, .10, .80], fR: [.30, .50, .80], hR: [.12, .99, 0] }],
      [2.15, { root: [0, -.08, .02], kL: [.02, 0, .10], kR: [.02, 0, -.04], hips: [2, 0, 0], spine: O3, chest: [-4, 4, 0], neck: O3, head: [-6, -6, 0], aR: [.50, -.84, .16], fR: [.30, -.10, .94], hR: [.03, .998, .0] }]], { out: .4, full: true, post: [1.2, 2.6] }),
    // struck: the breath goes, the back stays where it is
    hurt: flinch('magic/react-small-from-front', .04, .75, 1.6, { hips: [-8, 0, 0], spine: [-10, 0, 0], chest: [-10, 0, 0], neck: [0, 0, 0], head: [4, 0, 0], ...HELD }), hurt2: flinch('axe/react-large-from-left', .03, .7, 1.5, { hips: [-13, 0, 6], spine: [-13, 0, 4], chest: [-12, 0, 4], neck: [2, 0, 0], head: [6, 0, 0], ...HELD }),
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
    // two steps of a run and no more, the staff level along his arm as it always goes with him, the book held to his belly; the back stays long
    dash: act('plain/running', [[0, .26], [.42, .86]], [[.02, 'whoosh']], { fade: .05, out: .28, full: true, flat: true, parts: [ram('plain/running', .70, .43, [[0, .26], [.42, .86]], [[0, 12, 6, .6], [.09, 26, 14, .85], [.28, 24, 12, .85], [.42, 8, 0, .5]])],
      aim: [[.0, { aR: [.44, -.88, .16], fR: [.20, -.20, .96], hR: [.06, .60, .80], aL: [.50, -.82, .26], fL: [-.30, .0, .95] }], [.10, { aR: [.40, -.90, -.16], fR: [.18, -.20, .96], hR: [.08, .20, .98], aL: [.52, -.84, .16], fL: [-.36, .04, .93] }], [.30, { aR: [.40, -.90, -.10], fR: [.18, -.18, .97], hR: [.08, .24, .97], aL: [.52, -.84, .16], fL: [-.36, .04, .93] }], [.42, { aR: [.40, -.90, .10], fR: [.20, -.10, .97], hR: [.04, .70, .71], aL: [.54, -.82, .20], fL: [-.20, .0, .98] }]] }),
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
    // both feet stay where they are and the shoulders do it: palm, fist, palm, fist, palm, each at another height, and each time the other hand is back at the hip before it is seen; the book is in his sash as long as that lasts
    'Hundred Fists': tl(.88, [[.06, 'whoosh'], [.15, 'hit']], [
      [.08, { hips: [0, 16, 0], chest: [0, 30, 0], look: [2, 0, 0], root: [0, -.08, .0], kL: [.08, 0, .16], kR: [.09, 0, -.12], L: [[.50, -.62, -.60], [-.10, .0, .99]], R: [[-.44, -.70, .56], [-.10, -.10, .99], [-.04, .99, .06]] }],
      [.15, { hips: [4, -14, 0], chest: [6, -32, 0], root: [0, -.10, .06], L: [[.10, -.18, .98], [-.06, .02, .99]], R: [[-.60, -.68, -.42], [-.24, .06, .97], [-.08, .99, .02]] }, 'l'],
      [.235, { hips: [4, 14, 0], chest: [4, 30, 0], L: [[.52, -.64, -.56], [-.10, .10, .99]], R: [[-.16, -.56, .81], [-.02, -.12, .99], [-.02, .99, .10]] }, 'l'],
      [.325, { hips: [2, -14, 0], chest: [2, -30, 0], L: [[.12, .10, .98], [-.06, .22, .97]], R: [[-.60, -.66, -.44], [-.24, .10, .96], [-.08, .99, .02]] }, 'l'],
      [.41, { hips: [4, 14, 0], chest: [4, 30, 0], L: [[.52, -.64, -.56], [-.10, -.10, .99]], R: [[-.16, -.30, .94], [-.02, .06, .99], [-.02, .99, .10]] }, 'l'],
      [.50, { hips: [8, -18, 0], chest: [12, -38, 0], root: [0, -.12, .10], L: [[.10, -.38, .92], [-.06, -.20, .98]], R: [[-.62, -.62, -.48], [-.26, .10, .96], [-.08, .99, .02]] }, 'l'],
      [.60, { hips: [9, -20, 0], chest: [14, -42, 0], L: [[.10, -.38, .92], [-.06, -.20, .98]], R: [[-.62, -.62, -.48], [-.26, .10, .96], [-.08, .99, .02]] }, 'o'],
      [.74, { hips: [2, -4, 0], chest: [2, -4, 0], root: [0, -.06, .02], kL: [.02, 0, .08], kR: [.03, 0, -.04], L: SASH, R: POST }]], { gone: { L: [.07, .76] }, palm: [.10, .66] }),
    // the book goes into the sash, the palm comes from there: one long step, the hip turned right through under it, and the heel of the hand is at their breastbone with the arm straight behind it; the staff has gone out behind him like the other half of the same line
    'Iron Palm': tl(.82, [[.14, 'whoosh'], [.28, 'hit']], [
      [.09, { hips: [0, 10, 0], chest: [0, 14, 0], look: [2, 0, 0], root: [0, -.05, -.03], L: SASH, R: [[-.56, -.74, .36], [-.40, -.20, .89], [-.20, .97, -.10]] }],
      [.18, { hips: [2, 26, 0], chest: [4, 44, 0], root: [-.01, -.12, -.10], kL: [.03, .12, .26], kR: [.08, 0, -.12], L: [[.40, -.66, -.64], [.02, .16, .98]], R: [[-.50, -.56, .66], [-.50, .10, .86], [-.50, .80, .33]] }],
      [.28, { hips: [8, -36, 0], chest: [14, -46, 0], root: [.02, -.19, .24], kL: [.04, 0, .50], kR: [.07, 0, -.24], L: [[.06, -.16, .98], [-.05, -.02, .99]], R: [[-.62, -.54, -.57], [-.58, -.18, -.79], [-.30, .46, -.84]] }, 'l'],
      [.44, { hips: [9, -39, 0], chest: [17, -50, 0], root: [.02, -.21, .27], L: [[.06, -.18, .98], [-.05, -.04, .99]], R: [[-.64, -.50, -.58], [-.60, -.12, -.79], [-.32, .42, -.85]] }, 'o'],
      [.60, { hips: [2, -10, 0], chest: [4, -8, 0], root: [0, -.10, .10], kL: [.03, 0, .24], kR: [.03, 0, -.06], L: SASH, R: [[-.66, -.70, -.10], [-.60, -.10, .60], [-.40, .90, .10]] }]], { gone: { L: [.10, .64] }, palm: [.16, .52] }),
    // a crane that turns on one leg: the heel goes out to the side as high as his hip and stays there a whole round, the staff on the other side of him to keep it up
    'Spinning Crane Kick': mo(.92, [[.12, 'whoosh'], [.34, 'cast'], [.48, 'whoosh']], [
      [.14, { aR: [.60, -.40, .50], fR: [.40, .10, .86], hR: [.60, .60, .30], aL: [.60, -.40, .60], fL: [-.30, .30, .90] }],
      [.28, { aR: [.80, .56, -.06], fR: [.78, .62, -.06], hR: [.60, .76, -.20], aL: [.90, .30, .20], fL: [.70, .60, .30] }],
      [.44, { aR: [.86, .50, .10], fR: [.84, .54, .06], hR: [.70, .70, .10], aL: [.94, .10, .10], fL: [.90, .24, .30] }],
      [.60, { aR: [.92, .06, .30], fR: [.90, .20, .36], hR: [.50, .84, .10], aL: [.94, -.06, .20], fL: [.80, .20, .50] }],
      [.76, { aR: [.60, -.70, .20], fR: [.50, -.40, .70], hR: [.30, .94, 0], aL: [.70, -.60, .20], fL: [.40, 0, .90] }]], { parts: [CRANE], full: true, flat: true, fade: .10, out: .2 }),
    // hardly a blow: he stands beside his staff as if he had time, and lays two fingers on them, slowly, and leans on them no harder than on a door; then he tears the hand away as if it had burnt him, and has turned his back before they know it
    'Quivering Palm': tl(1.02, [[.18, 'whoosh'], [.31, 'hit']], [
      [.10, { hips: [0, 6, 0], chest: [0, 8, 0], look: [2, 0, 0], root: [0, -.03, -.02], L: SASH, R: on(-.35, -.21, .31) }],
      [.19, { hips: [0, 4, 0], chest: [-2, 6, 0], root: [.02, -.02, .02], kL: [.02, .05, .10], L: [[.44, -.30, .84], [-.74, .52, .42]], R: on(-.37, -.20, .29) }],
      [.31, { hips: [2, -10, 0], chest: [2, -18, 0], root: [.02, -.05, .10], kL: [.02, 0, .22], kR: [.02, 0, -.05], L: [[.26, -.12, .96], [-.10, .06, .99]], R: on(-.37, -.18, .21) }],
      [.52, { hips: [4, -14, 0], chest: [7, -24, 0], look: [4, 0, 0], root: [.02, -.07, .15], L: [[.14, -.12, .98], [-.04, .02, .99]], R: on(-.37, -.15, .16) }, 's'],
      [.62, { hips: [-2, 30, 0], chest: [-6, 52, 0], look: [0, 30, 0], root: [.02, -.03, -.02], kL: [.03, .04, .04], kR: [.02, 0, -.04], L: [[.80, .16, -.58], [.50, .78, -.38]], R: on(-.37, -.20, .33) }, 'l'],
      [.78, { hips: [-2, 34, 0], chest: [-6, 58, 0], look: [6, 40, 0], root: [.02, -.03, -.03], L: [[.82, .08, -.57], [.56, .72, -.40]], R: on(-.37, -.20, .33) }, 'o'],
      [.92, { hips: [0, 8, 0], chest: [0, 10, 0], look: [2, 0, 0], root: [0, -.02, 0], kL: [.01, 0, .05], L: SASH, R: on(-.34, -.20, .30) }]], { gone: { L: [.11, .94] }, post: [0, .96] }),
    // the heel into the ground so that it is heard, and arms everywhere: his own two are only the first pair, one high with the staff, one low with the book
    'Asura Stance': tl(1.14, [[.16, 'whoosh'], [.42, 'cast']], [
      [.22, { hips: [4, 6, 0], chest: [10, 6, 0], look: [6, 0, 0], root: [-.06, -.03, 0], kL: [.06, .36, .14], kR: [.0, 0, .0], R: [[-.40, -.60, .69], [-.10, .56, .82], [-.10, .99, .10]], L: [[.60, -.76, .24], [.30, -.10, .95]] }],
      [.40, { hips: [0, 0, 0], chest: [-7, -4, 0], look: [-4, 0, 0], root: [0, -.20, .03], kL: [.20, 0, .06], kR: [.16, 0, -.04], R: [[-.74, .66, .10], [-.30, .94, .12], [-.90, .20, .38]], L: [[.94, -.32, .10], [.78, -.36, .50]] }, 'l'],
      [.62, { hips: [0, 0, 0], chest: [-11, -6, 0], look: [-8, 0, 0], root: [0, -.21, .03], R: [[-.76, .64, .02], [-.34, .93, .06], [-.93, .14, .34]], L: [[.97, -.20, .08], [.84, -.26, .47]] }, 'o'],
      [.88, { hips: [0, 0, 0], chest: [-1, 0, 0], look: [0, 0, 0], root: [0, -.10, .02], kL: [.08, 0, .05], kR: [.07, 0, -.03], R: [[-.70, -.40, .58], [-.44, .30, .84], [-.40, .90, .14]], L: [[.66, -.72, .20], [.26, -.06, .96]] }]]),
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
    // out of the sleeve: the hand lies at his right hip under the arm with the staff, half a step, and it is thrown off the finger tips across his whole breadth, the staff clamped level under his arm like something he had no time to put down
    'Chi Bolt': tl(.62, [[.10, 'whoosh'], [.23, 'cast']], [
      [.12, { hips: [2, -22, 0], chest: [4, -38, 0], look: [2, 0, 0], root: [-.02, -.09, -.06], kL: [.02, 0, .08], kR: [.06, 0, -.10], L: [[.12, -.72, .68], [-.92, -.12, .36]], R: [[-.60, -.76, -.24], [-.10, .16, .98], [.0, .46, -.89]] }],
      [.23, { hips: [2, 14, 0], chest: [4, 26, 0], root: [.02, -.10, .14], kL: [.04, 0, .30], kR: [.05, 0, -.14], L: [[.34, -.02, .94], [.16, .10, .98]], R: [[-.62, -.72, -.32], [-.16, .10, .98], [-.14, .42, -.90]] }, 'l'],
      [.36, { hips: [2, 18, 0], chest: [5, 32, 0], root: [.02, -.11, .16], L: [[.46, .06, .89], [.32, .22, .92]], R: [[-.62, -.72, -.32], [-.18, .10, .98], [-.18, .44, -.88]] }, 'o'],
      [.49, { hips: [0, 4, 0], chest: [0, 6, 0], root: [0, -.05, .04], kL: [.02, 0, .10], kR: [.02, 0, -.04], L: SASH, R: [[-.60, -.72, .34], [-.40, -.10, .91], [-.60, .70, -.38]] }]], { gone: { L: [.09, .52] } }),
    // the staff stands; he lets himself down along it onto one knee and lays his brow on the book, and what has opened over him shuts
    'Mantra of Healing': tl(1.10, [[.16, 'whoosh'], [.40, 'cast']], [
      [.18, { hips: [0, 0, 0], chest: [-4, 0, 0], look: [-10, 0, 0], root: [0, -.03, 0], kL: [.02, 0, .12], kR: [.03, 0, -.10], L: { to: [.20, .06, .34], pole: [.8, -.6, 0] }, R: on(-.35, -.21, .30) }],
      [.36, { hips: [6, 0, 0], chest: [20, 0, 0], look: [34, 0, 0], root: [0, -.42, .02], kL: [.06, 0, .30], kR: [.12, .06, -.30], L: { to: [.07, .06, .23], pole: [.7, -.7, .1] }, R: on(-.34, .02, .22), low: 1 }],
      [.66, { hips: [7, 0, 0], chest: [24, 0, 0], look: [40, 0, 0], root: [0, -.43, .02], L: { to: [.07, .04, .23], pole: [.7, -.7, .1] }, R: on(-.34, .06, .20), low: 1 }, 's'],
      [.88, { hips: [0, 0, 0], chest: [0, 0, 0], look: [0, 0, 0], root: [0, -.06, .02], kL: [.03, 0, .16], kR: [.04, 0, -.10], L: [[.44, -.74, .50], [-.10, .20, .97]], R: on(-.35, -.20, .28) }]], { post: [0, .92] }),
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
      [.36, { root: [.02, -.32, .20], kL: [.04, 0, .38], kR: [.05, 0, -.20], hips: [10, -4, 0], spine: [6, 0, 0], chest: [8, 0, 0], aR: [.10, -.24, .96], fR: [-.10, .06, .99], hR: [.02, .99, .06], aL: [.62, -.40, .67], fL: [.40, .10, .90] }, 'l'],
      [.47, { root: [.02, -.36, .26], hips: [10, -16, 0], spine: [4, -8, 0], chest: [4, -20, 0], aR: [.12, -.24, .96], fR: [-.06, .06, .99], hR: [.02, .99, .06], aL: [.44, -.10, .89], fL: [.20, .06, .98] }],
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
    // two hands laid together round nothing, low down before the belly; then they are petals: the bare one opens to the left, the one with the staff to the right, and he comes up on his toes between them
    'Flaming Lotus': tl(.76, [[.10, 'whoosh'], [.23, 'cast']], [
      [.12, { hips: [4, 0, 0], chest: [14, 0, 0], look: [18, 0, 0], root: [0, -.14, 0], kL: [-.02, 0, .10], kR: [-.02, 0, -.08], L: [[.40, -.84, .36], [-.62, -.24, .74]], R: [[-.40, -.80, .44], [.36, -.26, .90], [-.80, .56, .22]] }],
      [.23, { hips: [-2, 0, 0], chest: [-8, 0, 0], look: [-4, 0, 0], root: [0, .03, .04], kL: [.02, .03, .10], kR: [.02, .04, -.06], L: [[.60, -.30, .74], [.40, .60, .69]], R: [[-.60, -.30, .74], [-.44, .50, .75], [-.70, .70, .14]] }, 'l'],
      [.40, { hips: [-2, 0, 0], chest: [-12, 0, 0], look: [-10, 0, 0], root: [0, .02, .02], L: [[.88, -.12, .46], [.74, .56, .37]], R: [[-.88, -.12, .46], [-.76, .46, .46], [-.82, .56, .10]] }, 'o'],
      [.58, { hips: [0, 0, 0], chest: [0, 0, 0], look: [0, 0, 0], root: [0, -.05, 0], kL: [.02, 0, .06], kR: [.02, 0, -.03], L: SASH, R: [[-.60, -.76, .24], [-.40, -.06, .91], [-.30, .95, .04]] }]], { gone: { L: [.09, .60] } }),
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
    // up like a flame out of both knees, the staff first and the thighs drawn up under it, half round and back; and down with the bare palm flat into the floor before him, one knee nearly on it, and up again before the dust has settled
    'Fiery Ascent': tl(1.24, [[.06, 'whoosh'], [.14, 'jump'], [.76, 'hit']], [
      [.13, { hips: [10, -20, 0], chest: [22, -34, 0], look: [4, 0, 0], root: [0, -.32, .02], kL: [.05, 0, .10], kR: [.05, 0, -.08], R: [[-.56, -.80, .20], [-.40, -.60, .69], [-.60, -.24, .76]], L: SASH, low: 1 }, 'o'],
      [.24, { hips: [-3, 8, 0], chest: [-8, 14, 0], look: [-12, 0, 0], root: [0, .08, 0], kL: [.04, .28, .22], kR: [.04, .22, .16], R: [[-.40, .82, .40], [-.20, .92, .34], [-.10, .99, .06]], L: [[.60, -.76, -.24], [.40, -.90, .10]] }],
      [.42, { hips: [-3, 26, 0], chest: [-10, 40, 0], look: [-4, 0, 0], root: [0, .10, 0], kL: [.04, .42, .30], kR: [.04, .30, .12], R: [[-.36, .92, .14], [-.12, .98, .10], [-.04, .998, .02]], L: [[.66, -.66, -.36], [.50, -.80, -.30]] }],
      [.60, { hips: [4, -6, 0], chest: [6, -10, 0], look: [10, 0, 0], root: [0, .04, .02], kL: [.06, .30, .30], kR: [.06, .34, .0], R: [[-.82, .40, -.40], [-.76, .56, -.32], [-.64, .70, -.32]], L: [[.40, .60, .69], [.10, .80, .59]] }],
      [.76, { hips: [22, -14, 0], chest: [44, -30, 0], look: [16, 0, 0], root: [0, -.46, .06], kL: [.10, 0, .32], kR: [.12, .02, -.26], R: [[-.86, .30, -.42], [-.80, .44, -.41], [-.60, .72, -.35]], L: [[.10, -.84, .53], [-.02, -.92, .38]], low: 1 }, 'l'],
      [.88, { hips: [22, -14, 0], chest: [46, -31, 0], look: [12, 0, 0], root: [0, -.47, .06], R: [[-.87, .26, -.42], [-.81, .42, -.41], [-.62, .71, -.34]], L: [[.10, -.84, .53], [-.02, -.92, .38]], low: 1 }, 'o'],
      [1.06, { hips: [4, 0, 0], chest: [8, 0, 0], look: [2, 0, 0], root: [0, -.12, .04], kL: [.04, 0, .20], kR: [.05, 0, -.12], R: [[-.66, -.60, .46], [-.50, .10, .86], [-.34, .94, .04]], L: SASH }]], { full: true, gone: { L: [.12, 1.10] } }),
    // the arms wide open with the fire standing in both hands, the bare one and the one with the staff; then he brings them together before him, once, and what was between them is not there any more
    'Inferno Palm': tl(1.16, [[.16, 'whoosh'], [.37, 'cast']], [
      [.16, { hips: [2, 0, 0], chest: [8, 0, 0], look: [8, 0, 0], root: [0, -.10, -.02], kL: [.04, 0, .06], kR: [.05, 0, -.05], L: SASH, R: [[-.56, -.80, .20], [-.36, -.30, .88], [-.16, .98, .10]] }],
      [.37, { hips: [-3, 0, 0], chest: [-12, 0, 0], look: [0, 0, 0], root: [0, -.03, -.06], kL: [.12, 0, .12], kR: [.12, 0, -.10], L: [[.96, .20, -.14], [.86, .50, .10]], R: [[-.96, .20, -.14], [-.86, .50, .10], [-.12, .99, .06]] }],
      [.62, { hips: [-3, 0, 0], chest: [-15, 0, 0], look: [-2, 0, 0], root: [0, -.03, -.08], L: [[.95, .16, -.26], [.90, .43, .0]], R: [[-.95, .16, -.26], [-.90, .43, .0], [-.16, .98, .0]] }, 'o'],
      [.77, { hips: [10, 0, 0], chest: [18, 0, 0], look: [6, 0, 0], root: [0, -.20, .16], kL: [.08, 0, .36], kR: [.10, 0, -.14], L: [[.12, -.20, .97], [-.24, .04, .97]], R: [[-.14, -.20, .97], [.10, .04, .99], [-.06, .99, .10]] }, 'l'],
      [.92, { hips: [11, 0, 0], chest: [21, 0, 0], look: [8, 0, 0], root: [0, -.21, .17], L: [[.12, -.26, .96], [-.24, -.02, .97]], R: [[-.14, -.26, .96], [.10, -.02, .99], [-.06, .99, .10]] }, 'o'],
      [1.03, { hips: [2, 0, 0], chest: [4, 0, 0], look: [2, 0, 0], root: [0, -.08, .06], kL: [.03, 0, .18], kR: [.04, 0, -.06], L: SASH, R: POST }]], { gone: { L: [.15, 1.05] }, palm: [.70, .98] }),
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
    // from below and up on one leg with it, half turned away, and the flat hand stops where the sun stands an hour after it has risen: ahead of him, beside their eyes; the staff stands out behind him at the end of the other arm
    'Palm of the Dawn': tl(.76, [[.10, 'whoosh'], [.24, 'hit']], [
      [.12, { hips: [6, 14, 0], chest: [16, 24, 0], look: [6, 0, 0], root: [.03, -.22, -.01], kL: [.03, 0, .12], kR: [.05, .16, .04], L: [[.44, -.86, -.26], [-.20, -.60, .77]], R: [[-.62, -.70, .36], [-.60, -.20, .77], [-.76, .56, -.33]] }],
      [.18, { kR: [.0, .42, .20] }], [.24, { hips: [-2, -24, 0], chest: [-2, -42, 0], look: [-4, 0, 0], root: [.08, .0, .14], kL: [.0, 0, .16], kR: [-.02, .48, .26], L: [[.10, .16, .98], [-.04, .32, .95]], R: [[-.82, -.44, -.36], [-.92, -.16, -.34], [-.40, .90, -.18]] }],
      [.40, { hips: [-3, -28, 0], chest: [-4, -47, 0], look: [-6, 0, 0], root: [.08, .02, .16], kR: [-.02, .44, .24], L: [[.10, .22, .97], [-.04, .40, .92]], R: [[-.84, -.40, -.36], [-.93, -.10, -.34], [-.38, .91, -.16]] }, 'o'],
      [.48, { kR: [.0, .22, .20], R: [[-.78, -.56, -.26], [-.84, -.10, -.20], [-.40, .91, -.06]], L: [[.30, -.30, .90], [-.10, .10, .99]] }],
      [.57, { hips: [0, -8, 0], chest: [2, -8, 0], look: [0, 0, 0], root: [.02, -.08, .10], kL: [.01, 0, .14], kR: [.01, .04, .12], L: SASH, R: [[-.66, -.72, .20], [-.50, -.10, .86], [-.40, .91, -.10]] }]], { gone: { L: [.08, .58] }, palm: [.14, .48] }),
    // the bell stands before his right foot: up on his toes, the book kept safe at his breast, and one blow straight down on its crown, no harder than needed; it throws the staff back up to him, the head goes over, and he listens to it die away
    'Resonating Bellstrike': mo(1.10, [[.20, 'whoosh'], [.36, 'cast']], [
      [.22, { root: [.02, .02, -.06], kL: [.04, .03, .10], kR: [.08, .10, -.06], hips: [-4, -14, 0], spine: [-4, -6, 0], chest: [-8, -12, 0], neck: O3, head: [4, 24, 0], aR: [.66, .70, .16], fR: [.40, .90, .06], hR: [.30, .80, -.52], aL: [.50, -.84, .20], fL: [-.62, .10, .78] }],
      [.36, { root: [-.08, -.24, .10], kL: [.03, 0, .02], kR: [.14, 0, .30], hips: [4, -20, 0], spine: [2, -6, 0], chest: [4, -10, -4], head: [2, 16, 0], aR: [.56, -.44, .70], fR: [.46, -.50, .73], hR: [.36, -.52, .78], aL: [.52, -.84, .16], fL: [-.66, .10, .74] }, 'l'],
      [.46, { root: [-.07, -.17, .06], chest: [-2, -8, -2], aR: [.58, -.30, .76], fR: [.48, -.10, .87], hR: [.40, .30, .87] }, 'o'],
      [.62, { root: [-.05, -.20, .03], hips: [2, -12, -3], spine: [2, -4, -2], chest: [2, -6, -4], neck: [2, 14, -10], head: [4, 30, -16], hR: [.38, .44, .81] }],
      [.84, { root: [-.05, -.16, .02], kR: [.13, 0, .16], chest: [0, -4, -5], neck: [2, 14, -12], head: [6, 30, -20], aR: [.58, -.50, .64], fR: [.44, -.20, .87], hR: [.30, .70, .64] }]]),
    // he puts his heels together and bows his head, the staff before him in the line of his body; whoever answers the bow answers a robe: he has laid the staff along his arm and gone with one step
    'Zen Dash': tl(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [2, 0, 0], chest: [16, 0, 0], look: [26, 0, 0], root: [0, -.02, -.02], kL: [-.04, 0, .0], kR: [-.04, 0, .0], R: [[-.24, -.56, .79], [.26, .30, .92], [.0, .998, .06]], L: [[.44, -.86, .26], [-.50, -.10, .86]] }],
      [.20, { hips: [4, 0, 0], chest: [20, 0, 0], look: [30, 0, 0], root: [0, -.04, -.02], R: [[-.24, -.56, .79], [.26, .30, .92], [.0, .998, .06]], L: [[.44, -.86, .26], [-.50, -.10, .86]] }],
      [.31, { hips: [6, 6, 0], chest: [14, 20, 0], look: [0, 0, 0], root: [.02, -.14, .22], kL: [.01, 0, .10], kR: [.01, 0, .44], R: [[-.40, -.90, -.16], [-.18, -.20, .96], [-.08, .10, .99]], L: [[.50, -.80, -.34], [.14, -.10, .98]] }, 'l'],
      [.44, { hips: [2, 0, 0], chest: [4, 2, 0], root: [0, -.08, .10], kL: [.01, 0, .06], kR: [.01, 0, .20], R: [[-.40, -.90, .10], [-.18, -.10, .97], [-.05, .80, .60]] }]], { full: true }),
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
    // on one leg, the sole of the other foot against his knee and the staff for a second one; and one bare hand goes up past the seven of them: belly, breastbone, and there both feet stand again; throat, brow, and he goes up on his toes after it, out at the top
    'Chakras Open': tl(1.36, [[.16, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [2, 0, 0], chest: [8, 0, 0], look: [18, 0, 0], root: [.05, -.03, 0], kL: [.0, 0, .04], kR: [.0, .10, .04], L: [[.46, -.86, .22], [-.70, -.36, .62]], R: on(-.40, -.20, .27) }],
      [.42, { hips: [0, 0, 0], chest: [-2, 0, 0], look: [4, 0, 0], root: [.08, .0, .01], kL: [.0, 0, .02], kR: [-.04, .46, .16], L: [[.60, -.62, .50], [-.80, .20, .56]], R: on(-.43, -.23, .29) }],
      [.50, { kR: [-.04, .46, .16] }], [.64, { hips: [-1, 0, 0], chest: [-5, 0, 0], look: [-4, 0, 0], root: [.04, .0, .01], kR: [.02, .06, .03], L: [[.70, .06, .71], [-.60, .66, .45]], R: on(-.39, -.19, .30) }],
      [.90, { hips: [-2, 0, 0], chest: [-9, 0, 0], look: [-22, 0, 0], root: [.0, .05, .02], kL: [.01, .05, .04], kR: [.02, .05, -.02], L: [[.34, .92, .18], [-.10, .99, .08]], R: on(-.36, -.21, .31) }],
      [1.12, { hips: [0, 0, 0], chest: [-2, 0, 0], look: [-4, 0, 0], root: [.02, -.02, 0], kL: [.01, 0, .05], kR: [.02, 0, -.02], L: [[.90, -.16, .40], [.60, .20, .77]], R: on(-.37, -.20, .30) }], [1.24, { root: [0, -.02, 0], L: SASH, R: on(-.35, -.20, .30) }]], { gone: { L: [.16, 1.26] }, post: [0, 1.28] }),
    // the bare palm is held up to the sky and something lies down on it; he takes the weight, turns it over and goes with it: one long step, and it is put on them from above
    'Heavenly Palm': tl(1.34, [[.18, 'whoosh'], [.40, 'cast']], [
      [.16, { hips: [2, 10, 0], chest: [8, 12, 0], look: [10, 0, 0], root: [0, -.12, 0], kL: [.02, 0, .06], kR: [.04, 0, -.05], L: SASH, R: on(-.35, -.18, .27) }],
      [.40, { hips: [-3, 8, 3], chest: [-9, 14, 5], look: [-30, 0, 0], root: [.02, .04, .03], kL: [.02, .02, .10], kR: [.04, .05, -.06], L: [[.30, .95, .06], [-.02, .99, .08]], R: on(-.33, -.20, .30) }],
      [.64, { hips: [-3, 12, 4], chest: [-12, 18, 7], look: [-34, 0, 0], root: [.02, .0, -.02], L: [[.52, .84, -.10], [.10, .96, -.26]], R: on(-.32, -.18, .34) }],
      [.88, { hips: [12, -24, 0], chest: [26, -34, 0], look: [10, 0, 0], root: [.02, -.26, .22], kL: [.05, 0, .48], kR: [.06, 0, -.26], L: [[.08, -.44, .89], [-.04, -.40, .92]], R: [[-.80, -.42, -.42], [-.70, .10, -.70], [-.36, .80, -.48]] }, 'l'],
      [1.06, { hips: [13, -26, 0], chest: [29, -37, 0], look: [12, 0, 0], root: [.02, -.28, .23], L: [[.08, -.50, .86], [-.04, -.46, .89]], R: [[-.82, -.38, -.42], [-.72, .14, -.68], [-.38, .78, -.50]] }, 'o'],
      [1.20, { hips: [3, -6, 0], chest: [6, -8, 0], look: [2, 0, 0], root: [0, -.10, .08], kL: [.03, 0, .22], kR: [.03, 0, -.08], L: SASH, R: [[-.66, -.70, -.10], [-.60, -.10, .60], [-.40, .90, .10]] }]], { gone: { L: [.17, 1.22] }, palm: [.70, 1.14], post: [0, .66] }),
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
}), WARD);
