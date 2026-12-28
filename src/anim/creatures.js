// Every creature's body language: stance, gait, what dangles, and its action clips. Channels are explained in rig.js.
// Clip events: 'hit' lands the blow, 'cast' lets the spell go, 'whoosh' starts a swing; the game listens for them.
import { ownFoes, OWN_FOES, aims } from './own_foes.js';
import { wob, clamp, TAU } from '../core/math.js';
import { reel, take, SMALL, DEATHS } from './cuts.js';
import { broodOf, joined } from './brood.js';
import { strike, FALLS } from './foes_moves.js';
import { Foe } from './foes_rig.js';
import { FOES } from '../data/foes.js';
import { WILD_BEASTS } from './wilds.js';
import { AVERIL_MOVES } from './averil.js';
import { settle, lines } from './carriage.js';

const cloth = (bones, o = {}) => ({ bones, stiff: 7, grav: 9, drag: 3.2, len: .28, ...o });

// ------------------------------------------------------------------------------------------------ the Paladin
export const paladin = {
  weapon: { R: [.105, .172, .979] }, tempo: 1,
  gait: { walk: 1.5, runAt: 4.2, stride: 1.6, runStride: 3.1, armSwing: .16, lean: 3, runLean: 13, crouch: .035, lift: .12, runLift: .28, twist: .8, weave: .04, breath: 1.9, breathe: 1.2 },
  stance: { aR: [.42, -.88, -.10], fR: [.30, -.30, .90], hR: [.30, .72, .62], aL: [.40, -.80, .38], fL: [-.42, -.02, .90], sh: [16, 0, 4], chest: [4, -10, 0], hips: [0, -14, 0], head: [2, 10, 0], neck: [0, 8, 0], kL: [.02, 0, .13], kR: [.04, 0, -.12] },
  runPose: { aR: [.55, -.78, -.28], fR: [.42, -.42, .80], hR: [.50, .80, .10], aL: [.50, -.72, .40], fL: [-.35, .10, .92], sh: [22, -4, 8], hips: [0, 14, 0], chest: [0, 10, 0], neck: [-4, -8, 0], head: [-3, -10, 0] },
  chains: [
    cloth(['cpL1', 'cpL2', 'cpL3', 'cpL4'], { wall: 'back', pad: .13, stiff: 4.2, grav: 7.5, drag: 2.2, len: .36, taper: .15, wind: 1.6 }), cloth(['cpR1', 'cpR2', 'cpR3', 'cpR4'], { wall: 'back', pad: .13, stiff: 4.2, grav: 7.5, drag: 2.2, len: .36, taper: .15, wind: 1.6 }),
    cloth(['tb1', 'tb2', 'tb3'], { wall: 'front', pad: .11, stiff: 5 }), cloth(['skL1', 'skL2', 'skL3'], { leg: 'L', stiff: 9 }), cloth(['skR1', 'skR2', 'skR3'], { leg: 'R', stiff: 9 }),
  ],
  clips: {
    // three blows that flow into one another: across, back across, and down
    swing1: { dur: .56, out: .16, ev: [[.13, 'whoosh'], [.24, 'hit']], keys: [
      [.13, { chest: [-4, -52, -4], spine: [0, -16, 0], hips: [0, -20, 0], root: [-.03, -.05, -.06], aR: [.86, .22, -.46], fR: [.40, .62, -.52], hR: [.20, .78, -.58], aL: [.15, -.62, .76], fL: [-.62, .12, .78], sh: [44, 0, 0], neck: [0, 20, 0], head: [0, 26, 0] }],
      [.25, { chest: [15, 34, -8], spine: [7, 16, 0], hips: [6, 22, 0], root: [.02, -.12, .12], aR: [.06, -.16, .98], fR: [-.28, -.06, .96], hR: [-.35, .10, .93], aL: [.70, -.62, -.10], fL: [.10, .05, .98], sh: [-20, 0, 12], kL: [.03, 0, .26], kR: [.03, 0, -.22], neck: [0, -10, 0], head: [2, -18, 0] }, 'i'],
      [.36, { chest: [18, 58, -8], spine: [7, 20, 0], hips: [6, 26, 0], root: [.02, -.12, .12], aR: [-.52, -.30, .80], fR: [-.86, -.12, .48], hR: [-.90, -.20, -.10], aL: [.76, -.55, -.24], fL: [.20, .05, .95], sh: [-30, 0, 14], kL: [.03, 0, .26], kR: [.03, 0, -.22], neck: [0, -18, 0], head: [2, -28, 0] }, 'o'], [.46, { aR: [-.50, -.36, .78], fR: [-.84, -.05, .52], hR: [-.86, .10, .10], chest: [14, 50, -6], root: [.02, -.09, .09] }]] },
    swing2: { dur: .54, out: .16, ev: [[.11, 'whoosh'], [.22, 'hit']], keys: [
      [.11, { chest: [6, 60, 6], spine: [4, 20, 0], hips: [2, 24, 0], root: [.03, -.08, .02], aR: [-.60, -.02, .80], fR: [-.90, .32, .20], hR: [-.72, .62, -.36], aL: [.72, -.60, -.10], fL: [.20, .10, .96], sh: [-24, 0, 10], neck: [0, -20, 0], head: [0, -30, 0] }],
      [.23, { chest: [14, -20, 8], spine: [6, -10, 0], hips: [6, -14, 0], root: [-.02, -.12, .12], aR: [.42, -.12, .90], fR: [.52, -.08, .85], hR: [.62, .06, .78], aL: [.10, -.70, .70], fL: [-.60, .06, .80], sh: [40, 0, 0], kL: [.03, 0, -.14], kR: [.03, 0, .24], neck: [0, 8, 0], head: [2, 14, 0] }, 'i'],
      [.34, { chest: [16, -46, 8], spine: [6, -16, 0], hips: [6, -18, 0], root: [-.02, -.12, .12], aR: [.94, -.18, .10], fR: [.96, -.10, -.26], hR: [.86, -.10, -.50], aL: [.05, -.66, .75], fL: [-.66, .06, .75], sh: [48, 0, 0], kL: [.03, 0, -.14], kR: [.03, 0, .24], neck: [0, 18, 0], head: [2, 26, 0] }, 'o'], [.44, { aR: [.92, -.30, .10], fR: [.92, .10, -.10], hR: [.80, .40, -.35] }]] },
    swing3: { dur: .72, out: .2, ev: [[.18, 'whoosh'], [.33, 'hit']], keys: [
      [.20, { chest: [-26, -12, 0], spine: [-12, 0, 0], hips: [-4, -6, 0], root: [0, .04, -.10], aR: [.36, .88, -.22], fR: [.02, .62, -.78], hR: [-.10, -.02, -1], aL: [-.02, .70, .45], fL: [-.30, .86, -.20], sh: [40, -60, 0], neck: [8, 6, 0], head: [6, 6, 0] }],
      [.34, { chest: [44, 6, 0], spine: [20, 4, 0], hips: [12, 6, 0], root: [0, -.30, .20], aR: [.05, -.62, .78], fR: [-.10, -.56, .82], hR: [-.06, -.30, .95], aL: [.40, -.72, .20], fL: [-.10, -.40, .90], sh: [10, 10, 10], kL: [.06, 0, .34], kR: [.04, 0, -.24], neck: [-14, 0, 0], head: [-14, 0, 0] }, 'i'], [.50, { chest: [42, 6, 0], root: [0, -.30, .20] }], [.60, { chest: [24, 0, 0], root: [0, -.16, .10] }]] },
    cast: { dur: .46, out: .18, ev: [[.15, 'cast']], keys: [
      [.09, { chest: [8, 20, 0], aR: [.40, -.80, .30], fR: [.10, -.30, .95], hR: [.10, .20, .97], root: [0, -.08, 0], head: [6, 0, 0] }],
      [.17, { chest: [-14, -14, 0], spine: [-6, 0, 0], aR: [.30, .92, .24], fR: [.06, .98, .16], hR: [.0, .99, .12], aL: [.62, -.70, .10], fL: [.30, -.10, .92], sh: [-20, -8, 8], root: [0, .03, .02], neck: [-8, 0, 0], head: [-10, 0, 0] }, 'e'], [.32, { chest: [-12, -14, 0], aR: [.30, .92, .24], fR: [.06, .98, .16], hR: [.0, .99, .12] }]] },
    throw: { dur: .56, out: .18, ev: [[.12, 'whoosh'], [.22, 'throw']], keys: [
      [.12, { chest: [8, -56, 0], spine: [4, -14, 0], hips: [0, -16, 0], root: [-.02, -.08, -.06], aL: [-.50, -.26, .80], fL: [-.94, .10, .20], sh: [100, 0, 20], aR: [.70, -.68, -.10], hR: [.40, .80, .10], neck: [0, 24, 0], head: [0, 28, 0] }],
      [.23, { chest: [12, 40, 0], spine: [4, 12, 0], hips: [4, 18, 0], root: [.02, -.10, .12], aL: [.58, .10, .82], fL: [.60, .16, .78], sh: [-30, 0, 70], aR: [.62, -.66, -.42], hR: [.40, .85, .10], kL: [.02, 0, .26], neck: [0, -12, 0], head: [0, -22, 0] }, 'i'], [.40, { chest: [10, 48, 0], aL: [.80, .06, .58], fL: [.88, .10, .40], sh: [-60, 0, 80] }, 'o']] },
    smite: { dur: .62, out: .2, ev: [[.20, 'whoosh'], [.27, 'cast']], keys: [
      [.18, { chest: [-18, -24, 0], spine: [-8, 0, 0], root: [0, .02, -.05], aR: [.48, .84, -.10], fR: [.10, .92, -.36], hR: [.0, .90, -.40], aL: [.50, -.80, .20], sh: [0, 0, 0], head: [-6, 10, 0] }],
      [.28, { chest: [18, 22, 0], spine: [8, 6, 0], root: [0, -.12, .12], aR: [.10, .08, .98], fR: [-.02, .06, .99], hR: [.0, .10, .99], aL: [.70, -.66, -.20], sh: [-20, 0, 10], kL: [.02, 0, .22], head: [2, -8, 0] }, 'i'], [.46, { chest: [16, 22, 0], aR: [.10, .08, .98], fR: [-.02, .06, .99], hR: [.0, .10, .99] }]] },
    consecrate: { dur: .80, out: .22, ev: [[.30, 'cast']], keys: [
      [.20, { chest: [-16, 0, 0], root: [0, .05, 0], aR: [.10, .74, .66], fR: [-.28, .90, .20], hR: [.0, 1, .02], aL: [.10, .62, .70], fL: [-.40, .84, .20], sh: [30, -50, 0], head: [-14, 0, 0] }],
      [.31, { chest: [30, 0, 0], spine: [16, 0, 0], root: [0, -.40, .10], aR: [.06, -.42, .90], fR: [-.36, -.52, .76], hR: [.0, .99, .10], aL: [.30, -.40, .86], fL: [-.50, -.40, .76], sh: [34, 0, 0], kL: [.04, 0, .34], kR: [.04, .12, -.40], head: [16, 0, 0], neck: [8, 0, 0] }, 'i'], [.58, { chest: [28, 0, 0], root: [0, -.40, .10], head: [18, 0, 0] }]] },
    leap: { dur: .82, out: .2, full: true, ev: [[.10, 'jump'], [.58, 'hit']], keys: [
      [.10, { chest: [30, 0, 0], root: [0, -.34, 0], aR: [.60, -.60, -.50], fR: [.40, -.50, .60], hR: [.4, .6, .6], kL: [.04, 0, .16], kR: [.04, 0, -.20] }],
      [.34, { chest: [-30, -10, 0], spine: [-14, 0, 0], root: [0, .02, 0], aR: [.20, .96, -.10], fR: [-.10, .74, -.66], hR: [-.12, .10, -.99], aL: [.05, .76, .60], fL: [-.40, .84, .10], sh: [20, -70, 0], kL: [.04, .34, .14], kR: [.04, .16, -.38], head: [14, 0, 0], neck: [10, 0, 0] }],
      [.48, { chest: [-26, -8, 0], kL: [.06, .30, .26], kR: [.04, .20, -.30], hR: [-.10, .30, -.95] }], [.58, { chest: [50, 0, 0], spine: [22, 0, 0], root: [0, -.44, .10], aR: [.02, -.60, .80], fR: [-.08, -.66, .74], hR: [-.02, -.46, .88], aL: [.70, -.40, -.30], fL: [.30, -.20, .90], sh: [-10, 0, 10], kL: [.08, 0, .36], kR: [.06, 0, -.28], head: [-16, 0, 0], neck: [-12, 0, 0] }, 'i'], [.70, { chest: [46, 0, 0], root: [0, -.42, .10] }]] },
    charge: { dur: .5, loop: true, fade: .06, keys: [[0, { chest: [26, 24, 0], spine: [8, 6, 0], aL: [.10, -.36, .92], fL: [-.70, .10, .70], sh: [-10, 4, 0], aR: [.70, -.56, -.50], fR: [.60, -.20, .30], hR: [.60, .60, -.40], head: [-10, -18, 0], neck: [-6, -8, 0] }], [.5, { chest: [26, 24, 0] }]] },
    guard: { dur: .4, out: .1, keys: [[.06, { chest: [12, 26, 0], aL: [.05, -.30, .95], fL: [-.74, .24, .60], sh: [-14, 0, 0], root: [0, -.08, -.04], head: [6, -14, 0] }, 'o'], [.3, { chest: [12, 26, 0] }]] },
    hurt: { dur: .3, out: .12, keys: [[.05, { chest: [16, -16, 6], head: [14, -10, 6], root: [0, -.05, -.05] }, 'o'], [.3, { chest: [0, 0, 0], head: [0, 0, 0] }]] },
    pray: { dur: 2.2, out: .5, ev: [[.9, 'cast']], keys: [[.5, { chest: [22, 0, 0], root: [0, -.46, 0], kL: [.04, 0, .34], kR: [.02, .13, -.42], aR: [.10, -.40, .90], fR: [-.40, .30, .86], hR: [.0, .99, .10], aL: [.20, -.50, .84], fL: [-.60, .30, .74], head: [26, 0, 0], neck: [10, 0, 0] }], [1.6, { chest: [22, 0, 0], head: [28, 0, 0], root: [0, -.46, 0] }]] },
    die: { dur: 1.7, hold: true, full: true, ev: [[1.15, 'fall']], keys: [
      [.18, { chest: [-20, 14, 8], head: [-22, 0, 8], root: [0, -.06, -.08], aR: [.70, -.60, -.30], fR: [.60, -.60, .30], hR: [.6, -.2, .7], aL: [.8, -.5, 0] }, 'o'], [.62, { chest: [20, 0, 0], spine: [10, 0, 0], head: [24, 0, 0], root: [0, -.52, .0], kL: [.04, .12, -.32], kR: [.04, .12, -.38], aR: [.40, -.90, .10], fR: [.20, -.90, .30], hR: [.3, -.3, .9], aL: [.4, -.9, .1], fL: [.2, -.8, .4], sh: [40, 40, 0] }, 'i'],
      [.86, { chest: [26, 0, 0], head: [30, 0, 0], root: [0, -.52, 0] }], [1.2, { hips: [76, 0, 0], chest: [10, 0, 0], spine: [4, 0, 0], head: [-10, 30, 0], root: [0, -.86, .42], kL: [.06, .10, -.46], kR: [.10, .10, -.52], aR: [.60, .10, .78], fR: [.3, .7, .6], hR: [.4, .9, .1], aL: [.8, -.1, .5], fL: [.3, .6, .7], sh: [0, 80, 0] }, 'i'], [1.7, { hips: [80, 0, 0] }]] },
  },
};

