import { act, bent, fist, late, poise, warded } from './kit.js'; import WARD from './gunner_ward.js';
import { acts, limbs } from './poses.js';

// gunner: a man who has done this before breakfast: hip cocked, chest back, one muzzle at the sky and the other already on you; the kick goes through him down to the back heel
const GU = { hips: [-2, -14, -5], spine: [-2, 4, 4], chest: [-4, 10, 2], head: [2, 4, 0], kL: [.05, 0, .14], kR: [.05, 0, -.08], root: [-.05, -.03, -.03], aR: [.60, -.80, .04], fR: [.08, .46, .88], hR: [.10, .88, .46], aL: [.40, -.88, -.06], fL: [.04, -.30, .95], hL: [.04, -.12, .99], ...fist(70, 70) };
/** A recording keeps the boots and the seat; the back, the arms and the eyes are written over it as one sees them. */
const over = (A, G) => done(late(A, () => G.keys.map(([t, v, e]) => [t, Object.fromEntries(Object.entries(v).filter(([k]) => !/^(root|kL|kR)$/.test(k))), e])));
/** The same with the seat written over it too, and a boot from where `more` says it (channels as the rig has them, null: the recording's). */
const kick = (A, G, more) => done(late(A, () => [...G.keys.map(([t, v, e]) => [t, Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'kL' && k !== 'kR')), e]), ...more].sort((a, b) => a[0] - b[0])));
const told = acts(GU, limbs([.004, 1.435, .007], [[.047, 1.478, .008], [.213, 1.478, -.016], [.301, 1.261, -.023], [.43, 1.064, .026], [.463, .986, .046]], [[-.035, 1.486, .004], [-.197, 1.486, -.018], [-.297, 1.257, -.019], [-.426, 1.056, .029], [-.452, .979, .048]]));
/** Nobody folds up: what is written below was written for a back bent double and boots a metre apart. It is made upright HERE, before the arms are reckoned from the back, so that a muzzle points where it was told to. (bearing.js straightens what is typed afterwards, and then every arm rises by as much as the back does; `done` tells it that there is nothing left to do.) */
const rise = (p) => { const o = { ...p }, by = (k, f) => { if (o[k]) o[k] = o[k].map((v, i) => { const b = GU[k]?.[i] || 0; return b + (v - b) * f(v - b, i); }); }; if (o.hips) o.hips = [o.hips[0] * .42, o.hips[1], o.hips[2]]; if (o.chest) o.chest = [o.chest[0] * .52, o.chest[1], o.chest[2]]; by('root', (v, i) => (i === 1 && v < 0 ? .72 : i === 2 ? .85 : 1)); for (const k of ['kL', 'kR']) by(k, (v, i) => [.45, 1, .80][i]); return o; };
const done = (c) => { const get = Object.getOwnPropertyDescriptor(c, 'keys').get || ((K) => () => K)(c.keys); return Object.defineProperty(c, 'keys', { enumerable: true, configurable: false, get }); };
/** The barrel of the model looks TILT degrees higher than the hand that holds it: whatever a hand is told to point at, the muzzle points at. */
const TILT = 6, sight = (h) => { const l = Math.hypot(...h), [x, y, z] = h.map((v) => v / l), f = Math.hypot(x, z), a = TILT * f * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = f > .05 ? 1 / f : 0; return [x * c + x * y * k * s, y * c - f * s, z * c + z * y * k * s]; }, aimed = (w) => (!w ? w : Array.isArray(w) ? (w[2] ? [w[0], w[1], sight(w[2])] : w) : w.h ? { ...w, h: sight(w.h) } : w);
const gu = (dur, ev, keys, { low, ...o } = {}) => done(told(dur, ev, keys.map(([t, p, ...e]) => { const q = low ? { ...p } : rise(p); for (const k of ['L', 'R']) if (q[k]) q[k] = aimed(q[k]); return [t, q, ...e]; }), o));
/** The same point or direction once the whole of him has turned y degrees to his left. */
const turn = (y, [a, b, c]) => { const w = y * Math.PI / 180, S = Math.sin(w), C = Math.cos(w); return [a * C + c * S, b, c * C - a * S]; };
/** An arm that points: up and to his left, in degrees. */
const at = (up, left = 0) => { const a = up * Math.PI / 180, b = left * Math.PI / 180, d = [Math.sin(b) * Math.cos(a), Math.sin(a), Math.cos(b) * Math.cos(a)]; return [d, d, d]; };
const SKY = [[-.62, -.76, .20], [-.20, .60, .78], [-.10, .96, .26]], HIP = [[.52, -.84, -.12], [.20, -.36, .92], [.10, -.10, .99]], LOWR = [[-.56, -.82, .06], [-.20, -.40, .90], [-.10, -.20, .97]];      // the right one at the sky, the left one at the hip; the right one let down
export default warded({
  // a man at a bar: one hip out, the head aslant
  poise: poise(7.8, { root: [-.09, 0, -.03], hips: [-4, -8, -8], spine: [-2, 2, 8], chest: [-4, 9, 12], neck: [0, -4, 0], head: [0, -8, -11], kL: [.07, .005, .02], aL: [.62, -.78, -.06], fL: [.30, -.58, .76], hL: [.30, -.44, .85], aR: [.78, -.62, .06], fR: [.08, .46, .88], hR: [.10, .88, .46] }, { root: [-.04, 0, 0], hips: [-2, -5, -5], chest: [-2, 7, 5], neck: [0, 6, 0], head: [2, 18, 2], aR: [.62, -.78, -.02], fR: [.16, .04, .98], hR: [.12, .52, .84] }),
  stance: GU,
  runPose: { root: [0, -.025, 0], hips: [-4, 0, 0], spine: [-13, 0, 0], chest: [-17, -10, 0], head: [-6, 0, 0], ...bent(12, { aR: [.44, -.70, .56], fR: [.02, .52, .85], hR: [.06, .90, .42], aL: [.60, -.76, -.24], fL: [.36, -.36, .86], hL: [.32, -.14, .94] }) },
  gait: { step: 1.04, leap: .81, carry: { L: [15, 16], R: [14, 8], turn: [12, 2], hand: 1.3 }, walk: 2.2, lean: 0, bob: 1.3, twist: 1.3, sway: .7, armSwing: .16 },
  moves: { ward: true, lock: true, idle: ['bow/unarmed-idle1'], walk: { f: 'axe/unarmed-walk-forward', b: 'bow/walk-back', l: 'bow/walk-left', r: 'bow/walk-right' }, keep: { hips: [.8, .2, 0], spine: [.6, .2, .4], chest: [.6, .3, .4], root: [.9, .35, 0], kL: [1, 0, 0], kR: [1, 0, 0], arms: 1, fores: 1, hands: 1 } },
  clips: {
    // the right one is brought up in front of his eye, speaks, and climbs: wrist, elbow, shoulder
    swing1: act('strike/attack-pistol-fire', [[0, .02], [.10, .13], [.15, .16], [.22, .24], [.48, .90]], [[.14, 'cast']], { out: .22, full: true, keys: [[.15, { chest: [2, 0, 0] }], [.20, { chest: [-6, -4, 0] }], [.31, { chest: [-2, 0, 0] }], [.48, { chest: [0, 0, 0] }]], aim: [
      [.08, { aR: [.20, -.46, .86], fR: [-.14, -.06, .99], hR: [.0, -.10, .99], aL: [.10, -.64, .76], fL: [-.22, -.10, .97], hL: [-.21, -.10, .97] }], [.155, { aR: [.0, -.26, .97], fR: [-.10, -.08, .99], hR: [.0, -.10, .99], aL: [.21, -.73, .65], fL: [-.09, -.25, .96], hL: [-.09, -.28, .95] }],
      [.20, { aR: [.06, -.10, .99], fR: [-.08, .22, .97], hR: [-.02, .56, .83], aL: [.24, -.70, .67], fL: [-.05, -.21, .98], hL: [-.05, -.20, .98] }], [.31, { aR: [.18, -.60, .78], fR: [-.12, -.10, .98], hR: [.0, -.06, 1], aL: [.08, -.74, .67], fL: [-.24, -.16, .96], hL: [-.21, -.10, .97] }],
      [.40, { aR: [.34, -.84, .42], fR: [-.06, -.04, .99], hR: [.02, .10, .99], aL: [.40, -.88, .24], fL: [-.06, -.24, .97], hL: [.02, -.14, .99] }], [.48, { aR: [.44, -.86, .26], fR: [.0, .20, .98], hR: [.04, .42, .91], aL: [.42, -.90, .10], fL: [.0, -.28, .96], hL: [.02, -.14, .99] }]] }),
    // the left one after it, side on, one long level line from shoulder to muzzle
    swing2: act('~strike/attack-pistol-shoot', [[0, .01], [.10, .10], [.15, .13], [.24, .22], [.50, .70]], [[.15, 'cast']], { out: .22, full: true, keys: [[.10, { chest: [2, -22, 0], hips: [0, -10, 0] }], [.16, { chest: [2, -26, 0], hips: [0, -12, 0] }], [.21, { chest: [-6, -18, 0], hips: [0, -10, 0] }], [.30, { chest: [-2, -20, 0], hips: [0, -9, 0] }], [.46, { chest: [0, 0, 0], hips: [0, 0, 0] }]], aim: [[.09, { aL: [.70, -.12, .70], fL: [.66, -.08, .75], hL: [.68, -.12, .72], aR: [.40, -.86, -.30], fR: [-.44, .06, .90], hR: [-.48, -.06, .87] }], [.165, { aL: [.70, -.12, .70], fL: [.66, -.10, .75], hL: [.67, -.12, .73] }], [.21, { aL: [.70, .14, .70], fL: [.66, .26, .71], hL: [.60, .56, .58] }], [.30, { aL: [.68, .0, .73], fL: [.64, .02, .77], hL: [.66, .02, .75], aR: [.40, -.86, -.30], fR: [-.44, .10, .89], hR: [-.46, .10, .88] }], [.40, { aL: [.66, -.56, .50], fL: [.44, -.10, .89], hL: [.42, .02, .90], aR: [.56, -.76, -.10], fR: [-.24, .26, .93], hR: [-.24, .40, .88] }], [.50, { aL: [.62, -.78, .0], fL: [.40, -.44, .80], hL: [.40, -.24, .88], aR: [.72, -.68, .06], fR: [.0, .46, .88], hR: [.0, .72, .69] }]] }),
    // both at once, from the hip: he sits into it, and it throws his arms wide open and him half a step back
    swing3: gu(.68, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { hips: [8, -10, 2], chest: [22, -8, 0], look: [-2, 0, 0], root: [-.02, -.16, -.06], kL: [.06, .04, .22], kR: [.06, 0, -.12], R: [[-.50, -.56, -.64], [-.20, -.10, .97], [-.05, .20, .97]], L: [[.50, -.56, -.64], [.20, -.10, .97], [.05, .20, .97]] }, 'o'],
      [.175, { hips: [8, -4, 2], chest: [16, 0, 0], look: [-2, 0, 0], root: [0, -.20, .13], kL: [.07, 0, .32], R: [[-.24, -.60, .76], [.02, -.04, 1], [0, 0, 1]], L: [[.24, -.60, .76], [-.02, -.04, 1], [0, 0, 1]] }, 's'],
      [.215, { hips: [0, -6, 0], chest: [-6, -6, 0], root: [0, -.17, -.02], R: [[-.60, -.20, .76], [-.34, .34, .88], [-.20, .60, .77]], L: [[.60, -.30, .74], [.34, .24, .91], [.20, .50, .84]] }, 'l'],
      [.27, { hips: [-8, -8, 0], chest: [-26, -12, 3], look: [4, 0, 0], root: [-.01, -.14, -.22], kL: [.06, .06, .22], kR: [.07, 0, -.40], R: [[-.96, -.12, .24], [-.90, .22, .38], [-.78, .60, .16]], L: [[.95, -.20, .24], [.90, .14, .40], [.80, .54, .24]] }, 'l'],
      [.44, { hips: [2, -10, 0], chest: [8, -6, 0], look: [0, 0, 0], root: [-.02, -.16, -.13], kL: [.05, 0, .16], kR: [.06, 0, -.30], R: [[-.74, -.62, .24], [-.50, .0, .86], [-.36, .30, .88]], L: [[.74, -.64, .20], [.50, -.10, .86], [.38, .14, .91]] }]]),
    // he does not shoot at them, he punches the bullet in: side on, both barrels level all the while, the off gun waiting at its own ribs; then the whole shoulder goes out behind the muzzle, wrist locked, the back heel off the boards. The shot throws the arm up and the shoulder open like a barn door, and by then the other barrel is already out on them
    swing4: kick(act('gunner/attack-straight-shot', [[0, .14], [.08, .21], [.15, .31], [.25, .60], [.50, 1.0]], [[.06, 'whoosh'], [.16, 'cast']]), gu(.50, [], [
      [.06, { hips: [2, -22, 0], chest: [4, -30, 0], look: [2, 0, 0], R: [[-.72, -.54, -.10], [.10, -.02, .99], [0, .04, 1]], L: { to: [.26, -.18, .26], pole: [.8, -.2, -.6], h: [0, .06, 1] } }, 'o'],
      [.11, { hips: [4, -4, 0], chest: [8, 6, 0], R: [[-.36, -.30, .88], [.06, -.04, 1], [0, .02, 1]] }, 'l'],
      [.145, { hips: [6, 8, 0], chest: [12, 34, 0], look: [4, 0, -8], R: at(1), L: { to: [.26, -.16, .14], pole: [.8, -.2, -.6], h: [.04, .08, .99] } }, 'l'],
      [.165, { hips: [6, 8, 0], chest: [12, 34, 0], R: at(1) }, 'l'],
      [.21, { hips: [3, 0, 0], chest: [4, 20, -3], R: [[-.34, .10, .94], [.03, .16, .98], [-.02, .42, .91]] }, 'l'],
      [.27, { hips: [0, -12, 0], chest: [0, -10, -4], look: [4, 0, 2], R: { to: [-.32, .02, .28], pole: [-.9, -.4, -.2], h: [-.06, .54, .84] }, L: { to: [.22, -.06, .38], pole: [.8, -.5, 0], h: [.02, .10, .99] } }, 'l'],
      [.325, { hips: [0, -24, 0], chest: [0, -36, -2], look: [2, 0, 0], R: { to: [-.32, -.06, .16], pole: [-.9, -.3, -.3], h: [-.12, .56, .82] }, L: at(1, 2) }, 'o'],
      [.42, { hips: [2, -20, -2], chest: [2, -24, 0], R: { to: [-.32, .0, .18], pole: [-.9, -.3, -.2], h: [-.14, .86, .50] }, L: [[.36, -.26, .90], [.16, -.10, .98], [.08, .02, .99]] }, 's']]), [[0, { kR: null }], [.26, { kR: null }], [.33, { kR: [.03, 0, .12] }]]),
    // the boot goes in first, to make room, and the two of them speak on either side of it while the sole is still in: the left one down beside its own hip, out of the way of the knee, the right one well out, so that he does not fall over. That throws him back off his only leg; the boot comes down, and both guns drop to his hips
    swing5: kick(act('gunner/attack-boot-and-shot', [[0, .25], [.07, .28], [.14, .335], [.20, .375], [.24, .40], [.30, .57], [.40, .72], [.62, .92]], [[.08, 'whoosh'], [.22, 'cast']], { on: .41, steps: [[.57, .68, 'L', .05, 0, 'home']] }), gu(.62, [], [
      [.01, { root: [-.07, -.02, .02] }],
      [.08, { hips: [2, -8, 0], chest: [12, -12, 0], look: [2, 0, 0], root: [-.11, .0, .06], R: { to: [-.30, -.20, .10], pole: [-.8, .1, -.7], h: [0, .20, .98] }, L: { to: [.30, -.20, .10], pole: [.8, .1, -.7], h: [0, .20, .98] } }, 'o'],
      [.14, { hips: [-16, -4, 0], chest: [2, -4, 0], root: [-.13, -.05, .05], R: [[-.74, -.62, .24], [-.24, .02, .97], [0, .22, .97]], L: [[.62, -.78, -.10], [.10, -.12, .99], [0, .20, .98]] }, 's'],
      [.20, { hips: [-24, 2, 0], chest: [-8, 2, 0], look: [4, 0, 0], root: [-.13, -.07, .07], R: [[-.70, -.44, .56], [-.14, -.02, .99], [0, .10, 1]], L: [[.64, -.76, -.12], [.06, -.06, 1], [0, .10, 1]] }, 's'],
      [.235, { hips: [-24, 2, 0], chest: [-6, 2, 0], root: [-.13, -.07, .08], R: [[-.70, -.42, .58], [-.12, -.02, .99], [0, .10, 1]], L: [[.64, -.76, -.10], [.06, -.06, 1], [0, .10, 1]] }, 'l'],
      [.29, { hips: [-10, -4, 0], chest: [-22, -6, 3], look: [6, 0, 0], root: [-.11, .0, .0], R: [[-.70, -.60, .20], [-.40, .20, .90], [-.24, .66, .70]], L: [[.74, -.64, -.20], [.40, .06, .91], [.24, .50, .83]] }, 'l'],
      [.39, { hips: [6, -12, -2], chest: [18, -8, 0], look: [2, 0, 0], root: [-.05, -.16, .14], R: [[-.62, -.76, -.20], [-.24, -.40, .88], [-.14, -.22, .96]], L: [[.62, -.76, -.20], [.24, -.40, .88], [.14, -.22, .96]] }, 's'],
      [.48, { hips: [2, -12, -2], chest: [8, -8, 0], look: [2, 0, 0], root: [-.05, -.10, .08], R: [[-.62, -.78, -.06], [-.22, -.10, .97], [-.12, .16, .97]], L: [[.60, -.80, -.10], [.22, -.36, .90], [.12, -.18, .97]] }, 's']]), [[0, { kL: null, kR: [.05, 0, -.08] }], [.08, { kR: [.05, 0, -.10] }], [.14, { kR: [.05, 0, -.21] }], [.20, { kR: [.05, 0, -.32] }], [.26, { kR: [.05, 0, -.36] }], [.29, { kL: null, kR: [.05, 0, -.30] }], [.33, { kR: [.05, 0, -.16] }], [.39, { kL: [0, 0, .30], kR: [.05, 0, -.08] }, 's']]),
    // the off gun goes under the wrist that aims: feet planted, both arms one bar of iron as far out as they will go, one eye along it
    cast: gu(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.10, { hips: [2, -24, -2], chest: [6, -28, 0], look: [4, 0, 0], root: [-.04, -.12, -.06], kL: [.08, .03, .22], kR: [.08, 0, -.14], R: { to: [-.14, -.10, .30], pole: [-.8, -.6, -.1], h: [-.04, .78, .62] }, L: { to: [.12, -.24, .30], pole: [.8, -.6, -.1], h: [-.50, .40, .76] } }, 'o'],
      [.215, { hips: [6, 0, 0], chest: [14, 16, 0], look: [6, 0, -8], root: [0, -.23, .10], kL: [.09, 0, .36], kR: [.08, 0, -.22], R: at(3, 2), L: { to: [.03, -.11, .42], pole: [.8, -.6, 0], h: [-.86, .20, .46] } }, 's'],
      [.25, { hips: [1, -8, 0], chest: [2, 4, 0], look: [4, 0, -6], root: [0, -.21, 0], R: [[-.20, .06, .97], [-.10, .24, .96], [0, .56, .83]], L: { to: [.03, -.10, .38], pole: [.8, -.6, 0], h: [-.84, .40, .36] } }, 'l'],
      [.29, { hips: [-3, -20, 0], chest: [-12, -16, 0], look: [6, 0, 0], root: [0, -.18, -.12], kL: [.08, .04, .30], kR: [.08, 0, -.30], R: [[-.50, -.06, .86], [-.20, .54, .82], [-.10, .80, .60]], L: { to: [.07, -.10, .36], pole: [.8, -.6, 0], h: [-.80, .54, .26] } }, 'l'],
      [.43, { hips: [2, -14, 0], chest: [6, -6, 0], look: [4, 0, -4], root: [-.01, -.17, -.02], kL: [.07, 0, .24], R: [[-.30, -.24, .92], [-.10, .10, .99], [0, .20, .98]], L: HIP }]]),
    // the left gun goes home to the belt and the hand comes back with something round. Under-arm, off a long step, while the other muzzle keeps them honest
    throw: gu(.62, [[.10, 'whoosh'], [.20, 'throw']], [
      [.08, { hips: [2, 4, -3], chest: [8, 26, 0], look: [4, 0, 0], root: [-.03, -.10, -.05], kL: [.05, 0, .10], L: { to: [.26, -.44, -.10], pole: [.8, .1, -.6], h: [.10, -.96, .20] }, R: [[-.34, -.50, .80], [-.10, .06, .99], [-.02, .02, 1]] }, 'o'],
      [.12, { hips: [6, 6, -2], chest: [14, 24, 0], root: [-.03, -.14, 0], L: [[.40, -.84, -.36], [.30, -.88, -.36], [.20, -.96, -.10]] }, 'l'],
      [.16, { hips: [8, -10, 0], chest: [18, -8, 0], look: [0, 0, 0], root: [0, -.18, .08], kL: [.05, .03, .36], L: [[.30, -.88, .36], [.20, -.76, .62], [.10, -.60, .80]] }, 'l'],
      [.205, { hips: [4, -26, 0], chest: [8, -36, 0], look: [-4, 0, 0], root: [0, -.12, .16], kL: [.05, 0, .42], kR: [.05, .05, -.10], L: [[.24, -.20, .94], [.10, .10, .99], [0, .30, .95]], R: [[-.60, -.76, .20], [-.20, .10, .97], [-.06, .10, .99]], fL: 6 }, 'l'],
      [.29, { hips: [6, -34, 0], chest: [16, -54, 0], look: [-8, 0, 0], root: [0, -.12, .18], L: [[-.10, -.56, .82], [-.60, -.46, .66], [-.80, -.44, .40]] }, 'o'],
      [.44, { hips: [0, -10, -3], chest: [4, 4, 0], look: [2, 0, 0], root: [-.03, -.10, .02], kL: [.05, 0, .24], kR: [.05, 0, -.10], L: { to: [.28, -.44, -.06], pole: [.8, .1, -.6], h: [.10, -.90, .40] }, fL: 60 }]], { gone: { L: [.09, .45] } }),
    // both muzzles shoved out flat, chest behind them: back, all of you
    push: gu(.68, [[.13, 'whoosh'], [.26, 'cast']], [
      [.13, { hips: [-2, -30, -2], chest: [-10, -28, 0], look: [2, 0, 0], root: [-.03, -.10, -.14], kL: [.05, .07, .16], R: [[-.70, -.60, -.40], [-.10, .20, .97], [-.04, .30, .95]], L: [[.70, -.56, -.44], [.10, .10, .99], [.04, .20, .97]] }],
      [.26, { hips: [10, 6, 0], chest: [24, 10, 0], look: [-2, 0, 0], root: [.02, -.24, .24], kL: [.06, 0, .54], kR: [.05, .05, -.10], R: [[-.24, .0, .97], [-.14, .04, .98], [-.12, .10, .98]], L: [[.26, -.12, .95], [.14, .0, .99], [.12, .06, .99]] }, 's'],
      [.36, { hips: [5, -6, 0], chest: [12, -10, 0], root: [.0, -.17, .14], R: [[-.50, -.50, .70], [-.26, .14, .95], [-.20, .30, .93]], L: [[.40, -.40, .82], [.20, .06, .97], [.16, .14, .97]] }, 'o'],
      [.46, { hips: [8, -18, 0], chest: [16, -22, 0], root: [.01, -.21, .18], kR: [.05, 0, -.02], R: [[-.60, -.70, .36], [-.26, .20, .94], [-.14, .60, .78]], L: [[.26, -.24, .93], [.14, .02, .99], [.10, .08, .99]] }, 's']]),
    // one shot at the clouds, for order: the right arm straight up, the left thumb in the belt
    raise: gu(.86, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [4, -20, -4], chest: [12, -24, 0], look: [8, 0, 0], root: [-.05, -.16, -.02], R: [[-.50, -.86, -.10], [-.20, -.60, .78], [-.10, -.90, .40]], L: { to: [.26, -.44, .10], pole: [.9, .1, -.4], h: [.10, -.80, .60] } }],
      [.345, { hips: [-4, -6, -6], chest: [-10, 6, 8], look: [-14, 0, -8], root: [-.06, .02, .02], R: [[-.30, .94, .16], [-.10, .99, .08], [0, 1, 0]] }, 's'],
      [.40, { hips: [-3, -8, -6], chest: [-6, 2, 10], look: [-6, 0, -8], root: [-.06, -.05, -.02], R: [[-.50, .82, -.10], [-.20, .97, -.14], [-.20, .80, -.56]] }, 'o'],
      [.60, { hips: [-2, -10, -5], chest: [-6, 0, 6], look: [0, 0, -4], root: [-.05, -.03, -.03], R: [[-.46, .70, .50], [-.16, .98, .14], [-.10, .98, .20]] }]]),
    // the heel of the boot and the butts of both guns, on the same spot
    slam: gu(.84, [[.18, 'whoosh'], [.34, 'cast']], [
      [.20, { hips: [-6, -14, -4], chest: [-14, -8, 0], look: [-4, 0, 0], root: [-.08, .04, -.04], kL: [.05, .30, .22], R: [[-.60, .74, .20], [-.10, .80, -.56], [-.20, .90, -.30]], L: [[.60, .74, .20], [.10, .80, -.56], [.20, .90, -.30]] }],
      [.34, { hips: [18, -10, -2], chest: [44, -4, 0], look: [22, 0, 0], root: [0, -.27, .12], kL: [.08, 0, .36], kR: [.08, .04, -.20], R: { to: [-.12, -.46, .46], pole: [-.9, .1, -.2], h: [-.30, .60, .74] }, L: { to: [.12, -.46, .46], pole: [.9, .1, -.2], h: [.30, .60, .74] } }, 's'],
      [.50, { hips: [15, -10, -2], chest: [36, -4, 0], look: [10, 0, 0], root: [0, -.24, .10], R: { to: [-.18, -.40, .46], pole: [-.9, .1, -.2], h: [-.20, .70, .68] }, L: { to: [.18, -.40, .46], pole: [.9, .1, -.2], h: [.20, .70, .68] } }, 'o']]),
    // he does not roar. He spreads his arms, both muzzles at the floor on either side of him, and asks them what they are waiting for
    roar: gu(1.05, [[.19, 'roar'], [.34, 'cast']], [
      [.16, { hips: [6, -14, -4], chest: [16, -4, 0], look: [14, 0, 0], root: [-.05, -.14, -.04], R: [[-.36, -.80, .48], [.10, -.20, .97], [.30, .20, .93]], L: [[.36, -.80, .48], [-.10, -.30, .95], [-.30, .10, .95]] }],
      [.34, { hips: [-6, -10, -7], chest: [-20, 4, -4], look: [-18, 0, 6], root: [-.07, -.03, .06], kL: [.08, 0, .20], R: [[-.84, -.44, .30], [-.88, .04, .46], [-.84, .10, .52]], L: [[.90, -.30, .24], [.94, .20, .26], [.86, .46, .22]], jaw: [16, 0, 0] }, 's'],
      [.58, { hips: [-5, -12, -8], chest: [-16, -4, 5], look: [-14, 0, -8], root: [-.09, -.05, .04], R: [[-.84, -.26, .46], [-.84, .24, .48], [-.86, .30, .42]], L: [[.90, -.36, .16], [.95, .14, .26], [.90, .34, .28]], jaw: [20, 0, 0] }],
      [.76, { hips: [-4, -13, -7], chest: [-13, -4, 2], look: [-8, 0, -4], root: [-.07, -.04, .01], R: [[-.74, -.52, .40], [-.46, .40, .80], [-.30, .56, .76]], L: [[.86, -.48, .16], [.80, .02, .60], [.70, .20, .68]], jaw: [4, 0, 0] }],
      [.90, { hips: [-3, -14, -6], chest: [-9, 0, 2], look: [-2, 0, 0], root: [-.06, -.04, -.02], L: [[.60, -.76, .10], [.36, -.30, .88], [.20, -.20, .96]], jaw: [0, 0, 0] }]]),
    guard: act('bow/block', [[0, .02], [.362, .60]], [], { fade: .07, out: .64, aim: [[.20, { aR: null, fR: null, hR: null }], [.362, { aR: [.60, -.60, .50], fR: [.0, .60, .80], hR: [.0, .90, .44] }]] }),
    // the left gun into the belt, the flask out of the coat, thumb, tilt, and he looks at them over the top of it
    drink: gu(.82, [[.30, 'cast']], [
      [.12, { chest: [2, 10, 0], look: [14, 10, 0], root: [-.06, -.05, -.03], L: { to: [.14, -.14, .16], pole: [.9, -.4, -.1], h: [-.60, -.20, .70] }, R: LOWR }],
      [.27, { hips: [-3, -10, -5], chest: [-12, -4, 0], look: [-20, 0, 6], root: [-.05, -.02, -.08], L: { to: [.01, .12, .20], pole: [.9, -.1, .1], h: [-.10, .90, .30] } }, 's'],
      [.50, { hips: [-4, -8, -6], chest: [-16, 0, 0], look: [-30, 0, 6], root: [-.06, 0, -.10], L: { to: [-.08, .14, .11], pole: [.9, -.1, .1], h: [-.30, .90, .10] } }],
      [.64, { hips: [0, -14, -5], chest: [0, 6, 0], look: [4, 0, 0], root: [-.05, -.06, -.03], L: { to: [.22, -.20, .20], pole: [.9, -.4, -.2], h: [0, 0, 1] } }]], { gone: { L: [.09, .68] } }),
    // on one knee, for as long as it takes to say one name: the right gun laid across the thigh, two fingers to the brow, then to the ground
    pray: gu(2.20, [[.90, 'cast']], [
      [.34, { hips: [6, -20, -2], chest: [14, -14, 0], look: [18, 0, 0], root: [-.02, -.46, -.02], kL: [.08, 0, .30], kR: [.08, .08, -.32], R: { to: [-.12, -.31, .33], pole: [-.9, -.2, -.3], h: [.70, .10, .70] }, L: { to: [.24, -.32, .20], pole: [.9, -.4, -.1], h: [0, -.2, .97] } }],
      [.80, { hips: [8, -18, -2], chest: [24, -10, 0], look: [42, 0, 0], root: [-.02, -.60, 0], kR: [.10, .12, -.38], L: { to: [.07, .12, .28], pole: [.9, -.3, .1], h: [-.20, .90, .10] }, fL: 30 }],
      [1.12, { chest: [27, -9, 0], look: [46, 0, 0], root: [-.02, -.62, 0], L: { to: [.06, .11, .27], pole: [.9, -.3, .1], h: [-.20, .90, .10] } }],
      [1.48, { hips: [20, -14, -2], chest: [44, -14, 0], look: [30, 0, 0], root: [-.02, -.61, .04], L: { to: [.12, -.54, .40], pole: [.9, 0, -.2], h: [0, -.80, .50] }, fL: 6 }],
      [1.82, { hips: [6, -16, -4], chest: [14, -4, 0], look: [2, 0, 0], root: [-.04, -.36, -.02], kR: [.07, .04, -.22], R: LOWR, L: HIP, fL: 60 }]], { low: true, gone: { L: [.20, 1.80] } }),
    // he sleeps sitting on his heels with a gun in each hand. One of them is awake first: it comes up and looks round, then he does
    wake: gu(2.60, [], [
      [0, { hips: [10, -16, -2], chest: [36, -10, 5], look: [54, 0, 8], root: [-.02, -.64, -.02], kL: [.10, 0, .26], kR: [.10, .12, -.34], R: { to: [-.18, -.42, .30], pole: [-.9, -.2, -.3], h: [-.10, -.60, .80] }, L: { to: [.18, -.42, .26], pole: [.9, -.2, -.3], h: [.60, -.30, .74] } }],
      [.60, { chest: [33, -10, 5], look: [48, 0, 8], root: [-.02, -.63, -.02] }],
      [.90, { chest: [28, -20, 3], look: [30, -20, 0], root: [-.02, -.62, -.02], R: { to: [-.22, -.12, .42], pole: [-.9, .5, -.1], h: [-.40, .20, .90] } }],
      [1.40, { chest: [18, 14, 0], look: [-2, 30, 0], root: [-.02, -.58, 0], R: { to: [-.06, -.08, .50], pole: [-.9, .5, -.1], h: [.46, .20, .86] } }],
      [2.00, { hips: [4, -12, -4], chest: [6, 0, 0], look: [-2, -6, 0], root: [-.04, -.16, .01], kL: [.05, 0, .16], kR: [.05, 0, -.14], R: [[-.60, -.76, .24], [-.14, .30, .94], [-.04, .70, .70]], L: HIP }]], { full: true, out: .6, low: true }),
    // he does not go round them, he goes under: down on the seat of his coat in the middle of a stride, boots first, lying back with both muzzles up over his knees, as long as the way is; then the front heel bites, and it stands him up again running
    dash: act('gunner/slide', [[0, .04], [.13, .31], [.21, .48], [.23, .30, 'gunner/slide-on', .50, .06], [.36, .08, 'gunner/slide-up', .43, .06], [.60, .44]], [[.02, 'whoosh']], { fade: .05, out: .30, loose: true, keys: [
      [0, { aR: [.50, -.50, .70], fR: [.20, .10, .97], hR: [.10, .20, .97], aL: [.50, -.50, .70], fL: [.20, .10, .97], hL: [.10, .20, .97] }],
      [.13, { aR: [.70, -.10, .70], fR: [.60, .10, .79], hR: [.50, .36, .79], aL: [-.20, -.16, .96], fL: [-.60, .10, .79], hL: [-.44, .40, .80] }],
      [.36, { aR: [.68, -.06, .73], fR: [.58, .08, .81], hR: [.48, .34, .81], aL: [-.24, -.10, .96], fL: [-.60, .08, .79], hL: [-.42, .38, .82], spine: null, chest: null, neck: null, head: null }],
      [.48, { aR: [.62, -.44, .64], fR: [.36, .24, .90], hR: [.20, .40, .90], aL: [.50, -.64, .56], fL: [.06, .10, .99], hL: [.02, .10, .99], spine: [4, 4, 0], chest: [6, 10, 0], neck: [-6, -4, 0], head: [-10, -6, 0] }],
      [.60, { aR: [.60, -.80, .10], fR: [.10, .44, .89], hR: [.10, .84, .54], aL: [.42, -.87, .0], fL: [.05, -.26, .96], hL: [.04, -.10, .99], spine: [0, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0] }]] }),
    // off both boots with the knees up under the coat like a boy into a pond, guns out for wings; he lands flat-footed, folds till the coat is round him on the boards, and comes up over the front knee
    leap: gu(.98, [[.10, 'jump'], [.58, 'hit']], [
      [.09, { hips: [14, -14, 0], chest: [38, -10, 0], look: [-6, 0, 0], root: [0, -.42, -.05], kL: [.08, 0, .18], kR: [.08, 0, -.12], R: [[-.50, -.50, -.70], [-.40, -.40, -.82], [-.30, -.40, -.86]], L: [[.50, -.50, -.70], [.40, -.40, -.82], [.30, -.40, -.86]] }],
      [.21, { hips: [-4, -14, 0], chest: [-8, -10, 0], look: [6, 0, 0], root: [0, .10, .04], kL: [.10, .44, .24], kR: [.12, .30, -.26], R: [[-.74, .10, .66], [-.60, .30, .74], [-.40, .10, .90]], L: [[.90, -.10, -.42], [.94, .10, -.30], [.86, .30, -.40]] }, 's'],
      [.38, { hips: [12, -12, 0], chest: [28, -6, 0], look: [20, 0, 0], root: [0, .10, .04], kL: [.14, .68, .28], kR: [.16, .62, .04], R: [[-.94, .06, .30], [-.92, -.10, .36], [-.80, -.44, .40]], L: [[.94, .10, .30], [.96, .20, .16], [.90, .42, .10]] }, 's'],
      [.54, { hips: [4, -10, 0], chest: [10, -4, 0], look: [14, 0, 0], root: [0, .02, .02], kL: [.10, .08, .28], kR: [.12, .10, -.06], R: [[-.90, .16, .36], [-.80, .20, .56], [-.60, 0, .80]], L: [[.92, .22, .28], [.94, .26, .20], [.90, .42, .10]] }, 's'],
      [.635, { hips: [18, -8, 0], chest: [46, 0, 0], look: [14, 0, 0], root: [0, -.66, .04], kL: [.14, 0, .30], kR: [.16, .08, -.18], R: [[-.70, -.66, .20], [-.60, -.50, .60], [-.40, -.30, .86]], L: [[.70, -.66, .20], [.60, -.50, .60], [.40, -.30, .86]] }, 'l'],
      [.76, { hips: [14, -10, -2], chest: [34, 0, 0], look: [2, 0, 0], root: [0, -.56, .06] }, 'l']], { full: true }),
    // the hose: both arms out, one barrel over the other like two pipes on one wall, and they speak by turns, four in a second: the upper one throws his right shoulder back, the lower one his left, and every time he leans into it again
    channel: gu(1, [[.10, 'cast']], [
      ...[[.01, 1, -1], [.10, 1, 0], [.35, -1, 0], [.60, 1, 0], [.85, -1, 0]].flatMap(([t, up, first], i) => {      // up: the right one speaks and is thrown up and back while the left one is shoved out; then the other way round
        const set = { hips: [7, 4 + up * 10, 0], chest: [16, 14 + up * 20, up * 4], look: [2, 0, -4], root: [.02 + up * .03, -.22 - .02 * (i % 3), .12], kL: [.07, 0, .34], kR: [.08, 0, -.24], R: up > 0 ? at(1) : [[-.50, -.80, .20], [.10, .10, .98], [0, .22, .97]], L: up > 0 ? [[.50, -.80, .20], [-.10, .10, .98], [0, .22, .97]] : at(-1) };
        if (first) return [[t, { ...set, hips: [4, -4, 0], chest: [8, 8, 0], root: [0, -.20, .06] }]];
        return [[t, set, 's'], [t + .045, { ...set, hips: [1, 4 - up * 2, 0], chest: [2, 14 + up * 2, -up * 6], look: [5, 0, -3], root: [-.02, -.19, .0], [up > 0 ? 'R' : 'L']: [[-up * .34, .16, .93], [-up * .20, .60, .77], [-up * .10, .90, .42]] }, 'l'], ...(i < 4 ? [[t + .15, { ...set, hips: [5, 4 - up * 6, 0], chest: [12, 14 - up * 12, 0], root: [.01, -.21, .08], [up > 0 ? 'R' : 'L']: { to: [-up * .26, -.04, .30], pole: [-up * .9, -.4, -.1], h: [0, .60, .80] }, [up > 0 ? 'L' : 'R']: [[up * .42, -.36, .84], [0, -.02, 1], [0, .10, .99]] }, 's']] : [])];
      }),
      [1, { hips: [4, -4, 0], chest: [8, 8, 0], look: [2, 0, -4], root: [0, -.20, .06], kL: [.07, 0, .34], kR: [.08, 0, -.24], R: at(1), L: [[.50, -.80, .20], [-.10, .10, .98], [0, .22, .97]] }, 's']], { loop: true, stay: true, fade: .14 }),
    // round on one heel and then the other, one gun high and one low on opposite sides, and with every half turn they change places like a pair of scales
    whirl: gu(.74, [], [
      [.01, { hips: [4, -8, 5], chest: [8, 0, 8], look: [4, 16, 0], root: [.02, -.18, 0], kL: [.10, 0, .10], kR: [.08, .24, -.10], R: [[-.86, .30, .40], [-.92, .30, .24], [-.96, .22, .16]], L: [[.86, -.46, -.20], [.88, -.46, -.10], [.90, -.42, -.10]] }],
      [.185, { hips: [10, 10, -5], chest: [18, 16, -8], look: [10, 26, 0], root: [-.02, -.32, 0], kL: [.08, .24, .10], kR: [.12, 0, -.10], R: [[-.86, -.40, .30], [-.90, -.38, .20], [-.92, -.36, .14]], L: [[.90, .24, -.36], [.92, .30, -.26], [.94, .30, -.16]] }, 's'],
      [.37, { hips: [2, -8, 6], chest: [2, 0, 10], look: [0, 14, 0], root: [.02, -.10, 0], kL: [.10, 0, -.08], kR: [.08, .30, .10], R: [[-.84, .44, .30], [-.88, .44, .14], [-.92, .36, .10]], L: [[.80, -.56, -.20], [.84, -.54, 0], [.86, -.50, 0]] }, 's'],
      [.555, { hips: [12, 10, -6], chest: [22, 16, -10], look: [12, 24, 0], root: [-.02, -.34, 0], kL: [.08, .28, -.10], kR: [.12, 0, .10], R: [[-.80, -.50, .34], [-.86, -.46, .24], [-.90, -.40, .20]], L: [[.90, .16, -.40], [.92, .24, -.30], [.94, .24, -.20]] }, 's'],
      [.74, { hips: [4, -8, 5], chest: [8, 0, 8], look: [4, 16, 0], root: [.02, -.18, 0], kL: [.10, 0, .10], kR: [.08, .24, -.10], R: [[-.86, .30, .40], [-.92, .30, .24], [-.96, .22, .16]], L: [[.86, -.46, -.20], [.88, -.46, -.10], [.90, -.42, -.10]] }, 's']], { loop: true, stay: true, slide: true, fade: .12 }),
    // shot: every bullet turns him a little; he bends back over his own heels and goes down on his back, both arms wide, and the pistols lie down with them
    die: act('dead/death', [[0, .1], [.62, .95], [1.00, 1.55], [1.16, 1.72], [2.16, 2.9]], [[1.07, 'fall']], { hold: true, full: true, fade: .08, drops: .46, keys: [[.84, { aL: [.86, -.10, .44], fL: [.86, .10, .44], hL: [.80, .30, .40] }], [.93, { kR: [0, 0, 0], kL: [0, 0, 0] }], [1.05, { aL: [.92, .20, 0], fL: [.92, .30, -.06], hL: [.86, .46, -.06], hR: [.80, .60, -.06] }], [1.29, { kR: [.10, 0, .45], kL: [-.10, 0, .30], aL: [.90, .36, -.04], fL: [.86, .50, -.08], hL: [.80, .60, -.08] }]] }),
  },
  // what everybody waits for
  signs: {
    // he hears it before anybody, and then he is it: down like something with its engine running, off, and there he hangs on one boot, both guns out for wings, banks over to the left, banks over to the right with his chin on the horizon; and when they start to go off he comes in to land, heavily, and is pleased
    signature: gu(1.46, [[.30, 'whoosh'], [.42, 'cast'], [.70, 'whoosh']], [
      [.14, { hips: [6, -18, 0], chest: [22, -14, 4], look: [-6, -16, 0], root: [-.03, -.18, -.10], kL: [.05, 0, .16], kR: [.07, 0, -.14], R: [[-.70, -.50, -.50], [-.60, -.60, .50], [-.50, -.50, .70]], L: [[.70, -.50, -.50], [.60, -.60, .50], [.50, -.50, .70]] }],
      [.28, { hips: [12, -10, 0], chest: [40, -6, 0], look: [10, 0, 0], root: [0, -.27, -.12], R: [[-.70, -.20, -.68], [-.80, -.40, -.40], [-.80, -.40, -.36]], L: [[.70, -.20, -.68], [.80, -.40, -.40], [.80, -.40, -.36]] }],
      [.42, { hips: [38, 4, -8], chest: [58, 6, -18], look: [-14, 0, -6], root: [.08, -.04, .20], kL: [-.02, 0, .22], kR: [.04, .50, -.72], R: [[-.96, .20, .10], [-.97, .22, .06], [-.98, .18, .04]], L: [[.96, -.16, .10], [.97, -.16, .06], [.98, -.18, .04]] }, 'l'],
      [.51, { chest: [62, 12, -34] }, 's'], [.60, { hips: [40, 10, -14], chest: [64, 14, -25], look: [-10, 10, -14], root: [.06, -.19, .16], kL: [-.02, 0, .30], kR: [.12, .04, -.80], R: [[-.90, .40, .10], [-.90, .42, .06], [-.92, .38, .04]], L: [[.90, -.38, .16], [.90, -.42, .12], [.92, -.38, .10]] }, 's'],
      [.84, { hips: [38, -6, 10], chest: [60, -12, 28], look: [-10, -10, 14], root: [-.02, -.23, .14], kR: [.14, .04, -.80], R: [[-.90, -.34, .20], [-.90, -.40, .14], [-.92, -.36, .10]], L: [[.90, .36, .10], [.90, .42, .06], [.92, .38, .04]] }, 's'],
      [.98, { hips: [20, -8, 2], chest: [40, -8, 6], look: [-4, 0, 0], root: [.0, -.26, .16], kL: [.04, 0, .26], kR: [.12, 0, -.10], R: [[-.84, -.40, .30], [-.80, -.50, .30], [-.80, -.50, .30]], L: [[.84, -.40, .30], [.80, -.50, .30], [.80, -.50, .30]] }, 's'],
      [1.11, { hips: [16, -10, 0], chest: [32, -8, 2], look: [-10, 2, 2], root: [-.01, -.24, .12], kL: [.04, 0, .26], kR: [.12, 0, -.10], R: [[-.80, -.56, .10], [-.76, -.60, .26], [-.74, -.60, .30]], L: [[.80, -.56, .10], [.76, -.60, .26], [.74, -.60, .30]] }, 'o'],
      [1.27, { hips: [-4, -14, -5], chest: [-12, -4, 2], look: [-14, 4, 4], root: [-.05, -.02, -.02], kL: [.05, 0, .16], kR: [.06, 0, -.10], R: [[-.60, -.76, .20], [-.40, .30, .86], [-.30, .70, .64]], L: [[.60, -.78, .10], [.40, -.50, .76], [.30, -.40, .86]] }]], { full: true }),
    // the gun stands eleven miles from here, so he does it with himself: the left arm is the barrel and goes up a notch at a time, the back leg is the spade, the right hand has the string. He leans into it for one breath; and the string is torn out of it with everything he has. It throws him back the length of a boot and the barrel off to one side, and he runs out again slowly, as they do, and stays there to listen
    great: gu(1.74, [[.30, 'whoosh'], [.68, 'whoosh'], [.76, 'cast']], [
      [.16, { hips: [8, -10, 0], chest: [28, -8, 0], look: [8, 0, 0], root: [-.02, -.21, .0], kL: [.05, 0, .20], kR: [.07, 0, -.14], R: { to: [-.12, -.34, .36], pole: [-.9, -.1, -.2], h: [-.1, -.3, .95] }, L: { to: [.14, -.30, .38], pole: [.9, -.1, -.2], h: [.1, -.2, .98] } }],
      [.24, { hips: [4, -34, 0], chest: [12, -46, 0], look: [2, -4, 0], root: [-.02, -.16, .01], kR: [.12, .06, -.21] }],
      [.32, { hips: [0, -50, 0], chest: [-2, -70, 0], look: [-4, -8, 0], root: [-.02, -.13, .02], kL: [.04, 0, .34], kR: [.16, 0, -.28], L: at(2, -10), R: { to: [-.40, -.32, -.06], pole: [-.8, .3, -.6], h: [-.20, .08, .98] } }],
      [.44, { hips: [0, -48, -3], chest: [-6, -68, -4], look: [-12, -8, 0], root: [-.03, -.17, .0], L: at(27, -8), R: { to: [-.44, -.30, -.04], pole: [-.8, .4, -.6], h: [-.24, .10, .97] } }, 's'],
      [.56, { hips: [0, -46, -6], chest: [-10, -66, -8], look: [-20, -8, 0], root: [-.04, -.20, -.03], kR: [.16, 0, -.28], L: at(48, -5), R: { to: [-.46, -.28, -.02], pole: [-.8, .5, -.6], h: [-.26, .10, .96] } }, 's'],
      [.67, { hips: [4, -38, 0], chest: [2, -56, 0], look: [-20, -6, 0], root: [.0, -.18, .10], L: at(34, -4), R: { to: [-.40, -.28, .14], pole: [-.9, .3, -.4], h: [-.16, .10, .98] } }, 'o'],
      [.72, { hips: [2, -42, -7], chest: [-2, -62, -16], look: [-15, -28, 0], root: [-.05, -.23, -.10], kL: [.04, .06, .42], kR: [.25, .10, -.38], L: at(12, -4), R: [[-.84, -.52, .10], [-.90, -.34, .26], [-.92, -.28, .26]] }, 'l'],
      [.76, { hips: [0, -46, -12], chest: [-6, -68, -28], look: [-10, -44, 0], root: [-.08, -.31, -.30], kL: [.04, .02, .50], kR: [.32, 0, -.46], L: at(5, -4), R: [[-.90, -.40, -.14], [-.94, -.30, -.10], [-.96, -.24, -.10]] }, 'l'],
      [.80, { L: at(6, -4) }, 'l'],
      [.86, { hips: [2, -48, -16], chest: [-4, -74, -36], look: [-12, -40, -4], root: [-.12, -.36, -.46], kL: [.04, .08, .46], kR: [.34, 0, -.50], L: [[-.24, .60, .76], [-.40, .66, .64], [-.42, .72, .56]], R: [[-.94, -.22, -.24], [-.96, -.14, -.20], [-.97, -.08, -.20]] }, 'o'],
      [1.00, { hips: [2, -42, -8], chest: [0, -64, -20], look: [-18, -4, 0], root: [-.06, -.31, -.28], kL: [.04, 0, .46], kR: [.34, 0, -.50], L: at(40, -18), R: [[-.84, -.54, -.10], [-.82, -.56, .06], [-.80, -.56, .20]] }],
      [1.24, { hips: [2, -38, -2], chest: [4, -54, -6], look: [-14, 2, 4], root: [-.03, -.24, -.06], kL: [.03, 0, .46], kR: [.30, 0, -.48], L: at(26, -14), R: [[-.74, -.66, .06], [-.60, -.60, .52], [-.50, -.48, .72]] }],
      [1.35, { hips: [0, -32, -3], chest: [1, -42, -2], look: [-12, 4, 5], root: [-.035, -.19, -.05], kR: [.18, .07, -.32] }],
      [1.46, { hips: [-1, -30, -4], chest: [-2, -30, 2], look: [-10, 6, 6], root: [-.04, -.14, -.04], kL: [.03, 0, .28], kR: [.07, 0, -.15], L: [[.30, -.46, .84], [.06, .0, .99], [.02, .10, .99]], R: [[-.62, -.76, .0], [-.40, -.20, .88], [-.30, .20, .93]] }]], { full: true }),
  },
  skills: {
    // the two of them held together like one short fat gun at the belt buckle. It sits him down, very nearly; and he lays the hot one over his shoulder and has a look at what is left
    'Shotgun Blast': gu(.76, [[.10, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [4, -24, 0], chest: [8, -30, 0], look: [2, 0, 0], root: [-.03, -.16, -.08], kL: [.09, .04, .24], kR: [.10, 0, -.16], R: { to: [-.10, -.34, .18], pole: [-.8, -.2, -.6], h: [0, .20, .98] }, L: { to: [.06, -.34, .26], pole: [.8, -.4, -.3], h: [0, .20, .98] } }],
      [.215, { hips: [8, -12, 0], chest: [18, -14, 0], look: [-2, 0, 0], root: [0, -.30, .10], kL: [.10, 0, .36], R: { to: [-.06, -.26, .40], pole: [-.8, -.3, -.5], h: [0, 0, 1] }, L: { to: [.06, -.26, .42], pole: [.8, -.5, -.1], h: [0, 0, 1] } }, 's'],
      [.29, { hips: [-8, -20, 0], chest: [-22, -28, 0], look: [6, 0, 0], root: [-.02, -.36, -.30], kL: [.10, .10, .30], kR: [.12, 0, -.44], R: { to: [-.12, .02, .42], pole: [-.9, -.2, -.3], h: [-.06, .86, .50] }, L: { to: [.10, .02, .44], pole: [.9, -.3, 0], h: [.06, .86, .50] } }, 'l'],
      [.46, { hips: [-2, -24, -4], chest: [-4, -34, -5], look: [4, 6, -6], root: [-.05, -.18, -.20], kL: [.08, 0, .22], kR: [.10, 0, -.36], R: [[-.70, -.50, .50], [-.40, .76, .50], [-.34, .90, -.26]], L: [[.60, -.78, -.16], [.44, -.72, .54], [.30, -.60, .74]] }, 's'],
      [.60, { hips: [0, -18, -5], chest: [2, -14, 0], look: [0, 0, -2], root: [-.05, -.09, -.10], kL: [.06, 0, .16], kR: [.07, 0, -.22], R: [[-.66, -.60, .44], [-.30, .74, .60], [-.24, .94, .10]] }, 's']]),
    // a fencer's thrust with powder in it: everything in one line from the back heel to the muzzle, the other gun kept level at the hip
    'Piercing Shot': gu(.72, [[.10, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [-2, -36, -2], chest: [-6, -40, 0], look: [2, 0, 0], root: [-.03, -.10, -.18], kL: [.04, .04, .12], R: [[-.74, -.34, -.58], [.06, .0, 1], [.04, .10, .99]], L: [[.50, -.20, .84], [.30, .40, .86], [.10, .90, .40]] }],
      [.17, { hips: [6, 0, 0], chest: [10, 4, 0], root: [0, -.20, .08], kL: [.04, .06, .44], R: [[-.40, -.24, .88], [.04, -.02, 1], [0, .06, 1]] }, 'l'],
      [.22, { hips: [12, 24, 0], chest: [22, 52, 0], look: [0, 0, 0], root: [0, -.20, .28], kL: [.04, 0, .66], kR: [.05, .05, -.24], R: at(0), L: [[.62, -.76, -.20], [.34, -.20, .92], [.10, .02, .99]] }, 'l'],
      [.29, { hips: [8, 18, 0], chest: [12, 42, -3], root: [0, -.20, .20], R: [[-.10, .22, .97], [-.08, .46, .88], [-.06, .84, .54]] }, 'l'],
      [.46, { hips: [6, 8, 0], chest: [12, 28, 0], root: [0, -.16, .16], kL: [.05, 0, .50], R: [[-.20, -.10, .97], [-.10, .04, .99], [-.04, .16, .98]], L: [[.62, -.78, -.06], [.30, -.24, .92], [.12, -.06, .99]] }, 's']]),
    // upright and side on, like a duellist who has all day: he lays the long one over the wrist of the other gun, as over a wall: cheek down to the lock, one breath in, let out, and held; then it lifts his arm and rocks him back on his heel, and he looks over it for where it went
    'Snipe': gu(1.00, [[.12, 'whoosh'], [.34, 'cast']], [
      [.11, { hips: [4, 14, 0], chest: [10, 22, 0], look: [6, 0, 0], root: [0, -.12, -.04], kL: [.06, .04, -.20], kR: [.05, .03, .28], L: { to: [.10, -.14, .32], pole: [.9, -.5, 0], h: [-.40, .20, .88] }, R: [[-.40, -.10, .90], [.10, .30, .95], [0, .50, .86]] }],
      [.20, { hips: [-2, 30, 0], chest: [2, 40, 6], look: [4, 2, -16], root: [0, -.10, -.08], kL: [.08, 0, -.24], kR: [.03, 0, .34], L: { to: [.0, -.07, .40], pole: [.7, -.8, 0], h: [-.40, .06, .91] }, R: [[-.14, .20, .97], [-.02, -.05, 1], [-.055, -.02, 1]] }, 's'],
      [.26, { chest: [-5, 40, 6], look: [3, 2, -20], root: [0, -.08, -.09], R: [[-.14, .24, .96], [-.02, -.03, 1], [-.055, .0, 1]] }, 's'],
      [.348, { chest: [4, 41, 6], look: [5, 2, -22], root: [0, -.12, -.06], R: [[-.14, .20, .97], [-.02, -.07, 1], [-.055, -.04, 1]] }, 's'],
      [.40, { hips: [-10, 24, 0], chest: [-24, 40, 10], look: [0, 0, -4], root: [-.02, -.10, -.16], kR: [.03, .06, .32], R: [[-.34, .40, .84], [-.26, .70, .66], [-.20, .92, .32]], L: { to: [.12, .0, .38], pole: [.8, -.6, 0], h: [-.70, .40, .58] } }, 'l'],
      [.56, { hips: [-2, 30, 0], chest: [6, 48, 2], look: [-6, 4, 0], root: [0, -.12, -.08], kR: [.03, 0, .38], R: { to: [-.12, -.04, .48], pole: [-.9, -.4, -.1], h: [0, -.10, .99] }, L: { to: [.06, -.10, .38], pole: [.8, -.6, 0], h: [-.80, .20, .56] } }, 's'],
      [.78, { hips: [6, 4, -2], chest: [18, 10, 0], look: [0, 0, 0], root: [-.02, -.10, -.03], kL: [.06, 0, .10], kR: [.06, 0, .02], L: HIP, R: { to: [-.24, -.12, .36], pole: [-.9, -.4, 0], h: [0, .60, .80] } }, 's']], { full: true }),
    // left, right, left, right, walking into it: one long arm and one bent one, the shoulders take turns, a boot goes forward with every second shot and the head stays where it is
    'Full Auto': gu(1.02, [[.08, 'whoosh'], [.16, 'cast']], [
      [.07, { hips: [8, 2, 0], chest: [20, 10, 0], look: [-2, 0, 0], root: [0, -.20, 0], kL: [.10, 0, .20], kR: [.10, 0, -.20], R: [[-.46, -.44, .77], [.04, -.04, 1], [0, .06, 1]], L: [[.60, -.78, .0], [-.06, .04, 1], [0, .14, 1]] }],
      ...[.145, .27, .38, .49, .60, .71].map((t, i) => { const r = i % 2 ? -1 : 1, d = .03 * i, st = i >> 1; return [t, { hips: [9, r * 12, r * 3], chest: [20, r * 38, -r * 6], look: [-2, 0, 0], root: [r * .04, -.25 - (i % 2) * .03, .02 + d], kL: [.10, 0, [.24, .24, .44][st]], kR: [.10, 0, [-.18, .06, .06][st]], R: r > 0 ? at(0) : [[-.62, -.74, -.12], [.06, .06, 1], [0, .18, .98]], L: r < 0 ? at(0) : [[.62, -.74, -.12], [-.06, .06, 1], [0, .18, .98]] }, 's']; }),
      [.83, { hips: [2, -10, -2], chest: [6, 0, 0], look: [0, 0, 0], root: [-.02, -.16, .10], kL: [.06, 0, .30], kR: [.06, 0, 0], R: [[-.50, -.40, .76], [-.20, .50, .84], [-.10, .90, .40]], L: [[.50, -.40, .76], [.20, .40, .90], [.10, .80, .60]] }]]),
    // he does not aim. He holds it out at the end of a long arm with his chin up; it goes off; the arm comes down slowly to his lips and he blows the smoke off the muzzle, and turns it once round the finger
    'Magnum Execution': gu(1.10, [[.14, 'whoosh'], [.27, 'hit']], [
      [.13, { hips: [-3, -20, -6], chest: [-10, -22, 4], look: [-8, 0, 6], root: [-.07, 0, -.08], kL: [.04, .05, .10], R: [[-.74, .30, .20], [-.20, .97, .10], [-.10, .90, -.40]], L: [[.50, -.86, -.10], [.30, -.90, .30], [.20, -.96, .20]] }],
      [.21, { hips: [-1, 0, -5], chest: [-6, 14, 0], root: [-.04, -.03, .06], kL: [.04, 0, .30], R: [[-.40, .20, .90], [-.10, .34, .93], [0, .20, .98]] }, 'l'],
      [.265, { hips: [0, 14, -4], chest: [-4, 40, 0], look: [-10, -6, 8], root: [-.02, -.05, .12], kL: [.04, 0, .34], R: at(-2) }, 'l'],
      [.33, { hips: [-5, -2, -4], chest: [-18, 8, 0], look: [-4, 0, 4], root: [-.05, -.08, -.12], kR: [.05, 0, -.24], R: [[-.40, .60, .70], [-.10, .94, .34], [0, .80, -.60]] }, 'l'],
      [.54, { hips: [0, 10, -6], chest: [4, 26, 4], look: [20, 10, 4], root: [-.06, -.05, -.02], R: { to: [-.06, -.06, .36], pole: [-.9, -.3, 0], h: [-.10, .90, .40] } }, 's'],
      [.70, { hips: [2, 8, -6], chest: [12, 22, 4], look: [26, 8, 2], root: [-.07, -.09, 0], R: { to: [-.05, -.05, .33], pole: [-.9, -.3, 0], h: [-.10, .94, .30] } }, 's'],
      [.80, { hips: [-1, -6, -6], chest: [-2, 2, 2], look: [0, 4, 4], root: [-.07, -.03, -.03], R: [[-.66, -.70, .30], [-.40, -.10, .90], [-.10, -.90, .30]] }, 'l'],
      [.88, { R: [[-.66, -.70, .30], [-.40, -.10, .90], [-.10, -.20, -.97]] }, 'l'],
      [.95, { R: [[-.66, -.70, .30], [-.30, .20, .92], [-.10, .90, .30]] }, 'l']]),
    // noon: the coat is pushed back off both hips, the feet find their places, and both guns go once round the finger and home into the hand
    'Gunslinger Stance': gu(1.20, [[.20, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [-2, -10, -4], chest: [-6, -4, 0], look: [4, 0, 0], root: [-.03, 0, -.04], kL: [.16, .04, .06], R: [[-.80, -.46, -.30], [-.40, -.80, -.30], [-.20, -.90, -.36]], L: [[.80, -.46, -.30], [.40, -.80, -.30], [.20, -.90, -.36]] }],
      [.28, { root: [-.01, -.10, -.02], kL: [.16, 0, .08], kR: [.18, 0, -.06], R: [[-.76, -.62, .10], [-.40, -.30, .86], [-.10, .60, .80]], L: [[.76, -.62, .10], [.40, -.30, .86], [.10, .60, .80]] }, 'l'],
      [.35, { R: [[-.70, -.70, .10], [-.36, -.20, .90], [-.10, .70, -.70]], L: [[.70, -.70, .10], [.36, -.20, .90], [.10, .70, -.70]] }, 'l'],
      [.42, { hips: [2, -4, 0], chest: [8, 0, 0], look: [10, 0, 0], root: [0, -.20, 0], R: [[-.72, -.68, .10], [-.40, -.30, .86], [-.10, -.90, -.30]], L: [[.72, -.68, .10], [.40, -.30, .86], [.10, -.90, -.30]] }, 'l'],
      [.49, { R: [[-.72, -.68, .10], [-.40, -.30, .86], [-.05, -.10, .99]], L: [[.72, -.68, .10], [.40, -.30, .86], [.05, -.10, .99]] }, 'l'],
      [.74, { hips: [3, -2, 0], chest: [12, 2, 0], look: [16, 0, 4], root: [0, -.25, .01], R: [[-.78, -.60, .06], [-.46, -.40, .80], [-.16, -.20, .97]], L: [[.78, -.60, .06], [.46, -.40, .80], [.16, -.20, .97]] }],
      [.94, { hips: [0, -8, -2], chest: [4, 0, 0], look: [4, 0, 0], root: [-.02, -.14, 0], kL: [.10, 0, .10], kR: [.10, 0, -.06] }]]),
    // the left hand carries the thing at his hip by its handle, the right one is on the crank behind; it is so heavy that the whole man goes round with it, from the left boot to the right and back, mowing, and it shakes his teeth
    'Minigun Fury': gu(1.50, [[.10, 'whoosh'], [.22, 'cast']], [
      [.10, { hips: [4, -40, 0], chest: [10, -48, 0], look: [0, -12, 0], root: [-.06, -.20, -.04], kL: [.14, 0, .26], kR: [.16, 0, -.20], L: { to: [.12, -.28, .42], pole: [.9, .1, -.2], h: [0, .06, 1] }, R: { to: [-.22, -.22, .14], pole: [-.9, -.1, -.4], h: [.30, -.10, .95] } }],
      ...Array.from({ length: 13 }, (_, i) => { const u = i / 12, s = i % 2 ? 1 : -1, w = Math.sin(u * Math.PI * 3); return [.22 + i * .085, { hips: [-2 + s * 1.5, -18 + w * 12, w * 5], chest: [-4 + s * 4, -22 + w * 28, w * 7 + s * 2], look: [2, w * 11, 0], root: [w * .16, -.20 + Math.abs(w) * .05, -.06 + s * .015], kL: [.16, w < -.5 ? .02 : 0, .26], kR: [.20, w > .5 ? .03 : 0, -.22], L: { to: turn(w * 26, [.11 + s * .012, -.27 + s * .015, .45 + s * .012]), pole: turn(w * 26, [.9, .1, -.2]), h: turn(w * 26, [0, .02 + s * .03, 1]) }, R: { to: turn(w * 26, [-.21, -.20 + s * .05, .14 + (i % 4 > 1 ? .05 : -.03)]), pole: turn(w * 26, [-.9, -.1, -.4]), h: turn(w * 26, [.30, -.10, .95]) } }, 'l']; }),
      [1.34, { hips: [2, -20, -2], chest: [6, -12, 0], look: [0, 0, 0], root: [-.03, -.18, -.08], kL: [.07, 0, .20], kR: [.08, 0, -.16], L: [[.46, -.76, .40], [.10, .10, .99], [.04, .50, .86]], R: [[-.60, -.76, .20], [-.20, -.10, .97], [-.10, .20, .97]] }, 's']], { strain: 99 }),
    // teeth, pin, and a long easy arm over the top, like a boy with a stone and a church window
    'Frag Grenade': gu(.82, [[.11, 'whoosh'], [.22, 'cast']], [
      [.09, { hips: [0, 0, -4], chest: [-2, 22, 0], look: [8, 6, 0], root: [-.04, -.06, -.08], L: { to: [.10, .10, .22], pole: [.9, -.3, .1], h: [0, .6, .6] }, R: LOWR }],
      [.15, { hips: [-3, 14, 0], chest: [-14, 50, 8], look: [-6, 0, 0], root: [-.03, -.04, -.16], kL: [.05, .05, .20], L: [[.64, .40, -.66], [.30, .80, -.52], [.20, .90, -.40]], R: [[-.30, -.20, .93], [-.10, .20, .97], [0, .30, .95]] }, 'l'],
      [.19, { hips: [2, -4, 0], chest: [-2, 10, 6], root: [0, -.06, .04], kL: [.05, 0, .40], L: [[.60, .76, .24], [.20, .97, .10], [.10, .97, .20]] }, 'l'],
      [.23, { hips: [8, -20, 0], chest: [16, -28, 4], look: [-4, 0, 0], root: [0, -.12, .16], kL: [.05, 0, .44], kR: [.05, .05, -.10], L: [[.34, .60, .72], [.16, .60, .78], [.10, .40, .90]], R: [[-.70, -.60, -.30], [-.50, -.30, .80], [-.20, 0, .97]], fL: 6 }, 'l'],
      [.31, { hips: [10, -28, 0], chest: [26, -48, 0], look: [-8, 0, 0], root: [0, -.18, .18], L: [[.20, -.10, .97], [0, -.30, .95], [0, -.60, .80]] }, 'l'],
      [.50, { hips: [4, -20, -2], chest: [12, -24, 0], look: [-6, 0, 0], root: [-.02, -.14, .08], kL: [.05, 0, .30], kR: [.05, 0, -.10], L: { to: [.24, -.36, .20], pole: [.9, -.2, -.3], h: [0, -.6, .7] }, R: [[-.60, -.76, .20], [-.10, .20, .97], [0, .50, .86]], fL: 60 }, 's']], { gone: { L: [.04, .54] } }),
    // down on one knee, both hands, very gently. Then he pats it, and moves his fingers away from it one at a time
    'Landmine': gu(1.10, [[.18, 'whoosh'], [.36, 'cast']], [
      [.10, { hips: [8, -16, 0], chest: [20, -10, 0], look: [22, 0, 0], root: [0, -.16, 0], kL: [.07, 0, .20], L: { to: [.26, -.44, -.04], pole: [.8, .1, -.6], h: [.10, -.90, .40] }, R: { to: [-.26, -.44, -.04], pole: [-.8, .1, -.6], h: [-.10, -.90, .40] } }],
      [.18, { hips: [16, -18, 0], chest: [34, -10, 0], look: [24, 0, 0], root: [0, -.28, .02], kL: [.10, 0, .30], kR: [.10, .06, -.26], L: { to: [.14, -.38, .36], pole: [.9, 0, -.2], h: [-.3, -.5, .8] }, R: { to: [-.14, -.38, .34], pole: [-.9, 0, -.2], h: [.2, -.5, .8] } }],
      [.36, { hips: [24, -14, 0], chest: [54, -4, 0], look: [32, 0, 0], root: [0, -.35, .06], kR: [.12, .10, -.32], L: { to: [.08, -.52, .34], pole: [.9, .1, -.2], h: [-.3, -.6, .7] }, R: { to: [-.10, -.52, .32], pole: [-.9, .1, -.2], h: [.2, -.6, .7] }, fL: 10, fR: 10 }, 's'],
      [.46, { chest: [48, -6, 0], root: [0, -.33, .04], L: { to: [.10, -.42, .38], pole: [.9, .1, -.2], h: [-.3, 0, .9] } }, 's'],
      [.54, { chest: [53, -2, 0], root: [0, -.34, .05], L: { to: [.08, -.51, .36], pole: [.9, .1, -.2], h: [-.3, -.6, .7] } }, 's'],
      [.72, { hips: [8, -20, -2], chest: [18, -20, 6], look: [22, 10, -10], root: [-.02, -.28, -.12], kR: [.10, .04, -.34], L: { to: [.30, -.10, .28], pole: [.9, -.4, -.2], h: [.2, .9, .2] }, R: { to: [-.32, -.10, .26], pole: [-.9, -.4, -.2], h: [-.2, .9, .2] }, fL: 0, fR: 0 }, 's'],
      [.86, { hips: [4, -16, -4], chest: [12, -10, 0], look: [10, 4, 0], root: [-.04, -.19, -.08], kL: [.06, 0, .18], kR: [.06, 0, -.18], fL: 60, fR: 60, L: { to: [.26, -.44, -.02], pole: [.8, .1, -.6], h: [.10, -.90, .40] }, R: { to: [-.26, -.44, -.02], pole: [-.8, .1, -.6], h: [-.10, -.90, .40] } }, 's'],
      [.98, { hips: [0, -16, -5], chest: [0, -6, 0], look: [2, 0, 0], root: [-.05, -.08, -.04], L: HIP, R: [[-.66, -.74, .20], [-.40, .20, .90], [-.30, .50, .80]] }, 's']], { gone: { L: [.10, .87], R: [.10, .87] } }),
    // smashed at his own feet with a flat hand, and the sleeve goes over his mouth before it has finished bouncing
    'Smoke Grenade': gu(.98, [[.16, 'whoosh'], [.34, 'cast']], [
      [.15, { hips: [-4, -4, -2], chest: [-12, 16, 4], look: [2, 0, 0], root: [-.03, .03, -.02], kL: [.06, .04, .12], L: [[.56, .80, .10], [.20, .97, -.10], [.10, .97, .10]], R: LOWR }],
      [.25, { hips: [8, -14, 0], chest: [20, -10, 0], look: [14, 0, 0], root: [0, -.16, .04], L: [[.36, .10, .92], [.10, -.10, .99], [0, -.40, .90]] }, 'l'],
      [.34, { hips: [16, -22, 0], chest: [42, -30, 0], look: [22, 0, 0], root: [0, -.24, .06], kL: [.08, 0, .20], kR: [.08, 0, -.16], L: [[.30, -.90, .30], [.10, -.97, .10], [0, -.99, .10]], fL: 0 }, 'l'],
      [.50, { hips: [8, 0, 0], chest: [22, 22, 0], look: [16, -16, 0], root: [0, -.22, -.04], L: { to: [-.12, .06, .30], pole: [.9, .2, .3], h: [-.9, .3, .1] }, R: [[-.80, -.40, .40], [-.70, 0, .70], [-.40, .20, .90]], fL: 50 }, 's'],
      [.74, { hips: [6, 4, 0], chest: [18, 28, 0], look: [12, -22, 0], root: [0, -.20, -.08], L: { to: [-.12, .08, .29], pole: [.9, .3, .3], h: [-.9, .3, .1] } }]], { gone: { L: [.10, .86] } }),
    // the tube lies on his right shoulder, cheek against it, one hand under the trigger and the other out ahead under its nose, and he stands to it like a man in a wind. It goes, and it takes a whole step out of him
    'Rocket Launcher': gu(.92, [[.10, 'whoosh'], [.22, 'hit']], [
      [.10, { hips: [2, -40, 0], chest: [4, -54, 0], look: [2, 0, 0], root: [-.02, -.16, .02], kL: [.08, .04, .40], kR: [.09, .04, -.30], R: { to: [-.26, .16, .02], pole: [-.9, -.3, -.2], h: [0, .30, .95] }, L: { to: [-.12, .10, .42], pole: [.8, -.6, 0], h: [-.10, .50, .86] } }],
      [.215, { hips: [4, -44, 0], chest: [8, -58, -6], look: [4, 0, -18], root: [0, -.20, .02], kL: [.08, 0, .44], kR: [.09, 0, -.36], R: { to: [-.27, .18, .10], pole: [-.9, -.3, -.2], h: [0, .02, 1] }, L: { to: [-.18, .11, .50], pole: [.8, -.6, 0], h: [-.04, .06, 1] } }, 's'],
      [.29, { hips: [-8, -50, 0], chest: [-24, -72, -8], look: [4, 0, -4], root: [-.02, -.16, -.36], kL: [.08, .20, .24], kR: [.12, .02, -.70], R: { to: [-.32, .22, -.06], pole: [-.9, -.2, -.4], h: [0, .46, .88] }, L: { to: [-.10, .24, .44], pole: [.8, -.6, 0], h: [-.10, .74, .66] } }, 'l'],
      [.44, { hips: [4, -40, 0], chest: [8, -52, -4], look: [4, 0, -6], root: [0, -.18, -.40], kL: [.08, 0, .02], kR: [.12, .02, -.72], R: { to: [-.28, .14, .04], pole: [-.9, -.3, -.2], h: [0, .24, .96] }, L: { to: [-.10, .08, .46], pole: [.8, -.6, 0], h: [0, .30, .95] } }, 's'],
      [.64, { hips: [2, -26, 0], chest: [6, -30, 0], look: [0, 0, 0], root: [-.02, -.15, -.24], kL: [.06, 0, .02], kR: [.07, 0, -.46], R: { to: [-.30, -.12, .22], pole: [-.9, -.5, -.2], h: [0, .50, .86] }, L: { to: [.10, -.16, .40], pole: [.8, -.6, 0], h: [0, .20, .97] } }, 's']]),
    // the side of the boot against the can, both arms out for balance, and he looks away as if somebody else had done it
    'Napalm Zone': gu(1.06, [[.22, 'whoosh'], [.40, 'cast']], [
      [.20, { hips: [2, -40, 0], chest: [6, -20, 0], look: [16, 0, 0], root: [.10, -.06, -.02], kL: [.10, 0, .10], kR: [.06, .16, -.44], R: [[-.86, -.40, .30], [-.70, -.20, .68], [-.40, -.20, .90]], L: [[.86, -.40, -.10], [.70, -.30, .60], [.40, -.30, .86]] }],
      [.40, { hips: [-10, 14, 4], chest: [-10, -14, -4], look: [18, 0, 0], root: [.12, -.05, .02], kR: [-.10, .30, .62], R: [[-.86, .10, -.50], [-.90, .30, -.10], [-.70, .50, .40]], L: [[.80, -.20, .56], [.70, .20, .68], [.50, .50, .70]] }, 's'],
      [.52, { hips: [-10, 18, 4], chest: [-8, -18, -4], root: [.12, -.04, .02], kR: [-.14, .34, .60] }, 'o'],
      [.70, { hips: [0, -8, -3], chest: [2, 6, 0], look: [-4, -34, 0], root: [-.02, -.10, -.02], kL: [.06, 0, .14], kR: [.06, 0, -.10], R: [[-.60, -.76, .20], [-.20, .10, .97], [-.10, .50, .86]], L: [[.60, -.76, .10], [.30, -.40, .86], [.10, -.20, .97]] }, 's']], { full: true }),
    // tar and a sock: swung round once at the end of a straight arm and let go sideways, wiping the hand on the coat afterwards
    'Sticky Bomb': gu(.86, [[.10, 'whoosh'], [.24, 'cast']], [
      [.10, { hips: [2, 20, -2], chest: [6, 54, 0], look: [2, 0, 0], root: [-.02, -.14, -.08], L: [[.86, -.30, -.40], [.84, -.10, -.54], [.70, 0, -.70]], R: LOWR }],
      [.17, { hips: [4, -4, 0], chest: [10, 8, -6], root: [0, -.20, .04], kL: [.08, .04, .34], L: [[.96, .06, .26], [.94, .10, .30], [.90, .10, .40]] }, 'l'],
      [.24, { hips: [4, -34, 0], chest: [8, -44, -8], look: [0, 0, 0], root: [0, -.22, .12], kL: [.08, 0, .38], kR: [.07, .04, -.14], L: [[.46, .16, .87], [.24, .16, .95], [0, .16, .98]], fL: 4 }, 'l'],
      [.31, { hips: [2, -44, 0], chest: [6, -72, -6], root: [0, -.20, .10], L: [[.10, .06, .99], [-.40, .04, .91], [-.70, 0, .70]] }, 'l'],
      [.52, { hips: [2, -16, -4], chest: [10, 2, 0], look: [20, 14, 0], root: [-.04, -.10, -.02], kL: [.05, 0, .18], kR: [.05, 0, -.10], L: { to: [.22, -.40, .18], pole: [.9, -.1, -.4], h: [0, -.9, .3] } }, 's'],
      [.64, { L: { to: [.26, -.48, .06], pole: [.9, -.1, -.4], h: [0, -.9, .1] }, fL: 60 }]], { gone: { L: [.03, .68] } }),
    // he waves the airship in: both guns go back together over the right shoulder, and then they are laid along the runway in one long pull across him, and he goes down on it with his whole back
    'Carpet Bomb': gu(1.14, [[.20, 'whoosh'], [.38, 'hit']], [
      [.19, { hips: [-3, -40, -4], chest: [-8, -72, -6], look: [-14, -40, 0], root: [-.08, -.06, -.14], kL: [.08, .06, .10], kR: [.10, 0, -.16], R: [[-.70, .06, -.70], [-.66, .36, -.66], [-.50, .60, -.62]], L: [[-.30, -.10, .95], [-.80, .30, .50], [-.76, .60, .20]] }],
      [.29, { hips: [6, -14, 0], chest: [14, -26, 0], look: [-6, -14, 0], root: [0, -.16, .08], kL: [.08, .06, .40], R: [[-.70, .26, .66], [-.44, .50, .74], [-.30, .56, .76]], L: [[.10, .10, .98], [-.20, .40, .90], [-.20, .50, .84]] }, 'l'],
      [.38, { hips: [16, 8, 0], chest: [40, 22, 0], look: [-2, 6, 0], root: [.02, -.26, .26], kL: [.08, 0, .60], kR: [.08, .07, -.26], R: [[-.16, -.20, .97], [.06, -.24, .96], [.10, -.26, .96]], L: [[.40, -.16, .90], [.36, -.18, .92], [.30, -.20, .94]] }, 'l'],
      [.58, { hips: [14, 22, 0], chest: [34, 48, 0], look: [-8, 24, 0], root: [.05, -.24, .22], R: [[.20, -.10, .97], [.50, -.04, .86], [.60, 0, .80]], L: [[.84, -.20, .50], [.86, -.06, .50], [.80, .06, .60]] }, 'o'],
      [.80, { hips: [2, -8, -3], chest: [8, 4, 0], look: [-16, 6, 0], root: [-.02, -.14, .06], kL: [.05, 0, .28], kR: [.05, 0, -.10], R: [[-.60, -.74, .30], [-.20, .10, .97], [-.10, .50, .86]], L: [[.70, -.60, .36], [.40, -.20, .90], [.20, 0, .97]] }]]),
    // feet apart among the sticks: he punches them off from the ribs, left, right, left, right, each fist straight out at them and thrown up by what leaves it, and the shoulders do it
    'Rocket Barrage': gu(1.06, [[.10, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [10, -20, 0], chest: [26, -34, 0], look: [-4, 0, 0], root: [0, -.18, -.02], kL: [.12, 0, .28], kR: [.12, 0, -.22], R: { to: [-.26, -.30, .02], pole: [-.8, 0, -.7], h: [0, .10, .99] }, L: { to: [.24, -.26, .20], pole: [.8, -.2, -.6], h: [0, .10, .99] } }],
      ...[[.20, 1], [.33, -1], [.44, 1], [.55, -1], [.66, 1]].map(([t, r], i) => [t, { hips: [4, -6 + r * 18, r * 4], chest: [r > 0 ? 6 : 10, -4 + r * 40, -r * 8], look: [-4, 0, 0], root: [r * .07, i % 2 ? -.18 : -.14, .05], kL: [.12, 0, .32], kR: [.12, 0, -.26], R: r > 0 ? [[-.26, -.02, .96], [-.12, .05, .99], [-.04, .08, 1]] : { to: [-.28, -.28, .04], pole: [-.8, 0, -.7], h: [0, .10, .99] }, L: r < 0 ? [[.26, -.02, .96], [.12, .05, .99], [.04, .08, 1]] : { to: [.28, -.28, .04], pole: [.8, 0, -.7], h: [0, .10, .99] } }, 's']),
      [.82, { hips: [4, -10, -2], chest: [10, 0, 0], look: [-10, 0, 0], root: [-.02, -.28, 0], kL: [.08, 0, .22], kR: [.09, .02, -.18], R: [[-.66, -.64, .40], [-.30, .10, .95], [-.10, .50, .86]], L: [[.66, -.64, .40], [.30, -.10, .95], [.10, 0, .99]] }]]),
    // one finger up: wait. He looks at his watch, he looks at the sky; and then he runs two steps the other way, turns his back to it, pulls his head in and lays both arms over it, until the wind has gone over him
    'Tactical Nuke': gu(1.70, [[.24, 'whoosh'], [.48, 'cast']], [
      [.22, { hips: [0, -14, -4], chest: [6, 6, 0], look: [26, 14, 0], root: [-.04, -.05, 0], L: { to: [.12, -.06, .30], pole: [.9, -.3, 0], h: [-.86, .30, .30] }, R: LOWR }],
      [.48, { hips: [-5, -8, -5], chest: [-14, 4, 6], look: [-30, 0, 0], root: [-.05, .02, .02], R: [[-.30, .90, .30], [-.10, .98, .16], [0, .99, .10]], L: { to: [.18, -.16, .24], pole: [.9, -.4, 0], h: [-.6, .5, .5] } }, 's'],
      [.60, { hips: [-4, 0, -4], chest: [-10, 14, 4], look: [-34, 0, 4], root: [-.03, -.06, -.04], R: [[-.40, .86, .30], [-.20, .97, .10], [-.10, .99, 0]] }],
      [.74, { hips: [10, 60, 0], chest: [26, 84, 0], look: [6, 50, 0], root: [.10, -.16, -.10], kL: [.34, .04, -.10], kR: [.02, 0, .04], R: [[-.60, -.40, .70], [-.10, -.30, .95], [.20, -.30, .93]], L: [[.50, -.40, -.76], [.70, -.30, -.64], [.76, -.30, -.56]] }, 's'],
      [.90, { hips: [26, 78, 0], chest: [52, 96, 0], look: [50, 88, 0], root: [.16, -.31, -.12], kL: [.30, 0, -.14], kR: [-.06, 0, .02], R: { to: [.32, -.12, .24], pole: [.2, -.5, .9], h: [.70, .60, -.30] }, L: { to: [.29, -.10, -.24], pole: [.2, -.5, -.9], h: [.62, .76, 0] } }, 's'],
      [1.06, { hips: [28, 78, 4], chest: [58, 98, 6], look: [56, 90, 0], root: [.20, -.33, -.12] }, 'l'],
      [1.24, { hips: [22, 74, 0], chest: [58, 88, 0], look: [40, 60, 0], root: [.17, -.31, -.12], R: { to: [.27, -.20, .22], pole: [.2, -.7, .7], h: [.60, .50, -.20] } }, 's'],
      [1.44, { hips: [6, 26, -2], chest: [14, 40, 0], look: [-4, 0, 0], root: [.04, -.20, -.08], kL: [.16, 0, .02], kR: [.04, .04, -.06], R: [[-.50, -.80, .30], [-.10, .20, .97], [-.10, .60, .80]], L: HIP }]], { full: true }),
    // it comes folded. He sets it down in front of him, looks at it, gives it a boot in the ribs, and it stands up; one nod, hands on his belt: well then
    'Gun Turret': gu(1.10, [[.22, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [16, -8, 0], chest: [46, 0, 0], look: [30, 0, 0], root: [0, -.26, .06], kL: [.10, 0, .26], kR: [.10, 0, -.14], R: { to: [-.15, -.46, .40], pole: [-.9, 0, -.2], h: [.26, -.5, .8] }, L: { to: [.18, -.46, .40], pole: [.9, 0, -.2], h: [-.26, -.5, .8] } }],
      [.30, { hips: [0, -40, 0], chest: [4, -26, 0], look: [24, 0, 0], root: [.10, -.06, -.04], kL: [.12, 0, .12], kR: [.06, .22, -.48], R: [[-.70, -.60, .40], [-.50, -.10, .86], [-.20, .40, .90]], L: [[.80, -.50, -.30], [.70, -.40, .56], [.40, -.30, .86]] }, 's'],
      [.42, { hips: [-14, 20, 4], chest: [-16, -8, -4], look: [18, 0, 0], root: [.12, -.08, .02], kR: [.00, .46, .72], R: [[-.74, -.56, .10], [-.60, -.16, .78], [-.30, .06, .95]], L: [[.76, -.20, .60], [.60, .10, .80], [.40, .30, .86]] }, 's'],
      [.50, { hips: [-12, 22, 4], chest: [-12, -10, -4], root: [.12, -.10, .02], kR: [.00, .36, .60] }, 'l'],
      [.64, { hips: [-4, -6, -4], chest: [-8, -4, 0], look: [-4, 0, 0], root: [-.04, -.06, -.06], kL: [.08, 0, .16], kR: [.08, 0, -.12], R: { to: [-.32, -.40, .06], pole: [-.9, .3, -.4], h: [-.20, -.90, .30] }, L: { to: [.34, -.40, .06], pole: [.9, .3, -.4], h: [.20, -.90, .30] } }, 's'],
      [.76, { hips: [-2, -6, -4], chest: [0, -4, 0], look: [26, 0, 0], root: [-.04, -.10, -.05] }, 's'],
      [.88, { hips: [-3, -8, -4], chest: [-6, -4, 0], look: [-2, 0, 4], root: [-.05, -.05, -.05] }, 's']], { full: true }),
    // out of the hatbox on the flat of the left hand; he brings it to his chin, looks it in the eye and blows, and off it goes over his fingertips. Two fingers to the brow after it
    'Support Drone': gu(1.04, [[.20, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [8, -10, -2], chest: [26, 6, 0], look: [20, 4, 0], root: [-.02, -.18, 0], L: { to: [.08, -.38, .36], pole: [.9, -.1, -.1], h: [0, -.2, .9] }, R: LOWR, fL: 14 }],
      [.31, { hips: [-6, -10, -4], chest: [-18, -6, 0], look: [6, 0, 0], root: [-.04, .00, -.12], L: { to: [.04, .02, .30], pole: [.9, -.6, 0], h: [0, .1, .99] }, fL: 0 }, 's'],
      [.42, { hips: [10, -14, -4], chest: [28, -12, 0], look: [-8, 0, 0], root: [-.03, -.14, .14], kL: [.05, 0, .26], kR: [.05, .05, -.10], L: { to: [.10, .03, .52], pole: [.9, -.6, 0], h: [0, .3, .95] }, jaw: [10, 0, 0] }, 's'],
      [.49, { hips: [4, -12, -5], chest: [10, -2, 0], look: [-18, 4, 0], root: [-.04, -.05, .10], L: [[.34, -.10, .94], [.30, .24, .92], [.26, .50, .82]], jaw: [4, 0, 0] }, 's'],
      [.60, { hips: [-2, 4, -6], chest: [-10, 26, -4], look: [-24, 22, 0], root: [-.03, -.02, .04], L: [[.66, .30, .70], [.60, .70, .40], [.40, .86, .30]], jaw: [0, 0, 0] }, 's'],
      [.74, { hips: [-4, -14, -8], chest: [-10, -22, -6], look: [-22, -4, 4], root: [-.10, -.01, -.02], kR: [.05, 0, -.08], L: [[.64, -.76, .10], [.40, -.66, .64], [.30, -.50, .80]], R: { to: [-.26, .20, .26], pole: [-.9, .2, 0], h: [-.50, .84, .20] } }, 's'],
      [.86, { hips: [-2, -12, -5], chest: [-4, 6, 0], look: [-12, 6, 0], root: [-.06, -.03, -.02], L: HIP, R: [[-.80, -.10, .60], [-.70, .50, .50], [-.60, .70, .40]], fL: 60 }]], { gone: { L: [.10, .82] } }),
    // the guns in the belt and the coat open: he sets the spanner to his own breastbone, standing, side on, the elbow up by his ear, and gives it two great turns with his whole shoulder; at the second his eyes are already on you. Then he tries the arm
    'Repair Kit': gu(1.36, [[.20, 'whoosh'], [.40, 'cast']], [
      [.10, { root: [-.03, -.05, 0], kL: [.05, 0, .16], hips: [6, 0, 0], chest: [14, 0, 0], look: [14, 0, 0], L: { to: [.26, -.44, -.02], pole: [.8, .1, -.6], h: [.10, -.90, .40] }, R: { to: [-.26, -.44, -.02], pole: [-.8, .1, -.6], h: [-.10, -.90, .40] } }],
      [.32, { root: [-.03, -.08, 0], hips: [4, 26, 0], chest: [6, 14, -6], look: [12, 14, 0], L: { to: [.14, -.24, .24], pole: [.9, -.3, 0], h: [-.80, .20, .50] }, R: { to: [-.40, .0, .12], pole: [-.9, .3, -.3], h: [.60, .30, .70] } }],
      [.50, { hips: [0, 22, -4], chest: [-8, -8, -16], look: [2, 16, 4], R: { to: [-.50, .20, .14], pole: [-.9, .5, -.4], h: [.30, .80, .50] } }, 's'],
      [.62, { root: [.03, -.14, .04], hips: [8, 34, 0], chest: [22, 56, 12], look: [10, 20, 8], R: { to: [.06, -.24, .30], pole: [-.9, .3, .1], h: [.70, -.20, .60] } }, 'l'],
      [.74, { hips: [8, 34, 0], chest: [25, 58, 13], look: [8, 20, 8] }, 's'],
      [.88, { root: [-.03, -.04, -.03], hips: [-2, 20, -5], chest: [-12, -10, -18], look: [-8, 6, 4], R: { to: [-.52, .24, .12], pole: [-.9, .5, -.4], h: [.24, .86, .44] } }, 's'],
      [.99, { root: [.03, -.13, .04], hips: [6, 30, 0], chest: [16, 54, 14], look: [-10, -4, 10], R: { to: [.08, -.22, .32], pole: [-.9, .3, .1], h: [.70, -.20, .60] } }, 'l'],
      [1.07, { hips: [6, 26, 0], chest: [18, 48, 12], look: [-12, -4, 9] }, 's'],
      [1.19, { root: [-.03, -.05, 0], hips: [4, -8, -3], chest: [8, -10, 0], look: [-6, 0, 6], R: { to: [-.27, -.40, .0], pole: [-.9, .1, -.5], h: [-.10, -.90, .40] }, L: { to: [.27, -.42, .0], pole: [.9, .1, -.5], h: [.10, -.90, .40] } }, 's']], { gone: { L: [.10, 1.23], R: [.10, 1.23] } }),
    // a knife switch as long as his arm, and high: up to it on his toes with both hands, and down with all his weight. It bites: he snatches both hands to his chest, spins on his heel away from it and stands there with his shoulders at his ears, shaking
    'Tesla Coil': gu(1.12, [[.22, 'whoosh'], [.42, 'cast']], [
      [.23, { hips: [-5, 0, -2], chest: [-14, 12, 0], look: [-26, 10, 0], root: [0, .08, .02], kL: [.05, .07, .20], kR: [.06, .08, -.06], R: { to: [-.08, .48, .22], pole: [-.8, .3, .2], h: [.6, .7, .3] }, L: { to: [.18, .50, .22], pole: [.9, .2, .1], h: [-.6, .7, .3] } }],
      [.33, { hips: [4, -2, 0], chest: [10, 12, 0], look: [4, 6, 0], root: [0, -.12, .04], kL: [.06, 0, .24], R: { to: [-.02, .02, .50], pole: [-.8, -.2, .1], h: [.2, .3, .9] }, L: { to: [.22, .04, .50], pole: [.9, -.2, 0], h: [-.2, .3, .9] } }, 'l'],
      [.42, { hips: [16, -4, 0], chest: [40, 8, 0], look: [14, 0, 0], root: [0, -.26, .04], kL: [.08, 0, .26], kR: [.08, 0, -.12], R: { to: [.0, -.44, .36], pole: [-.8, 0, -.2], h: [.2, -.3, .9] }, L: { to: [.24, -.42, .36], pole: [.9, 0, -.2], h: [-.2, -.3, .9] } }, 'l'],
      [.54, { hips: [2, -40, -4], chest: [2, -66, -10], look: [14, -20, -12], root: [-.10, -.14, -.22], kL: [.05, .14, 0], kR: [.10, 0, -.36], R: { to: [-.26, -.10, .16], pole: [-.8, .2, -.6], h: [-.60, .70, .30] }, L: { to: [.04, -.12, .26], pole: [.8, .3, .3], h: [-.20, .90, .30] } }, 's'],
      ...[[.61, 5], [.67, -5], [.73, 4], [.79, -3]].map(([t, r]) => [t, { hips: [4, -40 + r * .5, r * .5], chest: [12, -58 + r, r * 1.4], look: [16, -8 - r, -r * 2], root: [-.11 + r * .003, -.22 - r * .004, -.22], kL: [.06, 0, -.04], kR: [.10, 0, -.36] }, 'l']),
      [.92, { hips: [-1, -20, -4], chest: [-2, -20, 0], look: [6, 0, 0], root: [-.05, -.08, -.12], kL: [.05, 0, .06], kR: [.07, 0, -.20], R: [[-.70, -.64, .30], [-.30, .10, .95], [-.20, .50, .84]], L: [[.70, -.66, .20], [.30, -.20, .93], [.10, 0, .99]] }]]),
    // the coat is spread like a hen's wings over what he has set down, and he sinks with it until the light is up all round
    'Shield Generator': gu(1.10, [[.20, 'whoosh'], [.40, 'cast']], [
      [.18, { hips: [-3, -14, -2], chest: [-10, -8, 0], look: [6, 0, 0], root: [-.02, .03, -.02], kL: [.10, .06, .14], R: [[-.76, .60, .20], [-.50, .84, .10], [-.30, .90, .20]], L: [[.76, .60, .20], [.50, .84, .10], [.30, .90, .20]] }],
      [.40, { hips: [10, -8, 0], chest: [28, 0, 0], look: [16, 0, 0], root: [0, -.26, .02], kL: [.14, 0, .18], kR: [.16, 0, -.12], R: [[-.94, -.24, .16], [-.90, -.36, .10], [-.80, -.50, .20]], L: [[.94, -.24, .16], [.90, -.36, .10], [.80, -.50, .20]] }, 's'],
      [.58, { chest: [32, 0, 3], look: [6, 0, 0], root: [0, -.28, .02], R: [[-.90, -.40, .10], [-.90, -.36, .20], [-.84, -.40, .30]], L: [[.92, -.30, .20], [.92, -.20, .20], [.86, -.20, .40]] }, 'o'],
      [.80, { hips: [3, -12, -3], chest: [8, 0, 0], look: [0, 0, 0], root: [-.03, -.17, -.01], kL: [.07, 0, .14], kR: [.07, 0, -.10], R: [[-.76, -.60, .24], [-.40, 0, .90], [-.20, .40, .90]], L: [[.70, -.70, .10], [.40, -.36, .84], [.20, -.20, .95]] }]]),
    // he hits the thing in his chest with his fist until it catches; and then it runs him: he beats the two pistols together, barrel on barrel, faster and deeper, five times, the boots stamping to it, and comes up out of it with a jerk, chin up
    'Overclock': gu(1.26, [[.20, 'whoosh'], [.42, 'cast']], [
      [.13, { hips: [0, -14, -4], chest: [-4, -20, 0], look: [30, 0, 0], root: [-.04, -.04, -.03], R: { to: [-.36, -.04, .30], pole: [-.9, 0, -.2], h: [.40, .30, .86] }, L: [[.60, -.78, .10], [.30, -.60, .74], [.10, -.60, .80]] }],
      [.22, { chest: [10, 6, 0], look: [34, 0, 0], root: [-.04, -.12, -.04], R: { to: [-.08, -.10, .22], pole: [-.9, 0, 0], h: [.90, .16, .40] } }, 'l'],
      [.31, { chest: [-2, -16, 0], look: [26, 0, 0], root: [-.04, -.05, -.03], R: { to: [-.34, -.04, .30], pole: [-.9, 0, -.2], h: [.40, .30, .86] } }, 's'],
      [.41, { hips: [6, -8, -2], chest: [16, 8, 0], look: [20, 0, 0], root: [-.03, -.16, -.02], R: { to: [-.08, -.10, .22], pole: [-.9, 0, 0], h: [.90, .16, .40] } }, 'l'],
      ...[.53, .65, .76, .86, .95].flatMap((t, i, A) => { const r = i % 2 ? -1 : 1, w = (t - (i ? A[i - 1] : .41)) * .5, d = i * .015, hand = (sg, x, y, z, h) => ({ to: [sg * x, y, z], pole: [sg * .9, -.1, -.4], h: [sg * h[0], h[1], h[2]] });      // steel on steel, five times, every time sooner and lower
        return [[t - w, { hips: [2, -6 - r * 10, 0], chest: [0 + i * 3, -r * 14, 0], look: [14, 0, -r * 6], root: [r * .02, -.10 - i * .04, -.02], kL: [.12, r > 0 ? .05 : 0, .18], kR: [.14, r < 0 ? .05 : 0, -.12], R: hand(-1, .40, -.10 - d, .24, [.40, .60, .70]), L: hand(1, .40, -.18 - d, .24, [.40, .50, .76]) }, 's'],
          [t, { hips: [8, -6 + r * 4, 0], chest: [16 + i * 3, r * 6, r * 3], look: [18, 0, r * 4], root: [0, -.18 - i * .045, .04], R: hand(-1, .11, -.17 - d + r * .02, .40, [-.40, .56, .72]), L: hand(1, .11, -.17 - d - r * .02, .40, [-.40, .56, .72]) }, 'l']]; }),
      [1.03, { hips: [12, -8, 0], chest: [38, 0, 0], look: [22, 0, 0], root: [0, -.28, -.02], kL: [.12, 0, .18], kR: [.14, 0, -.12], R: [[-.70, -.56, -.30], [-.34, -.30, .89], [-.24, -.20, .95]], L: [[.70, -.56, -.30], [.34, -.30, .89], [.24, -.20, .95]] }, 's'],
      [1.13, { hips: [-5, -12, -4], chest: [-16, -4, 0], look: [-14, 0, 0], root: [-.03, .04, .02], kL: [.06, .03, .16], kR: [.06, .03, -.10], R: [[-.56, -.76, .32], [-.10, .20, .97], [-.04, .50, .86]], L: [[.56, -.76, .32], [.10, .10, .99], [.04, .10, .99]] }, 'l']]),
    // he draws it on the floor with the muzzle: from here, to there. And that is yours, and this is mine
    'Laser Fence': gu(1.04, [[.22, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [6, -40, 0], chest: [18, -60, 0], look: [22, -40, 0], root: [-.06, -.18, -.02], kR: [.10, 0, -.12], R: [[-.80, -.50, .30], [-.76, -.56, .30], [-.70, -.64, .30]], L: [[.56, -.70, .44], [.10, -.20, .97], [-.20, 0, .97]] }],
      [.30, { hips: [8, -16, 0], chest: [24, -14, 0], look: [26, 0, 0], root: [0, -.20, .04], kL: [.10, 0, .24], R: [[-.24, -.60, .76], [-.14, -.62, .77], [-.06, -.66, .75]] }, 'l'],
      [.42, { hips: [6, 14, 0], chest: [20, 42, 0], look: [22, 30, 0], root: [.06, -.18, .04], R: [[.40, -.44, .80], [.56, -.48, .67], [.64, -.50, .58]], L: [[.76, -.60, -.20], [.70, -.40, .56], [.60, -.20, .76]] }, 'l'],
      [.54, { hips: [0, 14, -2], chest: [2, 44, 0], look: [6, 10, 0], root: [.04, -.12, 0], R: [[.40, .30, .86], [.40, .74, .54], [.30, .94, .10]] }, 's'],
      [.76, { hips: [-2, -10, -5], chest: [-6, 4, 0], look: [2, 0, 6], root: [-.05, -.05, -.03], R: [[-.50, -.40, .76], [-.10, .60, .78], [0, .90, .40]], L: HIP }]]),
    // it is put on like a wet coat: down into it, one shoulder, the other shoulder, and then he stands up in it and is heavier
    'Mech Suit': gu(1.44, [[.26, 'whoosh'], [.50, 'cast']], [
      [.20, { hips: [12, -14, 0], chest: [38, -8, 0], look: [30, 0, 0], root: [0, -.26, -.02], kL: [.14, 0, .14], kR: [.16, 0, -.10], R: [[-.50, -.84, .20], [.10, -.80, .56], [.30, -.70, .60]], L: [[.50, -.84, .20], [-.10, -.80, .56], [-.30, -.70, .60]] }],
      [.34, { hips: [8, 0, -6], chest: [26, 16, -16], look: [16, 0, 0], root: [.04, -.23, 0], R: [[-.80, .10, .56], [-.60, -.60, .50], [-.50, -.70, .50]] }, 's'],
      [.44, { hips: [6, -20, 6], chest: [20, -20, 16], look: [8, 0, 0], root: [-.04, -.20, 0], L: [[.80, .10, .56], [.60, -.60, .50], [.50, -.70, .50]], R: [[-.86, -.40, .20], [-.60, -.30, .74], [-.40, 0, .90]] }, 's'],
      [.54, { hips: [-4, -8, 0], chest: [-12, 0, 0], look: [-8, 0, 0], root: [0, .02, .02], kL: [.14, .10, .16], R: [[-.98, .06, .10], [-.80, -.56, .20], [-.60, -.60, .52]], L: [[.98, .06, .10], [.80, -.56, .20], [.60, -.60, .52]] }, 's'],
      [.66, { hips: [4, -6, 0], chest: [10, 4, 0], look: [2, 0, 0], root: [0, -.18, .02], kL: [.14, 0, .18], R: [[-.90, -.40, .20], [-.70, -.30, .66], [-.30, -.10, .95]], L: [[.90, -.40, .20], [.70, -.30, .66], [.30, -.10, .95]] }, 's'],
      [.96, { hips: [2, -10, 3], chest: [6, -8, 5], look: [0, 6, -4], root: [-.05, -.16, .01], R: [[-.88, -.36, .30], [-.66, -.10, .74], [-.30, .10, .95]], L: [[.90, -.44, .10], [.70, -.40, .60], [.30, -.30, .90]] }],
      [1.20, { hips: [1, -12, -3], chest: [4, 0, -2], look: [0, 0, 2], root: [-.01, -.12, 0], kL: [.08, 0, .15], kR: [.08, 0, -.09] }]]),
    // the crane man's language, and he is the crane: hoist, the whole of him up on his toes with it, round it goes, further, there; and then the flat of the arm comes down from the sky to the floor and all his weight with it: down
    'War Machine': gu(1.56, [[.20, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [4, -30, -5], chest: [12, -46, 0], look: [-14, -6, 0], root: [-.05, -.18, -.08], kL: [.08, 0, .20], kR: [.09, 0, -.16], L: LOWR.map(([x, y, z]) => [-x, y, z]), R: [[-.70, -.60, .30], [-.70, -.20, .66], [-.60, .20, .76]] }],
      [.31, { hips: [-3, -16, -5], chest: [-8, -14, 0], look: [-30, -4, 0], root: [-.05, .05, -.04], kR: [.08, .05, -.12], R: [[-.70, .60, .40], [-.20, .97, .20], [.20, .97, .10]] }, 's'],
      [.42, { hips: [-4, -10, -6], chest: [-14, -4, 6], look: [-34, 0, 0], root: [-.06, .06, -.02], R: [[-.40, .90, .10], [.10, .98, -.20], [.40, .86, -.30]] }, 's'],
      [.54, { hips: [-4, -18, -2], chest: [-14, -26, 2], look: [-34, -10, 0], root: [-.02, .04, -.04], R: [[-.60, .78, -.16], [-.50, .80, -.34], [-.30, .90, -.30]] }, 's'],
      [.66, { hips: [-4, -24, 2], chest: [-12, -36, -4], look: [-32, -14, 0], root: [.02, .06, -.05], R: [[-.78, .62, .06], [-.80, .60, .04], [-.60, .80, .06]] }, 's'],
      [.79, { hips: [2, -10, 0], chest: [4, -8, 0], look: [-20, 0, 0], root: [0, -.06, .06], kL: [.08, .06, .40], R: [[-.60, .50, .62], [-.40, .66, .64], [-.30, .70, .66]] }, 'l'],
      [.90, { hips: [18, 6, 0], chest: [46, 14, 0], look: [6, 0, 0], root: [.02, -.31, .20], kL: [.10, 0, .54], kR: [.10, .10, -.30], R: [[-.40, -.56, .72], [-.26, -.80, .54], [-.20, -.86, .46]], L: [[.80, -.10, -.60], [.86, .10, -.50], [.70, .30, -.60]] }, 'l'],
      [1.06, { hips: [16, 4, 0], chest: [40, 10, 0], look: [-10, 0, 0], root: [.02, -.29, .19], R: [[-.46, -.50, .74], [-.36, -.70, .62], [-.30, -.76, .58]] }, 'o'],
      [1.28, { hips: [4, -10, -3], chest: [12, 0, 0], look: [-4, 0, 0], root: [-.03, -.17, .06], kL: [.06, 0, .28], kR: [.06, 0, -.14], R: [[-.62, -.74, .26], [-.30, -.20, .93], [-.20, .10, .97]], L: HIP }, 's']], { full: true }),
    // two hands on the thing, both knees soft: it goes off beside his hip, spins his right side back like a barn door and takes a step out of him, and he has to put the left hand out to stay up
    'Heavy Shell': gu(.86, [[.08, 'whoosh'], [.22, 'cast']], [
      [.10, { hips: [6, -36, 0], chest: [16, -46, 0], look: [0, 0, 0], root: [-.02, -.18, -.06], kL: [.08, .05, .36], kR: [.09, .04, -.28], R: { to: [-.32, -.36, .02], pole: [-.8, .2, -.7], h: [.06, .06, .99] }, L: { to: [-.14, -.32, .32], pole: [.7, -.3, .3], h: [-.20, .10, .97] } }],
      [.21, { hips: [10, -26, 0], chest: [28, -28, 0], look: [-4, 0, 0], root: [0, -.24, .10], kL: [.08, 0, .46], kR: [.09, 0, -.34], R: { to: [-.28, -.32, .20], pole: [-.8, .2, -.7], h: [0, 0, 1] }, L: { to: [-.08, -.28, .46], pole: [.7, -.4, .1], h: [0, 0, 1] } }, 's'],
      [.29, { hips: [-6, -60, 6], chest: [-10, -100, 8], look: [6, -10, 0], root: [-.04, -.23, -.20], kL: [.08, .06, .34], kR: [.12, .04, -.46], R: { to: [-.40, -.16, -.30], pole: [-.6, .5, -.8], h: [-.30, .70, .60] }, L: [[.20, -.20, .96], [.30, .20, .93], [.20, .50, .84]] }, 'l'],
      [.44, { hips: [6, -60, 0], chest: [16, -92, 0], look: [10, -10, 0], root: [-.04, -.24, -.22], R: { to: [-.36, -.36, -.26], pole: [-.6, .4, -.8], h: [-.30, .30, .90] }, L: [[.50, -.56, .66], [.60, -.40, .70], [.50, -.20, .84]] }, 's'],
      [.64, { hips: [4, -30, -2], chest: [12, -36, 0], look: [0, 0, 0], root: [-.03, -.18, -.12], kL: [.06, 0, .24], kR: [.08, .04, -.28], R: { to: [-.34, -.28, .12], pole: [-.8, .1, -.7], h: [-.10, .30, .94] }, L: HIP }, 's']]),
    // off the left hand, the way one lights a stove one does not trust: arm long and face turned away
    'Incendiary Shell': gu(.72, [[.08, 'whoosh'], [.22, 'cast']], [
      [.10, { hips: [8, 0, 0], chest: [20, 20, 0], look: [8, 0, 0], root: [0, -.18, -.08], kL: [.06, 0, .24], kR: [.07, .05, -.26], L: { to: [.24, -.40, .20], pole: [.9, -.1, -.4], h: [0, -.20, .97] }, R: [[-.60, -.76, .10], [-.30, -.60, .74], [-.10, -.60, .78]] }],
      [.215, { hips: [2, -26, 0], chest: [4, -44, 0], look: [6, -30, 8], root: [0, -.22, .06], kL: [.06, 0, .36], kR: [.07, .02, -.32], L: at(4, 6) }, 's'],
      [.28, { hips: [-4, -34, 0], chest: [-8, -56, 0], look: [4, -34, 6], root: [0, -.20, -.08], L: [[.40, .20, .90], [.36, .44, .82], [.30, .80, .50]] }, 'l'],
      [.44, { hips: [2, -22, 0], chest: [2, -30, 0], look: [-4, -6, 0], root: [0, -.18, -.04], kR: [.07, .04, -.26], L: [[.40, -.10, .90], [.24, .20, .95], [.16, .50, .84]], R: LOWR }, 's']]),
    // knock, knock: he raps the breastplate with both fists, turns to show the holes in it, and is rather proud of them
    'Flak Vest': gu(1.14, [[.21, 'whoosh'], [.42, 'cast']], [
      [.16, { hips: [-3, -14, -4], chest: [-10, -6, 0], look: [4, 0, 0], root: [-.04, .01, -.04], R: [[-.86, -.30, .40], [-.30, .40, .86], [.30, .60, .74]], L: [[.86, -.30, .40], [.30, .40, .86], [-.30, .60, .74]] }],
      [.28, { hips: [2, -14, -3], chest: [6, -6, 0], look: [16, 0, 0], root: [-.03, -.10, -.03], kL: [.09, 0, .14], R: { to: [-.10, -.10, .22], pole: [-.9, -.2, 0], h: [.16, .94, .3] }, L: { to: [.12, -.14, .22], pole: [.9, -.2, 0], h: [-.16, .94, .3] } }, 'l'],
      [.35, { chest: [-4, -6, 0], root: [-.03, -.04, -.04], R: { to: [-.26, -.04, .32], pole: [-.9, -.1, 0], h: [.4, .8, .3] }, L: { to: [.28, -.08, .32], pole: [.9, -.1, 0], h: [-.4, .8, .3] } }, 's'],
      [.42, { hips: [3, -12, -3], chest: [10, -4, 0], look: [10, 0, 0], root: [-.03, -.14, -.02], R: { to: [-.10, -.10, .22], pole: [-.9, -.2, 0], h: [.16, .94, .3] }, L: { to: [.12, -.14, .22], pole: [.9, -.2, 0], h: [-.16, .94, .3] } }, 'l'],
      [.62, { hips: [-6, 6, -8], chest: [-20, 30, 0], look: [-8, -10, 8], root: [-.08, -.03, .03], kL: [.10, 0, .18], R: [[-.76, -.40, -.50], [-.80, -.50, -.20], [-.60, -.70, .20]], L: [[.76, -.40, -.50], [.80, -.50, -.20], [.60, -.70, .20]] }, 's'],
      [.86, { hips: [-5, -22, -4], chest: [-16, -26, 0], look: [-6, 8, 6], root: [-.05, -.04, 0], R: [[-.80, -.50, -.30], [-.70, -.50, .40], [-.50, -.40, .76]], L: [[.80, -.50, -.30], [.70, -.50, .40], [.50, -.40, .76]] }]]),
    // rolled along the floor like a ball for a dog; then both fists at his ears, elbows out like wings, and it hits him in the chest; the right one sinks at once, and he cranes his neck after it, one hand still at the ear, to see what is left
    'Concussion Grenade': gu(1.04, [[.18, 'whoosh'], [.32, 'hit']], [
      [.15, { hips: [2, 14, -2], chest: [12, 40, 0], look: [6, 0, 0], root: [-.02, -.14, -.10], L: [[.50, -.40, -.76], [.40, -.10, -.90], [.30, 0, -.95]], R: LOWR, fL: 50 }],
      [.24, { hips: [12, -2, 0], chest: [34, 6, 0], look: [6, 0, 0], root: [0, -.22, .10], kL: [.06, 0, .46], kR: [.08, .04, -.18], L: [[.24, -.96, .10], [.10, -.97, .20], [0, -.90, .40]] }, 'l'],
      [.32, { hips: [18, -16, 0], chest: [50, -24, 0], look: [4, 0, 0], root: [0, -.29, .20], kL: [.06, 0, .52], kR: [.09, .08, -.26], L: [[.20, -.66, .72], [.06, -.70, .70], [0, -.50, .86]], fL: 0 }, 'l'],
      [.50, { hips: [8, -14, -2], chest: [26, -10, 0], look: [30, 0, 0], root: [0, -.26, .02], kL: [.07, 0, .28], kR: [.08, .02, -.18], L: { to: [.23, .15, -.02], pole: [.9, .3, -.3], h: [.1, .9, -.4] }, R: { to: [-.25, .15, -.02], pole: [-.9, .3, -.3], h: [-.3, .86, -.4] } }, 's'],
      [.60, { hips: [-4, -10, 0], chest: [-6, -4, 4], look: [12, 0, 4], root: [-.01, -.21, -.18], kR: [.08, 0, -.36], L: { to: [.24, .17, -.10], pole: [.9, .3, -.3], h: [.1, .9, -.4] }, R: [[-.80, -.30, -.10], [-.60, .30, .74], [-.50, .50, .70]] }, 'l'],
      [.74, { hips: [8, -8, -2], chest: [24, 8, 0], look: [-14, 0, 6], root: [.02, -.19, .04], kL: [.06, 0, .24], kR: [.07, 0, -.24], L: { to: [.26, .10, .16], pole: [.9, .1, -.1], h: [-.1, .8, .5] }, R: [[-.60, -.76, .16], [-.30, -.44, .84], [-.16, -.36, .92]] }, 's'],
      [.88, { hips: [4, -12, -4], chest: [14, 4, 0], look: [-12, -8, -4], root: [-.01, -.16, .02], kL: [.05, 0, .18], kR: [.05, 0, -.14], L: { to: [.27, -.42, -.04], pole: [.8, .1, -.6], h: [.10, -.90, .40] } }, 's']], { gone: { L: [.08, .90] } }),
    // the cold one is fired from under the left arm, back to front, so that he need not see it: a half turn; and the frost runs up the arm that did it: it stays out there, stiff, and sinks by jerks, while he hugs himself with the other and shudders
    'Cryo Shell': gu(.80, [[.08, 'whoosh'], [.22, 'cast']], [
      [.10, { hips: [2, 10, 0], chest: [6, 30, 0], look: [4, 0, 0], root: [-.03, -.08, -.04], R: { to: [.02, -.24, .28], pole: [-.8, -.4, .4], h: [.80, .20, .50] }, L: [[.80, -.30, .50], [.70, .20, .66], [.40, .60, .66]] }],
      [.215, { hips: [0, 50, 0], chest: [2, 84, 0], look: [2, -10, 0], root: [.04, -.14, .06], kL: [.10, 0, .10], kR: [.02, 0, .16], R: [[-.24, -.32, .92], [.10, -.04, .99], [0, .10, 1]], L: [[.76, -.60, -.24], [.60, -.30, .74], [.30, -.04, .95]] }, 's'],
      [.29, { hips: [-3, 40, 0], chest: [-6, 66, 4], look: [4, -10, 0], root: [.02, -.18, -.10], R: [[-.20, -.22, .95], [.0, .26, .97], [0, .60, .80]] }, 'l'],
      ...[[.40, 9, 0], [.46, -9, 1], [.52, 8, 2], [.58, -7, 3], [.64, 5, 4]].map(([t, r, i]) => [t, { hips: [4 + i, 22 - i * 7, r * .3], chest: [10 + i * 2, 38 - i * 11 + r * 1.6, r * 1.5], look: [2, r, -r * 1.3], root: [r * .005, -.20 - i * .02 + Math.abs(r) * .003, -.04 + i * .02], kL: [.05, 0, .10], kR: [.03, 0, .02], R: { to: [.12, -.12, .24], pole: [-.7, -.5, .5], h: [.60, .74, .10] }, L: [[.90, -.06 - i * .13, .0 + i * .06], [.95, .06 - i * .13, .10 + i * .14], [.96, .04 - i * .11, .20 + i * .14]] }, 'l'])]),
    // one arm for a rail with the other barrel laid alongside under it, his eye behind them, the whole line of him leaning into the wind of it. It speaks twice: each time it takes a boot's length out of him, and he walks it back
    'Rail Shot': gu(1.40, [[.16, 'cast']], [
      [.07, { hips: [4, 4, 0], chest: [10, 20, 0], look: [6, 0, -6], root: [0, -.22, -.04], kL: [.06, .04, .34], kR: [.07, 0, -.24], R: [[-.50, -.24, .83], [.08, -.02, 1], [0, .12, .99]], L: [[.44, -.66, .60], [-.24, -.02, .97], [.02, .06, 1]] }],
      [.155, { hips: [14, 20, 0], chest: [34, 44, 0], look: [4, 0, -10], root: [0, -.40, .22], kL: [.06, 0, .60], kR: [.08, .06, -.44], R: at(0, 2), L: { to: [.02, -.17, .38], pole: [.9, -.4, .2], h: [.02, 0, 1] } }, 's'],
      [.30, { hips: [15, 21, 0], chest: [38, 46, 2], root: [.01, -.43, .25] }, 'l'],
      [.38, { hips: [-4, 8, 0], chest: [-10, 26, -5], look: [6, 0, -4], root: [-.02, -.30, -.12], kL: [.06, .08, .42], kR: [.09, 0, -.50], R: at(16, 4), L: { to: [.02, -.10, .40], pole: [.9, -.4, .2], h: [.04, .22, .97] } }, 'l'],
      [.62, { hips: [12, 18, 0], chest: [30, 42, 0], look: [4, 0, -10], root: [0, -.36, .12], kL: [.06, 0, .48], R: at(-1, 0), L: { to: [.02, -.18, .38], pole: [.9, -.4, .2], h: [.02, 0, 1] } }, 's'],
      [.84, { hips: [16, 22, 0], chest: [40, 48, 2], root: [0, -.46, .18] }, 'l'],
      [.92, { hips: [-6, 4, 0], chest: [-16, 20, -7], look: [6, 0, -2], root: [-.03, -.26, -.20], kL: [.06, .10, .30], kR: [.09, 0, -.60], R: at(22, 6), L: { to: [.04, -.08, .40], pole: [.9, -.4, .2], h: [.06, .30, .95] } }, 'l'],
      [1.14, { hips: [4, 2, -2], chest: [10, 16, 0], look: [0, 0, 0], root: [-.02, -.24, -.12], kL: [.05, 0, .18], kR: [.07, 0, -.36], R: [[-.40, -.40, .82], [-.16, .10, .98], [-.06, .40, .90]], L: HIP }, 's']], { strain: 99 }),
    // down on his heels before the box with both thumbs under the lid: he tears it open to both sides like a double door, low, and at once he is on his backside getting out of the way, one hand behind him on the floor and the other arm before his eyes
    'Drone Swarm Pod': gu(1.20, [[.21, 'whoosh'], [.42, 'cast']], [
      [.20, { hips: [22, -8, 0], chest: [52, 0, 0], look: [36, 0, 0], root: [0, -.62, .06], kL: [.18, 0, .26], kR: [.20, .06, -.10], R: { to: [-.15, -.42, .42], pole: [-.9, .2, -.1], h: [.10, -.50, .86] }, L: { to: [.17, -.42, .42], pole: [.9, .2, -.1], h: [-.10, -.50, .86] } }],
      [.32, { hips: [24, -8, 0], chest: [58, 0, 0], root: [0, -.66, .08], R: { to: [-.14, -.46, .40], pole: [-.9, .4, -.1], h: [.10, -.40, .90] }, L: { to: [.16, -.46, .40], pole: [.9, .4, -.1], h: [-.10, -.40, .90] } }],
      [.42, { hips: [10, -8, 0], chest: [22, 0, 0], look: [4, 0, 0], root: [0, -.56, -.02], R: [[-.84, -.46, .30], [-.94, -.20, .26], [-.90, .20, .30]], L: [[.84, -.46, .30], [.94, -.20, .26], [.90, .20, .30]] }, 'l'],
      [.56, { hips: [-14, -20, 0], chest: [-26, -30, 0], look: [-30, 0, 0], root: [-.04, -.70, -.34], kL: [.16, .06, .20], kR: [.20, 0, .02], R: [[-.56, -.66, -.50], [-.40, -.86, -.30], [-.30, -.30, -.90]], L: { to: [.12, .14, .40], pole: [.9, .1, .3], h: [-.60, .76, .10] } }, 's'],
      [.80, { hips: [-14, -14, 0], chest: [-24, -10, 4], look: [-38, 12, 0], root: [-.04, -.72, -.36], L: { to: [.22, .16, .38], pole: [.9, 0, .3], h: [-.30, .94, .10] } }, 's'],
      [1.00, { hips: [8, -14, -2], chest: [22, -4, 0], look: [-10, 0, 0], root: [-.03, -.36, -.10], kL: [.08, 0, .18], kR: [.09, 0, -.10], R: [[-.64, -.70, .30], [-.30, -.40, .86], [-.10, .10, .99]], L: HIP }, 's']], { full: true }),
    // six o'clock. He hears them before he sees them, points, and sits down on his heels with both arms over his head; when he dares, he looks out from under one elbow
    'Saturation Bombing': gu(1.30, [[.22, 'whoosh'], [.44, 'cast']], [
      [.18, { hips: [-3, -18, -5], chest: [-8, -14, 6], look: [-28, -30, 0], root: [-.06, .01, -.04], L: { to: [.26, .10, .12], pole: [.9, 0, 0], h: [.3, .6, .4] }, R: LOWR }],
      [.42, { hips: [-4, -6, -4], chest: [-12, 6, 0], look: [-38, 6, 0], root: [-.03, .03, .04], R: [[-.34, .80, .50], [-.10, .86, .50], [0, .84, .54]], L: [[.60, -.76, -.20], [.40, -.60, .70], [.20, -.40, .90]] }, 's'],
      [.54, { hips: [6, -8, -2], chest: [14, 0, 0], look: [4, 0, 0], root: [0, -.24, 0], R: [[-.50, .30, .80], [0, .90, .40], [.30, .90, 0]], L: [[.60, .20, .76], [.10, .90, .40], [-.20, .90, 0]] }, 's'],
      [.68, { hips: [14, -10, 0], chest: [40, -4, 0], look: [20, 6, 6], root: [0, -.62, -.02], kL: [.10, 0, .20], kR: [.12, .10, -.14], R: { to: [-.14, .34, .12], pole: [-.9, .8, .3], h: [.76, .60, -.14] }, L: { to: [.16, .31, .10], pole: [.9, .8, .3], h: [-.76, .60, -.14] } }, 's'],
      [.88, { chest: [44, -8, 4], look: [6, -10, 14], root: [0, -.67, -.02], R: { to: [-.13, .35, .10], pole: [-.9, .8, .4], h: [.76, .60, -.14] }, L: { to: [.19, .33, .06], pole: [.9, .9, .1], h: [-.76, .60, -.14] } }],
      [.98, { chest: [40, 6, -3], look: [-6, 4, 4], root: [-.01, -.60, -.02], R: [[-.86, .30, .40], [-.70, .66, .30], [-.40, .84, .36]], L: [[.86, .30, .40], [.76, .60, .30], [.50, .80, .36]] }, 's'],
      [1.06, { hips: [10, 0, -2], chest: [30, 16, -8], look: [-14, 10, 0], root: [-.03, -.50, -.02], R: [[-.80, -.30, .50], [-.60, .10, .80], [-.40, .50, .76]], L: [[.90, -.16, .40], [.84, .06, .54], [.74, .24, .62]] }, 's'],
      [1.17, { hips: [4, -12, -3], chest: [12, -4, 0], look: [-14, 0, 0], root: [-.03, -.26, -.02], kL: [.06, 0, .15], kR: [.06, 0, -.09], R: [[-.60, -.70, .40], [-.10, .30, .95], [-.10, .60, .76]], L: [[.72, -.66, .20], [.50, -.40, .76], [.36, -.20, .90]] }]]),
    // it is up there and it does what this gun does: he points it out in the sky, hauls it down on the end of a stiff arm, and mows with it, from far left to far right and half the way back, the whole man leaning after it as after a plough; then he flicks it off like ash
    'Orbital Death Laser': gu(2.10, [[.22, 'cast']], [
      [.09, { hips: [4, -20, -4], chest: [12, -28, 0], look: [-10, 0, 0], root: [-.04, -.20, -.06], kL: [.08, .04, .20], kR: [.10, 0, -.16], L: [[.60, -.40, .70], [.30, .30, .90], [.20, .50, .84]], R: LOWR }],
      [.21, { hips: [-6, -10, -4], chest: [-20, 0, -4], look: [-38, 6, 0], root: [-.04, .05, -.02], kL: [.08, 0, .24], kR: [.10, .04, -.18], L: [[.24, .96, .14], [.10, .99, .06], [.06, .99, 0]] }, 's'],
      [.46, { hips: [12, 20, 0], chest: [30, 38, 0], look: [4, 34, 0], root: [.06, -.36, .08], kL: [.16, 0, .34], kR: [.14, .02, -.26], L: [[.66, -.20, .72], [.66, -.24, .70], [.66, -.24, .70]], R: [[-.76, -.40, -.50], [-.80, -.30, -.50], [-.70, -.20, -.66]] }, 's'],
      [.80, { hips: [15, 6, 3], chest: [36, 10, 5], look: [6, 12, 0], root: [.10, -.46, .12], L: [[.26, -.22, .94], [.24, -.28, .92], [.24, -.28, .92]] }, 'l'],
      [1.12, { hips: [12, -14, -2], chest: [28, -26, -4], look: [4, -14, 0], root: [-.04, -.32, .02], kR: [.18, .02, -.26], L: [[-.10, -.16, .98], [-.22, -.22, .95], [-.22, -.22, .95]] }, 'l'],
      [1.40, { hips: [14, -34, -4], chest: [34, -58, -6], look: [6, -36, 0], root: [-.14, -.44, -.04], L: [[-.36, -.20, .90], [-.60, -.26, .76], [-.60, -.26, .76]], R: [[-.70, -.60, -.40], [-.70, -.60, -.40], [-.60, -.40, -.68]] }, 'l'],
      [1.70, { hips: [12, -8, 0], chest: [28, -10, 0], look: [4, -4, 0], root: [.02, -.34, .06], L: [[.10, -.16, .98], [.06, -.22, .97], [.06, -.22, .97]] }, 'l'],
      [1.84, { hips: [-4, -8, -4], chest: [-10, 6, 0], look: [0, 4, 4], root: [-.03, -.08, -.04], kL: [.07, 0, .18], kR: [.07, 0, -.12], L: [[.80, -.10, .56], [.80, .30, .50], [.60, .70, .40]], R: LOWR }, 's']]),
    // everything he has. He winds it up from behind his right heel, and throws both guns forward, side by side like two barrels on one stock; and from then on it is not he who is holding it. It ploughs him backwards, boot by boot, bent double over it, and when it stops there is nothing left to lean on: it throws his arms open and drops him on one knee
    'Annihilator Beam': gu(2.50, [[.24, 'cast']], [
      [.13, { hips: [4, -56, 0], chest: [14, -90, -6], look: [4, 0, 0], root: [-.06, -.34, -.24], kL: [.08, .10, .10], kR: [.12, 0, -.30], R: { to: [-.34, -.28, -.24], pole: [-.6, .4, -.8], h: [-.20, .30, .90] }, L: { to: [-.18, -.22, .16], pole: [.7, -.2, .6], h: [-.40, .30, .80] } }],
      [.235, { hips: [16, 0, 0], chest: [38, 0, 0], look: [-2, 0, 0], root: [0, -.44, .26], kL: [.12, 0, .66], kR: [.12, .06, -.36], R: { to: [-.19, -.08, .55], pole: [-.9, .1, 0], h: [.20, .06, 1] }, L: { to: [.19, -.13, .53], pole: [.9, .1, 0], h: [-.13, .06, 1] } }, 's'],
      ...[[.40, .10, 48, 4, 8, .60, -.40, -.56, 2], [.64, -.16, -20, 10, -6, .50, -.46, -.26, 26], [.90, -.10, 56, -16, -4, .42, -.62, -.66, -6], [1.16, -.34, 6, -38, -14, .26, -.66, -.38, 12], [1.40, -.30, 44, 34, 14, .08, -.86, -.62, -4], [1.66, -.60, -24, 6, 4, -.10, -1.04, -.30, 30]].map(([t, z, p, r, l, a, b, y, u]) => [t, { hips: [p * .4, r * .5, l * .5], chest: [p, r, l], look: [Math.min(8, p * .3), r * .4, 0], root: [r * .003, y, z], kL: [.13, 0, a], kR: [.13, 0, b], R: { to: turn(r * .6, [-.22, -.10 + u * .004, .55 - Math.abs(u) * .004]), pole: [-.9, .1, 0], h: turn(r * .5, [.18, (u - 24) / 57, .97]) }, L: { to: turn(r * .6, [.19, -.15 + u * .004, .53 - Math.abs(u) * .004]), pole: [.9, .1, 0], h: turn(r * .5, [-.13, (u - 24) / 57, .97]) } }, 's']),
      [1.88, { hips: [-10, -10, 0], chest: [-34, -8, 6], look: [-16, 0, 0], root: [0, -.20, -.72], kL: [.14, .10, -.10], kR: [.13, 0, -1.06], R: [[-.86, -.30, -.40], [-.92, -.20, -.32], [-.84, 0, -.54]], L: [[.86, -.30, -.40], [.92, -.20, -.32], [.84, 0, -.54]] }, 's'],
      [2.04, { hips: [18, -14, 0], chest: [48, -10, 0], look: [36, 0, 0], root: [0, -.70, -.60], kL: [.12, 0, -.20], kR: [.14, .12, -1.00], R: [[-.60, -.76, -.10], [-.40, -.86, .30], [-.20, -.90, .40]], L: { to: [.20, -.34, .34], pole: [.9, -.2, -.2], h: [.10, -.50, .84] } }, 's'],
      [2.22, { hips: [14, -14, 0], chest: [36, -10, 0], look: [-2, 0, 0], root: [0, -.58, -.50], kL: [.10, 0, -.14], kR: [.12, .08, -.74] }, 's']], { full: true }),
  },
}, WARD);
