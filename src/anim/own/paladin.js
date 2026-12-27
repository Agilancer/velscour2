import { act, take, hit, cast, poise, warded } from './kit.js'; import WARD from './paladin_ward.js';

// The Paladin. Everything he does is cut out of one pack of recordings, a man with sword and shield, fitted to his body before it was packed (tools/motion/fit.py: wider shoulders, a straight
// back, a shield that covers him from chin to knee) and nobody else's: assets/motion/paladin.bin. How it was done and how to do it for the next hero: docs/briefs/paladin_state.md.
// How he is told apart: the shield leads. He stands sideways behind it, his left foot forward; it goes first when he walks, it opens before a blow and shuts after it.
// A recording is never played as it was made: the wind-up is shortened but seen, the blow is quick, the weight goes on after it, and he comes home slowly.

/** A deed out of the pack: `at` as in act() of kit.js, [[second of the deed, second of the recording, then if another recording takes over: its name, where the last one had got to, how long they melt]...]. */
const Z = [0, 0, 0], M = (mo) => (mo[0] === '~' ? '~paladin/' + mo.slice(1) : 'paladin/' + mo), U = (mo, at, ev, { live, ...o } = {}) => act(M(mo), at.map((e) => (e[2] ? [e[0], e[1], M(e[2]), e[3], e[4]] : e)), ev, { out: .30, ...o, ...(live ? { keys: [...(o.keys || []), ...breath(...live)].sort((x, y) => x[0] - y[0]) } : {}) });
/** A pose that is held goes on: from a to b it sinks forward, draws one breath and strains back up, s times as much as usual. */
const breath = (a, b, s = 1) => { const d = b - a; return [[a, { spine: Z }], [a + d * .38, { spine: [4.5 * s, 2 * s, .8 * s] }], [a + d * .80, { spine: [-3 * s, -2.5 * s, -.6 * s] }], [b + .16, { spine: Z }]]; };
const roar = (t, at) => [[t, 'roar'], [at, 'cast']];
/** From a to b the pelvis is y leg lengths higher than recorded (and z further forward), and the face up by h degrees: a man in mail does not fold up behind his own blow. */
const up = (a, b, y = .1, z = 0, h = 8) => [[a, { root: [0, y, z], chest: [-h * .7, 0, 0], head: [-h, 0, 0], neck: [-h * .5, 0, 0] }, 'o'], [b, { root: [0, y, z * .6], chest: [-h * .7, 0, 0], head: [-h, 0, 0], neck: [-h * .5, 0, 0] }], [b + .24, { root: Z, chest: Z, head: Z, neck: Z }]];
// as he stands, in the words of the rig (tools/motion/say.mjs paladin paladin/idle4@0)
const LEFT = { aL: [.24, -.88, .40], fL: [-.60, -.30, .74], sh: [28, -9, 0] }, RIGHT = { aR: [.84, -.54, -.02], fR: [.56, .08, .82], hR: [-.06, .99, -.02] };        // the mace a hand's breadth further out than recorded: his shoulders are wider, and it is seen from above

// the shield swung wide like a door: the mace passes in front of him, never through it
const OPEN = { aL: [.86, -.46, -.12], fL: [.66, -.10, .74], sh: [104, -4, 0] };

