import { act, hit, cast, poise, warded, covered, rec, fist } from './kit.js'; import WARD from './paladin_ward.js'; import COVER from './paladin_cover.js'; import { straight } from './straight.js';

// The Paladin. He stands as stand/paladin.js says: a sentry of the church, the right leg a pillar, the mace laid back over the shoulder on that side, the board before his left, the breast open.
// So every deed of his sets out from the shoulder and comes home to it: the hip begins, the trunk follows, the mace comes last and is slow at first, for it is heavy; and the board swings out of its way like a door and shuts behind it.
// All of it was cut anew for this stand out of recordings of men with an axe, a great sword and a staff (assets/motion: axe, strike, great, magic and a few from Mesh2Motion); what they do with the left arm is not used, for there hangs a board on it: that arm is written.
//   act() [[second of the deed, second of the recording, then if another takes over: its name, where the last had got to, how long they melt]...]
const Z = [0, 0, 0], mix = (...L) => L.flat().sort((a, b) => a[0] - b[0]);
/** A pose that is held goes on: from a to b it sinks forward, draws one breath and strains back up, s times as much as usual. */
const breath = (a, b, s = 1) => { const d = b - a; return [[a, { spine: Z }], [a + d * .38, { spine: [4.5 * s, 2 * s, .8 * s] }], [a + d * .80, { spine: [-3 * s, -2.5 * s, -.6 * s] }], [b + .16, { spine: Z }]]; };
const roar = (t, at) => [[t, 'roar'], [at, 'cast']];

// as he stands, seen from his breast: the board before his left side, the mace over the right shoulder
const LEFT = { aL: [.29, -.96, -.06], fL: [.08, -.66, .74], sh: [36, 8, -5] }, RIGHT = { aR: [.34, -.93, .15], fR: [-.19, .44, .88], hR: [.40, .68, -.61] };
const SHOULDER = { aR: [.40, -.90, .16], fR: [.06, .52, .85], hR: [.30, .74, -.60] };          // and on the run: a little further out, for it rides there
// the board: AWAY it hangs open beside him while the mace goes past; FRONT it stands before breast and mouth; PUNCH it is where he hits with it; ROOF it lies over him; WIDE it is flung open; DOWN it stands by the knee; LIFT it is held up to the light
const AWAY = { aL: [.66, -.74, -.10], fL: [.52, -.52, .68], sh: [80, 4, 0] }, FRONT = { aL: [.44, -.80, .40], fL: [-.40, .02, .92], sh: [16, 2, 0] }, PUNCH = { aL: [.40, -.36, .84], fL: [.06, .02, 1], sh: [22, -2, 0] }, ROOF = { aL: [.60, .10, .79], fL: [-.50, .55, .67], sh: [34, -42, 0] };
const WIDE = { aL: [.92, -.34, .18], fL: [.86, .0, .50], sh: [98, -4, 0] }, DOWN = { aL: [.44, -.89, .12], fL: [.14, -.86, .49], sh: [48, 14, -4] }, LIFT = { aL: [.72, .52, .46], fL: [.20, .92, .34], sh: [64, -14, 0] };
/** The board swings open for a blow that lands at h of a deed d seconds long, and is home before it is over. */
const door = (h, d, S = AWAY) => [[h * .62, S], [h + (d - h) * .22, S], [h + (d - h) * .80, LEFT]];
// where the mace is when it is not the recording's: ASIDE out of the way and ready, HIP let down beside the thigh, STAFF upright before the breast, SUN held up as high as he reaches
const ASIDE = { aR: [.62, -.78, -.08], fR: [.34, .30, .89], hR: [.36, .80, -.48] }, HIP = { aR: [.44, -.88, -.18], fR: [.22, -.82, .52], hR: [.30, -.90, .32] };
// and when nobody is about: both hands on what hangs at his hip and lies on his back
const TO_HIP = { aR: [-.34, -.62, .71], fR: [-.84, -.40, .36], hR: [-.30, -.82, -.48] }, OUT = { aL: [.95, .06, .30], fL: [.62, .66, .42], sh: [70, -10, 0] }, OVER = { aL: [.72, .66, -.20], fL: [-.42, .22, -.88], sh: [165, -6, 0] }, NAPE = { aL: [.52, .80, .16], fL: [-.42, -.34, -.84], sh: [165, -6, 0] }, EASY = { aL: [.24, -.97, .04], fL: [.06, -.90, .43], aR: [.24, -.97, .04], fR: [.06, -.90, .43] };