// ------------------------------------------------------------------------------------------------ the congregation
const fall = {                                                              // three ways of going down, for bodies that stay whole
  dieB: { dur: .9, hold: true, full: true, ev: [[.42, 'fall']], keys: [[.10, { chest: [-26, 8, 6], head: [-30, 0, 10], arms: [.8, .1, .5], root: [0, -.05, -.10] }, 'o'], [.46, { hips: [-84, 0, 6], chest: [-4, 0, 0], head: [-14, 24, 0], root: [0, -.86, -.55], kL: [.12, .10, .62], kR: [.16, .06, .70], aL: [.94, .20, -.20], aR: [.80, .55, -.20], fL: [.7, .6, .2], fR: [.3, .9, .1] }, 'i'], [.56, { hips: [-78, 0, 6], root: [0, -.82, -.55] }, 'o'], [.68, { hips: [-86, 0, 6], root: [0, -.88, -.55] }, 'i']] },
  dieF: { dur: 1.0, hold: true, full: true, ev: [[.62, 'fall']], keys: [[.30, { chest: [30, 0, 0], root: [0, -.50, 0], kL: [.04, .12, -.30], kR: [.08, .12, -.38], head: [30, 0, 0], arms: [.4, -.9, .1] }, 'i'], [.62, { hips: [82, 10, 0], chest: [6, 0, 0], head: [-10, 40, 0], root: [0, -.88, .40], kL: [.08, .06, -.50], kR: [.16, .04, -.56], aL: [.7, .5, .3], aR: [.9, .1, .2], fL: [.2, .9, .2], fR: [.4, .8, .2] }, 'i'], [.74, { hips: [80, 10, 0], root: [0, -.85, .40] }, 'o'], [.84, { hips: [84, 10, 0], root: [0, -.89, .40] }, 'i']] },
  dieS: { dur: .9, hold: true, full: true, ev: [[.5, 'fall']], keys: [[.14, { chest: [0, 40, 24], head: [0, 20, 30], arms: [.9, -.1, .2], root: [.06, -.10, 0] }, 'o'], [.52, { hips: [0, 30, -84], chest: [10, 0, -6], head: [6, 0, -20], root: [.50, -.86, 0], kL: [.30, .10, .20], kR: [.10, .26, .40], aL: [.5, .8, .3], aR: [.5, -.5, .8], fL: [.1, .9, .5], fR: [-.3, -.2, .9] }, 'i'], [.64, { hips: [0, 30, -80], root: [.50, -.83, 0] }, 'o'], [.76, { hips: [0, 30, -86], root: [.50, -.87, 0] }, 'i']] },
};
const stag = { hurt: { dur: .34, out: .14, keys: [[.06, { chest: [-18, 14, 6], head: [-20, 10, 12], root: [0, -.04, -.08], arms: [.8, -.4, .2] }, 'o'], [.34, { chest: [0, 0, 0], head: [0, 0, 0] }]] }, ...fall };
const rise = { rise: { dur: 1.5, full: true, fade: .01, out: .3, ev: [[.05, 'burst']], keys: [                                       // out of the floor, hands first
  [0, { root: [0, -1.5, 0], arms: [.35, .95, .10], fores: [.1, .95, .3], chest: [0, 0, 0], head: [-30, 0, 0], feet: [0, -1.4, 0] }], [.45, { root: [0, -1.05, 0], arms: [.7, .5, .5], fores: [.4, -.7, .6], chest: [18, 20, 0], head: [-20, -30, 0], feet: [0, -1.1, 0] }, 'o'], [.60, { root: [0, -1.0, 0], chest: [26, -20, 0], head: [-10, 30, 0] }],
  [1.05, { root: [0, -.35, 0], arms: [.7, -.6, .4], fores: [.3, -.8, .5], chest: [40, 10, 0], head: [-20, 0, 10], feet: [0, -.1, 0] }, 'o'], [1.5, { root: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], feet: [0, 0, 0] }]] } };

