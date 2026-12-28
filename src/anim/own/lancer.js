import { act, hit, cast } from './kit.js'; import { score } from './score.js'; import STAND from '../stand/lancer.js'; import WAS from './lancer_was.js';   // WAS: only for what is not yet written anew; goes when the ledger (docs/briefs/poses/redone/lancer.md) has no open line

// ---- The Lancer: a wall that walks. The door is buckled to his left arm and stays between him and them; the lance is driven by the hind leg and the hip, the arm only leads it. Everything here is written in the room (score.js) and begins and ends in his stand (../stand/lancer.js).
// B: his bones as the model was made; `base` and `plus`: what heroes.js and bearing.js lay under and over every deed (stance, moves.add, and the straightening of recorded backs): it is taken off here, so that what is written is what is seen.
const Z = [0, 0, 0], BONES = { tall: 1.95, LL: .8896, hips: [0, 1.12, -.0111], spine: [.0007, 1.2501, -.0197], chest: [.0021, 1.5144, -.0373], neck: [.0033, 1.6049, -.0433], armR: [-.2584, 1.575, -.0687], armL: [.2711, 1.5707, -.0683], foreR: [-.3601, 1.3038, -.0631], foreL: [.3559, 1.2996, -.0646], handR: [-.5041, 1.0708, .0084], handL: [.5041, 1.0708, .0099],
  hL: [.1579, 1.0152, -.0111], hR: [-.1624, 1.0152, -.0111], fL: [.2881, .1769, -.0035], fR: [-.2881, .1727, .0034], way: { L: 13.4, R: 10.9 }, base: () => ({ hips: [0, -10, 0], chest: [0, 4, 0], neck: [0, 2, 0], head: [0, 4, 0] }), plus: () => ({ hips: [-4.4, 0, 0], spine: [-6.6, 0, 0], chest: [-3.3, 0, 0], head: [7.7, 0, 0] }), stands: () => .17 };
const L = score(BONES, STAND.armed), T = (dur, ev, keys, o) => L(dur, ev, keys, { typed: true, ...o }), F = (dur, ev, keys, o) => L(dur, ev, keys, { free: true, ...o });
// where the door is
const SHUT = { sh: [4, -3, -2], gL: [22, -42, 34] }, SHOVE = { sh: [2, -5, 0], gL: [16, -36, 47] }, ASIDE = { sh: [42, -4, -3], gL: [42, -42, 16] }, WIDE = { sh: [84, -2, 0], gL: [50, -36, 2], eL: [.5, -.4, -.8] }, ROOF = { sh: [6, -76, 0], gL: [16, 16, 26], eL: [.9, -.3, .1] }, REST = { sh: L.home.sh, gL: L.home.gL, eL: L.home.eL };
// where the lance is
const COUCH = { gR: L.home.gR, eR: L.home.eR, hR: L.home.hR }, DRAWN = { gR: [33, -33, -20], eR: [.35, -.3, -.9], hR: [.02, .02, 1] }, OUT = { gR: [14, -20, 46], eR: [.5, -.8, -.2], hR: [-.02, -.01, 1] }, STANDARD = { gR: [37, -20, 24], eR: [.6, -.75, -.2], hR: [.05, 1, .04] };

// flinches: the breath goes and the hind boot catches him; the door stays where it is, and so does the lance
const flinch = (dur, far, back, o = {}) => T(dur, [], [[.07, { ...far, ...o.first }], [.16, { ...far, ...back }], [dur * .66, { hips: [0, -14, -5], chest: [1, -24, 2], head: [4, -3, 0], on: .66, up: -2 }]], { fade: .05, out: .24 });