export default warded(covered({
  soft: .40,          // no deed gives the body back to the stand faster than this: a mace and a door of a shield are not snatched home
  poise: poise(9, { ...LEFT, ...RIGHT }),          // the stand itself: stand/paladin.js
  stance: { ...LEFT, ...RIGHT, fingL: [0, 0, 90], tipL: [0, 0, 96] },
  straps: { way: 20, at: [-.035, .008], deep: .095, arm: [.18, .055] },          // how the shield is buckled to him: buckle.js
  runPose: { ...LEFT, ...SHOULDER },
  gait: { step: 1.16, leap: 1.04, armSwing: 0, twist: 0, lean: 0, runLean: 0, bob: .3, weave: .02, carry: { R: [7, 9], hand: .7, nod: [2, 1.5] } },
  moves: { ward: true, tread: true, level: [.1, .04], sink: [.055, 18], track: { stand: .17, walk: .11, run: .06, side: .20, toes: 62 }, plumb: { by: .75, most: 28 }, gaze: { by: .85, most: 46, up: 14, low: 8 }, idle: ['paladin/idle4'], walk: { f: 'paladin/walk', b: 'paladin/walk2', l: 'paladin/strafe2', r: 'paladin/strafe' }, run: { f: 'paladin/run', b: 'paladin/run2', l: 'paladin/strafe3', r: 'paladin/strafe4' }, over: undefined, rest: .8, keep: { left: [0, .30, .70], sh: [0, .30, .75], right: [0, .80, .92] } },
  // nobody about: the mace on the hip, the shield on the back, and he goes like a man who has a long way behind him and one before him. The left hand lies on the mace while he stands
  peace: {
    hip: { at: [-.02, .11], way: [-.88, -.47] }, back: { y: -.23, roll: 9 },
    elbow: [.30, -.75, -.60],          // the arm whose hand lies on the mace: its elbow looks back and down. Out to the side (.71) it tore the cape apart
    stance: { ...EASY, hL: [.04, -.96, .28], hR: [.04, -.96, .28], ...fist(74, 30) },          // the left one is shut on the grip of the mace, whether he stands or goes: how far it shuts in each glove, fist.js knows
    poise: poise(10, { root: [-.11, 0, 0], hips: [0, 6, -5], spine: [-1, 0, 3], chest: [-3, 4, 3], head: [0, -7, -2] }, { root: [-.09, 0, .01], hips: [0, 4, -4], chest: [-3, -4, 2], head: [1, 12, 1] }),
    gait: { carry: null, step: 1.02, leap: 1.02 },
    moves: { idle: ['paladin/rest', 'paladin/rest2'], walk: { f: 'paladin/stroll', b: 'paladin/stroll-b', l: 'paladin/stroll-l', r: 'paladin/stroll-r' }, run: { f: 'paladin/jog', b: 'paladin/stroll-b', l: 'paladin/stroll-l', r: 'paladin/stroll-r' }, fidget: .5 },
  },
  clips: {
    // ---- away with it, and out with it again
    stow: act('axe/disarm-underarm', [[0, .10], [.40, .62], [.84, 1.02], [1.22, 1.50]], [], { loose: true, fade: .16, out: .3, turns: .58, stows: { R: [.38, .56], L: [.84, .98] }, keys: [rec(.06, 'R', 'chest'), [.14, AWAY], [.26, { chest: [4, 12, 0], aR: [-.06, -.66, .75], fR: [-.66, -.10, .74], hR: [-.80, -.10, .59] }], [.34, { chest: [5, 18, 0], aR: [-.26, -.56, .79], fR: [-.86, -.20, .47], hR: [-.86, -.50, .06] }], [.42, { chest: [5, 20, 0], ...TO_HIP, ...AWAY }], [.50, AWAY], [.54, { chest: [5, 16, 0], ...TO_HIP }], [.62, { chest: [1, 4, 0], ...OUT }], [.74, { aR: [.06, -.92, .38], fR: [-.14, -.66, .74], hR: [-.10, -.80, .50] }], [.80, { chest: [-4, -8, 0], ...OVER }], [.92, { chest: [-5, -10, 0], ...NAPE }], [1.0, { chest: [-4, -8, 0], ...NAPE, aR: EASY.aR, fR: EASY.fR, hR: [.04, -.96, .28] }], [1.10, { aL: [.62, .10, .60], fL: [-.10, .20, .90] }], [1.22, { chest: Z, ...EASY, hL: [.04, -.96, .28], hR: [.04, -.96, .28] }]] }),
    fetch: act('axe/unarmed-equip-underarm', [[0, .20], [.14, .38], [.36, .66], [.76, 1.10]], [[.16, 'whoosh']], { loose: true, fade: .10, turns: .16, fetches: { R: [.14, .19], L: [.18, .25] }, keys: [rec(.06, 'hips', 'spine'), [.10, { chest: [5, 22, 0], ...TO_HIP }], [.15, { chest: [2, 8, 0], ...TO_HIP }], [.16, OVER], [.22, { chest: [-4, -4, 0], ...OVER, aR: [.10, -.60, .79], fR: [-.30, .10, .95], hR: [-.50, .20, .84] }], [.30, { aL: [.96, .02, -.26], fL: [.70, -.10, .10], sh: [120, -6, 0] }], [.34, { chest: [-2, 4, 0], aR: [.60, -.30, .74], fR: [.30, .50, .81], hR: [.10, .90, .40] }], [.42, WIDE], [.52, { ...RIGHT, ...AWAY }], [.70, { chest: Z, ...LEFT }], [.76, { chest: Z, ...LEFT, ...RIGHT }]] }),
    // ---- seven blows, and none falls like another
    // off the shoulder and level across them, as a man fells a tree: the hip opens first, the head of the mace comes last
    swing1: act('axe/horizontal', [[0, .50], [.08, .58], [.19, .82], [.27, .96], [.40, 1.08], [.78, 1.36]], hit(.19), { keys: door(.19, .78) }),
    // back again, backhand and rising, the elbow before the fist
    swing2: act('axe/melee-combo-attack3', [[0, 1.60], [.09, 1.74], [.19, 1.92], [.28, 2.04], [.42, 2.14], [.80, 2.44]], hit(.19), { keys: door(.19, .80) }),
    // both arms' worth of it with one: straight up behind the head, a breath there, and down in front of him
    swing3: act('axe/downward', [[0, .30], [.18, .55], [.28, .70], [.38, .92], [.46, 1.0], [.58, 1.08], [.92, 1.60]], hit(.38, .14), { depth: .2, keys: door(.38, .92) }),
    // from the shoulder down to his left boot
    swing4: act('strike/attack-sword-attack', [[0, .26], [.10, .42], [.21, .60], [.29, .68], [.44, .76], [.92, 1.20]], hit(.21), { keys: door(.21, .92) }),
    // a short one with the back of the hand, no wind-up to speak of
    swing5: act('axe/backhand', [[0, 1.56], [.09, 1.70], [.20, 1.92], [.28, 2.02], [.60, 2.36]], hit(.20), { out: .44, keys: door(.20, .60) }),
    // the board itself, out of the hip, straight into them
    swing6: act('~strike/attack-spear-thrust', [[0, .08], [.13, .26], [.24, .44], [.34, .52], [.72, 1.0]], hit(.24, .11), { keys: [[.10, { ...FRONT, ...ASIDE }], [.14, { ...FRONT, ...ASIDE }], [.24, { ...PUNCH, ...ASIDE }, 'i'], [.34, { ...PUNCH, ...ASIDE }], [.64, { ...LEFT, ...RIGHT }]] }),
    // the last of them: up over the head with the whole back, and down between his boots
    swing7: act('axe/melee-combo-attack2', [[0, 2.06], [.16, 2.30], [.24, 2.46], [.31, 2.62], [.40, 2.72], [.54, 2.80], [.92, 3.30]], hit(.31, .13), { depth: .25, keys: door(.31, .92) }),
    // ---- shield and hand
    cast: act('magic/1h-attack1', [[0, .34], [.12, .54], [.24, .76], [.42, .90], [.80, 1.30]], cast(.24), { keys: [[.12, { ...FRONT, ...ASIDE }], [.24, { ...PUNCH, ...ASIDE }, 'i'], [.42, { ...PUNCH, ...ASIDE }], [.70, { ...LEFT, ...RIGHT }]] }),
    throw: act('strike/attack-overhandthrow', [[0, .16], [.13, .40], [.24, .60], [.36, .74], [.76, 1.16]], [[.13, 'whoosh'], [.24, 'throw']], { keys: door(.24, .76) }),
    // the blow comes on the board: he gives with the knees and the hip and leans back into it
    guard: act('axe/block-react-large', [[0, .06], [.10, .20], [.28, .46], [.54, .90]], [], { steps: [], keys: [[.07, { ...FRONT, ...ASIDE }], [.17, { ...FRONT, ...ASIDE, chest: [-6, -6, 0], root: [0, -.02, -.05] }, 'o'], [.34, { ...FRONT, ...ASIDE, chest: [5, 5, 0], root: [0, -.02, .04] }], [.54, { ...LEFT, ...RIGHT, chest: Z, root: Z }]] }),
    guard2: act('lancer/block-lean', [[0, .60], [.12, .78], [.36, 1.10], [.60, 1.40]], [], { steps: [], keys: [[.08, { ...FRONT, ...HIP }], [.20, { ...FRONT, ...HIP, chest: [-3, -14, 0], hips: [0, -6, 0], root: [0, -.02, -.05] }, 'o'], [.40, { ...FRONT, ...ASIDE, chest: [4, 8, 0], hips: [0, 4, 0], root: [0, -.01, .04] }], [.60, { ...LEFT, ...RIGHT, chest: Z, hips: Z, root: Z }]] }),
    // what comes from above slides off the roof he makes of it
    guard3: act('magic/block-react-large', [[0, .04], [.12, .18], [.36, .50], [.62, .84]], [], { steps: [], keys: [[.09, { ...ROOF, ...ASIDE }], [.18, { ...ROOF, ...ASIDE, chest: [6, 0, 0], root: [0, -.05, -.02] }, 'o'], [.38, { ...ROOF, ...ASIDE, chest: [-3, 0, 0], root: [0, -.02, .02] }], [.62, { ...LEFT, ...RIGHT, chest: Z, root: Z }]] }),
    // ---- struck: the breast gives, the head last
    hurt: act('axe/react-large-gut', [[0, .06], [.09, .20], [.22, .42], [.44, .84]], [], { out: .26, fade: .06, steps: [] }),
    hurt2: act('magic/react-large-from-front', [[0, .06], [.12, .26], [.26, .46], [.49, .80]], [], { out: .26, fade: .06, steps: [] }),
    hurt3: act('magic/react-small-from-front', [[0, .04], [.10, .20], [.26, .44], [.50, .86]], [], { out: .26, fade: .06, steps: [], keys: [[.10, HIP], [.30, HIP], [.48, RIGHT]] }),
    // too much for the board: it is beaten open, he goes back over his heel, and drags it before him again
    hurt4: act('barbarian/impact-stagger', [[0, .10], [.12, .30], [.28, .60], [.51, .98]], [], { out: .28, fade: .06, keys: [[.09, WIDE], [.24, WIDE], [.44, LEFT]] }),
    hurtB: act('magic/react-large-from-back', [[0, .10], [.11, .30], [.24, .52], [.43, .86]], [], { out: .28, fade: .06, keys: [[.12, AWAY], [.40, LEFT]] }),
    hurtL: act('axe/react-large-from-left', [[0, .04], [.10, .20], [.24, .42], [.43, .72]], [], { out: .26, fade: .06, steps: [], keys: [[.10, DOWN], [.26, DOWN], [.42, LEFT]] }),
    hurtR: act('axe/react-large-from-right', [[0, .04], [.10, .22], [.24, .46], [.43, .80]], [], { out: .26, fade: .06, steps: [] }),
    // struck through: he stands one long moment as if nothing were, the knees go, and he falls like a gate
    die: act('barbarian/death-felled', [[0, .30], [.30, 1.30], [.62, 2.30], [.86, 2.90], [1.10, 3.32], [1.30, 3.60], [1.72, 4.30]], [[1.10, 'fall']], { hold: true, full: true, fade: .10, pillow: .10 }),
    // or thrown off his boots, on to his back
    die2: act('magic/react-death-backward', [[0, .10], [.20, .40], [.44, .84], [.60, 1.16], [.80, 1.50], [1.40, 2.60]], [[.60, 'fall']], { hold: true, full: true, fade: .10, pillow: .08 }),
    // ---- what every hero can do, in his way
    drink: act('gait/one-hand-weapon-idle', [[0, .10], [1.04, 1.14]], [[.36, 'cast']], { chin: 28, keys: [[.14, { ...DOWN, aR: [.56, -.70, .40], fR: [-.10, .70, .70], hR: [.40, .90, -.10] }], [.34, { chest: [-5, 4, 0], neck: [-8, -4, 0], head: [-12, -10, -3], ...DOWN, aR: [.62, -.44, .62], fR: [-.58, .80, .16], hR: [.60, .78, -.18] }, 'o'], [.68, { chest: [-9, 6, 0], neck: [-12, -4, 0], head: [-18, -10, -4], ...DOWN, aR: [.62, -.30, .70], fR: [-.58, .80, .10], hR: [.66, .72, -.20] }], [.88, { ...DOWN, ...RIGHT }], [1.04, { chest: Z, neck: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // on one knee, the head of the mace on the floor before him, both hands and the brow over it
    pray: act('sword/casting', [[0, .70], [.60, 1.24], [.90, 1.60], [1.66, 1.76], [2.40, 2.60]], [[.9, 'cast']], { full: true, deep: true, soles: [[.74, 1.82, 'L']], out: .5, chin: 20, keys: [[.26, AWAY], [.40, { aR: [.60, -.60, .53], fR: [-.10, .30, .95], hR: [.10, .60, .79] }], [.80, { head: [12, 0, 0], aR: [.26, -.66, .70], fR: [-.62, -.08, .78], hR: [-.06, -.96, .26], ...AWAY }], [1.66, { head: [14, 0, 0], aR: [.26, -.66, .70], fR: [-.62, -.08, .78], hR: [-.06, -.96, .26], ...AWAY }], [2.36, { head: Z, ...LEFT, ...RIGHT }]] }),
    push: act('magic/2h-attack2', [[0, .74], [.12, .98], [.25, 1.24], [.42, 1.36], [.74, 1.80]], cast(.25), { keys: [[.12, { ...FRONT, ...HIP }], [.25, { ...PUNCH, ...HIP }, 'i'], [.44, { ...PUNCH, ...HIP }], [.70, { ...LEFT, ...RIGHT }]] }),
    raise: act('magic/2h-cast-spell1', [[0, .62], [.18, .86], [.36, 1.24], [.62, 1.44], [.96, 1.90]], cast(.36, .16), { chin: 32, keys: door(.36, .96, DOWN) }),
    roar: act('axe/taunt-battlecry', [[0, .10], [.14, .36], [.27, .62], [.64, 1.10], [1.0, 1.80]], roar(.2, .27), { chin: 13, keys: [[.12, FRONT], [.27, WIDE], [.62, WIDE], [.90, LEFT]] }),
    // two steps' worth of back in one arm: up, and into the stones before his boots
    slam: act('strike/attack-two-handed-overhead-slam', [[0, .16], [.24, .56], [.32, .66], [.41, .80], [.60, .88], [1.08, 1.50]], hit(.41, .15), { deep: true, stones: [[.41, .60]], keys: door(.41, 1.08) }),
    wake: act('~barbarian/death-felled', [[0, 4.40], [.60, 3.40], [1.30, 2.60], [2.20, 1.40], [3.15, .30]], [], { full: true, out: .6 }),
    channel: act('magic/2h-attack3', [[0, 1.50], [1.05, 2.10], [2.10, 1.50]], [[.1, 'cast']], { chin: 26, loop: true, fade: .16, keys: [[0, LEFT], [2.10, LEFT]] }),
    dash: act('strike/attack-sword-dash-rm', [[0, .10], [.12, .26], [.28, .46], [.40, .66]], [[.02, 'whoosh']], { fade: .06, out: .22, depth: .3, keys: [[.08, { ...FRONT, ...SHOULDER }], [.30, { ...FRONT, ...SHOULDER }], [.40, { ...LEFT, ...RIGHT }]] }),
    leap: act('axe/melee-run-jump-attack', [[0, .98], [.10, 1.20], [.34, 1.50], [.50, 1.74], [.62, 1.93], [.74, 2.06], [.92, 2.40]], [[.1, 'jump'], [.62, 'hit']], { full: true, flat: true, soles: [[.62, .92, 'LR']], home: .74, out: .34, stones: [[.62, .72]], keys: [[.30, WIDE], [.62, AWAY], [.78, AWAY], [.92, LEFT]] }),
    whirl: act('axe/360-low', [[0, .60], [.40, .90], [.80, .60]], [], { loop: true, fade: .10, keys: [[0, AWAY], [.8, AWAY]] }),
    charge: act('axe/run-forward', [[0, 0], [.48, .73]], [], { loop: true, fade: .08, keys: [[0, { ...FRONT, ...SHOULDER }], [.48, { ...FRONT, ...SHOULDER }]] }),
    smite: act('strike/attack-shield-oneshot', [[0, .0], [.14, .08], [.27, .19], [.38, .27], [.62, .60]], cast(.27, .10), { keys: [[.27, ASIDE], [.40, ASIDE], [.60, RIGHT]] }),
    throwoff: act('~strike/attack-spear-throw', [[0, .20], [.12, .44], [.20, .60], [.30, .72], [.70, 1.10]], [[.10, 'whoosh'], [.20, 'throw']], { fade: .12, home: .40, out: .36, keys: [[.16, ASIDE], [.40, ASIDE], [.62, RIGHT]] }),
  },
  skills: {},
  signs: {},
}, LEFT, COVER), WARD);