export const hymn_husk = {
  gait: { walk: 1.3, runAt: 3.4, stride: 1.5, runStride: 2.9, armSwing: .35, lean: 8, runLean: 26, crouch: .08, limp: .35, twitch: 1.2, loll: 12, lift: .12, runLift: .3, weave: .08 },
  stance: { aL: [.62, -.70, .30], aR: [.55, -.60, .58], fL: [.10, -.30, .95], fR: [-.05, .10, .99], chest: [14, 0, 0], neck: [-6, 0, 0] }, runPose: { aL: [.6, -.1, .75], aR: [.6, .05, .75], fL: [.0, .2, .98], fR: [.0, .35, .94], head: [-14, 0, 0], jaw: [22, 0, 0] },
  extra: [], chains: [],
  clips: { ...stag, ...rise,
    atk: { dur: .62, ev: [[.20, 'whoosh'], [.30, 'hit']], keys: [[.18, { chest: [-14, -36, 0], aR: [.70, .62, -.20], fR: [.30, .90, .10], aL: [.4, -.6, .6], head: [-10, 24, 0], jaw: [30, 0, 0], root: [0, 0, -.08] }], [.31, { chest: [34, 40, 0], aR: [-.20, -.35, .92], fR: [-.60, -.55, .60], aL: [.8, -.4, -.2], root: [0, -.14, .18], kR: [0, 0, .24], jaw: [10, 0, 0], head: [-10, -20, 0] }, 'i'], [.44, { chest: [36, 50, 0], aR: [-.40, -.5, .75] }, 'o']] },
    atk2: { dur: .74, ev: [[.26, 'whoosh'], [.38, 'hit']], keys: [[.24, { chest: [-24, 0, 0], arms: [.60, .76, -.10], fores: [.10, .94, -.20], head: [-20, 0, 0], jaw: [40, 0, 0], root: [0, .04, -.10] }], [.39, { chest: [46, 0, 0], arms: [.10, -.40, .92], fores: [-.10, -.60, .80], root: [0, -.24, .24], kL: [0, 0, .3], jaw: [6, 0, 0], head: [-16, 0, 0] }, 'i'], [.56, { chest: [40, 0, 0] }]] } },
};

export const black_tongue = {
  gait: { walk: 1.0, runAt: 3, stride: 1.35, armSwing: .15, lean: 6, runLean: 14, crouch: .05, twitch: .5, loll: 5, weave: .06 }, stance: { chest: [2, 0, 0], arms: [.45, -.86, -.10], fores: [.15, -.60, .78], jaw: [10, 0, 0] }, runPose: { arms: [.6, -.6, -.4] },
  extra: ['tng1', 'tng2', 'tng3', 'tng4', 'tng5', 'tng6'], chains: [cloth(['tng3', 'tng4', 'tng5', 'tng6'], { stiff: 16, grav: 5, drag: 5, len: .13, tip: [.05, -.03, .13] })],
  pose(r, st, dt, add) { const t = r.t; for (let i = 1; i <= 6; i++) add('tng' + i, Math.sin(t * 2.3 - i * .8) * 5, Math.sin(t * 1.7 - i * .9) * 9, 0); },
  clips: { ...stag, ...rise,
    atk: { dur: 1.0, ev: [[.40, 'whoosh'], [.50, 'hit']], keys: [[.36, { chest: [-26, 0, 0], spine: [-10, 0, 0], neck: [-18, 0, 0], head: [-14, 0, 0], jaw: [30, 0, 0], tng1: [-20, 0, 0], tng2: [-30, 0, 0], tng3: [-46, 0, 0], tng4: [-50, 0, 0], tng5: [-40, 0, 0], arms: [.75, -.5, -.45], root: [0, .02, -.12] }],
      [.51, { chest: [34, 0, 0], spine: [10, 0, 0], neck: [10, 0, 0], head: [-6, 0, 0], jaw: [44, 0, 0], tng1: [-18, 0, 0], tng2: [-34, 0, 0], tng3: [-34, 0, 0], tng4: [-10, 0, 0], tng5: [10, 0, 0], tng6: [20, 0, 0], arms: [.7, -.5, -.55], root: [0, -.12, .22], kL: [0, 0, .3] }, 'i'], [.74, { chest: [24, 0, 0], tng2: [-10, 0, 0], tng3: [-10, 0, 0], tng4: [0, 0, 0] }]] } },
};

