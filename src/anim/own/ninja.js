import { O3, bent, act, poise, late } from './kit.js';
import { deed } from './flow.js';
import { made, ramp, line } from './made.js';
import { REST } from '../motion.js';
import { aloft } from './line.js';

// ninja: a drawn spring, side on: weight far down on the back leg, the sword lying level behind the shoulder with its point at them, the empty-looking hand out in front to measure; every blow is over before it is seen
const NI = { ...bent(26, { aR: [.76, .04, -.64], fR: [.02, .74, .67], hR: [-.10, .07, .98], aL: [.56, -.50, .66], fL: [.20, .14, .97], hL: [.10, .5, .86] }), hips: [10, -40, 0], spine: [8, -8, 0], chest: [8, -14, 0], root: [0, -.23, 0] };
// His crouch is in the recording he stands in, 19 cm deeper than his stance says: a deed that is told nothing about his hips begins and ends there (NI.root), or between two blows he would stand up
const blow = ((f) => (...a) => { const c = f(...a), of = Object.getOwnPropertyDescriptor(c, 'keys').get; return late(c, () => of().map((k) => (k[1].root === O3 ? [k[0], { root: NI.root }, k[2]] : k))); })(deed(NI, .014));
// the same way of writing as the monk's; what he holds in his left hand lies along the forearm unless a pose says otherwise
// a key that ends in 'o' is a hold: whatever it does not name stays where it was; one that ends in 'd' is the same, but it goes on drifting at one pace to its very end
const ni = (dur, ev, keys, o) => { let was = {}; return blow(dur, ev, keys.map(([t, k, e]) => { const v = { ...k, ...(k.fL && !k.hL && { hL: k.fL }) }, turn = v.hips || v.spine || v.chest; if (turn && !v.head) { delete was.neck; delete was.head; } was = { ...was, ...v }; return e === 'd' ? [t, { ...was }, 'l'] : [t, e === 'o' ? { ...was } : v, e]; }), { fade: .05, out: .12, ...o }); };
// his feet and his weight, counted from how he stands: gathered on the back leg; the long lunge on the front one; the back foot gone past the front one; tall and narrow; down on the back knee; sitting between his heels
const COIL = { root: [-.03, -.10, -.12], kL: [0, 0, -.08], kR: O3 }, LUNGE = { root: [.04, -.12, .30], kL: [0, 0, .30], kR: [-.02, 0, .04] }, PASS = { root: [.05, -.06, .36], kL: O3, kR: [-.04, 0, .92] }, TALL = { root: [.04, .22, .06], kL: [.02, 0, -.26], kR: [-.02, 0, .26] }, KNEE = { root: [.04, -.36, .08], kL: [0, 0, .04], kR: [0, .05, .08] }, LOW = { root: [.04, -.38, .04], kL: [.10, 0, -.16], kR: [.12, 0, .14] };
// over backwards: somebody's dive, from its end to its beginning; and then a deep seat on both heels, from another
const OVERBACK = [[0, 1.36], [.11, 1.14], [.19, 1.0], [.34, .70], [.48, .40], [.575, 0, 'sword/crouch-idle', .16, .10], [1.0, .42]];
// a side kick thrown in the air: the heel stands out at the height of his hip while the foot he jumped from is folded under him, and is still out there when that one has come down
const HEEL = made('great/kick2', 1.24, line([[0, .16], [.11, .32], [.28, .50], [.41, .76], [.66, .86], [.77, 1.14], [1.04, 1.58], [1.24, 1.72]]), (o, t, b) => {
  const k = ramp(t, .02, .24) * (1 - ramp(t, .76, 1.0)), up = ramp(t, .13, .26) * (1 - ramp(t, .50, .62)), dip = ramp(t, .02, .09) * (1 - ramp(t, .11, .18)) + 1.1 * ramp(t, .60, .68) * (1 - ramp(t, .72, .92)); b.go(o, -.20 * k, -.30 * dip + .10 * up, -.54 * k);
  if (up > 0) b.foot(o, 'R', [-.12, -.50, .16], [-.1, -.2, 1], up, 50); const w = ramp(t, .34, .42) * (1 - ramp(t, .66, .73)); o[64] += (o[61] - .04 - o[64]) * w; if (up < 1) for (const i of [64, 67]) o[i] = Math.max(o[i], REST[i - 60]);
});
const OVER = (mo, at, o) => ({ parts: act(mo, at).parts, full: true, ...o });
// for his two signs, told by the floor (line.js): how he stands, and his bones in leg lengths
const SO = { hips: [11, -39, 0], spine: [8, -8, -2], chest: [6, -15, -5], look: [-2, -5, 10], root: [-.05, -.49, -.09], kL: [-.02, 0, .30], kR: [.04, 0, -.30], aL: [-.31, -.55, .77], fL: [-.71, -.06, .70], hL: [-.60, .57, .56], aR: [-.16, .12, -.98], fR: [.54, .75, .40], hR: [.78, .07, .62] };
const A = aloft(SO, { hips: [0, 1.293, -.009], L: { h: [.154, 1.173, -.009], f: [.268, .198, -.03] }, R: { h: [-.163, 1.17, -.009], f: [-.282, .191, .03] } }, { spine: [8, -8, 0], chest: [8, -14, 0], neck: [-4, 24, 0], head: [-18, 36, 0] });

// Five of his moves (swing4, guard2, leap, dash, Backflip Scatter) are six free recordings (Mesh2Motion, CC0) on his own bones, brought there with Rokoko in Blender: assets/motion/ninja.bin. No sword was in them: his hands are written here.
const U = (mo, at, ev, o = {}) => act('ninja/' + mo, at, ev, { out: .30, fade: .07, ...o });
// What a key names it takes from the recording altogether. T: how far he is bent, how far his shoulders are turned to his left (spread over hips and back, the face stays with the foe), his arms as the eye sees them, his weight; HOME: how he stands
const T = (p, y, arms = {}, root) => { const a = y * Math.PI / 180, c = Math.cos(a), k = Math.sin(a), h = Object.fromEntries(Object.entries(arms).map(([n, v]) => { const g = n[1] === 'L' ? 1 : -1; return [n, [(v[0] * g * c - v[2] * k) * g, v[1], v[0] * g * k + v[2] * c]]; })); return { hips: [p * .4 - 10, y * .5 + 40, 0], spine: [p * .35 - 8, y * .3 + 8, 0], chest: [p * .25 - 8, y * .2 + 14, 0], neck: [4 - p * .35, -y * .38 - 24, 0], head: [10 - p * .5, -y * .42 - 36, 0], ...bent(p, h), ...(root && { root }) }; };
const HOME = { root: NI.root, kL: O3, kR: O3, hips: O3, spine: O3, chest: O3, neck: O3, head: O3, ...Object.fromEntries(['aR', 'fR', 'hR', 'aL', 'fL', 'hL'].map((n) => [n, NI[n]])) };
// a somersault backwards, stretched like a bow: as it was recorded he flew as high as a roof; the game lifts him itself, so here his hips stay where they left the ground and he goes round them
const FLIP = made('ninja/backflip', 1.04, line([[0, .10], [.06, .33], [.11, .50], [.24, .80], [.36, 1.10], [.48, 1.40], [.56, 1.58], [.61, 1.73], [.76, 1.95], [1.04, 2.16]]), (() => { const h = line([[.11, 0], [.24, 1.10], [.36, 1.88], [.48, 1.36], [.56, .60], [.61, 0]]); return (o, t, b) => { b.go(o, 0, -h(t), 0); const low = Math.min(o[64] - REST[4], o[67] - REST[7]); if (low < 0) b.go(o, 0, -low, 0); }; })());