export default {
  soft: .36,
  poise: undefined,
  stance: { hips: [0, -10, 0], spine: Z, chest: [0, 4, 0], neck: [0, 2, 0], head: [0, 4, 0], root: Z, kL: Z, kR: Z, aR: [.28, -.86, -.42], fR: [.06, -.36, .93], hR: [.03, .05, 1], aL: [.44, -.88, .18], fL: [-.20, -.80, .56], sh: [20, -3, -3] },
  straps: { way: 48, at: [.06, .16], deep: .095, arm: [.18, .055] },          // how the door is buckled to his forearm: buckle.js. The fist a hand over its middle: the arm hangs, and the upper rim ends at his shoulder
  runPose: { aR: [.36, -.88, -.30], fR: [.02, -.10, .99], hR: [.05, .16, .98], aL: [.42, -.86, .28], fL: [-.30, -.58, .76], sh: [10, -4, -2] },
  gait: { leap: 1, carry: { L: [3, 6], R: [6, 9], turn: [4, 6], late: .10, nod: [1.5, 1.5] }, armSwing: .04, twist: .35, lean: 2, runLean: 8, bob: 1.2 },
  moves: { idle: ['gait/idle-shield'], walk: { f: 'gait/walk', b: 'great/walk2', l: 'great/strafe', r: 'great/strafe2' }, run: { f: 'plain/running', b: 'axe/run-back', l: 'great/strafe3', r: 'great/strafe4' }, over: undefined, keep: { left: 1, right: 1, sh: 1, hips: [1, .3, 0], spine: Z, chest: Z }, add: {}, rest: .7, track: { toes: 34 }, plumb: { by: 1, most: 40 } },
  clips: { ...WAS.clips,
    // the thrust of the phalanx: weight back on the hind leg, the lance drawn past the ribs; the front boot goes in, hip and shoulder after it, and the arm is the last inch
    swing1: L(.68, hit(.25), [
      [.11, { ...DRAWN, on: .84, sit: [0, -4], up: -2, hips: [0, -28, -5], chest: [-2, -48, 4], head: [3, -4, 0], sh: [12, -4, -2], gL: [27, -44, 33] }],
      [.17, { on: .62, hips: [3, -10, -2], chest: [3, -34, 2], gR: [32, -32, -14] }],
      [.25, { ...OUT, L: [15, 40, .16], on: .30, sit: [0, 4], up: -5, hips: [6, 14, 3], chest: [10, 28, -2], head: [5, 3, 0], sh: [32, -4, -3], gL: [38, -42, 20] }],
      [.35, { gR: [13, -19, 48], on: .27, chest: [12, 31, -3], hips: [7, 17, 3] }],
      [.52, { gR: [26, -31, 14], eR: [.3, -.5, -.7], hR: [.02, .03, 1], on: .5, sit: [0, 0], up: -2, hips: [2, -2, -2], chest: [4, -4, 1], sh: [22, -5, -3], gL: [32, -44, 26] }]]),
    // the shove: he turns in behind the door, the whole shoulder goes through it, and it stops dead against them
    swing2: L(.74, hit(.29, .13), [
      [.15, { on: .86, sit: [0, -5], up: -4, hips: [2, 4, -4], chest: [4, 14, 3], head: [5, 0, 0], sh: [10, -8, -2], gL: [26, -40, 24], gR: [32, -36, -8], hR: [.12, .12, .98] }],
      [.21, { on: .60, hips: [5, -14, -2], chest: [7, -6, 0] }],
      [.29, { ...SHOVE, L: [13, 40, .16], on: .24, sit: [0, 5], up: -7, hips: [9, -34, 4], chest: [14, -44, -3], head: [6, -4, 0], gR: [34, -34, -10], hR: [.14, .16, .97] }],
      [.40, { sh: [3, 2, 0], gL: [16, -36, 45], on: .22, chest: [15, -46, -3] }],
      [.57, { on: .5, sit: [0, 0], up: -3, hips: [3, -20, -2], chest: [5, -32, 1], sh: [12, -4, -2], gL: [26, -43, 34] }]]),
    // from below: the point drops to their knees behind the door, then the hind leg passes and man and lance come up together under the ribs
    swing3: L(1.06, hit(.38, .14), [
      [.13, { gR: [36, -44, -12], eR: [.4, -.4, -.8], hR: [.03, -.18, .98], on: .74, up: -5, sit: [0, -4], hips: [3, -30, -5], chest: [6, -46, 6], head: [4, -4, 0] }],
      [.24, { gR: [36, -50, -14], hR: [.02, -.34, .94], on: .55, up: -11, sit: [0, 0], hips: [8, -26, -2], chest: [14, -42, 7], head: [2, -2, 0], sh: [18, -4, -3], gL: [32, -44, 30] }],
      [.30, { on: .30, up: -9, hips: [7, 2, 2], chest: [10, -14, 3] }],
      [.38, { gR: [13, -8, 44], eR: [.6, -.75, 0], hR: [-.02, .40, .92], R: [14, 40, .18, 0, 12], on: .62, up: -1, sit: [0, 2], hips: [-2, 26, -4], chest: [-4, 38, -6], head: [-2, 4, 0], sh: [52, -4, -3], gL: [46, -40, 8] }],
      [.50, { gR: [13, -2, 44], hR: [-.02, .47, .88], on: .72, up: 0, hips: [-4, 28, -5], chest: [-7, 40, -7] }],
      [.70, { gR: [26, -24, 22], hR: [.02, .22, .97], on: .60, up: -2, hips: [0, 10, -3], chest: [0, 14, -1], sh: [30, -5, -3], gL: [38, -43, 20] }],
      [.90, { ...COUCH, R: [13, -11, .22], on: .52, hips: [0, -8, -4], chest: [1, -16, 2], ...REST }]]),
    // over the rim: the hand goes up beside the ear, the elbow leads, and the point comes down over the door into the collar
    swing4: L(.76, hit(.27, .13), [
      [.14, { gR: [35, 12, -12], eR: [.9, -.2, -.4], hR: [-.02, -.02, 1], on: .84, sit: [0, -4], up: 0, hips: [-3, -28, -6], chest: [-7, -46, 9], head: [2, -3, 0], ...SHUT }],
      [.19, { on: .6, hips: [2, -12, -2], chest: [0, -30, 6], gR: [34, 15, -4] }],
      [.27, { gR: [13, 5, 44], eR: [.9, -.1, .3], hR: [-.04, -.30, .95], L: [15, 34, .15], on: .30, sit: [0, 4], up: -3, hips: [7, 12, 4], chest: [14, 24, -8], head: [8, 2, 0], sh: [16, -4, -2], gL: [32, -46, 26] }],
      [.38, { gR: [11, -3, 45], hR: [-.05, -.40, .92], chest: [17, 28, -8], on: .27 }],
      [.57, { gR: [31, -22, 12], eR: [.5, -.5, -.6], hR: [.02, -.05, 1], on: .52, sit: [0, 0], up: -1, hips: [2, -4, -2], chest: [4, -8, 2] }]]),
    // the boot: the door swings open, nobody comes out, a foot does; it comes down as a step and the door is shut again
    swing5: F(.75, hit(.23, .11), [
      [.06, { R: [12, -4, 6, 24], L: [14, 14], on: .20, hips: [-2, -10, -2], chest: [-2, -20, 2] }],
      [.13, { R: [9, 14, 50, 14], on: .06, up: 1, sit: [0, -2], hips: [-6, 2, 4], chest: [-4, -16, 3], head: [4, 0, 0], ...ASIDE, gR: [32, -34, -4], hR: [.04, .14, .99] }],
      [.23, { R: [7, 74, 74, -20, 4], on: .02, sit: [0, -5], up: 2, hips: [-16, 22, -4], chest: [-17, -2, 2], head: [6, 0, 0], ...WIDE, gR: [33, -33, -6], hR: [.05, .20, .98] }],
      [.31, { R: [7, 72, 70, -18, 4], hips: [-15, 22, -4], chest: [-16, 0, 2], sit: [0, -4] }],
      [.40, { R: [9, 34, 44, 6, 6], on: .06, hips: [-6, 12, 2], chest: [-4, -6, 2], sit: [0, 0], ...ASIDE }],
      [.50, { R: [12, 16, 0, 0, 14], on: .42, up: -3, hips: [4, 2, 0], chest: [6, -10, 1], ...SHUT, gR: [31, -36, -2], hR: [.04, .06, 1] }],
      [.58, { R: [12, 14, 0, 0, 16], on: .30, up: -2 }], [.66, { R: [13, 0, 7, 16, 20], on: .32, up: -1 }]]),
    // the point up over their heads: there
    cast: L(.70, cast(.28, .12), [
      [.14, { gR: [35, -38, -10], hR: [.08, .20, .97], on: .80, sit: [0, -3], up: -3, hips: [2, -26, -5], chest: [5, -42, 5], head: [6, -4, 0] }],
      [.28, { gR: [24, 4, 34], eR: [.8, -.6, 0], hR: [.0, .62, .78], on: .44, sit: [0, 2], up: 1, hips: [-3, 0, 1], chest: [-8, 8, -7], head: [-4, 2, 0], ...ASIDE }],
      [.42, { gR: [24, 6, 34], hR: [0, .66, .75], chest: [-9, 10, -7], on: .42 }], [.58, { ...COUCH, on: .6, chest: [0, -18, 2], hips: [0, -10, -4] }]]),
    // over the shoulder like a javelin, and the hand stays pointing after it
    throw: L(.70, cast(.26, .12, 'throw'), [
      [.13, { gR: [38, 8, -20], eR: [.8, -.4, -.5], hR: [.05, .14, .99], on: .88, sit: [0, -5], up: 0, hips: [-4, -36, -7], chest: [-9, -58, 10], head: [0, -4, 0], sh: [6, -4, -2], gL: [20, -36, 38] }],
      [.19, { on: .6, hips: [2, -14, -2], chest: [0, -36, 6], gR: [37, 12, -8] }],
      [.26, { gR: [14, 10, 44], eR: [.9, -.2, .2], hR: [-.02, .02, 1], L: [14, 34, .15], on: .30, sit: [0, 5], up: -2, hips: [8, 16, 4], chest: [14, 30, -9], head: [4, 2, 0], ...ASIDE }],
      [.36, { gR: [8, -4, 46], hR: [-.10, -.14, .98], chest: [20, 38, -10], on: .24 }], [.54, { gR: [28, -30, 12], eR: [.4, -.5, -.7], hR: [.03, .02, 1], on: .52, sit: [0, 0], up: -1, hips: [2, -2, -2], chest: [4, -4, 2] }]]),
    // both arms behind the wood, and all he weighs
    push: L(.66, cast(.24, .12), [
      [.12, { on: .84, sit: [0, -4], up: -4, hips: [4, -20, -4], chest: [6, -22, 2], ...SHUT, gL: [24, -40, 26], gR: [26, -36, 4], hR: [.02, .30, .95] }],
      [.24, { sh: [0, 8, 0], gL: [14, -30, 48], gR: [20, -30, 26], hR: [.05, .40, .92], L: [14, 30, .13], on: .30, sit: [0, 5], up: -6, hips: [10, -18, 3], chest: [17, -20, -2], head: [4, -2, 0] }],
      [.36, { gL: [14, -29, 49], on: .28 }], [.52, { ...COUCH, on: .55, sit: [0, 0], up: -2, hips: [2, -14, -3], chest: [4, -24, 2], sh: [12, -4, -3], gL: [27, -44, 32] }]]),
    // the lance is a beam under a sagging roof and he is what holds it up there: pushed on to the hind leg, and he pushes again
    channel: L(.84, [[.10, 'cast']], [
      [0, { L: [15, 34], R: [14, -16], on: .44, up: -5, hips: [6, -8, 0], chest: [9, 2, -2], head: [3, 0, 0], gR: [22, -27, 26], eR: [.6, -.7, -.3], hR: [0, .03, 1], ...ASIDE }],
      [.22, { on: .60, up: -6, hips: [3, -14, -1], chest: [4, -8, 0], gR: [25, -28, 17], hR: [.01, .05, 1] }], [.44, { on: .40, up: -4, hips: [8, -4, 1], chest: [11, 6, -3], gR: [20, -26, 30], hR: [-.01, .01, 1] }],
      [.64, { on: .57, up: -6, hips: [4, -12, -1], chest: [5, -6, 0], gR: [24, -28, 19], hR: [.01, .06, 1] }], [.84, { L: [15, 34], R: [14, -16], on: .44, up: -5, hips: [6, -8, 0], chest: [9, 2, -2], head: [3, 0, 0], gR: [22, -27, 26], eR: [.6, -.7, -.3], hR: [0, .03, 1], ...ASIDE }]], { loop: true, fade: .12 }),
    // the door goes up over his head and becomes a roof
    raise: L(.92, [[.14, 'whoosh'], [.38, 'cast']], [
      [.16, { on: .74, up: -7, hips: [4, -12, -4], chest: [9, -14, 2], head: [6, -2, 0], sh: [12, -12, 0], gL: [24, -50, 30] }], [.27, { sh: [8, -42, 0], gL: [20, -16, 36], on: .6 }],
      [.38, { ...ROOF, gL: [15, 22, 22], on: .50, up: 1, hips: [-3, -8, -1], chest: [-8, -6, 0], head: [-10, 0, 0], gR: [34, -34, 6], hR: [.08, .30, .95] }], [.56, { gL: [15, 23, 21], sh: [6, -78, 0], up: 0 }],
      [.76, { sh: [12, -26, -2], gL: [25, -28, 32], on: .6, hips: [0, -12, -4], chest: [2, -18, 2], head: [2, -3, 0], ...COUCH }]]),
    // up with the door, and down on its edge with everything he weighs
    slam: L(.90, [[.18, 'whoosh'], [.36, 'hit']], [
      [.20, { sh: [6, -16, 0], gL: [18, 2, 34], eL: [.9, -.4, 0], on: .66, up: 2, hips: [-4, -8, -4], chest: [-10, -10, -4], head: [2, 0, 0], gR: [36, -30, -8], hR: [.15, .30, .94] }],
      [.36, { sh: [4, 4, 0], gL: [18, -58, 40], eL: [.8, -.3, -.4], L: [15, 34, .14], on: .34, up: -15, sit: [0, 3], hips: [10, -12, 2], chest: [20, -16, 5], head: [4, 0, 0], gR: [37, -34, -10], hR: [.18, .34, .92] }, 'i'],
      [.50, { up: -16, chest: [21, -16, 5] }], [.70, { on: .55, up: -4, sit: [0, 0], hips: [3, -14, -3], chest: [5, -22, 3], ...REST, ...COUCH }]]),
    // the haft against the iron of the door, twice, and then the shout over it
    roar: L(1.0, [[.10, 'whoosh'], [.34, 'roar'], [.38, 'cast']], [
      [.08, { gR: [32, -20, 14], eR: [.8, -.6, -.2], hR: [-.15, .72, .68], on: .6, ...SHUT }], [.16, { gR: [12, -22, 26], hR: [-.30, .72, .62], chest: [6, -20, 2], head: [8, 0, 0], up: -3 }], [.24, { gR: [36, -10, 12], hR: [0, .85, .52], on: .7, up: -1, hips: [-2, -12, -5], chest: [-9, -20, 5], head: [-6, 0, 0] }],
      [.36, { gR: [40, 6, 16], hR: [.12, .92, .36], L: [16, 26, .12], on: .38, up: 0, sit: [0, 3], hips: [2, -4, 2], chest: [6, 2, -3], head: [-8, 2, 0], ...ASIDE, jaw: [22, 0, 0] }], [.60, { gR: [40, 8, 16], chest: [8, 4, -3], head: [-6, 2, 0], jaw: [18, 0, 0] }],
      [.80, { ...COUCH, on: .6, hips: [0, -12, -4], chest: [1, -18, 2], head: [2, -3, 0], ...REST, jaw: Z }]]),
    // the gate off its hinges: lance on one side, door on the other, and he goes round under them, foot after foot
    whirl: F(.80, [], [
      [0, { turn: 0, L: [20, 6, 0, 0, 10], R: [20, -6, 5, 20, 10], on: .3, up: -5, hips: [4, 0, 2], chest: [8, 10, -2], head: [4, 10, 0], gR: [46, -20, 12], eR: [.3, -.9, -.2], hR: [.92, -.08, .38], ...WIDE, gL: [50, -26, 8] }],
      [.20, { turn: 90, L: [19, 8, 0, 0, 10], R: [19, 8, 6, 14, 10], on: .32, chest: [9, 13, -4] }], [.40, { turn: 180, L: [20, -6, 5, 20, 10], R: [20, 6, 0, 0, 10], on: .68, up: -6, hips: [4, 0, -2], chest: [8, 10, 3] }], [.60, { turn: 270, L: [19, 8, 6, 14, 10], R: [19, 8, 0, 0, 10], on: .66 }],
      [.80, { turn: 360, L: [20, 6, 0, 0, 10], R: [20, -6, 5, 20, 10], on: .3, up: -5, hips: [4, 0, 2], chest: [8, 10, -2], head: [4, 10, 0], gR: [46, -20, 12], hR: [.92, -.08, .38], ...WIDE, gL: [50, -26, 8] }]], { loop: true, fade: .12, away: true }),
    // behind the door nobody sees that he drinks: the lance leans in the crook of his arm, chin up, one swallow
    drink: L(.95, [[.34, 'cast']], [
      [.18, { gR: [22, -14, 22], eR: [.8, -.6, 0], hR: [.42, .84, -.34], on: .76, hips: [0, -10, -6], chest: [-2, -14, 2], head: [6, -2, 0], sh: [10, -4, -2], gL: [25, -40, 33] }], [.34, { gR: [7, 9, 19], eR: [.9, -.2, .2], hR: [.62, .66, -.42], chest: [-8, -12, 1], head: [-20, 2, 0] }], [.56, { gR: [7, 11, 19], chest: [-10, -12, 1], head: [-25, 3, 0] }],
      [.74, { gR: [30, -20, 14], eR: [.6, -.7, -.3], hR: [.24, .60, .76], chest: [0, -20, 3], head: [3, -3, 0] }]]),
    // one knee on the stones, the lance stood on its butt beside it, his brow against the shaft
    pray: L(2.3, [[.9, 'cast']], [
      [.30, { R: [13, -34, .28, 50], L: [15, 20, .01], on: .45, up: -14, hips: [5, -8, -2], chest: [6, -12, 2], head: [8, -2, 0], gR: [30, -26, 18], hR: [.05, .8, .6], sh: [18, -5, -2] }], [.62, { on: .55, sit: [0, 4], up: -43, hips: [4, -6, -3], chest: [9, -8, 2], head: [16, -2, 0], gR: [22, -40, 30], eR: [.8, -.5, -.3], hR: [.02, 1, .03], gL: [32, -40, 24], sh: [24, -6, -2] }],
      [.95, { up: -45, chest: [15, 2, -1], head: [30, -6, 2], gR: [16, -38, 28] }], [1.30, { up: -45, chest: [13, 2, -1], head: [28, -6, 2] }], [1.60, { up: -44, chest: [15, 1, -1], head: [30, -5, 2] }],
      [1.86, { on: .40, sit: [0, 2], up: -18, hips: [10, -8, 0], chest: [14, -12, 2], head: [6, -3, 0], gR: [28, -34, 20], hR: [.03, .62, .78] }], [2.10, { R: [13, -11, .22], on: .55, sit: [0, 0], up: -4, hips: [2, -13, -4], chest: [4, -22, 3], ...COUCH, ...REST }]]),
    // he slept on his knee behind the door. The head comes up over its edge first; then the front leg takes him, and he stands, and shakes the lance into its place
    wake: L(2.6, [], [
      [.01, { R: [13, -34, .01, 50], L: [15, 20, .01], on: .55, sit: [0, 3], up: -45, hips: [8, -4, -4], chest: [26, 2, 5], head: [48, -4, 8], gR: [30, -52, 16], eR: [.7, -.4, -.5], hR: [.04, -.08, 1], sh: [14, -4, -2], gL: [26, -28, 26] }], [.45, { chest: [25, 2, 5], head: [47, -4, 8] }], [.95, { chest: [16, 0, 3], head: [10, 2, 2], hips: [6, -4, -3] }], [1.25, { chest: [12, -4, 2], head: [3, 16, 0] }], [1.52, { head: [3, -14, 0], chest: [13, -8, 2] }],
      [1.85, { on: .34, sit: [0, 4], up: -26, hips: [16, -8, 1], chest: [24, -12, 2], head: [4, -2, 0], gR: [34, -40, 4] }], [2.12, { R: [13, -11, .24], on: .44, sit: [0, 0], up: -3, hips: [3, -12, -2], chest: [5, -20, 2], ...REST }], [2.34, { gR: [31, -30, -6], hR: [.03, .14, .99], on: .72, up: 0, chest: [-3, -28, 5] }]], { fade: .02, out: .3 }),
    // the blow is met a hand further out than he stands; hind leg straight behind it
    guard: L(.33, [], [[.07, { sh: [10, -10, 0], gL: [20, -34, 40], on: .60, sit: [0, -1], up: -3, hips: [3, -22, -4], chest: [6, -32, 3], head: [7, -3, 0] }], [.18, { sh: [8, -14, 0], gL: [22, -35, 34], on: .72, sit: [0, -4], up: -4, chest: [3, -34, 4] }]], { fade: .05, out: .22 }),
    // the other guard: the shoulder into the wood; it moves him one step back over the stones, and there the wall stands again
    guard2: L(.70, [], [
      [.09, { sh: [6, 0, 0], gL: [18, -36, 38], on: .42, up: -5, hips: [6, -26, -1], chest: [12, -38, 0], head: [8, -3, 0], gR: [32, -36, -8] }], [.22, { R: [15, -32, .13], on: .45, up: -6, sit: [0, -4], hips: [4, -24, -3], chest: [8, -36, 2] }],
      [.34, { L: [14, 0, .12], sh: [8, -8, 0], gL: [21, -36, 34], on: .72, up: -5, sit: [0, -2], chest: [2, -36, 4] }], [.46, { on: .52, up: -4, hips: [5, -22, -2], chest: [10, -34, 1] }], [.56, { L: [14, 14, .14], on: .60, up: -2, sit: [0, 0] }]], { fade: .06, out: .26 }),
    hurt: flinch(.40, { on: .90, sit: [0, -5], up: -2, hips: [-6, -20, -5], chest: [-17, -30, 5], head: [-22, -8, 2] }, { chest: [-13, -30, 5], head: [-4, -6, 1], hips: [-4, -20, -5] }),
    hurt2: flinch(.49, { on: .86, sit: [1, -6], up: -5, hips: [4, -26, -6], chest: [13, -44, 9], head: [20, -26, 8] }, { chest: [16, -44, 9], head: [10, -14, 5], up: -7 }),
    hurt3: flinch(.40, { on: .74, sit: [3, -4], up: -2, hips: [-3, -4, -2], chest: [-9, -4, -8], head: [-10, 24, -10] }, { chest: [-8, -8, -7], head: [0, 12, -5] }),
    hurtB: flinch(.47, { on: .30, sit: [0, 6], up: -4, hips: [8, -14, 0], chest: [22, -22, 0], head: [-6, -2, 0] }, { chest: [18, -22, 1], head: [14, -2, 0] }),
    hurtL: flinch(.47, { on: .92, sit: [-3, -1], up: -2, hips: [0, -22, -9], chest: [2, -40, 15], head: [4, -22, 18] }, { chest: [3, -38, 13], head: [4, -12, 9] }),
    hurtR: flinch(.43, { on: .36, sit: [4, 0], up: -3, hips: [0, -8, 2], chest: [2, -8, -14], head: [4, 14, -18] }, { chest: [3, -12, -11], head: [4, 6, -9] }),
  },
  skills: { ...WAS.skills,
  },
  signs: { ...WAS.signs,
  },
};