const ringing = (names) => names.map((b) => ({ bones: [b], stiff: 1.5, grav: 16, drag: 1.1, len: .16, wind: .3 }));
export const mandible_chanter = {
  gait: { walk: 1.0, runAt: 3, stride: 1.35, armSwing: .14, lean: 2, runLean: 12, twitch: .35, weave: .09, bob: 1.3 }, stance: { aR: [.45, -.88, .05], fR: [.25, -.70, .65], aL: [.62, -.55, .55], fL: [.30, .10, .95] },
  chains: ringing(['bell1', 'bell2', 'bell3', 'bell4']),
  pose(r, st, dt, add) { const q = Math.max(0, Math.sin(r.t * 1.9)); add('jaw', -8 - q * q * 22, 0, 0); add('head', q * q * 5, 0, 0); },
  clips: { ...stag, ...rise,
    cast: { dur: 1.5, ev: [[.46, 'inhale'], [.62, 'cast'], [.80, 'cast'], [.98, 'cast']], keys: [[.50, { chest: [-26, 0, 0], spine: [-10, 0, 0], head: [-20, 0, 0], jaw: [-44, 0, 0], arms: [.80, .10, -.40], fores: [.60, .60, .20], root: [0, .05, -.10] }], [.62, { chest: [26, 0, 0], spine: [8, 0, 0], head: [22, 0, 0], jaw: [16, 0, 0], arms: [.90, -.05, -.30], fores: [.86, .20, .20], root: [0, -.12, .12], kL: [0, 0, .22] }, 'i'], [.80, { head: [14, 6, 3], jaw: [6, 0, 0] }, 'l'], [.98, { head: [22, -6, -3], jaw: [16, 0, 0], chest: [28, 0, 0] }, 'l'], [1.2, { chest: [20, 0, 0], head: [10, 0, 0], jaw: [0, 0, 0] }]] },
    atk: { dur: .8, ev: [[.30, 'whoosh'], [.42, 'hit']], keys: [[.28, { chest: [-14, 0, 0], head: [-26, 0, 0], jaw: [-30, 0, 0], root: [0, 0, -.10], arms: [.7, -.3, .3] }], [.42, { chest: [44, 0, 0], neck: [10, 0, 0], head: [26, 0, 0], jaw: [-52, 0, 0], root: [0, -.12, .28], kR: [0, 0, .32], arms: [.6, -.5, -.5] }, 'i'], [.56, { chest: [40, 0, 0], head: [20, 0, 0], jaw: [-50, 0, 0] }]] } },
};

export const wax_priest = {
  weapon: { R: [.0, 1, .0] }, gait: { walk: .8, runAt: 9, stride: 1.6, armSwing: .05, lean: 2, weave: .07, bob: 1.2, twist: .7, sway: 1.6 }, stance: { hR: [0, 1, .04], aL: [.6, -.5, .6], fL: [.1, .2, .97] },
  chains: [cloth(['hem'], { stiff: 9, grav: 6, len: .34 })],
  clips: { ...stag, ...rise,
    cast: { dur: 1.25, ev: [[.30, 'inhale'], [.60, 'cast']], keys: [[.42, { chest: [-20, -20, 0], aR: [.50, .60, .62], fR: [.20, .80, .56], hR: [0, 1, 0], aL: [.50, .70, .50], fL: [.0, .95, .20], head: [-20, 10, 0], jaw: [26, 0, 0], root: [0, .05, -.05] }], [.61, { chest: [20, 16, 0], aR: [.40, .10, .90], fR: [.10, -.30, .95], hR: [0, .80, .60], aL: [.20, .10, .97], fL: [-.05, -.10, .99], head: [6, 0, 0], jaw: [34, 0, 0], root: [0, -.08, .10] }, 'i'], [.90, { chest: [16, 10, 0], jaw: [10, 0, 0] }]] },
    atk: { dur: 1.0, ev: [[.34, 'whoosh'], [.48, 'hit']], keys: [[.32, { chest: [-14, -40, 0], aR: [.80, .40, -.30], fR: [.50, .70, .30], hR: [.3, .9, -.3] }], [.48, { chest: [22, 40, 0], aR: [.0, -.10, .99], fR: [-.30, -.20, .93], hR: [-.4, .5, .76], root: [0, -.06, .14] }, 'i'], [.7, { chest: [20, 44, 0] }]] } },
};

export const bell_acolyte = {
  weapon: { R: [.05, -.80, .60] }, gait: { walk: 1.0, runAt: 3.2, stride: 1.4, armSwing: .16, lean: 6, runLean: 10, limp: .5, weave: .10, bob: 1.5, twitch: .3, loll: 6 }, stance: { hR: [.25, -.80, .55], aL: [.4, -.86, .3], fL: [.0, -.5, .86] },
  extra: [], chains: [...ringing(['bell1', 'bell2', 'bell3', 'bell4', 'bell5', 'bell6']), cloth(['hair1', 'hair2'], { stiff: 3, grav: 12, drag: 2.4, len: .22 })],
  clips: { ...stag, ...rise,
    atk: { dur: 1.05, ev: [[.40, 'whoosh'], [.56, 'hit']], keys: [[.38, { chest: [-20, -30, 0], spine: [-10, -8, 0], aR: [.60, .74, -.20], fR: [.20, .90, -.30], hR: [.10, .30, -.94], aL: [.2, .5, .8], fL: [-.4, .8, .3], root: [0, .04, -.12], head: [-20, 10, 0] }], [.56, { chest: [40, 14, 0], spine: [16, 0, 0], aR: [.05, -.40, .92], fR: [-.10, -.40, .92], hR: [-.05, -.45, .90], aL: [.5, -.7, .1], root: [0, -.22, .20], kL: [0, 0, .28], head: [-24, 0, 0] }, 'i'], [.80, { chest: [38, 12, 0], root: [0, -.22, .20] }]] },
    cast: { dur: 1.7, ev: [[.60, 'cast'], [1.0, 'toll']], keys: [[.42, { chest: [-34, 0, 0], spine: [-16, 0, 0], arms: [.70, .55, -.30], fores: [.50, .80, -.10], hR: [.3, .9, .2], head: [-30, 0, 0], root: [0, .05, -.08] }], [.60, { chest: [22, 0, 10], spine: [10, 0, 0], arms: [.85, .1, .3], fores: [.6, .5, .5], head: [10, 0, 10], root: [0, -.14, .04] }, 'i'], [.80, { chest: [-6, 0, -12], head: [0, 0, -14] }], [1.0, { chest: [18, 0, 10], head: [8, 0, 12] }, 'i'], [1.3, { chest: [4, 0, -4], head: [0, 0, 0] }]] } },
};

export const cantilever_hand = {
  gait: { walk: .95, runAt: 3.2, stride: 1.35, runStride: 2.2, armSwing: .10, lean: 6, runLean: 12, limp: .3, weave: .10, bob: 1.7, twist: 1.2, breathe: 1.6, breath: 1.2 }, stance: { aR: [.62, -.76, -.10], fR: [.10, -.93, .34], hR: [.0, -.96, .26], aL: [.45, -.85, .15], fL: [.10, -.60, .80], chest: [4, 0, -6] },
  extra: ['fingR'], chains: [],
  clips: { ...stag, ...rise,
    atk: { dur: 1.5, ev: [[.52, 'whoosh'], [.78, 'hit']], keys: [[.60, { chest: [-22, -44, 0], spine: [-10, -12, 0], hips: [0, -16, 0], aR: [.55, .80, -.25], fR: [.05, .92, -.38], hR: [.0, .90, -.40], aL: [.3, -.5, .8], root: [0, .02, -.14], head: [-6, 30, 0], jaw: [30, 0, 0] }], [.79, { chest: [48, 26, 0], spine: [20, 8, 0], hips: [8, 10, 0], aR: [.06, -.34, .94], fR: [-.05, -.62, .78], hR: [.0, -.50, .86], aL: [.8, -.4, -.4], root: [0, -.30, .22], kL: [.06, 0, .36], kR: [.06, 0, -.10], head: [-26, -20, 0], jaw: [10, 0, 0] }, 'i'], [1.1, { chest: [46, 26, 0], root: [0, -.30, .22] }], [1.35, { chest: [18, 6, 0], root: [0, -.1, .08] }]] },
    atk2: { dur: 1.3, ev: [[.42, 'whoosh'], [.62, 'hit']], keys: [[.46, { chest: [4, -70, 0], spine: [0, -20, 0], hips: [0, -20, 0], aR: [.92, .06, -.40], fR: [.88, .12, -.46], hR: [.9, .1, -.4], root: [-.04, -.10, -.08], head: [0, 50, 0] }], [.64, { chest: [16, 50, 0], spine: [4, 18, 0], hips: [4, 22, 0], aR: [.0, -.12, .99], fR: [-.50, -.12, .86], hR: [-.7, -.1, .7], aL: [.9, -.2, -.4], root: [.04, -.14, .16], kR: [.04, 0, .26], head: [0, -40, 0] }, 'i'], [.86, { chest: [18, 70, 0], aR: [-.45, -.16, .88], fR: [-.86, -.1, .5] }, 'o']] } },
};

