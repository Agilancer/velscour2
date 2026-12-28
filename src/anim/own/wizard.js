import { O3, bent, act, poise } from './kit.js';
import { made, line } from './made.js';
import { facing } from './face.js';
import { splice, chain, cut } from '../cuts.js';

// wizard: an old man and his third leg: the staff stands on the floor and he goes round it; slow to set out, sure when he arrives, the open book always kept safe on the other side
const WI = bent(16, { aR: [.72, -.68, .12], fR: [.40, -.54, .74], hR: [-.16, .97, -.18], aL: [.70, -.71, -.02], fL: [.50, -.22, .84], hL: [0, .5, .8] }), PAGE = [0, .5, .8];
const ST = { ...WI, hips: [1, -8, 3], spine: [6, -2, 1], chest: [9, 6, -3], neck: [6, 2, 0], head: [-26, 6, 0], kL: [.02, 0, .10], kR: [-.01, 0, -.06], root: [-.05, -.045, -.01] }, see = facing(ST), UP = 9;
// from high above an old man who looks at the floor is a cap of grey hair: wherever he looks down he looks UP degrees less far down, and there is a face under it
const wi = (dur, ev, keys, o) => see(dur, ev, keys.map(([t, v, ...e]) => [t, v.eye && v.eye[0] > 0 ? { ...v, eye: [Math.max(0, v.eye[0] - UP), v.eye[1], v.eye[2]] } : v, ...e]), o);
/** The same over a recording that carries hips and feet: only what is written here goes over it, and nothing is brought home but by the recording. */
const over = (dur, ev, keys, o) => Object.assign(wi(dur, ev, keys, { ...o, hold: true }), { hold: false });
// One whole turn on his heels, and the last step of it stands: the foot he goes round on stays where it was put, and all of him goes ahead over it
const ROUND = made('sword/attack2', .72, line([[0, .04], [.15, .13], [.46, .60], [.54, .66], [.80, .84]]), (() => { const z = line([[0, 0], [.26, 0], [.36, -.13], [.42, -.13], [.48, -.01], [.55, .12], [.62, .24], [.72, .42]]); const x = line([[0, 0], [.44, 0], [.60, .125], [.72, .20]]); return (o, t, b) => b.go(o, x(t), 0, z(t)); })());
// round the staff: the pelvis stands, all that is above it swims once round, and half as far again as the man it was taken from
const SWIM = made('wizard/impact-round-the-staff', .60, line([[0, 1.15], [.10, 1.25], [.30, 1.62], [.46, 1.95], [.60, 2.30]]), (o, t, b) => { const p = [o[60], o[61], o[62]]; b.go(o, .6 * (p[0] - .10), -.09 * Math.sin(Math.PI * Math.min(1, t / .5)), .6 * p[2] - .14 * Math.sin(Math.PI * Math.min(1, t / .56))); });
// the first cut of a chain runs into the second over so many seconds: a staff as long as he is does not come round in an eighth of one
const slowly = (C, s, o) => { const i = C.parts.findIndex((p) => p.mix === .13); return { ...C, parts: C.parts.map((p, k) => (k === i ? { ...p, mix: s } : p)), ...o }; };
const FEET = { kL: ST.kL, kR: ST.kR }, HOME = { aR: WI.aR, fR: WI.fR, hR: WI.hR, aL: WI.aL, fL: WI.fL, hL: PAGE };
// a wind-up takes all the time it has: he sets out from where he stands, hips first, the chest after them, the hand last
const SET = [0, { hips: O3, spine: O3, chest: O3, root: O3, kL: O3, kR: O3, ...HOME }];
// dizzy: the lean goes round him once, backwards, to the right, forward, to the left; a: how far round, 0..1; w: how far he leans
const reel = (a, w) => { const s = Math.sin(a * 2 * Math.PI) * w, c = Math.cos(a * 2 * Math.PI) * w; return { hips: [-4 * c, 0, 4 * s], spine: [-6 * c, 0, 6 * s], chest: [-8 * c, 0, 8 * s], neck: [-4 * c - 5, 0, 5 * s], head: [-5 * c - 8, 0, 7 * s] }; };
// he comes to lie where his head came down: a recorded man slides on for half a metre
const LIES = made('magic/react-death-forward', 2.4, line([[0, .1], [.60, 1.15], [1.10, 1.5], [1.56, 2.1], [2.4, 3.5]]), (() => { const z = line([[0, 0], [1.48, 0], [1.55, .10], [1.60, .24], [1.70, .425], [1.80, .517], [1.90, .517], [2.0, .47], [2.1, .45], [2.4, .46]]); return (o, t, b) => b.go(o, 0, 0, -z(t)); })());
export default {
  // he hangs a little on his staff, the brow already at the next page
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(9, { root: [-.11, -.01, .03], hips: [0, -7, -8], spine: [-1, 2, 5], chest: [-3, 9, 9], neck: [-5, 0, 0], head: [-9, -5, -8], kL: [.03, 0, .02] }, { root: [-.05, 0, .01], hips: [0, -4, -5], chest: [0, 6, 5], head: [-4, 9, -2] }),
  stance: ST,
  runPose: { aR: [.50, -.84, -.10], fR: [.20, -.34, .92], hR: [.24, .50, -.83], aL: [.34, -.80, .40], fL: [-.20, .24, .95] },
  // the staff walks too: it is set down beside the left heel, he goes past it, and it is fetched along behind the right one
  gait: { step: 1.0, carry: { L: [4, 6], R: [13, 5], turn: [13, 8], hand: 1.5, late: .02, nod: [1.5, 1] }, walk: 1.9, lean: 5, runLean: 16, twist: .6, bob: 1.1, weave: .07, armSwing: .05, crouch: .03 },
  moves: { idle: ['magic/idle'], track: { walk: .13 }, walk: { f: 'great/walk', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.7, .3, 0], spine: [.7, .6, .2], chest: [.7, .7, .3], neck: [.7, .9, .9], head: [.4, .9, .9], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.9, .9, .8] }, rest: .7 },
  clips: {
    // the staff goes level under the arm, and he leans his whole age behind it: the back foot, the hip, the shoulder, and last the star
    swing1: wi(.58, [[.11, 'whoosh'], [.225, 'cast']], [ SET,
      [.09, { hips: [0, -14, 0], spine: [0, -6, 0], root: [-.04, -.07, -.12], kL: [0, .0, .06], aR: [.66, -.64, -.16], fR: [.30, -.10, .95], hR: [.06, .62, .78], aL: [.40, -.60, .69], fL: [.10, .14, .98] }],
      [.14, { hips: [0, -17, 0], spine: [0, -10, 0], chest: [-2, -21, 0], eye: [0, 14, 0], root: [-.05, -.08, -.15], kR: O3, aR: [.62, -.52, -.58], fR: [.24, .04, .97], hR: [.06, .18, .98], aL: [.30, -.50, .80], fL: [.0, .20, .98], hL: PAGE }],
      [.19, { hips: [4, 2, 0], spine: [2, -4, 0], chest: [2, -10, 0], root: [0, -.12, .06], kL: [.02, .03, .26], aR: [.56, -.70, .30], fR: [.14, .02, .99], hR: [.04, .10, .99], aL: [.50, -.70, .50] }, 's'],
      [.23, { hips: [6, 16, 0], spine: [4, 8, 0], chest: [8, 16, 0], root: [.02, -.16, .20], kL: [.02, 0, .32], kR: [0, .03, -.08], aR: [.30, -.22, .93], fR: [.06, .0, .99], hR: [.02, .06, .99], aL: [.70, -.70, -.14], fL: [.30, .10, .95] }, 'l'],
      [.33, { hips: [6, 20, 0], spine: [6, 10, 0], chest: [10, 22, 0], root: [.02, -.18, .23], aR: [.24, -.16, .96], fR: [.02, .02, .99], hR: [.0, .0, 1], aL: [.76, -.62, -.18] }, 'o'],
      [.45, { hips: [2, 6, 0], spine: [2, 2, 0], chest: [4, 6, 0], root: [0, -.07, .08], kL: [.01, .0, .12], kR: O3, aR: [.46, -.66, .60], fR: [.14, -.20, .97], hR: [.04, .66, .75], aL: [.70, -.70, .10], fL: [.44, -.10, .89] }]], { steps: [[.11, .225, 'L', .07], [.36, .48, 'L', .05, 0, 'home']] }),
    // he hangs on the staff with one hand, steps in with the left foot, and the open book goes across them with the whole hip behind it
    swing2: wi(.58, [[.10, 'whoosh'], [.215, 'cast']], [ SET,
      [.09, { hips: [2, -20, 0], spine: [3, -8, 0], root: [-.06, -.08, -.07], aL: [.20, -.76, .62], fL: [-.40, .0, .92], aR: [.70, -.66, .28], fR: [.40, -.40, .82], hR: [.20, .97, .10] }],
      [.14, { hips: [2, -25, 0], spine: [4, -12, 0], chest: [6, -25, 4], eye: [0, 14, 0], root: [-.07, -.09, -.08], kL: [0, .08, .04], kR: O3, aL: [-.20, -.66, .72], fL: [-.84, .06, .54], hL: [-.4, .5, .7] }],
      [.18, { hips: [4, -4, 0], spine: [2, -2, 0], chest: [4, -4, 0], root: [0, -.12, .10], kL: [.03, .06, .30], aL: [.24, -.40, .88], fL: [-.20, .14, .97], hL: [0, .5, .8] }, 's'],
      [.22, { hips: [4, 22, 0], spine: [2, 10, 0], chest: [2, 20, -4], root: [.05, -.17, .26], kL: [.05, 0, .42], kR: [.0, .06, .02], aL: [.66, -.12, .74], fL: [.56, .14, .82], hL: [.3, .6, .7], aR: [.66, -.70, .10], fR: [.40, -.50, .77], hR: [.24, .97, -.06] }, 'l'],
      [.33, { hips: [4, 32, 0], spine: [2, 14, 0], chest: [0, 30, -8], root: [.07, -.18, .29], kR: [.02, 0, .10], aL: [.94, .02, .30], fL: [.86, .24, .44], hL: [.4, .6, .6], aR: [.60, -.76, .10], hR: [.28, .95, -.10] }, 'o'],
      [.46, { hips: [0, 8, 0], spine: [2, 4, 0], chest: [2, 10, -2], root: [.02, -.07, .12], kL: [.03, .05, .18], kR: [.01, 0, .10], aL: [.80, -.58, .12], fL: [.56, -.06, .82], hL: PAGE, aR: [.56, -.80, .22], hR: [.12, .99, .02] }]]),
    // the staff up as high as he can reach, and down on its foot: the floor hears it, and his knees do
    swing3: wi(.82, [[.18, 'whoosh'], [.325, 'cast']], [ SET,
      [.12, { hips: [-1, -5, 0], spine: [-4, -4, 0], root: [-.02, .01, -.04], aR: [.68, -.10, .72], fR: [.38, .50, .78], hR: [.28, .96, .04] }],
      [.215, { hips: [-2, -6, 0], spine: [-8, -6, 0], chest: [-12, -10, 0], eye: [4, 0, 0], root: [-.02, .05, -.05], kL: [0, .03, .02], kR: [0, .04, 0], aR: [.66, .62, .42], fR: [.30, .90, .30], hR: [.40, .91, -.10], aL: [.56, -.62, .54], fL: [.10, .30, .95], hL: PAGE }],
      [.28, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], eye: [16, 0, 0], root: [0, -.10, .04], kL: [.02, 0, .10], aR: [.52, .10, .85], fR: [.18, .20, .96], hR: [.22, .97, .02] }, 'l'],
      [.33, { hips: [2, 6, 0], spine: [6, 4, 0], chest: [8, 10, 0], eye: [6, 0, 0], root: [0, -.33, .06], kL: [.03, 0, .18], kR: [.02, .03, -.12], aR: [.40, -.64, .66], fR: [.10, -.70, .71], hR: [.02, .99, .08], aL: [.84, -.10, .54], fL: [.50, .50, .70], hL: [.2, .5, .8] }, 'l'],
      [.46, { hips: [4, 8, 0], spine: [7, 4, 0], chest: [10, 12, 0], eye: [4, 0, 0], root: [0, -.38, .06], aR: [.44, -.54, .72], hR: [.03, .99, .14], aL: [.88, .06, .48], fL: [.50, .60, .62] }, 'o'],
      [.62, { hips: [2, 2, 0], spine: [6, 0, 0], chest: [8, 2, 0], eye: [6, 0, 0], root: [0, -.12, .05], kL: [.02, .03, .10], kR: [0, .0, -.04], aR: [.48, -.74, .46], fR: [.16, -.50, .85], hR: [.05, .99, .10], aL: [.66, -.64, .40], fL: [.40, .06, .91] }]]),
    // he lands a fish: the star is dipped in front of their feet, and what is under them comes up with it, over his shoulder, until his old back is bent the wrong way. None of the other three goes up. The recording is a man with a rod; the book stays at his ribs
    swing4: act('wizard/attack-haul-up', [[0, .24], [.14, .33], [.27, .47], [.42, .80], [.58, 1.10], [.90, 1.52]], [[.14, 'whoosh'], [.27, 'cast']], { fade: .09, home: .72, out: .32, steps: [[.14, .27, 'L', .07], [.50, .64, 'L', .05, 0, 'home']], keys: [[0, { ...FEET, ...HOME }],
      [.15, { ...FEET, aR: [.43, -.56, .71], fR: [.10, -.21, .97], hR: [.02, -.21, .98], aL: [.43, -.90, .04], fL: [.08, .21, .97], hL: [.1, .68, .73] }],
      [.27, { kL: [.02, 0, .34], aR: [.22, -.21, .95], fR: [-.07, .23, .97], hR: [-.11, .25, .96], aL: [.35, -.85, -.39], fL: [.05, -.18, .98] }, 'l'],
      [.34, { aR: [.15, .03, .99], fR: [-.06, .46, .89], hR: [-.04, .68, .73], aL: [.48, -.67, -.56], fL: [.43, -.29, .85] }, 'l'],
      [.42, { aR: [.21, .05, .98], fR: [.05, .56, .82], hR: [.39, .83, .40], aL: [.53, -.47, -.70], fL: [.66, -.29, .70] }, 'l'],
      [.53, { kL: [.02, 0, .34], aR: [.34, -.15, .93], fR: [.06, .35, .94], hR: [.85, .49, .21], aL: [.66, -.31, -.68], fL: [.79, -.23, .57] }, 'o'],
      [.64, { ...FEET, aR: [.39, -.24, .89], fR: [.08, .28, .96], hR: [.89, .42, .19], aL: [.68, -.42, -.60], fL: [.76, -.31, .58] }],
      [.80, HOME]] }),
    // the star is led once round over his head, left, behind, right, before it is let go at them
    cast: wi(.74, [[.14, 'whoosh'], [.31, 'cast']], [
      [.11, { hips: [0, 10, 0], spine: [0, 8, 0], chest: [0, 16, -4], root: [.02, -.05, -.04], kL: O3, kR: O3, eye: [-6, 0, 0], aR: [.20, -.14, .97], fR: [-.40, .44, .80], hR: [-.52, .84, .14], aL: [.60, -.72, .34], fL: [.30, .0, .95], hL: PAGE }],
      [.18, { hips: [-2, -4, 0], spine: [-6, -4, 0], chest: [-8, -8, 0], root: [-.02, -.01, -.09], kL: [0, .04, .04], aR: [.46, .30, .84], fR: [.0, .92, .40], hR: [-.02, .84, -.54] }, 'l'],
      [.25, { hips: [-2, -14, 0], spine: [-4, -10, 0], chest: [-6, -20, 6], root: [-.04, -.02, -.10], kL: [.01, .05, .14], aR: [.76, .20, .62], fR: [.40, .84, .36], hR: [.58, .80, -.16], aL: [.50, -.60, .62], fL: [.20, .16, .97] }, 'l'],
      [.32, { hips: [4, 2, 0], spine: [2, 2, 0], chest: [4, 4, 0], root: [.01, -.13, .15], kL: [.02, 0, .26], kR: [0, .02, -.06], aR: [.56, .56, .61], fR: [.26, .86, .44], hR: [.10, .99, .10], aL: [.50, -.10, .86], fL: [.20, .30, .93], hL: [0, .8, .6] }, 's'],
      [.44, { hips: [4, 2, 0], spine: [2, 2, 0], chest: [6, 4, 0], root: [.02, -.16, .19], aR: [.54, .62, .57], fR: [.24, .90, .36], hR: [.10, .99, .06], aL: [.46, .02, .89], fL: [.16, .40, .90] }, 'o'],
      [.58, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [4, 6, 0], root: [0, -.07, .08], kL: [.01, .05, .16], kR: O3, aR: [.44, -.54, .72], fR: [.14, -.20, .97], hR: [.05, .86, .50], aL: [.70, -.72, .0], fL: [.46, -.10, .88] }]]),
    // the star is laid back over the shoulder like the tip of a fishing rod and cast at them with the wrist: the elbow first, then the wood, last the star; and it whips on, down to his left knee, and the book goes behind the hip after it
    throw: wi(.58, [[.10, 'whoosh'], [.22, 'throw']], [
      [.12, { hips: [-2, -16, 0], spine: [-4, -10, 0], chest: [-6, -22, 0], root: [-.04, -.05, -.14], kL: [0, .05, .04], kR: O3, aR: [.80, .16, .20], fR: [.44, .80, .20], hR: [.40, .56, -.72], aL: [.40, -.50, .77], fL: [.10, .16, .98], hL: PAGE }],
      [.175, { hips: [2, -2, 0], spine: [0, -4, 0], chest: [0, -6, 0], root: [0, -.09, .04], kL: [.02, .03, .22], aR: [.66, .10, .72], fR: [.26, .70, .66], hR: [.24, .88, .04], aL: [.60, -.66, .40] }, 's'],
      [.225, { hips: [6, 6, 0], spine: [4, 4, 0], chest: [8, 10, 0], root: [.01, -.13, .14], kL: [.02, 0, .27], kR: [0, .04, -.06], aR: [.46, .26, .85], fR: [.10, .44, .89], hR: [.10, .56, .82], aL: [.80, -.52, -.24], fL: [.60, .10, .79] }, 'l'],
      [.32, { hips: [10, 22, 0], spine: [10, 12, 0], chest: [14, 32, -4], eye: [4, 0, 0], root: [.03, -.26, .16], kL: [.03, 0, .30], kR: [.02, .07, -.12], aR: [.06, -.56, .82], fR: [-.34, -.60, .72], hR: [-.60, -.66, .46], aL: [.76, -.40, -.52], fL: [.50, -.10, -.40] }, 'o'],
      [.45, { hips: [2, 4, 0], spine: [2, 4, 0], chest: [4, 6, 0], root: [0, -.06, .07], kL: [.01, .05, .14], kR: O3, aR: [.50, -.66, .56], fR: [.18, -.20, .96], hR: [.12, .74, .66], aL: [.72, -.70, .0], fL: [.48, -.06, .87] }]]),
    // the staff is thrown across before him from hip to hip, level with the breast and well away from the beard, so that he looks over it, both feet set, the book pressed to the ribs behind it
    // something falls on him: he does what old men do in the rain: the open book over his head like a roof, the neck drawn in, the staff straight up beside him, and he waits until it is over
    guard2: act('wizard/block-book-roof', [[0, .05], [.13, .40], [.42, 1.0], [.60, 2.30]], [], { fade: .08, home: .46, out: .24, keys: [[0, { ...FEET, ...HOME, root: O3, chest: O3, head: O3 }],
      [.12, { ...FEET, aR: [.64, -.75, -.16], fR: [.72, -.56, .41], hR: [.08, .99, .07], aL: [.53, .59, .61], fL: [-.39, .79, -.46], hL: [-.66, .34, -.67], root: [0, .02, 0], chest: O3, head: O3 }],
      // and what falls on it is heavy: the elbow gives, the knees give, and he puts the roof back where it was
      [.17, { aL: [.56, .30, .77], fL: [-.62, .70, -.34], root: [-.02, -.12, -.02], chest: [5, 0, 5], head: [4, 0, 6] }, 'l'],
      [.21, { aL: [.55, .26, .79], fL: [-.64, .69, -.34], root: [-.02, -.15, -.02], chest: [6, 0, 6] }, 'o'],
      [.38, { aR: [.63, -.74, -.22], fR: [.75, -.55, .37], hR: [.07, .99, .07], aL: [.51, .61, .60], fL: [-.35, .78, -.52], hL: [-.61, .35, -.71], root: [0, .0, 0], chest: [0, 0, 0], head: O3 }],
      [.58, HOME]] }),
    guard: wi(.50, [], [
      [.09, { hips: [2, 10, 0], spine: [2, 6, 0], chest: [2, 10, 0], root: [0, -.13, -.13], kL: [.02, 0, .04], kR: [.02, 0, -.18], aR: [.44, -.24, .87], fR: [-.06, .0, .99], hR: [-.82, .34, .46], aL: [.44, -.88, -.14], fL: [-.10, .10, .99], hL: [0, .8, .6] }, 'o'],
      [.20, { hips: [0, 14, 0], spine: [0, 8, 0], chest: [0, 14, 0], eye: [2, 0, 0], root: [0, -.20, -.20], aR: [.40, -.30, .87], fR: [-.10, .0, .99], hR: [-.88, .20, .44], aL: [.36, -.92, -.14], fL: [-.24, .10, .96] }, 'o'],
      [.33, { hips: [2, 4, 0], spine: [2, 2, 0], chest: [2, 4, 0], root: [0, -.12, -.10], kR: [.01, .03, -.10], aR: [.48, -.50, .72], fR: [.0, -.30, .95], hR: [-.30, .94, .16], aL: [.60, -.78, .0], fL: [.24, -.06, .97] }]]),
    // full on the shoulder that has the book: he swings round his staff like a gate round its post, one foot goes a long step back, and the star, which knows nothing of it yet, first comes nearer to them and then swings out after him; he stays there a moment, hanging on the wood, and looks who it was
    hurt: wi(.58, [], [
      [.07, { hips: [-6, 10, 4], spine: [-8, 10, 4], chest: [-12, 22, 6], neck: [-4, -10, 0], head: [-8, -16, 0], root: [.05, -.05, -.16], kL: O3, kR: [0, .05, -.12], aR: [.40, -.24, .88], fR: [.20, -.06, .98], hR: [.10, .84, .53], aL: [.94, -.16, .30], fL: [.80, .30, .52], hL: [.3, .7, .6] }, 'o'],
      [.19, { hips: [4, 16, 2], spine: [2, 12, 2], chest: [4, 26, 4], neck: [-10, -12, 0], head: [-14, -22, 4], root: [.04, -.27, -.28], kR: [.02, 0, -.42], aR: [.54, -.16, .83], fR: [.36, -.10, .93], hR: [.44, .88, -.16], aL: [.90, -.42, -.06], fL: [.76, .0, .65] }],
      [.29, { hips: [5, 14, 2], chest: [6, 23, 4], root: [.04, -.29, -.27], hR: [.36, .92, -.14] }],
      [.43, { hips: [2, 4, 0], spine: [4, 2, 0], chest: [4, 6, 0], neck: [-4, -2, 0], head: [-6, -4, 2], root: [0, -.13, -.14], kR: [0, .05, -.18], aR: [.54, -.60, .59], fR: [.24, -.50, .83], hR: [.08, .99, -.04], aL: [.70, -.70, .08], fL: [.46, -.10, .88], hL: PAGE }]]),
    // dizzy: he does not fall, he goes round. The foot of the staff keeps to its place and all the rest of him swims once round it, the nose up, the star always on the other side of where he is; and one boot has to be set over to catch him
    hurt4: act('wizard/impact-round-the-staff', [[0, 1.15], [.60, 2.30]], [], { fade: .07, home: .50, out: .24, parts: [SWIM], steps: [[.22, .33, 'R', .07], [.46, .58, 'R', .05, 0, 'home']], keys: [[0, { ...FEET, ...reel(0, 0) }],
      [.08, { ...FEET, ...reel(0, 1), aR: [.48, -.39, .78], fR: [.22, -.19, .96], hR: [.05, .97, .22], aL: [.85, -.50, .14], fL: [.61, .18, .77] }],
      [.145, { ...reel(.17, 1), aR: [.53, -.35, .77], fR: [.34, -.15, .93], hR: [.27, .96, .05], aL: [.89, -.37, .28], fL: [.59, .33, .74] }, 'l'],
      [.21, { ...reel(.33, 1), kR: ST.kR, aR: [.54, -.31, .78], fR: [.35, -.10, .93], hR: [.26, .93, -.27], aL: [.81, -.30, .49], fL: [.58, .37, .73] }, 'l'],
      [.275, { ...reel(.5, 1), kR: [.14, 0, .04], aR: [.51, -.26, .82], fR: [.26, -.04, .97], hR: [.03, .89, -.46], aL: [.73, -.34, .60], fL: [.58, .30, .76] }, 'l'],
      [.34, { ...reel(.67, 1), aR: [.48, -.20, .85], fR: [.15, .03, .99], hR: [-.20, .90, -.39], aL: [.71, -.42, .56], fL: [.57, .22, .79] }, 'l'],
      [.405, { ...reel(.83, .9), aR: [.49, -.16, .85], fR: [.16, .09, .98], hR: [-.19, .97, -.18], aL: [.76, -.48, .44], fL: [.56, .27, .78] }, 'l'],
      [.47, { ...reel(1, .6), kR: [.14, 0, .04], aR: [.54, -.11, .83], fR: [.29, .14, .95], hR: [.05, .99, -.13], aL: [.83, -.42, .36], fL: [.56, .43, .71] }, 'l'],
      [.60, { ...HOME, kR: ST.kR, hips: O3, spine: O3, chest: O3, neck: O3, head: O3 }]] }),
    // in the belly, and it goes into the knee: the breath leaves him, the right knee folds under him, the book goes to where it hurts, and he hangs from his own staff by one hand, higher and higher up on it, until the leg is there again
    hurt2: wi(.60, [], [
      [.07, { hips: [16, 4, 4], spine: [8, 4, 4], chest: [6, 6, 6], neck: [-6, -2, 0], head: [-14, -4, -4], root: [.0, -.12, -.22], kL: O3, kR: [.02, .0, -.14], aR: [.56, -.30, .77], fR: [.40, -.10, .91], hR: [.26, .95, -.16], aL: [.50, -.84, .20], fL: [-.40, -.10, .91], hL: [0, .7, .6] }, 'o'],
      [.19, { hips: [14, 6, 7], spine: [6, 4, 6], chest: [4, 6, 8], neck: [-8, -2, -4], head: [-18, -4, -8], root: [-.06, -.44, -.14], kL: [.02, 0, .10], kR: [.04, .04, -.30], aR: [.52, .26, .81], fR: [.36, .40, .84], hR: [.14, .99, .04], aL: [.36, -.92, .14], fL: [-.56, .02, .83], hL: [0, .8, .5] }],
      [.27, { hips: [13, 6, 7], root: [-.06, -.47, -.12], aR: [.52, .32, .79], fR: [.36, .46, .81] }],
      [.42, { hips: [4, 2, 2], spine: [3, 2, 2], chest: [4, 2, 2], neck: [-4, 0, 0], head: [-8, 0, -2], root: [-.01, -.14, -.06], kL: [.01, 0, .05], kR: [.02, .05, -.12], aR: [.56, -.40, .73], fR: [.28, -.20, .94], hR: [.08, .99, .02], aL: [.60, -.79, .10], fL: [.10, -.10, .98], hL: PAGE }]], { soles: [[.14, .32, 'R', 48]] }),
    // from behind: he is thrown forward a step, catches himself on the front knee and the staff, and looks round over the shoulder
    hurtB: wi(.58, [], [
      [.06, { hips: [-6, 0, 0], spine: [-12, 0, 0], chest: [-20, 0, 0], neck: [-12, 0, 0], head: [-12, 0, 0], root: [-.02, -.02, .15], kL: [0, .06, .16], kR: O3, aR: [.60, -.76, -.10], fR: [.40, -.60, .69], hR: [.06, .97, .24], aL: [.86, -.40, -.26], fL: [.76, .10, .64], hL: [.3, .7, .6] }, 'o'],
      [.17, { hips: [6, -4, 2], spine: [6, -2, 2], chest: [8, -4, 2], neck: [-16, -2, 0], head: [-20, 0, 4], root: [-.04, -.28, .22], kL: [.01, 0, .36], kR: [0, .06, .02], aR: [.50, -.50, .70], fR: [.24, -.60, .76], hR: [.05, .99, -.06], aL: [.66, -.60, .44], fL: [.30, -.10, .95] }],
      [.24, { hips: [6, -5, 2], chest: [7, -6, 2], root: [-.04, -.28, .21], neck: [-14, -4, 0], head: [-18, -4, 4] }],
      [.39, { hips: [2, -10, 0], spine: [3, -6, 0], chest: [4, -10, 0], neck: [-6, -10, 0], head: [-10, -20, 0], root: [-.03, -.11, .10], kL: [.01, .05, .20], kR: O3, aR: [.52, -.76, .38], fR: [.20, -.62, .76], hR: [.06, .99, .04], aL: [.70, -.70, .10], fL: [.44, -.16, .88], hL: PAGE }]]),
    hurtL: wi(.56, [], [
      [.06, { hips: [2, -8, 8], spine: [2, -8, 10], chest: [4, -14, 14], neck: [-8, 6, -10], head: [-12, 10, -10], root: [-.13, -.08, -.04], kL: [0, .04, -.02], kR: [.12, .05, -.02], aR: [.56, -.74, .36], fR: [.30, -.60, .74], hR: [.18, .98, .06], aL: [.80, -.30, .52], fL: [.50, .30, .81], hL: [.1, .8, .5] }, 'o'],
      [.17, { hips: [2, -5, 8], spine: [2, -3, 10], chest: [2, -6, 14], neck: [-12, 4, -4], head: [-18, 8, -4], root: [-.19, -.20, -.04], kR: [.20, 0, -.02], aR: [.50, -.84, .20], fR: [.36, -.62, .70], hR: [.22, .97, .10], aL: [.76, -.46, .46], fL: [.40, .06, .92] }, 'o'],
      [.24, { chest: [3, -5, 13], root: [-.19, -.21, -.04] }],
      [.38, { hips: [2, -2, 4], spine: [2, -1, 4], chest: [3, -3, 6], neck: [-4, 0, 2], head: [-6, 2, 4], root: [-.09, -.09, -.02], kR: [.09, .05, 0], aR: [.54, -.80, .28], fR: [.24, -.60, .76], hR: [.12, .99, .06], aL: [.70, -.66, .28], fL: [.44, -.10, .89], hL: PAGE }]]),
    hurtR: wi(.56, [], [
      [.06, { hips: [2, 14, -8], spine: [2, 10, -10], chest: [4, 18, -12], neck: [0, -8, 14], head: [-2, -14, 12], root: [.13, -.06, -.05], kR: [0, .05, 0], kL: [.10, .05, .02], aR: [.20, -.86, .46], fR: [-.10, -.30, .95], hR: [.24, .94, -.24], aL: [.90, -.30, .30], fL: [.74, .36, .57], hL: [.2, .8, .6] }, 'o'],
      // it was the arm with the staff: the elbow is driven into his ribs, the star falls away behind him, and the book flies out on the other side to keep him up
      [.17, { hips: [2, 16, -8], spine: [1, 10, -10], chest: [1, 16, -12], neck: [-12, -2, 2], head: [-20, -4, 0], root: [.20, -.26, -.05], kL: [.22, 0, .04], aR: [.16, -.90, .40], fR: [-.06, -.36, .93], hR: [.62, .66, -.42], aL: [.96, -.10, .16], fL: [.84, .30, .44] }, 'o'],
      [.24, { chest: [2, 15, -11], root: [.20, -.28, -.05], hR: [.56, .73, -.38] }],
      [.38, { hips: [2, 6, -4], spine: [2, 4, -4], chest: [3, 8, -4], neck: [-4, 0, -2], head: [-6, 2, -4], root: [.07, -.09, -.02], kL: [.08, .05, .02], aR: [.48, -.76, .44], fR: [.16, -.50, .85], hR: [.10, .99, .04], aL: [.60, -.80, .0], fL: [.26, -.10, .96], hL: PAGE }]]),
    // he drinks words: the open book is brought up to his mouth, he breathes the page in with his head going back, and has to swallow
    drink: wi(.96, [[.38, 'cast']], [
      [.16, { hips: [2, 4, 0], spine: [4, 4, 0], chest: [10, 8, 0], eye: [30, 12, 0], root: [0, -.06, -.02], aL: [.50, -.62, .60], fL: [-.36, .30, .88], hL: [-.2, .6, .8] }],
      [.36, { hips: [-2, 6, 0], spine: [-6, 4, 0], chest: [-10, 10, 0], eye: [-16, 10, 0], root: [0, .02, -.05], kR: [0, .0, -.04], aL: [.56, -.16, .81], fL: [-.50, .66, .56], hL: [-.3, .8, .4], aR: [.60, -.76, .10], fR: [.24, -.50, .83], hR: [.10, .99, .0] }],
      [.60, { hips: [-2, 6, 0], spine: [-10, 4, 0], chest: [-14, 12, 0], eye: [-30, 10, 0], root: [0, .03, -.06], aL: [.58, -.04, .81], fL: [-.54, .70, .46], hL: [-.4, .8, .3] }],
      [.76, { hips: [2, -2, 0], spine: [6, 0, 0], chest: [12, 0, 0], eye: [22, 0, 0], root: [0, -.05, .01], aL: [.64, -.72, .26], fL: [.20, -.06, .97], hL: PAGE }]], { out: .2 }),
    // bent double he takes a breath, and then he is as tall as he used to be: staff and book flung wide, beard up
    roar: wi(1.05, [[.22, 'roar'], [.30, 'cast']], [
      [.18, { hips: [6, -4, 0], spine: [10, 0, 0], chest: [22, -4, 0], eye: [36, 0, 0], root: [0, -.18, -.06], kL: [.02, 0, .04], kR: [.02, 0, -.04], aR: [.36, -.74, .56], fR: [-.10, -.40, .91], hR: [-.10, .99, .06], aL: [.40, -.84, .36], fL: [-.50, .10, .86], hL: [-.2, .8, .5] }],
      [.30, { hips: [-4, 0, 0], spine: [-8, 0, 0], chest: [-16, 0, 0], neck: [-6, 0, 0], head: [-14, 0, 0], root: [0, .03, .06], kL: [.05, 0, .10], kR: [.08, 0, -.04], aR: [.86, .14, .48], fR: [.60, .56, .57], hR: [.10, .99, .04], aL: [.90, .10, .42], fL: [.70, .50, .50], hL: [.4, .7, .5] }, 's'],
      [.54, { hips: [-4, 2, 0], spine: [-10, 2, 0], chest: [-20, 4, 0], neck: [-6, 0, 0], head: [-16, 8, 4], root: [.01, .05, .07], aR: [.90, .24, .36], fR: [.56, .70, .44], hR: [.16, .98, -.02], aL: [.94, .20, .28], fL: [.66, .60, .45] }],
      [.80, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: [2, 0, 0], head: [-4, -4, 0], root: [0, -.05, .03], kL: [.02, .03, .06], kR: [.02, .03, -.02], aR: [.70, -.50, .50], fR: [.36, -.20, .91], hR: [.10, .99, .04], aL: [.80, -.52, .26], fL: [.56, .06, .82], hL: PAGE }]]),
    // the star is dipped to the floor like a hook into a well, and what hangs on it is hauled up over his head with all his back
    raise: wi(.94, [[.16, 'whoosh'], [.38, 'cast']], [
      [.19, { hips: [8, 6, 0], spine: [12, 4, 0], chest: [20, 10, 0], eye: [38, 0, 0], root: [0, -.24, .06], kL: [.02, 0, .16], kR: [.01, .0, -.06], aR: [.44, -.60, .66], fR: [.12, -.30, .95], hR: [.06, -.50, .86], aL: [.80, -.50, -.30], fL: [.50, .20, .84], hL: PAGE }],
      [.29, { hips: [0, -2, 0], spine: [2, -2, 0], chest: [2, -4, 0], eye: [12, 0, 0], root: [-.01, -.08, .0], kL: [.02, 0, .18], aR: [.46, -.10, .88], fR: [.14, .30, .94], hR: [.06, .30, .95] }, 'l'],
      [.39, { hips: [-6, -10, 0], spine: [-12, -6, 0], chest: [-16, -12, 0], eye: [-14, 0, 0], root: [-.03, .03, -.10], kL: [.02, .02, .18], aR: [.36, .74, .56], fR: [.08, .84, .53], hR: [.02, .96, .26], aL: [.70, -.62, .34], fL: [.40, .20, .89] }, 'o'],
      [.62, { hips: [-6, -14, 0], spine: [-14, -8, 0], chest: [-20, -16, 0], eye: [-20, 0, 0], root: [-.04, .04, -.12], aR: [.34, .84, .42], fR: [.06, .94, .33], hR: [.0, .99, -.02], aL: [.70, -.56, .44] }],
      [.78, { hips: [0, -6, 0], spine: [-2, -4, 0], chest: [-2, -4, 0], eye: [0, 0, 0], root: [-.02, -.04, -.04], kL: [.02, .04, .08], aR: [.48, -.20, .85], fR: [.16, .10, .98], hR: [.05, .99, .02], aL: [.70, -.68, .20] }]]),
    // round over his head like an axe on a long handle, the star goes into the floor and he goes down on the knee behind it
    slam: wi(.96, [[.18, 'whoosh'], [.36, 'hit']], [
      [.12, { hips: [0, -14, 0], spine: [0, -10, 0], chest: [0, -18, 0], root: [-.04, -.05, -.08], kL: [0, .04, .04], kR: O3, aR: [.80, -.20, .30], fR: [.40, .50, .77], hR: [.40, .80, -.44], aL: [.50, -.60, .62], fL: [.10, .20, .97], hL: PAGE }],
      [.24, { hips: [-4, -8, 0], spine: [-10, -6, 0], chest: [-14, -12, 0], eye: [6, 0, 0], root: [-.01, .02, -.02], kL: [.01, .10, .22], aR: [.42, .80, .42], fR: [.10, .94, .32], hR: [.10, .50, -.86], aL: [.70, -.30, .65], fL: [.40, .30, .87] }],
      [.31, { hips: [4, 4, 0], spine: [6, 2, 0], chest: [8, 4, 0], eye: [20, 0, 0], root: [0, -.16, .12], kL: [.02, .02, .36], kR: [.01, .04, -.08], aR: [.38, .30, .87], fR: [.06, .40, .91], hR: [.04, .70, .71], aL: [.86, -.20, .20] }, 'l'],
      [.365, { hips: [10, 10, 0], spine: [14, 6, 0], chest: [20, 14, 0], eye: [34, 0, 0], root: [0, -.40, .16], kL: [.03, 0, .40], kR: [.02, .08, -.26], aR: [.50, -.52, .69], fR: [.10, -.30, .95], hR: [-.36, -.25, .90], aL: [.94, .10, -.10], fL: [.70, .50, .50], hL: [.3, .7, .6] }, 'l'],
      [.56, { hips: [10, 14, 0], spine: [16, 8, 0], chest: [24, 18, 0], eye: [40, 0, 0], root: [0, -.44, .17], aR: [.48, -.56, .67], hR: [-.36, -.29, .89], aL: [.94, .20, -.14] }, 'o'],
      [.76, { hips: [4, 2, 0], spine: [6, 2, 0], chest: [10, 4, 0], eye: [16, 0, 0], root: [0, -.18, .08], kL: [.02, .04, .20], kR: [.01, .05, -.12], aR: [.46, -.62, .63], fR: [.14, -.30, .94], hR: [.04, .60, .80], aL: [.74, -.62, .20], fL: [.44, .06, .90], hL: PAGE }]]),
    // he puts the staff between himself and them, aslant, star up on the right and foot down on the left below the book, and shoves with both arms and one long step
    push: wi(.62, [[.09, 'whoosh'], [.21, 'cast']], [
      [.12, { hips: [0, 8, 0], spine: [2, 4, 0], chest: [4, 10, 0], root: [0, -.12, -.14], kL: [.01, .04, .02], kR: O3, aR: [.60, -.66, .10], fR: [.0, .30, .95], hR: [.62, .76, .16], aL: [.60, -.74, -.10], fL: [-.06, .40, .91], hL: [0, .9, .4] }],
      [.175, { hips: [4, 4, 0], spine: [2, 2, 0], chest: [4, 4, 0], root: [0, -.13, .06], kL: [.02, .03, .24], aR: [.46, -.40, .79], fR: [.06, .16, .98], hR: [.70, .70, .10], aL: [.46, -.34, .82], fL: [.06, .36, .93] }, 'l'],
      [.22, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [4, 0, 0], root: [0, -.16, .21], kL: [.02, 0, .32], kR: [0, .03, -.08], aR: [.32, -.12, .94], fR: [.08, .02, .99], hR: [.74, .66, .10], aL: [.34, .0, .94], fL: [.10, .20, .97], hL: [0, .98, .2] }, 'l'],
      [.35, { hips: [10, -2, 0], spine: [6, 0, 0], chest: [6, -4, 0], root: [0, -.18, .24], aR: [.28, -.06, .96], fR: [.08, .06, .99], hR: [.76, .64, .06], aL: [.30, .10, .95] }, 'o'],
      [.49, { hips: [4, -2, 0], spine: [2, 0, 0], chest: [4, -2, 0], root: [0, -.07, .08], kL: [.01, .05, .14], kR: O3, aR: [.48, -.60, .64], fR: [.16, -.26, .95], hR: [.34, .93, .12], aL: [.56, -.66, .50], fL: [.34, .0, .94], hL: PAGE }]]),
    // one knee, slowly, down along the wood; the brow is laid against it, and the lips move
    pray: wi(2.5, [[1.0, 'cast']], [
      [.50, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, -4, 0], eye: [20, 0, 0], root: [0, -.30, .02], kL: [.02, 0, .22], kR: [.02, .08, -.24], aR: [.34, -.06, .94], fR: [.10, .20, .97], hR: [.02, .99, .02], aL: [.56, -.82, .10], fL: [.10, -.10, .99], hL: PAGE }],
      [1.0, { hips: [4, -4, 0], spine: [8, -4, 0], chest: [14, -10, 0], neck: [6, -6, 0], head: [18, -10, 6], root: [0, -.50, .02], kL: [.03, 0, .30], kR: [.02, .08, -.34], aR: [.20, .10, .97], fR: [-.16, .40, .90], hR: [.02, .99, .04], aL: [.40, -.86, .32], fL: [-.20, -.20, .96] }],
      [1.55, { hips: [6, -6, 0], spine: [10, -6, 0], chest: [18, -12, 0], neck: [8, -8, 0], head: [22, -14, 8], root: [0, -.53, .02], aL: [.36, -.88, .30], fL: [-.30, -.26, .92] }],
      [1.95, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [10, 0, 0], eye: [10, 0, 0], root: [0, -.32, .08], kL: [.02, 0, .26], kR: [.01, .07, -.20], aR: [.36, .10, .93], fR: [.10, .20, .97], hR: [.02, .99, .10], aL: [.60, -.78, .20], fL: [.20, -.10, .97] }]], { fade: .2, out: .4 }),
    // he had fallen asleep on the floor with his arms round the staff: the head first, then the hand higher up the wood, then the knees, one after the other
    wake: wi(2.9, [], [
      [0, { hips: [10, 0, 0], spine: [18, 0, 0], chest: [26, -8, 0], neck: [12, -6, 0], head: [28, -14, 10], root: [0, -.60, -.04], kL: [.04, 0, .20], kR: [.03, .08, -.26], aR: [.26, -.20, .94], fR: [-.20, .30, .93], hR: [-.06, .99, .10], aL: [.36, -.90, .24], fL: [-.40, -.30, .86], hL: PAGE }],
      [.65, { hips: [10, 0, 0], spine: [14, 0, 0], chest: [18, 4, 0], neck: [-6, 4, 0], head: [-10, 16, -4], root: [0, -.59, -.04], aR: [.26, -.10, .96] }],
      [1.10, { hips: [8, 0, 0], spine: [10, 0, 0], chest: [14, 8, 0], neck: [-6, 0, 0], head: [-14, 0, 0], root: [0, -.54, .0], aR: [.30, .56, .77], fR: [.04, .70, .71], hR: [.0, .99, .06], aL: [.50, -.86, .10], fL: [.0, -.20, .98] }],
      [1.65, { hips: [14, 0, 0], spine: [14, 0, 0], chest: [16, 0, 0], neck: [-6, 0, 0], head: [-10, 0, 0], root: [0, -.32, .08], kL: [.03, 0, .22], kR: [.02, .06, -.18], aR: [.34, .10, .93], fR: [.08, .10, .99], hR: [.02, .99, .08], aL: [.70, -.70, -.10], fL: [.30, .0, .95] }],
      [2.25, { hips: [2, 0, 0], spine: [8, 0, 0], chest: [12, 0, 0], neck: [2, 0, 0], head: [-2, -16, 0], root: [-.02, -.12, .02], kL: [.02, 0, .14], kR: [0, .03, -.08], aR: [.46, -.60, .66], fR: [.16, -.50, .85], hR: [.05, .99, .06], aL: [.70, -.70, .0], fL: [.44, -.10, .89] }]], { full: true, out: .5 }),
    // he goes down as old men do: one knee, both hands' worth of weight on the wood, a while to think about it, and over; the staff goes first, out to the right, away from him
    die: act('magic/react-death-forward', [[0, .1], [2.4, 3.5]], [[1.56, 'fall']], { parts: [LIES], hold: true, full: true, fade: .08, keys: [[1.30, { neck: O3, head: O3 }], [1.56, { neck: [0, 16, 0], head: [0, 34, 0] }],[.1, { aR: [.40, -.30, .86], fR: [.14, -.10, .98], hR: [-.02, .99, .06] }], [.60, { aR: [.34, .20, .92], fR: [.08, .30, .95], hR: [-.02, .99, .10] }], [.82, { aR: [.80, .16, .58], fR: [.70, .20, .68], hR: [.36, .92, .16] }], [1.04, { aR: [.86, .0, .50], fR: [.84, -.06, .54], hR: [.60, .74, .30] }], [1.22, { aR: [.88, -.20, .42], fR: [.88, -.30, .36], hR: [.86, .20, .46] }], [1.5, { aR: [.60, .10, .79], fR: [.40, -.10, .91] }]] }),
    // the third leg is the best of the three: he plants the staff before him and goes up it as over a ditch, knees drawn in, the book held out for balance; the star comes down before his feet do
    leap: wi(.96, [[.12, 'jump'], [.60, 'hit']], [
      [.10, { hips: [14, -10, 0], spine: [8, -4, 0], chest: [12, -10, 0], root: [-.02, -.38, .04], kL: [.03, 0, .22], kR: [.03, 0, -.22], aR: [.44, .10, .89], fR: [.16, .40, .90], hR: [.10, .97, -.22], aL: [.60, -.60, -.52], fL: [.30, -.10, .95], hL: PAGE }],
      [.24, { hips: [8, -6, 0], spine: [2, 0, 0], chest: [2, -6, 0], root: [0, .08, .04], kL: [.06, .50, .34], kR: [.06, .30, -.46], aR: [.56, -.66, .50], fR: [.24, -.60, .76], hR: [.14, .92, -.36], aL: [.92, .06, .30], fL: [.80, .34, .50], hL: [.3, .7, .6] }],
      [.40, { hips: [14, 0, 0], spine: [10, 0, 0], chest: [12, 0, 0], eye: [20, 0, 0], root: [0, .10, .02], kL: [.07, .60, .20], kR: [.07, .54, -.20], aR: [.60, .30, .74], fR: [.34, .74, .58], hR: [.24, .92, .30], aL: [.94, .20, .10], fL: [.84, .40, .36] }],
      [.54, { hips: [6, 4, 0], spine: [6, 0, 0], chest: [6, 6, 0], eye: [24, 0, 0], root: [0, .02, .04], kL: [.06, .12, .32], kR: [.07, .24, -.24], aR: [.44, .10, .89], fR: [.14, .20, .97], hR: [.08, .30, .95] }, 'l'],
      [.62, { hips: [16, 10, 0], spine: [12, 6, 0], chest: [18, 12, 0], eye: [28, 0, 0], root: [0, -.56, .10], kL: [.07, 0, .36], kR: [.07, .08, -.34], aR: [.36, -.50, .79], fR: [.08, -.30, .95], hR: [.02, -.24, .97], aL: [.94, .14, -.20], fL: [.80, .50, .30] }, 'l'],
      [.74, { hips: [16, 8, 0], spine: [12, 6, 0], chest: [16, 10, 0], eye: [18, 0, 0], root: [0, -.48, .09], aR: [.40, -.46, .79], hR: [.04, .10, .99], aL: [.90, -.10, .0] }, 'o'],
      [.86, { hips: [6, 2, 0], spine: [6, 0, 0], chest: [8, 2, 0], eye: [4, 0, 0], root: [0, -.20, .05], kL: [.03, .02, .18], kR: [.03, .04, -.14], aR: [.48, -.66, .57], fR: [.16, -.40, .90], hR: [.06, .80, .60], aL: [.72, -.68, .10], fL: [.46, .0, .89], hL: PAGE }]], { full: true }),
    // he runs away forwards: bent low, the book clutched to his breast, the staff dragged after him like a tail, three long steps of it
    dash: wi(.40, [[.02, 'whoosh']], [
      [.07, { hips: [20, -14, 0], spine: [12, -4, 0], chest: [14, -14, 0], root: [0, -.26, .16], kL: [.02, .05, .46], kR: [.03, .08, -.48], aR: [.60, -.70, -.30], fR: [.40, -.56, -.50], hR: [.44, .10, -.88], aL: [.36, -.76, .54], fL: [-.50, .30, .80], hL: [-.2, .8, .5] }, 'o'],
      [.17, { hips: [18, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], root: [0, -.18, .18], kL: [.02, .04, -.04], kR: [.02, .26, .10], aR: [.64, -.70, -.24] }],
      [.28, { hips: [20, 14, 0], spine: [12, 4, 0], chest: [14, 14, 0], root: [0, -.26, .18], kL: [.02, .10, -.46], kR: [.03, .04, .44], aR: [.60, -.72, -.34] }]], { fade: .04, full: true }),
    // he turns with the staff at the end of his arm like a boy with a bucket, the book far out on the other side; one goes up as the other goes down, and the knees change with them
    whirl: Object.assign(wi(.74, [], [
      [.01, { hips: [4, 0, 6], spine: [4, 6, 4], chest: [4, 10, 4], eye: [4, 24, 0], root: [.03, -.14, 0], kL: [.10, 0, .14], kR: [.09, .20, -.14], aR: [.94, .24, .10], fR: [.94, .30, .06], hR: [.92, .36, -.10], aL: [.90, -.40, .10], fL: [.90, -.20, .30], hL: [.4, .7, .5] }],
      [.19, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [8, 14, 0], eye: [10, 28, 0], root: [0, -.30, 0], kL: [.12, .10, .10], kR: [.12, .04, -.12], aR: [.98, -.04, .10], fR: [.98, .0, .06], hR: [.98, .04, -.12], aL: [.96, -.10, .10], fL: [.94, .10, .24] }],
      [.37, { hips: [4, 0, -6], spine: [4, 6, -4], chest: [4, 10, -4], eye: [4, 24, 0], root: [-.03, -.14, 0], kL: [.09, .22, -.10], kR: [.10, 0, .14], aR: [.92, -.36, .10], fR: [.94, -.30, .06], hR: [.95, -.24, -.12], aL: [.92, .26, .10], fL: [.88, .40, .20] }],
      [.56, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [8, 14, 0], eye: [10, 28, 0], root: [0, -.30, 0], kL: [.12, .04, -.10], kR: [.12, .10, .10], aR: [.98, -.04, .10], fR: [.98, .0, .06], hR: [.98, .04, -.12], aL: [.96, -.10, .10], fL: [.94, .10, .24] }],
      [.74, { hips: [4, 0, 6], spine: [4, 6, 4], chest: [4, 10, 4], eye: [4, 24, 0], root: [.03, -.14, 0], kL: [.10, 0, .14], kR: [.09, .20, -.14], aR: [.94, .24, .10], fR: [.94, .30, .06], hR: [.92, .36, -.10], aL: [.90, -.40, .10], fL: [.90, -.20, .30], hL: [.4, .7, .5] }]], { hold: true, fade: .12 }), { loop: true, slide: true, hold: false }),
    // the star is held out to them level with the breast and does not want to stay there: it climbs, he bends it down again, the back foot gives a little and is dug in anew
    channel: Object.assign(wi(.84, [[.10, 'cast']], [
      [.01, { hips: [8, 14, 0], spine: [6, 6, 0], chest: [6, 12, 0], root: [.01, -.20, .18], kL: [.03, 0, .36], kR: [.04, 0, -.24], aR: [.34, -.20, .92], fR: [.06, .06, .99], hR: [.02, .04, .99], aL: [.70, -.60, .40], fL: [.30, .20, .93], hL: PAGE }],
      [.21, { hips: [2, 10, 0], spine: [0, 6, 0], chest: [-2, 8, 0], root: [.0, -.16, .06], aR: [.40, .04, .91], fR: [.10, .14, .98], hR: [.02, .20, .97], aL: [.76, -.50, .40] }],
      [.42, { hips: [12, 16, 0], spine: [8, 8, 0], chest: [8, 16, 0], root: [.02, -.26, .20], aR: [.32, -.26, .91], fR: [.04, .0, .99], hR: [.0, -.06, .99], aL: [.66, -.68, .30] }],
      [.63, { hips: [6, 12, 0], spine: [2, 6, 0], chest: [2, 10, 0], root: [.0, -.20, .10], aR: [.38, -.06, .92], fR: [.08, .10, .98], hR: [.02, .12, .98], aL: [.74, -.54, .40] }],
      [.84, { hips: [8, 14, 0], spine: [6, 6, 0], chest: [6, 12, 0], root: [.01, -.20, .18], aR: [.34, -.20, .92], fR: [.06, .06, .99], hR: [.02, .04, .99], aL: [.70, -.60, .40] }]], { hold: true, fade: .14 }), { loop: true, hold: false }),
  },
  skills: {
    // he stamps, and staff and boot strike the floor together; then it is in him too: legs wide, back bent out, everything he holds stands away from him, and he shakes with it twice before it lets him go
    'Static Field': wi(1.04, [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { hips: [-4, 6, 0], spine: [-4, 4, 0], chest: [-6, 8, 0], root: [.05, .03, -.04], kL: [.02, 0, .0], kR: [.05, .34, .20], aR: [.66, -.10, .74], fR: [.36, .56, .74], hR: [.12, .99, .06], aL: [.60, -.50, .62], fL: [.24, .20, .95], hL: PAGE }],
      [.35, { hips: [8, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], eye: [10, 0, 0], root: [.0, -.36, .06], kL: [.12, 0, -.06], kR: [.14, 0, .20], aR: [.66, -.52, .54], fR: [.40, -.40, .82], hR: [.06, .99, .04], aL: [.70, -.60, .40], fL: [.50, -.10, .86] }, 'l'],
      [.45, { hips: [-4, 0, 0], spine: [-8, 0, 0], chest: [-14, 0, 0], eye: [-12, 0, 0], root: [.0, -.14, .04], aR: [.92, -.10, .36], fR: [.76, .36, .54], hR: [.50, .84, .20], aL: [.92, -.06, .36], fL: [.76, .46, .46], hL: [.3, .8, .5] }, 's'],
      [.54, { hips: [-4, 4, 4], spine: [-6, 2, 4], chest: [-10, 4, 4], eye: [-10, 6, 8], root: [-.03, -.20, .04], aR: [.90, .06, .40], hR: [.40, .90, .16], aL: [.94, -.20, .28] }, 'l'],
      [.63, { hips: [-4, -4, -4], spine: [-8, -2, -4], chest: [-14, -4, -4], eye: [-12, -6, -8], root: [.03, -.14, .04], aR: [.94, -.20, .28], hR: [.56, .80, .20], aL: [.90, .06, .40] }, 'l'],
      [.74, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [-2, 0, 0], eye: [0, 0, 0], root: [.0, -.18, .03], aR: [.80, -.50, .34], fR: [.50, -.10, .86], hR: [.24, .96, .12], aL: [.80, -.54, .26], fL: [.56, .10, .82], hL: PAGE }],
      [.90, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], root: [.0, -.05, .01], kL: [.04, .03, .02], kR: [.04, .03, .0], aR: [.62, -.74, .26], fR: [.28, -.54, .79], hR: [.08, .99, .10], aL: [.70, -.70, .02], fL: [.46, -.14, .88] }]]),
    // fire runs along the floor and he mows it: bent low over the front knee, the star a hand above the boards, the book thrown up behind him for a counterweight; from the right to the left, and all the way back
    'Flame Wave': wi(1.9, [[.16, 'whoosh'], [.30, 'cast']], [
      [.17, { hips: [6, -18, 0], spine: [4, -8, 0], chest: [6, -24, 0], eye: [8, 0, 0], root: [-.05, -.22, -.08], kL: [.03, .03, .10], kR: [.05, 0, -.10], aR: [.80, -.56, -.20], fR: [.66, -.50, .56], hR: [.66, -.34, .67], aL: [.40, -.60, .69], fL: [.10, .10, .99], hL: PAGE }],
      [.30, { hips: [16, -4, 0], spine: [8, -2, 0], chest: [6, -6, 0], eye: [6, 0, 0], root: [.0, -.40, .14], kL: [.07, 0, .40], kR: [.08, .03, -.26], aR: [.56, -.50, .66], fR: [.24, -.44, .87], hR: [.16, -.36, .92], aL: [.90, .20, -.40], fL: [.74, .56, -.36], hL: [.3, .8, .4] }, 's'],
      [.55, { hips: [18, 14, 0], spine: [8, 6, 0], chest: [6, 16, 0], root: [.05, -.44, .15], aR: [.40, -.54, .74], fR: [.0, -.44, .90], hR: [-.20, -.36, .91] }],
      [.80, { hips: [16, 26, 0], spine: [6, 10, 0], chest: [4, 30, 0], eye: [6, 14, 0], root: [.08, -.38, .13], aR: [.24, -.50, .83], fR: [-.30, -.36, .88], hR: [-.60, -.32, .73], aL: [.86, .24, -.44] }],
      [1.08, { hips: [18, 4, 0], spine: [8, 2, 0], chest: [6, 2, 0], eye: [6, 0, 0], root: [.0, -.45, .15], aR: [.50, -.54, .68], fR: [.16, -.46, .87], hR: [.10, -.36, .93], aL: [.90, .10, -.40] }],
      [1.38, { hips: [12, -22, 0], spine: [6, -8, 0], chest: [4, -26, 0], eye: [4, -14, 0], root: [-.08, -.36, .11], aR: [.80, -.46, .40], fR: [.66, -.40, .64], hR: [.70, -.32, .64], aL: [.80, -.10, .56], fL: [.50, .40, .77] }],
      [1.66, { hips: [2, -4, 0], spine: [2, -2, 0], chest: [4, -6, 0], eye: [0, 0, 0], root: [-.02, -.14, .05], kL: [.02, .03, .16], kR: [.02, .03, -.08], aR: [.64, -.70, .32], fR: [.32, -.30, .90], hR: [.20, .70, .68], aL: [.70, -.68, .20], fL: [.46, .0, .88], hL: PAGE }]], { out: .2 }),
    // not a ray but a pour: the staff is held high over the shoulder and tipped, the star hangs down over them like the lip of a crucible, he leans back against the weight, and it gets away from him a little every time
    'Inferno Beam': wi(2.9, [[.14, 'whoosh'], [.30, 'cast']], [
      [.16, { hips: [6, -14, 0], spine: [4, -8, 0], chest: [6, -16, 0], root: [-.04, -.18, -.10], kL: [.02, .02, .10], kR: [.04, 0, -.08], aR: [.70, -.50, .10], fR: [.40, .50, .77], hR: [.24, .60, .76], aL: [.40, -.70, .60], fL: [-.10, .20, .97], hL: PAGE }],
      [.30, { hips: [-6, 10, 0], spine: [-4, 4, 0], chest: [-4, 10, 0], root: [.0, -.12, -.08], kL: [.05, 0, .34], kR: [.06, 0, -.16], aR: [.52, .56, .64], fR: [.14, .50, .85], hR: [-.04, -.36, .93], aL: [.90, -.26, .30], fL: [.70, .30, .60], hL: [.3, .7, .6] }, 'l'],
      [.72, { hips: [2, 14, 0], spine: [2, 4, 0], chest: [6, 12, 0], root: [.02, -.20, .08], aR: [.48, .36, .80], fR: [.10, .26, .96], hR: [-.10, -.50, .86], aL: [.92, -.10, .10] }],
      [1.10, { hips: [-10, 4, 0], spine: [-8, 4, 0], chest: [-10, 4, 0], root: [-.01, -.12, -.14], aR: [.56, .66, .50], fR: [.18, .60, .78], hR: [.04, -.26, .96], aL: [.86, -.40, .30] }],
      [1.50, { hips: [2, 16, 0], spine: [4, 4, 0], chest: [8, 14, 0], root: [.02, -.24, .10], aR: [.46, .30, .83], fR: [.08, .24, .97], hR: [-.12, -.54, .83], aL: [.92, -.06, .10] }],
      [1.90, { hips: [-10, 2, 0], spine: [-8, 2, 0], chest: [-10, 2, 0], root: [-.01, -.12, -.15], aR: [.56, .66, .50], fR: [.18, .60, .78], hR: [.06, -.24, .97], aL: [.86, -.40, .30] }],
      [2.30, { hips: [4, 14, 0], spine: [4, 4, 0], chest: [8, 12, 0], root: [.02, -.22, .08], aR: [.46, .30, .83], fR: [.08, .24, .97], hR: [-.10, -.56, .82], aL: [.92, -.10, .10] }],
      [2.62, { hips: [2, 2, 0], spine: [4, 0, 0], chest: [6, 2, 0], root: [0, -.10, .02], kL: [.02, .03, .14], kR: [.02, .02, -.06], aR: [.52, -.50, .69], fR: [.18, -.10, .98], hR: [.10, .60, .79], aL: [.74, -.66, .10], fL: [.48, .0, .88], hL: PAGE }]], { out: .25 }),
    // the star is drawn low round his feet, right to left, picks up the cold there, and is flicked up at them with the wrist
    'Frost Bolt': wi(.52, [[.10, 'whoosh'], [.22, 'cast']], [
      [.115, { hips: [4, -12, 0], spine: [6, -8, 0], chest: [10, -14, 4], eye: [16, 0, 0], root: [-.05, -.16, -.03], kL: [.02, .04, .04], kR: [.02, 0, -.04], aR: [.66, -.70, .10], fR: [.40, -.60, .69], hR: [.60, -.60, .52], aL: [.60, -.60, .53], fL: [.20, .20, .96], hL: PAGE }],
      [.175, { hips: [4, 6, 0], spine: [4, 4, 0], chest: [6, 6, 0], root: [.0, -.16, .08], kL: [.03, .02, .20], aR: [.40, -.70, .59], fR: [.10, -.40, .91], hR: [.10, -.40, .91], aL: [.70, -.64, .20] }, 's'],
      [.225, { hips: [0, 14, 0], spine: [-2, 8, 0], chest: [-2, 14, 0], root: [.03, -.10, .13], kL: [.03, 0, .27], kR: [0, .03, -.04], aR: [.28, -.20, .94], fR: [-.10, .30, .95], hR: [-.10, .40, .91], aL: [.80, -.56, -.20], fL: [.50, .20, .84] }, 'l'],
      [.31, { hips: [-2, 16, 0], spine: [-4, 8, 0], chest: [-6, 18, 0], root: [.03, -.07, .13], aR: [.24, -.02, .97], fR: [-.14, .56, .82], hR: [-.16, .74, .65] }, 'o'],
      [.42, { hips: [0, 4, 0], spine: [0, 2, 0], chest: [0, 6, 0], root: [.0, -.05, .06], kL: [.01, .05, .14], kR: O3, aR: [.42, -.60, .68], fR: [.10, -.10, .99], hR: [.0, .96, .28], aL: [.70, -.70, .0], fL: [.46, -.10, .88] }]]),
    // a whip with a wooden handle: from behind the right ear, flat across all of them, and it stops dead over the left foot so that the end cracks
    'Chain Lightning': wi(.70, [[.12, 'whoosh'], [.24, 'cast']], [
      [.13, { hips: [-2, -22, 0], spine: [-4, -12, 0], chest: [-4, -28, 0], root: [-.06, -.08, -.10], kL: [.0, .06, .06], kR: [.02, 0, -.04], aR: [.90, .20, -.20], fR: [.40, .60, .30], hR: [.60, .50, -.62], aL: [.20, -.50, .84], fL: [-.10, .30, .95], hL: PAGE }],
      [.19, { hips: [2, 0, 0], spine: [2, -2, 0], chest: [2, -6, 0], root: [.0, -.12, .06], kL: [.03, .03, .26], aR: [.74, .10, .66], fR: [.50, .20, .84], hR: [.80, .20, .56], aL: [.50, -.56, .66] }, 'l'],
      [.24, { hips: [4, 20, 0], spine: [2, 10, 0], chest: [4, 20, 0], root: [.04, -.15, .16], kL: [.04, 0, .32], kR: [.02, .03, -.10], aR: [.28, -.06, .96], fR: [-.10, .04, .99], hR: [-.30, .04, .95], aL: [.84, -.40, -.36], fL: [.60, .30, .70] }, 'l'],
      [.36, { hips: [4, 24, 0], spine: [2, 12, 0], chest: [4, 26, 0], root: [.05, -.16, .17], aR: [.12, -.10, .99], fR: [-.24, .0, .97], hR: [-.62, .02, .78] }, 'o'],
      [.54, { hips: [0, 8, 0], spine: [2, 4, 0], chest: [4, 8, 0], root: [.02, -.07, .08], kL: [.02, .05, .16], kR: O3, aR: [.38, -.60, .70], fR: [.06, -.20, .98], hR: [-.16, .80, .58], aL: [.72, -.68, .0], fL: [.48, -.04, .87] }]]),
    // something heavy lies in the cradle of the staff; he has to go down with it and put his back under it before it will roll away from him
    'Ball Lightning': wi(.68, [[.12, 'whoosh'], [.26, 'cast']], [
      [.14, { hips: [6, -12, 0], spine: [4, -4, 0], chest: [6, -10, 0], eye: [4, 0, 0], root: [-.03, -.26, -.08], kL: [.02, 0, .10], kR: [.03, 0, -.10], aR: [.56, -.80, -.20], fR: [.20, -.50, .84], hR: [.06, -.30, .95], aL: [.60, -.80, -.06], fL: [.34, -.30, .89], hL: [0, .9, .4] }],
      [.21, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], root: [.0, -.20, .08], kL: [.03, .02, .28], aR: [.40, -.70, .59], fR: [.08, -.10, .99], hR: [.02, .0, .99], aL: [.60, -.66, .46], fL: [.20, .0, .98] }, 'l'],
      [.265, { hips: [2, 8, 0], spine: [-2, 4, 0], chest: [-4, 8, 0], root: [.01, -.08, .19], kL: [.03, 0, .32], kR: [.0, .04, -.08], aR: [.26, -.06, .96], fR: [.04, .30, .95], hR: [.0, .34, .94], aL: [.74, -.46, .50], fL: [.50, .20, .84], hL: [.2, .7, .7] }, 'l'],
      [.40, { hips: [0, 10, 0], spine: [-6, 6, 0], chest: [-8, 10, 0], root: [.01, -.02, .20], kR: [0, .06, -.08], aR: [.24, .16, .96], fR: [.02, .50, .87], hR: [.0, .56, .83], aL: [.84, -.30, .44], fL: [.60, .34, .72] }, 'o'],
      [.54, { hips: [0, 4, 0], spine: [0, 2, 0], chest: [2, 4, 0], root: [.0, -.05, .08], kL: [.02, .05, .16], kR: O3, aR: [.44, -.56, .70], fR: [.14, -.10, .98], hR: [.04, .86, .50], aL: [.66, -.70, .30], fL: [.36, .0, .93], hL: PAGE }]]),
    // he hooks the star into the cloud, on his toes, and pulls the weather down on them with his whole weight, as one pulls a stiff blind
    'Thunderstorm': wi(.92, [[.18, 'whoosh'], [.42, 'cast']], [
      [.24, { hips: [-4, -4, 0], spine: [-8, -4, 0], chest: [-12, -8, 0], eye: [-26, 0, 0], root: [-.01, .10, .04], kL: [.02, .03, .10], kR: [.0, .06, .0], aR: [.30, .90, .30], fR: [.10, .98, .16], hR: [.0, .98, .20], aL: [.70, -.66, .30], fL: [.40, .10, .91], hL: PAGE }],
      [.34, { hips: [-4, -4, 0], spine: [-8, -4, 0], chest: [-12, -8, 0], eye: [-22, 0, 0], root: [-.01, .08, .02], aR: [.32, .88, .36], fR: [.10, .94, .32], hR: [.0, .92, .40] }, 'l'],
      [.42, { hips: [6, 4, 0], spine: [8, 4, 0], chest: [10, 8, 0], eye: [4, 0, 0], root: [.0, -.22, -.06], kL: [.03, 0, .16], kR: [.03, 0, -.14], aR: [.40, -.30, .87], fR: [.10, .10, .99], hR: [.02, .56, .83], aL: [.84, -.30, -.40], fL: [.60, .40, .60] }, 'l'],
      [.58, { hips: [8, 6, 0], spine: [10, 4, 0], chest: [14, 10, 0], eye: [6, 0, 0], root: [.0, -.28, -.08], aR: [.44, -.50, .74], fR: [.12, .10, .99], hR: [.02, .40, .92], aL: [.86, -.20, -.44] }, 'o'],
      [.76, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 2, 0], root: [.0, -.12, -.02], kL: [.02, .04, .08], kR: [.01, .02, -.06], aR: [.48, -.70, .53], fR: [.16, -.30, .94], hR: [.05, .90, .44], aL: [.72, -.68, .0], fL: [.46, .0, .89] }]]),
    // he stirs the air over his own head with the long spoon, the hips going the other way round, faster than one would think, and does not stop when it has flown off: once more round, slower, on his toes
    'Tempest Cyclone': wi(.98, [[.14, 'whoosh'], [.36, 'cast']], [
      [.10, { hips: [0, 10, 6], spine: [0, 6, 4], chest: [0, 10, 4], eye: O3, root: [-.06, -.05, .0], kL: [.02, .02, .06], kR: [.05, 0, .0], aR: [.40, .60, .70], fR: [-.10, .90, .42], hR: [-.60, .30, .74], aL: [.70, -.50, .50], fL: [.40, .20, .89], hL: PAGE }],
      [.18, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], root: [.0, -.04, .05], kL: [.02, 0, .10], aR: [.30, .84, .44], fR: [.0, .96, .28], hR: [-.50, .50, -.70], aL: [.80, -.40, .30] }, 'l'],
      [.26, { hips: [0, -12, -6], spine: [0, -8, -4], chest: [2, -14, -4], root: [.05, -.06, -.02], kL: [.03, .04, .12], aR: [.60, .76, .26], fR: [.36, .91, .20], hR: [.95, .16, .26], aL: [.60, -.60, .53] }, 'l'],
      [.36, { hips: [-2, 12, 4], spine: [-4, 6, 4], chest: [-4, 14, 4], eye: [-4, 0, 0], root: [-.02, .0, .10], kL: [.03, 0, .20], kR: [.02, .06, -.06], aR: [.42, .80, .42], fR: [.16, .96, .24], hR: [.20, .14, .97], aL: [.90, -.10, .30], fL: [.76, .20, .60], hL: [.3, .8, .5] }, 'l'],
      [.46, { hips: [-4, 16, 4], spine: [-4, 8, 4], chest: [-8, 20, 6], eye: [-8, 0, 0], root: [-.05, .04, .08], aR: [.34, .70, .62], fR: [.0, .90, .43], hR: [-.64, .44, .62], aL: [.94, .10, .10] }],
      [.60, { hips: [-4, -4, -4], spine: [-6, -4, -4], chest: [-10, -8, -6], eye: [-14, 0, 0], root: [.04, .05, .0], kL: [.02, .05, .10], aR: [.50, .84, .20], fR: [.24, .96, .10], hR: [.30, .70, -.64], aL: [.90, .20, .30] }],
      [.78, { hips: [0, -6, 0], spine: [0, -4, 0], chest: [0, -8, 0], eye: [-4, 0, 0], root: [.0, -.06, .02], kL: [.02, .04, .10], kR: O3, aR: [.66, -.30, .68], fR: [.30, .10, .95], hR: [.24, .96, .10], aL: [.74, -.62, .20], fL: [.48, .0, .88], hL: PAGE }]]),
    // this one is aimed: the staff lies along his cheek at the height of the shoulder, the book flat under the shaft for a rest, one eye shut; and every beat of it drives the old man back on to his hind leg, and he comes forward again
    'Disintegrate Beam': wi(2.5, [[.16, 'whoosh'], [.30, 'cast']], [
      [.17, { hips: [-2, -12, 0], spine: [-2, -6, 0], chest: [-4, -14, 0], root: [-.02, -.04, -.12], kL: [.02, .08, .14], kR: [.03, 0, -.06], aR: [.80, -.30, -.20], fR: [.20, .46, .86], hR: [-.06, .44, .90], aL: [.44, -.70, .56], fL: [-.06, .20, .97], hL: PAGE }],
      [.30, { hips: [6, -10, 0], spine: [2, -4, 0], chest: [0, -12, 0], eye: [2, 0, -10], root: [-.01, -.22, .16], kL: [.04, 0, .44], kR: [.05, .0, -.26], aR: [.80, -.14, .40], fR: [-.10, .06, .99], hR: [-.10, .02, .99], aL: [.40, -.40, .82], fL: [-.04, .10, .99] }, 'l'],
      [.48, { hips: [-4, -8, 0], spine: [-4, -4, 0], chest: [-6, -10, 0], root: [-.01, -.28, -.02], aR: [.84, -.20, .16], fR: [-.10, .10, .99], hR: [-.10, .08, .99], aL: [.44, -.50, .74] }, 'o'],
      [.84, { hips: [8, -12, 0], spine: [2, -4, 0], chest: [2, -14, 0], root: [-.01, -.20, .18], aR: [.78, -.12, .44], fR: [-.10, .04, .99], hR: [-.12, .0, .99], aL: [.40, -.36, .84] }],
      [.96, { hips: [-4, -8, 0], spine: [-4, -4, 0], chest: [-6, -8, 0], root: [.0, -.29, -.03], aR: [.84, -.20, .14], hR: [-.06, .09, .99], aL: [.44, -.50, .74] }, 'o'],
      [1.34, { hips: [8, -12, 0], spine: [2, -4, 0], chest: [2, -14, 0], root: [-.02, -.20, .19], aR: [.78, -.12, .44], hR: [-.10, .0, .99], aL: [.40, -.36, .84] }],
      [1.46, { hips: [-6, -8, 0], spine: [-4, -4, 0], chest: [-8, -8, 0], root: [.0, -.32, -.05], aR: [.84, -.22, .10], hR: [-.10, .10, .99], aL: [.44, -.52, .73] }, 'o'],
      [1.84, { hips: [8, -14, 0], spine: [4, -4, 0], chest: [4, -16, 0], root: [-.02, -.22, .20], aR: [.78, -.12, .44], hR: [-.12, -.02, .99], aL: [.40, -.36, .84] }],
      [2.16, { hips: [2, -4, 0], spine: [2, -2, 0], chest: [2, -4, 0], eye: [0, 0, 0], root: [.0, -.12, .08], kL: [.02, .04, .22], kR: [.02, .04, -.12], aR: [.62, -.60, .50], fR: [.24, -.10, .96], hR: [.06, .70, .71], aL: [.66, -.70, .20], fL: [.44, .0, .90], hL: PAGE }]], { out: .25 }),
    // the staff is laid level over his head with the star at them, the book held away on the other side, and he straightens under it: first the knees, then the back, then what the years had taken off him
    'Archon Form': wi(1.14, [[.18, 'whoosh'], [.42, 'cast']], [
      [.20, { hips: [6, 6, 0], spine: [8, 2, 0], chest: [12, 6, 0], eye: [22, 0, 0], root: [.0, -.36, -.02], kL: [.05, 0, .08], kR: [.06, 0, -.08], aR: [.60, -.60, .53], fR: [.10, .10, .99], hR: [-.60, .10, .79], aL: [.60, -.72, .36], fL: [.10, .0, .99], hL: PAGE }],
      [.32, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [6, 0, 0], root: [.0, -.18, .0], aR: [.70, .30, .65], fR: [.24, .84, .48], hR: [-.50, .12, .86], aL: [.80, -.40, .44], fL: [.40, .20, .89] }],
      [.42, { hips: [-4, 0, 0], spine: [-10, 0, 0], chest: [-14, 0, 0], eye: [-12, 0, 0], root: [.0, .07, .02], kL: [.05, .03, .06], kR: [.06, .04, -.04], aR: [.50, .84, .20], fR: [.10, .99, .10], hR: [-.46, .10, .88], aL: [.94, -.06, .34], fL: [.80, .30, .52], hL: [.3, .8, .5] }, 'o'],
      [.58, { hips: [-2, 0, 3], spine: [-8, 0, 2], chest: [-10, 0, 2], eye: [-10, 0, 0], root: [-.02, .04, .02], aR: [.48, .84, .24], hR: [-.44, .14, .88], aL: [.94, -.14, .30] }],
      [.74, { hips: [-4, 0, -2], spine: [-12, 0, -2], chest: [-16, 0, -2], eye: [-16, 0, 0], root: [.01, .10, .02], aR: [.42, .90, .14], hR: [-.48, .20, .85], aL: [.96, .06, .26], fL: [.80, .44, .40] }],
      [.96, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [0, 0, 0], root: [.0, -.03, .0], kL: [.02, .03, .04], kR: [.02, .03, -.02], aR: [.70, -.40, .59], fR: [.34, .0, .94], hR: [.10, .92, .38], aL: [.76, -.62, .20], fL: [.50, .0, .86], hL: PAGE }]]),
    // the bell rope of the sky. Both hands go up to it, the staff in the one and the book beside it, he hangs from it on his toes, and rings: down to the knees, up with the rope, and down again
    'Armageddon': wi(1.56, [[.24, 'whoosh'], [.44, 'cast'], [.84, 'whoosh']], [
      [.18, { hips: [-2, -6, 0], spine: [-8, -4, 0], chest: [-12, -8, 0], eye: [-28, 0, 0], root: [-.02, .08, -.03], kL: [.03, .04, .06], kR: [.02, .05, .0], aR: [.40, .88, .26], fR: [.02, .98, .20], hR: [.20, .97, -.10], aL: [.34, .84, .42], fL: [-.20, .90, .40], hL: [-.1, .9, .4] }],
      [.33, { hips: [-4, -8, 0], spine: [-10, -4, 0], chest: [-14, -10, 0], eye: [-32, 0, 0], root: [-.02, .13, -.03], kL: [.03, .08, .06], kR: [.02, .09, .0], aR: [.38, .90, .20], aL: [.32, .88, .34] }],
      [.44, { hips: [14, 6, 0], spine: [14, 4, 0], chest: [18, 8, 0], eye: [10, 0, 0], root: [.0, -.44, .0], kL: [.08, 0, .20], kR: [.09, 0, -.18], aR: [.46, -.40, .79], fR: [.04, .10, .99], hR: [.10, .98, .16], aL: [.44, -.50, .74], fL: [-.20, .10, .97], hL: PAGE }, 'l'],
      [.56, { hips: [18, 8, 0], spine: [16, 4, 0], chest: [22, 10, 0], eye: [6, 0, 0], root: [.0, -.54, .0], aR: [.50, -.60, .62], aL: [.50, -.70, .50] }, 'o'],
      [.80, { hips: [-4, -8, 0], spine: [-8, -4, 0], chest: [-12, -10, 0], eye: [-30, 0, 0], root: [-.02, .10, -.02], kL: [.04, .05, .08], kR: [.03, .07, -.02], aR: [.44, .84, .30], fR: [.10, .97, .20], hR: [.24, .96, -.10], aL: [.70, .30, .64], fL: [.30, .70, .64], hL: [.1, .8, .5] }],
      [.95, { hips: [12, 14, 0], spine: [12, 6, 0], chest: [16, 18, 0], eye: [0, 0, 0], root: [.02, -.40, .04], kL: [.07, 0, .26], kR: [.08, 0, -.18], aR: [.36, -.30, .88], fR: [.02, .06, .99], hR: [.0, .90, .42], aL: [.94, .06, -.30], fL: [.80, .50, .10], hL: [.4, .8, .4] }, 'l'],
      [1.12, { hips: [12, 16, 0], spine: [12, 6, 0], chest: [16, 20, 0], eye: [-12, 0, 0], root: [.02, -.42, .05], aR: [.38, -.40, .83], aL: [.94, .20, -.30] }, 'o'],
      [1.34, { hips: [2, 2, 0], spine: [4, 0, 0], chest: [6, 2, 0], eye: [-6, 0, 0], root: [.0, -.12, .02], kL: [.02, .02, .10], kR: [.02, .02, -.06], aR: [.50, -.70, .50], fR: [.18, -.40, .90], hR: [.08, .99, .10], aL: [.74, -.64, .16], fL: [.48, .04, .87], hL: PAGE }]]),
    // he shuts himself up to a post, on his toes, staff and book close before him; drops with all of it between his feet, and the foot of the staff strikes the floor; and staying down there, both knees out, he smooths the cold over the ground to both sides with the whole length of his arms, as one smooths a sheet
    'Frost Nova': wi(1.0, [[.20, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], eye: [6, 0, 0], root: [.0, .09, .0], kL: [-.02, .04, -.04], kR: [-.02, .04, .04], aR: [.36, -.10, .92], fR: [.0, .56, .83], hR: [.02, .99, .06], aL: [.34, -.50, .79], fL: [-.44, .50, .74], hL: [-.2, .8, .5] }],
      [.26, { root: [.0, .10, .0], aR: [.38, .04, .92], fR: [.0, .64, .77] }],
      [.365, { hips: [10, 0, 0], spine: [10, 0, 0], chest: [16, 0, 0], eye: [22, 0, 0], root: [.0, -.46, .02], kL: [.17, 0, .06], kR: [.18, 0, -.02], aR: [.40, -.60, .69], fR: [.0, -.30, .95], hR: [.02, .99, .08], aL: [.36, -.80, .48], fL: [-.50, -.20, .84] }, 'l'],
      [.52, { hips: [8, 0, 0], spine: [4, 0, 0], chest: [4, 0, 0], eye: [10, 0, 0], root: [.0, -.50, .02], aR: [.90, -.36, .24], fR: [.84, -.36, .40], hR: [.10, .99, .06], aL: [.92, -.36, .10], fL: [.88, -.20, .42], hL: [.3, .6, .7] }, 'o'],
      [.66, { hips: [6, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], eye: [2, 0, 0], root: [.0, -.44, .02], aR: [.94, -.24, .22], fR: [.88, -.30, .36], aL: [.96, -.24, .04], fL: [.92, -.10, .36] }],
      [.84, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], eye: [0, 0, 0], root: [.0, -.14, .0], kL: [.05, .03, .02], kR: [.05, .03, .0], aR: [.70, -.66, .26], fR: [.42, -.46, .78], hR: [.02, .99, -.06], aL: [.74, -.66, .10], fL: [.52, -.06, .84], hL: PAGE }]]),
    // he draws a gateway before himself with the star at the end of his arm, from beside the left foot over the top of it down to the right, and closes the book on it
    'Prismatic Ward': wi(1.02, [[.18, 'whoosh'], [.42, 'cast']], [
      [.14, { hips: [6, 14, 0], spine: [6, 8, 0], chest: [10, 18, 0], eye: [18, 10, 0], root: [.04, -.18, .0], kL: [.04, 0, .06], kR: [.02, 0, -.06], aR: [.10, -.50, .86], fR: [-.30, -.10, .95], hR: [-.60, -.50, .62], aL: [.80, -.50, -.30], fL: [.50, .20, .84], hL: PAGE }],
      [.24, { hips: [0, 6, 0], spine: [0, 4, 0], chest: [0, 8, 0], eye: [2, 0, 0], root: [.02, -.06, .03], aR: [.14, .10, .98], fR: [-.10, .30, .95], hR: [-.56, .60, .57], aL: [.70, -.60, .30] }, 'l'],
      [.33, { hips: [-2, -6, 0], spine: [-4, -4, 0], chest: [-6, -8, 0], eye: [-6, 0, 0], root: [-.01, .03, .04], aR: [.36, .26, .90], fR: [.20, .40, .89], hR: [.36, .74, .57], aL: [.60, -.60, .53] }, 'l'],
      [.42, { hips: [2, -16, 0], spine: [2, -10, 0], chest: [4, -20, 0], eye: [4, 0, 0], root: [-.05, -.14, .03], kL: [.02, .03, .12], aR: [.76, -.16, .63], fR: [.60, -.10, .79], hR: [.72, .64, .26], aL: [.34, -.30, .89], fL: [-.06, .40, .91], hL: [0, .95, .3] }, 'l'],
      [.64, { hips: [4, -18, 0], spine: [4, -10, 0], chest: [6, -22, 0], root: [-.06, -.18, .03], aR: [.80, -.30, .52], fR: [.60, -.26, .75], hR: [.86, .44, .26], aL: [.26, -.16, .95], fL: [-.10, .50, .86], hL: [0, .98, .2] }, 'o'],
      [.84, { hips: [0, -4, 0], spine: [2, -2, 0], chest: [2, -4, 0], root: [-.01, -.06, .01], kL: [.01, .03, .05], aR: [.66, -.70, .28], fR: [.36, -.40, .84], hR: [.50, .80, .33], aL: [.64, -.70, .30], fL: [.36, .0, .93], hL: PAGE }]]),
    // he takes the globe off its stand: the star is heaved up on straight legs with the whole back, held there while he looks for the country, and dropped on it from the full height of the arm, so that he goes down after it
    'Meteor': wi(1.04, [[.22, 'whoosh'], [.36, 'cast']], [
      [.10, { hips: [8, 8, 0], spine: [6, 4, 0], chest: [10, 10, 0], eye: [10, 0, 0], root: [.02, -.22, -.04], kL: [.03, 0, .08], kR: [.04, 0, -.08], aR: [.50, -.80, .30], fR: [.20, .10, .97], hR: [.20, .80, .56], aL: [.40, -.80, .44], fL: [.0, .10, .99], hL: PAGE }],
      [.24, { hips: [-6, -6, 0], spine: [-10, -4, 0], chest: [-14, -10, 0], eye: [-24, 0, 0], root: [-.02, .10, -.08], kL: [.02, .02, .10], kR: [.01, .05, -.02], aR: [.44, .86, .26], fR: [.16, .96, .22], hR: [.10, .99, -.06], aL: [.50, -.30, .81], fL: [.20, .50, .84] }, 'o'],
      [.30, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-2, 0, 0], eye: [4, 0, 0], root: [.0, -.02, .10], kL: [.03, .06, .34], aR: [.42, .60, .68], fR: [.12, .60, .79], hR: [.08, .72, .69] }, 'l'],
      [.365, { hips: [16, 8, 0], spine: [6, 4, 0], chest: [6, 10, 0], eye: [18, 0, 0], root: [.02, -.36, .26], kL: [.05, 0, .46], kR: [.05, .02, -.26], aR: [.34, -.46, .82], fR: [.06, -.36, .93], hR: [.0, -.40, .92], aL: [.86, .0, -.50], fL: [.60, .40, -.10], hL: [.3, .8, .4] }, 'l'],
      [.52, { hips: [18, 10, 0], spine: [6, 6, 0], chest: [6, 14, 0], eye: [12, 0, 0], root: [.02, -.46, .28], aR: [.32, -.60, .73], fR: [.04, -.44, .90], hR: [.0, -.46, .89], aL: [.80, .24, -.54], fL: [.60, .64, -.10] }, 'o'],
      [.74, { hips: [10, 2, 0], spine: [6, 2, 0], chest: [8, 4, 0], eye: [6, 0, 0], root: [.0, -.20, .14], kL: [.03, .04, .26], kR: [.03, .03, -.12], aR: [.46, -.66, .60], fR: [.16, -.36, .92], hR: [.08, .30, .95], aL: [.80, -.50, -.20], fL: [.54, .10, .84], hL: PAGE }]]),
    // most of it is under the water: he goes down on the right knee and sends the star along the floor like a stone over a frozen pond, and it only shows itself at the far end of the arm
    'Glacial Spike': wi(.78, [[.10, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [8, -26, 0], spine: [8, -8, 4], chest: [8, -20, 6], eye: [14, 0, 0], root: [-.06, -.24, -.08], kL: [.02, .04, .16], kR: [.03, 0, -.08], aR: [.70, -.66, -.30], fR: [.40, -.70, .60], hR: [.50, -.60, .62], aL: [.40, -.30, .86], fL: [.10, .30, .95], hL: PAGE }],
      [.17, { hips: [10, -8, 0], spine: [8, -4, 2], chest: [10, -6, 4], eye: [18, 0, 0], root: [-.02, -.38, .08], kL: [.04, 0, .40], kR: [.04, .04, -.22], aR: [.50, -.80, .30], fR: [.20, -.60, .77], hR: [.16, -.50, .85], aL: [.66, -.10, .60] }, 's'],
      [.225, { hips: [12, 10, 0], spine: [8, 4, 0], chest: [10, 12, 0], eye: [14, 0, 0], root: [.02, -.48, .20], kL: [.05, 0, .48], kR: [.04, .10, -.36], aR: [.30, -.60, .74], fR: [.06, -.20, .98], hR: [.0, -.16, .98], aL: [.90, .20, -.10], fL: [.74, .56, .20], hL: [.3, .8, .5] }, 'l'],
      [.38, { hips: [4, 14, 0], spine: [2, 6, 0], chest: [4, 16, 0], eye: [2, 0, 0], root: [.02, -.44, .22], aR: [.24, -.16, .96], fR: [.0, .24, .97], hR: [.0, .44, .90], aL: [.90, .06, -.30], fL: [.76, .40, .10] }, 'o'],
      [.58, { hips: [6, 4, 0], spine: [4, 2, 0], chest: [6, 4, 0], root: [.0, -.18, .10], kL: [.02, .04, .22], kR: [.02, .06, -.10], aR: [.46, -.60, .66], fR: [.14, -.16, .98], hR: [.06, .76, .65], aL: [.74, -.66, .0], fL: [.48, -.04, .87], hL: PAGE }]]),
    // a glass ball is lobbed off the end of the staff, very high, with a stiff arm: he goes up on his toes after it and stays there to see whether it breaks
    'Frozen Orb': wi(.76, [[.12, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [6, -24, 0], spine: [2, -10, -6], chest: [4, -24, -10], root: [-.06, -.18, -.16], kL: [.0, .08, .06], kR: [.03, 0, -.08], aR: [.84, -.50, -.20], fR: [.80, -.40, -.30], hR: [.70, -.10, -.70], aL: [.40, .10, .90], fL: [.20, .30, .93], hL: PAGE }],
      [.17, { hips: [2, -8, 0], spine: [0, -4, -4], chest: [0, -8, -8], root: [-.02, -.10, .06], kL: [.02, .05, .26], aR: [.84, .16, .50], fR: [.70, .30, .64], hR: [.74, .50, .44], aL: [.60, -.20, .77] }, 'l'],
      [.225, { hips: [-4, 8, 0], spine: [-6, 4, 0], chest: [-8, 10, 0], eye: [-10, 0, 0], root: [.02, .02, .18], kL: [.02, 0, .24], kR: [.0, .10, -.12], aR: [.40, .50, .77], fR: [.14, .66, .74], hR: [.08, .74, .67], aL: [.74, -.60, .30], fL: [.50, .0, .87] }, 'l'],
      [.36, { hips: [-6, 14, 0], spine: [-8, 6, 0], chest: [-12, 14, 0], eye: [-20, 0, 0], root: [.02, .07, .18], kR: [.0, .14, -.10], aR: [.34, .70, .63], fR: [.10, .84, .53], hR: [.04, .92, .38], aL: [.76, -.62, .20] }, 'o'],
      [.56, { hips: [0, 4, 0], spine: [0, 2, 0], chest: [0, 4, 0], eye: [-6, 0, 0], root: [.0, -.05, .08], kL: [.01, .04, .14], kR: O3, aR: [.52, -.30, .80], fR: [.20, .10, .97], hR: [.10, .97, .20], aL: [.72, -.70, .10] }]]),
    // the string of the kite: he stands side on like a fencer, the star at the far end of the straight arm, and every time the sky pulls it up he hauls it down again on to them
    'Lightning Bolt': wi(1.72, [[.16, 'whoosh'], [.30, 'cast']], [
      [.14, { hips: [-4, -20, 0], spine: [-6, -8, 0], chest: [-8, -20, 0], eye: [-14, 0, 0], root: [-.03, .05, -.12], kL: [.02, .05, .10], kR: [.03, 0, -.06], aR: [.66, .66, .20], fR: [.30, .94, .10], hR: [.16, .96, -.24], aL: [.50, -.40, .76], fL: [.10, .30, .94], hL: PAGE }],
      [.24, { hips: [0, 14, 0], spine: [0, 6, 0], chest: [0, 10, 0], eye: [-4, 0, 0], root: [.0, -.12, .04], kL: [.10, .03, -.02], kR: [.04, .02, .16], aR: [.40, .60, .69], fR: [.14, .70, .70], hR: [.10, .64, .76] }, 's'],
      [.30, { hips: [2, 42, 0], spine: [2, 12, 0], chest: [2, 22, 0], root: [.02, -.26, .06], kL: [.10, 0, -.26], kR: [.06, 0, .38], aR: [.10, .06, .99], fR: [.0, .02, .99], hR: [.0, .0, .99], aL: [.44, .30, -.84], fL: [.30, .84, -.40], hL: [.2, .9, .3] }, 'l'],
      [.62, { hips: [-4, 38, 0], spine: [-4, 10, 0], chest: [-6, 18, 0], root: [.02, -.18, -.04], aR: [.14, .34, .93], fR: [.04, .36, .93], hR: [.02, .34, .94], aL: [.50, .10, -.86], fL: [.40, .70, -.56] }],
      [.76, { hips: [6, 44, 0], spine: [4, 12, 0], chest: [4, 24, 0], root: [.02, -.32, .12], aR: [.10, -.04, .99], fR: [.0, -.06, .99], hR: [.0, -.06, .99], aL: [.40, .50, -.76], fL: [.24, .94, -.20] }, 's'],
      [1.10, { hips: [-4, 36, 0], spine: [-6, 10, 0], chest: [-8, 16, 0], root: [.02, -.18, -.05], aR: [.16, .40, .90], fR: [.06, .40, .91], hR: [.02, .36, .93], aL: [.54, .10, -.84], fL: [.40, .70, -.56] }],
      [1.24, { hips: [6, 44, 0], spine: [4, 12, 0], chest: [6, 24, 0], root: [.02, -.34, .13], aR: [.10, -.08, .99], fR: [.0, -.10, .99], hR: [.0, -.08, .99], aL: [.40, .50, -.76], fL: [.24, .94, -.20] }, 's'],
      [1.48, { hips: [2, 14, 0], spine: [2, 4, 0], chest: [4, 8, 0], root: [.0, -.12, .04], kL: [.03, .04, .02], kR: [.02, .05, .10], aR: [.54, -.46, .70], fR: [.14, -.06, .99], hR: [-.10, .80, .59], aL: [.76, -.60, .0], fL: [.50, .0, .86], hL: PAGE }]], { out: .2 }),
    // white goes in at the back: the staff is set down upright at the end of the arm like a glass in a window, he steps up behind it, and the book is thrown open to the side to let the colours out
    'Prism Bolt': wi(.72, [[.10, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [2, 18, 0], spine: [2, 6, 0], chest: [4, 18, 0], root: [.05, -.08, -.10], kL: [.02, .02, .02], kR: [.0, .05, .04], aR: [.10, -.36, .92], fR: [-.40, .30, .86], hR: [-.50, .84, .20], aL: [-.10, -.70, .70], fL: [-.80, .20, .56], hL: [-.4, .7, .6] }],
      [.17, { hips: [0, 4, 0], spine: [0, 2, 0], chest: [0, 4, 0], root: [.0, -.10, .06], kL: [.05, .0, .0], kR: [.03, .05, .22], aR: [.36, .04, .93], fR: [.06, .30, .95], hR: [-.10, .99, .04], aL: [.30, -.40, .86], fL: [-.20, .20, .96] }, 's'],
      [.225, { hips: [0, -14, 0], spine: [-2, -8, 0], chest: [-6, -18, 0], root: [-.05, -.13, .14], kL: [.08, 0, -.12], kR: [.05, 0, .28], aR: [.30, .02, .95], fR: [.10, -.04, .99], hR: [.10, .99, .06], aL: [.98, .06, .16], fL: [.96, .16, .20], hL: [.7, .6, .4] }, 'l'],
      [.38, { hips: [0, -20, 0], spine: [-4, -10, 0], chest: [-10, -24, 4], root: [-.06, -.11, .13], aR: [.32, .10, .94], fR: [.12, .02, .99], hR: [.24, .97, .02], aL: [.97, .20, -.10], fL: [.94, .30, .0], hL: [.8, .6, .2] }, 'o'],
      [.55, { hips: [0, -4, 0], spine: [2, -2, 0], chest: [2, -6, 0], root: [-.01, -.06, .05], kL: [.03, .03, .0], kR: [.02, .05, .08], aR: [.48, -.56, .68], fR: [.16, -.40, .90], hR: [.08, .99, .08], aL: [.80, -.56, .10], fL: [.54, .0, .84], hL: PAGE }]]),
    // the big glass stands on its rim before him, as high as he is: he stays upright, lays the staff level across his breast like the bar of a cart and sets it rolling with that, one good shove, and the book goes up beside his cheek to throw the light through it
    'Prismatic Refractor': wi(.80, [[.08, 'whoosh'], [.22, 'cast']], [ SET,
      [.13, { hips: [0, -14, 0], spine: [0, -6, 0], chest: [-4, -14, 0], eye: [4, 4, 0], root: [-.04, -.10, -.14], kL: [.02, .02, .12], kR: [.06, 0, -.10], aR: [.86, -.50, .06], fR: [.10, .16, .98], hR: [.98, .08, .16], aL: [.60, -.74, .30], fL: [.10, .60, .79], hL: [.2, .7, .7] }],
      [.225, { hips: [4, 6, 0], spine: [2, 4, 0], chest: [2, 8, 0], eye: [2, 0, 0], root: [.01, -.18, .19], kL: [.05, 0, .38], kR: [.05, .02, -.18], aR: [.50, -.26, .83], fR: [.24, .0, .97], hR: [.97, .16, .18], aL: [.86, -.10, .50], fL: [.30, .92, .24], hL: [.3, .7, .6] }, 'l'],
      [.40, { hips: [4, 10, 0], spine: [2, 4, 0], chest: [2, 12, 0], root: [.01, -.21, .22], aR: [.50, -.18, .85], fR: [.26, .06, .96], hR: [.95, .28, .14], aL: [.88, .0, .48], fL: [.34, .93, .14] }, 'o'],
      [.60, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], root: [-.01, -.12, .08], kL: [.02, .05, .18], kR: [.02, .03, -.08], aR: [.52, -.70, .48], fR: [.20, -.40, .89], hR: [.24, .60, .76], aL: [.76, -.40, .30], fL: [.50, .20, .84], hL: PAGE }]]),
    // the open book is the lens: it is thrust out at them on a straight arm at the height of his eyes, his whole side behind it, the staff held away at the back; and what it has caught pulls at it, he leans away from it, is drawn after it, and shuts it
    'Singularity Lens': wi(1.24, [[.16, 'whoosh'], [.34, 'cast']], [
      [.15, { hips: [4, 16, 0], spine: [4, 6, 0], chest: [8, 18, 0], eye: [12, 10, 0], root: [.03, -.14, -.10], kL: [.02, .03, .04], kR: [.04, 0, -.06], aL: [.40, -.74, .54], fL: [-.30, .30, .91], hL: PAGE, aR: [.62, -.70, .34], fR: [.28, -.30, .91], hR: [.10, .98, .10] }],
      [.34, { hips: [6, -26, 0], spine: [2, -10, 0], chest: [0, -28, 0], eye: [0, 0, 0], root: [-.02, -.32, .16], kL: [.04, 0, .46], kR: [.06, 0, -.22], aL: [.16, .20, .97], fL: [.0, .24, .97], hL: [0, .90, .4], aR: [.86, -.36, -.36], fR: [.80, -.30, -.10], hR: [.50, .86, -.10] }, 'l'],
      [.52, { hips: [-8, -22, 0], spine: [-6, -8, 0], chest: [-8, -24, 0], root: [-.02, -.28, -.04], kL: [.04, .0, .46], aL: [.10, .22, .97], fL: [.06, .30, .95], aR: [.90, -.20, -.36], hR: [.56, .80, -.16] }],
      [.72, { hips: [6, -28, 0], spine: [2, -10, 0], chest: [0, -28, 0], root: [-.02, -.38, .20], kR: [.06, .05, -.30], aL: [.14, .10, .98], fL: [-.04, .10, .99], aR: [.84, -.44, -.30], hR: [.44, .88, -.10] }],
      [.90, { hips: [-6, -18, 0], spine: [-4, -6, 0], chest: [-4, -18, 0], root: [-.01, -.24, -.02], aL: [.34, -.10, .93], fL: [.10, .30, .95], aR: [.80, -.50, -.10], fR: [.60, -.40, .60], hR: [.34, .93, .0] }],
      [1.08, { hips: [0, -2, 0], spine: [2, 0, 0], chest: [2, -2, 0], root: [.0, -.07, .02], kL: [.02, .03, .14], kR: [.02, .03, -.04], aR: [.62, -.74, .24], fR: [.28, -.52, .80], hR: [.10, .99, .08], aL: [.68, -.70, .20], fL: [.42, .0, .90], hL: PAGE }]]),
    // he draws it: the star goes over the floor in one long S, left, right and left, and with the last stroke he pulls the drawing up off the paper by its neck
    'Summon Hydra': wi(1.12, [[.14, 'whoosh'], [.42, 'cast']], [
      [.13, { hips: [12, 20, 0], spine: [6, 8, 0], chest: [4, 22, 0], eye: [20, 16, 0], root: [.06, -.32, .02], kL: [.06, 0, .16], kR: [.05, 0, -.12], aR: [.10, -.60, .79], fR: [-.30, -.60, .74], hR: [-.36, -.70, .60], aL: [.84, -.40, -.20], fL: [.60, .20, .70], hL: PAGE }],
      [.25, { hips: [14, -14, 0], spine: [6, -8, 0], chest: [6, -20, 0], eye: [20, -10, 0], root: [-.06, -.40, .04], aR: [.60, -.66, .46], fR: [.40, -.70, .60], hR: [.50, -.70, .50], aL: [.80, -.50, .10] }],
      [.34, { hips: [14, 8, 0], spine: [6, 4, 0], chest: [6, 10, 0], eye: [18, 4, 0], root: [.02, -.40, .08], aR: [.30, -.66, .69], fR: [.0, -.56, .83], hR: [-.10, -.66, .74] }],
      [.42, { hips: [-2, -12, 0], spine: [-6, -8, 0], chest: [-8, -18, 0], eye: [-6, 0, 0], root: [-.05, -.06, -.06], kL: [.03, 0, .24], kR: [.03, 0, -.12], aR: [.76, .20, .62], fR: [.50, .50, .70], hR: [.36, .74, .56], aL: [.90, -.20, .30], fL: [.76, .30, .56], hL: [.3, .7, .6] }, 'l'],
      [.62, { hips: [-6, -20, 0], spine: [-10, -10, 0], chest: [-14, -24, 0], eye: [-14, 0, 0], root: [-.06, .03, -.10], aR: [.84, .46, .30], fR: [.56, .80, .24], hR: [.34, .94, .0], aL: [.94, .0, .30], fL: [.80, .44, .40] }, 'o'],
      [.86, { hips: [0, -6, 0], spine: [0, -4, 0], chest: [0, -6, 0], root: [-.01, -.05, -.02], kL: [.02, .04, .10], kR: [.01, .02, -.04], aR: [.66, -.40, .60], fR: [.30, .0, .95], hR: [.14, .98, .06], aL: [.78, -.56, .20], fL: [.52, .04, .85], hL: PAGE }]]),
    // five quills at once: the elbow stays at the hip, the star out level before him, and it is written with the wrist alone, to the left, to the right, to the left, quicker than one can read; the hips and the book go the other way each time
    'Charged Bolt': wi(.74, [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { hips: [0, -16, 0], spine: [0, -6, 0], chest: [-2, -22, 0], root: [-.05, -.08, -.08], kL: [.02, .03, .08], kR: [.03, 0, -.06], aR: [.60, -.74, -.30], fR: [.40, -.06, .91], hR: [.86, .10, .50], aL: [.40, -.66, .64], fL: [-.16, .26, .95], hL: PAGE }],
      [.215, { hips: [2, 2, 0], spine: [2, 2, 0], chest: [2, 2, 0], root: [.0, -.13, .10], kL: [.03, 0, .27], aR: [.52, -.80, .30], fR: [.20, -.02, .98], hR: [.0, .08, .99], aL: [.66, -.70, .20], fL: [.20, .26, .94] }, 's'],
      [.27, { hips: [2, -6, 0], spine: [2, 4, 0], chest: [2, 12, 0], root: [-.03, -.14, .11], fR: [.04, .0, .99], hR: [-.74, .16, .65], aL: [.80, -.58, .0], fL: [.50, .26, .82] }, 's'],
      [.36, { hips: [2, 10, 0], spine: [2, -2, 0], chest: [2, -10, 0], root: [.04, -.15, .11], fR: [.34, .0, .94], hR: [.76, .06, .64], aL: [.56, -.70, .44], fL: [.0, .26, .96] }, 's'],
      [.45, { hips: [2, -4, 0], spine: [2, 4, 0], chest: [2, 12, 0], root: [-.02, -.12, .10], fR: [.04, .06, .99], hR: [-.66, .30, .68], aL: [.80, -.58, .0], fL: [.50, .26, .82] }, 's'],
      [.60, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], root: [.0, -.05, .04], kL: [.02, .05, .12], kR: [.02, .02, -.02], aR: [.58, -.74, .34], fR: [.24, -.24, .94], hR: [.06, .84, .54], aL: [.70, -.70, .10], fL: [.44, .0, .89] }]]),
    // a spade: the star goes into the ground with the foot behind it, he leans on the handle, and what he turns over is a hill
    'Volcano': wi(1.02, [[.10, 'whoosh'], [.32, 'hit']], [
      [.10, { hips: [2, -4, 0], spine: [4, -2, 0], chest: [6, -6, 0], eye: [30, 0, 0], root: [-.02, -.04, .0], kL: [.02, 0, .04], kR: [.02, .34, .26], aR: [.44, .06, .90], fR: [.12, -.10, .99], hR: [.06, -.92, .38], aL: [.70, -.40, .50], fL: [.40, .30, .86], hL: PAGE }],
      [.19, { hips: [14, 4, 0], spine: [14, 2, 0], chest: [18, 6, 0], eye: [38, 0, 0], root: [.0, -.28, .16], kR: [.03, .02, .36], kL: [.04, .02, -.10], aR: [.40, -.70, .59], fR: [.10, -.70, .70], hR: [.04, -.88, .47], aL: [.80, -.20, .30] }, 'l'],
      [.25, { hips: [16, 4, 0], spine: [16, 2, 0], chest: [20, 6, 0], root: [.0, -.36, .14], aR: [.42, -.86, .28], fR: [.10, -.56, .82], hR: [.02, -.50, .86] }],
      [.325, { hips: [-2, -4, 0], spine: [0, -2, 0], chest: [0, -6, 0], eye: [6, 0, 0], root: [.0, -.16, -.08], aR: [.44, -.30, .85], fR: [.10, .26, .96], hR: [.02, .40, .92], aL: [.90, -.10, -.10], fL: [.76, .40, .40], hL: [.3, .8, .5] }, 'l'],
      [.46, { hips: [-8, -8, 0], spine: [-8, -4, 0], chest: [-12, -10, 0], eye: [-10, 0, 0], root: [-.01, -.08, -.18], aR: [.50, .10, .86], fR: [.14, .60, .79], hR: [.04, .84, .54], aL: [.92, .06, -.20] }, 'o'],
      [.76, { hips: [0, -2, 0], spine: [2, 0, 0], chest: [4, -2, 0], eye: [0, 0, 0], root: [.0, -.08, -.02], kL: [.01, .02, .0], kR: [.01, .04, .10], aR: [.50, -.60, .60], fR: [.18, -.20, .96], hR: [.08, .98, .14], aL: [.74, -.66, .10], fL: [.48, .0, .88], hL: PAGE }]]),
    // he takes the temperature of the room. First he lets all of it in, arms wide, on his toes; then he shuts on it, goes down on one knee round the staff, and presses, and presses again, until there is none left
    'Absolute Zero': wi(1.50, [[.24, 'whoosh'], [.40, 'cast'], [.74, 'whoosh']], [
      [.22, { hips: [-6, 0, 0], spine: [-12, 0, 0], chest: [-18, 0, 0], eye: [-16, 0, 0], root: [.0, .08, -.06], kL: [.05, .03, .08], kR: [.07, .05, -.04], aR: [.98, .16, -.10], fR: [.94, .30, .10], hR: [.60, .80, .0], aL: [.98, .10, -.10], fL: [.94, .24, .20], hL: [.5, .8, .3] }],
      [.33, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [4, 0, 0], eye: [4, 0, 0], root: [.0, -.20, .04], kL: [.04, .03, .28], kR: [.05, .03, -.12], aR: [.56, .30, .77], fR: [.10, .20, .97], hR: [.10, .99, .04], aL: [.60, .10, .79], fL: [.0, .30, .95] }, 's'],
      [.40, { hips: [6, 2, 0], spine: [6, 2, 0], chest: [8, 2, 0], neck: [-12, 0, 0], head: [-18, 0, 0], root: [.0, -.54, .08], kL: [.05, 0, .36], kR: [.05, .10, -.30], aR: [.34, -.40, .85], fR: [-.10, -.20, .97], hR: [.04, .99, .10], aL: [.84, -.50, .20], fL: [.54, -.30, .79], hL: [.2, .8, .5] }, 'l'],
      [.62, { hips: [4, 2, 0], spine: [4, 2, 0], chest: [4, 2, 0], neck: [-10, 0, 0], head: [-14, 0, 0], root: [.0, -.46, .06], aR: [.38, -.10, .92], fR: [-.06, .20, .98], aL: [.40, -.40, .82] }],
      [.80, { hips: [8, 2, 0], spine: [8, 2, 0], chest: [12, 2, 0], neck: [-16, 0, 0], head: [-22, 0, 0], root: [.0, -.66, .09], aR: [.32, -.56, .76], fR: [-.14, -.30, .94], aL: [.30, -.70, .64], fL: [-.70, .04, .71] }, 's'],
      [1.04, { hips: [8, 2, 0], spine: [6, 2, 0], chest: [8, 2, 0], neck: [-16, 0, 0], head: [-24, 0, 0], root: [.0, -.62, .09], aR: [.34, -.40, .85] }, 'o'],
      [1.28, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], root: [.0, -.22, .06], kL: [.03, .03, .20], kR: [.02, .05, -.12], aR: [.46, -.50, .73], fR: [.12, -.30, .95], hR: [.06, .99, .10], aL: [.66, -.72, .20], fL: [.34, -.06, .94], hL: PAGE }]], { soles: [[.40, 1.12, 'R', 48]] }),
    // a match, and he is an old hand at it: from behind the right heel the star is struck along the floor and up, one long stroke of the whole arm; and because he knows what comes he is already down behind the book, turned away with his shoulder up, the burning end held as far from himself as the staff goes; and then one look over the edge
    'Combustion': wi(.92, [[.16, 'whoosh'], [.32, 'cast']], [
      [.14, { hips: [6, -26, 0], spine: [4, -8, 0], chest: [8, -26, 0], eye: [20, -16, 0], root: [-.06, -.30, -.10], kL: [.04, 0, .14], kR: [.05, 0, -.16], aR: [.62, -.64, -.46], fR: [.52, -.60, -.60], hR: [.50, -.44, -.75], aL: [.50, -.56, .66], fL: [.10, .20, .97], hL: PAGE }],
      [.235, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, -2, 0], eye: [10, 0, 0], root: [.0, -.24, .06], kL: [.04, 0, .26], aR: [.62, -.66, .42], fR: [.46, -.50, .73], hR: [.42, -.52, .74], aL: [.66, -.60, .20] }, 'i'],
      [.325, { hips: [-2, 18, 0], spine: [-4, 8, 0], chest: [-8, 22, 0], eye: [-6, 0, 0], root: [.02, -.03, .15], kL: [.03, 0, .30], kR: [.02, .06, -.06], aR: [.60, .36, .72], fR: [.40, .54, .74], hR: [.30, .74, .60], aL: [.74, -.60, -.10], fL: [.40, .30, .86] }, 'l'],
      [.46, { hips: [8, 28, 0], spine: [8, 10, 4], chest: [16, 28, 8], eye: [16, 14, 10], root: [.05, -.36, -.12], kL: [.03, 0, .18], kR: [.05, 0, -.26], aR: [.84, .16, .52], fR: [.72, .40, .56], hR: [.56, .72, .40], aL: [.40, -.36, .84], fL: [-.44, .24, .86], hL: [-.3, .8, .5] }, 'o'],
      [.62, { hips: [6, 26, 0], spine: [4, 8, 2], chest: [10, 24, 4], eye: [2, -6, -8], root: [.04, -.30, -.10], aR: [.84, .10, .54], hR: [.50, .80, .32], fL: [-.36, .10, .92] }],
      [.78, { hips: [2, 6, 0], spine: [0, 2, 0], chest: [2, 6, 0], eye: [0, 0, 0], root: [.0, -.10, -.02], kL: [.01, .03, .08], kR: [.01, .03, -.10], aR: [.66, -.60, .44], fR: [.36, -.40, .84], hR: [.10, .98, .06], aL: [.70, -.68, .18], fL: [.40, .0, .92], hL: PAGE }]]),
    // the ice is laid on from above: one full round of the star about his own crown at the arm's length, and then the staff is set down on its foot and it closes, from the shoulders to the knees; he tries it with a breath
    'Ice Armor': wi(1.06, [[.14, 'whoosh'], [.42, 'cast']], [
      [.10, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, -4, 0], eye: [-4, 0, 0], root: [.0, .0, .0], kL: [.02, .02, .04], kR: O3, aR: [.60, .56, .57], fR: [.30, .90, .30], hR: [.90, .36, .24], aL: [.76, -.56, .30], fL: [.50, .10, .86], hL: PAGE }],
      [.17, { hips: [-2, 4, 3], root: [-.02, .03, .01], aR: [.46, .80, .38], fR: [.14, .97, .20], hR: [.10, .22, .97] }, 'l'],
      [.24, { hips: [-2, 0, 0], root: [.0, .04, .02], aR: [.40, .84, .36], fR: [.06, .98, .20], hR: [-.94, .24, .24] }, 'l'],
      [.31, { hips: [-2, -4, -3], root: [.02, .04, .0], aR: [.46, .84, .28], fR: [.14, .98, .14], hR: [-.10, .34, -.94] }, 'l'],
      [.36, { root: [.0, -.02, .0], aR: [.64, .50, .58], fR: [.34, .60, .72], hR: [.56, .80, -.20] }, 'l'],
      [.42, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], eye: [12, 0, 0], root: [.0, -.26, .0], kL: [.06, 0, .10], kR: [.06, 0, -.08], aR: [.56, -.56, .61], fR: [.26, -.44, .86], hR: [.06, .99, .06], aL: [.50, -.80, .34], fL: [-.10, .10, .99] }, 'l'],
      [.58, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-12, 0, 0], eye: [-6, 0, 0], root: [.0, -.04, .0], aL: [.76, -.62, .20], fL: [.40, .10, .91] }],
      [.74, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], eye: [4, 0, 0], root: [.0, -.16, .0], aL: [.56, -.78, .28], fL: [.10, .04, .99] }],
      [.92, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [0, 0, 0], root: [.0, -.03, .0], kL: [.02, .02, .04], kR: [.02, .02, -.02], aR: [.62, -.74, .26], fR: [.28, -.58, .76], hR: [.08, .99, .10], aL: [.70, -.70, .06], fL: [.46, -.10, .88] }]]),
    // the snow lies behind him in a heap: he goes down for it with the star, swings it up and round outside his right shoulder, never over his face, and throws it over them from high up, the whole arm after it
    'Blizzard': wi(.88, [[.14, 'whoosh'], [.32, 'cast']], [
      [.13, { hips: [10, -16, 0], spine: [8, -8, 0], chest: [10, -20, 0], eye: [14, 0, 0], root: [-.05, -.30, -.08], kL: [.03, .02, .14], kR: [.05, 0, -.12], aR: [.86, -.46, -.22], fR: [.80, -.40, -.44], hR: [.74, -.30, -.60], aL: [.40, -.70, .60], fL: [-.20, .10, .97], hL: PAGE }],
      [.22, { hips: [0, -10, 0], spine: [-2, -6, 0], chest: [-4, -12, 0], eye: [0, 0, 0], root: [-.02, -.04, .04], aR: [.92, .30, .20], fR: [.78, .60, .20], hR: [.80, .56, -.20], aL: [.60, -.60, .53] }],
      [.32, { hips: [2, 14, 0], spine: [2, 6, 0], chest: [2, 16, 0], root: [.02, .0, .18], kL: [.03, 0, .36], kR: [.02, .06, -.14], aR: [.56, .50, .66], fR: [.26, .60, .76], hR: [.14, .50, .85], aL: [.80, -.50, -.30], fL: [.50, .20, .80] }, 'l'],
      [.46, { hips: [4, 22, 0], spine: [2, 10, 0], chest: [0, 28, 0], eye: [-4, 0, 0], root: [.03, -.14, .22], aR: [.10, .20, .97], fR: [-.40, .30, .87], hR: [-.66, .36, .66], aL: [.86, -.30, -.40] }, 'o'],
      [.60, { hips: [2, 10, 0], spine: [2, 4, 0], chest: [2, 12, 0], root: [.01, -.12, .12], aR: [.34, -.24, .91], fR: [-.10, .10, .99], hR: [-.36, .72, .60] }],
      [.74, { hips: [0, 2, 0], spine: [0, 0, 0], chest: [0, 2, 0], root: [.0, -.05, .04], kL: [.01, .04, .12], kR: O3, aR: [.60, -.72, .34], fR: [.26, -.50, .82], hR: [.10, .97, .20], aL: [.70, -.70, .04], fL: [.46, -.06, .88] }]]),
    // he quarrels with the sky, with one arm: the staff is rammed up at it, star first, as one bangs on a ceiling with a broom, and at every knock the hand with the book is pulled down to the hip; three times, and it comes down
    'Wrath of the Sky': wi(1.16, [[.14, 'whoosh'], [.32, 'cast'], [.52, 'whoosh'], [.70, 'whoosh']], [
      [.15, { hips: [6, 6, 0], spine: [4, 4, 0], chest: [6, 8, 0], eye: [-16, 0, 0], root: [.02, -.30, -.02], kL: [.04, 0, .12], kR: [.05, 0, -.06], aR: [.64, -.70, .30], fR: [.30, .10, .95], hR: [.14, .98, .10], aL: [.56, .0, .82], fL: [.30, .20, .93], hL: PAGE }],
      [.32, { hips: [-4, -10, -5], spine: [-6, -6, -5], chest: [-10, -14, -7], eye: [-34, -8, 0], root: [-.07, .10, .03], kL: [.03, .10, .12], kR: [.01, 0, .0], aR: [.40, .90, .16], fR: [.12, .98, .12], hR: [.10, .99, .08], aL: [.56, -.68, -.47], fL: [.44, .04, .90], hL: [.2, .5, .8] }, 'l'],
      [.42, { hips: [2, -4, 0], spine: [0, -2, 0], chest: [0, -6, 0], root: [-.03, -.16, .02], kL: [.04, 0, .14], aR: [.62, .30, .72], fR: [.30, .74, .60], aL: [.64, -.50, .40], fL: [.34, -.10, .93] }],
      [.52, { hips: [-4, 8, 4], spine: [-6, 4, 3], chest: [-10, 6, 4], root: [.04, .09, .05], kL: [.02, 0, .10], kR: [.04, .12, -.10], aR: [.36, .92, .16], fR: [.10, .98, .12], hR: [.04, .99, .12], aL: [.58, -.70, -.42], fL: [.44, .06, .90] }, 'l'],
      [.61, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, -2, 0], root: [.0, -.18, .03], kR: [.05, 0, -.08], aR: [.62, .26, .74], fR: [.30, .70, .65], aL: [.64, -.50, .40], fL: [.34, -.10, .93] }],
      [.71, { hips: [-6, -14, -6], spine: [-8, -8, -5], chest: [-12, -18, -8], eye: [-38, -10, 0], root: [-.09, .13, .04], kL: [.04, .16, .14], kR: [.0, 0, .0], aR: [.36, .93, .10], fR: [.10, .99, .08], hR: [.12, .99, .04], aL: [.58, -.62, -.53], fL: [.50, .10, .86] }, 'l'],
      [.86, { hips: [-4, -10, -4], spine: [-6, -6, -3], chest: [-8, -12, -5], eye: [-26, -8, 0], root: [-.06, .04, .03], kL: [.03, .04, .12], aR: [.44, .80, .40], fR: [.20, .92, .34], aL: [.62, -.68, -.38], fL: [.50, .10, .86] }],
      [1.02, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], eye: [0, 0, 0], root: [-.01, -.06, .01], kL: [.01, .02, .06], kR: O3, aR: [.62, -.70, .34], fR: [.28, -.44, .85], hR: [.08, .99, .10], aL: [.70, -.70, .04], fL: [.46, -.10, .88], hL: PAGE }]]),
    // a colour for every side: the star is led once about him at the height of the belt, from the left foot across to the right and on behind, and the hips go ahead of it; the book stays where it is and the leaves turn by themselves
    'Chromatic Wave': wi(1.0, [[.18, 'whoosh'], [.36, 'cast']], [
      [.16, { hips: [4, 26, 0], spine: [4, 8, 0], chest: [6, 24, 0], eye: [8, 16, 0], root: [.05, -.22, .02], kL: [.06, 0, .06], kR: [.05, .04, .08], aR: [.30, -.50, .81], fR: [-.24, -.16, .96], hR: [-.76, .20, .62], aL: [.80, -.56, -.20], fL: [.56, .10, .80], hL: PAGE }],
      [.27, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 2, 0], eye: [4, 0, 0], root: [.0, -.26, .08], kR: [.06, 0, .06], aR: [.54, -.40, .74], fR: [.30, -.16, .94], hR: [.16, .20, .97], aL: [.72, -.62, .30] }],
      [.36, { hips: [2, -26, 0], spine: [0, -8, 0], chest: [0, -26, 0], eye: [0, -10, 0], root: [-.05, -.20, .04], kL: [.05, .04, .10], aR: [.92, -.24, .32], fR: [.90, -.10, .42], hR: [.93, .24, .28], aL: [.44, -.60, .67], fL: [.0, .10, .99] }],
      [.50, { hips: [0, -38, 0], spine: [-2, -12, 0], chest: [-4, -36, 0], eye: [0, -36, 0], root: [-.07, -.12, .0], kL: [.0, .05, .16], kR: [.06, 0, -.04], aR: [.92, -.10, -.38], fR: [.86, .10, -.50], hR: [.74, .44, -.50] }, 'o'],
      [.66, { hips: [0, -26, 0], spine: [-2, -8, 0], chest: [-2, -24, 0], eye: [0, -14, 0], root: [-.05, -.08, .0], aR: [.86, -.46, -.20], fR: [.76, -.20, .30], hR: [.50, .84, -.20], aL: [.56, -.66, .50], fL: [.20, .10, .97] }],
      [.84, { hips: [0, -4, 0], spine: [0, -2, 0], chest: [0, -4, 0], eye: [0, 0, 0], root: [-.01, -.04, .0], kL: [.01, .03, .06], kR: [.02, .02, .0], aR: [.64, -.73, .24], fR: [.30, -.56, .77], hR: [.10, .99, .06], aL: [.70, -.70, .06], fL: [.46, -.10, .88] }]]),
    // both walls are drawn up out of the floor as they were, on one knee; but he looks along what he builds, over his own shoulder, and not between his knees
    // a frontier: he draws it. The star an inch over the floor, from beyond his left foot to beyond his right as far as the arm goes, one step into it, and he does not look at the line, he looks at them over it
    'Fire Wall': wi(.92, [[.214, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [2, 14, 0], spine: [4, 8, 0], chest: [4, 20, 0], eye: [6, -6, 0], root: [.04, -.16, -.04], kL: [.03, 0, .12], kR: [.02, 0, -.08], aR: [-.10, -.66, .74], fR: [-.30, -.50, .81], hR: [-.44, -.68, .58], aL: [.66, -.72, -.20], fL: [.40, .0, .92], hL: PAGE }],
      [.30, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [6, -4, 0], root: [0, -.30, .14], kL: [.04, 0, .36], kR: [.02, .03, -.14], aR: [.34, -.72, .60], fR: [.20, -.50, .84], hR: [-.04, -.74, .67] }, 'l'],
      [.42, { hips: [4, -12, 0], spine: [6, -8, 0], chest: [6, -18, 0], eye: [4, 4, 0], root: [-.04, -.34, .16], aR: [.84, -.54, .06], fR: [.78, -.46, .42], hR: [.28, -.72, .63], aL: [.84, -.20, .50], fL: [.60, .30, .74], hL: [.2, .7, .7] }, 'l'],
      [.60, { chest: [5, -20, 0], root: [-.04, -.33, .16], aR: [.86, -.50, .10], fR: [.80, -.40, .45], hR: [.32, -.66, .68] }, 'o'],
      [.78, { hips: [2, -2, 0], spine: [2, 0, 0], chest: [2, -4, 0], eye: O3, root: [0, -.10, .06], kL: [.02, .05, .14], kR: O3, aR: [.52, -.76, .39], fR: [.20, -.50, .84], hR: [.10, .80, .59], aL: [.70, -.70, .14], fL: [.44, -.06, .90], hL: PAGE }]]),
    // a shutter that has frozen to the sill: he goes down for it with bent knees, the staff level over the floor under the edge of it, and up it comes, first by the knees, then by the back, then over his head on a straight arm; he looks up along it whether it holds, and only then takes his hand away
    'Ice Wall': wi(.96, [[.214, 'whoosh'], [.42, 'cast']], [ SET,
      [.20, { hips: [16, 8, 0], spine: [6, 4, 0], chest: [4, 8, 0], eye: [10, 6, 0], root: [.02, -.44, .02], kL: [.10, 0, .16], kR: [.12, 0, -.10], aR: [.60, -.78, .20], fR: [.40, -.70, .59], hR: [.98, -.10, .16], aL: [.70, -.64, .32], fL: [.40, .0, .92], hL: PAGE }],
      [.31, { hips: [8, 4, 0], spine: [2, 2, 0], chest: [0, 4, 0], eye: [4, 0, 0], root: [.01, -.20, .03], aR: [.66, -.36, .66], fR: [.30, .10, .95], hR: [.98, .02, .20] }, 'l'],
      [.42, { hips: [-6, -4, 0], spine: [-6, -4, 0], chest: [-10, -8, 0], eye: [-16, 0, 0], root: [.0, .05, .0], kL: [.09, .05, .12], kR: [.10, .06, -.08], aR: [.40, .88, .26], fR: [.20, .97, .14], hR: [.96, .26, .08], aL: [.92, -.36, -.16], fL: [.84, .06, .54], hL: [.3, .7, .6] }, 'l'],
      [.60, { hips: [-8, -8, 0], spine: [-6, -4, 0], chest: [-12, -12, 0], eye: [-20, 0, 0], root: [-.02, -.03, -.08], kL: [.09, 0, .12], kR: [.10, 0, -.08], aR: [.48, .84, .24], fR: [.30, .94, .16], hR: [.93, .36, .0], aL: [.95, -.24, -.20], fL: [.88, .20, .42] }, 'o'],
      [.78, { hips: [0, -2, 0], spine: [0, 0, 0], chest: [0, -2, 0], eye: O3, root: [-.01, -.07, -.02], kL: [.04, .03, .04], kR: [.04, .03, -.03], aR: [.74, -.30, .60], fR: [.40, .10, .91], hR: [.40, .90, .16], aL: [.76, -.62, .12], fL: [.50, .0, .87], hL: PAGE }]]),
    // the cold is let in at the top and shut in: he draws himself up on one breath, and then he is as they find such people, stiff from the ankles up, knees together, both elbows out, the star beside his head and the book held off, and very much surprised; only the shoulders still creep up to his ears, and a shiver goes through him before it lets go
    'Deep Freeze': wi(1.12, [[.214, 'whoosh'], [.42, 'cast']], [ SET,
      [.22, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 0], eye: [-10, 0, 0], root: [.0, .05, -.02], kL: [-.02, .04, .0], kR: [-.02, .04, .02], aR: [.70, -.66, .30], fR: [.30, .20, .93], hR: [.10, .99, .06], aL: [.70, -.66, .30], fL: [.30, .40, .87], hL: PAGE }],
      [.36, { root: [.0, .07, -.02], chest: [-10, 0, 0] }],
      [.42, { hips: [4, -4, 0], spine: [0, -2, 3], chest: [-2, -4, 4], eye: [-16, 0, -6], root: [.02, -.17, -.04], kL: [-.05, 0, .10], kR: [-.05, 0, .0], aR: [.97, -.20, .14], fR: [.60, -.30, .74], hR: [.20, .97, .12], aL: [.97, -.10, -.10], fL: [.80, .30, .52], hL: [.3, .7, .6] }, 'l'],
      [.60, { chest: [-6, -5, 6], eye: [-20, 0, -10], root: [.02, -.15, -.05], aR: [.98, -.10, .14], aL: [.98, .04, -.12], hR: [.16, .98, .12] }, 'o'],
      [.65, { chest: [-6, -8, 6], root: [.04, -.16, -.05] }, 'l'], [.70, { chest: [-6, -1, 6], root: [.0, -.16, -.05] }, 'l'], [.75, { chest: [-6, -7, 6], root: [.03, -.17, -.05] }, 'l'],
      [.92, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], eye: [2, 0, 0], root: [.0, -.10, .0], kL: [.0, .03, .04], kR: [.0, .03, .0], aR: [.72, -.66, .20], fR: [.36, -.46, .81], hR: [.06, .99, .06], aL: [.72, -.68, .10], fL: [.48, -.04, .88], hL: PAGE }]]),
    // chop, stamp, cleave; the staff is given twice the time to come round in before the stamp; and he comes up again after the third, with the breast first
    'Spectral Blades': slowly(chain([cut('chop', { rate: 1.42 }), cut('stomp', { rate: 1.26 }), cut('cleave', { rate: 1.42 })], { gap: .18 }), .26, { dur: 1.36, home: 1.05 }),
  },
  signs: {
    // Confluence. A coal, a berg and a cloud go round his head, and he has had enough of them: one whole turn on his heels, the staff out level at the end of his arm, gathers all three, and with the last step of it he slings them. It takes him a step with it. Then he rings for them one by one: the coal bursts at the end of the sling; he hops back from it and comes down with both boots wide and the foot of the staff between them on the floor, and it is cold; the star goes up as high as an old man reaches, and the sky comes down on it, and he ducks
    signature: over(1.60, [[.16, 'whoosh'], [.50, 'cast'], [.80, 'whoosh'], [1.20, 'whoosh']], [
      [.13, { spine: [2, -10, 0], chest: [4, -26, 4], eye: [-16, 0, 0], aR: [.72, -.30, -.62], fR: [.70, -.10, -.70], hR: [.80, .10, -.60], aL: [.20, -.50, .84], fL: [-.40, .20, .90], hL: PAGE }],
      [.26, { spine: [0, 0, 0], chest: [2, -10, 0], aR: [.96, .06, -.26], fR: [.98, .10, -.16], hR: [.98, .14, -.14], aL: [.70, -.40, .58], fL: [.40, .30, .86] }, 's'],
      [.42, { spine: [0, 0, 0], chest: [2, -4, 0], aR: [.98, .12, .14], fR: [.97, .18, .16], hR: [.97, .16, .18], aL: [.90, -.16, -.10], fL: [.80, .20, .50], hL: [.4, .6, .7] }, 'l'],
      [.50, { spine: [6, 8, 0], chest: [10, 24, -4], aR: [.36, .06, .93], fR: [.16, .10, .98], hR: [.10, .20, .97], aL: [.90, -.30, -.40], fL: [.80, .10, .50] }, 'l'],
      [.58, { spine: [8, 12, 0], chest: [12, 32, -4], aR: [-.06, -.10, .99], fR: [-.30, -.10, .94], hR: [-.56, -.16, .80] }, 'o'],
      [.62, { hips: O3, root: [.22, -.10, .52], kL: [.18, .06, .50], kR: [-.44, 0, .60] }],
      [.68, { root: [.16, -.08, .50], kL: [.18, 0, .58], kR: [-.44, 0, .60] }],
      [.78, { hips: [-4, -4, 0], spine: [-8, -4, 0], chest: [-12, -8, 0], eye: [-4, 0, 0], root: [.02, .08, .30], kL: [.08, .08, .40], kR: [-.10, .12, .34], aR: [.62, .10, .78], fR: [.20, .66, .72], hR: [.24, .94, .22], aL: [.60, -.50, .62], fL: [.10, .30, .95], hL: PAGE }, 's'],
      [.90, { hips: [2, 4, 0], spine: [8, 4, 0], chest: [12, 8, 0], eye: [-8, 0, 0], root: [0, -.17, .02], kL: [.14, 0, .12], kR: [.14, 0, -.12], aR: [.50, -.76, .42], fR: [.16, -.66, .73], hR: [.06, .99, .10], aL: [.97, .06, .22], fL: [.90, .36, .24], hL: [.4, .6, .6] }, 'i'],
      [1.00, { hips: [3, 4, 0], chest: [14, 10, 0], eye: [-14, 0, 0], root: [0, -.20, .02], aR: [.50, -.76, .42], fR: [.16, -.68, .71], aL: [.96, .18, .20] }, 'o'],
      [1.14, { hips: [2, -6, 0], spine: [2, -4, 0], chest: [4, -8, 0], eye: [-10, 0, 0], root: [-.02, -.14, .02], aR: [.50, -.10, .86], fR: [.16, .40, .90], hR: [.06, .99, -.10], aL: [.66, -.60, .44], fL: [.30, .10, .95], hL: PAGE }],
      [1.28, { hips: [-8, -12, 0], spine: [-12, -8, 0], chest: [-18, -14, 4], eye: [-34, 0, 0], root: [-.04, .05, -.02], kL: [.14, .04, .12], kR: [.14, .06, -.12], aR: [.30, .90, .30], fR: [.10, .98, .12], hR: [.04, .99, .10], aL: [.86, -.30, -.40], fL: [.86, .10, .50] }, 'o'],
      [1.37, { spine: [4, -4, 0], chest: [8, -6, -3], eye: [-24, 0, 0], root: [-.02, -.16, .02], kL: [.14, 0, .12], kR: [.14, 0, -.12], aR: [.56, .30, .77], fR: [.24, .74, .62], hR: [.10, .99, .04], aL: [.70, -.50, .50], fL: [.10, .20, .97] }, 's'],
      [1.47, { hips: [-1, -6, 0], spine: [0, -2, 0], chest: [0, -4, 0], eye: [-10, 0, 0], root: [-.01, -.05, .0], kL: [.05, .05, .04], kR: [.14, 0, -.12], aR: [.52, -.34, .78], fR: [.24, .10, .96] }, 's'],
      [1.54, { kL: O3, kR: [.05, .05, -.05] }, 's'],
      [1.60, { hips: O3, spine: O3, chest: O3, eye: O3, root: O3, kR: O3, aR: WI.aR, fR: WI.fR, hR: WI.hR, aL: WI.aL, fL: WI.fL }, 's']],
    { parts: [ROUND], full: true, fade: .08, out: .3, late: { hips: .60, root: .60, kL: .60, kR: .60 } }),
    // Supernova. He asks it to look: the star of the staff held up to it, the book open on the other side to show it where, and he goes on growing after it, up on his toes and over to that side; and it does; and then all of it goes in, and so does he: book on the breast, staff across it, the head down between his shoulders, smaller and smaller round the knees, trembling; and at the end of it neither of them can hold it any longer. The book he has let go of behind him, it hangs from his arm like a broken wing. It flings him open, arms straight out and the face to the sky, and off his feet, and he comes down two paces back, on one knee, on the staff
    great: wi(1.82, [[.12, 'whoosh'], [.40, 'whoosh'], [.75, 'cast']], [
      [.10, { hips: [4, 0, 0], spine: [8, 0, 0], chest: [14, 0, 0], eye: [26, 0, 0], root: [0, -.20, .0], kL: [.04, 0, .06], kR: [.05, 0, -.04], aR: [.50, -.80, .30], fR: [.10, -.50, .86], hR: [.0, .99, .10], aL: [.50, -.80, .30], fL: [.10, -.30, .95], hL: PAGE }],
      [.24, { hips: [-6, 0, -3], spine: [-10, 0, -5], chest: [-14, 0, -7], eye: [-30, -8, 0], root: [-.05, .04, .04], kL: [.06, .05, .06], kR: [.07, .03, -.04], aR: [.72, .62, .30], fR: [.62, .76, .18], hR: [.56, .82, .10], aL: [.90, -.30, .30], fL: [.80, .20, .56], hL: [.3, .7, .6] }, 'o'],
      [.38, { hips: [-10, 0, -5], spine: [-14, 0, -8], chest: [-22, 0, -10], eye: [-40, -14, 0], root: [-.10, .10, .04], kL: [.10, .16, .08], kR: [.07, .08, -.04], aR: [.62, .76, .20], fR: [.54, .84, .06], hR: [.56, .82, -.06], aL: [.97, -.20, .14], fL: [.95, .10, .30] }, 's'],
      [.52, { hips: [14, 6, 0], spine: [18, 4, 0], chest: [24, 8, 0], neck: [10, 0, 0], head: [22, -8, 0], root: [0, -.46, -.02], kL: [.02, 0, .12], kR: [.03, .06, -.14], aR: [.44, -.66, .60], fR: [-.40, .10, .91], hR: [-.62, .77, .14], aL: [.90, -.10, -.42], fL: [.84, .10, -.53], hL: [.3, .8, .5] }, 's'],
      [.64, { hips: [18, 8, 0], spine: [22, 6, 0], chest: [30, 10, 0], neck: [14, 0, 0], head: [28, -8, 0], root: [0, -.62, -.06], kL: [.0, 0, .12], kR: [.02, .08, -.16], aR: [.40, -.70, .58], fR: [-.46, .06, .88], hR: [-.68, .72, .14] }, 's'],
      [.67, { chest: [32, 4, 3], root: [.01, -.63, -.06] }, 'l'], [.69, { chest: [30, 12, -3], root: [-.01, -.64, -.06] }, 'l'],
      [.76, { hips: [-16, -4, 0], spine: [-16, -4, 0], chest: [-24, -8, 0], neck: [-18, 0, 0], head: [-34, 0, 0], root: [0, .22, -.24], kL: [.22, .34, .30], kR: [.28, .40, .02], aR: [.98, .10, .12], fR: [.98, .10, .10], hR: [.90, .40, .16], aL: [.99, .06, .10], fL: [.98, .10, .14], hL: [.6, .7, .3] }, 'l'],
      [.84, { hips: [-20, -6, 0], chest: [-26, -10, 0], root: [0, .12, -.46], kL: [.18, .36, .10], kR: [.20, .10, -.56], aR: [.92, .16, -.36], fR: [.92, .20, -.32], hR: [.70, .70, .06], aL: [.97, .02, -.22], fL: [.96, .12, -.10] }, 'o'],
      [.98, { hips: [8, -14, 0], spine: [10, -8, 0], chest: [16, -14, 0], eye: [4, 0, 0], root: [-.02, -.50, -.50], kL: [.05, 0, -.10], kR: [.10, .06, -.80], aR: [.80, -.20, .56], fR: [.56, -.24, .79], hR: [.10, .99, .06], aL: [.84, -.20, .50], fL: [.50, .30, .80], hL: PAGE }, 'i'],
      [1.10, { hips: [12, -16, 0], spine: [11, -8, 0], chest: [15, -14, 0], neck: [-14, 0, 0], head: [-32, 10, 4], root: [-.02, -.57, -.56], kL: [.05, 0, -.10], kR: [.10, .06, -.84], aR: [.74, .02, .67], fR: [.50, -.16, .85], hR: [.08, .99, -.04], aL: [.60, -.70, .40], fL: [.20, -.10, .97] }, 'o'],
      [1.32, { hips: [6, -12, 0], spine: [8, -6, 0], chest: [12, -8, 0], eye: [-6, 0, 0], root: [-.03, -.32, -.30], kL: [.05, 0, -.10], kR: [.06, .16, -.50], aR: [.66, -.30, .68], fR: [.40, -.20, .89], hR: [.02, .99, -.04], aL: [.66, -.68, .30], fL: [.36, -.14, .92] }, 's'],
      [1.46, { hips: [2, -6, 0], spine: [4, -4, 0], chest: [6, -4, 0], eye: [-8, 0, 0], root: [-.03, -.16, -.14], kL: [.05, 0, -.10], kR: [.02, .0, -.06] }, 's'],
      [1.58, { hips: [1, -4, 0], spine: [2, -2, 0], chest: [4, -2, 0], eye: O3, root: [-.02, -.10, -.04], kL: [.02, .07, -.03], kR: [.02, 0, -.06] }, 's'],
      [1.68, { kL: O3 }, 's']], { full: true }),
  },
};
