import { O3, bent, act, late, poise, cast, warded } from './kit.js'; import WARD from './wizard_ward.js'; import { borne } from './borne.js';
import { made, line } from './made.js';
import { facing } from './face.js';
import { splice, chain, cut } from '../cuts.js';
import { move } from '../motion.js';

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
// how he stands, his right arm by the floor, the left one, with the book, by his breast, which looks 30 degrees to his right
const wz = borne({ yaw: -30, aR: [.68, -.69, -.26], fR: [.79, -.35, .51], hR: [-.14, .99, -.03], aL: [.05, -1, .03], fL: [.06, -.08, .99], hL: [.40, .19, .90] });
// The recorded legs stay on their spot; his go somewhere: a boot, or both, and the hips over it set out at a, are there at b, still there at c, home at d; in leg lengths, as in the stance
const paces = (a, b, c, d, to) => { const at = (P) => Object.fromEntries(['kL', 'kR', 'root'].map((k) => [k, P[k] || ST[k]])); return [[a, at(ST)], [b, at(to)], [c, at(to)], [d, at(ST)]]; };
export default warded({
  // he hangs a little on his staff, the brow already at the next page
  soft: .36,          // no deed gives the body back to the stand faster than this
  poise: poise(9, { root: [-.11, -.01, .03], hips: [0, -7, -8], spine: [-1, 2, 5], chest: [-3, 9, 9], neck: [-5, 0, 0], head: [-9, -5, -8], kL: [.03, 0, .02] }, { root: [-.05, 0, .01], hips: [0, -4, -5], chest: [0, 6, 5], head: [-4, 9, -2] }),
  stance: ST,
  runPose: { aR: [.50, -.84, -.10], fR: [.20, -.34, .92], hR: [.24, .50, -.83], aL: [.34, -.80, .40], fL: [-.20, .24, .95] },
  // the staff walks too: it is set down beside the left heel, he goes past it, and it is fetched along behind the right one
  gait: { step: 1.0, carry: { L: [4, 6], R: [13, 5], turn: [13, 8], hand: 1.5, late: .02, nod: [1.5, 1] }, walk: 1.9, lean: 5, runLean: 16, twist: .6, bob: 1.1, weave: .07, armSwing: .05, crouch: .03 },
  moves: { ward: true, idle: ['magic/idle'], track: { walk: .13 }, walk: { f: 'great/walk', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: [.7, .3, 0], spine: [.7, .6, .2], chest: [.7, .7, .3], neck: [.7, .9, .9], head: [.4, .9, .9], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], right: 1, left: [.9, .9, .8] }, rest: .7 },
  clips: {
    // the staff is laid under his arm like a lance, and he steps in behind it with the right boot and his whole age: hip, shoulder, star, and the book goes back to the ribs as the star goes out. Then he steps back again and stands it up
    swing1: wz(.62, ['rokoko/attack-single', [[0, .16], [.09, .31], [.22, .485], [.33, .51], [.36, 1.10, 'rokoko/attack-single', .515, .13], [.62, 1.56]]], cast(.22, .11), [...paces(.03, .19, .33, .50, { kR: [.02, 0, 1.06], root: [-.02, -.09, .36] }),
      [.10, { aR: [.50, -.62, -.60], fR: [.34, -.46, .82], hR: [.12, .22, .97], aL: [.24, -.92, .30], fL: [0, -.02, 1], hL: [.10, .40, .91] }],
      [.17, { aR: [.52, -.80, .10], fR: [.24, -.24, .94], hR: [-.04, .16, .99] }],
      [.22, { aR: [.42, -.64, .64], fR: [.10, -.02, .99], hR: [-.12, .12, .98], aL: [.34, -.92, -.20], fL: [.10, .02, .99], hL: [.10, .50, .86] }],
      [.34, { aR: [.40, -.60, .69], fR: [.08, .02, 1], hR: [-.10, .14, .98], aL: [.34, -.92, -.22], fL: [.08, .04, .99] }],
      [.46, { aR: [.52, -.68, .40], fR: [.30, -.26, .92], hR: [-.02, .72, .70] }]], { steps: [[.04, .20, 'R', .11], [.34, .51, 'R', .09, 0, 'home']] }),
    // the other way round: fetched from low beside him, up and across, and it stops dead at them on a straight arm
    swing2: act('magic/1h-attack1', [[0, .42], [.11, .56], [.23, .87], [.34, 1.0], [.62, 1.62]], cast(.23), { out: .26, full: true, aim: [[.12, { hR: null }], [.23, { hR: [-.10, .34, .93] }], [.36, { hR: [-.05, .50, .86] }], [.52, { hR: null }]] }),
    // both hands' worth of an old back on it: the staff goes up as high as he can reach, and all of that height is thrown down at them; the book is swung out to the left out of its way
    swing3: act('magic/2h-attack4', [[0, .34], [.18, .74], [.32, .97], [.46, 1.16], [.52, 2.62, 'magic/2h-attack4', 1.22, .16], [.86, 3.10]], cast(.32, .14), { out: .28, full: true, aim: [[.05, { hR: [.05, .99, .10], aL: [.50, -.80, .33], fL: [.26, .10, .96], hL: [.25, .40, .88] }], [.20, { hR: [.04, .97, -.22], aL: [.64, -.66, .40], fL: [.56, .10, .82] }],
      [.32, { hR: [-.10, .24, .96], aL: [.72, -.68, .14], fL: [.62, .02, .78], hL: [.40, .46, .79] }], [.44, { hR: [-.04, .28, .96], aL: [.72, -.68, .10], fL: [.60, .04, .80] }], [.52, { hR: [-.04, .32, .95] }], [.62, { aL: [.66, -.72, .20], fL: [.44, .02, .90] }], [.72, { hR: [.0, .90, .42] }], [.86, { hR: null, aL: null, fL: null, hL: null }]] }),
    // he lands a fish: the star is dipped in front of their feet, and what is under them comes up with it, over his shoulder, until his old back is bent the wrong way. None of the other three goes up. The recording is a man with a rod; the book stays at his ribs
    swing4: act('wizard/attack-haul-up', [[0, .24], [.14, .33], [.27, .47], [.42, .80], [.58, 1.10], [.90, 1.52]], [[.14, 'whoosh'], [.27, 'cast']], { fade: .09, home: .72, out: .32, steps: [[.14, .27, 'L', .07], [.50, .64, 'L', .05, 0, 'home']], keys: [[0, { ...FEET, ...HOME }],
      [.15, { ...FEET, aR: [.43, -.56, .71], fR: [.10, -.21, .97], hR: [.02, -.21, .98], aL: [.43, -.90, .04], fL: [.08, .21, .97], hL: [.1, .68, .73] }],
      [.27, { kL: [.02, 0, .34], aR: [.22, -.21, .95], fR: [-.07, .23, .97], hR: [-.11, .25, .96], aL: [.35, -.85, -.39], fL: [.05, -.18, .98] }, 'l'],
      [.34, { aR: [.15, .03, .99], fR: [-.06, .46, .89], hR: [-.04, .68, .73], aL: [.48, -.67, -.56], fL: [.43, -.29, .85] }, 'l'],
      [.42, { aR: [.21, .05, .98], fR: [.05, .56, .82], hR: [.39, .83, .40], aL: [.53, -.47, -.70], fL: [.66, -.29, .70] }, 'l'],
      [.53, { kL: [.02, 0, .34], aR: [.34, -.15, .93], fR: [.06, .35, .94], hR: [.85, .49, .21], aL: [.66, -.31, -.68], fL: [.79, -.23, .57] }, 'o'],
      [.64, { ...FEET, aR: [.39, -.24, .89], fR: [.08, .28, .96], hR: [.89, .42, .19], aL: [.68, -.42, -.60], fL: [.76, -.31, .58] }],
      [.80, HOME]] }),
    // the star is led once round over his head, left, behind, right, and let go at them over the front foot, the whole arm after it
    cast: wz(.74, 'push', [[.14, 'whoosh'], [.31, 'cast']], [
      [.11, { aR: [.20, -.14, .97], fR: [-.40, .44, .80], hR: [-.52, .84, .14], aL: [.20, -.93, .30], fL: [-.07, -.04, 1], hL: [.03, .38, .92] }],
      [.18, { aR: [.46, .30, .84], fR: [0, .92, .40], hR: [-.02, .84, -.54] }],
      [.25, { aR: [.76, .20, .62], fR: [.40, .84, .36], hR: [.58, .72, -.38], aL: [.43, -.90, .04], fL: [.47, 0, .88] }],
      [.32, { aR: [.36, .26, .90], fR: [.10, .36, .93], hR: [.04, .44, .90], aL: [.41, -.91, .09], fL: [.11, -.06, .99] }],
      [.44, { aR: [.32, .12, .94], fR: [.06, .22, .97], hR: [.02, .24, .97], aL: [.43, -.89, .14], fL: [.06, -.04, 1] }],
      [.58, { aR: [.44, -.54, .72], fR: [.14, -.20, .97], hR: [.05, .86, .50], aL: [.36, -.93, .07], fL: [.17, -.09, .98] }]]),
    // the star is laid back over the shoulder like the tip of a fishing rod and cast at them with the wrist: the elbow first, then the wood, last the star; and it whips on, down to his left knee, and the book goes behind the hip after it
    throw: wz(.58, 'fling', [[.1, 'whoosh'], [.22, 'throw']], [
      [.12, { aR: [.95, .19, .24], fR: [.47, .86, .21], hR: [.40, .56, -.72], aL: [.47, -.88, .10], fL: [.46, .03, .89], hL: [.54, .36, .76] }],
      [.18, { aR: [.67, .10, .73], fR: [.26, .70, .66], hR: [.26, .96, .04], aL: [.37, -.92, .13] }],
      [.23, { aR: [.46, .26, .85], fR: [.10, .44, .89], hR: [.10, .56, .82], aL: [.46, -.89, .04], fL: [.17, 0, .99] }],
      [.32, { aR: [.06, -.56, .82], fR: [-.34, -.60, .72], hR: [-.60, -.66, .46], aL: [.41, -.85, .32], fL: [.44, -.13, .89] }],
      [.45, { aR: [.50, -.66, .56], fR: [.18, -.20, .96], hR: [.12, .74, .66], aL: [.37, -.93, .09], fL: [.17, -.07, .98] }]]),
    // the staff is thrown across before him from hip to hip, level with the breast and well away from the beard, so that he looks over it, both feet set, the book pressed to the ribs behind it
    // something falls on him: he does what old men do in the rain: the open book over his head like a roof, the neck drawn in, the staff straight up beside him, and he waits until it is over
    guard2: act('wizard/block-book-roof', [[0, .05], [.13, .40], [.42, 1.0], [.60, 2.30]], [], { fade: .08, home: .46, out: .24, keys: [[0, { ...FEET, ...HOME, root: O3, chest: O3, head: O3 }],
      [.12, { ...FEET, aR: [.64, -.75, -.16], fR: [.72, -.56, .41], hR: [.08, .99, .07], aL: [.53, .59, .61], fL: [-.39, .79, -.46], hL: [-.66, .34, -.67], root: [0, .02, 0], chest: O3, head: O3 }],
      // and what falls on it is heavy: the elbow gives, the knees give, and he puts the roof back where it was
      [.17, { aL: [.56, .30, .77], fL: [-.62, .70, -.34], root: [-.02, -.12, -.02], chest: [5, 0, 5], head: [4, 0, 6] }, 'l'],
      [.21, { aL: [.55, .26, .79], fL: [-.64, .69, -.34], root: [-.02, -.15, -.02], chest: [6, 0, 6] }, 'o'],
      [.38, { aR: [.63, -.74, -.22], fR: [.75, -.55, .37], hR: [.07, .99, .07], aL: [.51, .61, .60], fL: [-.35, .78, -.52], hL: [-.61, .35, -.71], root: [0, .0, 0], chest: [0, 0, 0], head: O3 }],
      [.58, HOME]] }),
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
    // he drinks from the star: the book goes down to the hip and is forgotten, the staff is leaned to him, and what glows in it runs down to his lips over the back of his own hand, the head well back
    drink: wz(.96, 'aria', [[.38, 'cast']], [
      [.20, { aL: [.34, -.93, -.10], fL: [.24, -.80, .55], hL: [.20, .10, .97], aR: [.60, -.56, .57], fR: [-.10, .70, .71], hR: [.30, .93, .22], eye: [6, -6, 0] }],
      [.38, { aL: [.32, -.94, -.14], fL: [.22, -.86, .46], hL: [.20, 0, .98], aR: [.58, -.42, .70], fR: [-.42, .82, .39], hR: [.42, .90, .14], eye: [-14, -8, 4] }],
      [.60, { aL: [.32, -.94, -.14], fL: [.22, -.86, .46], aR: [.58, -.38, .72], fR: [-.44, .83, .34], hR: [.44, .89, .10], eye: [-22, -8, 5] }],
      [.78, { aL: [.16, -.96, .20], fL: [.12, -.40, .91], hL: [.30, .20, .93], aR: [.66, -.64, .40], fR: [.40, .10, .91], hR: [.10, .98, .14], eye: [4, 0, 0] }]]),
    // one breath, and then he is as tall as he used to be: staff and book flung wide, beard up
    roar: wz(1.05, 'roar', [[.22, 'roar'], [.3, 'cast']], [
      [.17, { aR: [.36, -.74, .56], fR: [-.10, -.20, .97], hR: [-.10, .99, .06], aL: [.24, -.84, .48], fL: [-.46, .20, .87], hL: [0, .60, .80] }],
      [.30, { aR: [.82, .10, .56], fR: [.56, .56, .61], hR: [.16, .98, .08], aL: [.84, .06, .54], fL: [.66, .54, .52], hL: [.30, .80, .52] }],
      [.56, { aR: [.86, .22, .46], fR: [.52, .70, .49], hR: [.20, .98, .04], aL: [.88, .16, .45], fL: [.62, .62, .48] }]], { open: true }),
    // the star is dipped to the floor like a hook into a well, and what hangs on it is hauled up over his head with all his back
    raise: wz(.94, 'haul', [[.16, 'whoosh'], [.38, 'cast']], [
      [.19, { aR: [.44, -.60, .66], fR: [.12, -.30, .95], hR: [.06, -.50, .86], aL: [.47, -.88, .07], fL: [.06, .05, 1], hL: [.05, .38, .92] }],
      [.29, { aR: [.46, -.10, .88], fR: [.14, .30, .94], hR: [.06, .30, .95] }],
      [.39, { aR: [.36, .74, .56], fR: [.08, .84, .53], hR: [.02, .97, .26], aL: [.41, -.91, -.03], fL: [.46, .05, .89] }],
      [.62, { aR: [.34, .84, .42], fR: [.06, .94, .33], hR: [0, 1, -.02], aL: [.44, -.90, -.07] }],
      [.78, { aR: [.48, -.20, .85], fR: [.16, .10, .98], hR: [.05, 1, .02], aL: [.38, -.92, .01] }]]),
    // round over his head like an axe on a long handle, the star goes into the floor and he comes down behind it on a bent front leg, the back straight
    slam: wz(.96, 'fell', [[.18, 'whoosh'], [.36, 'hit']], [
      [.12, { aR: [.91, -.23, .34], fR: [.40, .50, .77], hR: [.40, .80, -.44], aL: [.42, -.90, .05], fL: [.42, .05, .91], hL: [.51, .35, .78] }],
      [.24, { aR: [.42, .80, .42], fR: [.10, .94, .32], hR: [.10, .50, -.86], aL: [.54, -.83, .13], fL: [.44, .10, .89] }],
      [.31, { aR: [.38, .30, .87], fR: [.06, .40, .91], hR: [.04, .70, .71], aL: [.54, -.81, .23] }],
      [.37, { aR: [.50, -.52, .69], fR: [.10, -.30, .95], hR: [-.36, -.25, .90], aL: [.43, -.86, .26], fL: [.12, -.07, .99], hL: [.15, .47, .87] }],
      [.56, { aR: [.48, -.56, .67], hR: [-.36, -.29, .89], aL: [.37, -.84, .40] }],
      [.76, { aR: [.46, -.62, .63], fR: [.14, -.30, .94], hR: [.04, .60, .80], aL: [.38, -.91, .16], fL: [.18, -.02, .98], hL: [.18, .36, .92] }]]),
    // he puts the staff between himself and them, aslant, star up on the right and foot down on the left below the book, and shoves with both arms and one long step
    push: wz(.62, 'hold', [[.09, 'whoosh'], [.21, 'cast']], [
      [.12, { aR: [.67, -.74, .11], fR: [0, .30, .95], hR: [.62, .76, .16], aL: [.32, -.94, .07], fL: [-.14, .14, .98], hL: [.18, .60, .78] }],
      [.18, { aR: [.46, -.40, .79], fR: [.06, .16, .99], hR: [.70, .70, .10], aL: [.22, -.84, .49], fL: [0, .12, .99] }],
      [.22, { aR: [.32, -.12, .94], fR: [.08, .02, 1], hR: [.74, .66, .10], aL: [.27, -.76, .60], fL: [.09, .05, .99], hL: [.27, .66, .70] }],
      [.35, { aR: [.28, -.06, .96], fR: [.08, .06, .99], hR: [.76, .64, .06], aL: [.32, -.73, .61] }],
      [.49, { aR: [.48, -.60, .64], fR: [.16, -.26, .95], hR: [.34, .93, .12], aL: [.33, -.92, .23], fL: [.24, -.05, .97], hL: [.27, .35, .90] }]]),
    // the staff is set up straight between himself and them like a gatepost, and the book laid against it
    guard: wz(.41, ['magic/block-react-large', [[0, .04], [.41, .70]]], [], [
      [.06, { aR: [.30, -.34, .89], fR: [-.26, .26, .93], hR: [-.06, .99, -.04], aL: [.24, -.60, .76], fL: [-.30, .50, .81] }],
      [.30, { aR: [.32, -.42, .85], fR: [-.24, .22, .95], hR: [-.06, .99, 0], aL: [.24, -.64, .73], fL: [-.28, .46, .84] }]], { fade: .05, out: .28 }),
    // the staff is held upright before him, he goes up to it, and the brow is laid against the wood; the lips move, and he stays there as long as it takes, on his feet
    pray: wz(2.5, ['axe/unarmed-idle-looking1', [[0, 3.1], [1.0, 4.2], [2.5, 5.8]]], [[1.0, 'cast']], [
      [.55, { aR: [.34, -.30, .89], fR: [-.24, .36, .90], hR: [0, .99, .03], bow: [2, 0, 0], eye: [8, 0, 0] }], [1.0, { aR: [.26, -.34, .90], fR: [-.44, .52, .73], hR: [.02, .99, -.06], aL: [.46, -.86, .20], fL: [-.20, -.10, .97], bow: [15, 9, 0], eye: [26, 6, 5] }], [1.62, { aR: [.26, -.34, .90], fR: [-.44, .52, .73], hR: [.02, .99, -.06], aL: [.44, -.87, .22], fL: [-.24, -.12, .96], bow: [17, 10, 0], eye: [30, 6, 6] }], [2.05, { aR: [.40, -.30, .87], fR: [0, .24, .97], hR: [.02, .99, .04], bow: [2, 0, 0], eye: [4, 0, 0] }]], { fade: .2, out: .4 }),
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
      [.62, { hips: [16, 10, 0], spine: [12, 6, 0], chest: [18, 12, 0], eye: [20, 0, 0], root: [0, -.38, .08], kL: [.07, 0, .36], kR: [.07, .08, -.34], aR: [.36, -.50, .79], fR: [.08, -.30, .95], hR: [.02, -.24, .97], aL: [.88, -.44, -.18], fL: [.82, -.04, .57] }, 'l'],
      [.74, { hips: [16, 8, 0], spine: [12, 6, 0], chest: [16, 10, 0], eye: [12, 0, 0], root: [0, -.32, .07], aR: [.40, -.46, .79], hR: [.04, .10, .99], aL: [.90, -.10, .0] }, 'o'],
      [.86, { hips: [6, 2, 0], spine: [6, 0, 0], chest: [8, 2, 0], eye: [4, 0, 0], root: [0, -.20, .05], kL: [.03, .02, .18], kR: [.03, .04, -.14], aR: [.48, -.66, .57], fR: [.16, -.40, .90], hR: [.06, .80, .60], aL: [.72, -.68, .10], fL: [.46, .0, .89], hL: PAGE }]], { full: true }),
    // he runs like somebody whose hat is on fire: the whole back goes ahead, one stride as long as he is, the staff level beside him with the star first, the book held out on the other side
    dash: wz(.40, ['magic/sprint-forward', [[0, .02], [.40, .56]]], [[.02, 'whoosh']], [
      [.08, { aR: [.60, -.72, -.34], fR: [.44, -.76, .48], hR: [.24, .26, .94], aL: [.60, -.76, .26], fL: [.10, .10, .99], hL: [.10, .60, .79] }],
      [.30, { aR: [.60, -.70, -.38], fR: [.44, -.78, .44], hR: [.24, .24, .94], aL: [.62, -.74, .26], fL: [.14, .12, .98], hL: [.10, .60, .79] }]], { fade: .05, full: true, back: .5 }),
    // he turns with the staff at the end of his arm like a boy with a bucket, the book far out on the other side; one goes up as the other goes down, and the knees change with them
    whirl: Object.assign(wi(.74, [], [
      [.01, { hips: [4, 0, 6], spine: [4, 6, 4], chest: [4, 10, 4], eye: [4, 24, 0], root: [.03, -.14, 0], kL: [.10, 0, .14], kR: [.09, .20, -.14], aR: [.94, .24, .10], fR: [.94, .30, .06], hR: [.92, .36, -.10], aL: [.90, -.40, .10], fL: [.90, -.20, .30], hL: [.4, .7, .5] }],
      [.19, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [8, 14, 0], eye: [10, 28, 0], root: [0, -.30, 0], kL: [.12, .10, .10], kR: [.12, .04, -.12], aR: [.98, -.04, .10], fR: [.98, .0, .06], hR: [.98, .04, -.12], aL: [.96, -.10, .10], fL: [.94, .10, .24] }],
      [.37, { hips: [4, 0, -6], spine: [4, 6, -4], chest: [4, 10, -4], eye: [4, 24, 0], root: [-.03, -.14, 0], kL: [.09, .22, -.10], kR: [.10, 0, .14], aR: [.92, -.36, .10], fR: [.94, -.30, .06], hR: [.95, -.24, -.12], aL: [.92, .26, .10], fL: [.88, .40, .20] }],
      [.56, { hips: [10, 0, 0], spine: [6, 8, 0], chest: [8, 14, 0], eye: [10, 28, 0], root: [0, -.30, 0], kL: [.12, .04, -.10], kR: [.12, .10, .10], aR: [.98, -.04, .10], fR: [.98, .0, .06], hR: [.98, .04, -.12], aL: [.96, -.10, .10], fL: [.94, .10, .24] }],
      [.74, { hips: [4, 0, 6], spine: [4, 6, 4], chest: [4, 10, 4], eye: [4, 24, 0], root: [.03, -.14, 0], kL: [.10, 0, .14], kR: [.09, .20, -.14], aR: [.94, .24, .10], fR: [.94, .30, .06], hR: [.92, .36, -.10], aL: [.90, -.40, .10], fL: [.90, -.20, .30], hL: [.4, .7, .5] }]], { hold: true, fade: .12 }), { loop: true, slide: true, hold: false }),
    // the star is held out to them level with the breast and does not want to stay there: it climbs, and he goes back on to the hind leg with it, he bends it down again and his whole weight comes forward after it; the book is kept low, out of the glare
    channel: wz(.84, ['magic/2h-attack3', [[0, 1.60], [.42, 2.10], [.84, 1.60]]], [[.1, 'cast']], [
      [0, { aR: [.34, -.20, .92], fR: [.06, .06, 1], hR: [.02, .06, 1], aL: [.36, -.86, .36], fL: [.10, -.04, .99], hL: [.20, .45, .87], bow: [6, 0, 0], root: [0, -.10, .06] }],
      [.21, { aR: [.38, .06, .92], fR: [.10, .22, .97], hR: [.02, .26, .97], aL: [.44, -.86, .26], fL: [.18, .10, .98], bow: [0, 0, 0], root: [-.02, -.06, -.02] }],
      [.42, { aR: [.34, -.26, .90], fR: [.04, .02, 1], hR: [0, 0, 1], aL: [.32, -.88, .35], fL: [.08, -.08, .99], bow: [8, 0, 0], root: [0, -.12, .08] }],
      [.63, { aR: [.36, -.02, .93], fR: [.08, .16, .98], hR: [.02, .20, .98], aL: [.40, -.86, .30], fL: [.16, .04, .99], bow: [2, 0, 0], root: [-.01, -.07, 0] }],
      [.84, { aR: [.34, -.20, .92], fR: [.06, .06, 1], hR: [.02, .06, 1], aL: [.36, -.86, .36], fL: [.10, -.04, .99], hL: [.20, .45, .87], bow: [6, 0, 0], root: [0, -.10, .06] }]], { loop: true, fade: .14 }),
  },
  skills: {
    // he stamps: the right knee comes up under the robe, and boot and staff strike the floor together; then it is in him too: everything he holds stands away from him, and he shakes with it twice before it lets him go
    'Static Field': wz(1.04, 'drop', [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { aR: [.60, -.06, .80], fR: [.30, .60, .74], hR: [.10, .99, .06], aL: [.30, -.76, .58], fL: [0, .16, .99], hL: [.14, .37, .92] }],
      [.35, { aR: [.60, -.60, .53], fR: [.36, -.44, .82], hR: [.06, 1, .04], aL: [.42, -.84, .34], fL: [.34, -.10, .93] }],
      [.45, { aR: [.88, -.10, .46], fR: [.74, .36, .57], hR: [.44, .88, .20], aL: [.86, -.10, .50], fL: [.76, .42, .50], hL: [.36, .70, .62] }],
      [.54, { aR: [.88, .06, .47], fR: [.70, .46, .55], hR: [.36, .92, .16], aL: [.86, -.26, .44], fL: [.80, .28, .53] }],
      [.63, { aR: [.90, -.20, .38], fR: [.76, .26, .60], hR: [.48, .86, .20], aL: [.88, .04, .47], fL: [.72, .50, .48] }],
      [.76, { aR: [.78, -.50, .38], fR: [.50, -.06, .86], hR: [.22, .97, .12], aL: [.56, -.76, .33], fL: [.44, .06, .90], hL: [.25, .35, .90] }]], { open: true, steps: [[.08, .36, 'R', .30], [.76, .92, 'R', .05, 0, 'home']] }),
    // fire runs along the floor and he mows it from the hips, standing up, the star a hand above the boards; from the right to the left, and all the way back
    'Flame Wave': wz(1.90, 'sweep', [[.16, 'whoosh'], [.3, 'cast']], [
      [.17, { aR: [.80, -.56, -.20], fR: [.66, -.50, .56], hR: [.66, -.34, .67], aL: [.43, -.90, .05], fL: [.49, 0, .87], hL: [.56, .36, .74] }],
      [.30, { aR: [.56, -.50, .66], fR: [.24, -.44, .87], hR: [.16, -.36, .92], aL: [.55, -.80, -.23], fL: [.62, 0, .78], hL: [.45, .54, .71] }],
      [.55, { aR: [.40, -.54, .74], fR: [0, -.44, .90], hR: [-.20, -.36, .91], aL: [.66, -.70, -.28], fL: [.74, 0, .67] }],
      [.80, { aR: [.24, -.50, .83], fR: [-.30, -.36, .88], hR: [-.60, -.32, .73], aL: [.74, -.60, -.30], fL: [.80, .08, .60] }],
      [1.08, { aR: [.50, -.54, .68], fR: [.16, -.46, .87], hR: [.10, -.36, .93], aL: [.68, -.70, -.22], fL: [.72, .06, .69] }],
      [1.38, { aR: [.80, -.46, .40], fR: [.66, -.40, .64], hR: [.70, -.32, .64], aL: [.55, -.79, -.27], fL: [.65, .20, .73] }],
      [1.66, { aR: [.64, -.70, .32], fR: [.32, -.30, .90], hR: [.20, .70, .68], aL: [.38, -.92, .02], fL: [.36, -.05, .93], hL: [.33, .35, .88] }]]),
    // not a ray but a pour: the staff is held high over the shoulder and tipped, the star hangs down over them like the lip of a crucible, he leans back against the weight, and it gets away from him a little every time
    'Inferno Beam': wz(2.90, 'hold', [[.14, 'whoosh'], [.3, 'cast']], [
      [.16, { aR: [.81, -.58, .11], fR: [.40, .50, .77], hR: [.24, .60, .76], aL: [.37, -.93, .10], fL: [.31, .05, .95], hL: [.49, .35, .80] }],
      [.30, { aR: [.52, .56, .64], fR: [.14, .50, .85], hR: [-.04, -.36, .93], aL: [.45, -.82, .35], fL: [.26, .10, .96], hL: [.27, .45, .85] }],
      [.72, { aR: [.48, .36, .80], fR: [.10, .26, .96], hR: [-.10, -.50, .86], aL: [.52, -.78, .35] }],
      [1.10, { aR: [.56, .66, .50], fR: [.18, .60, .78], hR: [.04, -.26, .96], aL: [.46, -.85, .24] }],
      [1.50, { aR: [.46, .30, .83], fR: [.08, .24, .97], hR: [-.12, -.54, .83], aL: [.50, -.77, .40] }],
      [1.90, { aR: [.56, .66, .50], fR: [.18, .60, .78], hR: [.06, -.24, .97], aL: [.48, -.85, .19] }],
      [2.30, { aR: [.46, .30, .83], fR: [.08, .24, .97], hR: [-.10, -.56, .82], aL: [.51, -.78, .36] }],
      [2.62, { aR: [.52, -.50, .69], fR: [.18, -.10, .98], hR: [.10, .60, .79], aL: [.39, -.92, .08], fL: [.24, -.05, .97], hL: [.22, .36, .91] }]], { out: .25 }),
    // the star is drawn low round his feet, picks up the cold there, and is flicked up at them with the wrist while he already steps back from it, the book shut and pressed to the heart: he knows how cold it is
    'Frost Bolt': wz(.52, 'push', [[.1, 'whoosh'], [.22, 'cast']], [...paces(.05, .20, .30, .46, { kR: [.02, 0, -.46], root: [-.03, -.08, -.20] }),
      [.115, { aR: [.60, -.74, .30], fR: [.40, -.56, .72], hR: [.56, -.60, .57], aL: [.20, -.92, .33], fL: [-.40, .16, .90], hL: [-.20, .70, .69] }],
      [.175, { aR: [.42, -.66, .62], fR: [.10, -.36, .93], hR: [.10, -.36, .93] }],
      [.225, { aR: [.30, -.16, .94], fR: [-.06, .28, .96], hR: [-.06, .38, .92], aL: [.26, -.96, .06], fL: [-.62, .30, .72], hL: [-.34, .88, .33] }],
      [.30, { aR: [.30, -.06, .95], fR: [-.06, .46, .89], hR: [-.06, .64, .77] }]], { homeward: .30, steps: [[.05, .21, 'R', .05], [.32, .48, 'R', .05, 0, 'home']] }),
    // a whip with a wooden handle: from behind the right ear, flat across all of them, and it stops dead over the left foot so that the end cracks
    'Chain Lightning': wz(.70, 'swing', [[.12, 'whoosh'], [.24, 'cast']], [
      [.13, { aR: [.95, .21, -.21], fR: [.51, .77, .38], hR: [.60, .50, -.62], aL: [.47, -.88, .10], fL: [.47, .10, .88], hL: [.61, .37, .70] }],
      [.19, { aR: [.74, .10, .66], fR: [.50, .20, .84], hR: [.80, .20, .56], aL: [.34, -.89, .29] }],
      [.24, { aR: [.28, -.06, .96], fR: [-.10, .04, .99], hR: [-.30, .04, .95], aL: [.47, -.85, .23], fL: [-.03, .10, .99] }],
      [.36, { aR: [.12, -.10, .99], fR: [-.24, 0, .97], hR: [-.62, .02, .78] }],
      [.54, { aR: [.38, -.60, .70], fR: [.06, -.20, .98], hR: [-.16, .80, .58], aL: [.37, -.92, .12], fL: [.12, -.06, .99] }]]),
    // something heavy lies in the cradle of the staff; he turns away with it, and it takes a step of the right boot with hip and shoulder behind it before it will roll away from him
    'Ball Lightning': wz(.68, 'twist', [[.12, 'whoosh'], [.26, 'cast']], [...paces(.10, .24, .40, .60, { kR: [.03, 0, .86], root: [-.02, -.10, .32] }),
      [.14, { aR: [.56, -.80, -.20], fR: [.20, -.50, .84], hR: [.06, -.30, .95], aL: [.26, -.95, -.15], fL: [.40, -.20, .90], hL: [.35, .58, .74] }],
      [.21, { aR: [.40, -.70, .59], fR: [.08, -.10, .99], hR: [.02, 0, 1], aL: [.33, -.92, .23], fL: [.14, -.04, .99] }],
      [.27, { aR: [.26, -.06, .96], fR: [.04, .30, .95], hR: [0, .34, .94], aL: [.40, -.87, .28], fL: [.24, .05, .97], hL: [.23, .44, .87] }],
      [.40, { aR: [.34, -.46, .82], fR: [.12, -.10, .99], hR: [.04, -.22, .98], aL: [.40, -.72, .57], fL: [.16, .24, .96] }],
      [.54, { aR: [.44, -.56, .70], fR: [.14, -.10, .98], hR: [.04, .86, .50], aL: [.33, -.92, .20], fL: [.14, -.04, .99], hL: [.18, .36, .92] }]], { steps: [[.10, .25, 'R', .10], [.42, .60, 'R', .08, 0, 'home']] }),
    // he hooks the star into the cloud, on his toes, and pulls the weather down on them with his whole weight, as one pulls a stiff blind
    'Thunderstorm': wz(.92, 'call', [[.18, 'whoosh'], [.42, 'cast']], [
      [.24, { aR: [.30, .90, .30], fR: [.10, .98, .16], hR: [0, .98, .20], aL: [.40, -.92, .04], fL: [.37, 0, .93], hL: [.36, .35, .87] }],
      [.34, { aR: [.32, .88, .36], fR: [.10, .94, .32], hR: [0, .92, .40] }],
      [.42, { aR: [.40, -.30, .87], fR: [.10, .10, .99], hR: [.02, .56, .83], aL: [.55, -.83, -.06], fL: [.24, .16, .96] }],
      [.58, { aR: [.44, -.50, .74], fR: [.12, .10, .99], hR: [.02, .40, .92], aL: [.59, -.81, -.01] }],
      [.76, { aR: [.48, -.70, .53], fR: [.16, -.30, .94], hR: [.05, .90, .44], aL: [.38, -.92, .02], fL: [.25, -.05, .97] }]]),
    // he stirs the air over his own head with the long spoon, the hips going the other way round, faster than one would think, and does not stop when it has flown off: once more round, slower, on his toes
    'Tempest Cyclone': wz(.98, 'sweep', [[.14, 'whoosh'], [.36, 'cast']], [
      [.10, { aR: [.40, .60, .70], fR: [-.10, .90, .42], hR: [-.60, .30, .74], aL: [.24, -.88, .41], fL: [.02, .05, 1], hL: [.06, .38, .92] }],
      [.18, { aR: [.30, .84, .44], fR: [0, .96, .28], hR: [-.50, .50, -.70], aL: [.49, -.86, .15] }],
      [.26, { aR: [.60, .76, .26], fR: [.36, .91, .20], hR: [.95, .16, .26], aL: [.43, -.90, .02] }],
      [.36, { aR: [.42, .80, .42], fR: [.16, .96, .24], hR: [.20, .14, .97], aL: [.43, -.78, .45], fL: [.21, .05, .98], hL: [.25, .51, .82] }],
      [.46, { aR: [.34, .70, .62], fR: [0, .90, .43], hR: [-.64, .44, .62], aL: [.49, -.72, .49] }],
      [.60, { aR: [.50, .84, .20], fR: [.24, .97, .10], hR: [.30, .70, -.64], aL: [.72, -.70, .01] }],
      [.78, { aR: [.66, -.30, .68], fR: [.30, .10, .95], hR: [.24, .97, .10], aL: [.41, -.91, -.02], fL: [.41, -.05, .91], hL: [.37, .35, .86] }]]),
    // this one is aimed: the staff lies along his cheek at the height of the shoulder, the book flat under the shaft for a rest, one eye shut; and every beat of it drives the old man back on to his hind leg, and he comes forward again
    'Disintegrate Beam': wz(2.50, 'stab', [[.16, 'whoosh'], [.3, 'cast']], [
      [.17, { aR: [.91, -.34, -.23], fR: [.20, .46, .86], hR: [-.06, .44, .90], aL: [.36, -.93, .11], fL: [.28, .05, .96], hL: [.45, .35, .82] }],
      [.30, { aR: [.88, -.15, .44], fR: [-.10, .06, .99], hR: [-.10, .02, .99], aL: [.43, -.85, .29], fL: [.25, 0, .97] }],
      [.48, { aR: [.96, -.23, .18], fR: [-.10, .10, .99], hR: [-.10, .08, .99], aL: [.40, -.88, .26] }],
      [.84, { aR: [.86, -.13, .49], fR: [-.10, .04, .99], hR: [-.12, 0, .99], aL: [.46, -.84, .27] }],
      [.96, { aR: [.96, -.23, .16], hR: [-.06, .09, .99], aL: [.39, -.88, .27] }],
      [1.34, { aR: [.86, -.13, .49], hR: [-.10, 0, .99], aL: [.46, -.84, .27] }],
      [1.46, { aR: [.96, -.25, .11], hR: [-.10, .10, .99], aL: [.39, -.88, .27] }],
      [1.84, { aR: [.86, -.13, .49], hR: [-.12, -.02, .99], aL: [.48, -.84, .24] }],
      [2.16, { aR: [.62, -.60, .50], fR: [.24, -.10, .97], hR: [.06, .70, .71], aL: [.37, -.93, .04], fL: [.33, -.05, .94], hL: [.31, .35, .88] }]], { out: .25 }),
    // the staff is laid level over his head with the star at them, the book held away on the other side, and he straightens under it: first the back, then what the years had taken off him
    'Archon Form': wz(1.14, 'power', [[.18, 'whoosh'], [.42, 'cast']], [
      [.09, { aR: [.62, -.70, .35], fR: [.44, -.04, .90], hR: [-.34, .70, .62], aL: [.62, -.76, .18], fL: [.56, .04, .83], hL: [.34, .37, .87] }],
      [.18, { aR: [.56, -.60, .57], fR: [.24, .20, .95], hR: [-.56, .20, .80], aL: [.72, -.66, .20], fL: [.66, .10, .74] }],
      [.31, { aR: [.60, .30, .74], fR: [.22, .84, .50], hR: [-.50, .12, .86], aL: [.80, -.44, .40], fL: [.70, .20, .69] }],
      [.42, { aR: [.46, .84, .28], fR: [.10, .99, .12], hR: [-.46, .10, .88], aL: [.86, -.18, .48], fL: [.82, .26, .50], hL: [.36, .70, .62] }],
      [.74, { aR: [.42, .88, .22], fR: [.08, .99, .10], hR: [-.46, .20, .86], aL: [.88, -.06, .47], fL: [.80, .42, .42] }]], { open: true }),
    // the bell rope of the sky. Both hands go up to it, the staff in the one and the book beside it, he draws himself up on it, and rings: down with all he weighs, and the star points out whom it is for
    'Armageddon': wz(1.56, 'drop', [[.24, 'whoosh'], [.44, 'cast'], [.84, 'whoosh']], [
      [.18, { aR: [.40, .88, .26], fR: [.02, .98, .20], hR: [.20, .97, -.10], aL: [.74, -.53, .41], fL: [.02, .43, .90], hL: [.28, .58, .77] }],
      [.33, { aR: [.38, .90, .20], aL: [.79, -.53, .31] }],
      [.44, { aR: [.46, -.30, .84], fR: [.10, -.10, .99], hR: [.08, .95, .30], aL: [.42, -.90, .15], fL: [.13, -.18, .97], hL: [.13, .46, .88] }],
      [.58, { aR: [.48, -.42, .77], fR: [.12, -.20, .97], hR: [.08, .92, .38], aL: [.46, -.88, .13], fL: [.12, -.15, .98] }],
      [.80, { aR: [.44, .84, .30], fR: [.10, .97, .20], hR: [.24, .97, -.10], aL: [.67, -.73, .18], fL: [.39, .27, .88], hL: [.40, .53, .75] }],
      [.95, { aR: [.32, -.20, .93], fR: [.04, .06, 1], hR: [0, .24, .97], aL: [.50, -.84, .20], fL: [.10, -.07, .99], hL: [.14, .54, .83] }],
      [1.12, { aR: [.34, -.30, .89], fR: [.04, -.02, 1], hR: [0, .10, .99], aL: [.51, -.82, .25] }],
      [1.34, { aR: [.50, -.70, .50], fR: [.18, -.40, .90], hR: [.08, .90, .42], aL: [.39, -.91, .11], fL: [.24, -.03, .97], hL: [.22, .36, .91] }]]),
    // he draws himself up to a post, staff and book close before him; drops his weight on both boots so that the foot of the staff strikes the floor, and smooths the cold over the ground to both sides with the whole length of his arms, as one smooths a sheet
    'Frost Nova': wz(1, 'drop', [[.2, 'whoosh'], [.36, 'cast']], [
      [.18, { aR: [.36, .02, .93], fR: [0, .66, .75], hR: [.02, 1, .06], aL: [.26, -.60, .75], fL: [-.35, .40, .85], hL: [.05, .60, .80] }],
      [.37, { aR: [.38, -.60, .70], fR: [.08, -.44, .90], hR: [.02, 1, .06], aL: [.34, -.90, .26], fL: [-.10, -.10, .99], hL: [.05, .70, .70] }],
      [.54, { aR: [.72, -.56, .40], fR: [.66, -.36, .66], hR: [.12, .99, .08], aL: [.76, -.54, .36], fL: [.84, -.12, .52], hL: [.30, .70, .65] }],
      [.70, { aR: [.78, -.50, .36], fR: [.76, -.28, .58], hR: [.14, .99, .06], aL: [.84, -.46, .28], fL: [.92, -.06, .38], hL: [.34, .72, .60] }]], { open: true }),
    // he draws a gateway before himself with the star at the end of his arm, from beside the left foot over the top of it down to the right, and closes the book on it
    'Prismatic Ward': wz(1.02, 'bless', [[.18, 'whoosh'], [.42, 'cast']], [
      [.14, { aR: [.10, -.50, .86], fR: [-.30, -.10, .95], hR: [-.60, -.50, .62], aL: [.44, -.88, .18], fL: [-.05, .05, 1], hL: [-.04, .40, .91] }],
      [.24, { aR: [.14, .10, .98], fR: [-.10, .30, .95], hR: [-.56, .60, .57], aL: [.33, -.91, .26] }],
      [.33, { aR: [.36, .26, .90], fR: [.20, .40, .89], hR: [.36, .74, .57], aL: [.40, -.90, .15] }],
      [.42, { aR: [.76, -.16, .63], fR: [.60, -.10, .79], hR: [.72, .64, .26], aL: [.53, -.83, .19], fL: [.37, .15, .92], hL: [.38, .63, .68] }],
      [.64, { aR: [.80, -.30, .52], fR: [.60, -.20, .77], hR: [.80, .56, -.08], aL: [.57, -.79, .21], fL: [.37, .20, .91], hL: [.36, .66, .66] }],
      [.84, { aR: [.76, -.56, .20], fR: [.60, -.24, .76], hR: [.40, .90, -.12], aL: [.36, -.93, .09], fL: [.30, -.05, .95], hL: [.31, .35, .88] }]]),
    // he takes the globe off its stand: the star is heaved up on straight legs with the whole back, held there while he looks for the country, and dropped on it from the full height of the arm, so that he goes down after it
    'Meteor': wz(1.04, 'hurl', [[.22, 'whoosh'], [.36, 'cast']], [
      [.10, { aR: [.51, -.81, .30], fR: [.20, .10, .97], hR: [.20, .80, .56], aL: [.12, -.95, .28], fL: [-.15, 0, .99], hL: [.07, .38, .92] }],
      [.24, { aR: [.44, .86, .26], fR: [.16, .96, .22], hR: [.10, .99, -.06], aL: [.47, -.83, .31], fL: [.30, .20, .93] }],
      [.30, { aR: [.42, .60, .68], fR: [.12, .60, .79], hR: [.08, .72, .69] }],
      [.37, { aR: [.34, -.46, .82], fR: [.06, -.36, .93], hR: [0, -.40, .92], aL: [.48, -.87, .08], fL: [.22, -.09, .97], hL: [.29, .53, .80] }],
      [.52, { aR: [.32, -.60, .73], fR: [.04, -.44, .90], hR: [0, -.46, .89], aL: [.49, -.85, .18], fL: [.20, -.04, .98] }],
      [.74, { aR: [.46, -.66, .60], fR: [.16, -.36, .92], hR: [.08, .30, .95], aL: [.46, -.89, -.03], fL: [.22, 0, .97], hL: [.17, .36, .92] }]]),
    // most of it is under the water: he steps in and sends the star along the floor like a stone over a frozen pond, and it only shows itself at the far end of the arm
    'Glacial Spike': wz(.78, 'stab', [[.1, 'whoosh'], [.22, 'cast']], [
      [.12, { aR: [.69, -.66, -.30], fR: [.40, -.70, .60], hR: [.50, -.60, .62], aL: [.55, -.83, .10], fL: [.48, .11, .87], hL: [.56, .36, .74] }],
      [.17, { aR: [.50, -.81, .30], fR: [.20, -.60, .77], hR: [.16, -.50, .85], aL: [.42, -.91, .05] }],
      [.23, { aR: [.30, -.60, .74], fR: [.06, -.20, .98], hR: [0, -.16, .99], aL: [.47, -.87, .15], fL: [.21, -.07, .97], hL: [.24, .51, .83] }],
      [.38, { aR: [.24, -.16, .96], fR: [0, .24, .97], hR: [0, .44, .90], aL: [.51, -.84, .18], fL: [.23, -.03, .97] }],
      [.58, { aR: [.46, -.60, .66], fR: [.14, -.16, .98], hR: [.06, .76, .65], aL: [.39, -.92, .07], fL: [.19, -.06, .98], hL: [.17, .36, .92] }]]),
    // a glass ball is lobbed off the end of the staff, very high, with a stiff arm: he goes up on his toes after it and stays there to see whether it breaks
    'Frozen Orb': wz(.76, 'push', [[.12, 'whoosh'], [.22, 'cast']], [
      [.12, { aR: [.84, -.50, -.20], fR: [.85, -.42, -.32], hR: [.70, -.10, -.70], aL: [.69, -.73, 0], fL: [.59, .12, .80], hL: [.62, .37, .69] }],
      [.17, { aR: [.85, .16, .50], fR: [.70, .30, .64], hR: [.74, .50, .44], aL: [.53, -.80, .27] }],
      [.23, { aR: [.40, .50, .77], fR: [.14, .66, .74], hR: [.08, .74, .67], aL: [.33, -.90, .27], fL: [.13, -.04, .99] }],
      [.36, { aR: [.34, .70, .63], fR: [.10, .84, .53], hR: [.04, .92, .38], aL: [.31, -.91, .29] }],
      [.56, { aR: [.52, -.30, .80], fR: [.20, .10, .97], hR: [.10, .97, .20], aL: [.37, -.92, .11] }]]),
    // the string of the kite: he stands side on like a fencer, the star at the far end of the straight arm, and every time the sky pulls it up he hauls it down again on to them
    'Lightning Bolt': wz(1.72, 'spear', [[.16, 'whoosh'], [.3, 'cast']], [
      [.14, { aR: [.69, .69, .21], fR: [.30, .95, .10], hR: [.16, .96, -.24], aL: [.51, -.86, .06], fL: [.45, .10, .88], hL: [.54, .36, .76] }],
      [.24, { aR: [.40, .60, .69], fR: [.14, .70, .70], hR: [.10, .64, .76] }],
      [.30, { aR: [.10, .06, .99], fR: [0, .02, 1], hR: [0, 0, 1], aL: [.53, -.81, .24], fL: [.53, .11, .84], hL: [.14, .64, .76] }],
      [.62, { aR: [.14, .34, .93], fR: [.04, .36, .93], hR: [.02, .34, .94], aL: [.51, -.84, .15], fL: [.60, .04, .80] }],
      [.76, { aR: [.10, -.04, .99], fR: [0, -.06, 1], hR: [0, -.06, 1], aL: [.53, -.79, .30], fL: [.47, .16, .87] }],
      [1.10, { aR: [.16, .40, .90], fR: [.06, .40, .91], hR: [.02, .36, .93], aL: [.51, -.85, .12], fL: [.63, .03, .78] }],
      [1.24, { aR: [.10, -.08, .99], fR: [0, -.10, .99], hR: [0, -.08, 1], aL: [.53, -.79, .30], fL: [.46, .16, .87] }],
      [1.48, { aR: [.54, -.46, .70], fR: [.14, -.06, .99], hR: [-.10, .80, .59], aL: [.38, -.91, .17], fL: [.08, -.04, 1], hL: [.07, .38, .92] }]]),
    // white goes in at the back: the staff stands upright before him like a glass, he draws the light down it with his shoulder, steps up behind it, and tips it at them with a straight arm, and the colours go out at the front; the book makes way to the side
    'Prism Bolt': wz(.72, 'spear', [[.1, 'whoosh'], [.22, 'cast']], [
      [.12, { aR: [.66, -.50, .56], fR: [.10, .76, .64], hR: [.08, .97, -.24], aL: [.34, -.80, .50], fL: [.10, .10, .99], hL: [.30, .35, .89] }],
      [.175, { aR: [.46, -.10, .88], fR: [.08, .50, .86], hR: [.04, .96, .28] }],
      [.225, { aR: [.30, .08, .95], fR: [.04, .20, .98], hR: [.02, .50, .87], aL: [.56, -.80, .20], fL: [.40, -.06, .91], hL: [.20, .46, .86] }],
      [.38, { aR: [.26, 0, .97], fR: [.02, .12, .99], hR: [0, .34, .94], aL: [.58, -.78, .22], fL: [.42, -.04, .90] }]]),
    // the big glass stands on its rim before him, as high as he is: he lays the staff level across before his breast like the bar of a cart, at arm's length, the middle of it on the middle of the glass, and sets it rolling with one good shove of both arms and the whole back leg
    'Prismatic Refractor': wz(.80, 'push', [[.08, 'whoosh'], [.22, 'cast']], [
      [0, { aR: [.72, -.62, .30], fR: [.40, -.32, .86], hR: [-.16, .88, -.44], aL: [.37, -.92, .08], fL: [.29, -.04, .96], hL: [.25, .35, .90] }],
      [.07, { aR: [.62, -.70, .36], fR: [.10, -.10, .99], hR: [.60, .76, .24] }],
      [.13, { aR: [.52, -.68, .52], fR: [-.10, .10, .99], hR: [.97, .22, .14], aL: [.32, -.95, -.07], fL: [.18, .09, .98], hL: [.36, .50, .79] }],
      [.23, { aR: [.24, -.22, .95], fR: [-.10, .04, .99], hR: [.97, .20, .12], aL: [.29, -.82, .49], fL: [.09, 0, 1], hL: [.25, .59, .77] }],
      [.40, { aR: [.20, -.14, .97], fR: [-.08, .10, .99], hR: [.96, .26, .10], aL: [.28, -.80, .54], fL: [.09, .02, 1] }],
      [.60, { aR: [.52, -.70, .48], fR: [.20, -.40, .89], hR: [.30, .77, .57], aL: [.38, -.92, .13], fL: [.25, -.05, .97], hL: [.24, .35, .90] }]]),
    // the open book is the lens: he plants the staff, and thrusts the page at them on a straight arm at the height of his eyes, his whole side behind it; and what it has caught pulls at it, he leans away from it, holds on to the wood, is drawn after it, and shuts it
    'Singularity Lens': wz(1.24, 'twist', [[.16, 'whoosh'], [.34, 'cast']], [
      [.15, { aR: [.62, -.70, .34], fR: [.28, -.30, .91], hR: [.10, .99, .10], aL: [.01, -.94, .34], fL: [-.39, .11, .91], hL: [-.03, .40, .92] }],
      [.34, { aR: [.86, -.46, .20], fR: [.70, -.36, .61], hR: [.20, .98, .06], aL: [.60, -.74, .32], fL: [.41, .03, .91], hL: [.58, .15, .80] }],
      [.52, { aR: [.84, -.44, .30], hR: [.24, .96, .14], aL: [.56, -.72, .41], fL: [.40, .06, .91] }],
      [.72, { aR: [.88, -.46, .10], hR: [.18, .98, 0], aL: [.59, -.75, .31], fL: [.42, -.01, .91] }],
      [.90, { aR: [.78, -.54, .30], fR: [.54, -.40, .74], hR: [.16, .98, .10], aL: [.49, -.79, .38], fL: [.32, .07, .95] }],
      [1.08, { aR: [.62, -.74, .24], fR: [.28, -.52, .80], hR: [.10, .99, .08], aL: [.37, -.93, .07], fL: [.28, -.05, .96], hL: [.27, .35, .90] }]]),
    // he draws it: the star goes over the floor in one long S, left, right and left, and with the last stroke he pulls the drawing up off the paper by its neck
    'Summon Hydra': wz(1.12, 'rise', [[.14, 'whoosh'], [.42, 'cast']], [
      [.13, { aR: [.10, -.60, .79], fR: [-.30, -.60, .74], hR: [-.36, -.71, .61], aL: [.40, -.86, .32], fL: [-.07, .05, 1], hL: [-.11, .43, .90] }],
      [.25, { aR: [.60, -.66, .46], fR: [.40, -.70, .60], hR: [.50, -.70, .50], aL: [.35, -.89, -.28] }],
      [.34, { aR: [.30, -.66, .69], fR: [0, -.56, .83], hR: [-.10, -.66, .74] }],
      [.42, { aR: [.76, .20, .62], fR: [.50, .50, .70], hR: [.36, .74, .56], aL: [.55, -.81, -.20], fL: [.67, .13, .73], hL: [.56, .48, .67] }],
      [.62, { aR: [.84, .46, .30], fR: [.56, .80, .24], hR: [.34, .94, 0], aL: [.51, -.77, -.39], fL: [.72, .30, .63] }],
      [.86, { aR: [.67, -.41, .61], fR: [.30, 0, .95], hR: [.14, .99, .06], aL: [.44, -.90, -.02], fL: [.42, -.03, .91], hL: [.35, .35, .87] }]]),
    // five quills at once: the star is out level before him and it is written to and fro from the hips, quicker than one can read; the book goes the other way
    'Charged Bolt': wz(.74, 'chop', [[.08, 'whoosh'], [.22, 'cast']], [
      [.11, { aR: [.60, -.74, -.30], fR: [.40, -.06, .91], hR: [.86, .10, .50], aL: [.39, -.92, .08], fL: [.32, .08, .94], hL: [.52, .36, .78] }],
      [.22, { aR: [.52, -.80, .30], fR: [.20, -.02, .98], hR: [0, .08, 1], aL: [.35, -.93, .13], fL: [.10, .07, .99] }],
      [.27, { fR: [.04, 0, 1], hR: [-.74, .16, .65], aL: [.43, -.90, .07], fL: [.21, .08, .97] }],
      [.36, { fR: [.34, 0, .94], hR: [.76, .06, .64], aL: [.32, -.93, .20], fL: [.07, .07, .99] }],
      [.45, { fR: [.04, .06, 1], hR: [-.66, .30, .68], aL: [.43, -.90, .09], fL: [.20, .08, .98] }],
      [.60, { aR: [.58, -.74, .34], fR: [.24, -.24, .94], hR: [.06, .84, .54], aL: [.37, -.93, .05], fL: [.26, -.05, .96] }]]),
    // a spade: the star goes into the ground and the right boot comes down behind it, he leans on the handle, and what he turns over is a hill
    'Volcano': wz(1.02, 'fell', [[.1, 'whoosh'], [.32, 'hit']], [...paces(.06, .22, .62, .86, { kR: [.05, 0, .98], root: [-.03, -.13, .36] }),
      [.10, { aR: [.44, .06, .90], fR: [.12, -.10, .99], hR: [.06, -.92, .38], aL: [.48, -.86, .19], fL: [.33, .10, .94], hL: [.32, .35, .88] }],
      [.19, { aR: [.40, -.70, .59], fR: [.10, -.70, .70], hR: [.04, -.88, .47], aL: [.44, -.81, .39] }],
      [.25, { aR: [.42, -.86, .28], fR: [.10, -.56, .82], hR: [.02, -.50, .86] }],
      [.33, { aR: [.44, -.30, .85], fR: [.10, .26, .96], hR: [.02, .40, .92], aL: [.58, -.79, -.20], fL: [.55, .19, .81], hL: [.45, .51, .74] }],
      [.46, { aR: [.50, .10, .86], fR: [.14, .60, .79], hR: [.04, .84, .54], aL: [.54, -.75, -.38] }],
      [.76, { aR: [.51, -.61, .61], fR: [.18, -.20, .96], hR: [.08, .99, .14], aL: [.40, -.92, .02], fL: [.31, -.05, .95], hL: [.27, .35, .90] }]], { steps: [[.06, .25, 'R', .22], [.70, .88, 'R', .09, 0, 'home']] }),
    // he takes the temperature of the room. First he lets all of it in, arms wide; then he shuts on it, round the staff, and presses, and presses again, until there is none left
    'Absolute Zero': wz(1.50, 'hurl', [[.24, 'whoosh'], [.4, 'cast'], [.74, 'whoosh']], [
      [.22, { aR: [.88, .20, .42], fR: [.80, .46, .38], hR: [.44, .90, 0], aL: [.88, .10, .46], fL: [.80, .46, .40], hL: [.36, .70, .62] }],
      [.40, { aR: [.34, -.56, .75], fR: [-.10, -.10, .99], hR: [.04, .99, .10], aL: [.30, -.70, .65], fL: [-.42, .10, .90], hL: [-.10, .80, .59] }],
      [.58, { aR: [.38, -.30, .87], fR: [-.06, .16, .98], hR: [.04, 1, .04], aL: [.34, -.50, .80], fL: [-.40, .30, .87] }],
      [.80, { aR: [.32, -.72, .62], fR: [-.14, -.18, .97], hR: [.04, .99, .10], aL: [.26, -.86, .44], fL: [-.50, .06, .86] }],
      [1.02, { aR: [.32, -.72, .62], fR: [-.14, -.14, .98], hR: [.05, .99, .08], aL: [.24, -.88, .41], fL: [-.44, .06, .90], hL: [.05, .60, .80] }]], { open: true, homeward: 1.02 }),
    // the light is drawn together over their heads, wound up with one whole turn of the back, and let down on them from as high as he reaches; then the star runs along under it, from their left to their right, to say where
    'Prismatic Cataclysm': wz(1.10, 'round', [[.225, 'whoosh'], [.44, 'cast']], [
      [.16, { aR: [.56, .30, .77], fR: [.20, .90, .39], hR: [.30, .90, .30], aL: [.30, -.60, .74], fL: [.10, .30, .95], hL: [.20, .60, .77] }],
      [.31, { aR: [.46, .84, .30], fR: [.10, .99, .10], hR: [.10, .90, -.42], aL: [.60, -.30, .74], fL: [.40, .40, .82] }],
      [.44, { aR: [.34, .10, .93], fR: [.06, .10, .99], hR: [0, .20, .98], aL: [.66, -.70, .30], fL: [.56, 0, .83], hL: [.30, .60, .74] }],
      [.58, { aR: [.20, -.10, .97], fR: [-.20, .04, .98], hR: [-.44, .10, .89] }],
      [.80, { aR: [.56, -.16, .81], fR: [.40, .04, .92], hR: [.50, .24, .83], aL: [.46, -.80, .38], fL: [.30, .04, .95] }]], { back: .3, homeward: .66 }),
    // a match, and he is an old hand at it: from behind the right heel the star is struck along the floor and up at them, one long stroke of the whole arm; and because he knows what comes he is already on his hind leg, side on, the burning end held as far from himself as the staff goes, the book up between his beard and the heat
    'Combustion': wz(.92, 'drop', [[.16, 'whoosh'], [.32, 'cast']], [
      [.14, { aR: [.62, -.64, -.46], fR: [.52, -.60, -.60], hR: [.50, -.44, -.75], aL: [.44, -.90, -.08], fL: [.56, 0, .83], hL: [.61, .37, .70] }],
      [.24, { aR: [.50, -.76, .42], fR: [.26, -.60, .75], hR: [.16, -.56, .81], aL: [.38, -.92, .04] }],
      [.33, { aR: [.30, .08, .95], fR: [.08, .30, .95], hR: [.04, .42, .91], aL: [.36, -.89, .26], fL: [-.02, -.04, 1] }],
      [.46, { aR: [.44, -.10, .89], fR: [.24, .60, .76], hR: [.10, .95, .28], aL: [.04, -.95, .32], fL: [-.51, .16, .85], hL: [-.03, .64, .77] }],
      [.62, { aR: [.46, -.20, .86], fR: [.26, .54, .80], hR: [.10, .97, .22], fL: [-.49, .11, .86] }],
      [.78, { aR: [.56, -.60, .56], fR: [.26, -.30, .92], hR: [.10, .84, .54], aL: [.35, -.92, .17], fL: [.13, -.04, .99], hL: [.15, .36, .92] }]]),
    // the ice is laid on from above: one full round of the star about his own crown at the arm's length, and then the staff is set down on its foot and it closes, from the shoulders to the knees; he tries it with a breath
    'Ice Armor': wz(1.06, 'power', [[.14, 'whoosh'], [.42, 'cast']], [
      [.10, { aR: [.60, .56, .57], fR: [.30, .90, .30], hR: [.90, .36, .24], aL: [.43, -.89, .12], fL: [.32, 0, .95], hL: [.28, .35, .89] }],
      [.17, { aR: [.46, .80, .38], fR: [.14, .97, .20], hR: [.10, .22, .97] }],
      [.24, { aR: [.40, .84, .36], fR: [.06, .98, .20], hR: [-.94, .24, .24] }],
      [.31, { aR: [.46, .84, .28], fR: [.14, .98, .14], hR: [-.10, .34, -.94] }],
      [.36, { aR: [.64, .50, .58], fR: [.34, .60, .72], hR: [.56, .80, -.20] }],
      [.42, { aR: [.56, -.56, .61], fR: [.26, -.44, .86], hR: [.06, 1, .06], aL: [.27, -.95, .17], fL: [0, 0, 1] }],
      [.58, { aL: [.41, -.91, .09], fL: [.25, 0, .97] }],
      [.74, { aL: [.30, -.94, .14], fL: [.10, -.03, .99] }],
      [.84, { aR: [.60, -.72, .34], fR: [.40, -.52, .75], hR: [.04, .99, .10], aL: [.37, -.93, .03], fL: [.27, -.09, .96] }]], { still: true }),
    // the snow lies behind him in a heap: he goes down for it with the star, swings it up and round outside his right shoulder, never over his face, and throws it over them from high up, the whole arm after it
    'Blizzard': wz(.88, 'call', [[.14, 'whoosh'], [.32, 'cast']], [
      [.13, { aR: [.86, -.46, -.22], fR: [.80, -.40, -.44], hR: [.74, -.30, -.60], aL: [.38, -.93, .04], fL: [.34, 0, .94], hL: [.54, .36, .76] }],
      [.22, { aR: [.93, .30, .20], fR: [.78, .60, .20], hR: [.80, .56, -.20], aL: [.42, -.90, .09] }],
      [.32, { aR: [.56, .50, .66], fR: [.26, .60, .76], hR: [.14, .50, .85], aL: [.46, -.88, .12], fL: [.02, .05, 1] }],
      [.46, { aR: [.10, .20, .97], fR: [-.40, .30, .87], hR: [-.66, .36, .66], aL: [.47, -.83, .31] }],
      [.60, { aR: [.34, -.24, .91], fR: [-.10, .10, .99], hR: [-.36, .72, .60] }],
      [.74, { aR: [.60, -.72, .34], fR: [.26, -.50, .82], hR: [.10, .97, .20], aL: [.37, -.93, .04], fL: [.24, -.07, .97] }]]),
    // he quarrels with the sky, with one arm: the staff is rammed up at it, star first, as one bangs on a ceiling with a broom, and at every knock the hand with the book is pulled down to the hip; three times, and it comes down
    'Wrath of the Sky': wz(1.16, 'hurl', [[.14, 'whoosh'], [.32, 'cast'], [.52, 'whoosh'], [.7, 'whoosh']], [
      [.15, { aR: [.54, -.60, .58], fR: [.26, .20, .94], hR: [.14, .98, .10], aL: [.22, -.70, .68], fL: [.04, .20, .98], hL: [.11, .50, .86] }],
      [.32, { aR: [.42, .86, .30], fR: [.12, .97, .20], hR: [.10, .97, .20], aL: [.30, -.94, -.10], fL: [.30, -.20, .93], hL: [.40, .35, .85] }],
      [.42, { aR: [.56, .30, .77], fR: [.26, .74, .62], aL: [.36, -.84, .40], fL: [.20, .04, .98] }],
      [.52, { aR: [.40, .88, .26], fR: [.10, .98, .18], hR: [.06, .97, .22], aL: [.30, -.94, -.08], fL: [.30, -.20, .93] }],
      [.61, { aR: [.56, .26, .79], fR: [.26, .70, .66], aL: [.36, -.84, .40], fL: [.20, .04, .98] }],
      [.71, { aR: [.38, .90, .22], fR: [.10, .98, .14], hR: [.10, .98, .16], aL: [.30, -.94, -.14], fL: [.32, -.20, .92] }]]),
    // a colour for every side: the star is fetched from behind his left hip and led about him at the height of the belt, past every one of them, and the hips go ahead of it; it is before him when the colours go, and comes to rest pointing out to the right
    'Chromatic Wave': wz(1, 'burst', [[.18, 'whoosh'], [.36, 'cast']], [
      [.18, { aR: [.16, -.52, .84], fR: [-.50, -.10, .86], hR: [-.92, .06, .38], aL: [.30, -.89, .34], fL: [-.20, -.05, .98], hL: [-.16, .45, .88] }],
      [.28, { aR: [.30, -.36, .88], fR: [-.26, -.04, .96], hR: [-.56, .06, .83], aL: [.36, -.91, .21] }],
      [.36, { aR: [.42, -.24, .87], fR: [-.06, 0, 1], hR: [-.26, .05, .96], aL: [.39, -.92, .01], fL: [.39, -.08, .92] }],
      [.52, { aR: [.78, -.16, .60], fR: [.72, .04, .69], hR: [.86, .12, .50], aL: [.32, -.94, -.09], fL: [.50, -.08, .86] }],
      [.68, { aR: [.76, -.40, .51], fR: [.60, -.10, .79], hR: [.64, .52, .56] }],
      [.84, { aR: [.64, -.73, .24], fR: [.30, -.50, .81], hR: [.12, .96, .24], aL: [.37, -.93, -.03], fL: [.34, -.09, .93] }]], { still: true }),
    // a frontier: he draws it. The star an inch over the floor, from beyond his left foot to beyond his right as far as the arm goes, one long step of the right boot out along the line, and he does not look at the line, he looks at them over it
    'Fire Wall': wz(.92, 'swing', [[.214, 'whoosh'], [.42, 'cast']], [...paces(.20, .40, .62, .84, { kR: [.52, 0, .24], root: [.20, -.12, .10] }),
      [.17, { aR: [-.10, -.66, .74], fR: [-.30, -.50, .81], hR: [-.44, -.68, .58], aL: [.33, -.93, .15], fL: [-.10, -.04, .99], hL: [-.04, .40, .92] }],
      [.30, { aR: [.34, -.72, .60], fR: [.20, -.50, .84], hR: [-.04, -.74, .67] }],
      [.42, { aR: [.84, -.54, .06], fR: [.78, -.46, .42], hR: [.28, -.72, .63], aL: [.58, -.81, -.10], fL: [.60, .12, .79], hL: [.54, .45, .71] }],
      [.60, { aR: [.86, -.50, .10], fR: [.80, -.40, .45], hR: [.32, -.66, .68] }],
      [.78, { aR: [.52, -.76, .39], fR: [.20, -.50, .84], hR: [.10, .80, .59], aL: [.37, -.93, .03], fL: [.30, -.07, .95], hL: [.29, .35, .89] }]], { steps: [[.20, .41, 'R', .10], [.66, .84, 'R', .08, 0, 'home']] }),
    // a shutter that has frozen to the sill: he reaches down for it, the staff level over the floor under the edge of it, and up it comes, first by the knees, then by the back, then on a straight arm; he looks up along it whether it holds, and only then takes his hand away
    'Ice Wall': wz(.96, 'lift', [[.214, 'whoosh'], [.42, 'cast']], [
      [0, { aR: [.72, -.62, .30], fR: [.40, -.32, .86], hR: [-.16, .88, -.44], aL: [.37, -.92, .08], fL: [.29, -.04, .96], hL: [.25, .35, .90] }],
      [.20, { aR: [.60, -.78, .20], fR: [.40, -.70, .59], hR: [.98, -.10, .16], aL: [.29, -.91, .29], fL: [.04, -.04, 1], hL: [.08, .37, .92] }],
      [.31, { aR: [.66, -.36, .66], fR: [.30, .10, .95], hR: [.98, .02, .20] }],
      [.42, { aR: [.40, .88, .26], fR: [.20, .97, .14], hR: [.96, .26, .08], aL: [.47, -.85, -.23], fL: [.59, -.02, .81], hL: [.48, .46, .75] }],
      [.60, { aR: [.48, .84, .24], fR: [.30, .94, .16], hR: [.93, .36, 0], aL: [.45, -.83, -.34], fL: [.67, .07, .74] }],
      [.78, { aR: [.74, -.30, .60], fR: [.40, .10, .91], hR: [.40, .90, .16], aL: [.41, -.91, .03], fL: [.32, -.05, .95], hL: [.27, .35, .89] }]]),
    // the cold is let in at the top and shut in: he draws himself up on one breath, arms wide, and slams himself shut like a door: the staff straight up before the shoulder, the book flat on the heart, elbows in, the face over it; and then he opens again, slower than he shut
    'Deep Freeze': wz(1.12, 'thump', [[.214, 'whoosh'], [.42, 'cast']], [
      [.20, { aR: [.80, -.40, .44], fR: [.62, .24, .74], hR: [.24, .97, .06], aL: [.80, -.34, .50], fL: [.72, .30, .62], hL: [.36, .60, .70] }],
      [.32, { aR: [.88, -.20, .42], fR: [.66, .40, .64], hR: [.30, .95, .06], aL: [.88, -.14, .44], fL: [.74, .44, .50] }],
      [.42, { aR: [.34, -.78, .52], fR: [-.14, .36, .92], hR: [0, 1, .06], aL: [.16, -.92, .36], fL: [-.62, .40, .67], hL: [-.30, .90, .30] }],
      [.68, { aR: [.32, -.80, .50], fR: [-.14, .40, .90], hR: [0, 1, .04], aL: [.14, -.94, .32], fL: [-.64, .44, .63], hL: [-.30, .90, .30] }]], { open: true }),
    // he has carried the thing for sixty years and knows what else it is good for: three blows with the long end, and at each of them the blades that nobody holds go in beside it: one down from the right shoulder over the left foot, one back again flat across them with the right foot, and one from as high as he reaches, straight down
    'Spectral Blades': wz(1.36, 'sweep', [[.168, 'whoosh'], [.268, 'hit'], [.546, 'whoosh'], [.646, 'whoosh'], [.944, 'whoosh'], [1.044, 'whoosh']], [
      [.15, { aR: [.92, .28, .28], fR: [.34, .84, .42], hR: [.40, .61, -.69], aL: [.44, -.89, .11], fL: [.42, 0, .91], hL: [.54, .36, .76] }],
      [.21, { aR: [.60, .10, .79], fR: [.20, .50, .84], hR: [.20, .60, .77], aL: [.40, -.90, .16] }],
      [.27, { aR: [.28, -.24, .93], fR: [.04, -.10, .99], hR: [-.06, -.16, .99], aL: [.44, -.87, .20], fL: [.15, -.08, .98], hL: [.19, .46, .87] }],
      [.37, { aR: [.12, -.42, .90], fR: [-.36, -.10, .93], hR: [-.70, -.10, .70], aL: [.36, -.86, .35] }],
      [.51, { aR: [.10, -.44, .89], fR: [-.52, .06, .85], hR: [-.88, .14, .45], aL: [.29, -.89, .34] }],
      [.58, { aR: [.26, -.26, .93], fR: [-.24, .06, .97], hR: [-.60, .08, .80] }],
      [.65, { aR: [.34, -.14, .93], fR: [-.10, .04, .99], hR: [-.30, .04, .95], aL: [.38, -.92, -.03], fL: [.42, -.07, .90], hL: [.44, .35, .83] }],
      [.76, { aR: [.62, -.06, .78], fR: [.46, .16, .87], hR: [.60, .30, .74], aL: [.33, -.94, -.12] }],
      [.92, { aR: [.46, .80, .38], fR: [.16, .96, .22], hR: [.10, .56, -.82], aL: [.50, -.83, .25], fL: [.31, .10, .95] }],
      [.99, { aR: [.38, .40, .83], fR: [.10, .60, .79], hR: [.06, .75, .66], aL: [.45, -.88, .17] }],
      [1.04, { aR: [.32, -.36, .88], fR: [.06, -.36, .93], hR: [0, -.34, .94], aL: [.49, -.86, .11], fL: [.27, -.06, .96], hL: [.28, .51, .82] }],
      [1.14, { aR: [.32, -.44, .84], hR: [0, -.40, .92], aL: [.52, -.85, .08] }],
      [1.26, { aR: [.48, -.64, .60], fR: [.16, -.26, .95], hR: [.06, .74, .67], aL: [.39, -.92, .08], fL: [.24, -.06, .97], hL: [.21, .36, .91] }]]),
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
    // the great stroke: the star is lifted as high as it goes, laid back behind the right shoulder with the whole man turned away from them and the book held out at them like a hand that says wait; and then foot, hip, breast, arm and star go through at them in one, the book flung behind
    great: wz(1.82, ['magic/2h-attack2', [[0, .05], [.34, .42], [.60, .92], [.75, 1.30], [1.16, 1.78], [1.82, 2.60]]], [[.12, 'whoosh'], [.4, 'whoosh'], [.75, 'cast']], [
      [.12, { aR: [.50, -.60, .62], fR: [.10, .10, .99], hR: [0, .98, .20], aL: [.24, -.90, .36], fL: [-.10, .10, .99], hL: [.10, .50, .86] }],
      [.32, { aR: [.48, .78, .40], fR: [.20, .95, .24], hR: [.10, .98, .16], aL: [.40, -.60, .70], fL: [.20, .30, .93] }],
      [.46, { aR: [.62, .56, .10], fR: [.40, .90, 0], hR: [.20, .84, -.50], aL: [.50, -.36, .79], fL: [.50, .16, .85] }],
      [.62, { aR: [.72, .10, -.10], fR: [.44, .74, .20], hR: [.16, .56, -.81], aL: [.62, -.20, .76], fL: [.80, .04, .60], hL: [.50, .60, .62] }],
      [.70, { aR: [.60, .16, .60], fR: [.24, .60, .74], hR: [.06, .90, .30] }],
      [.755, { aR: [.32, .20, .93], fR: [.06, .26, .96], hR: [0, .34, .94], aL: [.60, -.74, -.10], fL: [.60, -.10, .79], hL: [.40, .60, .69] }],
      [.96, { aR: [.30, .28, .91], fR: [.06, .34, .94], hR: [0, .42, .91], aL: [.66, -.70, -.16], fL: [.66, -.04, .75] }],
      [1.22, { aR: [.42, -.24, .87], fR: [.16, .12, .98], hR: [.04, .80, .60], aL: [.36, -.90, .22], fL: [.20, 0, .98], hL: [.25, .40, .88] }]], { full: true, out: .3 }),
  },
}, WARD);