export const wicker_porter = {
  gait: { walk: 1.1, runAt: 3.0, stride: 1.5, runStride: 2.3, armSwing: .08, lean: 0, runLean: 4, weave: .12, bob: 2.0, limp: .15, twitch: .35 }, stance: { chest: [0, 0, 0] }, extra: ['cage'],
  pose(r, st, dt, add) { const f = st.fuse || 0, b = Math.max(0, Math.sin(r.t * (3.4 + f * 16))) ** 3; r.sc[r.id.sac] = 1 + b * (.045 + f * .14) + f * .10; r.sc[r.id.cage] = 1 + f * .10 + b * f * .08; add('cage', wob(r.t * 1.5) * 2, 0, Math.sin(r.ph * TAU) * 5 * r.moveW); if (f) { add('head', wob(r.t * 19) * 14 * f, wob(r.t * 23) * 16 * f, 0); add('jaw', 24 * f, 0, 0); } },
  clips: { ...stag, ...rise,
    atk: { dur: .8, ev: [[.28, 'whoosh'], [.40, 'hit']], keys: [[.26, { chest: [-16, 0, 0], arms: [.8, .3, .1], fores: [.4, .8, .3], head: [-20, 0, 0], root: [0, 0, -.12] }], [.41, { chest: [30, 0, 0], arms: [.2, -.2, .95], fores: [-.3, -.3, .9], head: [14, 0, 0], root: [0, -.12, .26], kL: [0, 0, .3] }, 'i'], [.6, { chest: [26, 0, 0] }]] },
    fuse: { dur: 1.1, hold: true, ev: [[0, 'inhale'], [1.05, 'boom']], keys: [[.2, { arms: [.7, -.2, .6], fores: [-.6, .3, .7], chest: [10, 0, 0], head: [-26, 0, 0], jaw: [30, 0, 0], root: [0, -.16, 0], kL: [.08, 0, .1], kR: [.08, 0, -.05] }], [1.1, { arms: [.95, .3, -.2], fores: [.8, .6, .2], chest: [-26, 0, 0], head: [-40, 0, 0], root: [0, .05, 0] }, 'i']] } },
};

export const mourner = {
  gait: { walk: .9, runAt: 3.0, stride: 1.2, runStride: 2.9, armSwing: .04, lean: 2, runLean: 30, weave: .04, bob: .7, twist: .6, twitch: .5, sway: 1.4 }, stance: { fL: [-.80, .55, .60], fR: [-.80, .55, .60] },
  runPose: { aL: [.45, .30, .84], aR: [.45, .45, .77], fL: [.15, .30, .94], fR: [.10, .10, .99], hL: [.1, .1, .99], hR: [.1, .2, .97], neck: [-20, 0, 0], head: [-26, 0, 0], jaw: [46, 0, 0] },
  chains: [cloth(['hair1', 'hair2', 'hair3'], { stiff: 3, grav: 10, drag: 1.9, len: .33, wind: 2 }), cloth(['gwn1', 'gwn2', 'gwn3'], { stiff: 3, grav: 6, drag: 1.7, len: .26, wind: 1.4 })],
  pose(r, st, dt, add) { const q = 1 - r.run, s = Math.max(0, wob(r.t * .8 + r.seed)) * q, k = Math.sin(r.t * 13) * s; add('chest', k * 4 + 3 * s, 0, 0); add('head', k * 5, 0, 0); add('clavL' in r.ci ? 'clavL' : 'neck', k * 2, 0, 0); },
  clips: { ...stag, ...rise,
    scream: { dur: 1.48, ev: [[.48, 'scream']], keys: [[0.43, { chest: [20, 0, 0], head: [16, 0, 0], root: [0, -.10, 0] }], [0.57, { chest: [-34, 0, 0], spine: [-14, 0, 0], neck: [-20, 0, 0], head: [-34, 0, 0], jaw: [60, 0, 0], arms: [.92, -.15, -.10], fores: [.70, .50, .50], hands: [.4, .7, .6], root: [0, .05, 0] }, 'e'], [0.88, { head: [-34, 10, 6], chest: [-32, 0, 0] }], [1.23, { head: [-30, -10, -6], chest: [-26, 0, 0], jaw: [50, 0, 0] }]] },
    atk: { dur: .66, ev: [[.20, 'whoosh'], [.32, 'hit']], keys: [[.18, { chest: [-16, -20, 0], arms: [.60, .75, .10], fores: [.20, .95, .10], hands: [.1, .8, .5], neck: [-10, 0, 0], head: [-20, 0, 0], jaw: [50, 0, 0], root: [0, .02, -.08] }], [.32, { chest: [40, 14, 0], arms: [.10, -.30, .95], fores: [-.05, -.70, .70], hands: [0, -.9, .4], head: [-24, 0, 0], jaw: [50, 0, 0], root: [0, -.14, .20], kL: [0, 0, .26] }, 'i'], [.48, { chest: [42, 14, 0] }]] } },
};