export default {
  // he does not move; only the front foot weighs a little more or less
  soft: .3,          // no deed gives the body back to the stand faster than this
  poise: poise(12, { root: [-.05, -.01, -.02], hips: [0, -2, -7], spine: [0, 0, 2], chest: [0, 2, 4], head: [0, 0, -2], kR: [0, -.019, 0] }, { root: [.03, -.03, .03], hips: [0, 0, 0], chest: [0, 0, 0], head: [0, -7, 0] }, [0, 27]),
  stance: { ...NI, neck: [-4, 24, 0], head: [-18, 36, 0], kL: [-.02, 0, .30], kR: [.04, 0, -.30], root: [-.05, -.26, -.10] },
  runPose: { ...bent(86, { aR: [.44, -.20, -.88], fR: [.34, -.16, -.93], hR: [.22, .06, -.97], aL: [.76, -.64, .0], fL: [.46, .0, .89], hL: [-.10, .55, .83] }), spine: [18, 0, 0], chest: [26, 14, 0], neck: [-14, -10, 0], head: [-34, -20, 0] },
  gait: { carry: { L: [24, 34], R: [17, 15], turn: [22, 0], late: .10, hand: .8, nod: [2, 2] }, walk: 1.8, runAt: 4.2, lean: 6, runLean: 20, bob: .3, twist: .5, crouch: .22, runCrouch: .18, armSwing: .04, weave: 0 },
  moves: { idle: ['magic/crouch-idle'], walk: { f: '~magic/crouch-walk-forward', b: 'magic/crouch-walk-back', l: 'magic/crouch-walk-left', r: 'magic/crouch-walk-right' }, run: { f: 'sword/run' }, keep: { hips: [.9, .4, .2], spine: [.9, .95, .8], chest: [.9, 1, .9], neck: [.9, .9, .8], head: [.9, .9, .8], root: [.9, .3, .3], kL: [1, 0, 0], kR: [1, 0, 0], left: [1, .9, 1], right: [1, .9, 1] }, add: {}, rest: .5 },
  clips: {
    // drawn from the left hip as if out of a sheath, up and through, one long step past them; there he stands for a breath with the blade high
    swing1: ni(.60, [[.08, 'whoosh'], [.18, 'hit']], [
      [.108, { ...COIL, hips: [4, 32, 0], spine: [4, 12, 0], chest: [8, 30, 0], aR: [.54, -.46, .60], fR: [-.16, -.10, .95], hR: [-.86, -.20, .30], aL: [.50, -.84, -.20], fL: [-.10, -.40, .90] }],
      [.18, { ...PASS, hips: [2, 40, 0], spine: [2, 6, 0], chest: [2, 14, 0], aR: [.20, -.10, .97], fR: [.20, .10, .97], hR: [.30, .20, .93], aL: [.60, -.60, -.50], fL: [.50, -.30, -.80] }],
      [.225, { hips: [0, 30, 0], spine: [0, -2, 0], chest: [-4, -6, 0], aR: [.70, .50, .50], fR: [.66, .70, .26], hR: [.44, .88, .10] }, 'l'],
      [.335, { root: [.05, -.04, .40], chest: [-8, -14, 0], aR: [.74, .60, .30], fR: [.66, .74, .10], hR: [.40, .90, -.20], aL: [.70, -.50, -.50] }, 'o'],
      [.45, { root: [.02, -.14, .16], kL: O3, kR: [0, 0, .20], hips: [0, 14, 0], spine: O3, chest: [-2, -4, 0], aR: [.80, .44, -.10], fR: [.40, .84, .30], hR: [.20, .80, .56], aL: [.60, -.50, .20], fL: [.40, .0, .60] }]], { out: .30, steps: [[.05, .17, 'R', .11, 0], [.40, .54, 'R', .06, 0, 'home']] }),
    // his back to them for the blink it takes, and the reverse edge comes round with it
    swing2: act('sword/attack2', [[0, .0], [.08, .16], [.22, .56], [.60, 1.12]], [[.08, 'whoosh'], [.22, 'hit']], { fade: .08, out: .3, full: true, steps: [[.05, .15, 'L', .08, 0], [.11, .24, 'R', .08, 0], [.16, .27, 'L', .08, 0], [.34, .48, 'R', .08, 0, 'home'], [.51, .59, 'L', .07, 0, 'home']], keys: [
      [.01, { root: NI.root, aR: NI.aR, fR: NI.fR, hR: NI.hR, aL: NI.aL, fL: NI.fL, hL: NI.hL }], [.08, { root: [.02, -.18, .0] }], [.17, { root: null }], [.10, { aR: [.66, .0, .60], fR: [.0, .50, .80], hR: [-.30, .20, .90], aL: [.50, -.60, .60], fL: [.0, -.10, .99], hL: [.0, -.10, .99], kL: null }], [.18, { kL: [-.09, 0, -.28] }],
      [.22, { aR: [.80, .04, .60], fR: [.86, .06, .50], hR: [.80, .10, .60], aL: [.70, -.40, -.60], fL: [.50, -.30, -.80], hL: [.50, -.30, -.80] }],
      [.34, { aR: [.92, .14, -.20], fR: [.90, .30, -.20], hR: [.76, .60, -.20], aL: [.60, -.60, .30], fL: [.30, .0, .95], hL: [.30, .0, .95], root: null, kL: [-.09, 0, -.28] }],
      [.46, { kL: [.02, 0, .16], root: [.05, -.06, .24] }], [.60, { kL: [.01, 0, .08], root: [.02, -.18, .08], aR: NI.aR, fR: NI.fR, hR: NI.hR, aL: NI.aL, fL: NI.fL, hL: NI.hL }]] }),
    // under everything: down on one hand, the blade a hand's breadth over the stones from his right heel to his left
    swing3: ni(.52, [[.08, 'whoosh'], [.17, 'hit']], [
      [.09, { root: [-.02, -.34, -.06], kL: [.04, 0, -.10], kR: [.10, 0, -.02], hips: [16, 10, 0], spine: [10, 0, 0], chest: [12, -4, 0], aR: [.80, -.50, -.20], fR: [.84, -.34, -.40], hR: [.66, -.10, -.74], aL: [.30, -.94, .16], fL: [.10, -.97, .20] }],
      [.17, { root: [.04, -.42, .10], kL: [.04, 0, .06], kR: [.30, 0, .36], hips: [16, 46, 0], spine: [6, 12, 0], chest: [2, 20, 0], aR: [.30, -.70, .64], fR: [.16, -.56, .80], hR: [.10, -.12, .98], aL: [.50, -.84, -.10], fL: [.30, -.94, .10] }],
      [.225, { hips: [14, 64, 0], chest: [0, 36, 0], aR: [-.24, -.56, .80], fR: [-.60, -.30, .74], hR: [-.86, -.04, .50] }, 'l'],
      [.35, { root: [.05, -.38, .12], hips: [12, 68, 0], chest: [0, 40, 0], aR: [-.30, -.40, .86], fR: [-.74, -.06, .66], hR: [-.94, .20, .24], aL: [.70, -.60, -.30], fL: [.50, -.60, -.50] }, 'o']]),
    // one breath on one leg like a heron, his back to them and the blade standing out behind it; then all of him falls over the front foot and the cut is already under him
    swing4: U('attack-falling-leaf', [[0, .07], [.06, .20], [.13, .36], [.22, .53], [.29, .67], [.42, .95], [.80, 1.30]], [[.19, 'whoosh'], [.29, 'hit']], { steps: [[.01, .12, 'R', .08, 0], [.02, .30, 'L', .22, 0, null, 'round'], [.26, .48, 'R', .07, 0, 'home'], [.40, .60, 'L', .08, 0, 'home']], keys: [
      [.01, { root: NI.root }], [.05, { kR: null, kL: null, aR: [.66, .56, .10], fR: [.40, .84, .30], hR: [.20, .80, -.40], aL: [.72, -.56, -.30], fL: [.70, -.20, -.60], hL: [.70, .0, -.70] }],
      [.13, { root: [-.06, .16, -.08], aR: [.62, .74, .14], fR: [.36, .92, .06], hR: [.40, .80, -.44], aL: [.74, -.50, -.44], fL: [.74, -.14, -.66], hL: [.74, .06, -.66] }],
      [.14, { kR: null }], [.15, { kL: null }], [.22, { root: [-.05, .12, -.06], kR: O3, aR: [.58, .80, .12], fR: [.26, .95, .12], hR: [.24, .92, -.30], hips: null, spine: null, chest: null, neck: null, head: null }, 'l'],
      [.29, { ...T(32, 8, { aR: [.12, -.16, .98], fR: [.0, -.32, .95], hR: [.0, -.46, .89], aL: [.74, -.50, -.45], fL: [.76, -.10, -.64], hL: [.74, .10, -.66] }, [0, -.14, .16]), kR: O3, kL: [.05, 0, .25] }, 'l'],
      [.35, T(40, 20, { aR: [.06, -.60, .80], fR: [-.06, -.66, .75], hR: [-.10, -.70, .71], aL: [.76, -.40, -.52], fL: [.78, .04, -.62], hL: [.76, .22, -.61] }, [0, -.22, .17]), 'o'],
      [.50, { ...T(34, 14, { aR: [.12, -.60, .79], fR: [-.02, -.56, .83], hR: [-.10, -.50, .86], aL: [.74, -.50, -.45], fL: [.72, -.10, -.68], hL: [.74, .10, -.66] }, [0, -.17, .10]), kL: [-.02, 0, .10], kR: O3 }],
      [.66, T(28, -34, { aR: [.72, -.40, .30], fR: [.40, .30, .86], hR: [.30, .24, .92], aL: [.70, -.56, .20], fL: [.50, -.20, .60], hL: [.50, .20, .60] }, [0, -.18, .02])], [.80, HOME]] }),
    // the second guard: he drops a hand's breadth under it with the steel upright between, the edge outwards, the empty hand far back like the tail of a cat
    guard2: U('block-low-steel', [[0, 0], [.06, .10], [.12, .17], [.30, .55], [.52, .90]], [], { out: .20, fade: .05, keys: [
      [.02, { kL: O3, kR: O3, root: NI.root }], [.10, { ...T(26, -30, { aR: [.50, -.44, .75], fR: [-.10, .24, .96], hR: [.34, .92, .20], aL: [.70, -.40, -.60], fL: [.60, -.30, -.74], hL: [.70, -.10, -.70] }, [.0, -.24, -.03]) }],
      [.20, { ...T(32, -24, { aR: [.42, -.32, .85], fR: [-.22, .34, .91], hR: [.42, .88, .22], aL: [.74, -.30, -.60], fL: [.66, -.16, -.73], hL: [.70, .06, -.71] }, [.0, -.33, -.10]) }],
      [.38, T(28, -44, { aR: [.60, -.24, .76], fR: [.0, .40, .92], hR: [.06, .60, .80], aL: [.70, -.50, .10], fL: [.60, -.20, .60], hL: [.50, .20, .84] }, [.0, -.22, -.04])], [.52, HOME]] }),
    // two fingers up before the lips, the sword gone behind his back; then the hand opens and it is done
    cast: ni(.54, [[.08, 'whoosh'], [.20, 'cast']], [
      [.10, { root: [.03, -.12, .0], kL: [.02, 0, -.16], kR: [-.02, 0, .12], hips: [-6, 34, 0], spine: [-4, 10, 0], chest: [-4, 14, 0], neck: O3, head: [16, -40, 0], aL: [.46, -.56, .69], fL: [.0, .72, .68], hL: [.80, .40, .44], aR: [.62, -.70, .36], fR: [.60, -.60, .52], hR: [.70, -.50, .51] }],
      [.20, { root: [.03, -.16, .20], kL: [0, 0, .14], kR: O3, hips: [4, 18, 0], spine: [2, 0, 0], chest: [6, -4, 0], aL: [.22, -.02, .97], fL: [.16, .08, .98], hL: [.50, .0, .86], aR: [.70, -.60, .38], fR: [.72, -.40, .57], hR: [.80, -.30, .52] }],
      [.34, { root: [.03, -.18, .24], chest: [6, -10, 0], aL: [.26, .10, .95], fL: [.20, .24, .94], hR: [.82, -.16, .55] }, 'o']]),
    // off the right hip and flat, the arm unrolling like a whip
    throw: ni(.44, [[.05, 'whoosh'], [.15, 'throw']], [
      [.075, { ...COIL, hips: [4, -10, 0], spine: [4, -10, 0], chest: [8, -20, 0], aL: [-.24, -.50, .83], fL: [-.80, -.20, .56], aR: [.80, .10, -.50], fR: [.50, .60, -.40], hR: [.30, .60, .74] }],
      [.15, { root: [.03, -.10, .16], kL: [0, 0, .16], kR: O3, hips: [2, 34, 0], spine: [2, 8, 0], chest: [4, 16, 0], aL: [.20, -.10, .97], fL: [.26, .0, .96], hL: [-.70, .20, .60], aR: [.70, -.40, -.60], fR: [.60, -.10, -.80], hR: [.40, .30, -.86] }],
      [.24, { root: [.03, -.11, .18], hips: [0, 42, 0], chest: [2, 28, 0], aL: [.84, .06, .50], fL: [.90, .16, .34], hL: [.94, .10, .20] }, 'o']]),
    // the hilt goes up before his right brow, a forearm's length ahead of it, and the blade hangs from there slantwise across his breastbone: whatever comes slides off it past his left hip; the sticks are out of the way
    guard: ni(.46, [], [
      [.09, { root: [-.02, -.04, -.10], kL: O3, kR: O3, hips: [2, 24, 0], spine: [0, 6, 0], chest: [2, 14, 0], aR: [.40, .10, .90], fR: [-.24, .64, .73], hR: [-.60, -.62, .50], aL: [.70, -.66, .20], fL: [.60, -.30, .74], hL: [.86, .10, .50] }],
      [.16, { root: [-.03, -.16, -.26], kL: [0, 0, -.06], kR: [.02, 0, -.12], hips: [6, 28, 0], spine: [-4, 8, 0], chest: [-6, 18, 0], aR: [.24, .10, .96], fR: [-.40, .66, .64], hR: [-.58, -.76, .30] }, 'o'],
      [.28, { root: [-.02, -.08, -.16], hips: [4, 18, 0], chest: [4, 8, 0], aR: [.34, .14, .93], hR: [-.60, -.66, .46] }]]),
    // struck, he goes with it: a skip back off the front foot, one hand to the ground
    hurt: ni(.44, [], [
      [.06, { root: [.02, -.20, -.18], kL: [0, .04, -.10], kR: [0, 0, -.12], hips: [-10, 10, 6], spine: [-8, 6, 6], chest: [-16, 10, 8], neck: [6, 0, 0], head: [16, -8, 12], aR: [.62, -.74, -.26], fR: [.60, -.76, .24], hR: [.70, -.60, .38], aL: [.40, -.10, .90], fL: [.10, .50, .86] }],
      [.18, { root: [-.02, -.30, -.30], kL: [.02, 0, -.10], kR: [.04, 0, -.22], hips: [16, 4, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: O3, head: [-20, 4, 0], aR: [.52, -.84, -.14], fR: [.44, -.86, .26], hR: [.84, -.24, .48], aL: [.80, -.56, .20], fL: [.72, -.10, .68], hL: [.80, .36, .48] }],
      [.30, { root: [-.01, -.18, -.16], hips: [8, 2, 0], spine: [4, 0, 0], chest: [6, 0, 0], head: [-8, 0, 0], aR: [.84, -.36, -.40], fR: [.60, .20, .60], hR: [.44, .16, .88], aL: [.60, -.60, .54], fL: [.30, .0, .95], hL: [.40, .40, .82] }]], { lag: -.02, fade: .04, out: .22 }),
    // or turned half about by it, the front knee nearly on the stones, the blade already out behind him for the answer
    hurt2: ni(.50, [], [
      [.08, { root: [.06, -.08, -.14], kL: [.02, 0, -.10], kR: [.02, .06, -.06], hips: [10, 40, -6], spine: [10, 10, -6], chest: [12, 22, -10], neck: [0, 4, -6], head: [8, 0, -14], aR: [.80, .10, -.40], fR: [.84, .30, .20], hR: [.90, .10, .40], aL: [.76, -.40, .50], fL: [.60, -.04, .80], hL: [.74, .40, .54] }],
      [.20, { root: [.03, -.36, -.12], kL: [0, 0, -.12], kR: [.02, .05, -.20], hips: [18, 30, 0], spine: [10, 6, 0], chest: [12, 12, 0], neck: O3, head: [-18, -36, 0], aR: [.90, -.10, -.10], fR: [.86, .20, -.40], hR: [.60, .10, -.80], aL: [.84, -.50, .20], fL: [.76, .0, .65], hL: [.80, .46, .40] }],
      [.34, { root: [.01, -.26, -.06], hips: [12, 16, 0], chest: [8, 6, 0], head: [-14, -10, 0], aR: [.86, .10, -.40], fR: [.70, .40, -.50], hR: [.40, .40, -.80] }]], { lag: -.02, fade: .04 }),
    // from behind: thrown on, he makes a stride of it, low, and looks back over his shoulder
    hurtB: ni(.46, [], [
      [.06, { root: [.02, -.18, .14], kL: O3, kR: [0, 0, .04], hips: [-10, 6, 0], spine: [-8, 4, 0], chest: [-18, 6, 0], neck: [-8, 0, 0], head: [-18, 0, 0], aR: [.62, -.40, -.60], fR: [.76, .10, -.40], hR: [.80, .30, -.20], aL: [.40, .10, .86], fL: [.10, .50, .86] }],
      [.17, { root: [.04, -.24, .34], kL: O3, kR: [-.02, 0, .74], hips: [18, 20, 0], spine: [4, 6, 0], chest: [4, 6, 0], neck: [-4, 14, 0], head: [-24, 34, 0], aR: [.70, -.70, .14], fR: [.76, -.56, -.34], hR: [.60, -.10, -.78], aL: [.40, -.80, .40], fL: [.10, -.70, .70] }],
      [.30, { root: [.02, -.16, .20], kR: [0, .05, .34], hips: [10, 8, 0], spine: [4, 2, 0], chest: [6, 2, 0], neck: O3, head: [-10, 16, 0], aL: [.40, -.40, .82], fL: [.10, .0, .99] }]], { lag: -.018, fade: .04 }),
    // from his left, the shoulder he shows them: it folds, and the right foot catches him a yard to the side
    hurtL: ni(.44, [], [
      [.06, { root: [-.13, -.18, -.02], kL: [-.02, 0, 0], kR: [.04, 0, .02], hips: [4, -10, 8], spine: [4, -8, 12], chest: [8, -18, 18], neck: [0, 6, -12], head: [4, 14, -22], aL: [.16, -.96, .20], fL: [-.50, .30, .80], hL: [.0, .70, .71], aR: [.80, -.10, -.50], fR: [.86, .20, .10], hR: [.80, .10, .50] }],
      [.17, { root: [-.28, -.28, -.05], kR: [.34, 0, .08], kL: [-.10, 0, -.04], hips: [10, -6, 6], spine: [8, -4, 6], chest: [12, -6, 6], neck: O3, head: [-6, 12, 8], aL: [.30, -.90, .30], fL: [-.20, .10, .97], hL: [.30, .60, .74], aR: [.84, -.46, -.20], fR: [.88, -.20, .30], hR: [.84, -.30, .44] }],
      [.29, { root: [-.13, -.20, -.02], kR: [.18, 0, .04], kL: [-.06, 0, 0], hips: [4, 0, 0], spine: O3, chest: [4, 0, 0], head: [-4, 0, 0], aL: [.44, -.30, .84], fL: [.10, .10, .98], aR: [.86, -.16, -.40], fR: [.70, .30, .30], hR: [.50, .20, .80] }]], { lag: -.018, fade: .04 }),
    // from his right, against the sword arm: it is driven across him and he spins off it on the front foot
    hurtR: ni(.46, [], [
      [.06, { root: [.12, -.02, 0], kL: O3, kR: O3, hips: [2, 24, -8], spine: [2, 12, -10], chest: [4, 26, -16], neck: [0, -8, 12], head: [4, -10, 22], aR: [.70, .0, -.50], fR: [.60, .30, .70], hR: [.60, .0, .80], aL: [.40, -.50, .70], fL: [.20, .0, .97] }],
      [.17, { root: [.26, -.22, .04], kL: [.30, 0, -.10], kR: [-.10, 0, .10], hips: [10, 34, -4], spine: [6, 10, -4], chest: [10, 20, -4], neck: O3, head: [-8, -44, -6], aR: [.60, -.60, .50], fR: [.30, -.40, .86], hR: [.40, -.30, .86], aL: [.80, -.50, .20], fL: [.70, -.40, .60] }],
      [.31, { root: [.10, -.14, .02], kL: [.14, 0, -.04], hips: [4, 12, 0], spine: [2, 2, 0], chest: [4, 4, 0], head: [-4, -16, 0], aR: [.70, .0, .60], fR: [.40, .50, .70], hR: [.10, .60, .80] }]], { lag: -.018, fade: .04 }),
    // no cry and no stagger: a knee, a hand, the shoulder, and he is lying on his side as if he had been laid there; the sword goes to the floor before he does
    die: ni(1.9, [[1.16, 'fall']], [
      [.12, { hips: [0, 24, 0], spine: [4, 6, 0], chest: [6, 10, 0], neck: O3, head: [16, -16, 0], root: [.02, -.06, 0], kL: [0, 0, -.12], kR: O3, aR: [.86, -.10, -.50], fR: [.40, .50, .60], hR: [.24, .20, .95], aL: [.10, -.66, .74], fL: [-.80, -.20, .56] }, 'o'],
      [.26, { aR: [.80, -.50, .10], fR: [.70, -.20, .60], hR: [.70, .20, .60] }, 'l'],
      [.42, { hips: [6, 36, 0], spine: [6, 6, 0], chest: [10, 12, 0], head: [10, -24, 0], root: [.02, -.36, .02], kL: [0, 0, -.06], kR: [.04, .06, .04], aR: [.74, -.66, .10], fR: [.60, -.60, .50], hR: [.80, -.10, .60] }],
      [.72, { hips: [34, 26, 12], spine: [16, 0, 4], chest: [16, -4, 8], neck: [6, 0, 0], head: [22, -6, 4], root: [.12, -.46, .06], kL: [0, 0, -.14], kR: [.04, .06, .04], aL: [.44, -.80, .40], fL: [.20, -.94, .30], aR: [.70, -.68, .20], fR: [.60, -.76, .20], hR: [.94, -.06, .30] }],
      [.94, { hips: [16, 26, 40], spine: [12, 0, 8], chest: [12, -2, 10], neck: [4, 0, 0], head: [14, -6, 8], root: [.14, -.58, .06], kL: [.36, .05, -.16], kR: [-.44, .02, .30], aL: [.60, -.50, .56], fL: [.40, -.60, .66], aR: [.40, -.70, .56], fR: [.20, -.90, .40] }, 'l'],
      [1.14, { hips: [-6, 24, 64], spine: [6, 0, 10], chest: [6, 0, 10], neck: O3, head: [6, -6, 8], root: [.16, -.74, .04], kL: [.86, .02, -.26], kR: [-.70, .0, .26], aL: [.80, .10, .58], fL: [.60, .10, .78], aR: [.10, -.60, .80], fR: [-.10, -.80, .60], hR: [.90, -.10, .40] }, 'l'],
      [1.30, { hips: [-8, 22, 80], head: [10, -8, 14], root: [.18, -.86, .04], kL: [1.02, .0, -.34], kR: [-.84, .0, .20] }, 'o']], { fade: .1, hold: true, full: true, lag: 0, slide: true }),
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
      [.26, { ...LUNGE, root: [.04, -.30, .34], hips: [10, 30, 0], spine: [6, 10, 0], chest: [8, 16, 0], aL: [.08, -.24, .97], fL: [.0, -.04, .99], hL: [.70, .60, .40], aR: [.66, .66, -.36], fR: [.20, .92, -.34], hR: [-.16, .40, .90] }],
      [.40, { root: [.04, -.20, .14], hips: [-2, 14, 0], chest: [-4, 2, 0], aL: [.14, .10, .98], fL: [.06, .30, .95], aR: [.72, .50, -.48], fR: [.16, .94, .10] }]]),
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
      [.50, { root: [.04, -.53, .04], hips: [28, 40, 0], chest: [16, 14, 0], neck: [-4, -4, 0], head: [-18, -24, 0] }], [1.0, { root: [.04, -.52, .04], hips: [28, 38, 0], chest: [14, 12, 0], neck: [-6, -6, 0], head: [-20, -48, 0], aL: [.36, -.76, .54], fL: [-.20, -.40, .89] }],
      [1.35, { hips: [22, 38, 0], spine: [12, 6, 0], chest: [10, 10, 0], neck: O3, head: [-18, -44, 0], aR: [.60, -.70, .30], fR: [.40, -.50, .76], hR: [.0, -.06, .99] }],
      [1.75, { root: [.02, -.26, .04], kL: [0, 0, -.06], kR: [0, 0, .02], hips: [10, 20, 0], spine: [6, 2, 0], chest: [8, 4, 0], head: [-14, -22, 0], aR: [.62, -.66, .42], fR: [.56, -.16, .81], hR: [.34, .36, .87], aL: [.40, -.50, .76], fL: [.0, -.10, .99] }]], { fade: .3, out: .3, full: true }),
    // up with his knees under his chin and both arms out, wings of nothing; down like a stone, both heels at once, and he is low before anybody has looked round
    leap: act('ninja/leap-up', [[0, 0], [.05, .05], [.12, .13], [.24, .28], [.46, .50], [.52, 0, 'ninja/leap-down', .54, .08], [.58, .14], [.72, .30], [.96, .60]], [[.10, 'jump'], [.58, 'hit']], { full: true, loose: true, fade: .06, out: .24, keys: [
      [.03, { aR: [.60, -.70, -.38], fR: [.60, -.60, -.52], hR: [.50, -.40, -.77], aL: [.60, -.70, -.38], fL: [.50, -.60, -.62], hL: [.50, -.40, -.77] }],
      [.24, { aR: [.93, .16, -.32], fR: [.94, .28, -.20], hR: [.90, .16, -.40], aL: [.93, .16, -.32], fL: [.94, .28, -.20], hL: [.94, .30, .16] }], [.46, { aR: [.88, .34, -.32], fR: [.88, .46, -.14], hR: [.88, .30, -.36], aL: [.88, .34, -.32], fL: [.88, .46, -.14], hL: [.92, .38, .12], root: null, kL: null, kR: null }],
      [.58, { ...T(48, -30, { aR: [.86, .10, -.50], fR: [.80, .44, -.40], hR: [.62, .60, -.50], aL: [.40, -.84, .36], fL: [.16, -.92, .36], hL: [.50, -.40, .77] }, [.03, -.34, .06]), kL: [.06, 0, -.10], kR: [.06, 0, .08] }, 'l'],
      [.74, { ...T(44, -36, { aR: [.86, .16, -.48], fR: [.76, .52, -.38], hR: [.52, .70, -.49], aL: [.44, -.78, .44], fL: [.14, -.66, .74], hL: [.40, .0, .92] }, [.02, -.28, .04]), kL: [.06, 0, -.10], kR: [.06, 0, .08] }], [.96, HOME]] }),
    // breast down to the knee and three short steps under it, no bob and no sound; the sword is a line drawn behind him
    dash: act('ninja/stealth-run', [[0, .02], [.30, .50], [.31, 0, 'ninja/stealth-run', .50, .03], [.46, .25], [.80, .36]], [[.02, 'whoosh']], { full: true, loose: true, fade: .05, out: .16, keys: [
      [.05, T(62, -14, { aR: [.44, -.10, -.89], fR: [.36, .02, -.93], hR: [.24, .10, -.96], aL: [.40, -.70, .60], fL: [-.20, -.30, .93], hL: [-.10, .10, .99] }, [0, -.10, .10])],
      [.34, T(66, -18, { aR: [.42, -.04, -.91], fR: [.32, .08, -.94], hR: [.20, .14, -.97], aL: [.46, -.72, .52], fL: [-.10, -.40, .91], hL: [-.06, .0, .99] }, [0, -.14, .14])], [.42, { kL: null, kR: null }], [.48, T(46, -40, { aR: [.66, .06, -.75], fR: [.40, .50, -.30], hR: [.24, .60, -.40] }, [0, -.14, .06])], [.58, { kL: O3, kR: O3 }], [.63, T(36, -50, { aR: [.72, .10, -.68], fR: [.10, .92, -.10], hR: [.66, .70, .14] }, [0, -.20, .02])], [.80, HOME]] }),
    // the hand out and the hip behind it: he pushes, it pushes back, he slides a finger's breadth and pushes again
    channel: { ...ni(.80, [[.10, 'cast']], [
      [.01, { root: [.02, -.04, .10], kL: [0, 0, .20], kR: [0, 0, -.04], hips: [2, 8, 0], spine: [0, 0, 0], chest: [0, -10, 0], aL: [.26, .10, .94], fL: [-.10, .36, .92], aR: [.76, -.40, -.50], fR: [.70, .10, -.70], hR: [.40, .40, -.82] }],
      [.34, { root: [.03, -.14, .26], hips: [12, 20, 0], spine: [6, 2, 0], chest: [10, 4, 0], aL: [.10, .02, .99], fL: [.06, .10, .99], aR: [.82, -.24, -.54], fR: [.76, .24, -.60], hR: [.46, .56, -.70] }],
      [.80, { root: [.02, -.04, .10], hips: [2, 8, 0], spine: [0, 0, 0], chest: [0, -10, 0], aL: [.26, .10, .94], fL: [-.10, .36, .92], aR: [.76, -.40, -.50], fR: [.70, .10, -.70], hR: [.40, .40, -.82] }]], { loop: true, hold: true, fade: .14 }), hold: false },
    // the body is turned for him; he only has to be a wheel: sword one way, the other hand the other, up and down with every round
    whirl: { ...ni(.76, [], [
      [.01, { root: [.03, .04, .02], kL: [.02, 0, -.14], kR: [.02, .30, .20], hips: [2, 34, 6], spine: [0, 4, 4], chest: [2, 8, 6], neck: O3, head: [0, -34, 0], aR: [.94, .34, .06], fR: [.92, .40, .02], hR: [.95, .26, .16], aL: [.92, -.36, -.14], fL: [.90, -.40, -.16], hL: [.96, -.20, -.20] }],
      [.19, { root: [.03, -.16, .02], kL: [.04, 0, -.10], kR: [.06, 0, .10], hips: [10, 34, 0], chest: [8, 8, 0], aR: [.98, .0, .14], fR: [.98, .04, .14], hR: [.98, -.04, .20], aL: [.98, .0, -.16], fL: [.97, .04, -.20], hL: [.90, .10, -.40] }],
      [.38, { root: [.03, -.26, .02], kL: [.06, 0, -.06], kR: [.08, 0, .06], hips: [16, 34, -6], spine: [2, 4, -4], chest: [12, 8, -6], aR: [.92, -.36, .16], fR: [.94, -.30, .14], hR: [.96, -.16, .20], aL: [.90, .42, -.10], fL: [.80, .58, -.14], hL: [.86, .40, -.30] }],
      [.57, { root: [.03, -.12, .02], kL: [.04, 0, -.10], kR: [.06, .06, .14], hips: [8, 34, 0], chest: [6, 8, 0], aR: [.98, .02, .14], fR: [.98, .06, .10], hR: [.98, .10, .18], aL: [.98, .04, -.16], fL: [.97, .0, -.20], hL: [.94, -.10, -.30] }],
      [.76, { root: [.03, .04, .02], kL: [.02, 0, -.14], kR: [.02, .30, .20], hips: [2, 34, 6], spine: [0, 4, 4], chest: [2, 8, 6], neck: O3, head: [0, -34, 0], aR: [.94, .34, .06], fR: [.92, .40, .02], hR: [.95, .26, .16], aL: [.92, -.36, -.14], fL: [.90, -.40, -.16], hL: [.96, -.20, -.20] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
  },
  skills: {
    // out of a crouch and straight through them, no higher than a table; the blade lies across him until he is past, and only then opens
    "Swallow's Flight": ni(.86, [[.10, 'whoosh'], [.22, 'jump']], [
      [.16, { root: [.0, -.34, -.12], kL: [0, 0, -.10], kR: [.02, 0, -.04], hips: [22, 10, 0], spine: [8, 4, 0], chest: [8, 6, 0], aR: [.30, -.40, .84], fR: [-.50, -.10, .86], hR: [-.90, .04, -.40], aL: [.60, -.60, -.40], fL: [.50, -.40, -.76] }],
      [.28, { root: [.04, -.20, .34], kL: [.0, .26, .30], kR: [0, .20, -.44], hips: [44, 20, 0], spine: [6, 6, 0], chest: [2, 12, 0], aR: [.10, -.20, .96], fR: [-.70, .0, .70], hR: [-.94, .10, -.30], aL: [.50, -.10, -.86], fL: [.40, .0, -.90] }, 'l'],
      [.38, { kL: [0, .10, -.30], kR: [-.02, .24, .60], aR: [.60, -.10, .80], fR: [.50, .0, .86], hR: [.30, .04, .95] }, 'l'],
      [.46, { root: [.04, -.26, .30], kL: [0, 0, .10], kR: [0, 0, .20], hips: [30, 30, 0], chest: [4, 6, 0], aR: [.94, .20, .10], fR: [.94, .26, -.10], hR: [.84, .20, -.50], aL: [.70, -.50, -.50], fL: [.68, -.16, -.72] }, 'l'],
      [.62, { root: [.04, -.24, .20], hips: [16, 24, 0], hR: [.74, .26, -.60] }, 'o']], { full: true }),
    // from under the bucket to over the moon: his whole length goes up after the edge until only one toe is left on the ground
    'Rising Moon': ni(.72, [[.11, 'whoosh'], [.23, 'hit']], [
      [.13, { ...LOW, hips: [20, -14, 0], spine: [8, -6, 0], chest: [10, -14, 0], aR: [.60, -.80, -.10], fR: [.50, -.80, -.30], hR: [.40, -.24, -.88], aL: [.20, -.60, .76], fL: [-.30, -.30, .90] }],
      [.19, { root: [.04, -.10, .14], hips: [6, 20, 0], spine: [4, 4, 0], chest: [2, 8, 0], aR: [.30, -.50, .80], fR: [.20, -.30, .93], hR: [.10, -.10, .99] }, 'l'],
      [.25, { root: [.05, .30, .18], kL: [.0, .16, -.06], kR: [-.02, .34, .34], hips: [-14, 40, 0], spine: [-8, 8, 0], chest: [-12, 12, 0], aR: [.16, .92, .36], fR: [.02, .99, .14], hR: [-.06, .99, .08], aL: [.30, -.66, .69], fL: [-.66, .20, .72], hL: [-.40, .70, .59] }, 'l'],
      [.40, { root: [.05, .10, .18], kL: [.0, .0, -.04], kR: [-.02, .12, .34], hips: [-16, 46, 0], chest: [-16, 16, 0], aR: [.10, .92, .30], fR: [-.14, .97, -.10], hR: [-.34, .60, -.72] }, 'o']], { full: true }),
    // nothing. The hand on the hilt, the head down. Then he is standing in one long line and the sword is already out of the other side of them
    Iaido: ni(1.16, [[.27, 'whoosh'], [.31, 'cast']], [
      [.14, { root: [.0, -.12, -.12], kL: [0, 0, -.10], kR: [0, 0, .10], hips: [10, 44, 0], spine: [6, 14, 0], chest: [12, 30, 0], neck: O3, head: [30, -40, 0], aR: [.30, -.66, .66], fR: [-.60, -.50, .60], hR: [-.80, -.30, -.40], aL: [.40, -.90, .10], fL: [-.30, -.40, .86] }],
      [.255, { root: [.0, -.16, -.14], chest: [14, 32, 0], head: [32, -42, 0] }],
      [.32, { root: [.06, -.20, .50], kL: [0, 0, .06], kR: [-.04, 0, 1.06], hips: [8, 26, 0], spine: [2, 0, 0], chest: [2, -10, 0], neck: O3, head: [-4, -10, 0], aR: [.60, -.04, .80], fR: [.70, .04, .70], hR: [.80, .06, .60], aL: [.60, -.60, -.50], fL: [.50, -.50, -.70] }, 'l'],
      [.38, { chest: [0, -18, 0], aR: [.94, .06, .30], fR: [.96, .10, .20], hR: [.98, .12, -.06] }, 'l'],
      [.50, { root: [.065, -.23, .54], hips: [10, 24, 0], spine: [2, -2, 0], chest: [1, -22, 0], aR: [.94, .08, .24], hR: [.97, .16, -.14] }, 'd'],
      [.72, { root: [.08, -.35, .66], hips: [14, 16, 0], spine: [3, -7, 0], chest: [4, -36, 0], head: [-10, 0, 0], aR: [.90, .16, .0], hR: [.84, .30, -.46] }, 'd'],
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
      [.36, { root: [.04, .20, .0], kL: [.04, .36, -.30], kR: [.04, .44, -.10], hips: [-14, 40, 0], spine: [-10, 6, 0], chest: [-14, 10, 0], neck: O3, head: [20, -40, 0], aR: [.30, .90, .20], fR: [-.10, .94, .20], hR: [-.04, -.92, .36], aL: [.60, .70, .38], fL: [.40, .84, .36], hL: [.80, .50, .30] }],
      [.52, { aL: [.86, .20, .46], fL: [.84, .10, .54], hL: [.96, -.10, .26], root: [.04, .10, .0], kL: [.02, .10, -.20], kR: [.02, .06, .10], hips: [8, 40, 0], aR: [.30, .60, .70], fR: [.0, .60, .80], hR: [.0, -.97, .20] }, 'l'],
      [.64, { ...KNEE, root: [.04, -.40, .04], hips: [26, 38, 0], spine: [10, 6, 0], chest: [10, 10, 0], neck: O3, head: [-4, -50, 0], aR: [.40, .0, .90], fR: [.04, .10, .98], hR: [.0, -.88, .46], aL: [.90, -.10, .42], fL: [.90, .06, .44], hL: [.97, .06, .22] }, 'l'],
      [.82, { root: [.04, -.44, .04], hips: [31, 38, 0], chest: [13, 10, 0], head: [-10, -50, 0] }, 'd']], { full: true }),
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
      [.14, { root: [.02, -.40, -.04], kL: [.04, 0, -.18], kR: [.04, 0, .14], hips: [28, 30, 0], spine: [14, 10, 0], chest: [18, 20, 0], neck: [8, 0, 0], head: [24, -20, 0], aR: [.56, -.72, .40], fR: [.0, -.64, .76], hR: [-.70, -.44, .56], aL: [.30, -.86, .40], fL: [-.60, -.50, .62], hL: [-.50, -.60, .62] }],
      [.215, { root: [.02, -.48, -.04], hips: [32, 30, 0] }],
      [.32, { root: [-.04, -.22, .16], kL: [0, 0, .20], kR: [.06, 0, -.06], hips: [10, 0, 0], spine: [4, -4, 0], chest: [6, -10, 0], neck: O3, head: [-6, 10, 0], aR: [.80, .0, .50], fR: [.80, .10, .50], hR: [.70, .10, .70], aL: [.70, -.60, .20], fL: [.50, -.40, .76] }, 'l'],
      [.40, { root: [-.04, -.24, .17] }, 'o']], { full: true }),
    // wide and low, the blade level before his eyes, a forearm away; his other hand goes along it, slowly, from the guard to the point, and whatever it wipes off stands up beside him
    'Mirror Shadows': ni(1.08, [[.20, 'whoosh'], [.42, 'cast']], [
      [.24, { root: [.02, -.14, -.06], kL: [.04, 0, -.10], kR: [.10, 0, .06], hips: [4, 40, 0], spine: [2, 10, 0], chest: [4, 12, 0], neck: O3, head: [6, -60, 0], aR: [.80, -.56, .22], fR: [-.10, .0, .99], hR: [-.94, .12, .32], aL: [.0, -.50, .86], fL: [-.60, -.06, .80], hL: [-.10, .60, .80] }],
      [.42, { root: [.02, -.24, -.10], chest: [-2, 14, 0], head: [-14, -64, 0], aR: [.80, -.58, .16], fR: [-.16, .04, .98], hR: [-.98, .10, .14], aL: [.16, -.46, .87], fL: [-.30, .0, .95], hL: [.06, .60, .80] }],
      [.54, { root: [.01, -.20, .02], chest: [6, 18, 0], aR: [.74, -.56, .36], fR: [-.16, .02, .98], hR: [-.98, .02, .16] }],
      [.74, { root: [.0, -.30, -.08], chest: [0, 22, 0], head: [-16, -70, 0], aR: [.80, -.58, .18], fR: [-.10, .04, .99], hR: [-.96, -.14, .24], aL: [.60, -.30, .74], fL: [.60, .04, .80], hL: [.50, .50, .70] }],
      [.88, { root: [.02, -.08, -.02], kL: [.02, 0, -.04], kR: [.04, 0, .04], hips: [2, 16, 0], spine: O3, chest: [2, 4, 0], neck: O3, head: [0, -18, 0], aR: [.90, .10, .0], fR: [.50, .70, .40], hR: [-.20, .50, .84], aL: [.60, -.40, .60], fL: [.30, .0, .95] }]], { full: true }),
    // the hook goes out over his shoulder; he waits for the tug; and then he sits back and hauls
    'Grappling Hook': ni(.94, [[.10, 'whoosh'], [.24, 'cast'], [.48, 'whoosh']], [
      [.13, { ...COIL, hips: [-2, 50, 0], spine: [-2, 14, 0], chest: [-4, 34, 0], aL: [.70, .60, -.30], fL: [.40, .84, -.30], aR: [.70, -.40, .50], fR: [.70, -.20, .66], hR: [.70, .10, .70] }],
      [.24, { ...LUNGE, hips: [10, 12, 0], spine: [6, 0, 0], chest: [6, -6, 0], aL: [.10, .10, .99], fL: [.0, .0, .99], aR: [.80, -.20, -.50], fR: [.80, .10, -.56], hR: [.60, .30, -.74] }],
      [.40, { root: [.04, -.10, .32], aL: [.06, .04, .99] }, 'o'],
      [.54, { root: [-.06, -.36, -.30], kL: [0, 0, .10], kR: [.06, 0, -.14], hips: [-14, 50, 0], spine: [-6, 14, 0], chest: [-8, 30, 0], aL: [.60, -.40, -.30], fL: [.10, .10, .97], aR: [.80, -.10, .40], fR: [.80, .20, .50], hR: [.76, .50, .40] }, 'l'],
      [.70, { root: [-.06, -.38, -.32], hips: [-16, 54, 0] }, 'o']], { full: true }),
    // thrown down at his own feet as one throws down a bad card, standing; and before it has burst he has turned his back on it
    'Smoke Bomb': ni(.98, [[.14, 'whoosh'], [.34, 'cast']], [
      [.20, { root: [.02, .10, -.06], kL: [0, .05, -.10], kR: O3, hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, -6, 0], aL: [.94, .30, -.16], fL: [.86, .50, .04], hL: [.94, .30, .14], aR: [.80, -.50, -.10], fR: [.76, -.50, -.30], hR: [.60, -.50, -.60] }],
      [.33, { root: [.03, .06, .08], kL: [0, 0, -.06], kR: [0, 0, .10], hips: [6, 34, 0], spine: [6, 6, 0], chest: [10, 12, 0], neck: O3, head: [22, -36, 0], aL: [.30, -.92, .26], fL: [.16, -.96, .20], aR: [.90, -.10, -.30], fR: [.90, .10, -.40], hR: [.80, .20, -.56] }, 'l'],
      [.52, { root: [.02, -.04, -.14], kL: [.04, 0, -.20], kR: [.02, 0, .10], hips: [4, -44, 0], spine: [4, -14, 0], chest: [8, -34, 0], neck: O3, head: [4, 60, 0], aL: [.70, -.40, .60], fL: [.30, .10, .95], hL: [.50, .30, .80], aR: [.40, -.80, .40], fR: [.10, -.70, .70], hR: [-.30, -.60, .74] }],
      [.66, { root: [.02, -.08, -.18], hips: [6, -52, 0], chest: [10, -38, 0], head: [6, 66, 0] }, 'd'],
      [.80, { root: [.0, -.04, -.08], kL: [.02, 0, -.08], kR: O3, hips: [4, -16, 0], spine: O3, chest: [4, -10, 0], neck: O3, head: [0, 20, 0], aR: [.80, -.40, .10], fR: [.60, .04, .80], hR: [.30, .10, .95], aL: [.60, -.44, .66], fL: [.24, .14, .96] }]], { full: true }),
    // a shadow is pinned to the ground: down on the knee, the point of the sword into the stones beside him, the flat of the left hand on what lies before him
    'Shadow Bind': ni(.92, [[.16, 'whoosh'], [.34, 'cast']], [
      [.18, { root: [.03, .12, -.02], kL: [0, 0, -.12], kR: [0, 0, .10], hips: [-2, 10, 0], spine: [-2, 0, 0], chest: [-4, -8, 0], aL: [.24, .60, .76], fL: [-.20, .80, .50], aR: [.80, .50, .30], fR: [.50, .80, .34], hR: [.20, -.90, .40] }],
      [.34, { ...KNEE, root: [.05, -.52, .14], kL: [0, 0, .18], hips: [25, 26, 0], spine: [6, 6, 0], chest: [-2, 12, 0], neck: [-6, 0, 0], head: [-30, -30, 0], aL: [.14, -.80, .58], fL: [.0, -.86, .50], hL: [.10, -.30, .95], aR: [.88, -.12, .46], fR: [.66, .20, .72], hR: [.10, -.98, .14] }, 'l'],
      [.54, { root: [.05, -.57, .16], hips: [29, 26, 0], aR: [.88, -.20, .44], hR: [.0, -.98, .20] }, 'd'],
      [.70, { root: [.03, -.28, .08], hips: [16, 16, 0], chest: [8, 6, 0], neck: O3, head: [-16, -20, 0], aL: [.30, -.50, .80], fL: [.0, -.20, .97], aR: [.80, .20, .40], fR: [.50, .60, .60], hR: [.10, -.10, .98] }]], { full: true }),
    // one hand on the rope, the feet ahead of him: he hangs, he swings, and the rope is already somebody else's trouble
    'Hook Swing': ni(1.06, [[.04, 'whoosh'], [.10, 'jump'], [.65, 'hit']], [
      [.10, { root: [.02, -.10, .0], hips: [4, 20, 0], spine: [0, 4, 0], chest: [-2, 6, 0], aL: [.30, .60, .70], fL: [.10, .84, .50], aR: [.70, -.50, -.40], fR: [.60, -.20, -.70], hR: [.40, .10, -.90] }],
      [.28, { root: [.04, .16, -.10], kL: [.02, .30, .20], kR: [.0, .36, .70], hips: [-34, 36, 0], spine: [-8, 6, 0], chest: [-6, 10, 0], neck: O3, head: [16, -40, 0], aL: [.20, .97, .10], fL: [.06, .99, .0], aR: [.80, -.40, -.30], fR: [.80, -.20, -.50], hR: [.60, -.10, -.80] }],
      [.46, { root: [.04, .10, .06], kL: [.0, .40, .44], kR: [.0, .40, .96], hips: [-44, 40, 0], aL: [.24, .92, -.30], fL: [.10, .94, -.30] }],
      [.58, { root: [.04, .0, .06], kL: [.0, .14, .10], kR: [.10, .14, .60], hips: [-14, 46, 0], spine: O3, chest: [-4, 24, 0], neck: O3, head: [0, -54, 0], aL: [.50, .80, -.10], fL: [.34, .92, -.10], aR: [.20, -.30, .92], fR: [-.50, -.20, .80], hR: [-.90, .0, .40] }, 'l'],
      [.68, { root: [-.04, -.40, .10], kL: [.06, 0, -.10], kR: [.34, 0, .44], hips: [12, 60, 6], spine: [2, 10, 4], chest: [2, 10, 4], neck: O3, head: [0, -60, 0], aR: [.90, -.06, .40], fR: [.94, .0, .30], hR: [.96, .06, .10], aL: [.60, .70, .10], fL: [.44, .86, .10] }, 'l'],
      [.86, { root: [-.05, -.44, .10], hips: [14, 52, 6], chest: [0, -4, 4], aR: [.94, .10, -.10], fR: [.92, .20, -.24], hR: [.86, .24, -.44] }, 'o']], { full: true }),
    // his hand goes down into his own shadow, takes hold and drags it up, and it is heavy; and the sword says where it is to go
    'Umbral Legion': ni(1.0, [[.18, 'whoosh'], [.32, 'cast']], [
      [.18, { ...LOW, hips: [24, 0, 0], spine: [10, -6, 0], chest: [12, -14, 0], neck: O3, head: [-16, 14, 0], aL: [.40, -.90, .20], fL: [.10, -.98, .20], hL: [.20, -.60, .70], aR: [.84, .20, -.50], fR: [.50, .70, -.40], hR: [-.10, .10, .98] }],
      [.33, { root: [-.02, -.24, -.10], kL: [.02, 0, .14], kR: [.06, 0, -.10], hips: [8, 10, 0], spine: [2, 0, 0], chest: [0, -6, 0], neck: O3, head: [-4, 0, 0], aL: [.50, -.60, .62], fL: [.0, .0, .99], hL: [.60, .50, .60], aR: [.36, .04, .93], fR: [.20, .10, .97], hR: [.04, .06, .99] }],
      [.70, { root: [-.06, -.16, -.20], hips: [-2, 20, 0], chest: [-8, 8, 0], head: [-2, -20, 0], aL: [.84, .20, .20], fL: [.30, .92, .20], hL: [.70, .60, -.30], aR: [.24, -.10, .96], fR: [.10, -.06, .99], hR: [-.06, -.10, .99] }, 'd']], { full: true }),
    // a cloak that nobody sees is drawn round him from the left; what is left above it are the eyes
    'Eclipse Veil': ni(1.10, [[.20, 'whoosh'], [.42, 'cast']], [
      [.20, { root: [-.04, -.02, -.04], hips: [0, 40, 0], spine: [0, 10, 0], chest: [-4, 26, 0], aL: [.96, .10, -.20], fL: [.86, .50, -.10], aR: [.60, -.70, .30], fR: [.30, -.50, .80], hR: [.40, -.20, .90] }],
      [.42, { root: [.02, -.36, -.06], kL: [.04, 0, -.14], kR: [.04, 0, .04], hips: [18, -20, 0], spine: [8, -10, 0], chest: [12, -26, 0], neck: O3, head: [-12, 50, 0], aL: [-.20, .10, .97], fL: [-.94, .10, .30], hL: [-.97, .10, .10], aR: [.40, -.70, -.60], fR: [.20, -.60, -.76], hR: [.0, -.10, -.99] }],
      [.52, { root: [.02, -.33, -.06], hips: [15, -16, 0], chest: [8, -20, 0], head: [-10, 40, 0], aL: [-.06, .20, .97], fL: [-.80, .30, .50] }],
      [.66, { root: [.02, -.45, -.10], hips: [20, -24, 0], chest: [15, -34, 0], head: [-16, 64, 0], aL: [-.26, .04, .96], fL: [-.96, .0, .20] }],
      [.86, { root: [.0, -.14, -.02], hips: [6, -4, 0], spine: [2, 0, 0], chest: [4, -6, 0], neck: O3, head: [-4, 10, 0], aL: [.60, -.30, .70], fL: [.30, .0, .95], aR: [.80, -.20, -.50], fR: [.60, .30, -.70], hR: [.50, .40, -.70] }]]),
    // arms out as far as they go, one to the sky and one to the ground, until the light is gone; then a single cut across the dark
    'Thousand Shadows': ni(1.28, [[.18, 'whoosh'], [.37, 'cast'], [.76, 'whoosh']], [
      [.18, { ...LOW, hips: [18, 34, 0], spine: [8, 8, 0], chest: [12, 14, 0], neck: O3, head: [16, -40, 0], aR: [.10, -.70, .70], fR: [-.50, -.30, .80], hR: [-.30, .60, .70], aL: [.10, -.70, .70], fL: [-.50, -.40, .76] }],
      [.29, { ...TALL, root: [.04, .02, .02], hips: [6, 36, 0], spine: [6, 8, 0], chest: [10, 12, 0], neck: O3, head: [8, -50, 0], aR: [.10, -.56, .82], fR: [-.86, .30, .40], hR: [-.60, .70, .30], aL: [.10, -.60, .80], fL: [-.86, .10, .50] }],
      [.38, { root: [.04, .24, .04], hips: [-10, 36, 0], spine: [-8, 8, 0], chest: [-16, 12, 0], head: [-10, -50, 0], aR: [.90, -.20, -.36], fR: [.90, .0, -.44], hR: [.84, .24, -.48], aL: [.90, -.20, -.36], fL: [.90, .0, -.44] }, 'l'],
      [.52, { root: [.04, .26, .02], chest: [-19, 14, 0], aR: [.88, -.10, -.46], fR: [.86, .14, -.50], aL: [.88, -.10, -.46], fL: [.86, .14, -.50] }],
      [.68, { root: [.04, .16, .0], chest: [-8, 14, 0], aR: [.70, .10, .20], fR: [.60, .64, .10], hR: [.40, .86, .10] }],
      [.79, { ...LUNGE, root: [.05, -.24, .34], hips: [16, 40, 0], spine: [8, 8, 0], chest: [10, 22, 0], aR: [.10, -.16, .97], fR: [-.40, -.10, .90], hR: [-.80, -.04, .60], aL: [.80, -.30, -.50], fL: [.80, -.20, -.50] }, 'l'],
      [.98, { root: [.05, -.27, .36], chest: [10, 28, 0], hR: [-.94, .0, .30] }, 'o']], { full: true }),
    // three from behind the ear, thrown as one throws a hat onto a peg
    Shuriken: ni(.52, [[.08, 'whoosh'], [.18, 'cast']], [
      [.10, { root: [-.02, .02, -.10], kL: [0, .05, -.04], kR: O3, hips: [-4, 46, 0], spine: [-2, 10, 0], chest: [-4, 30, 0], aL: [.80, .30, .10], fL: [.0, .94, -.10], aR: [.50, -.40, .70], fR: [.60, -.10, .76], hR: [.70, .10, .70] }],
      [.18, { root: [.03, -.04, .22], kL: [0, 0, .14], kR: [0, .04, .06], hips: [10, 10, 0], spine: [6, 0, 0], chest: [10, -8, 0], aL: [.12, .10, .98], fL: [.0, -.10, .99], aR: [.80, -.10, -.50], fR: [.76, .20, -.60], hR: [.50, .40, -.76] }],
      [.28, { root: [.05, .06, .32], kR: [0, .24, .14], hips: [16, 0, 0], chest: [14, -20, 0], aL: [-.10, -.30, .94], fL: [-.40, -.40, .80], aR: [.80, .10, -.60], hR: [.50, .20, -.84] }, 'o']], { full: true }),
    // he goes backwards and sows as he goes, with the back of the hand, one flat half circle at the height of his hip
    Caltrops: ni(.98, [[.22, 'whoosh'], [.40, 'cast']], [
      [.20, { root: [.02, .06, .06], kL: O3, kR: O3, hips: [2, -14, 0], spine: [2, -8, 0], chest: [4, -26, 0], aL: [-.44, -.60, .66], fL: [-.90, -.20, .36], hL: [-.94, .0, .30], aR: [.80, -.50, -.30], fR: [.70, -.40, -.60], hR: [.50, -.30, -.80] }],
      [.40, { root: [-.02, .0, -.20], kL: [.02, .04, -.12], kR: [.02, 0, -.40], hips: [2, 22, 0], spine: [0, 6, 0], chest: [2, 10, 0], neck: O3, head: [6, -24, 0], aL: [.24, -.46, .85], fL: [.30, -.30, .90], hL: [-.40, -.10, .90] }],
      [.54, { root: [-.03, -.08, -.36], kL: [.02, 0, -.34], hips: [0, 46, 0], chest: [-2, 34, 0], head: [4, -60, 0], aL: [.92, -.34, .04], fL: [.96, -.22, -.10], hL: [.92, -.10, -.36] }, 'o'],
      [.74, { root: [-.02, -.10, -.22], kL: [0, 0, -.16], kR: [.02, 0, -.20], hips: [4, 14, 0], spine: O3, chest: [2, 8, 0], neck: O3, head: [-2, -14, 0], aL: [.70, -.50, .50], fL: [.40, -.10, .90], aR: [.80, -.20, -.50], fR: [.60, .30, -.70], hR: [.30, .30, -.60] }]], { full: true }),
    // from beside the knee and upwards, all three spread like a hand of cards; he is still rising when they are gone
    'Kunai Burst': ni(.60, [[.08, 'whoosh'], [.20, 'cast']], [
      [.11, { root: [.0, -.30, -.08], kL: [0, 0, -.10], kR: O3, hips: [20, 40, 0], spine: [8, 10, 0], chest: [10, 26, 0], aL: [.50, -.80, -.40], fL: [.30, -.80, -.50], aR: [.70, .10, .50], fR: [.50, .50, .70], hR: [.40, .60, .70] }],
      [.20, { root: [.03, .08, .16], kL: [0, 0, .06], kR: [-.02, .06, .22], hips: [-8, 14, 0], spine: [-4, 0, 0], chest: [-8, -6, 0], aL: [.44, .20, .88], fL: [.40, .46, .80], aR: [.66, -.72, .22], fR: [.56, -.78, .28], hR: [.40, -.88, .26] }],
      [.32, { root: [.03, .06, .17], hips: [-10, 24, 0], chest: [-12, 4, 0], aL: [.76, .56, .34], fL: [.74, .64, .20] }, 'o']], { full: true }),
    // the big one needs all of him: he winds himself up like a discus thrower, turns out of the hip, and watches it go so that he will be there when it comes back
    'Windmill Shuriken': ni(.92, [[.14, 'whoosh'], [.24, 'cast']], [
      [.14, { root: [-.08, -.24, -.10], kL: [0, 0, -.10], kR: [.06, 0, .0], hips: [10, 70, 0], spine: [6, 18, 0], chest: [6, 40, 0], aL: [.80, -.20, -.60], fL: [.70, .0, -.70], aR: [.40, -.10, .90], fR: [.40, .10, .90], hR: [.50, .20, .84] }],
      [.24, { root: [.06, -.14, .28], kL: [0, 0, .10], kR: [-.04, 0, .74], hips: [8, 14, 0], spine: [4, -6, 0], chest: [4, -30, 0], aL: [.0, .0, .99], fL: [-.20, .06, .97], aR: [.62, -.78, .06], fR: [.5, -.82, .28], hR: [.3, -.56, -.77] }, 'l'],
      [.34, { root: [.06, -.16, .30], hips: [6, 0, 0], chest: [2, -44, 0], neck: O3, head: [0, 60, 0], aL: [-.70, .10, .70], fL: [-.90, .20, .30], aR: [.62, -.76, .12], fR: [.5, -.8, .34], hR: [.34, -.5, -.8] }, 'o'],
      [.62, { root: [.05, -.10, .26], hips: [2, 6, 0], spine: O3, chest: [0, -14, 0], neck: O3, head: [-4, 10, 0], aL: [.20, .10, .96], fL: [.10, .40, .90], aR: [.64, -.74, .2], fR: [.52, -.74, .42], hR: [.5, -.6, -.62] }]], { full: true }),
    // off both feet and over, stretched like a bow: at the top the ground is above him and he opens both hands; and he comes down on both feet, folded flat, as if he had only bent to pick something up
    'Backflip Scatter': { parts: [FLIP], dur: 1.04, ev: [[.05, 'whoosh'], [.11, 'jump'], [.60, 'hit']], full: true, on: .62, steps: [[.80, .92, 'L', .06, 0, 'home'], [.90, 1.02, 'R', .06, 0, 'home']], fade: .06, out: .24, keys: [
      [.01, { kL: O3, kR: O3 }], [.09, { kL: O3, kR: O3 }], [.15, { kL: null, kR: null }], [.52, { kL: null, kR: null }], [.60, { kL: [.08, 0, -.12], kR: [.06, 0, .06], root: null, hips: null, spine: null, chest: null, neck: null, head: null }],
      [.06, { aL: [.50, -.70, -.50], fL: [.40, -.80, -.40], hL: [.30, -.60, -.74], aR: [.50, -.70, -.50], fR: [.50, -.70, -.50], hR: [.60, -.30, -.74] }],
      [.17, { aL: [.40, .70, .60], fL: [.24, .84, .48], hL: [.24, .84, .48], aR: [.50, .60, .60], fR: [.40, .80, .44], hR: [.80, .54, .20] }],
      [.27, { aL: [.34, -.30, .89], fL: [-.60, .40, .69], hL: [-.60, .60, .52], aR: [.40, -.40, .82], fR: [-.40, .30, .86], hR: [.76, .50, .40] }],
      [.37, { aL: [.96, .10, .26], fL: [.97, .16, .18], hL: [.97, .20, .10], aR: [.96, .10, .26], fR: [.97, .16, .18], hR: [.90, .30, -.30] }],
      [.50, { aL: [.90, .30, .30], fL: [.84, .50, .20], hL: [.80, .54, .24], aR: [.92, .26, .28], fR: [.90, .40, .10], hR: [.90, .20, -.38] }],
      [.61, { aL: [.50, -.70, .50], fL: [.24, -.60, .76], hL: [.40, -.10, .91], aR: [.86, .30, -.40], fR: [.80, .54, -.26], hR: [.70, .40, -.59] }],
      [.78, { ...T(44, -26, { aL: [.56, -.80, .20], fL: [.24, -.90, .36], hL: [.40, -.50, .77], aR: [.86, .30, -.40], fR: [.70, .66, -.26], hR: [.44, .70, -.56] }, [0, -.22, -.02]), kL: [.08, 0, -.12], kR: [.06, 0, .06] }], [1.04, HOME]] },
    // on one knee, the back straight, the sword across the small of it; three flicks of the wrist, left, middle and right, as one deals cards to people one does not like
    'Blast Tags': ni(1.10, [[.20, 'whoosh'], [.36, 'cast'], [.52, 'whoosh'], [.68, 'whoosh']], [
      [.24, { ...KNEE, hips: [2, 34, 0], spine: [0, 6, 0], chest: [0, 18, 0], neck: O3, head: [6, -46, 0], aL: [.80, -.30, .50], fL: [.36, .62, .70], hL: [.60, .74, .30], aR: [.60, -.74, -.30], fR: [-.10, -.40, -.90], hR: [-.96, .06, -.20] }],
      [.36, { root: [.04, -.40, .06], hips: [4, 46, 0], chest: [4, 30, 0], aL: [.86, -.40, .30], fL: [.84, -.30, .44], hL: [.80, -.40, .40] }, 'l'],
      [.445, { hips: [2, 32, 0], chest: [0, 16, 0], aL: [.56, -.40, .72], fL: [.24, .56, .79], hL: [.50, .80, .30] }, 'l'],
      [.52, { root: [.04, -.41, .10], hips: [6, 26, 0], chest: [6, 6, 0], head: [6, -30, 0], aL: [.16, -.34, .92], fL: [.06, -.26, .96], hL: [.04, -.40, .91] }, 'l'],
      [.605, { hips: [2, 18, 0], chest: [0, 0, 0], aL: [.30, -.40, .86], fL: [-.20, .40, .89], hL: [.20, .84, .50] }, 'l'],
      [.68, { root: [.03, -.40, .08], hips: [4, 4, 0], chest: [4, -16, 0], head: [6, 6, 0], aL: [-.36, -.36, .86], fL: [-.66, -.26, .70], hL: [-.70, -.40, .60] }, 'l'],
      [.78, { hips: [2, 0, 0], chest: [2, -20, 0] }, 'o'],
      [.92, { root: [.0, -.10, -.06], kL: [0, 0, -.04], kR: O3, hips: [4, 8, 0], spine: O3, chest: [2, 0, 0], neck: O3, head: [-2, -8, 0], aL: [.50, -.50, .66], fL: [.10, .10, .98], aR: [.80, -.40, -.40], fR: [.60, .30, -.70], hR: [.20, .40, .60] }]], { full: true }),
    // everything he has goes straight up out of one hand; he looks after it, and then, quite calmly, holds the flat of the sword over his head
    'Storm of Steel': ni(1.46, [[.24, 'whoosh'], [.44, 'cast']], [
      [.24, { ...LOW, hips: [24, 30, 0], spine: [12, 6, 0], chest: [14, 12, 0], neck: O3, head: [10, -40, 0], aL: [.50, -.86, .10], fL: [.30, -.90, .20], aR: [.70, -.50, -.40], fR: [.60, -.30, -.70], hR: [.50, .0, -.86] }],
      [.44, { root: [.06, .22, .06], kL: [0, .05, -.10], kR: [0, .06, .34], hips: [-12, 40, 6], spine: [-8, 8, 4], chest: [-14, 20, 8], neck: [-4, 0, 0], head: [-26, -60, 0], aL: [.44, .89, .10], fL: [.24, .97, .0], hL: [.10, .97, .10], aR: [.70, -.70, .0], fR: [.66, -.70, -.20], hR: [.60, -.70, -.36] }],
      [.64, { root: [.05, .18, .04], chest: [-18, 26, 10], head: [-32, -64, 0], aL: [.60, .80, -.10], fL: [.46, .88, -.10], hL: [.40, .90, -.10] }, 'o'],
      [.79, { aR: [.84, -.44, .30], fR: [.80, -.34, .50], hR: [.80, -.34, .50] }], [.93, { aR: [.76, .26, .60], fR: [.40, .66, .64], hR: [.10, .56, .82] }, 'l'],
      [1.08, { root: [.02, -.18, -.04], kL: [.02, 0, -.10], kR: [.02, 0, .06], hips: [8, 24, 0], spine: [6, 4, 0], chest: [10, 6, 0], neck: O3, head: [4, -30, 0], aR: [.60, .70, .40], fR: [-.10, .86, .50], hR: [-.98, .16, .10], aL: [.40, -.70, .50], fL: [-.10, -.10, .97] }],
      [1.22, { root: [.02, -.24, -.04], chest: [13, 6, 0] }, 'd']], { full: true }),
    // he stands up straight for it, one foot before the other like a man at a fair; the pipe out before his lips, and eight small puffs out of the bottom of his belly
    'Poison Darts': ni(.96, [[.10, 'whoosh'], [.20, 'cast']], [
      [.13, { ...TALL, hips: [-4, 34, 0], spine: [-4, 6, 0], chest: [-8, 14, 0], neck: O3, head: [2, -50, 0], aL: [.32, .10, .94], fL: [-.12, .30, .94], hL: [.14, .06, .98], aR: [.56, -.70, -.44], fR: [-.16, -.44, -.88], hR: [-.96, .16, -.22] }],
      [.20, { root: [.04, .16, .14], hips: [2, 32, 0], spine: [2, 4, 0], chest: [4, 10, 0], head: [-4, -46, 0] }, 'l'],
      [.27, { root: [.04, .20, .07], chest: [-4, 12, 0], head: [0, -54, 0] }, 'l'], [.34, { root: [.04, .15, .15], chest: [5, 6, 0], head: [-4, -40, 0] }, 'l'],
      [.41, { root: [.04, .19, .08], chest: [-4, 8, 0], head: [0, -38, 0] }, 'l'], [.48, { root: [.04, .14, .16], chest: [6, 12, 0], head: [-4, -52, 0] }, 'l'],
      [.55, { root: [.04, .18, .09], chest: [-4, 10, 0] }, 'l'], [.62, { root: [.04, .12, .18], hips: [6, 30, 0], chest: [9, 6, 0], head: [-8, -40, 0], aL: [.32, .10, .94], fL: [-.12, .30, .94], hL: [.14, .06, .98], aR: [.56, -.70, -.44], fR: [-.16, -.44, -.88], hR: [-.96, .16, -.22] }, 'l'],
      [.78, { root: [.0, .0, .0], kL: [.0, 0, -.10], kR: [0, 0, .10], hips: [2, 16, 0], spine: O3, chest: [2, 4, 0], neck: O3, head: [0, -18, 0], aL: [.60, -.40, .70], fL: [.30, .10, .94], hL: [.10, .40, .90], aR: [.7, -.7, .1], fR: [.62, -.4, .66], hR: [.5, .1, .86] }]], { full: true }),
    // round his head once, twice, on a cord nobody sees; then the hand opens and it goes on by itself
    'Demon Wind Shuriken': ni(.98, [[.10, 'whoosh'], [.35, 'cast']], [
      [.12, { root: [-.06, -.10, -.02], kL: [.04, 0, -.04], kR: [.06, 0, .0], hips: [2, 50, 4], spine: [0, 10, 4], chest: [0, 30, 8], aL: [.80, .40, -.40], fL: [.60, .70, -.40], hL: [.90, .20, -.40], aR: [.80, -.40, .30], fR: [.80, -.20, .50], hR: [.86, .0, .50] }],
      [.20, { root: [.0, -.06, .0], hips: [-4, 36, 0], chest: [-8, 14, 0], aL: [.20, .97, -.10], fL: [-.30, .94, .0], hL: [-.60, .30, -.70] }, 'l'],
      [.27, { root: [.06, -.10, .04], hips: [4, 20, -4], spine: [4, 0, -4], chest: [4, -10, -8], aL: [-.10, .80, .60], fL: [-.60, .60, .50], hL: [-.90, .10, .40] }, 'l'],
      [.35, { root: [.04, -.16, .10], kL: [.04, 0, .10], hips: [6, 30, 0], spine: [4, 4, 0], chest: [4, 8, 0], aL: [.30, .30, .90], fL: [.30, .30, .90], hL: [.30, .10, .94], aR: [.90, -.20, -.20], fR: [.90, .10, -.30], hR: [.80, .20, -.56] }, 'l'],
      [.50, { root: [.0, -.18, .08], hips: [4, 50, 0], chest: [2, 34, 4], aL: [.94, .26, .0], fL: [.94, .30, -.10], hL: [.96, .10, -.20] }, 'o'],
      [.70, { root: [.0, -.10, .02], hips: [2, 20, 0], chest: [2, 8, 0], aL: [.70, -.20, .60], fL: [.40, .20, .90], hL: [.30, .40, .86] }]]),
    // four with the two short woods: the hand is there first, and the woods come round it after, half a circle of the wrist for every blow; between two of them they lie folded along his arm
    'Nunchaku Flurry': ni(.86, [[.07, 'whoosh'], [.15, 'hit'], [.24, 'whoosh'], [.35, 'whoosh'], [.46, 'whoosh']], [
      [.08, { ...COIL, hips: [2, 0, 0], spine: [2, -6, 0], chest: [4, -20, 0], aL: [.40, .06, .90], fL: [-.60, .66, .40], hL: [-.40, -.10, -.90], aR: [.70, .0, -.60], fR: [.60, .50, -.50], hR: [.60, .60, .10] }],
      [.15, { root: [.03, -.12, .16], kL: [0, 0, .14], hips: [4, 36, 0], spine: [4, 6, 0], chest: [4, 14, 0], aL: [.20, .0, .97], fL: [.24, .04, .96], hL: [.20, .10, .97], aR: [.84, -.20, -.50] }, 'l'],
      [.205, { hips: [4, 46, 0], chest: [2, 28, 0], aL: [.80, .06, .56], fL: [.90, .34, .20], hL: [.40, .60, -.70] }, 'l'],
      [.265, { root: [.03, -.18, .20], hips: [6, 22, 0], chest: [6, -6, 0], aL: [.16, -.20, .96], fL: [.0, -.14, .99], hL: [-.10, -.10, .99] }, 'l'],
      [.32, { root: [.03, .04, .10], hips: [-6, 40, 0], spine: [-2, 8, 0], chest: [-8, 20, 0], aL: [.56, .76, .20], fL: [.34, .92, .0], hL: [.10, -.30, -.95] }, 'l'],
      [.38, { root: [.03, -.26, .26], kL: [0, 0, .24], hips: [16, 28, 0], spine: [8, 4, 0], chest: [14, 4, 0], aL: [.18, -.10, .97], fL: [.06, -.34, .94], hL: [.0, -.50, .86] }, 'l'],
      [.435, { root: [.03, -.28, .22], hips: [16, 34, 0], chest: [12, 18, 0], aL: [.50, -.84, -.10], fL: [.40, -.84, -.20], hL: [.20, -.10, -.97] }, 'l'],
      [.495, { root: [.03, .02, .24], kR: [-.02, .12, .10], hips: [-4, 18, 0], spine: [-4, 0, 0], chest: [-8, -8, 0], aL: [.24, .24, .94], fL: [.16, .56, .81], hL: [.10, .76, .64] }, 'l'],
      [.56, { hips: [-4, 22, 0], aL: [.50, .50, .70], fL: [.44, .80, .40], hL: [.40, .60, -.60] }, 'l'],
      [.68, { root: [.02, -.04, .10], kR: O3, hips: [2, 20, 0], spine: O3, chest: [0, 8, 0], aL: [.60, -.60, .30], fL: [.10, .10, .98], hL: [.20, -.40, -.88], aR: [.80, .10, -.40], fR: [.40, .70, .0], hR: [.20, .40, .70] }]], { lag: .006 }),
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
    // the long flail: once a round the hand with the woods climbs from the hip to over his head and falls again, the woods always half a turn behind it; the sword goes down when they go up, and one knee with it
    'Dragon Flail': ni(2.9, [[.14, 'whoosh'], [.28, 'cast']], [
      [.16, { ...LOW, hips: [16, 20, 0], spine: [8, 0, 0], chest: [10, 0, 0], neck: O3, head: [0, -16, 0], aL: [.10, -.60, .76], fL: [-.60, -.30, .70], hL: [-.80, .0, .50], aR: [.70, -.40, -.50], fR: [.70, -.20, -.60], hR: [.70, .0, -.70] }],
      ...Array.from({ length: 8 }, (_, i) => [.34 + i * .286, i % 2 ? { root: [.04, -.38, .02], kL: [.08, 0, -.10], kR: [.10, 0, .10], hips: [18, 40, -8], spine: [6, 8, -4], chest: [10, 20, -6], head: [0, -50, 0], aL: [.90, -.42, .06], fL: [.92, -.38, .0], hL: [.80, .10, -.60], aR: [.88, .46, -.06], fR: [.84, .54, -.06], hR: [.90, .40, -.16] }
        : { root: [.02, .02, .0], kL: [.02, 0, -.16], kR: [.04, .34, .22], hips: [-4, 40, 8], spine: [-2, 8, 4], chest: [-6, 20, 8], head: [0, -50, 0], aL: [.66, .74, .08], fL: [.60, .80, .04], hL: [.95, .20, -.22], aR: [.92, -.38, .06], fR: [.94, -.34, .04], hR: [.95, -.24, .14] }]),
      [2.60, { root: [.0, -.20, .0], kL: [.02, 0, -.04], kR: [.02, 0, .04], hips: [6, 20, 0], spine: O3, chest: [4, 4, 0], neck: O3, head: [-2, -20, 0], aL: [.70, -.40, .50], fL: [.40, -.10, .90], hL: [.10, -.30, -.90], aR: [.80, -.10, -.40], fR: [.50, .50, -.50], hR: [.30, .50, .30] }]], { slide: true, full: true }),
    // the fist beside his mouth to turn the flame, a breath from the heels up, and he blows it past his own knuckles; when it is out he stands up straight, empty
    'Art of the Inferno': ni(.86, [[.12, 'whoosh'], [.25, 'cast']], [
      [.15, { root: [-.04, .06, -.16], kL: [0, 0, -.10], kR: [.02, 0, -.04], hips: [-14, 30, 0], spine: [-10, 6, 0], chest: [-20, 14, 0], neck: [-4, 0, 0], head: [-12, -40, 0], aL: [.86, -.30, .40], fL: [.30, .80, .50], hL: [.60, .70, -.30], aR: [.80, -.40, .10], fR: [.80, -.20, .40], hR: [.70, .10, .60] }],
      [.25, { root: [.03, -.22, .22], kL: [0, 0, .20], kR: [.02, 0, -.06], hips: [18, 30, 0], spine: [10, 6, 0], chest: [14, 14, 0], neck: [4, 0, 0], head: [-26, -44, 0], aL: [.70, -.04, .70], fL: [.20, .50, .84], hL: [.60, .74, .20], aR: [.80, -.40, -.40], fR: [.80, -.30, -.50], hR: [.60, -.20, -.76] }, 'l'],
      [.38, { root: [.03, -.26, .26], hips: [20, 26, 0], chest: [16, 8, 0], head: [-30, -34, 0] }, 'o'],
      [.56, { root: [.03, .10, .06], kL: [.0, 0, -.06], kR: [0, 0, .12], hips: [-4, 24, 0], spine: [-2, 4, 0], chest: [-4, 10, 0], neck: O3, head: [0, -36, 0], aL: [.80, -.50, .30], fL: [.60, -.10, .80], hL: [.60, .30, .70], aR: [.80, -.60, -.10], fR: [.80, -.50, .20], hR: [.70, -.30, .60] }]], { full: true }),
    // one thrust, and nobody sees it begin: the hilt lies at his hip and the point already looks at you; then hip, shoulder and front foot arrive together, the blade level at the height of the heart, and it stays in there for one beat before he takes it out again
    'Art of the Piercing Void': ni(.88, [[.12, 'whoosh'], [.25, 'cast']], [
      [.12, { root: [-.03, -.20, -.20], kL: [0, .03, -.10], kR: [.04, 0, -.10], hips: [2, -12, 0], spine: [0, -6, 0], chest: [2, -14, 0], neck: O3, head: [-2, 28, 0], aR: [.56, -.72, -.40], fR: [.20, -.10, .97], hR: [.0, .06, .99], aL: [.40, -.30, .86], fL: [-.10, .10, .99], hL: [.70, .40, .50] }],
      [.185, { root: [-.04, -.25, -.28], kL: [0, .03, -.16], hips: [3, -18, 0], chest: [2, -22, 0], head: [-2, 40, 0], aR: [.50, -.66, -.56] }, 'o'],
      [.255, { root: [.04, -.13, .46], kL: [0, 0, .66], kR: [.0, 0, .26], hips: [8, 66, 0], spine: [2, 8, 0], chest: [2, 24, 0], neck: O3, head: [-8, -76, 0], aR: [.04, .06, .99], fR: [-.02, .03, .99], hR: [.0, .02, .99], aL: [.60, -.60, -.52], fL: [.30, -.20, .93], hL: [.80, .10, .59] }, 'l'],
      [.36, { root: [.04, -.17, .51], hips: [10, 70, 0], chest: [4, 29, 0], head: [-12, -82, 0] }, 'o'],
      [.47, { root: [.03, -.12, .32], kL: [0, 0, .46], kR: [0, 0, .20], hips: [2, 44, 0], spine: O3, chest: [-2, 4, 0], neck: O3, head: [0, -46, 0], aR: [.50, -.30, .81], fR: [.10, .14, .98], hR: [.10, .20, .97], aL: [.70, -.60, .10], fL: [.40, .0, .92], hL: [.60, .30, .74] }],
      [.66, { root: [.01, -.10, .10], kL: [0, 0, .12], kR: [0, .02, .06], hips: [2, 14, 0], chest: [2, -2, 0], head: [-2, -14, 0], aR: [.74, .10, -.40], fR: [.30, .80, .20], hR: [.10, .30, .94] }]], { full: true }),
    // the sky for a moment, and then the heel: it stands out at the height of his hip with all of him behind it, strikes there, and only then he puts it down
    'Lightning Kick': ni(1.24, [[.05, 'whoosh'], [.11, 'jump'], [.62, 'hit']], [
      [.10, { aR: [.70, -.60, -.30], fR: [.70, -.40, -.50], hR: [.50, .0, -.86], aL: [.50, -.80, .10], fL: [.20, -.70, .60] }],
      [.28, { aR: [.80, .40, -.30], fR: [.70, .70, -.20], hR: [.60, .60, -.50], aL: [.60, .20, .76], fL: [.10, .70, .70] }],
      [.42, { aR: [.86, .30, -.40], fR: [.84, .40, -.40], hR: [.70, .40, -.60], aL: [.60, -.60, .50], fL: [-.20, .20, .96], hL: [-.60, .60, .50] }],
      [.64, { aR: [.90, .14, -.40], fR: [.88, .24, -.40], hR: [.76, .30, -.58], aL: [.64, -.66, .40], fL: [-.10, .10, .98] }, 'l'],
      [.78, { aR: [.90, -.10, -.20], fR: [.90, .10, -.30], hR: [.80, .10, -.50], aL: [.60, -.60, .50], fL: [.10, .0, .99], hL: [.10, .30, .94] }, 'l'],
      [.98, { aR: [.90, .06, -.40], fR: [.66, .66, -.10], hR: [.60, .76, .20], aL: [.58, -.56, .58] }]], { parts: [HEEL], full: true, fade: .07, out: .2 }),
    // three signs, and he stands quite still between them: before the breast, before the brow, and flat on the wind; the fourth is the sword
    'Ninpo Trance': ni(1.46, [[.20, 'whoosh'], [.42, 'cast']], [
      [.22, { ...TALL, hips: [-2, 40, 0], spine: [0, 8, 0], chest: [6, 14, 0], neck: O3, head: [14, -60, 0], aL: [.70, -.60, .30], fL: [.40, -.10, .90], hL: [.20, .40, .90], aR: [.70, -.60, .30], fR: [.60, -.30, .70], hR: [.40, .10, .90] }],
      [.42, { hips: [-4, 40, 0], chest: [2, 14, 0], head: [10, -60, 0], aL: [.34, -.80, .50], fL: [-.50, .0, .87], hL: [.30, .84, .45], aR: [.40, -.50, .76], fR: [-.20, .04, .97], hR: [.10, .97, .20] }],
      [.58, { chest: [4, 14, 0] }, 'o'],
      [.70, { root: [.04, .20, .02], hips: [-8, 40, 0], spine: [-4, 8, 0], chest: [-6, 14, 0], head: [2, -60, 0], aL: [.76, -.16, .62], fL: [.50, .52, .69], hL: [.76, .50, .40], aR: [.60, .30, .74], fR: [.0, .80, .60], hR: [.30, .94, .10] }],
      [.86, { chest: [-8, 14, 0] }, 'o'],
      [.98, { root: [.04, -.04, .04], kL: [.02, 0, -.10], kR: [.02, 0, .10], hips: [6, 34, 0], spine: [4, 6, 0], chest: [8, 10, 0], neck: O3, head: [-4, -44, 0], aL: [.10, -.30, .94], fL: [-.80, -.10, .56], hL: [-.97, .0, .20], aR: [.50, -.40, .76], fR: [-.20, -.30, .90], hR: [-.90, .10, .40] }],
      [1.16, { root: [.0, -.20, .0], hips: [6, 20, 0], chest: [4, 0, 0], neck: O3, head: [-8, -16, 0], aR: [.90, .30, .10], fR: [.90, .40, .0], hR: [.80, .56, .20], aL: [.60, -.40, .60], fL: [.30, -.10, .94] }]], { full: true }),
    // he draws himself back like a bow, the whole of him, sword and all, until he nearly sits on his heel; and then he is two strides further on, one line from the back foot to the point, close over the ground, and goes on leaning into it
    'True Dragon Technique': ni(1.24, [[.22, 'whoosh'], [.32, 'cast']], [
      [.17, { root: [-.05, -.30, -.30], kL: [0, .04, -.16], kR: [.06, 0, -.16], hips: [0, -10, 0], spine: [-2, -8, 0], chest: [-4, -20, 0], neck: O3, head: [2, 28, 0], aR: [.74, .24, -.62], fR: [.30, .60, -.60], hR: [.02, .10, .99], aL: [.24, -.06, .97], fL: [.10, .06, .99], hL: [.90, .20, .40] }],
      [.27, { root: [-.07, -.40, -.42], kL: [0, .05, -.24], hips: [2, -20, 0], spine: [-4, -10, 0], chest: [-8, -28, 0], head: [4, 44, 0], aR: [.70, .20, -.70], fR: [.40, .40, -.80], hR: [.0, .06, .99], aL: [.18, .0, .98] }, 'o'],
      [.35, { root: [.06, -.32, .56], kL: [0, 0, .72], kR: [-.02, 0, .04], hips: [20, 46, 0], spine: [8, 8, 0], chest: [8, 20, 0], neck: O3, head: [-20, -60, 0], aR: [.10, .06, .99], fR: [.02, .0, .99], hR: [.0, .02, .99], aL: [.70, .10, -.70], fL: [.66, .20, -.72], hL: [.60, .20, -.76] }, 'l'],
      [.48, { root: [.06, -.36, .60], hips: [20, 46, 0], chest: [6, 20, 0], head: [-18, -58, 0], aR: [.12, .12, .98], fR: [.04, .08, .99], hR: [.0, .08, .99], aL: [.76, -.06, -.62], fL: [.70, .04, -.68] }],
      [.60, { root: [.06, -.48, .70], hips: [28, 54, 0], chest: [14, 32, 0], head: [-32, -72, 0], aR: [.04, -.14, .99], fR: [-.02, -.12, .99], hR: [-.02, -.06, .99], aL: [.60, .50, -.60], fL: [.50, .68, -.54] }, 'l'],
      [.88, { root: [.06, -.53, .74], hips: [33, 58, 0], chest: [19, 40, 0], head: [-42, -80, 0], aR: [.0, -.04, .99], fR: [-.04, -.02, .99], hR: [-.04, .02, .99], aL: [.50, .74, -.40], fL: [.36, .88, -.30] }, 'd'],
      [1.04, { root: [.04, -.12, .24], kL: [0, 0, .22], kR: [0, 0, .06], hips: [8, 20, 0], spine: O3, chest: [4, 4, 0], neck: O3, head: [-6, -20, 0], aR: [.60, -.30, .66], fR: [.40, .30, .86], hR: [.0, .10, .99], aL: [.60, -.50, .40], fL: [.20, .0, .97] }]], { full: true, soles: [[.32, .92, 'R', 34]] }),
  },
  signs: {
    // Zanshin. One cut, flat, all the way round, and nobody saw whom it was meant for: at the end of it he is on one knee with his side to them, the blade level in the air where they stand, and he looks along it. Then it goes home at his hip, click. That is when it opens.
    // He lets the breath out over it with his head down, as long as it takes; then he gets up and turns to them again, the sword out on the way
    signature: A(1.56, [[.10, 'whoosh'], [.30, 'cast'], [1.04, 'whoosh']], [
      [.09, { root: [-.04, -.42, -.06], kL: [.0, 0, .24], kR: [.08, 0, -.20], hips: [14, -56, 0], spine: [6, -14, 0], chest: [4, -24, 0], look: [4, -4, 0], own: 1, aR: [.86, .10, -.50], fR: [.80, .10, -.60], hR: [.70, .0, -.70], aL: [.40, -.60, .70], fL: [-.40, .0, .92], hL: [-.50, .20, .84] }],
      [.19, { root: [0, -.10, .04], lL: [.14, -.84, -.14, 30], lR: [.14, -.80, .26, 20], hips: [8, 70, 0], spine: [4, 4, 0], chest: [4, 14, 0], own: 1, look: [6, 0, 0], aR: [.50, .04, .86], fR: [.40, .0, .92], hR: [.10, .0, .99], aL: [.76, -.40, -.50], fL: [.70, -.20, -.68], hL: [.80, .0, -.60] }, 'l'],
      [.28, { root: [0, -.55, -.04], lL: [.442, -.449, .051, -8], lR: [.556, -.35, -.016, 0], hips: [6, 96, 0], spine: [6, 0, 0], chest: [4, -8, 0], own: 1, look: [0, -60, 0], aR: [.96, -.04, .28], fR: [.99, -.06, .10], hR: [.98, -.02, .18], aL: [.56, -.72, -.40], fL: [.46, -.50, -.73], hL: [.50, -.30, -.81] }, 'l'],
      [.36, { still: 1, root: [0, -.58, -.05], lL: [.429, -.467, .056, -8], lR: [.519, -.374, -.025, 0], hips: [6, 92, 0], own: 1, look: [2, -66, 0], aR: [.98, -.06, .16], fR: [.99, -.04, .02], hR: [.99, .04, .04] }],
      [.52, { still: 1, root: [0, -.56, -.05], lL: [.446, -.47, .055, -8], lR: [.509, -.405, -.026, 0], hips: [4, 94, 0], spine: [4, 0, 0], chest: [0, -6, 0], own: 1, look: [0, -66, 0], aR: [.98, -.10, .16], fR: [.99, -.02, .06], hR: [.98, .16, .10] }],
      [.64, { still: 1, root: [0, -.60, -.05], lL: [.412, -.445, .058, -8], lR: [.535, -.316, -.023, 0], hips: [8, 96, 0], spine: [12, 4, 0], chest: [10, 6, 0], own: 1, look: [20, -20, 0], aR: [.30, -.56, .77], fR: [-.60, .10, .79], hR: [-.80, .10, .59] }],
      [.71, { still: 1, root: [0, -.62, -.05], lL: [.416, -.428, .058, -8], lR: [.531, -.304, -.024, 0], hips: [8, 96, 0], spine: [16, 4, 0], chest: [13, 8, 0], own: 1, look: [34, -10, 0], aR: [-.04, -.80, .58], fR: [-.94, -.28, .16], hR: [-.86, -.40, -.32] }],
      [.86, { still: 1, root: [0, -.56, -.03], lL: [.418, -.466, .077, -8], lR: [.519, -.407, -.045, 0], hips: [4, 92, 0], spine: [6, 0, 0], chest: [2, -6, 0], own: 1, look: [-4, -64, 0], aR: [.20, -.70, .66], fR: [-.80, -.10, .60], hR: [-.90, -.20, -.10] }],
      [.95, { root: [0, -.46, -.02], lL: [.295, -.582, .169, 6], lR: [.512, -.48, -.128, 0], hips: [8, 82, 0] }],
      [1.05, { root: [0, -.32, .0], lL: [-.201, -.72, .192, 30], lR: [-.209, -.7, -.294, 0], hips: [12, 18, 0], spine: [6, 0, 0], chest: [4, -10, 0], own: 1, look: [0, -34, 0], aR: [.60, -.10, .78], fR: [.30, .20, .92], hR: [-.20, .20, .96], aL: [.50, -.80, .30], fL: [-.10, -.20, .97], hL: [.0, .20, .97] }],
      [1.13, { root: [-.02, -.36, -.03], kL: [-.02, 0, .30], kR: [.13, 0, -.28], hips: [13, -20, 0] }],
      [1.26, { root: [-.03, -.44, -.06], kL: [-.02, 0, .30], kR: [.13, 0, -.28], hips: [14, -48, 0], spine: [8, -6, 0], chest: [6, -14, 0], look: [0, -4, 6], aR: [.40, .20, -.86], fR: [.70, .50, .50], hR: [.90, .10, .40], aL: [-.10, -.66, .74], fL: [-.60, -.10, .78], hL: [-.50, .50, .70] }]]),
    // Moonless Night. He waits for the light to be put out, and he is the one who puts it out: flat to the floor under the lamp like a cat, the sword laid back over his shoulder; one leap, the legs torn apart fore and aft,
    // and across it from high on the left to low on the right with everything between his two hands. He is down again beyond it before it falls; nothing moves but the wrist that shakes the blade out
    great: A(2.0, [[.16, 'whoosh'], [.56, 'jump'], [.74, 'cast'], [1.22, 'whoosh']], [
      [.16, { root: [-.02, -.52, -.12], kL: [.02, 0, .36], kR: [0, 0, -.26], hips: [24, -10, 0], spine: [10, 6, 0], chest: [6, 10, 0], look: [-22, 0, 0], aR: [.10, .10, .98], fR: [-.70, .50, .50], hR: [-.70, .60, .10], aL: [.60, -.60, .40], fL: [.30, -.80, .50], hL: [.30, -.60, .74] }],
      [.36, { root: [-.04, -.74, -.22], kL: [.05, 0, .36], kR: [.10, 0, -.30, 40], hips: [48, 14, 0], spine: [14, 10, 0], chest: [-6, 16, 0], look: [-40, 0, 0], aR: [-.20, -.64, .74], fR: [-.94, .06, .34], hR: [-.84, .30, -.45], aL: [.56, -.80, .20], fL: [.30, -.94, .20], hL: [.60, -.30, .74] }],
      [.54, { still: 1, root: [-.04, -.80, -.28], hips: [52, 18, 0], look: [-48, 0, 0] }],
      [.61, { root: [0, .06, .06], lL: [.10, -.96, -.10, 50], lR: [.14, -.54, .24, 50], hips: [22, 22, 0], spine: [8, 12, 0], chest: [4, 18, 0], look: [-20, 0, 0] }, 'l'],
      [.68, { root: [0, .50, .28], lL: [.12, -.36, .46, 50], lR: [.12, -.30, .54, 40], hips: [24, 24, 0], spine: [10, 12, 0], chest: [6, 20, 0], look: [-4, 0, 0], aR: [-.20, .56, .80], fR: [-.60, .76, .20], hR: [-.60, .70, -.36], aL: [.60, -.30, .74], fL: [.60, .20, .76], hL: [.60, .40, .70] }, 'i'],
      [.76, { root: [0, .58, .46], lL: [.10, -.30, .92, 50], lR: [.10, -.30, -.92, 54], hips: [16, -20, 0], spine: [8, -12, 0], chest: [6, -20, -8], look: [16, 0, 0], aR: [.78, -.46, .44], fR: [.76, -.54, .36], hR: [.70, -.66, .26], aL: [.70, .60, -.40], fL: [.60, .74, -.30], hL: [.56, .80, -.20] }, 'l'],
      [.85, { still: 1, root: [.02, .36, .58], hips: [20, -26, 0], aR: [.80, -.36, .10], fR: [.80, -.40, -.04], hR: [.76, -.50, -.30], aL: [.70, .66, -.20], fL: [.60, .80, -.06], hL: [.60, .80, .06] }],
      [.94, { root: [.06, -.56, .66], kL: [.06, 0, .98], kR: [.14, 0, -.06, 40], hips: [40, -10, 0], spine: [8, -14, 0], chest: [2, -28, 0], look: [-4, 0, 0], aR: [.78, -.36, -.51], fR: [.78, -.34, -.53], hR: [.77, -.34, -.54], aL: [.66, -.10, .74], fL: [.56, -.46, .70], hL: [.56, -.50, .66] }],
      [1.06, { still: 1, root: [.06, -.66, .68], hips: [44, -14, 0], look: [-20, 0, 0] }],
      [1.20, { still: 1, root: [.05, -.60, .58], hips: [38, -22, 0], look: [-14, -24, 0], aR: [.84, -.06, -.52], fR: [.84, .02, -.54], hR: [.84, .06, -.54] }],
      [1.29, { still: 1, root: [.04, -.58, .52], aR: [.80, -.46, -.38], fR: [.80, -.50, -.32], hR: [.76, -.60, -.26] }],
      [1.42, { root: [.02, -.52, .34], kL: [.02, .05, .76], hips: [26, -30, 0], spine: [12, -10, 0], chest: [8, -18, 0], look: [2, -16, 0], hR: [.76, -.62, -.16] }],
      [1.58, { aR: [.66, -.10, -.74], fR: [.84, .0, .20], hR: [.94, -.24, .24] }],
      [1.76, { root: [-.02, -.46, .08], kL: [-.02, .05, .50], kR: [.04, 0, -.26], hips: [14, -34, 0], spine: [8, -8, 0], chest: [6, -14, 0], look: [0, -4, 6], aR: [.30, .10, -.94], fR: [.76, .40, .50], hR: [.90, .10, .40], aL: [-.10, -.66, .74], fL: [-.60, -.10, .78], hL: [-.50, .50, .70] }]], { loose: true, on: .97, steps: [[1.34, 1.50, 'L', .07, 0], [1.50, 1.76, 'R', .06, 0, 'home'], [1.76, 1.90, 'L', .06, 0, 'home']] }),
  },
};
