import { O3, act, bent, deed, poise, rec, tip } from './kit.js';
import { facing } from './face.js';
import { made, line } from './made.js';
import { BONE, KN, P } from '../motion.js';
import { qEuler, qMul } from '../../core/math.js';

// necromancer: a comma in a coat: the neck comes first, elbows in, feet together, the skull always near his mouth. Nothing about him is quick except the last inch of the wand
const NE = bent(40, { aR: [.46, -.84, -.28], fR: [.10, .04, .99], hR: [.0, .16, .98], aL: [.66, -.73, .16], fL: [.54, .42, .73], hL: [0, .5, .8] }), old = deed(NE, 40);
const ST = { ...NE, hips: [8, -12, 0], spine: [14, -2, 0], chest: [18, -2, 0], neck: [10, 4, 0], head: [-66, 8, 5], kL: [-.02, 0, .08], kR: [-.01, 0, -.06], root: [-.02, -.12, -.05] }, ne = facing(ST), CUP = [0, .5, .8];
/** The same over a recording that carries hips and feet: only what is written here goes over it, and nothing is brought home but by the recording. */
const over = (dur, ev, keys, o) => Object.assign(ne(dur, ev, keys, { ...o, hold: true }), { hold: false });
/** The feet as he stands, and the way home of what was written over a recording. */
const FEET = { root: ST.root, kL: ST.kL, kR: ST.kR }, HOME = (...c) => Object.fromEntries(c.map((k) => [k, ST[k]]));
/** A recording of his own with his own back put into it: hips, spine, chest, neck and head are bent and turned by so many degrees more [bend, turn], the arms go round with the breast but not down with it. at: [[second, [hips, spine, chest, neck, head, arms]]...] */
const HUNCH = (mo, dur, when, at) => { const Q = new Float64Array(8), F = [0, 1, 2, 3, 4, 5].map((i) => [0, 1].map((c) => line(at.map(([t, v]) => [t, v[i][c]])))), W = [BONE.hips, BONE.spine, BONE.chest, BONE.neck, BONE.head]; return made(mo, dur, line(when), (o, t) => { for (let k = 0; k < 13; k++) { const i = W.indexOf(k), f = F[i < 0 ? 5 : i]; qEuler(Q, 0, f[0](t), f[1](t), 0); qMul(Q, 4, Q, 0, o, k * 4); for (let c = 0; c < 4; c++) o[k * 4 + c] = Q[4 + c]; } }); };
// How he hauls: with his side to it and his face away, as men on a towpath do. Where the hips are, how far they lean and which way they look (112 is a little more than a quarter round, to his left), and for each foot where it stands, which way the toes point and how far the heel is up; all in leg lengths and degrees
const HAUL = (() => {
  const Q = new Float64Array(12), T = (...k) => k[0][1].map((_, c) => line(k.map(([t, v]) => [t, v[c]]))), at = (f, t) => f.map((g) => g(t));
  const HIPS = T([0, [-.02, 1.05, -.05]], [.12, [-.02, .92, .08]], [.24, [-.05, .98, -.02]], [.36, [-.12, .84, .02]], [.48, [-.04, .74, -.04]], [.56, [-.24, .99, .06]], [.61, [-.25, 1.0, .06]], [.71, [.06, .62, -.08]], [.78, [.18, .90, -.16]], [.90, [.22, .85, -.18]], [1.04, [.10, .76, -.12]], [1.16, [.04, .80, -.08]], [1.42, [.0, .98, -.06]], [1.62, [-.02, 1.05, -.05]], [1.8, [-.02, 1.05, -.05]]);
  const TURN = T([0, [8, -12]], [.12, [22, -30]], [.24, [10, 50]], [.36, [34, 104]], [.48, [44, 110]], [.56, [8, 100]], [.61, [8, 100]], [.71, [58, 112]], [.78, [36, 112]], [.90, [41, 116]], [1.04, [34, 110]], [1.16, [22, 92]], [1.42, [10, 8]], [1.62, [8, -12]], [1.8, [8, -12]]);
  const L = T([0, [.08, .10, .08, 0, 0]], [.18, [.08, .10, .08, 0, 0]], [.34, [.08, .10, .06, 114, 0]], [.54, [.08, .10, .06, 114, 0]], [.61, [.15, .24, -.04, 114, -14]], [.68, [.24, .10, -.16, 116, 0]], [.74, [.24, .10, -.16, 116, 0]], [.80, [.34, .10, -.23, 118, 0]], [1.12, [.34, .10, -.23, 118, 0]], [1.23, [.24, .24, -.02, 60, 20]], [1.34, [.08, .10, .08, 0, 0]], [1.8, [.08, .10, .08, 0, 0]]);
  const R = T([0, [-.09, .10, -.11, -10, 0]], [.14, [-.09, .10, -.11, -10, 0]], [.24, [-.30, .24, .02, 50, 20]], [.34, [-.48, .17, .17, 104, 32]], [.48, [-.48, .17, .17, 104, 34]], [.56, [-.60, .13, .23, 100, 14]], [.61, [-.60, .13, .23, 100, 14]], [.71, [-.54, .20, .21, 108, 44]], [.78, [-.34, .56, .10, 112, 62]], [.88, [-.32, .92, .06, 116, 76]], [1.00, [-.24, .22, .05, 106, 30]], [1.06, [-.22, .10, .04, 100, 0]], [1.30, [-.22, .10, .04, 80, 0]], [1.40, [-.15, .20, -.04, 36, 12]], [1.50, [-.09, .10, -.11, -10, 0]], [1.8, [-.09, .10, -.11, -10, 0]]);
  const foot = (o, q, [x, y, z, yaw, tip]) => { const i = P + 3 + q * 3, k = KN + q * 3, f = (q ? BONE.footR : BONE.footL) * 4, a = yaw * Math.PI / 180; o[i] = x; o[i + 1] = y; o[i + 2] = z; o[k] = Math.sin(a) * .95; o[k + 1] = .3; o[k + 2] = Math.cos(a) * .95; qEuler(Q, 0, 0, yaw, 0); qEuler(Q, 4, tip, 0, 0); qMul(Q, 8, Q, 0, Q, 4); for (let c = 0; c < 4; c++) o[f + c] = Q[8 + c]; };
  return made('dead/idle', 1.76, (t) => t, (o, t, b) => { const [p, y] = at(TURN, t), h = at(HIPS, t); b.turn(o, [p, 0, 0]); b.turn(o, [0, y, 0]); for (let c = 0; c < 3; c++) o[P + c] = h[c]; foot(o, 0, at(L, t)); foot(o, 1, at(R, t)); });
})();
export default {
  // drawn back on the far leg, head aslant like a crow over something that still moves
  poise: poise(8.8, { root: [.15, -.02, -.08], hips: [0, 7, 9], spine: [3, -5, -5], chest: [3, -10, -10], neck: [-7, 4, 4], head: [-9, 7, 13], kR: [.05, 0, .08], fR: [.44, -.06, .90], hR: [.54, .10, .84] }, { root: [.10, 0, -.03], hips: [0, 4, 6], chest: [4, -6, -5], head: [-5, -6, 3] }, null, .36),
  stance: ST,
  runPose: { ...bent(44, { aR: [.36, -.80, -.48], fR: [.06, -.06, .99], hR: [0, .10, .99], aL: [.60, -.76, .30], fL: [.30, .06, .95] }), neck: [6, 0, 0] },
  // a creep: short steps on bent knees, the soles hardly leave the floor, the neck goes ahead and nods as a heron's does, the shoulders roll slowly over it
  gait: { step: .92, leap: .95, carry: { L: [5, 8], R: [8, 10], turn: [11, 9], nod: [3, 2], hand: .8 }, walk: 1.5, runAt: 4.2, lean: 8, runLean: 14, twist: .35, bob: 1.7, weave: .04, armSwing: .06, crouch: .10, breath: 1.2 },
  moves: { idle: ['dead/idle', 'magic/idle3'], walk: { f: 'dead/run', b: 'axe/unarmed-walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.8, .8, .3], spine: [.8, .9, .7], chest: [.8, .9, .7], neck: [.8, .9, .8], head: [.6, .8, .7], root: [.9, .45, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.9, .95, .9], right: [.9, .95, .8] }, add: {}, track: { walk: .085 }, rest: .7 },
  clips: {
    // the wand is drawn back slowly, slowly, low and wide past the hip over the back foot, the skull held out for them to look at; then it is simply in them, and he leans on it a little
    swing1: ne(.62, [[.17, 'whoosh'], [.265, 'cast']], [
      [.10, { hips: [2, -10, 0], spine: [2, -8, 0], chest: [2, -14, 0], root: [-.01, -.05, -.07], kL: O3, kR: O3, aR: [.70, -.66, -.28], fR: [.24, -.10, .96], hR: [.20, .0, .98], aL: [.40, -.60, .68], fL: [.10, .14, .98], hL: CUP }],
      [.205, { hips: [2, -20, 0], spine: [4, -14, 0], chest: [6, -28, 4], root: [-.04, -.10, -.14], kL: [0, .05, .02], aR: [.80, -.50, -.34], fR: [.30, -.16, .94], hR: [.24, -.06, .97], aL: [.30, -.40, .86], fL: [.02, .16, .98] }],
      [.24, { hips: [4, 6, 0], spine: [4, -2, 0], chest: [4, -4, 0], root: [0, -.13, .06], kL: [.01, .02, .24], kR: O3, aR: [.44, -.80, .30], fR: [.04, .06, .99], aL: [.52, -.60, .50] }, 'l'],
      [.27, { hips: [6, 16, 0], spine: [4, 12, 0], chest: [2, 24, 0], root: [.02, -.15, .20], kL: [.02, 0, .28], kR: [0, .03, -.06], aR: [.16, -.08, .98], fR: [.02, .04, .99], hR: [0, .05, .99], aL: [.66, -.62, -.42], fL: [.24, .40, .88] }, 'l'],
      [.37, { hips: [6, 20, 0], spine: [4, 14, 0], chest: [2, 32, 0], root: [.02, -.18, .24], aR: [.10, -.02, .99], fR: [-.02, .08, .99], hR: [-.05, .12, .99], aL: [.70, -.52, -.50] }, 'o'],
      [.48, { hips: [4, 4, 0], spine: [2, 2, 0], chest: [4, 8, 0], root: [0, -.08, .08], kL: [0, .05, .14], kR: O3, aR: [.30, -.72, .62], fR: [-.08, .18, .98], hR: [-.02, .24, .97], aL: [.56, -.74, .36], fL: [.36, .10, .93] }]]),
    // drawn across from low on the left to just past them on the right, the way one opens a throat: the back stops dead a hand's breadth past them, and only the elbow sinks and the wrist lifts the point away; the skull looks on
    swing2: ne(.56, [[.10, 'whoosh'], [.21, 'cast']], [
      [.13, { hips: [4, 18, 0], spine: [4, 10, 0], chest: [6, 24, -4], root: [.04, -.09, .02], kL: O3, kR: [0, .04, 0], aR: [-.42, -.66, .62], fR: [-.84, -.30, .46], hR: [-.86, -.44, .26], aL: [.56, -.50, .66], fL: [.10, .56, .82], hL: CUP }],
      [.175, { hips: [2, 4, 0], spine: [0, 0, 0], chest: [0, 4, 0], root: [0, -.10, .10], kR: [.02, .03, .20], aR: [-.06, -.44, .90], fR: [-.50, -.16, .85], hR: [-.52, -.20, .83], aL: [.60, -.62, .50] }, 'i'],
      [.212, { hips: [0, -4, 0], spine: [-2, -3, 0], chest: [-2, -7, 2], root: [-.02, -.10, .14], kR: [.02, 0, .24], aR: [.20, -.14, .97], fR: [.02, .04, .99], hR: [-.02, .06, .99], aL: [.56, -.76, .20], fL: [.10, .40, .91] }, 'l'],
      [.24, { hips: [0, -6, 0], chest: [-3, -9, 3], root: [-.03, -.10, .14], aR: [.40, -.22, .89], fR: [.18, .16, .97], hR: [.16, .22, .96] }, 'o'],
      [.32, { hips: [-1, -5, 0], spine: [-3, -3, 0], chest: [-5, -6, 3], root: [-.03, -.05, .08], aR: [.62, -.70, .34], fR: [.10, .52, .85], hR: [-.06, .90, .43], aL: [.50, -.80, .30] }, 'o'],
      [.44, { hips: [0, -4, 0], spine: [0, -3, 0], chest: [0, -7, 2], root: [-.01, -.03, .02], kR: [.01, .04, .10], aR: [.58, -.78, .06], fR: [.22, .18, .96], hR: [.08, .46, .88] }]]),
    // he whispers to the skull, lifts it over them so that it may see, and the wand goes up well outside his own head, comes down out of the height and points at the ground they stand on: there
    swing3: ne(.84, [[.20, 'whoosh'], [.35, 'cast']], [
      [.12, { hips: [2, 6, 0], spine: [2, 4, 0], chest: [4, 8, 0], eye: [24, 22, 10], root: [0, -.07, -.05], kL: O3, kR: O3, aL: [.34, -.60, .72], fL: [-.30, .72, .62], hL: CUP, aR: [.60, -.66, .45], fR: [.20, .50, .84], hR: [.14, .80, .58] }],
      [.20, { aR: [.90, .16, .40], fR: [.44, .84, .32], hR: [.30, .94, .10] }],
      [.27, { hips: [-2, -14, 0], spine: [-8, -8, 0], chest: [-12, -16, 4], eye: [6, 0, 0], root: [-.02, .03, -.09], kR: [0, .05, -.02], aL: [.50, -.20, .84], fL: [.06, .60, .80], aR: [.72, .68, .14], fR: [.32, .94, .10], hR: [.22, .90, -.38] }],
      [.315, { hips: [4, -2, 0], spine: [2, 0, 0], chest: [4, 0, 0], root: [0, -.10, .06], kR: [.01, .04, .22], aR: [.42, .52, .74], fR: [.14, .60, .79], hR: [.08, .66, .75] }, 'l'],
      [.355, { hips: [10, 12, 0], spine: [10, 8, 0], chest: [14, 14, 0], eye: [30, 0, 0], root: [-.02, -.30, .16], kL: [.02, 0, -.02], kR: [.02, 0, .34], aR: [.24, -.40, .88], fR: [.06, -.50, .86], hR: [.02, -.62, .78], aL: [.80, .40, .44], fL: [.50, .70, .50] }, 'l'],
      [.49, { hips: [12, 14, 0], spine: [12, 8, 0], chest: [18, 16, 0], root: [-.02, -.36, .18], aR: [.20, -.52, .82], fR: [.02, -.62, .78], hR: [-.02, -.76, .64], aL: [.80, .54, .26], fL: [.46, .80, .38] }, 'o'],
      [.66, { hips: [4, 4, 0], spine: [4, 2, 0], chest: [6, 4, 0], eye: [18, 0, 0], root: [0, -.14, .06], kL: O3, kR: [.01, .05, .14], aR: [.40, -.80, .44], fR: [.04, -.16, .98], hR: [.02, .0, 1], aL: [.62, -.50, .60], fL: [.30, .40, .87] }]]),
    // only the inch: the hand is drawn back beside his cheek, the body does not know of it yet, and then the wrist has said it; the skull stays low at the hip and looks on
    swing4: act('necromancer/attack-flick', [[0, 0], [.55, 1]], [[.11, 'whoosh'], [.18, 'cast']], { fade: .08, home: .40, out: .24, steps: [[.03, .15, 'R', .06], [.38, .53, 'R', .05, 0, 'home']], parts: [HUNCH('necromancer/attack-flick', .56, [[0, .37], [.115, .55], [.175, .70], [.25, .80], [.36, .92], [.56, 1.05]], [
      [0, [[8, -30], [20, -34], [32, -38], [38, -22], [-14, -10], [6, -36]]], [.11, [[6, -32], [18, -38], [28, -44], [34, -22], [-16, -8], [0, -40]]], [.18, [[10, -16], [24, -14], [38, -10], [44, -12], [-12, -10], [14, -14]]], [.26, [[10, -14], [24, -12], [38, -8], [44, -12], [-12, -10], [16, -10]]], [.56, [[8, -26], [20, -28], [34, -32], [40, -20], [-14, -10], [8, -30]]]])], keys: [
      [.11, { ...FEET, root: [-.02, -.12, -.07], kR: [.02, 0, .04], aL: tip(30, [.56, -.80, .16]), fL: tip(30, [.40, -.10, .91]), hL: tip(30, CUP), hR: tip(30, [.34, .80, -.50]) }],
      [.145, { hR: tip(34, [.26, .92, .30]) }, 'i'],
      [.18, { root: [.0, -.19, .10], kR: [.03, 0, .22], hR: tip(38, [.06, .20, .98]) }, 'l'],
      [.26, { root: [.0, -.20, .11], hR: tip(38, [.02, .06, .99]) }, 'o'],
      [.38, { root: [-.01, -.15, .04], aL: tip(36, [.60, -.78, .16]), fL: tip(36, [.44, .10, .89]), hR: tip(36, [.0, .20, .98]) }],
      [.55, { ...HOME('root', 'kL', 'kR', 'aL', 'fL', 'hL', 'hR') }]] }),
    // over the grave: the wand is held out high over them with its point hanging down, as one lets a line into a well; and then it lifts, twice, with two fingers: come. The skull sits under his arm like a hat
    swing5: act('necromancer/attack-over-the-grave', [[0, .0], [.10, .08], [.27, .37], [.38, .60], [.48, .90], [.60, 1.60], [.76, 2.30]], [[.14, 'whoosh'], [.27, 'cast']], { fade: .09, home: .56, out: .26, steps: [[.09, .24, 'L', .06], [.56, .73, 'L', .05, 0, 'home']], keys: [
      [.12, { ...FEET, root: [-.02, -.15, -.08], neck: [0, 8, 0], head: [-34, 14, 4], hL: tip(27, CUP), hR: tip(27, [.20, .50, .84]) }],
      [.27, { root: [.01, -.12, .16], kL: [.0, 0, .27], kR: [.0, .03, -.05], neck: [-2, -6, 0], head: [-34, -10, 0], hR: tip(27, [-.06, -.46, .88]) }, 'l'],
      [.34, { root: [.01, -.15, .17], hR: tip(27, [-.08, -.60, .80]) }, 'o'],
      [.42, { root: [.0, -.06, .13], neck: [-2, -6, 0], head: [-32, -14, 6], hR: tip(27, [-.10, .62, .78]) }],
      [.48, { root: [.0, -.08, .13], hR: tip(27, [-.08, .0, .99]) }],
      [.56, { root: [.0, -.05, .09], kL: [.0, 0, .24], head: [-34, -14, 10], hR: tip(27, [-.10, .74, .67]) }],
      [.76, { ...HOME('root', 'kL', 'kR', 'neck', 'head', 'hL', 'hR') }]] }),
    // from the floor up: he bends to them, hooks a finger under, and lifts
    cast: ne(.76, [[.16, 'whoosh'], [.31, 'cast']], [
      [.18, { hips: [12, -4, 0], spine: [12, -4, 0], chest: [18, -8, 0], eye: [46, 0, 0], root: [0, -.30, -.05], kL: [.03, 0, .04], kR: [.02, .05, -.10], aR: [.30, -.86, .42], fR: [.04, -.84, .54], hR: [-.02, -.62, .78], aL: [.62, -.70, -.36], fL: [.40, .20, .90], hL: CUP }],
      [.26, { hips: [4, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [20, 0, 0], root: [0, -.14, .02], kR: [.01, .03, -.04], aR: [.40, -.50, .77], fR: [.10, -.10, .99], hR: [.06, .16, .98], aL: [.64, -.70, .30] }, 'i'],
      [.315, { hips: [-6, 4, 0], spine: [-14, 2, 0], chest: [-20, 4, 0], eye: [4, 0, 0], root: [0, .03, .05], kR: O3, aR: [.44, .40, .80], fR: [.14, .90, .42], hR: [.06, .96, .28], aL: [.54, -.50, .68], fL: [.10, .60, .79] }, 'l'],
      [.47, { hips: [-8, 6, 0], spine: [-16, 4, 0], chest: [-26, 8, -4], eye: [-4, 0, 0], root: [0, .06, .03], aR: [.58, .70, .42], fR: [.26, .96, .06], hR: [.16, .96, -.22], aL: [.56, -.40, .72], fL: [.14, .70, .70] }, 'o'],
      [.61, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], eye: [12, 0, 0], root: [0, -.02, .0], aR: [.50, -.46, .72], fR: [.10, .50, .86], hR: [.04, .60, .80], aL: [.62, -.70, .36], fL: [.40, .20, .90] }]]),
    // from below, past the knee, as one throws a bone to a dog: the arm hangs and swings, the hand opens upwards at the end of it, and the wand never leaves his fingers
    throw: ne(.52, [[.08, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [6, -16, 0], spine: [4, -10, 0], chest: [6, -24, 4], root: [-.03, -.14, -.10], kL: [0, .03, .04], kR: O3, aR: [.52, -.60, -.60], fR: [.32, -.76, -.56], hR: [.28, -.70, -.66], aL: [.34, -.40, .85], fL: [.06, .24, .97], hL: CUP }],
      [.165, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], root: [0, -.22, .06], kL: [.01, .02, .26], aR: [.30, -.94, .10], fR: [.14, -.94, .30], hR: [.10, -.90, .42], aL: [.60, -.60, .50] }, 'l'],
      [.205, { hips: [4, 12, 0], spine: [2, 6, 0], chest: [0, 16, 0], root: [.02, -.18, .16], kL: [.01, 0, .30], kR: [0, .03, -.04], aR: [.20, -.20, .96], fR: [.04, .10, .99], hR: [.0, .30, .95], aL: [.72, -.60, -.36], fL: [.40, .20, .89] }, 'l'],
      [.27, { hips: [-2, 14, 0], spine: [-6, 8, 0], chest: [-14, 20, 0], eye: [-8, 0, 0], root: [.02, .0, .12], aR: [.34, .72, .60], fR: [.16, .96, .24], hR: [.10, .96, -.26] }, 'o'],
      [.33, { chest: [-14, 16, 0], root: [.02, .01, .11], aR: [.38, .72, .58] }],
      [.43, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [2, 6, 0], eye: [-8, 0, 0], root: [0, -.05, .05], kL: [0, .04, .12], kR: O3, aR: [.42, -.36, .83], fR: [.06, .50, .86], hR: [.0, .66, .75], aL: [.60, -.72, .34], fL: [.40, .10, .91] }]]),
    // he shuts himself: down behind the bone, which is held out before the brow at the end of both bent arms, the skull taken in under it to the ribs; only the eyes stay above
    guard: ne(.50, [], [
      [.09, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [0, 4, 0], root: [0, -.14, -.12], kL: [.03, 0, .06], kR: [.03, 0, -.16], aR: [.40, .10, .91], fR: [.10, .30, .95], hR: [-.90, .20, .38], aL: [.50, -.84, .20], fL: [-.50, .10, .86], hL: CUP }, 'o'],
      [.21, { hips: [4, 4, 0], spine: [4, 2, 0], chest: [2, 6, 0], eye: [18, 0, 0], root: [0, -.24, -.18], aR: [.36, .10, .93], fR: [.06, .30, .95], hR: [-.92, .16, .36], aL: [.46, -.88, .10], fL: [-.60, .10, .79] }, 'o'],
      [.34, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], root: [0, -.12, -.09], kR: [.02, .03, -.10], aR: [.42, -.60, .68], fR: [.0, .0, .99], hR: [-.40, .30, .86], aL: [.62, -.76, .20], fL: [.10, .06, .99] }]]),
    // in the belly: the hips go back, the knees give, he folds round the skull and not round himself, and the face stays up: he wants to know who it was
    hurt: ne(.54, [], [
      [.06, { hips: [4, 6, 0], spine: [8, 6, 0], chest: [12, 12, 0], neck: [-6, -4, 0], head: [-4, -8, 0], root: [.01, -.16, -.15], kL: O3, kR: [0, .05, -.08], aL: [.34, -.86, .36], fL: [-.30, -.30, .90], hL: CUP, aR: [.66, -.40, .64], fR: [.30, -.10, .95], hR: [.40, -.30, .87] }, 'o'],
      [.15, { hips: [8, 12, 0], spine: [12, 10, 0], chest: [16, 22, 0], neck: [-8, -4, 0], head: [2, -8, -8], root: [.02, -.34, -.20], kL: [.01, 0, .04], kR: [.01, 0, -.22], aL: [.30, -.94, .14], fL: [-.44, -.40, .80], aR: [.54, -.78, .32], fR: [-.20, -.20, .96], hR: [-.10, -.40, .91] }, 'o'],
      [.22, { hips: [8, 12, 0], spine: [11, 10, 0], chest: [17, 20, 0], neck: [-8, -4, 0], head: [0, -8, -8], root: [.02, -.35, -.20] }],
      [.38, { hips: [4, 4, 0], spine: [6, 4, 0], chest: [8, 8, 0], neck: [-2, 0, 0], head: [2, 0, -4], root: [.01, -.16, -.10], kL: O3, kR: [0, .04, -.10], aL: [.46, -.88, .14], fL: [.10, .06, .99], aR: [.44, -.88, .0], fR: [.0, 0, .99], hR: [.02, .04, .99] }]]),
    // in the right shoulder: it spins him, the wand arm goes with it, the skull stays where it was
    hurt2: ne(.54, [], [
      [.06, { hips: [-2, -18, 0], spine: [-4, -14, 4], chest: [-6, -30, 8], neck: [6, 14, 0], head: [2, 14, 0], root: [-.03, -.06, -.12], kL: O3, kR: [.01, .05, -.10], aR: [.80, -.30, -.52], fR: [.70, -.20, -.68], hR: [.60, .10, -.79], aL: [.46, -.40, .80], fL: [.10, .30, .95], hL: CUP }, 'o'],
      [.16, { hips: [2, -28, 0], spine: [2, -16, 6], chest: [4, -34, 10], neck: [8, 2, 0], head: [12, -4, 14], root: [-.05, -.22, -.17], kR: [.02, 0, -.22], aR: [.76, -.62, -.20], fR: [.60, -.60, -.52], hR: [.50, -.50, -.70], aL: [.50, -.60, .62], fL: [.10, .06, .99] }, 'o'],
      [.23, { chest: [5, -32, 9], root: [-.05, -.23, -.17] }],
      [.37, { hips: [2, -12, 0], spine: [2, -6, 2], chest: [6, -14, 4], neck: [4, 4, 0], head: [6, 8, 6], root: [-.03, -.10, -.10], kR: [.01, .04, -.12], aR: [.48, -.86, -.18], fR: [.16, -.10, .98], hR: [.10, .0, .99], aL: [.60, -.76, .24], fL: [.44, .16, .88] }]]),
    // he is folded like a letter: the belly goes, the breast comes down upon the skull and keeps it, the elbow goes up; and then he stands there on the wand like an old man on his stick, and looks up to see who it was
    hurt4: act('necromancer/impact-fold', [[0, 1.03], [.06, 1.14], [.15, 1.50], [.30, 1.80], [.46, 2.30], [.70, 3.10]], [], { fade: .05, home: .50, out: .30, steps: [[.02, .13, 'R', .07], [.48, .64, 'R', .06, 0, 'home']], keys: [
      [.05, { root: [.0, -.20, -.16], kL: ST.kL, kR: [.03, 0, -.16], neck: [-8, 0, 0], head: [-34, 0, 0], hL: tip(50, CUP), hR: tip(50, [.60, -.10, .80]) }, 'o'],
      [.15, { root: [.01, -.34, -.18], kR: [.05, 0, -.26], neck: [-10, 0, 0], head: [-36, -6, -8], hR: tip(56, [.70, -.40, .60]) }, 'o'],
      rec(.17, 'aR', 'fR'),
      [.27, { root: [.02, -.37, -.16], neck: [-14, 0, 0], head: [-46, -8, -10], aR: tip(56, [.74, -.40, .54]), fR: tip(56, [.30, -.80, .52]), hR: tip(56, [.24, -.95, .20]) }],
      [.42, { root: [.02, -.32, -.12], neck: [-14, 2, 0], head: [-54, 4, 10], aR: tip(52, [.70, -.50, .50]), fR: tip(52, [.26, -.84, .48]), hR: tip(52, [.20, -.95, .22]) }],
      [.56, { root: [.0, -.20, -.08], neck: [0, 2, 0], head: [-58, 4, 6], aR: tip(44, [.60, -.76, .24]), fR: tip(44, [.16, -.40, .90]), hR: tip(44, [.16, -.20, .97]) }],
      [.70, { ...HOME('root', 'kL', 'kR', 'neck', 'head', 'aR', 'fR', 'hL', 'hR') }]] }),
    // in the back: the belly goes first, the arms are left behind for a moment, one long step on a deep knee to catch it all, and a look over the shoulder
    hurtB: ne(.54, [], [
      [.06, { hips: [-8, 0, 0], spine: [-14, 0, 0], chest: [-22, 0, 0], neck: [-4, 0, 0], head: [-6, 0, 0], root: [0, -.03, .16], kL: [0, .06, .12], kR: O3, arms: [.70, -.66, -.28], fores: [.50, .30, .81], hL: [.2, .5, .8], hR: [.36, .56, .74] }, 'o'],
      [.16, { hips: [8, 10, 0], spine: [10, 6, 0], chest: [10, 8, 0], neck: [2, 0, 0], head: [6, -4, 0], root: [.02, -.32, .22], kL: [.01, 0, .34], kR: [0, .06, -.04], aR: [.66, -.50, .56], fR: [.34, -.20, .92], hR: [.30, .04, .95], aL: [.60, -.64, .48], fL: [.20, .0, .98] }],
      [.23, { chest: [11, 10, 0], neck: [2, 4, 0], head: [6, 2, 2], root: [.02, -.33, .22] }],
      [.38, { hips: [2, 20, 0], spine: [0, 12, 0], chest: [0, 18, 0], neck: [2, 22, 0], head: [2, 26, 0], root: [0, -.12, .09], kL: [0, .05, .16], kR: O3, aR: [.42, -.86, .10], fR: [.0, .06, .99], hR: [.0, .16, .98], aL: [.58, -.78, .22], fL: [.38, .16, .91] }]]),
    // from his left: the skull is snatched in under the blow, low against the ribs; he goes over the right foot and the head after him, the face still in the light
    hurtL: ne(.52, [], [
      [.06, { hips: [2, -10, 8], spine: [4, -8, 12], chest: [6, -14, 14], neck: [2, 6, -16], head: [0, 8, -14], root: [-.12, -.09, -.03], kL: [0, .04, 0], kR: [.12, .05, -.02], aL: [.44, -.86, .26], fL: [-.20, -.20, .96], hL: CUP, aR: [.80, -.40, .44], fR: [.60, -.10, .79], hR: [.70, .10, .70] }, 'o'],
      [.16, { hips: [4, -14, 10], spine: [6, -8, 12], chest: [10, -18, 16], neck: [0, -4, 8], head: [4, -8, 14], root: [-.17, -.26, -.04], kR: [.20, 0, -.02], aL: [.40, -.90, .16], fL: [-.30, -.26, .92], aR: [.66, -.72, .18], fR: [.44, -.36, .82], hR: [.46, -.30, .83] }, 'o'],
      [.23, { chest: [10, -16, 15], root: [-.17, -.27, -.04] }],
      [.36, { hips: [2, -6, 4], spine: [4, -4, 4], chest: [6, -8, 6], neck: [0, 0, 2], head: [2, 0, 6], root: [-.08, -.11, -.02], kR: [.09, .05, 0], aL: [.50, -.86, .10], fL: [.16, .06, .99], aR: [.46, -.88, .0], fR: [.12, -.04, .99], hR: [.06, .08, .99] }]]),
    // from his right: the elbow with the wand is driven into the ribs, the skull thrown out to the end of the arm and fetched back
    hurtR: ne(.52, [], [
      [.06, { hips: [2, 12, -8], spine: [4, 8, -12], chest: [4, 16, -14], neck: [2, -8, 16], head: [0, -10, 14], root: [.12, -.08, -.04], kR: [0, .04, 0], kL: [.10, .05, .02], aR: [.20, -.90, .40], fR: [-.50, .30, .81], hR: [-.60, .60, .52], aL: [.94, -.04, .34], fL: [.90, .30, .30], hL: [.3, .7, .6] }, 'o'],
      [.16, { hips: [4, 16, -10], spine: [6, 10, -12], chest: [10, 18, -16], neck: [0, 4, -8], head: [4, 6, -14], root: [.16, -.26, -.05], kL: [.18, 0, .02], aR: [.24, -.96, .14], fR: [-.60, -.10, .79], hR: [-.70, .16, .70], aL: [.86, -.30, .40], fL: [.76, .10, .64] }, 'o'],
      [.23, { chest: [10, 16, -15], root: [.16, -.27, -.05] }],
      [.36, { hips: [2, 6, -4], spine: [4, 4, -4], chest: [6, 8, -6], neck: [0, 0, -2], head: [2, 4, -4], root: [.07, -.11, -.02], kL: [.08, .05, .02], aR: [.38, -.90, -.20], fR: [-.04, 0, .99], hR: [-.04, .14, .99], aL: [.66, -.72, .20], fL: [.50, .10, .86] }]]),
    // what he drinks he drinks out of the skull: it is lifted over his upturned face and tipped
    drink: ne(.92, [[.36, 'cast']], [
      [.15, { hips: [0, 6, 0], spine: [0, 4, 0], chest: [2, 8, 0], eye: [22, 16, 8], root: [.01, -.05, -.03], aL: [.44, -.40, .80], fL: [-.34, .50, .80], hL: CUP, aR: [.40, -.86, .30], fR: [-.10, -.10, .99], hR: [-.10, .0, .99] }],
      [.34, { hips: [-6, 4, 0], spine: [-12, 2, 0], chest: [-18, 4, 0], eye: [-38, 10, 0], root: [.01, 0, .02], aL: [.40, .46, .80], fL: [-.44, .70, .56], hL: [-.5, .5, .7], aR: [.60, -.78, -.18], fR: [.30, -.40, .87], hR: [.26, -.30, .92] }],
      [.62, { hips: [-6, 4, 0], spine: [-14, 2, 0], chest: [-20, 6, 0], eye: [-44, 8, 0], root: [.01, .02, .03], aL: [.38, .54, .75], fL: [-.46, .74, .48], hL: [-.6, .3, .7] }]], { out: .2 }),
    // no voice left: he crouches, and the neck shoots out of the collar with the mouth open, the arms thrown back behind him like a bat's
    roar: ne(1.0, [[.2, 'roar'], [.28, 'cast']], [
      [.17, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [14, 0, 0], neck: [-8, 0, 0], head: [23, -6, 0], root: [0, -.24, -.12], kL: [.03, 0, 0], kR: [.03, 0, -.04], arms: [.30, -.86, .42], fores: [-.40, .40, .82], hL: CUP, hR: [-.40, .70, .58] }],
      [.28, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [-10, 0, 0], neck: [26, 0, 0], head: [-23, -6, 0], root: [0, -.12, .16], kL: [.03, 0, .22], kR: [.05, 0, -.10], arms: [.80, -.36, -.48], fores: [.66, -.10, .74], hL: [.5, .4, .7], hR: [.80, -.30, .50] }, 's'],
      [.50, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [-8, 0, 0], neck: [30, 6, 0], head: [-25, 10, 8], root: [.02, -.15, .19], arms: [.86, -.28, -.42], fores: [.74, .04, .67] }],
      [.74, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [-6, 0, 0], neck: [30, -6, 0], head: [-23, -14, -8], root: [-.02, -.14, .18], arms: [.80, -.42, -.42], fores: [.64, -.06, .76], hR: [.70, -.20, .68] }]]),
    // the skull hoisted over everything at the end of the arm, on his toes; the wand points down at the ground it is to come out of
    raise: ne(.88, [[.14, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [6, 12, 0], spine: [8, 6, 0], chest: [10, 12, 0], eye: [34, 0, 0], root: [.02, -.20, -.02], aL: [.50, -.86, .0], fL: [.10, -.40, .91], hL: CUP, aR: [.50, -.70, .50], fR: [.10, .0, .99], hR: [.0, .20, .98] }],
      [.27, { hips: [0, 2, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], eye: [6, 0, 0], root: [0, -.04, .02], aL: [.44, .20, .88], fL: [.10, .60, .79], aR: [.70, -.70, .10] }, 'l'],
      [.37, { hips: [-6, -10, 0], spine: [-14, -6, 0], chest: [-20, -12, 0], eye: [-14, 6, 0], root: [-.01, .09, .03], kL: [0, .04, 0], kR: [0, .04, 0], aL: [.26, .92, .30], fL: [.0, .98, .20], aR: [.74, -.66, -.12], fR: [.50, -.86, .10], hR: [.36, -.93, .06] }, 'o'],
      [.62, { hips: [-6, -14, 0], spine: [-16, -8, 0], chest: [-22, -16, 0], eye: [-18, 8, 0], root: [-.01, .10, .03], aL: [.20, .95, .24], aR: [.80, -.58, -.16], hR: [.30, -.95, 0] }]]),
    // the wand is stabbed into the ground from over his head, he goes down on one knee after it and leans on it with all he weighs, which is little
    slam: ne(.86, [[.16, 'whoosh'], [.33, 'hit']], [
      [.19, { hips: [-4, -8, 0], spine: [-10, -4, 0], chest: [-16, -8, 0], eye: [10, 0, 0], root: [0, .05, -.05], kL: [0, .06, .06], aR: [.36, .90, .24], fR: [-.06, .90, .43], hR: [.0, -.30, .95], aL: [.60, -.30, .74], fL: [.30, .50, .81], hL: CUP }],
      [.27, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [10, 0, 0], eye: [30, 0, 0], root: [0, -.20, .10], kL: [.02, .02, .28], kR: [.01, .04, -.16], aR: [.32, .10, .94], fR: [-.02, -.30, .95], hR: [0, -.80, .60] }, 'l'],
      [.335, { hips: [14, 6, 0], spine: [16, 6, 0], chest: [20, 12, 0], eye: [50, 0, 0], root: [0, -.48, .12], kL: [.03, 0, .32], kR: [.02, .10, -.36], aR: [.24, -.74, .63], fR: [.0, -.90, .44], hR: [0, -.99, .10], aL: [.86, .20, -.10], fL: [.70, .60, .30] }, 'l'],
      [.52, { hips: [14, 8, 0], spine: [18, 8, 0], chest: [24, 14, 0], eye: [54, 0, 0], root: [0, -.52, .13], aL: [.90, .34, -.10] }, 'o'],
      [.68, { hips: [6, 2, 0], spine: [8, 2, 0], chest: [10, 4, 0], eye: [26, 0, 0], root: [0, -.24, .06], kL: [.02, .03, .16], kR: [.01, .06, -.16], aR: [.34, -.86, .38], fR: [.0, -.40, .92], hR: [0, -.30, .95], aL: [.70, -.50, .40], fL: [.40, .20, .88] }]]),
    // the skull shoved into their faces from the shoulder, the wand drawn out of it behind him like a thread
    push: ne(.58, [[.09, 'whoosh'], [.20, 'cast']], [
      [.11, { hips: [2, 14, 0], spine: [2, 10, 0], chest: [4, 24, 0], root: [.03, -.10, -.10], kL: [0, .05, .02], aL: [.60, -.50, -.62], fL: [.02, .40, .91], hL: CUP, aR: [.10, -.60, .79], fR: [-.40, .30, .86], hR: [-.60, .40, .69] }],
      [.16, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 2, 0], root: [.01, -.12, .08], kL: [.01, .02, .22], aL: [.50, -.60, .40], fL: [.10, .24, .96], aR: [.40, -.70, .56] }, 'l'],
      [.205, { hips: [6, -14, 0], spine: [2, -10, 0], chest: [0, -24, 0], root: [-.02, -.14, .20], kL: [.02, 0, .28], kR: [0, .03, -.06], aL: [.16, .0, .98], fL: [.0, .14, .99], hL: [0, .5, .9], aR: [.72, -.50, -.48], fR: [.40, .10, .91], hR: [.60, .50, .62] }, 'l'],
      [.33, { hips: [6, -18, 0], spine: [2, -12, 0], chest: [0, -30, 0], root: [-.02, -.16, .23], aL: [.10, .06, .99], aR: [.80, -.30, -.52], fR: [.60, .30, .74] }, 'o'],
      [.45, { hips: [2, -4, 0], spine: [2, -2, 0], chest: [2, -8, 0], root: [0, -.07, .08], kL: [0, .05, .12], kR: O3, aL: [.50, -.66, .56], fL: [.30, .10, .95], aR: [.44, -.86, -.26], fR: [.10, .10, .99] }]]),
    // on both knees: the skull is set down before him, and it is the skull he bows to
    pray: ne(2.5, [[.95, 'cast']], [
      [.45, { hips: [2, 4, 0], spine: [4, 2, 0], chest: [6, 4, 0], eye: [40, 0, 0], root: [0, -.40, .06], kL: [.03, .06, -.24], kR: [.03, .06, -.20], aL: [.40, -.70, .59], fL: [-.10, .10, .99], hL: CUP, aR: [.40, -.88, .26], fR: [-.40, -.10, .91], hR: [-.70, .10, .70] }],
      [.95, { hips: [10, 0, 0], spine: [16, 0, 0], chest: [18, 0, 0], eye: [56, 0, 0], root: [0, -.56, .02], kL: [.04, .07, -.32], kR: [.04, .07, -.28], aL: [.20, -.70, .68], fL: [-.20, -.60, .77], aR: [.30, -.80, .52], fR: [-.70, -.30, .65], hR: [-.90, .0, .42] }],
      [1.45, { hips: [16, 0, 0], spine: [24, 0, 0], chest: [26, 0, 0], neck: [16, 0, 0], head: [33, 0, 0], root: [0, -.62, -.06], aL: [.16, -.60, .78], fL: [-.20, -.50, .84] }],
      [1.90, { hips: [6, 4, 0], spine: [8, 2, 0], chest: [10, 4, 0], eye: [30, 0, 0], root: [0, -.42, .06], kL: [.02, .02, .20], kR: [.02, .10, -.34], aL: [.50, -.70, .50], fL: [.10, .0, .99], aR: [.36, -.88, .30], fR: [-.10, -.10, .99], hR: [-.10, .0, .99] }]], { fade: .2, out: .4 }),
    // he comes up as something is pulled up out of a grave: by the neck, the rest of him follows
    wake: ne(2.7, [], [
      [0, { hips: [22, 0, 0], spine: [24, 0, 0], chest: [28, 4, 0], neck: [18, 0, 0], head: [33, 0, 6], root: [0, -.62, -.10], kL: [.03, .06, -.24], kR: [.03, .06, -.20], aL: [.30, -.80, .52], fL: [-.40, -.30, .87], hL: CUP, aR: [.40, -.80, .44], fR: [-.50, -.50, .70], hR: [-.60, -.30, .74] }],
      [.6, { hips: [22, 0, 0], spine: [24, 0, 0], chest: [28, 4, 0], neck: [-12, 0, 0], head: [-7, 0, 0], root: [0, -.62, -.10] }],
      [1.15, { hips: [4, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: [-8, 10, 0], head: [-3, 20, 8], root: [0, -.56, .02], kL: [.02, .06, -.20], kR: [.03, .07, -.28], aL: [.40, -.80, .44], fL: [-.10, .20, .97], aR: [.44, -.88, .10], fR: [-.10, -.40, .91] }],
      [1.65, { hips: [10, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: [2, -6, 0], head: [-1, -16, 0], root: [0, -.40, .08], kL: [.02, 0, .26], kR: [.02, .10, -.34], aR: [.40, -.70, .59], fR: [.0, -.80, .60], hR: [0, -.80, .60] }],
      [2.2, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: [6, 0, 0], head: [3, 8, 0], root: [0, -.12, .04], kL: [.01, .02, .12], kR: [.01, .04, -.12], aR: [.36, -.90, .20], fR: [-.06, -.20, .98], hR: [0, 0, 1] }]], { full: true, out: .5 }),
    // knees, heels, forehead: he folds up over what he carries, sits there, and only then tips over; the wand rolls out of the hand to his right, the skull stays before his knees
    die: old(2.1, [[1.38, 'fall']], [
      [.03, { hips: O3, spine: O3, chest: O3, neck: O3, head: O3, root: [0, -.05, 0], aL: [.66, -.73, .16], fL: [.54, .42, .73], hL: [0, .5, .8], aR: [.46, -.84, -.28], fR: [.10, .04, .99], hR: [.0, .16, .98] }],
      [.26, { hips: [8, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], neck: [10, 0, 0], head: [16, 0, 0], root: [0, -.18, -.04], kL: O3, kR: O3, aL: [.30, -.94, .10], fL: [-.50, .0, .86], hL: [0, .5, .8], aR: [.10, -.80, .60], fR: [-.90, .20, .40], hR: [-.50, .80, .30] }],
      [.50, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [25, 0, 0], root: [0, -.48, .06], kL: [.01, .05, -.32], kR: [.02, .05, -.26] }, 'i'],
      [.66, { hips: [-4, 0, 0], spine: [6, 0, 0], chest: [10, 0, 0], root: [0, -.58, .10], kL: [.02, .06, -.34], kR: [.03, .06, -.28], aR: [.34, -.84, .42], fR: [-.10, -.10, .98], hR: [.30, .30, .90] }],
      [.98, { hips: [26, 0, 0], spine: [26, 0, 0], chest: [30, 0, 0], neck: [18, 0, 0], head: [33, 0, 0], root: [0, -.80, -.20], kL: [.02, .06, -.34], kR: [.03, .06, -.28], aR: [.56, -.70, .44], fR: [.30, -.40, .86], hR: [.74, .0, .66] }],
      [1.40, { hips: [30, 0, 64], spine: [20, 0, 6], chest: [24, 0, 6], neck: [16, 0, 8], head: [25, 0, 10], root: [-.20, -.92, -.10], kL: [.10, .16, -.20], kR: [-.10, .04, -.12], aR: [.40, -.40, .80], fR: [-.50, -.40, .76] }, 'i'],
      [1.75, { hips: [24, 0, 84], spine: [12, 0, 4], chest: [16, 0, 4], root: [-.24, -.95, -.10], kL: [.06, .12, -.14], kR: [-.12, .02, 0] }, 'o']], { fade: .12, hold: true, full: true }),
    // a crow goes up: both arms are thrown out behind him like the bad wings they are, the knees hang, the neck looks for the place; he comes down in a squat with the wand between his feet and folds the wings away
    leap: ne(.98, [[.12, 'jump'], [.60, 'hit']], [
      [.10, { hips: [14, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], root: [0, -.36, -.04], kL: [.05, 0, .06], kR: [.06, 0, -.08], aR: [.60, -.60, -.52], fR: [.40, -.60, -.70], hR: [.40, -.30, -.86], aL: [.60, -.60, -.52], fL: [.40, -.40, .82], hL: CUP }],
      [.24, { hips: [2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], eye: [10, 0, 0], root: [0, .08, .04], kL: [.06, .18, -.30], kR: [.07, .26, -.42], aR: [.92, .30, -.20], fR: [.84, .40, -.36], hR: [.80, .30, -.52], aL: [.92, .30, -.10], fL: [.80, .50, .30] }],
      [.40, { hips: [16, 0, 0], spine: [6, 0, 0], chest: [4, 0, 0], eye: [26, 0, 0], root: [0, .10, .04], kL: [.10, .52, .16], kR: [.10, .46, .0], aR: [.96, .10, -.20], fR: [.90, -.10, -.40], hR: [.84, -.30, -.44], aL: [.96, .16, .0], fL: [.86, .30, .40] }],
      [.54, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [2, 0, 0], eye: [28, 0, 0], root: [0, .02, .04], kL: [.10, .16, .16], kR: [.10, .20, -.04], aR: [.70, .50, .50], fR: [.40, .60, .69], hR: [.20, .20, .95], aL: [.90, .30, .30] }, 'l'],
      [.62, { hips: [18, 0, 0], spine: [16, 0, 0], chest: [18, 0, 0], eye: [24, 0, 0], root: [0, -.62, .06], kL: [.14, 0, .14], kR: [.14, 0, -.02], aR: [.30, -.70, .64], fR: [-.10, -.60, .79], hR: [-.06, -.80, .60], aL: [.80, -.30, .50], fL: [.50, .40, .76] }, 'l'],
      [.75, { hips: [18, 0, 0], spine: [18, 0, 0], chest: [22, 0, 0], eye: [8, 0, 0], root: [0, -.56, .06], aR: [.40, -.76, .50], aL: [.66, -.64, .40], fL: [.10, .20, .97] }, 'o'],
      [.87, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [6, 0, 0], eye: [2, 0, 0], root: [0, -.20, .03], kL: [.05, .04, .10], kR: [.05, .03, -.08], aR: [.44, -.84, .30], fR: [.0, -.20, .98], hR: [-.02, .0, .99], aL: [.60, -.74, .30], fL: [.24, .10, .96] }]], { full: true }),
    // the neck is already there: everything else is dragged along after it, arms, coat and wand flat behind
    dash: ne(.40, [[.02, 'whoosh']], [
      [.07, { hips: [20, 0, 0], spine: [10, 0, 0], chest: [6, 0, 0], neck: [26, 0, 0], head: [-31, 0, 0], root: [0, -.28, .16], kL: [.03, .05, .42], kR: [.04, .08, -.46], aR: [.50, -.50, -.70], fR: [.36, -.40, -.84], hR: [.30, -.20, -.93], aL: [.50, -.50, -.70], fL: [.40, -.10, -.60], hL: [.3, .7, -.4] }, 'o'],
      [.17, { hips: [22, 0, 0], spine: [10, 0, 0], chest: [6, 0, 0], root: [0, -.22, .20], kL: [.03, .03, -.06], kR: [.03, .22, .12] }],
      [.28, { hips: [20, 0, 0], spine: [10, 0, 0], chest: [8, 0, 0], root: [0, -.28, .18], kL: [.03, .10, -.44], kR: [.04, .04, .40], aR: [.60, -.60, -.52], aL: [.60, -.60, -.52] }]], { fade: .04, full: true }),
    // he is not made for turning: hunched round the skull he goes about like a rusty weathercock, the wand out and low, then the skull out and high, then the wand again
    whirl: Object.assign(ne(.74, [], [
      [.01, { hips: [4, 0, -6], spine: [2, 6, -4], chest: [2, 10, -6], eye: [10, 26, 0], root: [-.03, -.20, 0], kL: [.09, .20, -.10], kR: [.11, 0, .12], aR: [.90, -.44, .0], fR: [.94, -.30, .06], hR: [.95, -.24, -.06], aL: [.80, .30, .50], fL: [.60, .70, .36], hL: CUP }],
      [.19, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [6, 14, 0], eye: [16, 30, 0], root: [0, -.32, 0], kL: [.12, .04, -.10], kR: [.12, .08, .10], aR: [.96, -.10, .10], fR: [.96, .0, .10], hR: [.98, .04, -.06], aL: [.60, -.60, .52], fL: [.20, .10, .97] }],
      [.37, { hips: [0, 0, 6], spine: [0, 6, 4], chest: [-2, 10, 6], eye: [6, 26, 0], root: [.03, -.14, 0], kL: [.11, 0, .12], kR: [.09, .24, -.10], aR: [.88, .40, .10], fR: [.80, .56, .10], hR: [.84, .50, -.10], aL: [.84, -.50, .20], fL: [.90, -.30, .30] }],
      [.56, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [6, 14, 0], eye: [16, 30, 0], root: [0, -.32, 0], kL: [.12, .08, .10], kR: [.12, .04, -.10], aR: [.96, -.10, .10], fR: [.96, .0, .10], hR: [.98, .04, -.06], aL: [.60, -.60, .52], fL: [.20, .10, .97] }],
      [.74, { hips: [4, 0, -6], spine: [2, 6, -4], chest: [2, 10, -6], eye: [10, 26, 0], root: [-.03, -.20, 0], kL: [.09, .20, -.10], kR: [.11, 0, .12], aR: [.90, -.44, .0], fR: [.94, -.30, .06], hR: [.95, -.24, -.06], aL: [.80, .30, .50], fL: [.60, .70, .36] }]], { hold: true, fade: .12 }), { loop: true, slide: true, hold: false }),
    // the wand is held out and it drinks: with every swallow the shoulders come up to his ears, the skull at his breast nods, and the arm is a little longer
    channel: Object.assign(ne(.88, [[.10, 'cast']], [
      [.01, { hips: [4, 12, 0], spine: [4, 6, 0], chest: [4, 14, 0], root: [0, -.18, .16], kL: [.03, 0, .30], kR: [.03, 0, -.16], aR: [.26, -.10, .96], fR: [.06, .0, .99], hR: [.0, .0, .99], aL: [.60, -.70, .40], fL: [-.20, .10, .97], hL: CUP }],
      [.22, { hips: [-4, 8, 0], spine: [-4, 4, 0], chest: [-6, 8, 4], root: [0, -.12, .02], aR: [.40, -.10, .91], fR: [.10, .16, .98], hR: [.02, .16, .98], aL: [.60, -.70, .40], fL: [-.20, .30, .93] }],
      [.44, { hips: [6, 14, 0], spine: [6, 8, 0], chest: [8, 18, -4], root: [.01, -.22, .19], aR: [.20, -.16, .97], fR: [.02, -.06, .99], hR: [.0, -.06, .99], aL: [.64, -.74, .26], fL: [-.10, .10, .98] }],
      [.66, { hips: [-2, 8, 0], spine: [-2, 4, 0], chest: [-2, 10, 4], root: [0, -.14, .06], aR: [.36, -.10, .93], fR: [.08, .10, .99], hR: [.02, .10, .99], aL: [.60, -.70, .40], fL: [-.20, .26, .94] }],
      [.88, { hips: [4, 12, 0], spine: [4, 6, 0], chest: [4, 14, 0], root: [0, -.18, .16], aR: [.26, -.10, .96], fR: [.06, .0, .99], hR: [.0, .0, .99], aL: [.60, -.70, .40], fL: [-.20, .10, .97] }]], { hold: true, fade: .14 }), { loop: true, hold: false }),
  },
  skills: {
    // a ring is drawn round them on the floor with the point of the wand, from his right hand all the way to his left, bent over it like a man with a chalk; and at the end of it he turns the key
    'Bone Prison': ne(.98, [[.20, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [6, -20, 0], spine: [6, -12, 0], chest: [8, -26, 4], eye: [14, -14, 0], root: [-.05, -.20, .0], kL: [.04, 0, .14], kR: [.05, 0, -.16], aR: [.86, -.44, .24], fR: [.70, -.64, .32], hR: [.60, -.74, .30], aL: [.36, -.56, .75], fL: [-.06, .40, .91], hL: CUP }],
      [.30, { hips: [8, 2, 0], spine: [8, 2, 0], chest: [10, 4, 0], eye: [8, 0, 0], root: [0, -.27, .06], kL: [.05, 0, .22], kR: [.05, .02, -.12], aR: [.30, -.50, .81], fR: [.06, -.50, .86], hR: [.0, -.60, .80], aL: [.72, -.36, .60], fL: [.40, .56, .73] }, 'l'],
      [.42, { hips: [8, 22, 0], spine: [6, 12, 0], chest: [8, 28, 0], eye: [0, 0, 0], root: [.05, -.28, .10], aR: [-.40, -.34, .85], fR: [-.80, -.30, .52], hR: [-.90, -.30, .30], aL: [.92, .10, .36], fL: [.60, .74, .30] }, 'l'],
      [.52, { eye: [-6, 0, 8], fR: [-.80, .06, .60], hR: [-.76, .56, .32] }, 'o'],
      [.62, { root: [.05, -.32, .10], hR: [-.72, -.62, .30], fR: [-.80, -.12, .58] }],
      [.80, { hips: [2, 6, 0], spine: [2, 2, 0], chest: [4, 8, 0], eye: [-6, 0, 0], root: [.0, -.12, .04], kL: [.02, .04, .12], kR: [.02, .02, -.04], aR: [.36, -.76, .54], fR: [-.10, .0, .99], hR: [-.06, .10, .99], aL: [.66, -.66, .36], fL: [.40, .24, .88] }]]),
    // the air over his head is stirred like a pot, once hard and once more out of habit; what he has stirred goes on round him without him
    'Bone Storm': ne(.94, [[.16, 'whoosh'], [.36, 'cast']], [
      [.13, { hips: [-2, 16, 0], spine: [-4, 10, 0], chest: [-8, 24, 6], root: [.04, .0, -.04], kL: [.02, 0, .06], kR: [.02, .02, -.02], aR: [.16, .30, .94], fR: [-.46, .84, .28], hR: [-.90, .40, .16], aL: [.52, -.82, .20], fL: [-.10, .10, .98], hL: CUP }],
      [.23, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-12, -4, -2], root: [.0, .05, .0], aR: [.60, .78, .16], fR: [.30, .95, -.10], hR: [-.10, .40, -.91] }, 'l'],
      [.30, { chest: [-8, -18, -6], root: [-.02, .02, .02], aR: [.86, .50, .08], fR: [.66, .74, .10], hR: [.92, .34, -.20], aL: [.70, -.60, .38], fL: [.20, .30, .93] }, 'l'],
      [.365, { hips: [4, 10, 0], spine: [2, 6, 0], chest: [4, 14, 0], root: [.0, -.16, .08], kL: [.04, 0, .22], kR: [.04, .03, -.10], aR: [.60, .44, .67], fR: [.36, .66, .66], hR: [.16, .40, .90], aL: [.94, .14, .30], fL: [.70, .64, .32] }, 'l'],
      [.46, { hips: [2, 18, 0], spine: [0, 10, 0], chest: [0, 28, 4], root: [.03, -.12, .08], aR: [.10, .44, .89], fR: [-.40, .84, .36], hR: [-.92, .36, .10] }, 'o'],
      [.58, { hips: [0, 2, 0], spine: [-4, 0, 0], chest: [-10, 0, 0], eye: [-8, 0, 0], root: [.0, .0, .04], aR: [.62, .72, .30], fR: [.30, .95, .0], hR: [.10, .60, -.79], aL: [.92, .0, .38], fL: [.66, .60, .45] }],
      [.70, { hips: [2, -4, 0], spine: [0, -2, 0], chest: [-2, -8, 0], eye: [-6, 0, 0], root: [.0, -.04, .03], kL: [.02, .04, .14], kR: O3, aR: [.80, .10, .59], fR: [.46, .70, .54], hR: [.50, .80, .34], aL: [.76, -.50, .42], fL: [.50, .40, .77] }],
      [.83, { hips: [2, -2, 0], spine: [2, 0, 0], chest: [2, -2, 0], root: [.0, -.05, .01], kL: [.01, .0, .06], aR: [.54, -.66, .52], fR: [.12, .20, .97], hR: [.10, .30, .95], aL: [.66, -.70, .28], fL: [.48, .30, .82] }]]),
    // signed: the pen goes into the skull for its ink, he bends to the paper that is not there and writes his name on it, a stroke and a longer one, sets the point under it; and looks up: now you
    'Dark Pact': ne(1.22, [[.26, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [2, 10, 0], spine: [6, 6, 0], chest: [8, 12, 0], eye: [18, 18, 8], root: [.02, -.08, -.02], kL: O3, kR: O3, aL: [.44, -.50, .75], fL: [-.20, .40, .89], hL: CUP, aR: [.54, -.56, .62], fR: [-.36, .40, .84], hR: [-.84, -.16, .52] }],
      [.27, { eye: [20, 18, 12], fR: [-.38, .34, .86], hR: [-.84, -.34, .42] }],
      [.42, { hips: [10, 6, 0], spine: [10, 4, 0], chest: [14, 8, 0], eye: [16, 8, 0], root: [.0, -.24, .06], kL: [.03, 0, .20], kR: [.02, .03, -.10], aL: [.76, -.50, -.40], fL: [.62, .50, .60], aR: [.10, -.44, .89], fR: [-.36, -.46, .81], hR: [-.40, -.62, .67] }],
      [.52, { chest: [14, -4, 0], eye: [16, -8, 0], aR: [.36, -.40, .84], fR: [.20, -.44, .87], hR: [.24, -.58, .78] }],
      [.60, { chest: [12, 4, 0], eye: [14, 4, 0], aR: [.18, -.30, .93], fR: [-.24, -.26, .93], hR: [-.28, -.40, .87] }],
      [.76, { hips: [10, -8, 0], chest: [15, -16, 0], eye: [16, -16, 0], root: [-.03, -.26, .06], aR: [.58, -.42, .70], fR: [.50, -.46, .73], hR: [.54, -.60, .59] }],
      [.86, { hips: [6, 0, 0], chest: [8, 0, 0], eye: [4, 0, 0], root: [.0, -.16, .06], aR: [.36, -.16, .92], fR: [.06, .20, .98], hR: [.04, .0, .99] }],
      [.95, { hips: [10, 4, 0], chest: [14, 6, 0], eye: [-4, 0, 10], root: [.0, -.26, .08], aR: [.26, -.44, .86], fR: [.0, -.46, .89], hR: [.0, -.64, .77] }, 'i'],
      [1.04, { eye: [-10, 0, 12] }],
      [1.14, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], eye: [-12, 0, 6], root: [.0, -.08, .03], kL: [.01, .03, .08], kR: O3, aR: [.44, -.82, .20], fR: [.06, -.10, .99], hR: [.02, .0, .99], aL: [.66, -.72, .10], fL: [.52, .40, .75] }]]),
    // he has it on a string: the skull is held up as high as he reaches, let go, and what hung there comes down; and then he puts his head aslant and knocks with the wand, twice: is anybody in
    'Coffin Guard': ne(1.24, [[.20, 'whoosh'], [.44, 'cast']], [
      [.22, { hips: [-4, -8, 0], spine: [-8, -4, 0], chest: [-12, -12, 0], eye: [-12, 0, 6], root: [-.02, .05, -.04], kL: [.02, 0, .04], kR: [.02, 0, -.04], aL: [.40, .88, .26], fL: [.10, .97, .20], hL: [0, .9, .44], aR: [.60, -.74, -.10], fR: [.30, -.50, .81], hR: [.24, -.40, .88] }],
      [.40, { root: [-.02, .08, -.03], aL: [.36, .91, .20] }],
      [.48, { hips: [6, 4, 0], spine: [6, 2, 0], chest: [8, 6, 0], eye: [6, 0, 0], root: [0, -.12, .06], kL: [.03, .02, .22], aL: [.44, .06, .90], fL: [.18, .0, .98], hL: [0, .2, .98] }, 'l'],
      [.58, { hips: [10, 8, 0], spine: [10, 4, 0], chest: [14, 8, 0], eye: [6, 0, 0], root: [.02, -.38, .10], kL: [.04, 0, .26], kR: [.03, .03, -.10], aL: [.46, -.70, .54], fL: [.24, -.60, .76], hL: [0, .2, .98], aR: [.64, -.66, -.38], fR: [.40, -.10, .91], hR: [.34, .0, .94] }, 'l'],
      [.75, { hips: [4, 14, 4], spine: [4, 6, 0], chest: [6, 20, 4], eye: [-2, 0, 18], root: [.04, -.20, .10], aR: [.32, -.10, .94], fR: [.06, .60, .80], hR: [.02, .86, .50], aL: [.62, -.74, -.24], fL: [.34, .04, .94], hL: CUP }],
      [.84, { aR: [.30, -.16, .94], fR: [.06, .20, .98], hR: [.02, .0, .99] }, 'i'],
      [.905, { fR: [.06, .52, .85], hR: [.02, .70, .71] }, 'o'],
      [.98, { fR: [.06, .16, .98], hR: [.02, -.06, .99] }, 'i'],
      [1.07, { eye: [-6, 0, -8], fR: [.06, .36, .93], hR: [.02, .40, .92], root: [.03, -.16, .08] }],
      [1.16, { hips: [1, 2, 0], spine: [1, 0, 0], chest: [2, 4, 0], eye: [-10, 0, 0], root: [.0, -.06, .03], kL: [.01, .03, .08], kR: O3, aR: [.42, -.78, .40], fR: [.06, .10, .99], hR: [.02, .16, .98] }]]),
    // the whip is somebody's back: he winds it up behind his shoulder, lays it over their heads and snatches the hand home, for that is what cracks; and the skull, held out to them, says where
    'Unholy Command': ne(1.0, [[.18, 'whoosh'], [.40, 'cast']], [
      [.17, { hips: [-2, -22, 0], spine: [-6, -12, 0], chest: [-10, -30, 8], root: [-.05, -.02, -.12], kL: [0, .04, .04], kR: [.02, 0, -.12], aR: [.80, .46, -.38], fR: [.40, .70, -.60], hR: [.20, .20, -.96], aL: [.30, -.50, .81], fL: [.0, .30, .95], hL: CUP }],
      [.31, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], root: [0, -.10, .06], kL: [.02, .03, .26], aR: [.62, .50, .60], fR: [.28, .90, .34], hR: [.18, .80, -.58] }, 'l'],
      [.39, { hips: [6, 14, 0], spine: [6, 8, 0], chest: [10, 22, 0], root: [.02, -.24, .16], kL: [.03, 0, .32], kR: [.02, .04, -.12], aR: [.12, -.06, .99], fR: [-.08, -.16, .98], hR: [-.12, -.30, .94] }, 'l'],
      [.46, { aR: [.34, -.60, .72], fR: [-.16, .14, .98], hR: [-.26, .44, .86] }, 'o'],
      [.62, { hips: [4, -14, 0], spine: [2, -8, 0], chest: [4, -24, 0], root: [-.02, -.16, .18], aR: [.66, -.72, -.20], fR: [.40, -.30, .87], hR: [.34, -.16, .93], aL: [.26, .16, .95], fL: [.06, .20, .98], hL: [0, .5, .86] }],
      [.75, { chest: [2, -26, 0], aL: [.24, .22, .95] }],
      [.88, { hips: [2, -2, 0], spine: [2, -2, 0], chest: [2, -4, 0], root: [.0, -.07, .07], kL: [.02, .05, .16], kR: O3, aR: [.48, -.82, .10], fR: [.16, -.10, .98], hR: [.10, .06, .99], aL: [.58, -.66, .48], fL: [.36, .20, .91], hL: CUP }]]),
    // kneaded, not called: he bends over the place with both arms down to it, works it round, and lifts it out from the knees with his arms full
    'Summon Golem': ne(1.16, [[.22, 'whoosh'], [.50, 'cast']], [
      [.17, { hips: [12, 10, 4], spine: [14, 6, 4], chest: [18, 12, 4], eye: [48, 0, 0], root: [.05, -.30, .02], kL: [.05, 0, .10], kR: [.05, 0, -.10], aL: [.40, -.86, .30], fL: [-.10, -.60, .79], hL: CUP, aR: [.20, -.80, .56], fR: [-.40, -.70, .60], hR: [-.60, -.70, .40] }],
      [.33, { hips: [14, -12, -4], spine: [16, -6, -4], chest: [20, -14, -4], eye: [50, 0, 0], root: [-.06, -.36, .03], aL: [.16, -.80, .58], fL: [-.40, -.60, .69], aR: [.50, -.80, .30], fR: [.20, -.70, .69], hR: [.40, -.80, .44] }],
      [.43, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], eye: [24, 0, 0], root: [.0, -.26, .0], aL: [.40, -.80, .44], fL: [-.40, .0, .92], aR: [.40, -.80, .44], fR: [-.40, .0, .92], hR: [-.70, .30, .64] }, 's'],
      [.51, { hips: [-6, 0, 0], spine: [-8, 0, 0], chest: [-10, 0, 0], eye: [-4, 0, 0], root: [.0, -.04, -.08], aL: [.56, -.44, .70], fL: [-.20, .70, .69], aR: [.56, -.44, .70], fR: [-.20, .70, .69], hR: [-.60, .76, .20] }, 'l'],
      [.76, { hips: [-8, 0, 0], spine: [-10, 0, 0], chest: [-14, 0, 0], eye: [-16, 0, 6], root: [.0, .02, -.10], aL: [.64, -.14, .75], fL: [.0, .84, .54], aR: [.64, -.14, .75], fR: [.0, .84, .54], hR: [-.40, .90, .10] }, 'o'],
      [.96, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], eye: [6, 0, 0], root: [.0, -.06, -.02], kL: [.02, .04, .04], kR: [.02, .04, -.04], aL: [.60, -.74, .30], fL: [.20, .10, .97], aR: [.44, -.84, .30], fR: [.0, .0, .99], hR: [-.10, .20, .97] }]]),
    // the price first: the point of the bone into his own breast, he jerks with it; then what is on the point is shaken out over them; and while they bleed for it he bows over the skull and drinks his share
    'Life Tap': ne(.86, [[.12, 'whoosh'], [.36, 'cast']], [
      [.12, { hips: [-2, -6, 0], spine: [-4, -2, 0], chest: [-6, -8, 0], eye: [14, 0, 0], root: [.0, .02, .0], aR: [.80, -.10, .60], fR: [-.50, .0, .86], hR: [-.76, -.50, -.42], aL: [.70, -.50, .50], fL: [.30, .40, .86], hL: CUP }],
      [.19, { hips: [4, 2, 0], spine: [10, 0, 0], chest: [20, 2, 0], eye: [34, 0, 0], root: [.0, -.14, -.08], kL: [.02, 0, .02], kR: [.02, 0, -.06], aR: [.70, -.50, .50], fR: [-.80, -.20, .50], hR: [-.56, -.50, -.66], aL: [.80, -.30, .30], fL: [.60, .60, .40] }, 'l'],
      [.29, { hips: [2, -10, 0], spine: [4, -6, 0], chest: [10, -16, 0], eye: [10, 0, 0], root: [-.02, -.12, -.03], kL: [.0, .05, .10], aR: [.70, -.40, .60], fR: [-.10, .60, .79], hR: [.10, .90, .40] }],
      [.36, { hips: [4, 12, 0], spine: [4, 8, 0], chest: [6, 18, 0], root: [.01, -.16, .14], kL: [.03, 0, .28], kR: [.01, .03, -.08], aR: [.36, -.10, .93], fR: [.16, -.10, .98], hR: [.10, -.30, .95], aL: [.80, -.40, .44], fL: [.30, .60, .74] }, 'l'],
      [.48, { hips: [2, 10, 0], spine: [4, 6, 0], chest: [6, 14, 0], eye: [-6, 14, 0], root: [.0, -.10, .02], kL: [.03, 0, .18], kR: [.01, .0, -.06], aR: [.70, -.66, .28], fR: [.56, -.66, .50], hR: [.44, -.76, .48], aL: [.30, -.56, .77], fL: [-.40, .82, .41], hL: [-.2, .7, .6] }, 'o'],
      [.58, { chest: [2, 14, 0], eye: [-16, 14, 0], root: [.0, -.08, .0], aL: [.30, -.44, .84], fL: [-.42, .84, .34] }],
      [.68, { hips: [0, 4, 0], spine: [2, 2, 0], chest: [4, 6, 0], root: [.0, -.07, .06], kL: [.01, .05, .14], kR: O3, aR: [.42, -.76, .50], fR: [.04, -.14, .99], hR: [.0, .0, .99], aL: [.66, -.72, .20], fL: [.30, .10, .95] }]]),
    // the sentence, and the seal on it: the skull is held out to look at them, the wand goes up behind him as high as he can reach, comes down like a stamp, and he goes down on the knee after it and leans until the wax is flat
    'Doom': ne(1.60, [[.36, 'whoosh'], [.50, 'cast'], [.70, 'whoosh']], [
      [.18, { hips: [2, -16, 0], spine: [0, -8, 0], chest: [0, -24, 0], root: [-.02, -.05, .06], kL: [.02, 0, .20], kR: O3, aL: [.10, .06, .99], fL: [.02, .24, .97], hL: [0, .8, .6], aR: [.80, -.40, -.30], fR: [.40, .40, .60], hR: [.20, .80, .50] }],
      [.38, { hips: [-6, -22, 0], spine: [-8, -12, 0], chest: [-14, -30, 0], eye: [-6, 0, 8], root: [-.03, .10, .0], kR: [.02, .06, .0], aL: [.08, .10, .99], fL: [.0, .26, .97], aR: [.70, .70, -.10], fR: [.36, .92, -.10], hR: [.20, .96, -.20] }, 'o'],
      [.50, { hips: [14, 8, 0], spine: [14, 4, 0], chest: [18, 12, 0], eye: [26, 0, 0], root: [.01, -.42, .14], kL: [.05, 0, .34], kR: [.04, .06, -.24], aL: [.70, -.40, .60], fL: [.30, .10, .95], hL: CUP, aR: [.34, -.60, .72], fR: [.04, -.74, .67], hR: [.0, -.98, .20] }, 'l'],
      [.66, { hips: [8, 6, 0], spine: [8, 4, 0], chest: [12, 8, 0], eye: [22, 0, 0], root: [.01, -.36, .12], aR: [.36, -.50, .79], aL: [.70, -.30, .64] }],
      [.80, { hips: [18, 10, 0], spine: [18, 6, 0], chest: [26, 14, 0], eye: [34, 0, 0], root: [.02, -.58, .16], kR: [.04, .10, -.30], aR: [.30, -.74, .60], fR: [.0, -.80, .60], hR: [.0, -.99, .10], aL: [.90, -.10, -.30], fL: [.70, .60, .30] }, 's'],
      [1.10, { hips: [18, 12, 0], spine: [18, 8, 0], chest: [26, 18, 0], neck: [6, -10, 0], head: [-27, -16, 8], root: [.02, -.60, .16], aL: [.92, .0, -.34] }],
      [1.36, { hips: [6, 2, 0], spine: [6, 2, 0], chest: [8, 4, 0], neck: [12, 0, 0], head: [-1, 0, 2], root: [.0, -.20, .06], kL: [.02, .04, .18], kR: [.02, .05, -.10], aR: [.42, -.86, .28], fR: [.02, -.40, .91], hR: [.0, -.40, .92], aL: [.64, -.72, .24], fL: [.34, .06, .94] }]]),
    // the skull is a censer: carried low from the right, swung in a wide half circle before him with the mouth down, and it smokes
    'Plague Cloud': ne(.78, [[.14, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [6, -18, 0], spine: [8, -10, 0], chest: [12, -28, 0], eye: [18, 0, 0], root: [-.05, -.16, -.04], kL: [.0, .05, .08], kR: [.02, 0, -.02], aL: [-.20, -.70, .69], fL: [-.60, -.40, .69], hL: [-.3, .6, .7], aR: [.70, -.66, -.30], fR: [.30, -.10, .95], hR: [.20, .30, .93] }],
      [.27, { hips: [6, -2, 0], spine: [6, 0, 0], chest: [8, -2, 0], eye: [14, 0, 0], root: [.0, -.18, .08], kL: [.03, .02, .24], aL: [.16, -.50, .85], fL: [-.10, -.20, .97], hL: [.0, -.2, .98], aR: [.76, -.50, -.40] }, 'l'],
      [.37, { hips: [4, 16, 0], spine: [4, 10, 0], chest: [4, 24, 0], eye: [10, 0, 0], root: [.05, -.14, .10], kL: [.05, 0, .26], kR: [.0, .04, .0], aL: [.60, -.20, .77], fL: [.50, .0, .87], hL: [.6, -.5, .6], aR: [.70, -.60, -.40], fR: [.40, -.30, .87] }, 'l'],
      [.52, { hips: [2, 24, 0], spine: [2, 14, 0], chest: [2, 32, 0], eye: [6, 10, 0], root: [.07, -.10, .08], aL: [.90, .10, .40], fL: [.90, .20, .38], hL: [.8, -.2, .5] }, 'o'],
      [.64, { hips: [0, 8, 0], spine: [2, 4, 0], chest: [2, 12, 0], root: [.03, -.06, .04], kL: [.02, .05, .12], kR: O3, aL: [.80, -.50, .33], fL: [.50, .10, .86], hL: CUP, aR: [.44, -.86, .20], fR: [.06, -.20, .98], hR: [.0, .0, .99] }]]),
    // two strokes, as one crosses out a name: down, and then across, with the back of the hand, from his left all the way out to the right, and the pen is shaken dry
    'Amplify Damage': ne(.66, [[.07, 'whoosh'], [.20, 'whoosh'], [.30, 'cast']], [
      [.08, { hips: [-2, -8, 0], spine: [-4, -4, 0], chest: [-6, -14, 0], root: [-.01, .01, -.03], kL: [.0, .04, .06], aR: [.50, .30, .80], fR: [.20, .80, .56], hR: [.06, .90, .42], aL: [.60, -.76, .24], fL: [.20, .10, .97], hL: CUP }],
      [.15, { hips: [4, 2, 0], spine: [6, 2, 0], chest: [8, 4, 0], eye: [8, 0, 0], root: [.0, -.13, .06], kL: [.02, 0, .20], aR: [.40, -.50, .77], fR: [.10, -.40, .91], hR: [.0, -.30, .95], aL: [.70, -.70, .10] }, 's'],
      [.225, { hips: [4, 16, 0], spine: [4, 8, 0], chest: [6, 22, 0], eye: [6, 0, 0], root: [.03, -.12, .08], aR: [.20, -.20, .96], fR: [-.50, .0, .86], hR: [-.80, .06, .60], aL: [.80, -.56, -.10] }],
      [.30, { hips: [2, -10, 0], spine: [2, -6, 0], chest: [2, -14, 0], eye: [0, 0, 0], root: [-.03, -.09, .06], kR: [.02, .0, -.04], aR: [.60, .04, .80], fR: [.44, .10, .89], hR: [.40, .10, .91], aL: [.50, -.80, .34], fL: [.10, .06, .99] }, 'l'],
      [.40, { hips: [0, -22, 0], spine: [0, -12, 0], chest: [0, -30, 0], root: [-.06, -.07, .04], aR: [.94, .06, .10], fR: [.94, .16, .0], hR: [.96, .16, -.10], aL: [.36, -.84, .40] }, 'o'],
      [.54, { hips: [0, -4, 0], spine: [2, -2, 0], chest: [2, -6, 0], root: [.0, -.05, .03], kL: [.01, .05, .10], kR: O3, aR: [.56, -.80, .24], fR: [.24, -.30, .92], hR: [.10, -.10, .99], aL: [.64, -.74, .16], fL: [.30, .06, .95] }]]),
    // broken things are gathered in the crook of the arm: he stoops, sweeps them together with the wand, and comes up with the skull against his cheek, rocking it
    'Mend Bones': ne(.96, [[.16, 'whoosh'], [.40, 'cast']], [
      [.18, { hips: [10, -8, 0], spine: [12, -4, 0], chest: [18, -10, 0], eye: [42, 0, 0], root: [-.02, -.28, .0], kL: [.04, 0, .10], kR: [.03, 0, -.10], aL: [.40, -.86, .30], fL: [-.20, -.50, .84], hL: CUP, aR: [.70, -.66, .30], fR: [.40, -.60, .69], hR: [.40, -.70, .59] }],
      [.29, { hips: [6, 6, 0], spine: [8, 4, 0], chest: [10, 8, 0], eye: [28, 10, 0], root: [.01, -.18, .0], aL: [.44, -.88, .20], fL: [-.60, -.06, .80], aR: [.16, -.76, .63], fR: [-.60, -.20, .77], hR: [-.90, .10, .42] }],
      [.41, { hips: [-2, 10, 4], spine: [-2, 4, 4], chest: [2, 12, 6], neck: [14, 6, -10], head: [7, 14, -22], root: [.03, -.04, -.04], aL: [.84, -.44, .30], fL: [.0, .84, .54], aR: [.20, -.54, .82], fR: [-.54, .06, .84], hR: [-.72, .66, .20] }, 's'],
      [.62, { hips: [-2, -4, -4], spine: [-2, -2, -4], chest: [2, -4, -4], neck: [14, 8, -8], head: [9, 18, -24], root: [-.04, -.03, -.04], aL: [.84, -.40, .34], fL: [-.04, .84, .54], aR: [.22, -.48, .85], fR: [-.54, .14, .83] }],
      [.80, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: [12, 2, -2], head: [5, 6, -8], root: [.0, -.03, .0], kL: [.02, .04, .04], kR: [.01, .03, -.03], aL: [.60, -.74, .30], fL: [.10, .24, .97], aR: [.40, -.86, .30], fR: [-.20, .06, .98], hR: [-.20, .20, .96] }]]),
    // there is something at the other end of the chain, and it does not want to come: he reaches down for it, leans back, and hauls, twice
    'Chained Jailer': ne(1.2, [[.20, 'whoosh'], [.46, 'cast']], [
      [.16, { hips: [10, 16, 0], spine: [10, 8, 0], chest: [14, 20, 0], eye: [24, 0, 0], root: [.02, -.22, .16], kL: [.03, 0, .28], kR: [.02, .0, -.10], aR: [.16, -.56, .82], fR: [.0, -.30, .95], hR: [.0, .10, .99], aL: [.70, -.70, -.10], fL: [.30, .10, .95], hL: CUP }],
      [.28, { hips: [-4, -10, 0], spine: [-4, -6, 0], chest: [-4, -14, 0], eye: [8, 0, 0], root: [-.03, -.16, -.10], kR: [.03, 0, -.16], aR: [.56, -.70, -.10], fR: [.0, .10, .99], hR: [-.10, .40, .91], aL: [.36, -.50, .79], fL: [.0, .30, .95] }],
      [.37, { hips: [4, 8, 0], spine: [4, 4, 0], chest: [6, 12, 0], eye: [14, 0, 0], root: [.01, -.18, .08], aR: [.24, -.44, .86], fR: [.0, -.10, .99], hR: [.0, .20, .98], aL: [.64, -.70, .20] }],
      [.48, { hips: [-10, -16, 0], spine: [-10, -10, 0], chest: [-12, -24, 0], eye: [-2, 0, 0], root: [-.04, -.22, -.20], kR: [.04, 0, -.24], aR: [.64, -.50, -.56], fR: [.10, .30, .95], hR: [-.10, .60, .79], aL: [.50, -.60, .62], fL: [.10, .06, .99] }, 's'],
      [.78, { hips: [-12, -18, 0], spine: [-12, -12, 0], chest: [-14, -26, 0], eye: [-4, 0, 6], root: [-.05, -.25, -.23], aR: [.68, -.40, -.60], aL: [.46, -.56, .69] }],
      [.98, { hips: [-2, -4, 0], spine: [0, -2, 0], chest: [0, -6, 0], eye: [6, 0, 0], root: [-.01, -.08, -.06], kL: [.01, .05, .10], kR: [.01, .04, -.08], aR: [.46, -.86, .06], fR: [.04, -.06, .99], hR: [.0, .10, .99], aL: [.56, -.70, .44], fL: [.16, .14, .97] }]]),
    // he puts on the other face: the skull is lifted before his own and held there, a breath; when the arms open, it is not he who looks out
    'Lich Form': ne(1.24, [[.30, 'whoosh'], [.60, 'cast']], [
      [.24, { hips: [4, 4, 0], spine: [8, 2, 0], chest: [14, 4, 0], neck: [8, 0, 0], head: [6, 4, 0], root: [.0, -.14, -.04], kL: [.02, 0, .02], kR: [.02, 0, -.04], aL: [.50, -.74, .45], fL: [-.40, -.10, .91], hL: CUP, aR: [.44, -.74, .50], fR: [-.44, -.06, .89], hR: [-.70, .68, .22] }],
      [.48, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [8, 0, 0], neck: [8, 0, 0], head: [0, 4, 0], root: [.0, -.12, -.05], aL: [.70, -.40, .59], fL: [-.50, .20, .84], hL: [0, .7, .7], aR: [.70, -.40, .59], fR: [-.50, .36, .79], hR: [-.10, .99, -.10] }],
      [.61, { hips: [-4, 0, 0], spine: [-8, 0, 0], chest: [-12, 0, 0], neck: [6, 0, 0], head: [-7, 0, 0], root: [.0, .06, .06], kL: [.04, .02, .10], kR: [.05, .04, -.02], aL: [.94, .10, .30], fL: [.80, .50, .33], hL: [.3, .9, .3], aR: [.94, .10, .30], fR: [.80, .50, .33], hR: [.50, .84, .20] }, 's'],
      [.86, { hips: [-4, 0, 0], spine: [-10, 0, 0], chest: [-16, 0, 0], neck: [8, 0, 0], head: [-11, 0, 8], root: [.0, .09, .06], aL: [.94, .26, .20], fL: [.70, .66, .28], aR: [.94, .26, .20], fR: [.70, .66, .28], hR: [.40, .90, .16] }],
      [1.04, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: [10, 0, 0], head: [-1, 0, 2], root: [.0, -.01, .02], kL: [.02, .03, .04], kR: [.02, .03, -.02], aL: [.74, -.62, .24], fL: [.34, .20, .92], hL: CUP, aR: [.56, -.80, .20], fR: [.20, .10, .97], hR: [.20, .30, .93] }]]),
    // the wand is a flagstaff: he stamps to attention, thumps it against his shoulder, and thrusts it up; the back is straight for once, and it hurts him
    'Bone Standard-Bearer': ne(1.0, [[.24, 'whoosh'], [.44, 'cast']], [
      [.18, { hips: [2, 8, 0], spine: [2, 4, 0], chest: [4, 12, 0], eye: [6, 0, 0], root: [.0, -.06, -.02], kL: [.0, .14, .06], kR: O3, aR: [.40, -.84, .36], fR: [-.40, .80, .44], hR: [.06, .99, .06], aL: [.40, -.90, .10], fL: [-.60, .10, .79], hL: CUP }],
      [.33, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], eye: O3, root: [.0, -.08, .02], kL: [.0, .0, .06], aR: [.44, -.64, .62], fR: [-.10, .94, .33], hR: [.04, .99, .0] }],
      [.44, { hips: [-6, -4, 0], spine: [-14, -2, 0], chest: [-20, -4, 0], neck: [8, 0, 0], head: [5, 4, 0], root: [.0, .07, .02], kR: [.0, .02, .06], aR: [.40, .86, .32], fR: [.10, .99, .10], hR: [.0, .99, .0], aL: [.44, -.88, -.18], fL: [-.60, .20, .77] }, 'o'],
      [.68, { hips: [-6, -4, 0], spine: [-16, -2, 0], chest: [-22, -4, 0], neck: [6, 0, 0], head: [3, 4, 0], root: [.0, .08, .02], aR: [.36, .90, .24] }],
      [.84, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], root: [.0, -.05, .0], kL: [.01, .03, .03], kR: O3, aR: [.50, -.50, .71], fR: [.10, .50, .86], hR: [.0, .80, .60], aL: [.56, -.82, .10], fL: [-.10, .10, .99] }]]),
    // the name he does not say: he mows for it, twice, the whole arm and the whole back, right over to the left and back; the third time the scythe goes up behind his head as high as it will go, and he brings it down and himself under it, both arms spread on the floor before the one who has come
    'Reaper King': ne(2.10, [[.16, 'whoosh'], [.40, 'whoosh'], [.64, 'whoosh'], [.70, 'cast']], [
      [.16, { hips: [4, -30, 0], spine: [6, -14, 0], chest: [6, -34, 0], eye: [10, -10, 0], root: [-.07, -.20, -.04], kL: [.03, .06, .16], kR: [.06, 0, -.10], aR: [.96, -.10, -.26], fR: [.94, -.10, -.10], hR: [.90, -.10, -.40], aL: [.20, -.50, .84], fL: [-.10, .0, .99], hL: CUP }],
      [.32, { hips: [6, 26, 0], spine: [6, 14, 0], chest: [10, 34, 0], eye: [16, 0, 0], root: [.08, -.26, .12], kL: [.05, 0, .34], kR: [.04, .02, -.14], aR: [.10, -.50, .86], fR: [-.40, -.30, .87], hR: [-.74, -.20, .64], aL: [.94, -.10, -.30], fL: [.84, .30, .40] }],
      [.50, { hips: [4, -28, 0], spine: [4, -14, 0], chest: [4, -34, 0], eye: [10, -6, 0], root: [-.07, -.18, .10], kL: [.05, .04, .20], kR: [.06, .04, .02], aR: [.96, -.04, .20], fR: [.96, .0, .20], hR: [.98, .06, .10], aL: [.30, -.40, .87], fL: [.0, .10, .99] }],
      [.68, { hips: [-10, -14, 0], spine: [-16, -8, 0], chest: [-22, -20, 0], neck: [6, 10, 0], head: [-7, 14, 0], root: [-.02, .12, -.02], kL: [.05, .02, .22], kR: [.05, .08, -.10], aR: [.56, .82, .0], fR: [.30, .94, -.10], hR: [-.20, .60, -.76], aL: [.84, .30, .44], fL: [.60, .60, .52], hL: [.2, .9, .3] }, 'o'],
      [.82, { hips: [12, 6, 0], spine: [12, 4, 0], chest: [14, 8, 0], eye: [0, 0, 0], root: [.01, -.50, .12], kL: [.06, 0, .38], kR: [.05, .09, -.32], aR: [.50, -.50, .70], fR: [.30, -.60, .74], hR: [.10, -.50, .86], aL: [.76, -.36, .54], fL: [.50, -.20, .84], hL: CUP }, 'l'],
      [1.06, { hips: [16, 0, 0], spine: [16, 0, 0], chest: [18, 0, 0], eye: [-8, 0, 0], root: [.0, -.62, .10], aR: [.80, -.54, .26], fR: [.70, -.60, .38], hR: [.70, -.30, .64], aL: [.80, -.54, .26], fL: [.70, -.40, .59] }, 'o'],
      [1.40, { hips: [14, 0, 0], spine: [14, 0, 0], chest: [16, 0, 0], eye: [-14, 0, 12], root: [.0, -.58, .10], aR: [.86, -.44, .20], aL: [.86, -.40, .26] }],
      [1.80, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [6, 0, 0], eye: [-8, 0, 4], root: [.0, -.22, .04], kL: [.02, .04, .18], kR: [.02, .06, -.12], aR: [.44, -.86, .24], fR: [.04, -.30, .95], hR: [.0, -.16, .98], aL: [.64, -.72, .24], fL: [.34, .04, .94] }]]),
    // moths, and a hundred years: the skull hangs forgotten at his hip, the wand points at them, and he presses it down very slowly, as one presses a lid shut; they bend with it
    'Decrepify': ne(1.0, [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { hips: [-4, -10, 0], spine: [-6, -6, 0], chest: [-8, -16, 0], eye: [-4, 0, 0], root: [-.02, .02, -.06], kL: [.0, .04, .08], kR: [.01, 0, -.02], aR: [.56, .50, .66], fR: [.20, .76, .62], hR: [.10, .74, .66], aL: [.50, -.86, -.10], fL: [.20, -.80, .56], hL: [0, .5, .8] }],
      [.36, { hips: [0, 6, 0], spine: [-2, 4, 0], chest: [-2, 10, 0], root: [.01, -.08, .10], kL: [.02, 0, .22], kR: [.01, .02, -.04], aR: [.30, .36, .88], fR: [.06, .30, .95], hR: [.0, .22, .98], aL: [.56, -.80, -.20], fL: [.30, -.80, .50] }, 's'],
      [.52, { hips: [6, 10, 0], spine: [6, 6, 0], chest: [6, 14, 0], root: [.01, -.18, .14], aR: [.24, .0, .97], fR: [.04, .0, .99], hR: [.0, -.10, .99], aL: [.60, -.74, -.30] }],
      [.70, { hips: [12, 14, 0], spine: [10, 8, 0], chest: [14, 18, 0], eye: [12, 0, 0], root: [.02, -.32, .18], kL: [.03, 0, .30], kR: [.02, .05, -.14], aR: [.20, -.44, .88], fR: [.0, -.44, .90], hR: [.0, -.50, .87], aL: [.66, -.64, -.40], fL: [.40, -.70, .30] }],
      [.86, { hips: [4, 4, 0], spine: [4, 2, 0], chest: [6, 4, 0], root: [.0, -.12, .08], kL: [.02, .04, .16], kR: [.01, .03, -.04], aR: [.40, -.74, .54], fR: [.04, -.30, .95], hR: [.0, -.20, .98], aL: [.62, -.76, .10], fL: [.40, -.20, .89], hL: CUP }]]),
    // he breathes out: the breath is drawn with the shoulders up; then he is bent double, both arms flung back like a retching bird, and it comes, and there is a second mouthful
    'Poison Nova': ne(1.10, [[.20, 'roar'], [.40, 'cast']], [
      [.24, { hips: [-6, 0, 0], spine: [-12, 0, 0], chest: [-18, 0, 0], neck: [2, 0, 0], head: [-7, 0, 0], root: [.0, .06, -.10], kL: [.03, .03, .10], kR: [.03, .03, -.04], aR: [.70, -.50, .50], fR: [-.10, .0, .99], hR: [-.40, .50, .77], aL: [.70, -.50, .50], fL: [-.20, .0, .98], hL: CUP }],
      [.40, { hips: [20, 0, 0], spine: [16, 0, 0], chest: [16, 0, 0], neck: [18, 0, 0], head: [-3, 0, 0], root: [.0, -.26, .06], kL: [.07, 0, .24], kR: [.08, 0, -.18], aR: [.70, .10, -.70], fR: [.60, .30, -.74], hR: [.50, .40, -.76], aL: [.74, .10, -.66], fL: [.64, .36, -.60], hL: [.4, .8, -.3] }, 'l'],
      [.54, { hips: [12, 0, 0], spine: [8, 0, 0], chest: [6, 0, 0], neck: [14, 0, 0], head: [-11, 0, 0], root: [.0, -.18, -.02], aR: [.76, -.20, -.62], aL: [.80, -.20, -.56] }],
      [.68, { hips: [24, 0, 0], spine: [18, 0, 0], chest: [20, 0, 0], neck: [20, 0, 0], head: [-1, 0, 0], root: [.0, -.34, .08], aR: [.66, .30, -.70], fR: [.50, .50, -.70], aL: [.70, .30, -.66], fL: [.56, .54, -.60] }, 'l'],
      [.90, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: [16, 0, 0], head: [5, 0, 0], root: [.0, -.12, .0], kL: [.03, .03, .08], kR: [.03, .03, -.06], aR: [.56, -.80, .0], fR: [.10, -.20, .97], hR: [.0, .0, .99], aL: [.66, -.72, .10], fL: [.36, .0, .93], hL: CUP }]]),
    // the cemetery is called to order: he falls on both knees and drives the wand upright into the floor with both fists; then the head is thrown back and he pulls, with his back, and it comes up out of the ground a hand at a time with everything that hangs on it
    'Army of the Dead': ne(1.62, [[.24, 'whoosh'], [.60, 'cast']], [
      [.22, { hips: [-6, 0, 0], spine: [-10, 0, 0], chest: [-14, 0, 0], eye: [6, 0, 0], root: [.0, .06, .0], kL: [.03, .02, .10], kR: [.03, .05, -.04], aR: [.44, .80, .40], fR: [-.10, .94, .32], hR: [.0, -.94, .34], aL: [.44, .70, .56], fL: [-.30, .84, .45], hL: CUP }],
      [.36, { hips: [14, 0, 0], spine: [16, 0, 0], chest: [20, 0, 0], eye: [36, 0, 0], root: [.0, -.56, .04], kL: [.08, .08, -.18], kR: [.09, .08, -.24], aR: [.40, -.60, .69], fR: [-.10, -.80, .60], hR: [.0, -.98, .20], aL: [.44, -.66, .60], fL: [-.30, -.60, .74], hL: CUP }, 'l'],
      [.60, { hips: [18, 0, 0], spine: [20, 0, 0], chest: [26, 0, 0], eye: [44, 0, 0], root: [.0, -.62, .05], aR: [.40, -.74, .54], aL: [.44, -.78, .44], fL: [-.30, -.70, .64] }],
      [.80, { hips: [-2, 0, 0], spine: [-10, 0, 0], chest: [-14, 0, 0], neck: [-4, 0, 0], head: [-21, 0, 0], root: [.0, -.54, -.02], aR: [.60, -.60, .52], fR: [.0, -.40, .91], hR: [.0, -.96, .26], aL: [.64, -.60, .48], fL: [.0, -.40, .91] }, 's'],
      [1.12, { hips: [-6, 0, 0], spine: [-14, 0, 0], chest: [-20, 0, 0], neck: [-4, 0, 0], head: [-25, 0, 0], root: [.0, -.36, -.06], kL: [.06, .04, .06], kR: [.07, .07, -.20], aR: [.70, -.20, .68], fR: [.10, .30, .94], hR: [.0, -.90, .42], aL: [.74, -.20, .64], fL: [.20, .20, .95] }],
      [1.38, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: [12, 0, 0], head: [-1, 0, 0], root: [.0, -.12, -.01], kL: [.02, .03, .10], kR: [.02, .05, -.06], aR: [.50, -.80, .30], fR: [.10, -.10, .98], hR: [.04, -.30, .95], aL: [.64, -.74, .20], fL: [.30, .06, .95] }]]),
    // the pages go up like birds: he riffles them, wand and skull close together under his chin, and then the wand is flicked up and round and picks one of them out of the air
    'Skeletal Mage': ne(1.02, [[.18, 'whoosh'], [.36, 'cast']], [
      [.14, { hips: [6, 14, 0], spine: [6, 8, 0], chest: [10, 20, 0], eye: [24, 10, 0], root: [.02, -.12, -.02], kL: [.02, 0, .04], kR: [.01, .04, .0], aR: [.30, -.70, .64], fR: [-.60, .0, .80], hR: [-.90, .20, .40], aL: [.60, -.70, .40], fL: [-.30, .0, .95], hL: CUP }],
      [.24, { hips: [2, -4, 0], spine: [2, -4, 0], chest: [2, -8, 0], eye: [4, 0, 0], root: [-.01, -.06, .02], kL: [.02, .02, .12], aR: [.56, -.30, .77], fR: [.20, .40, .89], hR: [.0, .10, .99] }, 's'],
      [.36, { hips: [-4, -14, 0], spine: [-8, -10, 0], chest: [-10, -22, 0], eye: [-20, -10, 0], root: [-.05, .02, -.02], kL: [.03, .03, .14], kR: [.02, .0, .0], aR: [.76, .50, .42], fR: [.50, .80, .33], hR: [.10, .80, .60], aL: [.50, -.80, .30], fL: [.0, -.10, .99] }, 'l'],
      [.52, { hips: [-4, -20, 0], spine: [-8, -12, 0], chest: [-12, -28, 0], eye: [-22, -20, 0], root: [-.06, .04, -.03], aR: [.84, .50, .20], fR: [.60, .80, .0], hR: [.80, .50, .30] }, 'o'],
      [.68, { hips: [2, -4, 0], spine: [2, -4, 0], chest: [4, -8, 0], eye: [10, 0, 0], root: [-.01, -.12, .04], kL: [.02, .0, .16], aR: [.60, -.30, .74], fR: [.20, -.10, .97], hR: [.10, -.50, .86], aL: [.66, -.70, .20], fL: [.30, .06, .95] }, 's'],
      [.86, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], root: [.0, -.05, .01], kL: [.01, .04, .06], kR: O3, aR: [.44, -.86, .20], fR: [.04, -.20, .98], hR: [.0, .0, .99] }]]),
    // as long as the flash lasts: it is not the wand that calls the weather but the skull, thrust up at the arm's end with his back turned half to them, the wand pointing to the ground; three times it is struck, and three times he goes stiff
    'Skeletal Stormcaller': ne(1.16, [[.20, 'whoosh'], [.36, 'cast']], [
      [.18, { hips: [10, -30, 0], spine: [8, -10, 0], chest: [12, -24, 0], eye: [20, -20, 0], root: [-.03, -.24, -.06], kL: [.04, .02, .14], kR: [.05, 0, -.10], aL: [.20, -.80, .56], fL: [-.30, -.50, .80], hL: CUP, aR: [.60, -.70, -.40], fR: [.40, -.60, -.50], hR: [.40, -.80, -.40] }],
      [.36, { hips: [-6, -50, 0], spine: [-8, -12, 0], chest: [-12, -30, -6], neck: [6, 30, 0], head: [-13, 40, 0], root: [-.04, .07, .02], kL: [.02, .02, .18], kR: [.06, 0, -.10], aL: [.40, .88, .22], fL: [.16, .98, .10], hL: [0, .9, .4], aR: [.80, -.56, -.20], fR: [.70, -.70, .0], hR: [.60, -.76, .20] }, 'l'],
      [.46, { hips: [0, -46, 0], spine: [0, -10, 0], chest: [0, -26, 0], root: [-.04, -.06, .02], aL: [.60, .56, .57], fL: [.20, .84, .50] }],
      [.54, { hips: [-8, -52, 0], spine: [-10, -12, 0], chest: [-14, -32, -6], root: [-.04, .08, .02], aL: [.38, .90, .20], fL: [.14, .98, .06], aR: [.90, -.30, -.30], fR: [.80, -.30, .20] }, 'l'],
      [.66, { hips: [0, -44, 0], spine: [0, -10, 0], chest: [2, -24, 0], root: [-.03, -.08, .02], aL: [.62, .52, .58], fL: [.20, .80, .56] }],
      [.75, { hips: [-8, -50, 0], spine: [-10, -12, 0], chest: [-14, -30, -6], neck: [4, 30, 0], head: [-17, 38, 0], root: [-.04, .08, .02], aL: [.38, .90, .20], fL: [.14, .98, .06], aR: [.94, -.10, -.30], fR: [.90, .0, .20] }, 'l'],
      [.96, { hips: [2, -10, 0], spine: [2, -4, 0], chest: [4, -8, 0], neck: [12, 6, 0], head: [1, 10, 0], root: [-.01, -.10, .02], kL: [.02, .04, .10], kR: [.02, .02, -.04], aL: [.64, -.60, .48], fL: [.30, .10, .95], hL: CUP, aR: [.46, -.86, .10], fR: [.10, -.30, .94], hR: [.04, .0, .99] }]]),
    // it is an old trick, and he does it tenderly: the skull goes down on the open hand till it all but touches the ground, is breathed upon, and comes slowly up; what lies there comes up with it. The wand hangs forgotten behind his back
    'Revive': ne(1.30, [[.22, 'whoosh'], [.44, 'cast']], [
      [.24, { hips: [14, 10, 0], spine: [12, 6, 0], chest: [14, 14, 0], eye: [44, 6, 0], root: [.02, -.48, .12], kL: [.04, 0, .34], kR: [.04, .10, -.32], aL: [.40, -.74, .54], fL: [.12, -.64, .76], hL: [0, .3, .95], aR: [.66, -.66, -.36], fR: [.40, -.80, -.44], hR: [.30, -.80, -.52] }],
      [.44, { hips: [12, 10, 0], spine: [10, 6, 0], chest: [10, 14, 0], eye: [36, 8, 0], root: [.02, -.44, .12], aL: [.44, -.56, .70], fL: [.16, -.30, .94], hL: [0, .4, .9] }],
      [.86, { hips: [0, 2, 0], spine: [-2, 0, 0], chest: [-6, 2, 0], eye: [2, 20, 6], root: [.0, -.05, .06], kL: [.03, .0, .22], kR: [.02, .05, -.10], aL: [.66, -.04, .75], fL: [.34, .52, .78], hL: CUP, aR: [.60, -.76, -.24], fR: [.30, -.90, -.30], hR: [.20, -.90, -.38] }],
      [1.02, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-10, 0, 0], eye: [-4, 24, 8], root: [.0, -.01, .06], aL: [.68, .06, .73], fL: [.32, .60, .73] }],
      [1.16, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [0, 6, 0], root: [.0, -.05, .02], kL: [.01, .04, .08], kR: O3, aL: [.60, -.66, .45], fL: [.40, .30, .87], aR: [.54, -.82, -.18], fR: [.20, -.40, .89], hR: [.06, -.10, .99] }]]),
    // the files of the innocent burn best: the skull is held low before the belly like a tinder box, the wand is struck down the breast on to it, once in vain, once so that it catches, and the fire is pushed away from him with both hands
    'Pyre Inquisitor': ne(1.08, [[.10, 'whoosh'], [.28, 'whoosh'], [.38, 'cast']], [
      [.09, { hips: [2, -10, 0], spine: [4, -6, 0], chest: [6, -14, 0], eye: [20, 6, 0], root: [-.01, -.08, -.02], kL: [.01, .02, .04], kR: O3, aR: [.80, -.20, .56], fR: [.30, .50, .81], hR: [-.10, .80, .59], aL: [.46, -.86, .20], fL: [-.60, -.20, .77], hL: CUP }],
      [.17, { hips: [4, 4, 0], spine: [6, 4, 0], chest: [10, 6, 0], eye: [28, 6, 0], root: [.01, -.13, .02], aR: [.50, -.70, .50], fR: [-.50, -.10, .86], hR: [-.60, -.60, .52] }, 'l'],
      [.27, { hips: [-2, -14, 0], spine: [-2, -8, 0], chest: [-4, -20, 0], eye: [14, 6, 0], root: [-.02, -.03, -.05], aR: [.86, .20, .46], fR: [.40, .74, .54], hR: [.0, .94, .34] }],
      [.38, { hips: [8, 10, 0], spine: [10, 4, 0], chest: [16, 12, 0], eye: [34, 4, 0], root: [.02, -.26, .04], kL: [.04, 0, .20], kR: [.04, .0, -.12], aR: [.50, -.80, .33], fR: [-.60, -.30, .74], hR: [-.50, -.80, .33], aL: [.50, -.86, .10], fL: [-.70, -.20, .68] }, 'l'],
      [.52, { hips: [8, 10, 0], spine: [12, 4, 0], chest: [18, 12, 0], eye: [30, 4, 0], root: [.02, -.30, .05], aR: [.54, -.80, .26] }, 'o'],
      [.68, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [2, 0, 0], eye: [4, 0, 0], root: [.0, -.18, .20], kL: [.03, 0, .34], kR: [.02, .04, -.10], aR: [.40, -.10, .91], fR: [.20, .10, .97], hR: [-.20, .50, .84], aL: [.46, -.10, .88], fL: [.30, .10, .95], hL: [0, .8, .6] }, 's'],
      [.90, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], root: [.0, -.06, .05], kL: [.01, .05, .12], kR: O3, aR: [.44, -.84, .30], fR: [.0, .0, .99], hR: [.0, .20, .98], aL: [.64, -.72, .24], fL: [.34, .06, .94], hL: CUP }]]),
    // a blade comes up through the floor and saws: he is down on the one knee with his back half to them, the wand laid back over the shoulder like the scythe that has just gone through, his fist beside his ear; and he draws it on, slowly, and watches it go
    'Skeletal Reaver': ne(1.04, [[.16, 'whoosh'], [.36, 'cast']], [
      [.16, { hips: [4, 24, 0], spine: [6, 12, 0], chest: [8, 30, 0], eye: [14, 10, 0], root: [.05, -.16, .04], kL: [.04, 0, .16], kR: [.02, .05, .10], aR: [.0, -.20, .98], fR: [-.60, .10, .79], hR: [-.84, .0, .54], aL: [.86, -.40, .0], fL: [.60, .0, .80], hL: CUP }],
      [.36, { hips: [6, -36, 0], spine: [4, -14, 0], chest: [-2, -34, 0], neck: [-6, 26, 0], head: [-20, 40, 0], root: [-.06, -.46, .02], kL: [.05, 0, .34], kR: [.06, .10, -.30], aR: [.90, .20, -.38], fR: [.30, .90, .30], hR: [.62, .50, -.60], aL: [.50, -.40, .77], fL: [.24, .0, .97] }, 'l'],
      [.60, { hips: [8, -44, 0], spine: [6, -16, 0], chest: [0, -40, 0], neck: [-6, 30, 0], head: [-22, 46, 0], root: [-.08, -.50, .0], aR: [.84, .14, -.52], fR: [.36, .90, .10], hR: [.70, .30, -.64] }],
      [.84, { hips: [4, -8, 0], spine: [4, -4, 0], chest: [6, -10, 0], neck: [12, 6, 0], head: [-1, 8, 0], root: [-.02, -.18, .01], kL: [.02, .04, .14], kR: [.02, .05, -.10], aR: [.60, -.78, .0], fR: [.20, -.50, .84], hR: [.20, -.30, .93], aL: [.62, -.72, .30], fL: [.30, .04, .95] }]]),
    // five spades, no time: the wand is a spade, he digs it in at his right foot and flings the earth over to the left, wide and level, and once more, and leaves it standing with his hand on it
    'Grave Warband': ne(1.44, [[.24, 'whoosh'], [.50, 'cast'], [.80, 'whoosh']], [
      [.20, { hips: [12, -26, -4], spine: [12, -12, -4], chest: [14, -28, -6], eye: [30, -30, 0], root: [-.09, -.34, .0], kL: [.04, .02, .16], kR: [.07, 0, -.06], aR: [.70, -.70, .10], fR: [.40, -.80, .44], hR: [.30, -.94, .10], aL: [.30, -.70, .64], fL: [-.20, -.20, .96], hL: CUP }],
      [.36, { hips: [14, -28, -4], spine: [14, -14, -4], chest: [16, -30, -6], eye: [34, -30, 0], root: [-.09, -.42, .02], aR: [.66, -.74, .10], aL: [.30, -.76, .57] }],
      [.50, { hips: [4, 20, 0], spine: [4, 12, 0], chest: [4, 30, 0], eye: [4, 10, 0], root: [.07, -.18, .10], kL: [.07, 0, .24], kR: [.03, .03, -.14], aR: [.20, .0, .98], fR: [-.40, .20, .89], hR: [-.70, .20, .69], aL: [.94, -.20, -.20], fL: [.80, .40, .40] }, 'l'],
      [.62, { hips: [2, 26, 0], spine: [2, 16, 0], chest: [0, 38, 0], eye: [0, 20, 0], root: [.09, -.13, .10], aR: [.0, .10, .99], fR: [-.70, .30, .64], hR: [-.90, .36, .20], aL: [.94, .0, -.30] }, 'o'],
      [.80, { hips: [12, -20, -4], spine: [12, -10, -4], chest: [14, -24, -4], eye: [28, -20, 0], root: [-.06, -.36, .10], kL: [.05, .03, .26], kR: [.06, .04, .04], aR: [.66, -.70, .24], fR: [.36, -.80, .48], hR: [.26, -.94, .20], aL: [.40, -.74, .54], fL: [-.10, -.10, .98] }],
      [.92, { hips: [0, 22, 0], spine: [0, 14, 0], chest: [-2, 32, 0], eye: [0, 10, 0], root: [.07, -.12, .16], aR: [.16, .16, .97], fR: [-.46, .36, .81], hR: [-.74, .40, .54], aL: [.96, .0, -.20], fL: [.84, .46, .30] }, 'l'],
      [1.06, { hips: [-2, 26, 0], spine: [-2, 16, 0], chest: [-4, 38, 0], eye: [-4, 16, 0], root: [.08, -.08, .16], aR: [.0, .24, .97], fR: [-.70, .44, .56], hR: [-.90, .44, .0] }, 'o'],
      [1.24, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [4, 4, 0], root: [.01, -.08, .06], kL: [.02, .04, .12], kR: [.01, .02, -.04], aR: [.40, -.84, .36], fR: [-.06, -.10, .99], hR: [-.10, .0, .99], aL: [.66, -.72, .16], fL: [.36, .04, .93] }]]),
    // the ground where he stands is being eaten, and he lets it: he straightens for once, lets go of himself, both arms hang away from him with the palms down, the head goes back; something runs down off his fingers and he sways with it
    'Pestilence Aura': ne(1.36, [[.22, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [6, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], eye: [30, 0, 0], root: [.0, -.20, .0], kL: [.04, 0, .06], kR: [.04, 0, -.06], aR: [.44, -.80, .40], fR: [-.60, -.20, .77], hR: [-.50, -.70, .50], aL: [.44, -.80, .40], fL: [-.60, -.10, .79], hL: CUP }],
      [.42, { hips: [-8, 0, 0], spine: [-16, 0, 0], chest: [-22, 0, 0], neck: [-2, 0, 0], head: [-13, 0, 0], root: [.0, .05, .06], kL: [.06, .0, .08], kR: [.07, 0, -.04], aR: [.76, -.64, -.10], fR: [.64, -.76, .10], hR: [.40, -.90, .10], aL: [.76, -.64, -.10], fL: [.64, -.74, .20], hL: [.6, .3, .7] }, 'o'],
      [.66, { hips: [-8, 4, 5], spine: [-16, 2, 4], chest: [-24, 4, 4], neck: [-2, 6, 6], head: [-15, 10, 6], root: [-.05, .02, .06], aR: [.86, -.50, .0], fR: [.76, -.64, .06], hR: [.50, -.84, .10], aL: [.70, -.70, -.10] }],
      [.90, { hips: [-8, -4, -5], spine: [-16, -2, -4], chest: [-24, -4, -4], neck: [-2, -6, -6], head: [-15, -10, -6], root: [.05, .02, .06], aR: [.70, -.70, -.10], fR: [.60, -.80, .06], aL: [.86, -.50, .0], fL: [.76, -.60, .20] }],
      [1.14, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: [12, 0, 0], head: [1, 0, 0], root: [.0, -.05, .01], kL: [.02, .03, .04], kR: [.02, .03, -.03], aR: [.46, -.86, .16], fR: [.10, -.30, .94], hR: [.04, -.10, .99], aL: [.66, -.72, .16], fL: [.40, -.10, .90], hL: CUP }]]),
    // a head that has remembered who did it: he puts his lips to it and says the name, and then holds it out on the flat hand, far out, and it goes by itself; the wand is flung out behind him, low, as one throws out an arm to keep one's feet
    'Bone Spirit': ne(.92, [[.18, 'whoosh'], [.32, 'cast']], [
      [.15, { hips: [2, -14, 0], spine: [4, -8, 0], chest: [6, -20, 0], neck: [16, 16, -6], head: [13, 26, -10], root: [-.03, -.08, -.10], kL: [.0, .04, .06], kR: [.02, 0, -.04], aL: [.74, -.46, .48], fL: [-.20, .74, .64], hL: CUP, aR: [.62, -.70, -.36], fR: [.24, -.50, -.83], hR: [.20, -.24, -.95] }],
      [.24, { hips: [0, -14, 0], spine: [2, -8, 0], chest: [4, -20, 0], neck: [16, 16, -6], head: [11, 26, -10], root: [-.03, -.09, -.08], aL: [.74, -.42, .52] }],
      [.325, { hips: [2, -26, 0], spine: [-4, -10, 0], chest: [-12, -30, 0], neck: [8, 20, 0], head: [0, 30, 0], root: [.0, -.22, .22], kL: [.03, 0, .40], kR: [.03, .04, -.18], aL: [.34, .06, .94], fL: [.12, .10, .99], hL: [0, .5, .86], aR: [.76, -.30, -.58], fR: [.56, -.20, -.80], hR: [.50, .06, -.86] }, 'l'],
      [.50, { hips: [4, -30, 0], spine: [-4, -10, 0], chest: [-14, -34, 0], neck: [8, 22, 0], head: [-2, 34, 0], root: [.0, -.25, .25], aL: [.32, .14, .94], fL: [.12, .22, .97] }, 'o'],
      [.61, { aR: [.62, -.76, -.20], fR: [.36, -.92, -.06], hR: [.30, -.94, -.14] }],
      [.74, { hips: [2, -4, 0], spine: [2, -2, 0], chest: [4, -6, 0], neck: [12, 4, 0], head: [1, 6, 0], root: [.0, -.08, .07], kL: [.01, .05, .16], kR: O3, aL: [.56, -.66, .50], fL: [.24, .10, .96], hL: CUP, aR: [.40, -.90, .10], fR: [.0, -.50, .86], hR: [-.04, -.30, .95] }]]),
    // the ledger is held over his head and everybody pays into it: he scoops from the floor with the skull, heaves it up at the full stretch with the last drop running down his arm, and then he turns it over and drinks what they owe
    'Blood Tithe': ne(1.56, [[.24, 'whoosh'], [.42, 'cast'], [.80, 'whoosh']], [
      [.20, { hips: [14, 16, 0], spine: [12, 8, 0], chest: [16, 20, 0], eye: [36, 0, 0], root: [.05, -.38, .06], kL: [.05, 0, .26], kR: [.05, .03, -.16], aL: [.40, -.90, .20], fL: [.10, -.70, .70], hL: [.0, .3, .95], aR: [.80, -.30, -.50], fR: [.60, .10, -.60], hR: [.60, .30, -.70] }],
      [.33, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], eye: [10, 0, 0], root: [.0, -.20, .06], aL: [.80, -.20, .56], fL: [.50, .40, .77], hL: CUP, aR: [.90, -.20, -.30] }, 's'],
      [.375, { aL: [.84, .40, .36], fL: [.50, .84, .24] }],
      [.42, { hips: [-8, -12, 0], spine: [-14, -8, 0], chest: [-18, -20, 0], neck: [6, 10, 0], head: [-11, 14, 0], root: [-.03, .09, .02], kL: [.04, .0, .20], kR: [.04, .07, -.10], aL: [.34, .90, .24], fL: [.10, .99, .10], hL: [0, .95, .3], aR: [.94, -.20, -.26], fR: [.90, -.10, .10], hR: [.84, -.40, .30] }, 'l'],
      [.62, { hips: [-10, -14, 0], spine: [-16, -8, 0], chest: [-20, -22, 0], neck: [4, 10, 0], head: [-15, 14, 0], root: [-.03, .11, .02], aL: [.32, .92, .16], aR: [.96, .06, -.26], fR: [.90, .20, .20], hR: [.90, .0, .30] }, 'o'],
      [.82, { hips: [-10, 0, 0], spine: [-14, 0, 0], chest: [-18, 4, 0], neck: [-2, 6, 0], head: [-23, 8, 0], root: [.0, -.04, -.10], kL: [.05, 0, .22], kR: [.06, 0, -.10], aL: [.60, .46, .65], fL: [-.50, .60, .60], hL: [-.6, .1, .7], aR: [.90, .10, .30], fR: [.80, .40, .44], hR: [.70, .70, .10] }, 's'],
      [1.08, { hips: [-12, 0, 0], spine: [-16, 0, 0], chest: [-20, 4, 0], neck: [-2, 6, 0], head: [-29, 8, 0], root: [.0, -.08, -.12], aL: [.60, .56, .56], fL: [-.50, .66, .54], hL: [-.7, -.2, .6], aR: [.94, .20, .20] }],
      [1.34, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: [16, 0, 0], head: [11, 0, 0], root: [.0, -.12, -.01], kL: [.02, .04, .06], kR: [.02, .02, -.04], aL: [.60, -.74, .30], fL: [.10, .06, .99], hL: CUP, aR: [.46, -.86, .10], fR: [.10, -.20, .97], hR: [.04, .0, .99] }]]),
    // of all the bones that lie about, these are his: he beckons them down with both hands, shuts himself up in them, elbows in, knees deep, and then shrugs to see whether they fit
    'Bone Armor': ne(.94, [[.21, 'whoosh'], [.34, 'cast']], [
      [.17, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-10, 0, 0], eye: [-10, 0, 0], root: [0, .04, -.03], kL: [.02, .02, .04], kR: [.02, .02, -.02], aL: [.84, .40, .36], fL: [.40, .88, .26], hL: CUP, aR: [.84, .40, .36], fR: [.44, .86, .26], hR: [.30, .94, -.10] }],
      [.34, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], eye: [18, 0, 0], root: [0, -.34, -.04], kL: [.06, 0, .10], kR: [.07, 0, -.08], aL: [.50, -.86, .10], fL: [-.44, -.10, .89], aR: [.44, -.88, .16], fR: [-.60, .10, .79], hR: [-.90, .30, .30] }, 'l'],
      [.46, { hips: [6, 0, 0], spine: [10, 0, 0], chest: [12, 0, 0], eye: [20, 0, 0], root: [0, -.38, -.04], aL: [.46, -.88, .10], fL: [-.54, -.10, .84] }, 'o'],
      [.58, { hips: [2, 0, 0], spine: [-2, 6, 0], chest: [-8, 14, 6], eye: [2, 0, 0], root: [.02, -.18, -.01], aL: [.70, -.70, -.12], fL: [-.10, .0, .99], aR: [.70, -.70, -.12], fR: [-.24, .10, .97], hR: [-.60, .40, .69] }],
      [.68, { hips: [2, 0, 0], spine: [-2, -6, 0], chest: [-6, -14, -6], root: [-.02, -.16, -.01] }],
      [.80, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [-4, 0, 0], root: [0, -.05, 0], kL: [.01, .03, .02], kR: [.01, .03, -.02], aL: [.56, -.80, .10], fL: [.30, .20, .93], aR: [.52, -.84, -.12], fR: [.10, .06, .99], hR: [.0, .20, .98] }]]),
    // she drinks through the wand: the arm stays on them, tip first; the skull is held high on the other side, fetched to his mouth and emptied, twice
    'Blood Drain': ne(1.68, [[.12, 'whoosh'], [.28, 'cast']], [
      [.14, { hips: [0, -14, 0], spine: [-2, -8, 0], chest: [-4, -20, 0], root: [-.02, -.05, -.08], kL: [.0, .05, .04], kR: O3, aR: [.70, -.46, -.40], fR: [.30, .20, .93], hR: [.10, .20, .97], aL: [.60, -.20, .77], fL: [.16, .60, .78], hL: CUP }],
      [.28, { hips: [6, 8, 0], spine: [4, 6, 0], chest: [6, 14, 0], root: [.01, -.16, .18], kL: [.02, 0, .36], kR: [.02, .03, -.16], aR: [.26, -.26, .93], fR: [.06, -.04, .99], hR: [.0, .02, .99], aL: [.76, -.06, .65], fL: [.34, .68, .65] }, 'l'],
      [.46, { hips: [6, 10, 0], spine: [6, 6, 0], chest: [8, 16, 0], eye: [6, 22, 8], root: [.01, -.20, .19], aL: [.64, .0, .77], fL: [-.10, .74, .66] }],
      [.60, { hips: [2, 8, 0], spine: [0, 4, 0], chest: [0, 12, 0], eye: [-16, 20, 6], root: [.0, -.13, .14], aL: [.62, .08, .78], fL: [-.16, .80, .58], hL: [-.3, .6, .7] }],
      [.84, { hips: [6, 8, 0], spine: [4, 6, 0], chest: [7, 14, 0], eye: [4, 4, 0], root: [.01, -.18, .19], aR: [.24, -.22, .95], fR: [.04, .0, .99], aL: [.78, -.06, .62], fL: [.36, .66, .65], hL: CUP }],
      [1.04, { hips: [6, 10, 0], spine: [6, 6, 0], chest: [9, 16, 0], eye: [6, 22, 8], root: [.01, -.21, .20], aL: [.64, .0, .77], fL: [-.10, .74, .66] }],
      [1.18, { hips: [2, 8, 0], spine: [-2, 4, 0], chest: [-2, 12, 0], eye: [-20, 20, 6], root: [.0, -.12, .13], aR: [.28, -.26, .92], fR: [.06, -.04, .99], aL: [.62, .10, .78], fL: [-.16, .82, .55], hL: [-.3, .6, .7] }],
      [1.46, { hips: [4, 4, 0], spine: [2, 2, 0], chest: [2, 6, 0], eye: [4, 0, 0], root: [.0, -.08, .10], kL: [.01, .04, .18], kR: O3, aR: [.40, -.72, .57], fR: [.06, -.06, .99], hR: [.0, .06, .99], aL: [.62, -.56, .55], fL: [.36, .40, .84], hL: CUP }]]),
    // too full by one breath: the skull is shoved low at what lies there, the wand pulled up out of it like a cork, and he turns his face from what comes next
    'Corpse Explosion': ne(.72, [[.12, 'whoosh'], [.28, 'hit']], [
      [.14, { hips: [8, 10, 0], spine: [8, 6, 0], chest: [10, 14, 0], eye: [30, 4, 0], root: [.02, -.18, .02], kL: [.02, .04, .16], kR: O3, aR: [.40, -.60, .69], fR: [.06, -.50, .86], hR: [.0, -.70, .71], aL: [.66, -.70, -.28], fL: [.30, .0, .95], hL: CUP }],
      [.28, { hips: [4, -10, 0], spine: [6, -8, 0], chest: [6, -22, -6], eye: [8, -34, -8], root: [-.03, -.28, .10], kL: [.05, 0, .34], kR: [.05, 0, -.10], aR: [.72, -.66, -.20], fR: [.46, .84, .28], hR: [.30, .94, -.14], aL: [.34, -.46, .82], fL: [.12, -.26, .96] }, 'l'],
      [.42, { hips: [4, -12, 0], spine: [6, -8, 0], chest: [4, -26, -8], eye: [4, -44, -12], root: [-.04, -.26, .04], aR: [.76, -.60, -.26], hR: [.36, .92, -.20] }, 'o'],
      [.56, { hips: [2, -2, 0], spine: [2, -2, 0], chest: [2, -6, 0], eye: [8, 0, 0], root: [.0, -.08, .02], kL: [.01, .04, .12], kR: O3, aR: [.52, -.82, .0], fR: [.16, .30, .94], hR: [.06, .50, .86], aL: [.54, -.74, .40], fL: [.34, .10, .93] }]]),
    // it has been in him all along: he folds up round it until it hurts, and then it goes out of him on all sides, breast first, the arms flung down and behind, the face to the sky
    'Blood Nova': ne(.90, [[.18, 'whoosh'], [.36, 'cast']], [
      [.16, { hips: [8, 8, 0], spine: [12, 6, 0], chest: [16, 10, 0], eye: [30, 0, 0], root: [.02, -.30, -.08], kL: [.03, 0, .06], kR: [.04, 0, -.12], aL: [.46, -.86, .24], fL: [-.60, -.20, .77], hL: CUP, aR: [.42, -.86, .28], fR: [-.62, -.20, .76], hR: [-.84, .10, .54] }],
      [.26, { hips: [10, 8, 0], spine: [14, 6, 0], chest: [18, 12, 0], eye: [34, 0, 0], root: [.02, -.40, -.09], fR: [-.44, -.40, .80], hR: [-.70, -.10, .70] }],
      [.315, { hips: [4, 4, 0], spine: [2, 2, 0], chest: [0, 6, 0], eye: [12, 0, 0], root: [.01, -.22, .05], kL: [.02, .04, .22], aL: [.60, -.80, -.06], fL: [.10, -.60, .79], aR: [.60, -.80, -.06], fR: [.30, -.86, .41], hR: [.20, -.80, .56] }, 'i'],
      [.365, { hips: [-4, 0, 0], spine: [-12, 0, 0], chest: [-20, 0, 0], eye: [-14, 0, 0], root: [0, .02, .16], kL: [.02, 0, .32], kR: [.03, .05, -.12], aL: [.62, -.64, -.46], fL: [.50, -.60, .30], hL: [.3, .4, .8], aR: [.62, -.64, -.46], fR: [.50, -.72, -.48], hR: [.44, -.70, -.56] }, 'l'],
      [.52, { hips: [-6, 0, 0], spine: [-14, 0, 0], chest: [-24, 0, 0], eye: [-20, 0, 6], root: [0, .05, .17], kR: [.03, .08, -.12], aL: [.66, -.56, -.50], aR: [.66, -.54, -.52], fR: [.56, -.62, -.54] }, 'o'],
      [.72, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], eye: [10, 0, 0], root: [0, -.12, .07], kL: [.02, .03, .14], kR: O3, aL: [.60, -.78, .10], fL: [.30, .0, .95], hL: CUP, aR: [.54, -.84, -.10], fR: [.12, -.20, .97], hR: [.04, .0, .99] }]]),
    // two for the price of one spade: the wand goes round wide outside his shoulder, he drops on one knee and rakes the earth across with it, and draws the first of them up by the hair
    'Raise Skeleton': ne(.94, [[.20, 'whoosh'], [.34, 'cast']], [
      [.16, { hips: [0, -16, 0], spine: [-2, -10, 0], chest: [-4, -26, 0], eye: [14, 0, 0], root: [-.04, -.04, -.06], kL: [.0, .08, .08], kR: O3, aR: [.96, .16, -.10], fR: [.80, .56, .16], hR: [.60, .76, -.20], aL: [.50, -.66, .56], fL: [.16, .16, .97], hL: CUP }],
      [.34, { hips: [10, 0, 0], spine: [12, 2, 0], chest: [14, 4, 0], eye: [34, 0, 0], root: [.0, -.46, .08], kL: [.04, 0, .32], kR: [.03, .10, -.28], aR: [.60, -.62, .50], fR: [.30, -.70, .65], hR: [.20, -.84, .50], aL: [.70, -.36, .62], fL: [.40, .24, .88] }, 'l'],
      [.52, { hips: [10, 10, 0], spine: [12, 6, 0], chest: [14, 18, 0], eye: [34, 10, 0], root: [.02, -.48, .08], aR: [.24, -.74, .63], fR: [-.36, -.56, .75], hR: [-.60, -.60, .53] }],
      [.68, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [2, 4, 0], eye: [8, 10, 0], root: [.0, -.22, .06], kL: [.02, .02, .20], kR: [.02, .06, -.14], aR: [.44, -.50, .75], fR: [.04, .30, .95], hR: [-.10, .10, .99], aL: [.64, -.66, .38], fL: [.40, .24, .88] }],
      [.80, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: O3, root: [.0, -.07, .02], kL: [.01, .04, .08], kR: O3, aR: [.46, -.82, .20], fR: [.04, .10, .99], hR: [.0, .10, .99] }]]),
    // forty hands under the floor: he reaches down for them, takes hold, and drags; he stays down in the knees with both fists at his hips and the chin thrust out, and sways as a man does who hauls a net
    'Ghoul Horde': ne(1.06, [[.24, 'whoosh'], [.46, 'cast']], [
      [.24, { hips: [12, 0, 0], spine: [10, 0, 0], chest: [12, 0, 0], eye: [24, 0, 0], root: [0, -.32, .16], kL: [.05, 0, .30], kR: [.06, 0, -.10], aL: [.44, -.46, .77], fL: [.24, -.40, .88], hL: [0, .4, .9], aR: [.44, -.46, .77], fR: [.20, -.40, .89], hR: [.0, -.50, .87] }],
      [.34, { root: [0, -.38, .16], aL: [.42, -.52, .74], aR: [.42, -.52, .74] }],
      [.46, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], eye: [-6, 0, 0], root: [0, -.36, -.06], kL: [.08, 0, .30], kR: [.09, 0, -.16], aL: [.62, -.52, -.58], fL: [.40, -.16, .90], hL: CUP, aR: [.62, -.52, -.58], fR: [.36, -.10, .93], hR: [.16, .40, .90] }, 's'],
      [.62, { hips: [4, 8, 4], spine: [4, 6, 0], chest: [2, 12, 4], eye: [-8, 0, 6], root: [.06, -.40, -.07], aL: [.60, -.50, -.62] }],
      [.78, { hips: [2, -8, -4], spine: [2, -6, 0], chest: [0, -12, -4], eye: [-8, 0, -6], root: [-.06, -.36, -.08], aR: [.60, -.50, -.62] }],
      [.92, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [-4, 0, 0], root: [0, -.12, -.02], kL: [.02, .04, .10], kR: O3, aL: [.60, -.78, -.12], fL: [.44, .16, .88], aR: [.54, -.80, -.26], fR: [.12, .0, .99], hR: [.0, .20, .98] }]]),
    // thrown like a javelin, and like a javelin it leaves from above the shoulder: a long step, the arm after it, the wand lying along the way it went; the skull is drawn back to his ear so that it may hear it land
    'Plague Spear': ne(.76, [[.11, 'whoosh'], [.26, 'cast']], [
      [.14, { hips: [-2, -20, 0], spine: [-4, -12, 0], chest: [-10, -30, 6], root: [-.04, -.08, -.16], kL: [.01, .14, .08], kR: O3, aR: [.88, .20, -.40], fR: [.40, .86, .20], hR: [.10, .10, .99], aL: [.24, -.06, .97], fL: [.06, .20, .97], hL: CUP }],
      [.215, { hips: [4, 2, 0], spine: [2, 0, 0], chest: [2, 4, 0], root: [0, -.10, .08], kL: [.02, .04, .38], aR: [.66, .44, .60], fR: [.24, .70, .67], hR: [.06, .10, .99], aL: [.70, -.30, .60], fL: [.30, .50, .81] }, 'l'],
      [.265, { hips: [8, 22, 0], spine: [8, 10, 0], chest: [12, 32, 0], root: [.02, -.26, .28], kL: [.02, 0, .46], kR: [0, .06, -.18], aR: [.16, .10, .98], fR: [.0, -.06, .99], hR: [.0, -.14, .99], aL: [.84, -.20, -.50], fL: [.44, .84, .30] }, 'l'],
      [.36, { hips: [10, 28, 0], spine: [8, 14, 0], chest: [12, 38, -4], eye: [-6, 0, 0], root: [.05, -.32, .30], aR: [-.26, -.60, .76], fR: [-.70, -.52, .49], hR: [-.84, -.46, .28], aL: [.80, .10, -.58], fL: [.40, .88, .24] }, 'o'],
      [.47, { hips: [9, 28, 0], spine: [8, 14, 0], chest: [12, 36, -4], eye: [-8, 0, 0], root: [.05, -.30, .29], aR: [-.22, -.66, .72], fR: [-.66, -.52, .54] }],
      [.62, { hips: [2, 6, 0], spine: [2, 2, 0], chest: [4, 8, 0], root: [0, -.10, .10], kL: [.01, .06, .18], kR: O3, aR: [.42, -.82, .38], fR: [.0, -.30, .95], hR: [.0, -.10, .99], aL: [.62, -.74, .24], fL: [.42, .24, .88] }]]),
  },
  signs: {
    // Danse Macabre. The bow first, as is proper, the leg drawn far back and the wand swept across the floor. Then he springs up out of it, the skull as high as he reaches and the wand across his breast, like a man with a fiddle, and they grow up all round him; and he leads it, as it is danced: one knee up and out, then the other, then both and off the floor, the elbows hung on strings and a hand dangling from them, the head from one shoulder to the other; and a curtsey, with crossed feet, and a look to see who is left to clap
    signature: ne(1.60, [[.08, 'whoosh'], [.42, 'cast'], [.66, 'whoosh'], [.98, 'whoosh']], [
      [.14, { hips: [18, 0, 0], spine: [12, 0, 0], chest: [16, 0, 0], eye: [58, 0, 0], root: [0, -.26, -.12], kL: [.02, 0, .12], kR: [.06, 0, -.40], aR: [.30, -.64, .70], fR: [-.60, -.50, .62], hR: [-.70, -.50, .50], aL: [.84, -.10, -.50], fL: [.50, .70, .40], hL: CUP }],
      [.32, { hips: [26, 0, 0], spine: [16, 0, 0], chest: [20, 0, 0], eye: [64, 0, 0], root: [0, -.40, -.16], kL: [.02, 0, .14], kR: [.06, 0, -.46], aR: [.70, -.66, .30], fR: [.50, -.80, .30], hR: [.44, -.86, .24], aL: [.86, .10, -.48], fL: [.40, .84, .30] }],
      [.42, { hips: [-8, 0, 0], spine: [-14, 0, 0], chest: [-24, 0, 0], eye: [-26, 0, 0], neck: [-4, 0, -8], head: [-4, 0, -12], root: [-.02, .10, .02], kL: [.07, .16, .10], kR: [.05, .08, -.04], aR: [.60, -.34, .72], fR: [-.86, .20, .46], hR: [-.80, .50, .30], aL: [.62, .78, .06], fL: [.20, .96, .14] }, 'l'],
      [.52, { hips: [-6, 0, 0], spine: [-12, 0, 0], chest: [-20, 0, 0], eye: [-22, 0, 0], root: [.02, -.08, .0], kL: [.05, 0, .02], kR: [.07, 0, -.02], aR: [.80, .10, .58], fR: [-.20, .30, .93], hR: [-.10, .40, .90], aL: [.80, .56, .12] }],
      [.64, { hips: [-4, -12, 10], spine: [-8, 0, -8], chest: [-14, 6, -12], neck: [-6, 0, 10], head: [-10, 0, 14], root: [.08, .06, .0], kL: [.01, .04, .0], kR: [.26, .52, .22], aR: [.96, .22, .10], fR: [.40, -.88, .24], hR: [.34, -.92, .18], aL: [.90, .30, .20], fL: [.10, .97, .20], hL: [0, .6, .8] }, 'o'],
      [.75, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], neck: [-4, 0, 0], head: [-4, 0, 0], root: [.0, -.16, .02], kL: [.04, 0, .04], kR: [.10, 0, .02], aR: [.94, .10, .30], fR: [.40, .10, .90], hR: [.30, .10, .94], aL: [.94, .10, .30], fL: [.50, .30, .80] }],
      [.86, { hips: [-4, 14, -10], spine: [-8, 0, 8], chest: [-14, -6, 12], neck: [-6, 0, -12], head: [-10, 0, -16], root: [-.08, .07, .0], kR: [.01, .04, .0], kL: [.28, .60, .24], aR: [.92, .30, .20], fR: [.10, .97, .20], hR: [-.10, .98, .10], aL: [.96, .0, .28], fL: [.60, -.40, .70], hL: CUP }, 'o'],
      [.96, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], neck: [-4, 0, 0], head: [-4, 0, 0], root: [.0, -.17, .02], kR: [.05, 0, -.02], kL: [.10, 0, .06], aR: [.94, .10, .30], fR: [.40, .10, .90], hR: [.30, .10, .94], aL: [.94, .10, .30], fL: [.50, .30, .80] }],
      [1.08, { hips: [-4, -20, 10], spine: [-10, -6, -8], chest: [-16, -10, -12], neck: [-6, 14, 10], head: [-10, 16, 14], root: [.02, .34, .0], kL: [.18, .66, .26], kR: [.24, .72, .06], aR: [.96, .22, .10], fR: [.40, -.88, .24], hR: [.34, -.92, .18], aL: [.90, .34, .20], fL: [.06, .98, .16], hL: [0, .6, .8] }, 'o'],
      [1.23, { hips: [6, 14, 0], spine: [4, 6, 0], chest: [4, 10, 0], neck: [0, -8, 0], head: [6, -14, 12], root: [.02, -.34, -.04], kL: [.02, 0, .06], kR: [-.26, 0, -.24], aR: [.90, -.30, -.24], fR: [.80, -.44, .20], hR: [.76, .0, .60], aL: [.90, -.20, .10], fL: [.70, .20, .66], hL: CUP }],
      [1.36, { hips: [10, 16, 0], spine: [8, 6, 0], chest: [10, 12, 0], neck: [-4, -10, 0], head: [-6, -16, -10], root: [.02, -.42, -.05], aR: [.94, .14, .10], fR: [.80, .50, .32], hR: [.60, .72, .34], aL: [.80, -.50, .30], fL: [.40, -.10, .91] }],
      [1.48, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [2, 4, 0], root: [.01, -.14, -.02], kL: [.0, 0, .0], kR: [-.08, .06, -.10], aR: [.66, -.70, .10], fR: [.40, -.20, .88], aL: [.70, -.60, .20], fL: [.50, .20, .84] }]], { full: true }),
    // Grave Eruption. He hooks the thread with the wand, turns his side to them, takes it over the shoulder and hauls, as men haul a barge: bent low, and lower; it drags him back upright, the hind boot sliding; a step, and lower still, the other hand on the thread behind his hip. Then it gives. The arm goes over with it, he falls after his own fist, one leg flies up behind him and the skull flies up beside him, and what was at the other end is out. He looks over the shoulder already as it comes; then the foot is put down, and he turns round to it
    great: over(1.76, [[.14, 'draw'], [.30, 'whoosh'], [.72, 'whoosh'], [.76, 'cast']], [
      [.12, { spine: [10, -4, 0], chest: [10, -14, 0], eye: [30, 0, 0], aR: [.20, -.30, .93], fR: [.0, -.40, .92], hR: [.0, -.50, .86], aL: [.60, -.70, -.30], fL: [.40, .10, .90], hL: CUP }],
      [.25, { spine: [4, 0, 0], chest: [4, -6, 0], eye: [6, 0, 0], aR: [.70, .10, .60], fR: [.30, .50, .80], hR: [.40, .80, .10], aL: [.70, -.50, .50], fL: [.40, .20, .88] }],
      [.36, { spine: [8, 0, 0], chest: [10, 8, 0], eye: [-4, 0, 0], aR: [.50, -.30, .80], fR: [.14, .90, .40], hR: [.24, .34, -.90], aL: [.54, -.76, -.36], fL: [.24, -.62, -.74], hL: [.1, .3, -.95] }],
      [.48, { spine: [18, 0, 0], chest: [20, 12, 0], eye: [6, 0, 0], aR: [.46, -.36, .80], fR: [.10, .92, .36], hR: [.20, .24, -.95], aL: [.50, -.76, -.42], fL: [.20, -.60, -.78] }],
      [.56, { spine: [-10, -4, 0], chest: [-18, -8, 0], eye: [-22, 0, 0], aR: [.56, .20, .80], fR: [.20, .80, -.50], hR: [.24, .20, -.95], aL: [.62, -.66, -.42], fL: [.40, -.40, -.82] }],
      [.61, { spine: [-10, -4, 0], chest: [-20, -8, 0], eye: [-24, 0, 0] }],
      [.71, { spine: [26, 0, 0], chest: [30, 18, 0], eye: [10, 0, 0], aR: [.44, -.30, .84], fR: [.10, .94, .30], hR: [.20, .20, -.96], aL: [.50, -.72, -.48], fL: [.20, -.56, -.80] }],
      [.78, { spine: [10, 2, 0], chest: [12, 4, 0], eye: [-44, -50, 0], aR: [.34, .60, .72], fR: [.20, .56, .80], hR: [.10, .66, .74], aL: [.86, .20, -.46], fL: [.70, .50, -.50], hL: CUP }, 'l'],
      [.88, { spine: [12, 0, 0], chest: [14, 0, 0], eye: [-50, -60, 0], aR: [.30, .34, .89], fR: [.14, .30, .94], hR: [.06, .60, .80], aL: [.80, .50, -.30], fL: [.60, .74, -.24] }, 'o'],
      [1.02, { spine: [8, -8, 0], chest: [6, -16, 0], eye: [-36, -84, 0], aR: [.40, -.40, .82], fR: [.10, .10, .99], hR: [.04, .80, .60], aL: [.76, -.20, .50], fL: [.50, .30, .80], hL: CUP }],
      [1.24, { spine: [2, -12, 0], chest: [2, -20, 0], eye: [-20, -60, 0], aR: [.60, -.76, .30], fR: [.30, .0, .95], hR: [.24, .36, .90], aL: [.66, -.70, .20] }],
      [1.42, { spine: [0, -2, 0], chest: [0, -4, 0], eye: [-10, -14, 0] }],
      [1.70, { spine: O3, chest: O3, eye: O3, aR: NE.aR, fR: NE.fR, hR: NE.hR, aL: NE.aL, fL: NE.fL, hL: NE.hL }]],
    { parts: [HAUL], full: true, fade: .08, out: .16 }),
  },
};