const claws = { arms: [.60, -.66, .45], fores: [.06, -.30, .95], hands: [-.10, -.55, .83] };
export const inward_crown = {                                               // walks like a man who has forgotten how, runs like something that never was one
  gait: { walk: 1.3, runAt: 3.8, stride: 1.35, runStride: 2.7, duty: .6, runDuty: .42, lift: .16, runLift: .30, armSwing: .26, lean: 10, runLean: 26, weave: .10, bob: 1.4, twist: 1.3, twitch: 1.0, loll: 8, crouch: .16, sway: 1.7 },
  stance: { ...claws, chest: [24, 0, 0], spine: [10, 0, 0], neck: [-16, 0, 0], head: [-10, 0, 0] }, runPose: { arms: [.55, -.35, .75], fores: [-.05, -.10, .99], chest: [10, 0, 0], head: [-14, 0, 0] },
  clips: { ...stag, ...rise,
    atk: { dur: .72, ev: [[.20, 'whoosh'], [.32, 'hit']], keys: [[.21, { root: [0, -.02, -.12], chest: [-14, -30, 0], aR: [.80, .55, -.10], fR: [.3, .9, .2], hR: [.1, .9, .3], aL: [.6, -.5, .6], head: [-24, 20, 0] }], [.32, { root: [0, -.12, .20], chest: [34, 26, 0], spine: [12, 8, 0], aR: [-.05, -.35, .94], fR: [-.45, -.60, .66], hR: [-.4, -.8, .4], head: [10, -16, 0], kL: [.02, 0, .28] }, 'i'], [.46, { root: [0, -.12, .18], chest: [34, 38, 0] }, 'o']] },
    atk2: { dur: .95, ev: [[.30, 'whoosh'], [.42, 'hit'], [.56, 'hit']], keys: [[.28, { root: [0, .02, -.14], chest: [-26, 0, 0], head: [-34, 0, 0], arms: [.85, .45, .0], fores: [.4, .85, .3], hands: [.1, .8, .6] }], [.42, { root: [0, -.10, .22], chest: [30, 0, 0], head: [34, 0, 0], neck: [20, 0, 0], arms: [.12, -.30, .95], fores: [-.45, -.25, .85], hands: [-.6, -.4, .6] }, 'i'], [.56, { root: [0, -.12, .26], chest: [36, 0, 0], head: [44, 0, 10], neck: [24, 0, 0] }, 'i'], [.70, { root: [0, -.10, .2], head: [30, 0, -10] }]] },
    leap: { dur: 1.0, full: true, ev: [[.34, 'jump'], [.80, 'hit']], keys: [[.32, { root: [0, -.38, -.20], chest: [22, 0, 0], head: [-26, 0, 0], arms: [.5, -.7, -.5], fores: [.2, -.6, .4] }], [.50, { root: [0, .10, .1], chest: [-14, 0, 0], head: [-20, 0, 0], arms: [.6, .70, .40], fores: [.1, .7, .7], hands: [0, .4, .9], kL: [.1, .25, -.25], kR: [.1, .35, -.30] }, 'o'], [.80, { root: [0, -.30, .12], chest: [44, 0, 0], head: [10, 0, 0], arms: [.25, -.45, .85], fores: [-.1, -.8, .6], hands: [-.1, -.9, .3], feet: [.04, 0, 0] }, 'i'], [1.0, { root: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]] } },
};
/** What the Vampire becomes when the chalice is full. */
export const vampire_horror = {
  gait: { walk: 1.6, runAt: 4.6, stride: 1.5, runStride: 3.2, armSwing: .16, lean: 8, runLean: 24, weave: .06, bob: 1.1, twist: 1.1, crouch: .08, sway: 1.3, breath: 1.4, breathe: 1.8 }, stance: { ...claws, arms: [.62, -.70, .30], chest: [12, 0, 0], neck: [-8, 0, 0] }, runPose: { arms: [.66, -.58, -.30], fores: [.2, -.5, .8] },
  clips: { ...stag, rise: { dur: 1.1, fade: .02, ev: [[.3, 'roar']], keys: [[0, { root: [0, -.5, 0], chest: [50, 0, 0], head: [30, 0, 0], arms: [.2, -.5, .8], fores: [-.6, .3, .7] }], [.42, { root: [0, .05, 0], chest: [-26, 0, 0], head: [-28, 0, 0], arms: [.95, .25, -.20], fores: [.85, .30, .30], hands: [.7, .6, .3] }, 'o'], [.85, { chest: [-22, 0, 0], arms: [.95, .2, -.2], head: [-24, 0, 0] }]] } },
};
Object.assign(vampire_horror.clips, { swing1: inward_crown.clips.atk, swing2: { dur: .72, ev: inward_crown.clips.atk.ev, keys: [[.21, { root: [0, -.02, -.12], chest: [-14, 30, 0], aL: [.80, .55, -.10], fL: [.3, .9, .2], hL: [.1, .9, .3], aR: [.6, -.5, .6] }], [.32, { root: [0, -.12, .20], chest: [34, -26, 0], spine: [12, -8, 0], aL: [-.05, -.35, .94], fL: [-.45, -.60, .66], hL: [-.4, -.8, .4], kR: [.02, 0, .28] }, 'i'], [.46, { root: [0, -.12, .18], chest: [34, -38, 0] }, 'o']] }, swing3: inward_crown.clips.atk2, leap: inward_crown.clips.leap, cast: { dur: .6, ev: [[.2, 'cast']], keys: [[.12, { chest: [16, 0, 0], arms: [.3, -.5, .7], fores: [-.5, .2, .8] }], [.25, { chest: [-16, 0, 0], arms: [.95, .10, .10], fores: [.8, .4, .4], head: [-14, 0, 0] }, 's'], [.42, { chest: [-14, 0, 0], arms: [.95, .1, .1] }]] } });
for (const k of ['push', 'raise', 'slam', 'throw', 'roar']) vampire_horror.clips[k] = vampire_horror.clips.cast;

export const lintel_god = {
  gait: { walk: 1.7, runAt: 9, stride: 1.25, armSwing: .10, lean: 3, crouch: .02, weave: .07, bob: 1.4, twist: .7, lift: .16, breath: .9, breathe: 1.2, sway: 1.2 }, stance: { arms: [.36, -.92, .08], fores: [-.06, -.95, .30], chest: [0, 0, 0] },
  extra: ['ribL', 'ribR', 'heart', 'lintel'], chains: [cloth(['ban1', 'ban2', 'ban3'], { stiff: 2, grav: 6, drag: 1.6, len: .55 })],
  pose(r, st, dt, add) { const o = r.open || 0, b = Math.sin(r.t * .9) * .5 + .5, h = Math.max(0, Math.sin(r.t * (2.6 + o * 3))) ** 4; r.ribO = (r.ribO || 0) + (o - (r.ribO || 0)) * Math.min(1, dt * 5); const w = b * 9 + r.ribO * 46; add('ribL', 0, w, 0); add('ribR', 0, -w, 0); r.sc[r.id.heart] = 1 + h * .16 + r.ribO * .25; add('lintel', 0, 0, Math.sin(r.ph * TAU) * -2.5 * r.moveW); add('jaw', b * 6, 0, 0); },
  clips: {
    rise: { dur: 4.2, full: true, fade: .01, out: .5, ev: [[.4, 'quake'], [1.6, 'quake'], [2.9, 'roar']], keys: [[0, { root: [0, -.62, 0], hips: [20, 0, 0], chest: [46, 0, 0], head: [30, 0, 0], arms: [.5, -.8, .5], fores: [.0, -.9, .5], kL: [.1, 0, .2], kR: [.1, 0, -.2] }], [.8, { root: [0, -.60, 0], chest: [46, 0, 4] }], [2.2, { root: [0, -.12, 0], hips: [6, 0, 0], chest: [18, 0, 0], head: [20, 0, 0], arms: [.5, -.85, .2], fores: [.0, -.9, .4], kL: [.05, 0, .1], kR: [.05, 0, -.1] }], [2.9, { root: [0, .02, 0], chest: [-16, 0, 0], head: [-20, 0, 0], jaw: [44, 0, 0], arms: [.90, -.30, -.20], fores: [.60, -.50, .50], hips: [0, 0, 0] }, 'o'], [3.7, { chest: [-14, 0, 0], head: [-20, 0, 0], jaw: [40, 0, 0], arms: [.9, -.26, -.2] }]] },
    atk: { dur: 1.9, ev: [[.72, 'whoosh'], [.98, 'hit']], keys: [[.74, { chest: [-20, -30, 0], spine: [-8, -8, 0], hips: [0, -8, 0], aR: [.55, .82, .10], fR: [.10, .96, .05], hR: [0, .9, .4], aL: [.6, -.7, .3], root: [0, 0, -.10], head: [0, 16, 0], jaw: [20, 0, 0] }], [.98, { chest: [48, 14, 0], spine: [18, 6, 0], hips: [8, 6, 0], aR: [.14, -.40, .92], fR: [.0, -.84, .55], hR: [0, -.5, .86], aL: [.8, -.5, -.2], root: [0, -.24, .16], kL: [.04, 0, .30], head: [-20, 0, 0], jaw: [30, 0, 0] }, 'i'], [1.4, { chest: [46, 14, 0], root: [0, -.24, .16] }], [1.7, { chest: [14, 4, 0], root: [0, -.06, .04] }]] },
    atk2: { dur: 1.8, ev: [[.55, 'whoosh'], [.84, 'hit']], keys: [[.62, { chest: [10, 50, 0], spine: [4, 16, 0], hips: [0, 10, 0], aL: [.98, .05, -.20], fL: [.90, .0, -.40], hL: [.9, .1, -.3], aR: [.5, -.7, .5], root: [.04, -.10, 0], head: [0, -36, 0] }], [.86, { chest: [28, -36, 0], spine: [8, -14, 0], hips: [6, -10, 0], aL: [.20, -.46, .86], fL: [-.30, -.60, .74], hL: [-.6, -.2, .7], aR: [.8, -.5, -.3], root: [-.03, -.20, .10], kR: [.04, 0, .24], head: [0, 24, 0] }, 'i'], [1.1, { chest: [28, -60, 0], aL: [-.20, -.55, .80], fL: [-.80, -.4, .45] }, 'o']] },
    slam: { dur: 2.4, ev: [[.80, 'whoosh'], [1.12, 'hit']], keys: [[.86, { chest: [-28, 0, 0], spine: [-10, 0, 0], arms: [.40, .90, .10], fores: [.0, .98, -.10], hands: [0, .9, .3], root: [0, .04, -.10], head: [-10, 0, 0], jaw: [40, 0, 0] }], [1.12, { chest: [56, 0, 0], spine: [20, 0, 0], hips: [10, 0, 0], arms: [.20, -.40, .90], fores: [.0, -.90, .44], hands: [0, -.5, .8], root: [0, -.34, .12], feet: [.08, 0, 0], head: [-26, 0, 0] }, 'i'], [1.8, { chest: [54, 0, 0], root: [0, -.34, .12] }], [2.2, { chest: [12, 0, 0], root: [0, -.05, 0] }]] },
    breathe: { dur: 3.6, ev: [[.4, 'inhale'], [1.3, 'cast'], [1.5, 'cast'], [1.7, 'cast'], [1.9, 'cast'], [2.1, 'cast'], [2.3, 'cast'], [2.5, 'cast'], [2.7, 'cast']], keys: [[1.1, { chest: [-28, 0, 0], spine: [-12, 0, 0], arms: [.92, -.10, -.36], fores: [.60, -.60, .30], head: [-14, 0, 0], jaw: [10, 0, 0], root: [0, .02, -.08] }], [1.35, { chest: [4, 0, 0], arms: [.95, -.20, -.20], fores: [.6, -.7, .4], head: [10, 0, 0], jaw: [50, 0, 0], root: [0, -.08, .06] }, 'o'], [2.8, { chest: [6, 0, 0], head: [10, 0, 0], jaw: [50, 0, 0] }], [3.3, { chest: [16, 0, 0], jaw: [10, 0, 0] }]] },
    stagger: { dur: 3.4, ev: [[.3, 'quake']], keys: [[.35, { root: [0, -.40, 0], hips: [10, 0, 0], chest: [40, 0, 8], head: [30, 0, 0], arms: [.5, -.7, .6], fores: [.1, -.95, .3], kL: [.08, 0, .30], kR: [.06, .08, -.36] }, 'i'], [2.7, { root: [0, -.42, 0], chest: [44, 0, 6], head: [34, 0, 0] }], [3.4, { root: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]] },
    die: { dur: 4.0, hold: true, full: true, ev: [[.2, 'roar'], [1.4, 'quake'], [2.6, 'quake'], [2.7, 'boom']], keys: [[.5, { chest: [-30, 0, 0], head: [-34, 0, 0], jaw: [54, 0, 0], arms: [.9, .2, -.1], fores: [.6, .6, .3], root: [0, 0, -.06] }], [1.4, { root: [0, -.50, 0], hips: [10, 0, 0], chest: [20, 0, 0], head: [20, 0, 0], arms: [.5, -.8, .3], fores: [.1, -.9, .4], kL: [.05, .12, -.24], kR: [.05, .12, -.30] }, 'i'], [2.0, { chest: [26, 0, 6], root: [0, -.50, 0], hips: [10, 0, 0] }], [2.65, { hips: [66, 0, 0], chest: [20, 0, 0], head: [-10, 20, 0], root: [0, -.80, .30], arms: [.8, .2, .55], fores: [.4, .5, .75], kL: [.1, .05, -.40], kR: [.1, .05, -.46] }, 'i'], [4, { hips: [68, 0, 0] }]] },
  },
};

// eight chains round the waist (tools/meshy/intake.py, skirt): front, front left, left ... clockwise from above
export const SKIRT = [cloth(['sk0a', 'sk0b', 'sk0c'], { wall: 'front', pad: .085 }), cloth(['sk1a', 'sk1b', 'sk1c'], { leg: 'L', wall: 'front', pad: .05 }), cloth(['sk2a', 'sk2b', 'sk2c'], { leg: 'L', stiff: 7 }), cloth(['sk3a', 'sk3b', 'sk3c'], { wall: 'back', pad: .05 }), cloth(['sk4a', 'sk4b', 'sk4c'], { wall: 'back', pad: .10, wind: 1.4 }), cloth(['sk5a', 'sk5b', 'sk5c'], { wall: 'back', pad: .05 }), cloth(['sk6a', 'sk6b', 'sk6c'], { leg: 'R', stiff: 7 }), cloth(['sk7a', 'sk7b', 'sk7c'], { leg: 'R', wall: 'front', pad: .05 })];
export const CREATURES = { paladin, hymn_husk, black_tongue, mandible_chanter, wax_priest, bell_acolyte, cantilever_hand, wicker_porter, mourner, inward_crown, lintel_god, vampire_horror };
for (const k in CREATURES) CREATURES[k].chains = SKIRT;

// ------------------------------------------------------------------------------------------------ what real bodies lend them (motion.js, cuts.js)
// go: how it stands, walks, runs. keep: what stays its own (0 recorded, 1 written; standing, walking, running). do: [the stroke and its moment (foes_moves.js),
// the channels of the written clip that are laid over it, more]. ev: when a clip has more to say than one moment.
const BODY = ['chest', 'spine', 'neck', 'head'], WAYS = (w, r = w) => ({ walk: { f: w }, run: { f: r } }), ARMS = (aL, fL, aR = aL, fR = fL, hL = fL, hR = fR) => ({ aL, fL, hL, aR, fR, hR });
const LIVES = {
  hymn_husk: { is: { w: 0, feel: 'lax' }, go: { idle: 'dead/idle', ...WAYS('axe/unarmed-walk-forward', 'dead/run'), over: { walk: 'dead/walk', w: .8 }, limp: .10, add: { chest: [6, 0, 0], head: [-14, 0, 0], neck: [-6, 0, 0] } }, gait: { step: .86 }, do: { atk: ['~maul@.4/1.05'], atk2: ['rake@.5/1.2'] } },
  black_tongue: { is: { w: 1, feel: 'lax' }, go: { idle: '~beast/idle', ...WAYS('beast/walking'), over: { walk: '~dead/walk', w: .6 }, limp: .05, keep: { neck: .7, head: .7, right: [0, .85, .85] }, add: { chest: [14, 0, 0], neck: [8, 0, 0] } }, gait: { step: .84, carry: { R: [4, 4], turn: [8, 8], nod: [9, 9], late: .14 } }, stance: { aR: [.30, -.90, .30], fR: [-.72, .40, .56] }, do: { atk: ['bite@.5/1.3', BODY] } },
  mandible_chanter: { is: { w: 0, feel: 'calm' }, go: { idle: 'magic/idle3', ...WAYS('magic/walk-forward'), keep: { neck: .8, head: .8, arms: [.6, .95], fores: [.5, .95], hands: [.5, .9] }, rest: .7 }, gait: { step: .74, carry: { L: [6, 6], R: [6, 6], turn: [9, 9], late: .16, hand: 1.5 } }, stance: ARMS([.86, -.42, .28], [.52, .58, .62], [.80, -.52, .30], [.46, .40, .78], [.4, .8, .3]), do: { cast: ['uplift@.62/1.78', ['head', 'neck'], { ev: [[.46, 'inhale'], [.62, 'cast'], [.8, 'cast'], [.98, 'cast']] }], atk: ['shove@.46/1.2'] } },
  wax_priest: { is: { w: 1, feel: 'calm' }, go: { idle: '~dead/idle', ...WAYS('~plain/walking'), over: { walk: '~dead/idle', w: .8 }, limp: .07, keep: { right: 1, head: .4 }, add: { chest: [14, 0, 0] }, rest: .7 }, gait: { step: .62, carry: { R: [5, 5], turn: [6, 6], late: .16 } }, do: { cast: ['~heave@.6/1.5', [], { ev: [[.3, 'inhale'], [.6, 'cast']] }], atk: ['~undertow@.5/1.35'] } },
  bell_acolyte: { is: { w: 1, feel: 'heavy' }, go: { idle: 'beast/idle', ...WAYS('~beast/walking'), keep: { right: [.5, .8, .8], hR: .8 }, add: { chest: [18, 0, 0], head: [-10, 0, 0] } }, gait: { step: .94, carry: { R: [14, 14], turn: [12, 12], late: .14, hand: 1.4 } }, do: { atk: ['twin1@.56/1.4'], cast: ['beckon@.45/1.6', ['hR'], { ev: [[.453, 'cast'], [.853, 'toll']] }] } },
  cantilever_hand: { is: { w: 2, feel: 'heavy' }, go: { idle: 'beast/breathing-idle', ...WAYS('~axe/unarmed-walk-forward'), over: { walk: '~dead/walk', w: .6 }, limp: .12, keep: { right: [1, 1], chest: .5, spine: .5 } }, gait: { step: .9, carry: { R: [5, 5], turn: [9, 9], late: .16 } }, do: { atk: ['cleave@.78/2.1'], atk2: ['fell@.62/1.7'] } },
  wicker_porter: { is: { w: 1, feel: 'fat' }, go: { idle: 'plain/idleb', ...WAYS('axe/unarmed-walk-forward', 'plain/running'), limp: .06, keep: { arms: .9, fores: .9, hands: .8, chest: .5 }, add: { chest: [10, 0, 0] } }, gait: { step: .66, leap: .72, carry: { L: [5, 9], R: [5, 9], turn: [8, 8], late: .12 } }, do: { atk: ['stomp@.46/1.2', ['arms', 'fores']], fuse: ['hunch@1.05/1.3', ['arms', 'fores', 'head'], { as: 'boom', ev: [[.01, 'inhale'], [1.05, 'boom']], toil: { from: .25, hz: 21, a: 5 } }] } },
  mourner: { is: { w: 0, feel: 'ghost' }, go: { idle: 'magic/idle4', ...WAYS('magic/walk-forward', 'dead/run'), keep: { arms: [1, .95, 0], fores: [1, .95, 0], hands: [1, .95, .1], head: [.7, .6, 0], neck: [.7, .6, 0] }, add: { chest: [6, 0, 0] }, rest: .5 }, gait: { step: .8 }, do: { scream: ['scream@.39/1.48', [], { as: 'scream' }], atk: ['~tear@.42/1.05'] } },
  inward_crown: { is: { w: 0, feel: 'lithe' }, go: { idle: '~beast/idle2', ...WAYS('beast/walking', 'dead/running-crawl'), add: { chest: [10, 0, 0] } }, gait: { leap: 1.34 }, do: { atk: ['hook@.42/1.05'], atk2: ['claw>bite@.5/1.35', [], { ev: [[.38, 'whoosh'], [.5, 'hit'], [.64, 'hit']] }], leap: ['smash@.8/1.5', [], { leap: true, ev: [[.34, 'jump'], [.8, 'hit']] }] } },
  lintel_god: { is: { w: 2, feel: 'heavy' }, go: { idle: 'beast/breathing-idle', ...WAYS('beast/walking'), limp: .04, keep: { head: .3, arms: [0, .6], fores: [0, .6] }, add: { chest: [6, 0, 0] }, rest: .7 }, gait: { step: 1.18, carry: { L: [13, 13], R: [13, 13], turn: [15, 15], late: .13 } }, do: { atk: ['~cleave@.98/2.3', [], { ev: [[.72, 'whoosh'], [.98, 'hit']] }], atk2: ['~gyre@.84/2.0', [], { ev: [[.55, 'whoosh'], [.84, 'hit']] }], slam: ['smash@1.12/2.6', [], { ev: [[.8, 'whoosh'], [1.12, 'hit']] }], breathe: ['hunch>roar@1.3', [], { last: 1.9, toil: { hz: 8, a: 5, push: 9 }, ev: [[.4, 'inhale'], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => [1.3 + k * .2, 'cast'])] }] } },
  vampire_horror: { go: { idle: 'beast/idle2', ...WAYS('beast/walking', 'beast/run'), add: { chest: [8, 0, 0] } }, do: { swing1: ['rake@.34'], swing2: ['~maul@.32'], swing3: ['hook@.42'], leap: ['smash@.8', [], { leap: true, ev: [[.34, 'jump'], [.8, 'hit']] }], roar: ['roar@.3', [], { as: 'cast' }], raise: ['flex@.3', [], { as: 'cast' }], slam: ['maul@.3', [], { as: 'cast' }] } },
};
const HURTS = [['axe/react-large-gut', .08, .8], ['magic/react-large-from-front', .08, .8], ['axe/block-react-large', .06, .7], ['magic/react-small-from-front', .05, .75], ['bow/react-small-from-headshot', .05, .7], ['great/impact2', .05, .75], ['great/impact3', .05, .75], ['sword/impact2', .05, .75], ['great/impact5', .05, .7], ['sword/impact', .05, .65]], GIVE = { lax: 1.35, loose: 2, heavy: 1.15, iron: 1.9, fat: 1.2, lithe: 1.75, calm: 1.4, ghost: 1.3 };
/** How a body winces and the ways it goes down: each its own pick of the recordings (foes_moves.js: FALLS). */
function common(name, W, n, is = {}) {
  const v = GIVE[is.feel?.of || is.feel] || 1.7, q = HURTS.length, [a, b] = [HURTS[(n * 3) % q], HURTS[(n * 3 + 4 + (n % 3)) % q]]; Object.assign(W, { hurt: { ...reel(...a, v), fade: .13 }, hurt2: { ...reel(...b, v), fade: .13 }, hurtB: { ...SMALL.hurtB, fade: .13 }, hurtL: { ...SMALL.hurtL, fade: .13 }, hurtR: { ...SMALL.hurtR, fade: .13 } }); for (const x of Object.keys(W)) if (/^die[BFS]/.test(x)) delete W[x];
  const mine = (FALLS[name] || 'B B2,F F2,S S2').split(','); ['dieB', 'dieF', 'dieS'].forEach((f, j) => mine[j].split(' ').forEach((x, i) => (W[f + (i ? i + 1 : '')] = DEATHS['die' + x])));
}
/** The channels of a written clip that go on over a stroke, in time with it. */
function over(C, was, own, at) { const pair = { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'] }, has = (x) => own.includes(x) || pair[x]?.some((q) => own.includes(q)), e = was?.ev?.find((v) => /hit|cast|boom|scream/.test(v[1])), k = at / (e?.[0] || at), keys = (was?.keys || []).map(([t, v, s]) => [+(t * k).toFixed(3), Object.fromEntries(Object.entries(v).filter(([x]) => has(x))), s]).filter((v) => Object.keys(v[1]).length); if (keys.length) C.keys = keys; return C; }
Object.entries(LIVES).forEach(([k, { is = {}, go, gait, stance, do: does }], n) => {
  const C = CREATURES[k], W = C.clips; C.moves = go; for (const q in does) { const [spec, own = [], { ev, ...o } = {}] = does[q], [s, d] = spec.split('/'), at = +s.split('@')[1]; W[q] = over(strike(s, { w: is.w ?? 0, dur: +d || 0, ...o }), W[q], own, at); if (ev) W[q].ev = ev; if (o.toil && !o.last) W[q].toil = o.toil; }
  if (C !== vampire_horror) { const v = FOES[k], E = v?.speed || 2.4; Object.assign(C, { kind: Foe, feel: is.feel, stance: { ...C.stance, ...stance }, gait: { ...C.gait, walk: +(E * .62).toFixed(2), runAt: v?.runs ? +(E * .9).toFixed(2) : 9, ...gait } }); } if (C !== lintel_god) common(k, W, n, is);
});
lintel_god.clips.stagger.toil = { from: .35, hz: 3.4, a: 4 };
lintel_god.clips.die = take('bow/death-forward1', .1, 3, { rate: .6, hold: true, full: true, fade: .15, ev: [[.2, 'roar'], [1.4, 'quake'], [2.5, 'fall'], [2.6, 'quake'], [2.7, 'boom']] });
Object.assign(CREATURES, broodOf(SKIRT, (k, W, n, is) => { common(k, W, n + 3, is); W.rise = rise.rise; }));
Object.assign(CREATURES, WILD_BEASTS);                                                        // on four legs: they have a rig of another kind
ownFoes(CREATURES);                                                                                 // what only one of them does: own_foes.js
settle(CREATURES);                                                                                  // and how each of them carries himself: carriage.js
/** The bodies of a land that is only fetched when somebody goes there (lands/bring.js). */
export function learn(L) {
  Object.assign(FALLS, L.falls); Object.assign(OWN_FOES, L.own); if (L.aim) aims(L.aim); const N = joined(L, SKIRT, (k, W, n, is) => { common(k, W, n + 3, is); W.rise = rise.rise; }); Object.assign(CREATURES, N, L.beasts); ownFoes(CREATURES, Object.keys(L.own)); if (L.lines) lines(L.lines); settle(CREATURES, Object.keys(N));
}
learn(AVERIL_MOVES);                                                                                // the rival of the main story
