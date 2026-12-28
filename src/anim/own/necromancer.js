import { O3, act, bent, deed, poise, rec, tip , cast, warded } from './kit.js'; import WARD from './necromancer_ward.js';
import { facing } from './face.js';
import { made, line } from './made.js';
import { BONE, KN, P } from '../motion.js';
import { qEuler, qMul } from '../../core/math.js';
import { borne } from './borne.js';

// necromancer: a comma in a coat: the neck comes first, elbows in, feet together, the skull always near his mouth. Nothing about him is quick except the last inch of the wand
const NE = bent(40, { aR: [.46, -.84, -.28], fR: [.10, .04, .99], hR: [.0, .16, .98], aL: [.80, -.58, .14], fL: [.76, .60, .24], hL: [0, .5, .8] }), old = deed(NE, 40);
const ST = { ...NE, hips: [8, -12, 0], spine: [14, -2, 0], chest: [18, -2, 0], neck: [10, 4, 0], head: [-66, 8, 5], kL: [-.04, 0, .08], kR: [-.01, 0, -.06], root: [-.02, -.12, -.05] }, ne = facing(ST), CUP = [0, .5, .8];
/** The same over a recording that carries hips and feet: only what is written here goes over it, and nothing is brought home but by the recording. */
/** The feet as he stands, and the way home of what was written over a recording. */
const FEET = { root: ST.root, kL: ST.kL, kR: ST.kR }, HOME = (...c) => Object.fromEntries(c.map((k) => [k, ST[k]]));
const _0 = [0, 0], LINE = [[0, .0], [.10, .08], [.27, .37], [.38, .60], [.50, .90], [.62, 1.60], [.80, 2.30]];
/** A recording of his own with his own back put into it: hips, spine, chest, neck and head are bent and turned by so many degrees more [bend, turn], the arms go round with the breast but not down with it. at: [[second, [hips, spine, chest, neck, head, arms]]...] */
const HUNCH = (mo, dur, when, at) => { const Q = new Float64Array(8), F = [0, 1, 2, 3, 4, 5].map((i) => [0, 1].map((c) => line(at.map(([t, v]) => [t, v[i][c]])))), W = [BONE.hips, BONE.spine, BONE.chest, BONE.neck, BONE.head]; return made(mo, dur, line(when), (o, t) => { for (let k = 0; k < 13; k++) { const i = W.indexOf(k), f = F[i < 0 ? 5 : i]; qEuler(Q, 0, f[0](t), f[1](t), 0); qMul(Q, 4, Q, 0, o, k * 4); for (let c = 0; c < 4; c++) o[k * 4 + c] = Q[4 + c]; } }); };
// How he hauls: with his side to it and his face away, as men on a towpath do. Where the hips are, how far they lean and which way they look (112 is a little more than a quarter round, to his left), and for each foot where it stands, which way the toes point, how far the heel is up and how high the knee looks; all in leg lengths and degrees
const HAUL = (() => {
  const Q = new Float64Array(12), T = (...k) => k[0][1].map((_, c) => line(k.map(([t, v]) => [t, v[c]]))), at = (f, t) => f.map((g) => g(t));
  const HIPS = T([0, [-.02, 1.05, -.05]], [.12, [-.02, .92, .08]], [.24, [-.05, .98, -.02]], [.36, [-.12, .84, .02]], [.48, [-.04, .74, -.04]], [.56, [-.24, .99, .06]], [.61, [-.25, 1.0, .06]], [.71, [.06, .62, -.08]], [.78, [.18, .90, -.16]], [.90, [.22, .85, -.18]], [1.04, [.10, .76, -.12]], [1.16, [.04, .80, -.08]], [1.42, [.0, .98, -.06]], [1.62, [-.02, 1.05, -.05]], [1.8, [-.02, 1.05, -.05]]);
  const TURN = T([0, [8, -12]], [.12, [22, -30]], [.24, [10, 50]], [.36, [34, 104]], [.48, [44, 110]], [.56, [8, 100]], [.61, [8, 100]], [.71, [58, 112]], [.78, [28, 112]], [.90, [30, 114]], [1.04, [28, 108]], [1.16, [22, 92]], [1.42, [10, 8]], [1.62, [8, -12]], [1.8, [8, -12]]);
  const L = T([0, [.08, .10, .08, 0, 0]], [.18, [.08, .10, .08, 0, 0]], [.34, [.08, .10, .06, 114, 0]], [.54, [.08, .10, .06, 114, 0]], [.61, [.15, .24, -.04, 114, -14]], [.68, [.24, .10, -.16, 116, 0]], [.74, [.24, .10, -.16, 116, 0]], [.80, [.34, .10, -.23, 118, 0]], [1.12, [.34, .10, -.23, 118, 0]], [1.23, [.24, .24, -.02, 60, 20]], [1.34, [.08, .10, .08, 0, 0]], [1.8, [.08, .10, .08, 0, 0]]);
  const R = T([0, [-.09, .10, -.11, -10, 0, .3]], [.14, [-.09, .10, -.11, -10, 0, .3]], [.24, [-.30, .24, .02, 50, 20, .3]], [.34, [-.48, .17, .17, 104, 32, .3]], [.48, [-.48, .17, .17, 104, 34, .3]], [.56, [-.60, .13, .23, 100, 14, .3]], [.61, [-.60, .13, .23, 100, 14, .3]], [.71, [-.54, .20, .21, 108, 44, .3]], [.78, [-.44, .50, .10, 112, 80, -.5]], [.88, [-.44, .78, .02, 114, 104, -1.2]], [1.00, [-.30, .28, .05, 106, 72, -.2]], [1.06, [-.26, .17, .04, 100, 40, .3]], [1.18, [-.24, .13, .04, 90, 18, .3]], [1.30, [-.22, .10, .04, 80, 0, .3]], [1.40, [-.15, .20, -.04, 36, 12, .3]], [1.50, [-.09, .10, -.11, -10, 0, .3]], [1.8, [-.09, .10, -.11, -10, 0, .3]]);
  const foot = (o, q, [x, y, z, yaw, tip, up = .3]) => { const i = P + 3 + q * 3, k = KN + q * 3, f = (q ? BONE.footR : BONE.footL) * 4, a = yaw * Math.PI / 180; o[i] = x; o[i + 1] = y; o[i + 2] = z; o[k] = Math.sin(a) * .95; o[k + 1] = up; o[k + 2] = Math.cos(a) * .95; qEuler(Q, 0, 0, yaw, 0); qEuler(Q, 4, tip, 0, 0); qMul(Q, 8, Q, 0, Q, 4); for (let c = 0; c < 4; c++) o[f + c] = Q[8 + c]; };
  return made('dead/idle', 1.76, (t) => t, (o, t, b) => { const [p, y] = at(TURN, t), h = at(HIPS, t); b.turn(o, [p, 0, 0]); b.turn(o, [0, y, 0]); for (let c = 0; c < 3; c++) o[P + c] = h[c]; foot(o, 0, at(L, t)); foot(o, 1, at(R, t)); });
})();
// how he stands, his right arm by the floor, the left one, with the skull, by his breast, which looks 15 degrees to his right (borne.js)
const nn = borne({ yaw: -15.5, aR: [.30, -.95, -.05], fR: [.36, -.65, .67], hR: [.38, -.11, .92], aL: [.04, -.91, .40], fL: [.45, .47, .76], hL: [0, 1, .05] });
// The recorded legs stay on their spot; his go somewhere: a boot, or both, and the hips over it set out at a, are there at b, still there at c, home at d; in leg lengths, as in the stance
const paces = (a, b, c, d, to) => { const at = (P) => Object.fromEntries(['kL', 'kR', 'root'].map((k) => [k, P[k] || ST[k]])); return [[a, at(ST)], [b, at(to)], [c, at(to)], [d, at(ST)]]; };
export default warded({
  // drawn back on the far leg, head aslant like a crow over something that still moves
  poise: poise(8.8, { root: [.20, -.02, -.08], hips: [0, 7, 9], spine: [3, -5, -5], chest: [3, -10, -10], neck: [-7, 4, 4], head: [-9, 7, 13], kR: [.05, 0, .08], aR: [.34, -.30, .89], fR: [.22, -.18, .96], hR: [.08, .16, .98] }, { root: [.10, 0, -.03], hips: [0, 4, 6], chest: [4, -6, -5], head: [-5, -6, 3] }, null, .36),
  stance: ST,
  runPose: { ...bent(44, { aR: [.36, -.80, -.48], fR: [.06, -.06, .99], hR: [0, .10, .99], aL: [.60, -.76, .30], fL: [.30, .06, .95] }), neck: [6, 0, 0] },
  // a creep: short steps on bent knees, the soles hardly leave the floor, the neck goes ahead and nods as a heron's does, the shoulders roll slowly over it
  gait: { step: .92, leap: .95, carry: { L: [5, 8], R: [8, 10], turn: [11, 9], nod: [3, 2], hand: .8 }, walk: 1.5, runAt: 4.2, lean: 8, runLean: 14, twist: .35, bob: 1.7, weave: .04, armSwing: .06, crouch: .10, breath: 1.2 },
  moves: { ward: true, idle: ['dead/idle', 'magic/idle3'], walk: { f: 'dead/run', b: 'axe/unarmed-walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.8, .8, .3], spine: [.8, .9, .7], chest: [.8, .9, .7], neck: [.8, .9, .8], head: [.6, .8, .7], root: [.9, .45, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: [.9, .95, .9], right: [.9, .95, .8] }, add: {}, track: { walk: .080 }, rest: .7 },
  clips: {
    // the wand is drawn back slowly, low and past the hip, the skull held out for them to look at; then it is simply in them: shoulder, elbow, wrist and wand one line, a little lower than his shoulder
    swing1: act('magic/1h-cast-spell1', [[0, .12], [.17, .45], [.27, .66], [.42, .90], [.66, 1.50]], cast(.27), { out: .26, full: true, aim: [[.10, { hR: [.05, .55, .83] }], [.18, { hR: [.0, .35, .94] }], [.27, { hR: [-.02, .0, 1], aR: [.22, -.02, .97], fR: [.0, .0, 1] }], [.42, { hR: [-.02, -.03, 1], aR: [.24, -.04, .97], fR: [.0, -.02, 1] }], [.55, { hR: [.12, -.12, .99], aR: [.30, -.66, .69], fR: [.16, -.30, .94] }], [.66, { hR: null, aR: null, fR: null }]] }),
    // he folds up to the far side with the wand at his other shoulder, like a man reaching for his sword, and opens: a long step of the right boot, the whole coat goes round after the arm, and the point is drawn across them at the height of the throat and well past, the way one opens it
    swing2: nn(.58, ['axe/melee-combo-attack1', [[0, 2.6], [.10, 2.73], [.20, 2.95], [.30, 3.06], [.58, 3.3]]], cast(.20), [...paces(.03, .17, .33, .50, { kR: [-.02, 0, .82], root: [-.06, -.18, .34] }),
      [.10, { aR: [-.40, -.36, .84], fR: [-.86, .30, .40], hR: [-.50, .60, .62], aL: [.40, -.86, .30], fL: [.40, .30, .86] }],
      [.155, { aR: [.0, -.26, .96], fR: [-.40, .06, .91], hR: [-.60, .10, .79] }],
      [.20, { aR: [.26, -.20, .94], fR: [.10, -.06, .99], hR: [-.02, .02, 1], aL: [.60, -.80, .0], fL: [.62, .30, .72] }],
      [.30, { aR: [.80, -.22, .56], fR: [.80, -.08, .59], hR: [.84, -.02, .54], aL: [.66, -.74, -.10], fL: [.70, .34, .62] }],
      [.38, { aR: [.82, -.34, .46], fR: [.80, -.20, .57], hR: [.84, -.10, .54] }],
      [.50, { aR: [.44, -.88, .20], fR: [.44, -.46, .77], hR: [.44, -.06, .90], aL: [.30, -.90, .32], fL: [.50, .42, .75] }]], { full: true, out: .26, steps: [[.03, .18, 'R', .11], [.33, .50, 'R', .09, 0, 'home']] }),
    // he lifts skull and wand over them so that both may see; and then he points at the ground they stand on, with a step and the whole arm: there. The skull stays up, out at the side, and looks
    swing3: nn(.84, ['magic/2h-attack1', [[0, .48], [.20, .92], [.35, 1.16], [.50, 1.42], [.84, 2.10]]], cast(.35, .14), [...paces(.21, .36, .54, .72, { kL: [-.02, 0, .46], root: [-.01, -.20, .20] }),
      [.18, { aR: [.46, .70, .54], fR: [.16, .92, .36], hR: [.04, .96, -.28], aL: [.52, .62, .58], fL: [.20, .92, .34], hL: [0, .9, .43], bow: [-4, 0, 0] }],
      [.27, { aR: [.40, .50, .77], fR: [.12, .56, .82], hR: [.04, .50, .87], aL: [.70, .36, .62], fL: [.36, .82, .44], bow: [0, 0, 0] }],
      [.36, { aR: [.30, -.34, .89], fR: [.06, -.46, .89], hR: [-.02, -.64, .77], aL: [.90, -.10, .42], fL: [.62, .66, .42], hL: [.10, .92, .38], bow: [10, 0, 0], eye: [6, 0, 0] }],
      [.54, { aR: [.30, -.38, .88], fR: [.06, -.50, .86], hR: [-.02, -.68, .73], aL: [.90, -.14, .40], fL: [.62, .66, .42], bow: [10, 0, 0], eye: [6, 0, 0] }],
      [.72, { aR: [.34, -.90, .26], fR: [.20, -.50, .84], hR: [.24, -.24, .94], aL: [.50, -.80, .32], fL: [.52, .52, .67], hL: [0, 1, .05], bow: [0, 0, 0], eye: [0, 0, 0] }]], { full: true, out: .28, steps: [[.21, .36, 'L', .11], [.54, .71, 'L', .08, 0, 'home']] }),
    // only the inch: the hand is drawn back beside his cheek, the body does not know of it yet, and then the wrist has said it; the arm is never straight: the hand stops at the height of his shoulder, the wand lies flat towards them, and the skull is held at the breast
    swing4: act('necromancer/attack-flick', [[0, 0], [.55, 1]], [[.11, 'whoosh'], [.18, 'cast']], { fade: .08, home: .40, out: .24, steps: [[.03, .15, 'R', .06], [.38, .53, 'R', .05, 0, 'home']], parts: [HUNCH('necromancer/attack-flick', .56, [[0, .37], [.115, .55], [.175, .70], [.25, .80], [.36, .92], [.56, 1.05]], [
      [0, [[8, -30], [20, -34], [32, -38], [38, -22], [-14, -10], [6, -36]]], [.11, [[6, -32], [18, -38], [28, -44], [34, -22], [-16, -8], [0, -40]]], [.18, [[10, -16], [24, -14], [38, -10], [44, -12], [-12, -10], [14, -14]]], [.26, [[10, -14], [24, -12], [38, -8], [44, -12], [-12, -10], [16, -10]]], [.56, [[8, -26], [20, -28], [34, -32], [40, -20], [-14, -10], [8, -30]]]])], keys: [
      [.11, { ...FEET, root: [-.02, -.12, -.07], kR: [.02, 0, .04], aL: tip(30, [.40, -.90, .10]), fL: tip(30, [-.40, .20, .89]), hL: tip(30, CUP), hR: tip(30, [.34, .80, -.50]) }],
      [.145, { hR: tip(34, [.16, .84, .52]) }, 'i'], rec(.12, 'aR', 'fR'),
      [.18, { root: [.0, -.17, .10], kR: [.03, 0, .22], aR: [.84, .10, .53], fR: [-.13, .84, .53], hR: [.0, .34, .94] }, 'l'],
      [.26, { root: [.0, -.18, .11], aR: [.84, .10, .53], fR: [-.13, .84, .53], hR: [.0, .40, .92] }],
      [.38, { root: [-.01, -.15, .04], aL: tip(36, [.44, -.88, .10]), fL: tip(36, [-.30, .24, .92]), aR: [.78, -.12, .61], fR: [-.04, .68, .73], hR: [.0, .60, .80] }],
      [.55, { ...HOME('root', 'kL', 'kR', 'aR', 'fR', 'aL', 'fL', 'hL', 'hR') }]] }),
    // over the grave: one step in, and the wand is held out high over them with its point hanging straight down, as one lets a line into a well, and he bends over it to see; and then he draws it up, once, from the elbow, with his whole back: come. The skull goes to his breast
    swing5: act('necromancer/attack-over-the-grave', LINE, [[.14, 'whoosh'], [.27, 'cast']], { fade: .09, home: .58, out: .26, steps: [[.07, .22, 'L', .07], [.60, .76, 'L', .05, 0, 'home']], parts: [HUNCH('necromancer/attack-over-the-grave', .80, LINE, [
      [0, [_0, _0, _0, _0, _0, _0]], [.12, [[-2, -6], [-4, -8], [-6, -10], _0, _0, [0, -10]]], [.26, [[4, 6], [10, 8], [14, 10], [8, 0], _0, [0, 6]]], [.36, [[5, 6], [13, 8], [18, 10], [10, 0], _0, [0, 6]]], [.50, [[-4, -4], [-6, -6], [-10, -8], [-4, 0], _0, [0, -6]]], [.58, [[-3, -4], [-5, -6], [-8, -8], [-4, 0], _0, [0, -6]]], [.80, [_0, _0, _0, _0, _0, _0]]])], keys: [
      [.12, { ...FEET, root: [-.02, -.13, -.10], neck: [0, 8, 0], head: [-34, 14, 4], hL: tip(27, CUP), hR: tip(27, [.20, .50, .84]) }],
      rec(.13, 'aR', 'fR', 'aL', 'fL'),
      [.26, { root: [.01, -.13, .22], kL: [.0, 0, .42], kR: [.0, .04, -.05], neck: [-2, -6, 0], head: [-38, -10, 0], aR: [.20, .42, .88], fR: [.0, .80, .60], hR: [-.06, -.50, .86], aL: [.40, -.60, .69], fL: [.10, .20, .97] }, 'l'],
      [.36, { root: [.01, -.18, .24], head: [-40, -10, 0], hR: [-.06, -.62, .78] }, 'o'],
      [.50, { root: [-.01, -.03, .13], kL: [.0, .05, .40], kR: [.0, 0, -.05], neck: [-2, -6, 0], head: [-30, -14, 8], aR: [.80, .10, .58], fR: [-.20, .84, .50], hR: [-.30, .80, .52], aL: [.30, -.80, .52], fL: [-.50, .30, .81] }, 'o'],
      [.58, { root: [-.01, -.04, .12], head: [-32, -14, 10], hR: [-.28, .86, .42] }],
      [.80, { ...HOME('root', 'kL', 'kR', 'neck', 'head', 'aR', 'fR', 'aL', 'fL', 'hL', 'hR') }]] }),
    // from the floor up: he dips the wand to them, hooks it under, and lifts
    cast: nn(.76, 'scoop', [[.16, 'whoosh'], [.31, 'cast']], [
      [.18, { aR: [.30, -.86, .42], fR: [.04, -.84, .54], hR: [-.02, -.62, .78], aL: [-.18, -.70, -.69], fL: [.97, .20, -.15], hL: [.82, .53, .22] }],
      [.26, { aR: [.40, -.50, .77], fR: [.10, -.10, .99], hR: [.06, .16, .99], aL: [.70, -.70, .10] }],
      [.32, { aR: [.44, .40, .80], fR: [.14, .90, .42], hR: [.06, .96, .28], aL: [.61, -.50, .62], fL: [.18, .60, .78] }],
      [.47, { aR: [.58, .70, .42], fR: [.26, .96, .06], hR: [.16, .96, -.22], aL: [.53, -.40, .75], fL: [.11, .70, .71] }],
      [.61, { aR: [.50, -.46, .73], fR: [.10, .50, .86], hR: [.04, .60, .80], aL: [.69, -.70, .17], fL: [.63, .20, .75] }]]),
    // from below, past the knee, as one throws a bone to a dog: the arm hangs and swings, the hand opens upwards at the end of it, and the wand never leaves his fingers
    throw: nn(.52, 'spear', [[.08, 'whoosh'], [.2, 'throw']], [
      [.10, { aR: [.52, -.60, -.60], fR: [.32, -.76, -.56], hR: [.28, -.70, -.66], aL: [.90, -.40, -.18], fL: [.96, .24, .12], hL: [.83, .53, .15] }],
      [.17, { aR: [.30, -.95, .10], fR: [.14, -.94, .30], hR: [.10, -.90, .42], aL: [.74, -.61, .30] }],
      [.21, { aR: [.20, -.20, .96], fR: [.04, .10, .99], hR: [0, .30, .95], aL: [.80, -.60, -.04], fL: [.01, .20, .98] }],
      [.27, { aR: [.34, .72, .60], fR: [.16, .96, .24], hR: [.10, .96, -.26] }],
      [.33, { aR: [.38, .72, .58] }],
      [.43, { aR: [.42, -.36, .83], fR: [.06, .50, .86], hR: [0, .66, .75], aL: [.62, -.72, .31], fL: [.44, .10, .89] }]]),
    // he is folded like a letter: the belly goes, the breast comes down upon the skull and keeps it, the elbow goes up; and then he stands there on the wand like an old man on his stick, and looks up to see who it was
    hurt4: act('necromancer/impact-fold', [[0, 1.03], [.06, 1.14], [.15, 1.50], [.30, 1.80], [.46, 2.30], [.70, 3.10]], [], { fade: .05, home: .50, out: .30, steps: [[.02, .13, 'R', .07], [.48, .64, 'R', .06, 0, 'home']], keys: [
      [.05, { root: [.0, -.20, -.16], kL: ST.kL, kR: [.03, 0, -.16], neck: [-8, 0, 0], head: [-34, 0, 0], hL: tip(50, CUP), hR: tip(50, [.60, -.10, .80]) }, 'o'],
      [.15, { root: [.01, -.34, -.18], kR: [.05, 0, -.26], neck: [-10, 0, 0], head: [-36, -6, -8], hR: tip(56, [.70, -.40, .60]) }, 'o'],
      rec(.17, 'aR', 'fR'),
      [.27, { root: [.02, -.42, -.16], neck: [-14, 0, 0], head: [-46, -8, -10], aR: [.46, -.24, .86], fR: [.35, -.09, .93], hR: [.19, -.36, .91] }],
      [.33, { aR: [.46, -.25, .85], fR: [.35, -.10, .93], hR: [.20, -.37, .91] }],
      [.42, { root: [.02, -.40, -.13], neck: [-14, 2, 0], head: [-54, 4, 10], aR: [.50, -.29, .82], fR: [.39, -.15, .91], hR: [.30, -.41, .86] }],
      [.48, { root: [.01, -.36, -.11], aR: [.49, -.34, .80], fR: [.38, -.21, .90], hR: [.36, -.45, .82] }],
      [.56, { root: [.0, -.20, -.08], neck: [0, 2, 0], head: [-58, 4, 6], aR: tip(44, [.60, -.76, .24]), fR: tip(44, [.16, -.40, .90]), hR: tip(44, [.16, -.20, .97]) }],
      [.70, { ...HOME('root', 'kL', 'kR', 'neck', 'head', 'aR', 'fR', 'hL', 'hR') }]] }),
    // what he drinks he drinks out of the skull: it is lifted over his upturned face and tipped
    drink: nn(.92, 'aria', [[.36, 'cast']], [
      [.15, { aR: [.40, -.86, .30], fR: [-.10, -.10, .99], hR: [-.10, 0, .99], aL: [.39, -.40, .83], fL: [-.39, .50, .77], hL: [-.06, .53, .85] }],
      [.34, { aR: [.60, -.78, -.18], fR: [.30, -.40, .87], hR: [.26, -.30, .92], aL: [.48, .46, .75], fL: [-.38, .70, .60], hL: [-.43, .50, .75] }],
      [.62, { aL: [.43, .54, .72], fL: [-.43, .74, .51], hL: [-.57, .31, .76] }]]),
    // no voice left: he folds his arms over his breast like the dead, and then the neck shoots out of the collar with the mouth open, and both hands are flung out low to his sides, palms and wand towards them
    roar: nn(1, 'drop', [[.2, 'roar'], [.28, 'cast']], [
      [.15, { aR: [.34, -.84, .42], fR: [-.40, .10, .91], hR: [-.20, .90, .39], aL: [.30, -.72, .62], fL: [-.20, .60, .77], hL: [0, 1, .1] }],
      [.28, { aR: [.70, -.66, .26], fR: [.66, -.24, .71], hR: [.50, -.14, .85], aL: [.74, -.62, .26], fL: [.76, .06, .65], hL: [.20, .96, .20] }],
      [.60, { aR: [.76, -.58, .30], fR: [.70, -.14, .70], hR: [.54, -.02, .84], aL: [.80, -.54, .26], fL: [.80, .14, .58] }]], { open: true }),
    // the skull hoisted over everything at the end of the arm, on his toes; the wand points down at the ground it is to come out of
    raise: nn(.88, 'rise', [[.14, 'whoosh'], [.36, 'cast']], [
      [.17, { aR: [.50, -.70, .50], fR: [.10, 0, .99], hR: [0, .20, .98], aL: [.45, -.86, .22], fL: [-.30, -.40, .87], hL: [-.36, .53, .77] }],
      [.27, { aR: [.70, -.70, .10], aL: [.64, .20, .74], fL: [.29, .60, .74] }],
      [.37, { aR: [.74, -.66, -.12], fR: [.50, -.86, .10], hR: [.36, -.93, .06], aL: [.39, .92, .04], fL: [.14, .98, .14] }],
      [.62, { aR: [.80, -.58, -.16], hR: [.30, -.95, 0], aL: [.31, .95, -.02] }]]),
    // the wand is stabbed at the ground from over his head with a step, and he leans on it with all he weighs, which is little; the skull is held out at the end of the other arm, to watch
    slam: nn(.86, 'fell', [[.16, 'whoosh'], [.33, 'hit']], [...paces(.18, .33, .54, .72, { kR: [.02, 0, .70], root: [.02, -.22, .26] }),
      [.19, { aR: [.36, .90, .24], fR: [-.06, .90, .43], hR: [0, -.30, .95], aL: [.92, -.30, .24], fL: [.72, .50, .48], hL: [.50, .53, .68] }],
      [.27, { aR: [.32, .10, .94], fR: [-.02, -.30, .95], hR: [0, -.80, .60] }],
      [.34, { aR: [.20, -.58, .79], fR: [0, -.80, .60], hR: [0, -.97, .24], aL: [.90, -.36, .24], fL: [.66, .44, .61], hL: [.20, .90, .39] }],
      [.52, { aL: [.92, -.34, .18] }],
      [.68, { aR: [.34, -.86, .38], fR: [0, -.40, .92], hR: [0, -.30, .95], aL: [.78, -.53, .34], fL: [.50, .20, .84] }]], { steps: [[.18, .33, 'R', .11], [.54, .72, 'R', .09, 0, 'home']] }),
    // the skull shoved into their faces from the shoulder with his whole weight behind it, the wand drawn out of it past his hip like a thread
    push: nn(.58, 'hold', [[.09, 'whoosh'], [.2, 'cast']], [
      [.11, { aR: [.36, -.80, .48], fR: [-.10, .10, .99], hR: [-.30, .30, .90], aL: [.40, -.88, -.24], fL: [.10, .44, .89], hL: [0, .98, .20] }],
      [.20, { aR: [.56, -.80, -.20], fR: [.40, -.40, .82], hR: [.20, -.16, .97], aL: [.14, -.12, .98], fL: [0, .14, .99], hL: [0, .98, .20] }],
      [.33, { aR: [.58, -.78, -.24], fR: [.42, -.42, .80], hR: [.20, -.14, .97], aL: [.12, -.04, .99], fL: [0, .10, .99] }]]),
    // let them hit that: the skull is held out into the blow on a stiff arm, the wand laid across behind it, and he looks past it
    guard: nn(.41, ['magic/block-react-large', [[0, .04], [.41, .70]]], [], [
      [.06, { aR: [.42, -.60, .68], fR: [-.44, .50, .75], hR: [-.70, .70, .10], aL: [.14, -.26, .95], fL: [-.06, .30, .95] }],
      [.30, { aR: [.42, -.66, .62], fR: [-.42, .46, .78], hR: [-.68, .72, .10], aL: [.16, -.36, .92], fL: [-.04, .26, .96] }]], { fade: .05, out: .30 }),
    // he lifts the skull up on the palm before his breast, looks it in the eye, tells it something, and listens; and he bows to it, from the neck and no lower. The wand hangs at his side meanwhile
    pray: nn(2.5, ['axe/unarmed-idle-looking1', [[0, 6.0], [.95, 7.0], [2.5, 8.6]]], [[.95, 'cast']], [
      [.50, { aL: [.38, -.74, .55], fL: [.0, .34, .94], hL: CUP, aR: [.34, -.93, .10], fR: [.16, -.80, .58], hR: [.10, -.50, .86], bow: [-3, 0, 0], eye: [4, 0, 0] }], [.95, { aL: [.34, -.62, .71], fL: [-.06, .40, .91], hL: CUP, bow: [2, 4, 0], eye: [16, 6, 0] }], [1.35, { aL: [.34, -.70, .63], fL: [-.06, .34, .94], bow: [8, 4, 0], eye: [32, 6, 0] }], [1.70, { aL: [.34, -.62, .71], fL: [-.06, .40, .91], bow: [3, 4, 0], eye: [14, 6, 10] }], [2.10, { aL: [.44, -.76, .48], fL: [.10, .36, .93], bow: [0, 0, 0], eye: [0, 0, 0] }]], { fade: .2, out: .4 }),
    // he comes up as something is pulled up out of a grave: by the neck, the rest of him follows
    wake: ne(2.7, [], [
      [0, { hips: [22, 0, 0], spine: [24, 0, 0], chest: [28, 4, 0], neck: [18, 0, 0], head: [33, 0, 6], root: [0, -.62, -.10], kL: [.03, .06, -.24], kR: [.03, .06, -.20], aL: [.30, -.80, .52], fL: [-.40, -.30, .87], hL: CUP, aR: [.40, -.80, .44], fR: [-.50, -.50, .70], hR: [-.60, -.30, .74] }],
      [.6, { hips: [22, 0, 0], spine: [24, 0, 0], chest: [28, 4, 0], neck: [-12, 0, 0], head: [-7, 0, 0], root: [0, -.62, -.10] }],
      [1.15, { hips: [4, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: [-8, 10, 0], head: [-3, 20, 8], root: [0, -.56, .02], kL: [.02, .06, -.20], kR: [.03, .07, -.28], aL: [.40, -.80, .44], fL: [-.10, .20, .97], aR: [.44, -.88, .10], fR: [-.10, -.40, .91] }],
      [1.65, { hips: [10, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: [2, -6, 0], head: [-1, -16, 0], root: [0, -.40, .08], kL: [.02, 0, .26], kR: [.02, .10, -.34], aR: [.40, -.70, .59], fR: [.0, -.80, .60], hR: [0, -.80, .60] }],
      [2.2, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: [6, 0, 0], head: [3, 8, 0], root: [0, -.12, .04], kL: [.01, .02, .12], kR: [.01, .04, -.12], aR: [.36, -.90, .20], fR: [-.06, -.20, .98], hR: [0, 0, 1] }]], { full: true, out: .5 }),
    // knees, heels, forehead: he folds up over what he carries, and before the forehead is quite down he tips over on the side of the wand, and his legs slide out behind him; the wand rolls out of the hand to his right, the skull stays before his knees
    die: old(2.1, [[1.18, 'fall']], [
      [.03, { hips: O3, spine: O3, chest: O3, neck: O3, head: O3, root: [0, -.05, 0], aL: [.66, -.73, .16], fL: [.54, .42, .73], hL: [0, .5, .8], aR: [.46, -.84, -.28], fR: [.10, .04, .99], hR: [.0, .16, .98] }],
      [.26, { hips: [8, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], neck: [10, 0, 0], head: [16, 0, 0], root: [0, -.18, -.04], kL: O3, kR: O3, aL: [.30, -.94, .10], fL: [-.50, .0, .86], hL: [0, .5, .8], aR: [.10, -.80, .60], fR: [-.90, .20, .40], hR: [-.50, .80, .30] }],
      [.50, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [25, 0, 0], root: [0, -.48, .06], kL: [.01, .05, -.32], kR: [.02, .05, -.26] }, 'i'],
      [.66, { hips: [-4, 0, 0], spine: [6, 0, 0], chest: [10, 0, 0], root: [0, -.58, .10], kL: [.02, .06, -.34], kR: [.03, .06, -.28], aR: [.34, -.84, .42], fR: [-.10, -.10, .98], hR: [.30, .30, .90] }],
      [.92, { hips: [26, 0, 4], spine: [24, 0, 0], chest: [28, 0, 0], neck: [18, 0, 0], head: [30, 0, 0], root: [-.02, -.76, -.18], kL: [.03, .06, -.34], kR: [.02, .06, -.30], aR: [.56, -.70, .44], fR: [.30, -.40, .86], hR: [.74, .0, .66] }],
      [1.22, { hips: [22, 0, 78], spine: [14, 0, 5], chest: [18, 0, 5], neck: [14, 0, 8], head: [22, 0, 10], root: [-.24, -.96, -.12], kL: [.30, .10, -.34], kR: [-.50, .05, -.44], aR: [.40, -.40, .80], fR: [-.50, -.40, .76] }, 'i'],
      [1.50, { hips: [18, 0, 94], spine: [10, 0, 3], chest: [14, 0, 3], root: [-.26, -.98, -.12], kL: [.36, .06, -.28], kR: [-.58, .03, -.46] }, 'o']], { fade: .12, hold: true, full: true }),
    // a crow goes up: both arms are thrown out behind him like the bad wings they are, the knees hang, the neck looks for the place; he comes down on both boots, the knees give once, the wand before his feet, and he folds the wings away
    leap: ne(.98, [[.12, 'jump'], [.60, 'hit']], [
      [.10, { hips: [14, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], root: [0, -.36, -.04], kL: [.05, 0, .06], kR: [.06, 0, -.08], aR: [.60, -.60, -.52], fR: [.40, -.60, -.70], hR: [.40, -.30, -.86], aL: [.60, -.60, -.52], fL: [.40, -.40, .82], hL: CUP }],
      [.24, { hips: [2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], eye: [10, 0, 0], root: [0, .08, .04], kL: [.06, .18, -.30], kR: [.07, .26, -.42], aR: [.92, .30, -.20], fR: [.84, .40, -.36], hR: [.80, .30, -.52], aL: [.92, .30, -.10], fL: [.80, .50, .30] }],
      [.40, { hips: [16, 0, 0], spine: [6, 0, 0], chest: [4, 0, 0], eye: [26, 0, 0], root: [0, .10, .04], kL: [.10, .52, .16], kR: [.10, .46, .0], aR: [.96, .10, -.20], fR: [.90, -.10, -.40], hR: [.84, -.30, -.44], aL: [.96, .16, .0], fL: [.86, .30, .40] }],
      [.54, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [2, 0, 0], eye: [28, 0, 0], root: [0, .02, .04], kL: [.10, .16, .16], kR: [.10, .20, -.04], aR: [.70, .50, .50], fR: [.40, .60, .69], hR: [.20, .20, .95], aL: [.90, .30, .30] }, 'l'],
      [.62, { hips: [18, 0, 0], spine: [16, 0, 0], chest: [18, 0, 0], eye: [14, 0, 0], root: [0, -.40, .06], kL: [.14, 0, .14], kR: [.14, 0, -.02], aR: [.30, -.70, .64], fR: [-.10, -.60, .79], hR: [-.06, -.80, .60], aL: [.80, -.30, .50], fL: [.50, .40, .76] }, 'l'],
      [.75, { hips: [18, 0, 0], spine: [18, 0, 0], chest: [22, 0, 0], eye: [4, 0, 0], root: [0, -.34, .06], aR: [.40, -.76, .50], aL: [.66, -.64, .40], fL: [.10, .20, .97] }, 'o'],
      [.87, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [6, 0, 0], eye: [2, 0, 0], root: [0, -.20, .03], kL: [.05, .04, .10], kR: [.05, .03, -.08], aR: [.44, -.84, .30], fR: [.0, -.20, .98], hR: [-.02, .0, .99], aL: [.60, -.74, .30], fL: [.24, .10, .96] }]], { full: true, out: .44 }),
    // the neck is already there and the legs run after it, long and thin, coat and all; the wand low before him, the skull shut to his ribs
    dash: nn(.40, ['magic/sprint-forward', [[0, .02], [.40, .56]]], [[.02, 'whoosh']], [
      [.08, { aR: [.40, -.88, .24], fR: [.20, -.24, .95], hR: [.10, -.10, .99], aL: [.24, -.94, .22], fL: [-.40, .40, .82] }],
      [.30, { aR: [.40, -.88, .24], fR: [.20, -.24, .95], hR: [.10, -.10, .99], aL: [.24, -.94, .22], fL: [-.40, .40, .82] }]], { fade: .05, full: true, back: .5 }),
    // he is not made for turning: hunched round the skull he goes about like a rusty weathercock, the wand out and low, then the skull out and high, then the wand again
    whirl: Object.assign(ne(.74, [], [
      [.01, { hips: [4, 0, -6], spine: [2, 6, -4], chest: [2, 10, -6], eye: [10, 26, 0], root: [-.03, -.20, 0], kL: [.09, .20, -.10], kR: [.11, 0, .12], aR: [.90, -.44, .0], fR: [.94, -.30, .06], hR: [.95, -.24, -.06], aL: [.80, .30, .50], fL: [.60, .70, .36], hL: CUP }],
      [.19, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [6, 14, 0], eye: [16, 30, 0], root: [0, -.32, 0], kL: [.12, .04, -.10], kR: [.12, .08, .10], aR: [.96, -.10, .10], fR: [.96, .0, .10], hR: [.98, .04, -.06], aL: [.60, -.60, .52], fL: [.20, .10, .97] }],
      [.37, { hips: [0, 0, 6], spine: [0, 6, 4], chest: [-2, 10, 6], eye: [6, 26, 0], root: [.03, -.14, 0], kL: [.11, 0, .12], kR: [.09, .24, -.10], aR: [.88, .40, .10], fR: [.80, .56, .10], hR: [.84, .50, -.10], aL: [.84, -.50, .20], fL: [.90, -.30, .30] }],
      [.56, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [6, 14, 0], eye: [16, 30, 0], root: [0, -.32, 0], kL: [.12, .08, .10], kR: [.12, .04, -.10], aR: [.96, -.10, .10], fR: [.96, .0, .10], hR: [.98, .04, -.06], aL: [.60, -.60, .52], fL: [.20, .10, .97] }],
      [.74, { hips: [4, 0, -6], spine: [2, 6, -4], chest: [2, 10, -6], eye: [10, 26, 0], root: [-.03, -.20, 0], kL: [.09, .20, -.10], kR: [.11, 0, .12], aR: [.90, -.44, .0], fR: [.94, -.30, .06], hR: [.95, -.24, -.06], aL: [.80, .30, .50], fL: [.60, .70, .36] }]], { hold: true, fade: .12 }), { loop: true, slide: true, hold: false }),
    // the skull itself does it: held out before him at the end of a straight arm, the mouth to them, and the wand laid to the back of it like a match to a gun; the arm grows tired and sinks, he breathes, straightens, and it is lifted again
    channel: nn(.88, ['magic/2h-attack3', [[0, 1.70], [.44, 2.24], [.88, 1.70]]], [[.1, 'cast']], [
      [0, { aR: [.46, -.76, .46], fR: [-.10, .24, .97], hR: [-.44, .30, .85], aL: [.20, -.14, .97], fL: [.02, .10, .99], bow: [-8, 0, 0], root: [0, -.10, .02] }],
      [.22, { aR: [.48, -.78, .40], fR: [-.08, .16, .98], hR: [-.40, .20, .89], aL: [.22, -.32, .92], fL: [.04, .0, 1], bow: [-3, 0, 0], root: [0, -.15, .05] }],
      [.44, { aR: [.46, -.74, .49], fR: [-.10, .28, .96], hR: [-.44, .34, .83], aL: [.20, -.08, .98], fL: [.02, .14, .99], bow: [-10, 0, 0], root: [0, -.08, 0] }],
      [.66, { aR: [.48, -.77, .42], fR: [-.08, .18, .98], hR: [-.42, .22, .88], aL: [.22, -.30, .93], fL: [.04, .02, 1], bow: [-3, 0, 0], root: [0, -.15, .05] }],
      [.88, { aR: [.46, -.76, .46], fR: [-.10, .24, .97], hR: [-.44, .30, .85], aL: [.20, -.14, .97], fL: [.02, .10, .99], bow: [-8, 0, 0], root: [0, -.10, .02] }]], { loop: true, fade: .14 }),
  },
  skills: {
    // a ring is drawn round them on the floor with the point of the wand, from his right hand all the way to his left, his hips going before it; and at the end of it he turns the key
    'Bone Prison': nn(.98, 'swing', [[.2, 'whoosh'], [.42, 'cast']], [
      [.17, { aR: [.86, -.44, .24], fR: [.70, -.64, .32], hR: [.60, -.74, .30], aL: [.74, -.56, -.38], fL: [.91, .40, .04], hL: [.85, .53, -.02] }],
      [.30, { aR: [.30, -.50, .81], fR: [.06, -.50, .86], hR: [0, -.60, .80], aL: [.77, -.36, .52], fL: [.47, .56, .69] }],
      [.42, { aR: [-.40, -.34, .85], fR: [-.80, -.30, .52], hR: [-.90, -.30, .30], aL: [.03, .10, .99], fL: [-.04, .74, .67] }],
      [.52, { fR: [-.80, .06, .60], hR: [-.76, .56, .32] }],
      [.62, { fR: [-.80, -.12, .58], hR: [-.72, -.62, .30] }],
      [.80, { aR: [.36, -.76, .54], fR: [-.10, 0, .99], hR: [-.06, .10, .99], aL: [.65, -.66, .39], fL: [.37, .24, .90] }]]),
    // the air over his head is stirred like a pot, once hard and once more out of habit; what he has stirred goes on round him without him
    'Bone Storm': nn(.94, 'sweep', [[.16, 'whoosh'], [.36, 'cast']], [
      [.13, { aR: [.16, .30, .94], fR: [-.46, .84, .28], hR: [-.90, .40, .16], aL: [.29, -.83, .48], fL: [-.68, .10, .73], hL: [-.51, .53, .67] }],
      [.23, { aR: [.60, .78, .16], fR: [.30, .95, -.10], hR: [-.10, .40, -.91] }],
      [.30, { aR: [.86, .50, .08], fR: [.66, .74, .10], hR: [.92, .34, -.20], aL: [.80, -.60, -.02], fL: [.64, .30, .71] }],
      [.37, { aR: [.60, .44, .67], fR: [.36, .66, .66], hR: [.16, .40, .90], aL: [.78, .14, .60], fL: [.55, .64, .54] }],
      [.46, { aR: [.10, .44, .89], fR: [-.40, .84, .36], hR: [-.93, .36, .10] }],
      [.58, { aR: [.62, .72, .30], fR: [.30, .95, 0], hR: [.10, .60, -.79], aL: [.99, 0, .14], fL: [.75, .60, .27] }],
      [.70, { aR: [.80, .10, .59], fR: [.46, .70, .54], hR: [.50, .80, .34], aL: [.86, -.50, -.06], fL: [.84, .40, .37] }],
      [.83, { aR: [.54, -.66, .52], fR: [.12, .20, .97], hR: [.10, .30, .95], aL: [.72, -.70, .02], fL: [.75, .30, .59] }]]),
    // signed: the pen goes into the skull for its ink, he looks down at the paper that is not there and writes his name on it, a stroke and a longer one, sets the point under it; and looks up: now you
    'Dark Pact': nn(1.22, 'bless', [[.26, 'whoosh'], [.42, 'cast']], [
      [.17, { aR: [.54, -.56, .62], fR: [-.36, .40, .84], hR: [-.84, -.16, .52], aL: [.17, -.50, .85], fL: [-.48, .40, .78], hL: [-.27, .53, .80] }],
      [.27, { fR: [-.38, .34, .86], hR: [-.84, -.34, .42] }],
      [.42, { aR: [.10, -.44, .89], fR: [-.36, -.46, .81], hR: [-.40, -.62, .67], aL: [.85, -.50, -.18], fL: [.43, .50, .75] }],
      [.52, { aR: [.36, -.40, .84], fR: [.20, -.44, .87], hR: [.24, -.58, .78] }],
      [.60, { aR: [.18, -.30, .94], fR: [-.24, -.26, .93], hR: [-.28, -.40, .87] }],
      [.76, { aR: [.58, -.42, .70], fR: [.50, -.46, .73], hR: [.54, -.60, .59] }],
      [.86, { aR: [.36, -.16, .92], fR: [.06, .20, .98], hR: [.04, 0, 1] }],
      [.95, { aR: [.26, -.44, .86], fR: [0, -.46, .89], hR: [0, -.64, .77] }],
      [1.14, { aR: [.46, -.86, .21], fR: [.06, -.10, .99], hR: [.02, 0, 1], aL: [.67, -.73, -.10], fL: [.72, .40, .57] }]]),
    // he has it on a string: the skull is held up as high as he reaches, let go, and what hung there comes down; and then he puts his head aslant and knocks with the wand, twice: is anybody in
    'Coffin Guard': nn(1.24, 'call', [[.2, 'whoosh'], [.44, 'cast']], [
      [.22, { aR: [.63, -.77, -.10], fR: [.30, -.50, .81], hR: [.24, -.40, .88], aL: [.47, .88, -.06], fL: [.21, .97, .09], hL: [.29, .90, .33] }],
      [.40, { aL: [.40, .91, .09] }],
      [.48, { aL: [.45, .06, .89], fL: [.19, 0, .98], hL: [.01, .20, .98] }],
      [.58, { aR: [.64, -.66, -.38], fR: [.40, -.10, .91], hR: [.34, 0, .94], aL: [.27, -.70, .66], fL: [-.01, -.60, .80], hL: [-.30, .20, .93] }],
      [.75, { aR: [.32, -.10, .94], fR: [.06, .60, .80], hR: [.02, .86, .50], aL: [.63, -.74, .22], fL: [-.35, .04, .94], hL: [-.55, .53, .65] }],
      [.84, { aR: [.30, -.16, .94], fR: [.06, .20, .98], hR: [.02, 0, 1] }],
      [.91, { fR: [.06, .52, .85], hR: [.02, .70, .71] }],
      [.98, { fR: [.06, .16, .99], hR: [.02, -.06, 1] }],
      [1.07, { fR: [.06, .36, .93], hR: [.02, .40, .92] }],
      [1.16, { aR: [.43, -.80, .41], fR: [.06, .10, .99], hR: [.02, .16, .99] }]]),
    // the whip is somebody's back: he winds it up behind his shoulder, lays it over their heads and snatches the hand home, and himself a long step after it, for that is what cracks; and the skull, held out to them, says where
    'Unholy Command': nn(1, 'spear', [[.18, 'whoosh'], [.4, 'cast']], [...paces(.40, .56, .76, .92, { kR: [.02, 0, -.52], root: [.02, -.16, -.22] }),
      [.17, { aR: [.80, .46, -.38], fR: [.40, .70, -.60], hR: [.20, .20, -.96], aL: [.85, -.50, -.17], fL: [.94, .30, .15], hL: [.84, .53, .13] }],
      [.31, { aR: [.62, .50, .60], fR: [.28, .90, .34], hR: [.18, .80, -.58] }],
      [.39, { aR: [.12, -.06, .99], fR: [-.08, -.16, .98], hR: [-.12, -.30, .95] }],
      [.46, { aR: [.34, -.60, .72], fR: [-.16, .14, .98], hR: [-.26, .44, .86] }],
      [.62, { aR: [.66, -.72, -.20], fR: [.40, -.30, .87], hR: [.34, -.16, .93], aL: [.99, .16, .02], fL: [.95, .20, .22], hL: [.83, .50, .25] }],
      [.75, { aL: [.96, .22, .19] }],
      [.88, { aR: [.50, -.86, .10], fR: [.16, -.10, .98], hR: [.10, .06, .99], aL: [.73, -.66, .17], fL: [.73, .20, .65], hL: [.38, .53, .76] }]], { steps: [[.40, .56, 'R', .09], [.76, .92, 'R', .08, 0, 'home']] }),
    // kneaded, not called: he turns to the place with both arms down to it, works it round, and lifts it out from the knees with his arms full
    'Summon Golem': nn(1.16, 'scoop', [[.22, 'whoosh'], [.5, 'cast']], [
      [.17, { aR: [.20, -.80, .56], fR: [-.40, -.70, .60], hR: [-.60, -.70, .40], aL: [-.18, -.86, .47], fL: [-.79, -.60, .11], hL: [-.82, .53, .23] }],
      [.33, { aR: [.50, -.81, .30], fR: [.20, -.70, .69], hR: [.40, -.80, .44], aL: [.41, -.80, -.44], fL: [.80, -.60, -.03] }],
      [.43, { aR: [.40, -.80, .44], fR: [-.40, 0, .92], hR: [-.70, .30, .64], aL: [.53, -.80, .28], fL: [-.07, 0, 1] }],
      [.51, { aR: [.56, -.44, .70], fR: [-.20, .70, .69], hR: [-.61, .77, .20], aL: [.73, -.44, .52], fL: [0, .70, .72] }],
      [.76, { aR: [.64, -.14, .75], fR: [0, .84, .54], hR: [-.40, .91, .10], aL: [.83, -.14, .55], fL: [.15, .84, .52] }],
      [.96, { aR: [.44, -.84, .30], fR: [0, 0, 1], hR: [-.10, .20, .97], aL: [.66, -.74, .11], fL: [.48, .10, .87] }]]),
    // the price first: the point of the bone into his own breast, he jerks with it; then what is on the point is shaken out over them; and while they bleed for it he lifts the skull and drinks his share
    'Life Tap': nn(.86, 'thump', [[.12, 'whoosh'], [.36, 'cast']], [
      [.12, { aR: [.80, -.10, .60], fR: [-.50, 0, .86], hR: [-.76, -.50, -.42], aL: [.86, -.50, .03], fL: [.73, .40, .56], hL: [.46, .53, .71] }],
      [.19, { aR: [.70, -.50, .50], fR: [-.83, -.21, .52], hR: [-.56, -.50, -.66], aL: [.94, -.33, .12], fL: [.72, .64, .27] }],
      [.29, { aR: [.70, -.40, .60], fR: [-.10, .60, .79], hR: [.10, .91, .40] }],
      [.36, { aR: [.36, -.10, .93], fR: [.16, -.10, .98], hR: [.10, -.30, .95], aL: [.45, -.40, .80], fL: [-.13, .60, .79] }],
      [.48, { aR: [.70, -.66, .28], fR: [.56, -.66, .50], hR: [.44, -.76, .48], aL: [.01, -.56, .83], fL: [-.52, .82, .24], hL: [-.42, .74, .52] }],
      [.58, { aL: [.10, -.44, .89], fL: [-.49, .84, .23] }],
      [.68, { aR: [.42, -.76, .50], fR: [.04, -.14, .99], hR: [0, 0, 1], aL: [.67, -.72, .17], fL: [.34, .10, .93] }]]),
    // the sentence, and the seal on it: the skull is held out to look at them, the wand goes up behind him as high as he can reach, comes down like a stamp and the boot with it, and he leans on it until the wax is flat
    'Doom': nn(1.60, 'fell', [[.36, 'whoosh'], [.5, 'cast'], [.7, 'whoosh']], [...paces(.38, .50, 1.16, 1.40, { kR: [.02, 0, .72], root: [.02, -.20, .26] }),
      [.18, { aR: [.85, -.42, -.32], fR: [.49, .49, .73], hR: [.21, .83, .52], aL: [.97, .06, .22], fL: [.93, .24, .29], hL: [.57, .80, .19] }],
      [.38, { aR: [.70, .70, -.10], fR: [.36, .93, -.10], hR: [.20, .96, -.20], aL: [.99, .10, .08], fL: [.95, .26, .16] }],
      [.50, { aR: [.34, -.60, .72], fR: [.04, -.74, .67], hR: [0, -.98, .20], aL: [-.26, -.40, .88], fL: [-.74, .10, .66], hL: [-.77, .53, .35] }],
      [.66, { aR: [.36, -.50, .79], aL: [.57, -.30, .77] }],
      [.80, { aR: [.30, -.74, .60], fR: [0, -.80, .60], hR: [0, -.99, .10], aL: [-.55, -.11, .83], fL: [-.76, .62, .20] }],
      [1.10, { aL: [-.46, 0, .89] }],
      [1.36, { aR: [.42, -.86, .28], fR: [.02, -.40, .92], hR: [0, -.40, .92], aL: [.67, -.73, .17], fL: [.44, .06, .89] }]], { steps: [[.36, .50, 'R', .24], [1.18, 1.38, 'R', .08, 0, 'home']] }),
    // the skull is a censer: carried low from the right, swung in a wide half circle before him with the mouth down, and it smokes
    'Plague Cloud': nn(.78, 'note', [[.14, 'whoosh'], [.36, 'cast']], [
      [.17, { aR: [.69, -.66, -.30], fR: [.30, -.10, .95], hR: [.20, .30, .93], aL: [.71, -.70, .10], fL: [.77, -.40, .50], hL: [.76, .62, .21] }],
      [.27, { aR: [.77, -.50, -.40], aL: [.49, -.50, .71], fL: [.30, -.20, .93], hL: [.40, -.20, .90] }],
      [.37, { aR: [.70, -.60, -.40], fR: [.40, -.30, .87], aL: [-.13, -.20, .97], fL: [-.27, 0, .96], hL: [0, -.51, .86] }],
      [.52, { aL: [.04, .10, .99], fL: [.05, .20, .98], hL: [-.10, -.21, .97] }],
      [.64, { aR: [.45, -.87, .20], fR: [.06, -.20, .98], hR: [0, 0, 1], aL: [.72, -.50, .48], fL: [.32, .10, .94], hL: [-.16, .53, .83] }]]),
    // two strokes, as one crosses out a name: down, and then across, with the back of the hand, from his left all the way out to the right, and the pen is shaken dry
    'Amplify Damage': nn(.66, 'chop', [[.07, 'whoosh'], [.2, 'whoosh'], [.3, 'cast']], [
      [.08, { aR: [.51, .30, .81], fR: [.20, .80, .56], hR: [.06, .90, .42], aL: [.60, -.76, -.24], fL: [.82, .10, .56], hL: [.59, .53, .61] }],
      [.15, { aR: [.40, -.50, .77], fR: [.10, -.40, .91], hR: [0, -.30, .95], aL: [.71, -.70, .02] }],
      [.23, { aR: [.20, -.20, .96], fR: [-.50, 0, .86], hR: [-.80, .06, .60], aL: [.68, -.57, .46] }],
      [.30, { aR: [.60, .04, .80], fR: [.44, .10, .89], hR: [.40, .10, .91], aL: [.57, -.80, -.19], fL: [.85, .06, .53] }],
      [.40, { aR: [.99, .06, .11], fR: [.99, .17, 0], hR: [.98, .16, -.10], aL: [.42, -.84, -.34] }],
      [.54, { aR: [.56, -.80, .24], fR: [.24, -.30, .92], hR: [.10, -.10, .99], aL: [.64, -.75, -.19], fL: [.75, .06, .66] }]]),
    // he has kept something behind his back: the skull goes round with him, away from them, close to his ear as if it said what they fear; then he swings about and there it is before their eyes on a straight arm, and the wand goes up beside him like a finger
    'Terror': nn(.96, 'twist', [[.28, 'roar'], [.38, 'cast']], [
      [.20, { aR: [.40, -.86, .32], fR: [.10, .20, .97], hR: [.10, .60, .79], aL: [.34, -.66, .67], fL: [-.40, .74, .54] }],
      [.31, { aR: [.46, -.76, .46], fR: [.16, .40, .90], hR: [.10, .80, .59], aL: [.30, -.40, .87], fL: [-.10, .50, .86] }],
      [.385, { aR: [.60, -.60, .53], fR: [.34, .80, .49], hR: [.16, .98, .12], aL: [.16, -.06, .98], fL: [0, .20, .98], hL: [0, .96, .28] }],
      [.60, { aR: [.60, -.58, .55], fR: [.32, .82, .47], hR: [.14, .98, .14], aL: [.14, 0, .99], fL: [0, .16, .99] }]]),
    // broken things are gathered in the crook of the arm: he sweeps them together with the wand, and comes up with the skull against his cheek, rocking it
    'Mend Bones': nn(.96, 'stir', [[.16, 'whoosh'], [.4, 'cast']], [
      [.18, { aR: [.69, -.65, .30], fR: [.40, -.60, .69], hR: [.40, -.70, .59], aL: [.39, -.86, -.32], fL: [.77, -.50, .39], hL: [.82, .53, .20] }],
      [.29, { aR: [.16, -.76, .63], fR: [-.60, -.20, .77], hR: [-.90, .10, .42], aL: [.40, -.88, .26], fL: [-.71, -.06, .70] }],
      [.41, { aR: [.20, -.54, .82], fR: [-.54, .06, .84], hR: [-.72, .66, .20], aL: [.69, -.44, .57], fL: [-.18, .84, .51] }],
      [.62, { aR: [.22, -.48, .85], fR: [-.54, .14, .83], aL: [.89, -.40, -.20], fL: [.27, .84, .47] }],
      [.80, { aR: [.40, -.86, .30], fR: [-.20, .06, .98], hR: [-.20, .20, .96], aL: [.66, -.74, .11], fL: [.38, .24, .90] }]]),
    // there is something at the other end of the chain, and it does not want to come: he reaches down for it, sets a boot behind him, leans back, and hauls, twice
    'Chained Jailer': nn(1.20, 'haul', [[.2, 'whoosh'], [.46, 'cast']], [...paces(.34, .48, .80, 1.02, { kR: [.02, 0, -.54], root: [.02, -.18, -.24] }),
      [.16, { aR: [.16, -.56, .82], fR: [0, -.30, .95], hR: [0, .10, .99], aL: [.44, -.70, .56], fL: [-.67, .10, .74], hL: [-.73, .53, .43] }],
      [.28, { aR: [.62, -.78, -.11], fR: [0, .10, .99], hR: [-.10, .40, .91], aL: [.83, -.50, .26], fL: [.71, .30, .64] }],
      [.37, { aR: [.24, -.44, .86], fR: [0, -.10, .99], hR: [0, .20, .98], aL: [.59, -.72, .36] }],
      [.48, { aR: [.65, -.51, -.57], fR: [.10, .30, .95], hR: [-.10, .60, .79], aL: [.77, -.60, -.21], fL: [.95, .06, .31] }],
      [.78, { aR: [.69, -.40, -.61], aL: [.80, -.56, -.22] }],
      [.98, { aR: [.47, -.88, .06], fR: [.04, -.06, 1], hR: [0, .10, .99], aL: [.71, -.70, .10], fL: [.63, .14, .77] }]], { steps: [[.33, .48, 'R', .09], [.84, 1.02, 'R', .08, 0, 'home']] }),
    // he puts on the other face: the skull is lifted before his own and held there, a breath; when the arms open, it is not he who looks out
    'Lich Form': nn(1.24, 'power', [[.3, 'whoosh'], [.6, 'cast']], [
      [.24, { aR: [.44, -.74, .50], fR: [-.44, -.06, .89], hR: [-.70, .68, .22], aL: [.53, -.74, .42], fL: [-.34, -.10, .94], hL: [.06, .53, .85] }],
      [.48, { aR: [.70, -.40, .59], fR: [-.50, .36, .79], hR: [-.10, .99, -.10], aL: [.85, -.40, .35], fL: [-.22, .20, .95], hL: [.21, .71, .67] }],
      [.61, { aR: [.95, .10, .30], fR: [.80, .50, .33], hR: [.50, .84, .20], aL: [.99, .10, .03], fL: [.86, .50, .10], hL: [.37, .90, .21] }],
      [.86, { aR: [.94, .26, .20], fR: [.70, .66, .28], hR: [.40, .90, .16], aL: [.96, .26, -.07], fL: [.75, .66, .08] }],
      [1.04, { aR: [.56, -.80, .20], fR: [.20, .10, .97], hR: [.20, .30, .93], aL: [.78, -.62, .02], fL: [.59, .20, .78], hL: [.24, .53, .81] }]]),
    // the wand is a flagstaff: he stamps to attention, thumps it against his shoulder, and thrusts it up; the back is straight for once, and it hurts him
    'Bone Standard-Bearer': nn(1, 'thump', [[.24, 'whoosh'], [.44, 'cast']], [
      [.18, { aR: [.40, -.84, .36], fR: [-.40, .80, .44], hR: [.06, 1, .06], aL: [.37, -.91, .18], fL: [-.75, .10, .65], hL: [-.18, .53, .83] }],
      [.33, { aR: [.44, -.64, .62], fR: [-.10, .94, .33], hR: [.04, 1, 0] }],
      [.44, { aR: [.40, .86, .32], fR: [.10, .99, .10], hR: [0, 1, 0], aL: [.32, -.88, -.35], fL: [-.20, .20, .96] }],
      [.68, { aR: [.36, .90, .24] }],
      [.84, { aR: [.50, -.50, .71], fR: [.10, .50, .86], hR: [0, .80, .60], aL: [.57, -.82, -.07], fL: [.19, .10, .98] }]], { steps: [[.24, .44, 'R', .26, 0, 'home']] }),
    // the name he does not say: he mows for it, twice, the whole arm and the whole back, right over to the left and back; the third time the scythe goes up behind his head as high as it will go, and he brings it down, and opens both arms to the one who has come
    'Reaper King': nn(2.10, ['strike/attack-two-handed-horizontal-swing', [[0, 0], [.16, .36], [.28, .66], [.40, .42], [.50, .62], [.56, .20, 'strike/attack-two-handed-overhead-slam', .66, .12], [.70, .74], [1.50, 1.05], [2.10, 1.70]]], [[.16, 'whoosh'], [.4, 'whoosh'], [.64, 'whoosh'], [.7, 'cast']], [
      [.16, { aR: [.96, -.10, -.26], fR: [.99, -.11, -.11], hR: [.91, -.10, -.40], aL: [.71, -.50, -.50], fL: [.96, 0, -.28], hL: [.79, .53, -.32] }],
      [.32, { aR: [.10, -.50, .86], fR: [-.40, -.30, .87], hR: [-.74, -.20, .64], aL: [.46, -.10, .88], fL: [-.26, .31, .92] }],
      [.50, { aR: [.98, -.04, .20], fR: [.98, 0, .20], hR: [.99, .06, .10], aL: [.74, -.40, -.54], fL: [.95, .10, -.29] }],
      [.68, { aR: [.56, .83, 0], fR: [.30, .95, -.10], hR: [-.20, .61, -.77], aL: [.82, .30, -.48], fL: [.76, .60, -.24], hL: [.37, .93, -.01] }],
      [.82, { aR: [.50, -.50, .70], fR: [.30, -.60, .74], hR: [.10, -.50, .86], aL: [.50, -.36, .79], fL: [.15, -.20, .97], hL: [-.32, .53, .79] }],
      [.96, { aR: [.74, -.60, .30], fR: [.62, -.68, .40], hR: [.40, -.70, .59], aL: [.84, -.54, -.02], fL: [.86, -.40, .32] }],
      [1.16, { aR: [.80, -.56, .20], fR: [.70, -.66, .26], hR: [.56, -.72, .41], aL: [.93, -.36, .02], fL: [.91, 0, .42] }],
      [1.40, { aR: [.84, -.54, .06], fR: [.76, -.64, .10], hR: [.70, -.69, .18], aL: [.90, -.44, -.03] }],
      [1.80, { aR: [.44, -.86, .24], fR: [.04, -.30, .95], hR: [0, -.16, .99], aL: [.69, -.73, .03], fL: [.62, .04, .79] }]], { back: .3 }),
    // moths, and a hundred years: the skull hangs forgotten at his hip, the wand points at them, and he presses it down very slowly, as one presses a lid shut; they bend with it
    'Decrepify': nn(1, 'drop', [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { aR: [.56, .50, .66], fR: [.20, .76, .62], hR: [.10, .74, .66], aL: [.25, -.86, -.44], fL: [.56, -.80, .21], hL: [.64, .53, .55] }],
      [.36, { aR: [.30, .36, .88], fR: [.06, .30, .95], hR: [0, .22, .98], aL: [.58, -.80, -.14], fL: [.25, -.81, .53] }],
      [.52, { aR: [.24, 0, .97], fR: [.04, 0, 1], hR: [0, -.10, .99], aL: [.67, -.74, -.04] }],
      [.70, { aR: [.20, -.44, .88], fR: [0, -.44, .90], hR: [0, -.50, .87], aL: [.69, -.64, .35], fL: [-.05, -.81, .58] }],
      [.86, { aR: [.40, -.74, .54], fR: [.04, -.30, .95], hR: [0, -.20, .98], aL: [.64, -.77, .05], fL: [.48, -.20, .86], hL: [.07, .53, .84] }]]),
    // he breathes out: the breath is drawn with the elbows up; then the neck goes forward, both arms are flung down and out from him like a retching bird's, and it comes, and there is a second mouthful
    'Poison Nova': nn(1.10, 'hurl', [[.2, 'roar'], [.4, 'cast']], [
      [.24, { aR: [.72, -.30, .62], fR: [-.10, .30, .95], hR: [-.40, .70, .59], aL: [.72, -.30, .62], fL: [-.10, .40, .91] }],
      [.40, { aR: [.70, -.70, .06], fR: [.72, -.50, .48], hR: [.50, -.40, .77], aL: [.72, -.68, .10], fL: [.82, -.16, .55] }],
      [.52, { aR: [.60, -.62, .50], fR: [.30, .06, .95], hR: [.10, .30, .95], aL: [.60, -.62, .50], fL: [.30, .24, .92] }],
      [.68, { aR: [.76, -.62, .02], fR: [.78, -.42, .46], hR: [.56, -.34, .76], aL: [.78, -.60, .06], fL: [.86, -.10, .50] }],
      [.84, { aR: [.70, -.70, .10], fR: [.66, -.50, .56], hR: [.50, -.36, .79], aL: [.70, -.70, .10], fL: [.76, 0, .65] }]], { open: true, homeward: .82 }),
    // the cemetery is called to order: both arms go up over it and he drives the wand down at the floor; then he straightens against it and pulls, with his back, and it comes up out of the ground a hand at a time with everything that hangs on it
    'Army of the Dead': nn(1.62, 'lift', [[.24, 'whoosh'], [.6, 'cast']], [
      [.22, { aR: [.44, .80, .40], fR: [-.10, .94, .32], hR: [0, -.94, .34], aL: [.58, .70, .42], fL: [-.16, .84, .52], hL: [.23, .53, .81] }],
      [.36, { aR: [.40, -.60, .69], fR: [-.10, -.80, .60], hR: [0, -.98, .20], aL: [.48, -.66, -.57], fL: [.79, -.60, .11], hL: [.82, .53, -.20] }],
      [.60, { aR: [.40, -.74, .54], aL: [-.47, -.78, -.41], fL: [.25, -.70, -.66] }],
      [.80, { aR: [.60, -.60, .52], fR: [0, -.40, .92], hR: [0, -.97, .26], aL: [.75, -.60, .28], fL: [.25, -.40, .88] }],
      [1.12, { aR: [.70, -.20, .68], fR: [.10, .30, .95], hR: [0, -.91, .42], aL: [.89, -.20, .41], fL: [.46, .20, .87] }],
      [1.38, { aR: [.50, -.81, .30], fR: [.10, -.10, .99], hR: [.04, -.30, .95], aL: [.67, -.74, 0], fL: [.57, .06, .82] }]]),
    // the pages go up like birds: he riffles them, wand and skull close together under his chin, and then the wand is flicked up and round and picks one of them out of the air
    'Skeletal Mage': nn(1.02, 'call', [[.18, 'whoosh'], [.36, 'cast']], [
      [.14, { aR: [.30, -.70, .64], fR: [-.60, 0, .80], hR: [-.90, .20, .40], aL: [.18, -.70, .69], fL: [-.86, 0, .51], hL: [-.57, .53, .63] }],
      [.24, { aR: [.56, -.30, .77], fR: [.20, .40, .89], hR: [0, .10, .99] }],
      [.36, { aR: [.76, .50, .42], fR: [.50, .80, .33], hR: [.10, .80, .60], aL: [.50, -.81, -.31], fL: [.89, -.10, .45] }],
      [.52, { aR: [.84, .50, .20], fR: [.60, .80, 0], hR: [.81, .51, .30] }],
      [.68, { aR: [.60, -.30, .74], fR: [.20, -.10, .97], hR: [.10, -.50, .86], aL: [.66, -.71, -.24], fL: [.81, .06, .58] }],
      [.86, { aR: [.45, -.87, .20], fR: [.04, -.20, .98], hR: [0, 0, 1] }]]),
    // as long as the flash lasts: it is not the wand that calls the weather but the skull, thrust up at the arm's end the wand pointing to the ground; three times it is struck, and three times he goes stiff
    'Skeletal Stormcaller': nn(1.16, 'roar', [[.2, 'whoosh'], [.36, 'cast']], [
      [.18, { aR: [.60, -.70, -.40], fR: [.46, -.68, -.57], hR: [.41, -.82, -.41], aL: [.46, -.80, -.39], fL: [.86, -.50, 0], hL: [.79, .53, -.30] }],
      [.36, { aR: [.80, -.56, -.20], fR: [.71, -.71, 0], hR: [.61, -.77, .20], aL: [.08, .89, -.45], fL: [.04, .98, -.18], hL: [.38, .91, -.14] }],
      [.46, { aL: [.40, .56, -.73], fL: [.43, .84, -.32] }],
      [.54, { aR: [.90, -.30, -.30], fR: [.91, -.34, .23], aL: [.04, .90, -.43], fL: [0, .99, -.15] }],
      [.66, { aL: [.45, .52, -.72], fL: [.51, .80, -.30] }],
      [.75, { aR: [.95, -.10, -.30], fR: [.98, 0, .22], aL: [.07, .90, -.43], fL: [.01, .99, -.15] }],
      [.96, { aR: [.47, -.88, .10], fR: [.10, -.30, .95], hR: [.04, 0, 1], aL: [.80, -.60, -.08], fL: [.86, .10, .49], hL: [.58, .53, .62] }]]),
    // it is an old trick, and he does it tenderly: the skull goes down on the open hand till it all but touches the ground, is breathed upon, and comes slowly up; what lies there comes up with it. The wand hangs forgotten at his side
    'Revive': nn(1.30, 'rise', [[.22, 'whoosh'], [.44, 'cast']], [
      [.24, { aR: [.66, -.66, -.36], fR: [.40, -.80, -.44], hR: [.30, -.80, -.52], aL: [-.19, -.74, .65], fL: [-.53, -.64, .55], hL: [-.76, .30, .57] }],
      [.44, { aL: [-.06, -.56, .83], fL: [-.43, -.30, .85], hL: [-.55, .41, .73] }],
      [.86, { aR: [.60, -.76, -.24], fR: [.30, -.90, -.30], hR: [.20, -.90, -.38], aL: [.80, -.04, .59], fL: [.50, .52, .69], hL: [.18, .53, .83] }],
      [1.02, { aL: [.86, .06, .51], fL: [.51, .60, .61] }],
      [1.16, { aR: [.54, -.82, -.18], fR: [.20, -.40, .89], hR: [.06, -.10, .99], aL: [.70, -.66, .26], fL: [.63, .30, .72] }]]),
    // the files of the innocent burn best: the skull is held low before the belly like a tinder box, the wand is struck down the breast on to it, once in vain, once so that it catches, and the fire is pushed away from him with both hands
    'Pyre Inquisitor': nn(1.08, 'push', [[.1, 'whoosh'], [.28, 'whoosh'], [.38, 'cast']], [
      [.09, { aR: [.80, -.20, .56], fR: [.30, .50, .81], hR: [-.10, .80, .59], aL: [.43, -.86, -.26], fL: [.28, -.20, .94], hL: [.69, .53, .49] }],
      [.17, { aR: [.50, -.70, .50], fR: [-.50, -.10, .86], hR: [-.60, -.60, .52] }],
      [.27, { aR: [.86, .20, .46], fR: [.40, .74, .54], hR: [0, .94, .34] }],
      [.38, { aR: [.50, -.80, .33], fR: [-.60, -.30, .74], hR: [-.50, -.80, .33], aL: [.38, -.86, .34], fL: [-.95, -.20, .24] }],
      [.52, { aR: [.54, -.80, .26] }],
      [.68, { aR: [.40, -.10, .91], fR: [.20, .10, .97], hR: [-.20, .50, .84], aL: [.71, -.10, .70], fL: [.58, .10, .81], hL: [.18, .80, .57] }],
      [.90, { aR: [.44, -.84, .30], fR: [0, 0, 1], hR: [0, .20, .98], aL: [.69, -.73, .04], fL: [.60, .06, .80], hL: [.25, .53, .81] }]]),
    // a blade comes up through the floor and saws: his whole hip goes round with it, the wand up from low on his left like the scythe that has just gone through; and he draws it on, slowly, and watches it go
    'Skeletal Reaver': nn(1.04, 'swing', [[.16, 'whoosh'], [.36, 'cast']], [
      [.16, { aR: [0, -.20, .98], fR: [-.60, .10, .79], hR: [-.84, 0, .54], aL: [.35, -.42, .84], fL: [-.51, 0, .86], hL: [-.78, .53, .33] }],
      [.36, { aR: [.90, .20, -.38], fR: [.30, .90, .30], hR: [.62, .50, -.60], aL: [.51, -.40, -.76], fL: [.80, 0, -.60] }],
      [.60, { aR: [.84, .14, -.52], fR: [.37, .92, .10], hR: [.70, .30, -.64] }],
      [.84, { aR: [.61, -.79, 0], fR: [.20, -.50, .84], hR: [.20, -.30, .93], aL: [.65, -.72, -.24], fL: [.89, .04, .45] }]]),
    // five spades, no time: the wand is a spade, he digs it in at his right foot and flings the earth over to the left, wide and level, and once more, and leaves it standing with his hand on it
    'Grave Warband': nn(1.44, ['magic/1h-attack3', [[0, .20], [.26, .56], [.50, .90], [.60, 1.0], [.78, .56], [.98, .90], [1.12, 1.10], [1.44, 1.75]]], [[.24, 'whoosh'], [.5, 'cast'], [.8, 'whoosh']], [
      [.20, { aR: [.70, -.70, .10], fR: [.40, -.80, .44], hR: [.30, -.95, .10], aL: [.31, -.70, -.64], fL: [.87, -.20, -.44], hL: [.66, .53, -.53] }],
      [.36, { aR: [.66, -.74, .10], aL: [.12, -.76, -.63] }],
      [.50, { aR: [.20, 0, .98], fR: [-.40, .20, .89], hR: [-.70, .20, .69], aL: [.67, -.20, .72], fL: [.07, .41, .91] }],
      [.62, { aR: [0, .10, .99], fR: [-.70, .30, .64], hR: [-.91, .36, .20], aL: [.55, 0, .83] }],
      [.80, { aR: [.67, -.71, .24], fR: [.36, -.80, .48], hR: [.26, -.94, .20], aL: [.30, -.74, -.60], fL: [.93, -.10, -.36] }],
      [.92, { aR: [.16, .16, .97], fR: [-.46, .36, .81], hR: [-.74, .40, .54], aL: [.69, 0, .73], fL: [.18, .46, .87] }],
      [1.06, { aR: [0, .24, .97], fR: [-.70, .44, .56], hR: [-.90, .44, 0] }],
      [1.24, { aR: [.40, -.84, .36], fR: [-.06, -.10, .99], hR: [-.10, 0, .99], aL: [.68, -.73, .10], fL: [.44, .04, .89] }]], { back: .28 }),
    // the ground where he stands is being eaten, and he lets it: he straightens for once, lets go of himself, both arms hang away from him with the palms down, the head goes back; something runs down off his fingers and he sways with it
    'Pestilence Aura': nn(1.36, 'aria', [[.22, 'whoosh'], [.42, 'cast']], [
      [.18, { aR: [.44, -.80, .40], fR: [-.60, -.20, .77], hR: [-.50, -.70, .50], aL: [.56, -.80, .22], fL: [-.28, -.10, .95], hL: [.30, .53, .79] }],
      [.42, { aR: [.76, -.64, -.10], fR: [.64, -.76, .10], hR: [.40, -.91, .10], aL: [.70, -.64, -.31], fL: [.67, -.74, .02], hL: [.79, .31, .52] }],
      [.66, { aR: [.86, -.50, 0], fR: [.76, -.64, .06], hR: [.51, -.85, .10], aL: [.68, -.70, -.19] }],
      [.90, { aR: [.70, -.70, -.10], fR: [.60, -.80, .06], aL: [.79, -.50, -.36], fL: [.78, -.61, -.13] }],
      [1.14, { aR: [.47, -.87, .16], fR: [.10, -.30, .95], hR: [.04, -.10, .99], aL: [.68, -.73, -.04], fL: [.65, -.10, .75], hL: [.25, .53, .81] }]], { open: true }),
    // a head that has remembered who did it: he puts his lips to it and says the name, and then holds it out on the flat hand, far out before him, and it goes by itself; the wand is drawn back beside his hip, low, as one throws out an arm to keep one's feet
    'Bone Spirit': nn(.92, 'stab', [[.18, 'whoosh'], [.32, 'cast']], [
      [.17, { aR: [.44, -.86, .24], fR: [.10, -.30, .95], hR: [.10, -.30, .95], aL: [.26, -.66, .70], fL: [-.50, .66, .56], hL: [0, 1, 0] }],
      [.33, { aR: [.60, -.76, -.26], fR: [.60, -.60, .52], hR: [.50, -.50, .71], aL: [.24, -.16, .96], fL: [.10, .14, .98], hL: [.10, .98, .20] }],
      [.52, { aR: [.62, -.74, -.26], fR: [.62, -.56, .55], aL: [.22, -.06, .97], fL: [.10, .20, .97] }]]),
    // the wand is laid on them with a straight arm and what is in them comes along it: he draws it home in pulls, the elbow back to his side, and every time the skull is lifted to his mouth, and he goes back for the rest
    'Blood Drain': nn(1.68, 'hold', [[.12, 'whoosh'], [.28, 'cast']], [
      [.13, { aR: [.56, -.56, .61], fR: [.20, .50, .84], hR: [.10, .94, .33], aL: [.10, -.90, .42], fL: [.20, .10, .97] }],
      [.28, { aR: [.32, -.06, .94], fR: [.04, .06, 1], hR: [0, -.04, 1], aL: [.10, -.86, .50], fL: [.10, .06, .99] }],
      [.56, { aR: [.42, -.52, .74], fR: [.14, .16, .98], hR: [.02, .10, .99], aL: [.24, -.62, .75], fL: [-.40, .66, .64] }],
      [.80, { aR: [.32, -.10, .94], fR: [.04, .04, 1], hR: [0, -.06, 1], aL: [.10, -.86, .50], fL: [.10, .06, .99] }],
      [1.08, { aR: [.44, -.58, .69], fR: [.16, .18, .97], hR: [.02, .12, .99], aL: [.26, -.56, .79], fL: [-.42, .70, .58] }],
      [1.32, { aR: [.34, -.16, .93], fR: [.06, 0, 1], hR: [0, -.08, 1], aL: [.10, -.86, .50], fL: [.16, .06, .99] }]]),
    // he gathers them off the floor with both hands, up along his own ribs, and shuts them over his breast: wand and skull crossed under the chin, elbows in, and there he stands in it, taller than before
    'Bone Armor': nn(.80, 'rise', [[.212, 'whoosh'], [.34, 'cast']], [
      [.16, { aR: [.44, -.84, .32], fR: [.40, -.60, .69], hR: [.30, -.50, .81], aL: [.40, -.86, .30], fL: [.40, -.40, .82] }],
      [.26, { aR: [.50, -.70, .51], fR: [.10, .30, .95], hR: [.10, .70, .70], aL: [.46, -.72, .50], fL: [.10, .30, .95] }],
      [.34, { aR: [.26, -.84, .48], fR: [-.60, .50, .62], hR: [-.60, .78, .16], aL: [.16, -.86, .48], fL: [-.56, .36, .75] }],
      [.56, { aR: [.26, -.86, .44], fR: [-.60, .54, .59], hR: [-.58, .80, .14], aL: [.16, -.88, .44], fL: [-.56, .40, .72] }]]),
    // his tenth: the wand is drawn across the palm that holds the skull, and then the arm opens and he sows what is on it, flat and wide, from before his heart all the way out to the right, and those who stand about pay the rest
    'Blood Tithe': nn(1.08, 'chop', [[.32, 'whoosh'], [.42, 'cast']], [
      [.16, { aR: [.40, -.66, .64], fR: [-.10, .10, .99], hR: [-.40, .20, .89], aL: [.14, -.80, .58], fL: [-.30, .16, .94] }],
      [.28, { aR: [.20, -.60, .77], fR: [-.66, .20, .72], hR: [-.90, .10, .42], aL: [.16, -.78, .60], fL: [-.36, .10, .93] }],
      [.42, { aR: [.50, -.20, .84], fR: [.40, .02, .92], hR: [.40, 0, .92], aL: [.40, -.84, .36], fL: [.50, .06, .86] }],
      [.54, { aR: [.80, -.20, .57], fR: [.90, 0, .44], hR: [.92, -.04, .38], aL: [.50, -.82, .28], fL: [.66, .10, .74] }],
      [.76, { aR: [.78, -.40, .48], fR: [.86, -.14, .49], hR: [.86, -.20, .47], aL: [.46, -.84, .28], fL: [.60, .12, .79] }]], { open: true }),
    // too full by one breath: he steps up to what lies there, sticks the wand in it and pulls it out again like a cork, and turns his face from what comes next
    'Corpse Explosion': nn(.72, 'push', [[.12, 'whoosh'], [.28, 'hit']], [...paces(.12, .27, .42, .60, { kR: [.01, 0, .80], root: [.0, -.18, .30] }),
      [.13, { aR: [.56, -.50, .30], fR: [.20, .60, .77], hR: [.10, .94, .10], aL: [.10, -.86, .50], fL: [-.10, .30, .95] }],
      [.22, { aR: [.34, -.24, .91], fR: [.04, -.24, .97], hR: [0, -.44, .90] }],
      [.28, { aR: [.30, -.40, .87], fR: [.02, -.36, .93], hR: [0, -.52, .85], aL: [.20, -.90, .38], fL: [.20, .24, .95] }],
      [.40, { aR: [.36, .24, .90], fR: [.12, .80, .59], hR: [.06, .96, .27], eye: [0, 24, 0] }],
      [.52, { aR: [.42, .04, .91], fR: [.18, .60, .78], hR: [.10, .90, .42], eye: [0, 14, 0] }]], { steps: [[.12, .27, 'R', .11], [.42, .60, 'R', .09, 0, 'home']] }),
    // it has been in him all along: he folds up round it until it hurts, and then it goes out of him on all sides, breast first, the arms flung down and behind, the face to the sky
    'Blood Nova': nn(.90, 'burst', [[.18, 'whoosh'], [.36, 'cast']], [
      [.16, { aR: [.42, -.86, .28], fR: [-.62, -.20, .76], hR: [-.84, .10, .54], aL: [.28, -.86, .43], fL: [-.90, -.20, .38], hL: [-.42, .53, .74] }],
      [.26, { fR: [-.44, -.40, .80], hR: [-.70, -.10, .70] }],
      [.32, { aR: [.60, -.80, -.06], fR: [.30, -.86, .41], hR: [.20, -.80, .56], aL: [.60, -.80, -.09], fL: [.13, -.60, .79] }],
      [.37, { aR: [.62, -.64, -.46], fR: [.50, -.72, -.48], hR: [.44, -.70, -.56], aL: [.47, -.64, -.61], fL: [.67, -.72, .18], hL: [.54, .42, .73] }],
      [.52, { aR: [.66, -.54, -.52], fR: [.56, -.62, -.54], aL: [.50, -.56, -.66] }],
      [.72, { aR: [.54, -.84, -.10], fR: [.12, -.20, .97], hR: [.04, 0, 1], aL: [.61, -.79, -.08], fL: [.56, 0, .83], hL: [.25, .53, .81] }]], { open: true }),
    // two for the price of one spade: the wand goes round wide outside his shoulder, he turns in and rakes the earth across with it, and draws the first of them up by the hair
    'Raise Skeleton': nn(.94, 'scoop', [[.2, 'whoosh'], [.34, 'cast']], [
      [.16, { aR: [.98, .16, -.10], fR: [.81, .57, .16], hR: [.61, .77, -.20], aL: [.68, -.66, -.31], fL: [.98, .16, .13], hL: [.81, .53, .25] }],
      [.34, { aR: [.60, -.62, .50], fR: [.30, -.70, .65], hR: [.20, -.84, .50], aL: [.75, -.36, .56], fL: [.48, .24, .85] }],
      [.52, { aR: [.24, -.74, .63], fR: [-.36, -.56, .75], hR: [-.60, -.60, .53] }],
      [.68, { aR: [.44, -.50, .75], fR: [.04, .30, .95], hR: [-.10, .10, .99], aL: [.68, -.66, .32], fL: [.48, .24, .84] }],
      [.80, { aR: [.48, -.85, .21], fR: [.04, .10, .99], hR: [0, .10, .99] }]]),
    // forty hands under the floor: he reaches down for them, takes hold, and drags; he comes up with both fists drawn to his hips, and sways as a man does who hauls a net
    'Ghoul Horde': nn(1.06, 'lift', [[.24, 'whoosh'], [.46, 'cast']], [
      [.24, { aR: [.44, -.46, .77], fR: [.20, -.40, .89], hR: [0, -.50, .87], aL: [.70, -.46, .54], fL: [.56, -.40, .72], hL: [.35, .41, .84] }],
      [.34, { aR: [.42, -.52, .74], aL: [.64, -.52, .57] }],
      [.46, { aR: [.62, -.52, -.58], fR: [.36, -.10, .93], hR: [.16, .40, .90], aL: [.43, -.52, -.74], fL: [.65, -.16, .75], hL: [.25, .53, .81] }],
      [.62, { aL: [.79, -.50, -.36] }],
      [.78, { aR: [.60, -.50, -.62] }],
      [.92, { aR: [.54, -.80, -.26], fR: [.12, 0, .99], hR: [0, .20, .98], aL: [.54, -.79, -.29], fL: [.68, .16, .72] }]], { still: true }),
    // thrown like a javelin, and like a javelin it leaves from above the shoulder: a long step, the arm after it, the wand lying along the way it went; the skull is drawn back to his ear so that it may hear it land
    'Plague Spear': nn(.76, 'fling', [[.11, 'whoosh'], [.26, 'cast']], [...paces(.08, .25, .46, .66, { kR: [.01, 0, .86], root: [.0, -.16, .32] }),
      [.14, { aR: [.89, .20, -.41], fR: [.41, .89, .21], hR: [.10, .10, .99], aL: [1, -.06, -.06], fL: [.97, .20, .11], hL: [.83, .53, .15] }],
      [.22, { aR: [.66, .44, .60], fR: [.24, .70, .67], hR: [.06, .10, .99], aL: [.81, -.31, .49], fL: [.43, .50, .75] }],
      [.27, { aR: [.16, .10, .98], fR: [0, -.06, 1], hR: [0, -.14, .99], aL: [.69, -.20, .70], fL: [-.19, .84, .50] }],
      [.36, { aR: [-.26, -.60, .76], fR: [-.70, -.52, .49], hR: [-.84, -.46, .28], aL: [.53, .10, .84], fL: [-.26, .88, .39] }],
      [.47, { aR: [-.22, -.66, .72], fR: [-.66, -.52, .54] }],
      [.62, { aR: [.42, -.82, .38], fR: [0, -.30, .95], hR: [0, -.10, .99], aL: [.61, -.74, .27], fL: [.38, .24, .89] }]], { steps: [[.08, .25, 'R', .11], [.47, .65, 'R', .09, 0, 'home']] }),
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
      [1.48, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [2, 4, 0], root: [.01, -.14, -.02], kL: [.0, 0, .0], kR: [-.08, .06, -.10], aR: [.66, -.70, .10], fR: [.40, -.20, .88], aL: [.70, -.60, .20], fL: [.50, .20, .84] }]], { full: true, out: .36 }),
    // Grave Eruption. He hooks the thread with the wand, turns his side to them, takes it over his shoulder and hauls, as men haul a barge, the skull held out to say where; then it gives: the whole arm goes over with it and down at the ground before them, and what was at the other end he draws up out of it on the straight arm
    great: nn(1.76, ['strike/attack-overhandthrow', [[0, 0], [.16, .08], [.36, .19], [.66, .245], [.76, .385], [.90, .60], [1.12, 1.02], [1.76, 1.28]]], [[.14, 'draw'], [.3, 'whoosh'], [.72, 'whoosh'], [.76, 'cast']], [...paces(.60, .76, 1.06, 1.36, { kR: [.02, 0, .78], root: [.02, -.18, .28] }),
      [.14, { aR: [.30, -.24, .92], fR: [.10, -.10, .99], hR: [0, -.30, .95], aL: [.10, -.86, .50], fL: [.20, .20, .96] }],
      [.36, { aR: [.60, .10, .30], fR: [.20, .84, .16], hR: [.10, .60, -.79], aL: [.60, -.30, .74], fL: [.76, .20, .62] }],
      [.64, { aR: [.70, .22, .10], fR: [.30, .84, -.20], hR: [.10, .40, -.91], aL: [.70, -.20, .68], fL: [.90, .20, .39] }],
      [.76, { aR: [.28, .10, .95], fR: [.04, -.10, .99], hR: [0, -.24, .97], aL: [.40, -.90, .14], fL: [.40, .20, .89] }],
      [.88, { aR: [.20, -.50, .84], fR: [-.06, -.50, .86], hR: [-.06, -.62, .78], aL: [.44, -.88, .10], fL: [.44, .20, .88] }],
      [1.20, { aR: [.36, .20, .91], fR: [.16, .60, .78], hR: [.10, .90, .42], aL: [.30, -.90, .30], fL: [.34, .20, .92] }]], { full: true, back: .35, out: .3, steps: [[.60, .76, 'R', .11], [1.10, 1.34, 'R', .09, 0, 'home']] }),
  },
}, WARD);