export default warded({
  soft: .40,          // no deed gives the body back to the stand faster than this: a mace and a door of a shield are not snatched home
  // he waits behind the shield: the weight on the hind (right) leg, hips sideways, but the breast and the face to the enemy, and carried high; then he goes forward for a while, against the shield, and looks past its rim
  poise: poise(9, { root: [-.13, 0, -.08], hips: [-2, 12, -6], spine: [-2, 6, 5], chest: [-3, 13, 7], head: [-1, -4, -4], ...LEFT, ...RIGHT }, { root: [-.05, -.012, .02], hips: [0, 9, -4], spine: [0, 5, 4], chest: [0, 10, 6], head: [0, -12, 0], hR: [-.12, .99, .05], sh: [32, -7, 0] }),
  stance: { ...LEFT, ...RIGHT },
  runPose: { ...LEFT, ...RIGHT },
  gait: { step: 1.24, leap: 1.04, armSwing: 0, twist: 0, lean: 0, runLean: 0, bob: .3, weave: .02 },
  moves: { ward: true, plumb: { by: .75, most: 28 }, gaze: { by: .85, most: 46, up: 14 }, idle: ['paladin/idle4'], walk: { f: 'paladin/walk', b: 'paladin/walk2', l: 'paladin/strafe2', r: 'paladin/strafe' }, run: { f: 'paladin/run', b: 'paladin/run2', l: 'paladin/strafe3', r: 'paladin/strafe4' }, over: undefined, rest: .8, keep: { left: [0, .15, .60], sh: [0, .15, .60] } },
  clips: {
    // ---- the three blows: across from the right, back again from the left, and down with the whole man on it
    swing1: U('slash', [[0, .36], [.10, .52], [.19, .67], [.26, .77], [.36, .88], [.62, 1.30]], hit(.19), { keys: up(.16, .40, .05, 0, 14) }),
    swing2: U('slash3', [[0, .48], [.10, .68], [.19, .80], [.26, .89], [.36, .97], [.66, 1.34]], hit(.19), { keys: [[.09, { root: [0, .03, 0], chest: [-8, 0, 0], neck: [-6, 0, 0], head: [-10, 0, 0], ...OPEN }], [.24, { root: [0, .04, 0], chest: [-10, 0, 0], neck: [-7, 0, 0], head: [-12, 0, 0], ...OPEN }], [.40, { ...OPEN }], [.60, { root: Z, chest: Z, neck: Z, head: Z, ...LEFT }]] }),        // the shield swings out of the way like a door before the mace comes through
    swing3: U('slash', [[0, .12], [.17, .44], [.18, 2.16, 'slash2', .45, .10], [.34, 2.43], [.42, 2.54], [.56, 2.66], [.92, 3.30]], hit(.34, .14), { keys: up(.24, .56, .16, .02, 14) }),
    // ---- shield and hand
    cast: U('casting2', [[0, .02], [.13, .14], [.24, .24], [.46, .42], [.80, .98]], cast(.24), { keys: [[.10, { aL: [.40, -.80, -.10], fL: [-.10, .10, .98], sh: [54, -4, 0] }], [.24, { aL: [.42, -.20, .88], fL: [.24, .10, .96], sh: [44, -6, 0] }, 'i'], [.44, { aL: [.42, -.26, .86], fL: [.20, .06, .97], sh: [44, -6, 0] }], [.80, LEFT]] }),
    throw: U('slash', [[0, .22], [.15, .46], [.24, .60], [.34, .72], [.72, 1.36]], [[.13, 'whoosh'], [.24, 'throw']], { keys: up(.22, .50, .05, 0, 16) }),
    guard: U('block', [[0, .02], [.12, .30], [.36, .52], [.54, .57]], []),
    guard2: U('impact', [[0, .0], [.10, .14], [.34, .42], [.60, .77]], []),
    // ---- struck: the chest gives, the head last
    hurt: take('paladin/impact3', .02, .66, { rate: 1.45, out: .26, fade: .06 }),
    hurt2: take('paladin/impact2', .02, .86, { rate: 1.7, out: .26, fade: .06 }),
    hurt3: take('paladin/impact', .0, .72, { rate: 1.45, out: .26, fade: .06 }),
    hurtB: take('paladin/impact2', .04, .60, { rate: 1.3, out: .26, fade: .06, keys: [[.08, { root: [0, -.04, .16], hips: [8, 0, 0], kL: [.02, 0, .16] }, 'o'], [.20, { neck: [-12, 0, 0], head: [-18, 0, 0] }, 'o'], [.43, { root: Z, hips: Z, neck: Z, head: Z, kL: Z }]] }),
    hurtL: take('paladin/impact', .02, .62, { rate: 1.4, out: .26, fade: .06, keys: [[.08, { root: [-.14, -.03, 0], hips: [0, 0, -7], spine: [0, -4, -8], chest: [0, -10, -12], kR: [.12, 0, 0] }, 'o'], [.18, { neck: [0, 5, 10], head: [0, 10, 14] }, 'o'], [.43, { root: Z, hips: Z, spine: Z, chest: Z, neck: Z, head: Z, kR: Z }]] }),
    hurtR: take('paladin/impact3', .02, .62, { rate: 1.4, out: .26, fade: .06, keys: [[.08, { root: [.14, -.03, 0], hips: [0, 0, 7], spine: [0, 4, 8], chest: [0, 10, 12], kL: [.12, 0, 0] }, 'o'], [.18, { neck: [0, -5, -10], head: [0, -10, -14] }, 'o'], [.43, { root: Z, hips: Z, spine: Z, chest: Z, neck: Z, head: Z, kL: Z }]] }),
    // struck through: the breast goes up after the blade, one long moment on his heels, and over backwards
    die: U('death', [[0, .10], [.22, .42], [.52, .82], [.84, 1.22], [1.12, 1.57], [1.42, 1.92], [1.72, 2.27]], [[1.10, 'fall']], { hold: true, full: true, fade: .08 }),
    // ---- what every hero can do, in his way
    drink: U('idle3', [[0, 3.6], [.34, 4.0], [.80, 4.5], [1.04, 4.8]], [[.36, 'cast']], { chin: 26, keys: [[.14, { aL: [.60, -.60, .52], fL: [-.50, .50, .70], sh: [50, 20, 0] }], [.34, { chest: [-6, 14, 0], neck: [-10, 0, 0], head: [-18, 0, 0], aL: [.86, -.34, .38], fL: [-.74, .60, .30], sh: [58, 40, 0] }], [.70, { chest: [-9, 16, 0], neck: [-14, 0, 0], head: [-24, 0, 0], aL: [.88, -.24, .40], fL: [-.74, .62, .26], sh: [58, 46, 0] }], [1.04, { chest: Z, neck: Z, head: Z, ...LEFT }]] }),          // the fist to the mouth, and the shield hangs under the arm: his face is free
    pray: U('crouch', [[0, .02], [.50, .50], [.51, 1.56, 'slash4', .51, .34], [.90, 1.66], [1.70, 1.84], [2.40, 2.40]], [[.9, 'cast']], { full: true, out: .5 }),
    push: U('block', [[0, .04], [.12, .16], [.25, .38], [.42, .54], [.74, .57]], cast(.25), { keys: [[.12, { root: [0, -.03, -.08], aL: [.50, -.70, .10], fL: [-.40, .10, .90], sh: [60, -4, 0] }], [.25, { root: [0, -.03, .20], kL: [.02, 0, .26], aL: [.50, -.10, .86], fL: [.36, .10, .92], sh: [52, -4, 0] }, 'i'], [.44, { root: [0, -.05, .22], kL: [.02, 0, .28], aL: [.50, -.16, .84], fL: [.30, .06, .94], sh: [52, -4, 0] }], [.74, { root: Z, kL: Z, ...LEFT }]] }),
    raise: U('casting', [[0, .04], [.20, .28], [.36, .56], [.62, .90], [.96, 1.20]], cast(.36, .16), { chin: 32, live: [.40, .84] }),
    roar: U('power-up', [[0, .02], [.16, .28], [.27, .52], [.60, .90], [1.0, 1.60]], roar(.2, .27), { chin: 32, live: [.34, .86, 1.3], keys: [[.27, { chest: [0, 18, 0] }], [.70, { chest: [0, 22, 0] }], [1.0, { chest: Z }]] }),
    slam: U('attack4', [[0, .02], [.20, .28], [.21, 1.10, 'slash4', .29, .12], [.38, 1.37], [.50, 1.50], [.70, 1.66], [1.06, 2.30]], hit(.38, .14), { keys: up(.26, .66, .14, 0, 14) }),
    wake: U('death', [[0, 2.27], [.60, 2.12], [.62, 1.50, 'slash4', 2.12, .60], [1.50, 1.78], [2.60, 2.43]], [], { full: true, out: .6 }),
    channel: U('casting', [[0, .62], [1.05, 1.26], [2.10, .62]], [[.1, 'cast']], { chin: 26, loop: true, fade: .16 }),
    dash: U('run', [[0, .20], [.10, .30], [.40, .52]], [[.02, 'whoosh']], { fade: .05 }),
    leap: U('jump', [[0, .0], [.10, .08], [.30, .32], [.50, .60], [.58, .69], [.90, .83]], [[.1, 'jump'], [.58, 'hit']], { full: true, flat: true, home: .64, out: .34 }),
    whirl: U('attack2', [[0, .64], [.40, .76], [.80, .64]], [], { loop: true, fade: .10, keys: [[0, { root: [.02, -.10, 0], kL: [.10, 0, .08], kR: [.10, .08, -.02] }], [.2, { root: [0, -.14, 0], kL: [.10, 0, .04], kR: [.10, 0, -.08] }], [.4, { root: [-.02, -.10, 0], kL: [.10, .08, .02], kR: [.10, 0, -.06] }], [.6, { root: [0, -.14, 0], kL: [.10, 0, .08], kR: [.10, 0, -.04] }], [.8, { root: [.02, -.10, 0], kL: [.10, 0, .08], kR: [.10, .08, -.02] }]] }),
    charge: take('paladin/block-idle', 0, 1.40, { rate: 2.6, loop: true, fade: .08 }),
    smite: U('turn2', [[0, .02], [.16, .22], [.27, .46], [.36, .56], [.62, .60]], cast(.27, .10), { keys: [[.14, { aL: [.62, -.70, -.20], fL: [-.20, .06, .97], sh: [70, 0, 0] }], [.27, { root: [0, -.02, .14], aL: [.50, -.14, .86], fL: [-.20, .14, .97], sh: [40, -4, 0] }, 'i'], [.40, { root: [0, -.03, .14], aL: [.44, -.16, .88], fL: [-.30, .10, .95], sh: [36, -4, 0] }], [.62, { root: Z, ...LEFT }]] }),
    throwoff: U('~slash3', [[0, .52], [.12, .68], [.20, .79], [.30, .92], [.70, 1.36]], [[.10, 'whoosh'], [.20, 'throw']], { fade: .12, home: .40, out: .36 }),
  },
  skills: {
    // ---- Holy Wrath
    // a splinter of a window, drawn from the hip; then back across; then out of the wrist
    'Holy Bolt': [U('draw-sword2', [[0, .06], [.08, .15], [.18, .32], [.28, .46], [.40, .60], [.58, .73]], cast(.18, .08)),
      U('draw-sword1', [[0, .03], [.09, .10], [.18, .21], [.30, .30], [.56, .47]], cast(.18, .08), { keys: [[.08, { aR: [.20, -.80, .56], fR: [-.70, .10, .70] }], [.18, { aR: [.34, -.30, .90], fR: [.20, .10, .97], hR: [.10, .40, .90] }, 'i'], [.32, { aR: [.44, -.30, .84], fR: [.30, .10, .95], hR: [.20, .50, .84] }], [.56, RIGHT]] })],
    // the mace goes round once at the end of his arm, and what it sheds goes on turning
    'Blessed Hammer': U('idle2', [[0, 3.40], [.27, 4.16], [.48, 4.62], [.90, 5.30]], cast(.27, .14)),
    // down on one knee behind the shield, and the mace stands in the stones before him
    Consecration: U('slash4', [[0, .96], [.18, 1.12], [.38, 1.40], [.46, 1.50], [.72, 1.72], [1.10, 2.36]], cast(.38, .16), { full: true, keys: [[.20, { root: [0, -.03, 0], aR: [.40, .70, .30], fR: [.0, .80, .20] }], [.38, { root: [0, .0, 0], head: [-10, 0, 0], aR: [.24, -.56, .80], fR: [-.10, -.60, .80], hR: [-.05, -.80, .60] }, 'i'], [.72, { root: [0, .02, 0], neck: [-10, 0, 0], head: [-24, 0, 0], aR: [.26, -.52, .82], fR: [-.10, -.56, .82], hR: [-.05, -.80, .60] }], [1.10, { root: Z, neck: Z, head: Z, ...RIGHT }]] }),
    // up with the fist, and he pulls it down out of the sky onto them
    'Fist of the Heavens': U('attack4', [[0, .04], [.16, .36], [.32, .60], [.44, .72], [.64, .80], [.96, .98]], cast(.32, .14), { live: [.42, .80, 1.2], keys: [[.16, { root: [0, .03, -.04], chest: [-8, 0, 0], head: [-10, 0, 0], aR: [.40, .86, .30], fR: [.10, .97, .10], hR: [-.10, .90, -.40] }], [.32, { root: [0, -.08, .08], chest: [12, 8, 0], head: [-6, 0, 0], aR: [.44, -.46, .78], fR: [-.10, -.20, .97], hR: [-.50, .30, .80] }, 'i'], [.62, { root: [0, -.06, .07], chest: [9, 6, 0], head: [-8, 0, 0], aR: [.46, -.50, .74], fR: [-.10, -.10, .98], hR: [-.46, .40, .78] }], [.96, { root: Z, chest: Z, head: Z, ...RIGHT }]] }),
    // braced behind the shield, the mace levelled over its rim, and he walks it forward
    'Judgment Beam': U('block-idle', [[0, .0], [1.90, 1.40]], cast(.30, .16), { keys: [
      [.18, { root: [0, 0, -.06], aR: [.70, -.40, -.60], fR: [.40, .50, .77], hR: [.10, .70, .70] }],
      [.30, { root: [0, -.02, .08], chest: [2, 10, 0], aR: [.40, .20, .90], fR: [-.30, .10, .95], hR: [-.60, .10, .80] }, 'i'],
      [.80, { root: [0, -.04, .12], chest: [5, 14, 2], aR: [.36, .24, .90], fR: [-.32, .10, .94], hR: [-.62, .10, .78] }],
      [1.30, { root: [0, -.05, .16], chest: [7, 11, -2], aR: [.40, .18, .90], fR: [-.28, .08, .95], hR: [-.58, .08, .80] }],
      [1.60, { root: [0, -.06, .18], chest: [9, 15, 0], aR: [.36, .22, .90], fR: [-.32, .10, .94], hR: [-.60, .10, .79] }], [1.90, { root: Z, chest: Z, ...RIGHT }]] }),
    // he goes down under the shield as under a roof
    Sanctuary: U('crouch', [[0, .02], [.24, .36], [.25, .20, 'crouch-block', .37, .12], [.42, .48], [.80, .50], [.81, .30, 'crouch', .50, .20], [1.10, .04]], cast(.42, .20), { full: true, live: [.46, .84, 1.2], keys: [[.24, { aL: [.60, -.10, .80], fL: [-.60, .60, .50], sh: [50, -30, 0] }], [.42, { aL: [.70, .50, .50], fL: [-.74, .54, .40], sh: [40, -58, 0], head: [-8, 0, 0] }, 'o'], [.80, { aL: [.70, .44, .54], fL: [-.74, .50, .44], sh: [40, -54, 0], head: [-10, 6, 0] }], [1.10, { head: Z, ...LEFT }]] }),
    // he unfolds once round, both arms out, and it opens with him
    'Purifying Nova': U('attack2', [[0, .06], [.34, .60], [.46, .74], [.66, .90], [1.04, 1.28]], cast(.34, .16), { full: true }),
    // he brings it round and lays its head on the place: there
    "Heaven's Fury": U('idle3', [[0, 5.50], [.18, 6.06], [.32, 6.50], [.60, 6.80], [1.0, 7.40]], cast(.32, .14), { live: [.38, .80], keys: [[.18, { chest: [-6, -10, 0], aR: [.70, .60, -.20], fR: [.20, .90, .30], hR: [.30, .60, -.70] }], [.32, { root: [0, -.02, .06], chest: [4, 16, 0], aR: [.34, .06, .94], fR: [.10, .14, .98], hR: [.0, .26, .96] }, 'i'], [.44, { root: [0, -.02, .06], chest: [2, 13, 0], aR: [.36, .16, .92], fR: [.10, .20, .97], hR: [.0, .40, .91] }, 'o'], [.66, { root: [0, -.02, .05], chest: [3, 18, 0], aR: [.30, .08, .94], fR: [.06, .16, .98], hR: [-.04, .30, .95] }], [1.0, { root: Z, chest: Z, ...RIGHT }]] }),
    // shield and mace both go up to it, and he pulls it down on them
    'Apocalypse of Light': U('casting', [[0, .16], [.28, .56], [.40, 1.30], [.55, 1.52], [.70, 1.62], [.72, 1.46, 'slash4', 1.63, .24], [1.36, 2.36]], cast(.55, .27), { keys: [...up(.60, 1.0, .10, 0, 14), [.28, { chest: [-8, 0, 0], aL: [.56, .76, .30], fL: [-.30, .90, .30], sh: [50, -50, 0] }], [.42, { chest: [-11, 0, 0], aL: [.50, .82, .26], fL: [-.30, .92, .24], sh: [50, -58, 0] }], [.56, { chest: [6, 0, 0], aL: [.60, -.20, .78], fL: [-.40, .10, .92], sh: [54, -8, 0] }, 'i'], [1.30, { chest: Z, ...LEFT }]].sort((a, b) => a[0] - b[0]) }),
    // ---- Shield of Faith
    'Holy Shield': U('block', [[0, .0], [.22, .22], [.36, .40], [.60, .57], [.61, .02, 'block2', .57, .10], [1.02, .66]], cast(.36, .12), { live: [.42, .84], keys: [[.36, { root: [0, .04, .03], aL: [.70, .24, .66], fL: [-.62, .44, .64], sh: [56, -20, 0] }, 'o'], [.64, { root: [0, .0, .02], aL: [.70, .10, .70], fL: [-.62, .32, .72], sh: [56, -14, 0] }], [1.02, { root: Z, ...LEFT }]] }),
    "Crusader's Charge": U('run', [[0, .16], [.20, .35], [.40, .46], [.80, .62]], hit(.20, .10), { full: true, keys: [[.08, { aL: [.60, -.70, .20], fL: [-.40, .0, .92], sh: [40, -8, 0] }], [.20, { chest: [8, -14, 0], aL: [.40, -.26, .88], fL: [-.40, .10, .92], sh: [22, -4, 0] }, 'i'], [.46, { chest: [6, -12, 0], aL: [.42, -.34, .84], fL: [-.42, .06, .90], sh: [24, -4, 0] }], [.80, { chest: Z, ...LEFT }]] }),
    // the shield itself goes: from across his breast, backhand, off the arm
    'Blessed Shield': U('~slash3', [[0, .44], [.14, .66], [.24, .80], [.36, .93], [.54, 1.04], [.90, 1.44]], hit(.24, .11), { fade: .14, full: true, home: .54, out: .36, keys: [[.10, { aR: [.96, -.40, .10], fR: [.50, .40, .76] }], [.26, { aR: [.96, -.40, -.10], fR: [.60, .30, .74] }], [.52, RIGHT]] }),
    // mace on shield, twice, like a drum, and he opens his arms to whoever heard it
    Fanaticism: U('idle', [[0, .20], [1.24, 1.44]], roar(.253, .4), { chin: 24, live: [.56, 1.0, 1.4], keys: [
      [.12, { chest: [-3, -8, 0], aR: [.80, -.20, .20], fR: [.30, .60, .70], hR: [.10, .90, .40] }], [.24, { root: [0, -.03, .04], chest: [3, 10, 0], aR: [.50, -.40, .76], fR: [-.50, .06, .86], hR: [-.60, .40, .68] }, 'i'], [.31, { chest: [-2, 0, 0], aR: [.72, -.24, .50], fR: [.10, .40, .90], hR: [0, .80, .60] }, 'o'],
      [.40, { root: [0, -.05, .06], chest: [4, 14, 0], aR: [.46, -.40, .80], fR: [-.56, .06, .82], hR: [-.66, .36, .66], ...LEFT }, 'i'], [.58, { root: [0, .02, -.02], chest: [-14, 10, 0], neck: [-8, 0, 0], head: [-14, 0, 0], aR: [.92, -.16, -.20], fR: [.82, .44, .20], hR: [.50, .84, -.10], aL: [.86, -.40, .10], fL: [.40, .30, .84], sh: [84, -10, 0] }, 'o'], [.94, { root: [0, .01, -.02], chest: [-11, 14, 0], neck: [-6, 0, 0], head: [-12, 8, 0], aR: [.92, -.22, -.16], fR: [.84, .36, .26], hR: [.54, .82, .0], aL: [.86, -.44, .12], fL: [.36, .24, .88], sh: [82, -10, 0] }], [1.24, { root: Z, chest: Z, neck: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // he is the scales: one hand sinks, then the other, and he looks from one to the other
    Conviction: U('sheath-sword1', [[0, .16], [.22, .30], [.36, .40], [.80, .70], [1.12, .30]], cast(.36, .18), { keys: [
      [.20, { root: [0, -.03, 0], chest: [2, 16, 0], aR: [.50, -.60, .60], fR: [.10, .50, .86], hR: [.0, .98, .20], aL: [.50, -.60, .60], fL: [-.10, .40, .90], sh: [60, -10, 0] }], [.36, { chest: [-4, 24, 9], head: [0, -14, -4], aR: [.90, .22, .36], fR: [.70, .50, .50], hR: [.10, .99, .10], aL: [.84, -.50, .20], fL: [.50, -.10, .86], sh: [84, -4, 0] }, 'o'],
      [.62, { chest: [-3, 24, -9], head: [0, 12, 4], aR: [.88, -.46, .14], fR: [.76, .10, .64], hR: [.16, .98, .10], aL: [.88, .20, .42], fL: [.40, .40, .82], sh: [84, -14, 0] }], [.84, { chest: [-3, 22, 2], head: [0, 0, 0], aR: [.90, -.14, .24], fR: [.74, .30, .60], hR: [.12, .99, .10], aL: [.86, -.16, .34], fL: [.44, .16, .88], sh: [84, -8, 0] }], [1.12, { root: Z, chest: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // the shield is set on the stones like a church door, and the cold goes out under it
    'Holy Freeze Aura': U('crouch', [[0, .0], [.20, .16], [.38, .30], [.80, .27], [1.16, .02]], cast(.38, .19), { full: true, live: [.44, .84, 1.4], keys: [[.20, { aL: [.50, -.50, .70], fL: [-.40, .30, .86], sh: [48, -8, 0] }], [.38, { root: [0, -.03, .05], chest: [6, 0, 0], head: [-6, 0, 0], aL: [.34, -.90, .30], fL: [-.30, -.62, .72], sh: [48, -4, 0] }, 'i'], [.80, { root: [0, -.02, .05], chest: [5, 0, 0], head: [-9, 5, 0], aL: [.34, -.88, .32], fL: [-.30, -.58, .75], sh: [48, -4, 0] }], [1.16, { root: Z, chest: Z, head: Z, ...LEFT }]] }),
    // kneeling, the shield hand held up to whoever comes through
    'Guardian Angel': U('casting', [[0, 1.52], [.30, 1.72], [.50, 1.98], [.92, 2.26], [1.30, 2.86]], cast(.50, .18), { chin: 24, full: true, live: [.54, .92], keys: [[.30, { root: [0, .05, 0], neck: [-14, 0, 0], head: [-26, 10, 0] }], [.92, { root: [0, .05, 0], neck: [-16, 0, 0], head: [-30, 14, 0] }], [1.24, { root: Z, neck: Z, head: Z }]] }),
    // one stamp, the mace set down beside him like the post of a gate, and the masonry answers
    'Bastion of Faith': U('kick', [[0, .10], [.24, .34], [.26, .22, 'block', .35, .14], [.40, .44], [.80, .57], [.81, .04, 'block2', .57, .10], [1.24, .66]], roar(.253, .4), { full: true, live: [.44, .84, 1.6], keys: [[.24, { root: [0, .02, -.02], aR: [.60, .30, .50], fR: [.20, .70, .60], hR: [.10, .90, .40] }], [.40, { root: [0, -.05, .02], chest: [2, 12, 0], head: [-4, -4, 0], aR: [.62, -.76, .16], fR: [.10, -.40, .91], hR: [.10, -.97, .22], aL: [.66, -.60, .44], fL: [-.20, -.10, .97], sh: [72, -4, 0] }, 'i'], [.58, { root: [0, -.08, .05], chest: [4, 16, 0], head: [-8, 0, 0] }], [.82, { root: [0, -.02, .02], chest: [-3, 12, 0], head: [-6, -10, 0], aR: [.64, -.74, .18], fR: [.14, -.36, .92], hR: [.12, -.97, .22], aL: [.68, -.56, .46], fL: [-.18, -.04, .98], sh: [74, -5, 0] }], [1.24, { root: Z, chest: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // ---- Zealot
    // five before you have seen one: out, across, back
    Zeal: U('slash2', [[0, .36], [.14, .60], [.36, .87], [.62, 1.23], [.76, 1.40], [1.08, 1.56]], [[.04, 'whoosh'], [.14, 'hit'], [.28, 'whoosh'], [.36, 'hit'], [.52, 'whoosh'], [.62, 'hit']], { home: .74, out: .36 }),
    Vengeance: U('attack4', [[0, .02], [.18, .32], [.19, .50, 'slash', .33, .10], [.30, .68], [.40, .80], [.62, .96], [1.0, 1.46]], hit(.30, .14), { keys: up(.28, .70, .05, 0, 16) }),
    // he draws it all in, low, and throws himself open
    Condemn: U('slash2', [[0, .92], [.20, 1.16], [.27, 1.26], [.40, 1.54], [.58, 1.58], [.86, 1.63]], roar(.202, .4), { live: [.42, .74, 1.5], keys: [[.40, { root: [0, .02, 0], chest: [-10, 0, 0], head: [-8, 0, 0] }], [.70, { root: [0, -.02, 0], chest: [-6, 6, 0], head: [-6, 0, 0] }], [.86, { root: Z, chest: Z, head: Z }]] }),
    'Holy Fire Blade': U('slash5', [[0, .22], [.16, .46], [.27, .61], [.40, .75], [.60, .92], [.98, 1.34]], hit(.27, .14), { full: true }),
    // the head let out on its chain, all the way round
    Sweep: U('attack3', [[0, .06], [.38, .77], [.48, .92], [.66, 1.10], [1.0, 1.66]], hit(.38, .16), { full: true }),
    // the question, put to them over the head of the mace
    Inquisition: U('idle2', [[0, 1.10], [.20, 1.80], [.36, 2.60], [.76, 2.80], [1.12, 3.24]], cast(.36, .16)),
    // the rim of the shield sweeps the table clear, and what was on it flies
    'Blade Barrage': U('~slash', [[0, .34], [.14, .50], [.26, .67], [.38, .82], [.54, .98], [.96, 1.48]], cast(.26, .13), { full: true, fade: .14, home: .60, out: .36, keys: up(.22, .58, .07, 0, 15) }),
    // up and round, and down from the full height of it
    'Final Judgment': U('slash4', [[0, .42], [.14, .70], [.28, 1.04], [.46, 1.37], [.58, 1.50], [.60, 2.62, 'slash2', 1.51, .14], [1.20, 3.40]], [[.12, 'whoosh'], [.34, 'whoosh'], [.46, 'hit']], { full: true }),
    // shield and mace crossed before him, then up like a banner for the rest to see
    Crusade: U('crouching2', [[0, .30], [.28, .14], [.30, .16, 'crouching', .13, .14], [.50, .38], [.86, .47], [1.26, .40]], cast(.50, .24), { live: [.56, 1.0], keys: [[.26, { chest: [8, 0, 0], aR: [.40, -.50, .76], fR: [-.60, .50, .62], hR: [-.50, .86, .10] }], [.50, { root: [0, .03, 0], chest: [-10, 12, 0], head: [-10, 0, 0], aR: [.50, .76, .40], fR: [.10, .98, .16], hR: [.0, 1, .0] }, 'i'], [.90, { root: [0, .01, 0], chest: [-7, 16, 0], head: [-8, 6, 0], aR: [.58, .62, .50], fR: [.16, .95, .24], hR: [.10, .99, .06] }], [1.26, { root: Z, chest: Z, head: Z, ...RIGHT }]] }),
    // ---- Dawn
    Dawnblade: [U('attack2', [[0, .44], [.09, .52], [.18, .61], [.28, .72], [.52, 1.04]], hit(.18, .1)),
      U('slash2', [[0, .30], [.09, .46], [.18, .62], [.30, .76], [.60, .82]], hit(.18, .1), { home: .30, out: .34 }),
      U('slash2', [[0, .66], [.10, .76], [.19, .90], [.30, 1.02], [.60, 1.10]], hit(.19, .1), { home: .30, out: .34 })],
    // he kneels and sets it in the ground like a seed
    Lightwell: U('crouching', [[0, .46], [.22, .24], [.42, .06], [.74, .0], [1.10, .36]], cast(.42, .18), { full: true, live: [.46, .80], keys: [[.24, { chest: [6, 0, 0], aR: [.30, -.60, .74], fR: [-.20, -.40, .88], hR: [-.30, .10, .95] }], [.42, { chest: [10, 6, 0], neck: [-6, 0, 0], head: [-10, 0, 0], aR: [.24, -.64, .74], fR: [-.14, -.62, .76], hR: [-.16, -.70, .70] }, 'i'], [.74, { chest: [8, 4, 0], neck: [-8, 0, 0], head: [-16, 0, 0], aR: [.26, -.60, .76], fR: [-.14, -.56, .80], hR: [-.16, -.64, .74] }], [1.10, { chest: Z, neck: Z, head: Z, ...RIGHT }]] }),
    // two beats, and shield and mace are the arms of them
    'Seraph Wings': U('jump', [[0, .0], [.14, .09], [.22, .17], [.50, .44], [.70, .69], [.94, .83]], [[.14, 'whoosh'], [.22, 'cast'], [.44, 'whoosh']], { chin: 24, full: true, flat: true, keys: [[.12, { aL: [.70, -.70, -.10], fL: [.10, -.30, .94], sh: [80, 0, 0], aR: [.70, -.70, -.10], fR: [.40, -.10, .90], hR: [.20, .60, .76] }], [.22, { chest: [-8, 8, 0], aL: [.90, .40, .10], fL: [.70, .60, .30], sh: [110, -20, 0], aR: [.90, .40, .10], fR: [.80, .56, .10], hR: [.60, .80, .0] }, 'o'], [.34, { chest: [6, 4, 0], aL: [.90, -.40, .20], fL: [.70, -.20, .60], sh: [104, 6, 0], aR: [.90, -.40, .20], fR: [.80, -.10, .50], hR: [.80, .50, .30] }], [.46, { chest: [-6, 8, 0], aL: [.92, .34, .10], fL: [.70, .60, .30], sh: [110, -18, 0], aR: [.92, .34, .10], fR: [.80, .56, .10], hR: [.60, .80, .0] }], [.62, { chest: [6, 0, 0], aL: [.84, -.44, .30], fL: [.30, -.10, .90], sh: [84, 0, 0], aR: [.84, -.44, .30], fR: [.50, .10, .80], hR: [.40, .80, .40] }], [.94, { chest: Z, ...LEFT, ...RIGHT }]] }),
    // drawn from the left hip and let go of at the end of the arm
    'Radiant Cascade': U('sheath-sword2', [[0, .74], [.12, .56], [.24, .34], [.36, .16], [.84, .0]], cast(.24, .11), { keys: [[.12, { chest: [2, -20, 0], aR: [.30, -.50, .80], fR: [-.80, .10, .60], hR: [-.60, .70, -.20] }], [.24, { root: [0, -.02, .06], chest: [2, 14, 0], aR: [.60, -.10, .80], fR: [.40, .10, .90], hR: [.30, .30, .90] }, 'i'], [.36, { root: [0, -.02, .05], chest: [0, 20, 0], aR: [.90, .04, .44], fR: [.84, .30, .44], hR: [.70, .70, .20] }, 'o'], [.84, { root: Z, chest: Z, ...RIGHT }]] }),
    // the hammer of the sun: from behind his back, over his head and into the ground between his feet and theirs
    'Solar Hammer': U('idle3', [[0, 5.90], [.24, 6.50], [.26, .06, 'crouching3', 6.51, .20], [.44, .14], [.76, .30], [.78, .10, 'crouching', .31, .10], [1.14, .44]], hit(.44, .18), { full: true, live: [.52, .80, 1.2], keys: [[.24, { root: [0, .03, -.05], chest: [-12, 0, 0], aR: [.50, .84, .10], fR: [.10, .70, -.60], hR: [-.10, .20, -.95] }], [.34, { chest: [-4, 0, 0], aR: [.40, .84, .40], fR: [.0, .90, .40], hR: [-.10, .90, .40] }], [.44, { root: [0, .04, .10], chest: [14, 0, 0], neck: [-8, 0, 0], head: [-12, 0, 0], aR: [.30, -.40, .86], fR: [-.16, -.50, .85], hR: [-.14, -.46, .88] }, 'i'], [.74, { root: [0, .06, .09], chest: [11, 0, 0], neck: [-10, 0, 0], head: [-18, 0, 0], aR: [.32, -.44, .84], fR: [-.16, -.44, .88], hR: [-.14, -.40, .90] }], [1.14, { root: Z, chest: Z, neck: Z, head: Z, ...RIGHT }]] }),
    'Beacon of Valor': U('idle2', [[0, .10], [.42, .82], [.90, 1.40], [1.20, 1.70]], cast(.42, .21), { chin: 24, live: [.48, .92], keys: [[.30, { aR: [.60, .10, .80], fR: [.20, .80, .56], hR: [.0, .99, .10] }, 'o'], [.42, { chest: [-6, 10, 0], head: [-8, 0, 0], aR: [.56, .56, .60], fR: [.10, .96, .26], hR: [.0, 1, .0] }, 'i'], [.66, { chest: [-5, 2, 0], head: [-6, 10, 0], aR: [.66, .54, .52], fR: [.22, .95, .20], hR: [.12, .99, .0] }], [.90, { chest: [-4, 14, 0], head: [-6, -8, 0], aR: [.50, .52, .68], fR: [.06, .94, .32], hR: [-.06, .99, .06] }], [1.20, { chest: Z, head: Z, ...RIGHT }]] }),
    // up as a man, and down as a sword
    'Falling Sword': U('attack', [[0, .30], [.10, .46], [.34, .80], [.50, 1.02], [.58, 1.14], [.70, 1.34], [.86, 1.56], [1.24, 2.20]], [[.1, 'jump'], [.46, 'whoosh'], [.58, 'hit']], { full: true, flat: true }),
    // he comes up from his knee and both arms open as he rises
    'Wings of Judgment': U('casting', [[0, 1.96], [.24, 2.20], [.42, 2.52], [.62, 2.62], [1.02, 2.93]], cast(.42, .20), { full: true, fade: .18, keys: [[.20, { neck: [-12, 0, 0], head: [-22, 8, 0] }], [.42, { root: [0, .06, 0], chest: [-12, 10, 0], neck: [-8, 0, 0], head: [-14, 0, 0], aL: [.94, .24, -.10], fL: [.84, .50, .10], sh: [120, -20, 0], aR: [.94, .24, -.10], fR: [.88, .46, .0], hR: [.70, .70, -.10] }, 'o'], [.62, { root: [0, .05, 0], chest: [-9, 12, 0], neck: [-6, 0, 0], head: [-10, 0, 0], aL: [.96, .10, .04], fL: [.86, .36, .24], sh: [116, -14, 0], aR: [.96, .10, .04], fR: [.90, .36, .14], hR: [.76, .64, .0] }], [1.02, { root: Z, chest: Z, neck: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // the shield before his face; then he stands up out of it taller than he is
    'Avatar of Dawn': U('power-up', [[0, .02], [.36, .28], [.60, .60], [1.10, 1.20], [1.50, 1.76]], cast(.60, .24), { chin: 30, live: [.70, 1.2, 1.2], keys: [[.36, { root: [0, -.08, 0], chest: [6, 0, 0] }], [.60, { root: [0, .03, 0], chest: [0, 22, 0], aL: [.86, -.36, -.10], fL: [.80, -.10, .20], sh: [116, 0, 0], aR: [.86, -.36, -.10], fR: [.84, .0, .20], hR: [.60, .76, .10] }, 'i'], [1.10, { root: [0, .05, 0], chest: [-4, 28, 0], aL: [.92, .30, .0], fL: [.84, .50, .10], sh: [118, -18, 0], aR: [.92, .30, .0], fR: [.86, .50, .0], hR: [.56, .82, .0] }], [1.50, { root: Z, chest: Z, ...LEFT, ...RIGHT }]] }),
  },
  signs: {
    // Judgement. He gathers it over two beats, goes up with it, and it comes down with the whole man
    signature: U('slash2', [[0, 1.30], [.24, 1.62], [.44, 1.92], [.58, 2.16], [.71, 2.43], [.86, 2.62], [1.10, 2.80], [1.60, 3.46]], [[.06, 'whoosh'], [.56, 'whoosh'], [.71, 'cast']], { full: true, keys: up(.66, 1.12, .08, 0, 16) }),
    // Divine Smite. The mace held up into the light as long as he dares, and then all of it into the ground
    great: U('casting', [[0, .08], [.28, .54], [.54, 1.28], [.76, 1.72], [.98, 1.80], [1.30, 2.30], [1.84, 2.93]], [[.30, 'whoosh'], [.60, 'whoosh'], [.76, 'cast']], { chin: 30, full: true, live: [.86, 1.30], keys: [[.54, { root: [0, .03, 0], chest: [-8, 0, 0] }], [.76, { root: [0, .04, 0], chest: [4, 0, 0], neck: [-14, 0, 0], head: [-26, 6, 0] }, 'i'], [1.30, { root: [0, .05, 0], chest: Z, neck: [-16, 0, 0], head: [-30, 12, 0] }], [1.70, { root: Z, neck: Z, head: Z }]] }),
  },
}, WARD);
