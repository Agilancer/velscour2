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
    swing1: act('axe/horizontal', [[0, .50], [.08, .58], [.19, .86], [.27, .98], [.40, 1.08], [.78, 1.36]], hit(.19), { home: .36, keys: door(.19, .78) }),
    // back again, backhand and rising, the elbow before the fist
    swing2: act('axe/melee-combo-attack3', [[0, 1.34], [.10, 1.60], [.19, 1.80], [.26, 1.91], [.38, 2.02], [.80, 2.40]], hit(.19), { home: .38, keys: door(.19, .80) }),
    // both arms' worth of it with one: straight up behind the head, a breath there, and down in front of him
    swing3: act('axe/downward', [[0, .30], [.18, .55], [.28, .70], [.38, .92], [.46, 1.0], [.58, 1.08], [.92, 1.60]], hit(.38, .14), { home: .58, depth: .2, keys: door(.38, .92) }),
    // from the shoulder down to his left boot
    swing4: act('strike/attack-sword-attack', [[0, .26], [.10, .42], [.21, .60], [.29, .68], [.44, .76], [.92, 1.20]], hit(.21), { home: .40, depth: .3, keys: door(.21, .92) }),
    // a short one with the back of the hand, no wind-up to speak of
    swing5: act('strike/attack-one-hand-slash-combo', [[0, .78], [.10, .96], [.20, 1.12], [.29, 1.24], [.60, 1.52]], hit(.20), { out: .44, home: .36, keys: door(.20, .60) }),
    // the board itself, out of the hip, straight into them
    swing6: act('~strike/attack-spear-thrust', [[0, .08], [.13, .26], [.24, .44], [.34, .52], [.72, 1.0]], hit(.24, .11), { home: .42, keys: [[.10, { ...FRONT, ...ASIDE }], [.14, { ...FRONT, ...ASIDE }], [.24, { ...PUNCH, ...ASIDE }, 'i'], [.34, { ...PUNCH, ...ASIDE }], [.64, { ...LEFT, ...RIGHT }]] }),
    // the last of them: up over the head with the whole back, and down between his boots
    swing7: act('axe/melee-combo-attack2', [[0, 2.06], [.16, 2.30], [.24, 2.48], [.31, 2.68], [.40, 2.74], [.54, 2.80], [.92, 3.30]], hit(.31, .13), { home: .50, depth: .25, keys: mix(door(.31, .92), [[.22, { spine: Z, chest: Z }], [.32, { spine: [-8, 0, 0], chest: [-14, 0, 0], neck: [-4, 0, 0] }], [.92, { spine: Z, chest: Z, neck: Z }]]) }),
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
  skills: {
    // ---- Holy Wrath
    // off the shoulder and let go of at the end of the arm; then from below, underarm
    'Holy Bolt': [act('magic/1h-attack2', [[0, .24], [.08, .36], [.18, .54], [.28, .70], [.58, 1.20]], cast(.18, .08), { keys: [[.09, { aR: [.50, -.20, -.10], fR: [.20, .84, -.10], hR: [.10, .70, -.60] }], [.18, { aR: [.42, -.16, .88], fR: [.12, .10, .98], hR: [.02, .16, .98] }, 'i'], [.28, { aR: [.40, -.40, .80], fR: [.10, -.20, .97], hR: [.0, -.20, .98] }], [.52, RIGHT], ...door(.18, .58, DOWN)] }),
      act('magic/1h-attack3', [[0, .60], [.08, .76], [.18, .98], [.28, 1.14], [.56, 1.50]], cast(.18, .08), { keys: [[.08, HIP], [.18, { aR: [.44, -.40, .80], fR: [.16, .30, .94], hR: [.10, .60, .80] }, 'i'], [.28, { aR: [.46, .10, .86], fR: [.18, .66, .74], hR: [.12, .90, .40] }], [.50, RIGHT], ...door(.18, .56, DOWN)] })],
    // the mace goes once round over his head at the length of his arm, and what goes on turning is let go of before him
    'Blessed Hammer': act('axe/360-high', [[0, .28], [.13, .42], [.27, .74], [.42, 1.05], [.60, 1.30], [.96, 1.70]], cast(.27, .14), { full: true, home: .62, keys: door(.27, .96) }),
    // three beats of a mason: up with it, over, and its head is set in the stones, his weight on it for one breath
    Consecration: act('great/casting', [[0, 1.10], [.20, 1.60], [.30, 2.10], [.40, 2.48], [.62, 2.66], [1.12, 3.60]], cast(.40, .16), { deep: true, home: .72, stones: [[.40, .56]], keys: door(.40, 1.12) }),
    // the mace points to heaven, and he pulls it down on them with the whole back
    'Fist of the Heavens': act('great/high-spin-attack', [[0, .80], [.17, .98], [.24, 1.10], [.32, 1.30], [.48, 1.42], [1.0, 1.80]], cast(.32, .14), { home: .56, depth: .2, keys: door(.32, 1.0) }),
    // the mace levelled over the rim of the board at whoever is judged, both boots planted, and he leans into it
    'Judgment Beam': act('magic/2h-attack3', [[0, .60], [.16, .90], [.30, 1.30], [.46, 1.46], [1.60, 2.60], [1.90, 3.10]], cast(.30, .16), { depth: .1, aim: [[.14, { aR: [.56, -.60, -.50], fR: [.40, .40, .82], hR: [.19, .66, .73] }], [.30, { aR: [.42, -.12, .90], fR: [.06, .06, 1], hR: [-.03, .08, .99] }], [1.0, { aR: [.44, -.06, .90], fR: [.08, .10, .99], hR: [.01, .12, .99] }], [1.58, { aR: [.42, -.12, .90], fR: [.06, .06, 1], hR: [-.03, .08, .99] }]], keys: [[.14, AWAY], [.30, DOWN], [1.62, DOWN], [1.88, { ...LEFT, ...RIGHT }]] }),
    // he holds the board over himself, and there is room under it for others
    Sanctuary: act('magic/2h-area-attack1', [[0, .40], [.24, .82], [.42, 1.06], [.80, 1.14], [1.10, 2.10]], cast(.42, .20), { depth: .15, home: .84, keys: mix(breath(.46, .80, .8), [[.22, { ...FRONT, ...ASIDE }], [.42, { ...ROOF, ...HIP }, 'o'], [.78, { ...ROOF, ...HIP }], [1.04, { ...LEFT, ...RIGHT }]]) }),
    // gathered behind the board, and then he throws both arms open and it opens with him
    'Purifying Nova': act('magic/2h-area-attack2', [[0, 1.24], [.18, 1.58], [.34, 1.92], [.56, 2.14], [1.04, 2.90]], cast(.34, .16), { depth: .15, home: .62, keys: [[.16, FRONT], [.34, WIDE], [.60, WIDE], [.92, LEFT]] }),
    // one long arm up into the clouds, and it stays there while they break
    "Heaven's Fury": act('strike/attack-sword-attack', [[0, .06], [.18, .30], [.32, .43], [.62, .47], [1.0, .10]], cast(.32, .14), { depth: .1, chin: 24, keys: mix(breath(.36, .66), door(.32, 1.0, DOWN), [[.18, { aR: [.50, .10, .40], fR: [.20, .90, -.10], hR: [.10, .80, -.50] }], [.32, { chest: [-7, 0, 0], aR: [.24, .93, .28], fR: [.02, .99, .10], hR: [.0, .98, .20] }, 'o'], [.66, { chest: [-8, 0, 0], aR: [.24, .93, .28], fR: [.02, .99, .10], hR: [.0, .98, .20] }], [.94, { chest: Z, ...RIGHT }]]) }),
    // board and mace both go up to it, and he drags it down
    'Apocalypse of Light': act('magic/2h-cast-spell1', [[0, .30], [.22, .74], [.40, 1.36], [.55, 1.40], [.86, 1.52], [1.36, 2.14]], cast(.55, .27), { depth: .2, home: .96, chin: 26, keys: mix(breath(.62, .90), [[.20, { ...FRONT }], [.40, { ...LIFT, aR: [.44, .82, .36], fR: [.10, .97, .20], hR: [.06, .97, -.20], chest: [-9, 0, 0] }, 'o'], [.46, { ...LIFT, aR: [.44, .82, .36], fR: [.10, .97, .20], hR: [.06, .97, -.20], chest: [-9, 0, 0] }], [.56, { ...AWAY, chest: [8, 6, 0], aR: [.40, -.56, .72], fR: [.14, -.50, .85], hR: [.06, -.60, .80] }, 'i'], [.88, { ...AWAY, chest: [6, 6, 0], aR: [.40, -.62, .66], fR: [.14, -.56, .80], hR: [.06, -.60, .80] }], [1.26, { chest: Z, ...LEFT, ...RIGHT }]]) }),
    // ---- Shield of Faith
    // one step into it and the board shut before him like a gate
    'Holy Shield': act('sword/block2', [[0, .0], [.20, .16], [.36, .34], [.70, .44], [1.02, .66]], cast(.36, .12), { depth: .1, keys: mix(breath(.42, .78), [[.18, { ...WIDE, ...ASIDE }], [.36, { ...FRONT, ...ASIDE, hips: [0, -6, 0], chest: [-2, 6, 0] }, 'i'], [.76, { ...FRONT, ...ASIDE, hips: [0, -4, 0], chest: [-3, 4, 0] }], [.98, { ...LEFT, ...RIGHT, hips: Z, chest: Z }]]) }),
    "Crusader's Charge": [act('axe/run-forward', [[0, .02], [.20, .30], [.36, .52], [.37, .40, 'axe/kick2', .54, .10], [.50, .60], [.84, 1.10]], hit(.20, .10), { full: true, on: .50, home: .58, keys: [[.08, { ...FRONT, ...SHOULDER }], [.20, { ...PUNCH, ...SHOULDER }, 'i'], [.46, { ...PUNCH, ...SHOULDER }], [.76, { ...LEFT, ...RIGHT }]] }),
      act('axe/unarmed-jump-running', [[0, .16], [.20, .46], [.40, .74], [.42, .10, '~strike/attack-spear-thrust', .76, .12], [.58, .40], [.70, .50], [1.06, .90]], hit(.20, .10), { full: true, out: .42, on: .53, home: .76, keys: [[.08, { ...FRONT, ...ASIDE }], [.20, { ...PUNCH, ...ASIDE }, 'i'], [.40, { ...FRONT, ...ASIDE }], [.56, { ...PUNCH, ...ASIDE }, 'i'], [.76, { ...PUNCH, ...ASIDE }], [.98, { ...LEFT, ...RIGHT }]] })],
    // the board itself goes: drawn across his breast and let go of backhand
    'Blessed Shield': act('~axe/melee-combo-attack3', [[0, 1.30], [.13, 1.60], [.24, 1.82], [.34, 1.96], [.52, 2.06], [.90, 2.40]], hit(.24, .11), { fade: .14, home: .50, out: .36, keys: [[.12, ASIDE], [.50, ASIDE], [.80, RIGHT]] }),
    // the fist with the mace goes against the breastplate, twice, and then up for the others to see
    Fanaticism: act('axe/taunt-chest-thump', [[0, .20], [.25, .62], [.40, .90], [.74, 1.40], [1.24, 2.40]], roar(.253, .4), { chin: 20, home: .80, keys: [[.20, DOWN], [.36, { ...DOWN }], [.48, { chest: [-6, 0, 0], ...WIDE }, 'o'], [.80, { chest: [-7, 0, 0], ...WIDE }], [1.12, { chest: Z, ...LEFT }]] }),
    // he is the scales: the board goes up as the mace goes down
    Conviction: act('gait/idle-torch', [[0, .10], [1.16, 1.26]], cast(.36, .18), { depth: .1, keys: [
      [.18, { root: [-.03, 0, 0], hips: [0, 0, 4], chest: [0, 4, 6], ...DOWN, aR: [.60, .0, .60], fR: [.20, .84, .44], hR: [.20, .94, .10] }],
      [.36, { root: [.05, 0, 0], hips: [0, 0, -5], chest: [-2, 10, -8], head: [0, 8, 4], ...HIP, aL: [.80, -.10, .56], fL: [.20, .50, .84], sh: [60, -8, 0] }, 'o'],
      [.60, { root: [.05, 0, 0], hips: [0, 0, -5], chest: [-3, 12, -8], head: [0, 8, 4], ...HIP, aL: [.80, -.06, .56], fL: [.20, .54, .82], sh: [60, -8, 0] }],
      [.84, { root: [-.05, 0, 0], hips: [0, 0, 5], chest: [-2, -4, 7], head: [0, -8, -4], ...DOWN, aR: [.72, .10, .50], fR: [.26, .86, .40], hR: [.30, .92, .0] }], [1.12, { root: Z, hips: Z, chest: Z, head: Z, ...LEFT, ...RIGHT }]] }),
    // the foot of the board is knocked on the stones like a church door that falls shut
    'Holy Freeze Aura': act('sword/crouch', [[0, .02], [.20, .10], [.38, .40], [.56, .50], [1.16, .0]], cast(.38, .19), { depth: .7, home: .70, keys: [[.20, { root: [0, .02, 0], aL: [.50, -.10, .86], fL: [-.10, .60, .79], sh: [30, -4, 0], ...ASIDE }], [.38, { chest: [4, 8, 0], aL: [.40, -.80, .44], fL: [.0, -.95, .30], sh: [30, 0, 0], ...ASIDE }, 'i'], [.58, { chest: [3, 8, 0], aL: [.40, -.80, .44], fL: [.0, -.95, .30], sh: [30, 0, 0], ...ASIDE }], [1.0, { root: Z, chest: Z, ...LEFT, ...RIGHT }]] }),
    // he stands up straight, lets the mace down, and lifts the board to whoever comes through
    'Guardian Angel': act('vampire/salute', [[0, .30], [.30, .80], [.50, 1.16], [.94, 1.60], [1.46, 2.40]], cast(.50, .18), { chin: 24, depth: .1, home: 1.04, keys: mix(breath(.56, .96), [[.26, { ...FRONT, ...ASIDE }], [.50, { ...LIFT, ...HIP, chest: [-7, 4, 0], head: [-6, 8, 0] }, 'o'], [.98, { ...LIFT, ...HIP, chest: [-8, 4, 0], head: [-7, 8, 0] }], [1.34, { ...LEFT, ...RIGHT, chest: Z, head: Z }]]) }),
    // one stamp, and the head of the mace is set down before his boots like the post of a gate
    'Bastion of Faith': act('axe/kick1', [[0, .16], [.22, .44], [.40, .86], [.82, 1.02], [1.24, 1.60]], roar(.253, .4), { depth: .2, home: .86, stones: [[.40, .82]], keys: mix(breath(.46, .82, 1.2), [[.22, { ...FRONT, aR: [.56, -.10, .70], fR: [.10, .70, .70], hR: [.10, .90, -.10] }], [.40, { ...DOWN, aR: [.36, -.80, .48], fR: [-.06, -.66, .75], hR: [.0, -.97, .20] }, 'i'], [.84, { ...DOWN, aR: [.36, -.80, .48], fR: [-.06, -.66, .75], hR: [.0, -.97, .20] }], [1.12, { ...LEFT, ...RIGHT }]]) }),
    // ---- Zealot
    // five before you have seen one: down, back, and over
    Zeal: act('strike/attack-sword-regular-combo', [[0, .10], [.14, .32], [.36, .84], [.46, 1.02], [.62, 1.40], [.76, 1.60], [1.08, 2.10]], [[.04, 'whoosh'], [.14, 'hit'], [.26, 'whoosh'], [.36, 'hit'], [.52, 'whoosh'], [.62, 'hit']], { home: .78, out: .36, depth: .2, keys: door(.62, 1.08).map(([t, v]) => [t === .62 * .62 ? .10 : t, v]) }),
    // he takes one on the board, and then the answer comes with everything he has
    Vengeance: act('strike/attack-chop-wood', [[0, .16], [.12, .36], [.20, .52], [.30, .74], [.46, .84], [1.0, 1.30]], hit(.30, .13), { home: .52, depth: .25, keys: [[.07, FRONT], [.22, AWAY], [.44, AWAY], [.86, LEFT]] }),
    // drawn in behind the board; then he throws himself open and calls them to him
    Condemn: act('great/power-up', [[0, .50], [.20, .90], [.40, 1.50], [.62, 1.80], [.90, 2.30]], roar(.202, .4), { depth: .2, home: .64, keys: [[.18, { ...FRONT, ...HIP, chest: [5, 0, 0] }], [.40, { ...WIDE, aR: [.92, -.20, .10], fR: [.84, .40, .30], hR: [.50, .84, .10], chest: [-9, 0, 0], head: [-6, 0, 0] }, 'o'], [.62, { ...WIDE, aR: [.92, -.24, .10], fR: [.84, .36, .34], hR: [.50, .84, .10], chest: [-8, 0, 0], head: [-6, 0, 0] }], [.84, { ...LEFT, ...RIGHT, chest: Z, head: Z }]] }),
    // a long low stroke out of the hip, with fire on it
    'Holy Fire Blade': act('great/slash3', [[0, .40], [.13, .58], [.27, .84], [.38, 1.0], [.54, 1.16], [.98, 1.60]], hit(.27, .14), { depth: .3, home: .50, keys: door(.27, .98) }),
    // the mace let out at the length of his arm, all the way round
    Sweep: act('axe/360-low', [[0, .24], [.20, .56], [.38, .92], [.52, 1.12], [.68, 1.30], [1.0, 1.70]], hit(.38, .16), { full: true, depth: .3, home: .70, keys: door(.38, 1.0) }),
    // the question, put to them with the head of the mace before their mouths
    Inquisition: act('magic/2h-attack4', [[0, .50], [.18, .78], [.36, 1.08], [.80, 1.60], [1.12, 2.80]], cast(.36, .16), { depth: .15, home: .82, keys: mix(breath(.42, .80, 1.4), [[.16, { ...AWAY, ...ASIDE }], [.36, { ...DOWN, chest: [2, 14, 0], aR: [.36, -.30, .88], fR: [-.10, .24, .96], hR: [-.10, .50, .86] }, 'i'], [.80, { ...DOWN, chest: [4, 16, 0], aR: [.36, -.26, .90], fR: [-.10, .20, .97], hR: [-.10, .40, .90] }], [1.04, { ...LEFT, chest: Z, ...RIGHT }]]) }),
    // the rim of the board sweeps the table clear, and what was on it flies
    'Blade Barrage': act('~strike/attack-two-handed-horizontal-swing', [[0, .20], [.13, .36], [.26, .54], [.38, .70], [.54, .80], [.96, 1.20]], cast(.26, .13), { fade: .14, home: .54, out: .36, keys: [[.12, ASIDE], [.52, ASIDE], [.84, RIGHT]] }),
    // once round to gather it, and down from the full height of it
    'Final Judgment': act('strike/attack-sword-regular-c', [[0, .10], [.14, .26], [.32, .54], [.46, .80], [.60, .90], [1.20, 1.50]], [[.12, 'whoosh'], [.34, 'whoosh'], [.46, 'hit']], { full: true, depth: .3, home: .70, keys: door(.46, 1.20) }),
    // board and mace crossed before him, then up like a banner for the rest to follow
    Crusade: act('gait/idle-lantern', [[0, .10], [1.26, 1.36]], cast(.50, .24), { depth: .1, chin: 26, keys: mix(breath(.56, .92, 1.6), [[.24, { ...FRONT, hips: [0, 0, 0], chest: [5, -8, 0], aR: [.40, -.60, .68], fR: [-.50, .56, .66], hR: [-.50, .86, .10] }], [.50, { ...DOWN, hips: [0, 6, 0], chest: [-7, 12, 0], aR: [.40, .74, .54], fR: [.14, .94, .30], hR: [.10, .99, .06] }, 'o'], [.94, { ...DOWN, hips: [0, 6, 0], chest: [-8, 12, 0], aR: [.40, .78, .50], fR: [.14, .95, .28], hR: [.10, .99, .06] }], [1.20, { ...LEFT, hips: Z, chest: Z, ...RIGHT }]]) }),
    // ---- Dawn
    // up from beside the boot; across; and down with the full arm
    Dawnblade: [act('great/slash4', [[0, .46], [.08, .58], [.18, .72], [.27, .84], [.52, 1.20]], hit(.18, .1), { home: .32, out: .34, depth: .25, keys: door(.18, .52) }),
      act('vampire/attack-two-cuts', [[0, .16], [.09, .30], [.18, .48], [.27, .60], [.60, .84]], hit(.18, .1), { home: .34, out: .34, keys: door(.18, .60) }),
      act('great/slash', [[0, .34], [.09, .50], [.19, .68], [.28, .80], [.60, 1.04]], hit(.19, .1), { home: .34, out: .34, depth: .3, keys: door(.19, .60) })],
    // he bends and sets it in the ground like a seed, and stands up out of its light
    Lightwell: act('magic/2h-attack5', [[0, .20], [.22, .50], [.42, .80], [.60, .90], [1.10, 1.90]], cast(.42, .18), { depth: .8, home: .74, stones: [[.41, .54]], keys: [[.20, { ...AWAY, aR: [.40, -.20, .80], fR: [-.10, .30, .94], hR: [-.10, .80, .50] }], [.42, { ...AWAY, aR: [.24, -.66, .70], fR: [-.10, -.66, .74], hR: [-.04, -.94, .30] }, 'i'], [.62, { ...AWAY, aR: [.24, -.66, .70], fR: [-.10, -.66, .74], hR: [-.04, -.94, .30] }], [.94, { ...LEFT, ...RIGHT }]] }),
    // two beats of the arms, and board and mace are the pinions
    'Seraph Wings': act('magic/jump', [[0, .50], [.14, .72], [.22, .84], [.50, 1.16], [.67, 1.44], [.94, 1.80]], [[.14, 'whoosh'], [.22, 'cast'], [.44, 'whoosh']], { chin: 24, full: true, flat: true, soles: [[.70, .94, 'LR']], keys: [[.12, { ...FRONT, ...HIP }], [.24, { ...WIDE, aR: [.94, .10, .20], fR: [.86, .46, .20], hR: [.60, .80, .0] }, 'o'], [.40, { ...AWAY, ...ASIDE }], [.52, { ...WIDE, aR: [.94, .10, .20], fR: [.86, .46, .20], hR: [.60, .80, .0] }, 'o'], [.86, { ...LEFT, ...RIGHT }]] }),
    // drawn from the left hip and let go of at the end of the arm
    'Radiant Cascade': act('strike/attack-dual-wield-cross-slash', [[0, .20], [.12, .42], [.24, .62], [.36, .76], [.84, 1.20]], cast(.24, .11), { home: .44, depth: .25, keys: [[.12, { ...AWAY, aR: [.10, -.70, .70], fR: [-.80, .10, .58], hR: [-.60, .70, -.30] }], [.24, { ...AWAY, aR: [.50, -.20, .84], fR: [.30, .10, .95], hR: [.20, .20, .96] }, 'i'], [.36, { ...AWAY, aR: [.84, -.20, .50], fR: [.76, .10, .64], hR: [.70, .20, .68] }], [.72, { ...LEFT, ...RIGHT }]] }),
    // the hammer of the sun: heaved up from behind his back, and into the ground between them and him
    'Solar Hammer': act('barbarian/attack-boulder', [[0, .04], [.28, .26], [.38, .34], [.49, .52], [.70, .64], [1.20, 1.10]], hit(.49, .18), { depth: .5, home: .78, stones: [[.49, .66]], keys: door(.49, 1.20) }),
    // he lifts it like the lamp of a tower and turns it slowly over them
    'Beacon of Valor': act('gait/idle-torch', [[0, .30], [1.24, 1.44]], cast(.42, .21), { chin: 24, depth: .1, keys: [[.22, { ...AWAY, ...HIP, chest: [3, 0, 0] }], [.42, { ...AWAY, hips: [0, -6, -3], chest: [-8, -10, 2], aR: [.46, .82, .34], fR: [.10, .98, .10], hR: [.10, .97, -.20] }, 'o'], [.66, { ...AWAY, hips: [0, -2, -3], chest: [-9, 2, 0], aR: [.40, .86, .32], fR: [.0, .99, .12], hR: [-.20, .97, .0] }], [.92, { ...AWAY, hips: [0, 4, -2], chest: [-8, 12, -2], aR: [.46, .82, .34], fR: [.10, .98, .10], hR: [.16, .96, .10] }], [1.18, { ...LEFT, hips: Z, chest: Z, ...RIGHT }]] }),
    // up as a man, and down as a sword
    'Falling Sword': act('great/jump-attack', [[0, .50], [.10, .68], [.34, .92], [.48, 1.08], [.58, 1.22], [.76, 1.34], [1.24, 1.90]], [[.1, 'jump'], [.46, 'whoosh'], [.58, 'hit']], { full: true, flat: true, deep: true, home: .86, soles: [[.60, .80, 'LR']], stones: [[.58, .76]], keys: door(.58, 1.24, WIDE) }),
    // he lifts it off the ground with both arms, and as they come up the wings are there
    'Wings of Judgment': act('barbarian/lift-boulder', [[0, .50], [.22, 1.0], [.42, 1.60], [.66, 1.80], [1.02, 2.20]], cast(.42, .20), { depth: .4, home: .70, chin: 24, keys: [[.20, { ...DOWN, ...HIP }], [.42, { ...LIFT, aR: [.76, .54, .30], fR: [.40, .88, .20], hR: [.30, .94, .0], chest: [-9, 0, 0], head: [-6, 0, 0] }, 'o'], [.68, { ...LIFT, aR: [.76, .54, .30], fR: [.40, .88, .20], hR: [.30, .94, .0], chest: [-9, 0, 0], head: [-6, 0, 0] }], [.94, { ...LEFT, ...RIGHT, chest: Z, head: Z }]] }),
    // his brow against the rim of the board; then he stands up out of it taller than he is
    'Avatar of Dawn': act('sword/power-up', [[0, .02], [.36, .30], [.60, .62], [1.06, 1.20], [1.50, 1.90]], cast(.60, .24), { chin: 30, depth: .15, home: 1.14, keys: mix(breath(.70, 1.10, 1.2), [[.30, { ...FRONT, ...ASIDE, chest: [7, 0, 0], head: [8, 0, 0] }], [.60, { ...WIDE, aR: [.92, -.16, .16], fR: [.66, .72, .20], hR: [.40, .90, .0], chest: [-9, 0, 0], head: [-10, 0, 0] }, 'o'], [1.10, { ...WIDE, aR: [.92, -.16, .16], fR: [.66, .72, .20], hR: [.40, .90, .0], chest: [-10, 0, 0], head: [-10, 0, 0] }], [1.40, { ...LEFT, ...RIGHT, chest: Z, head: Z }]]) }),
  },
  signs: {
    // Judgement: a stroke across to make room, a stride into it, and the other one from over his head through them to the ground
    signature: act('strike/attack-two-handed-overhead-slam', [[0, .10], [.08, .20, 'axe/horizontal', .20, .10], [.14, .62], [.26, .92], [.38, 1.06], [.40, .40, 'axe/downward', 1.08, .16], [.54, .62], [.71, .94], [.88, 1.06], [1.16, 1.16], [1.66, 1.80]], [[.06, 'whoosh'], [.52, 'whoosh'], [.71, 'cast']], { depth: .45, home: 1.18, stones: [[.71, .90]], keys: [[.12, AWAY], [.44, FRONT], [.62, AWAY], [1.12, AWAY], [1.46, LEFT]] }),
    // Divine Smite: held up into the light as long as he dares, and then all of it into the ground before him
    great: act('great/casting', [[0, .30], [.30, .90], [.56, 1.50], [.58, .60, 'strike/attack-two-handed-overhead-slam', 1.54, .12], [.66, .68], [.76, .80], [1.16, .92], [1.94, 1.60]], [[.30, 'whoosh'], [.60, 'whoosh'], [.76, 'cast']], { chin: 30, deep: true, home: 1.30, stones: [[.76, 1.14]], keys: [[.26, LIFT], [.52, LIFT], [.74, WIDE], [1.20, WIDE], [1.66, LEFT], [.24, { aR: [.44, .80, .40], fR: [.06, .98, .16], hR: [.0, .99, .06] }], [.54, { aR: [.44, .82, .34], fR: [.06, .98, .10], hR: [.0, .99, -.06] }], rec(.60, 'R')].sort((a, b) => a[0] - b[0]) }),
  },
}, LEFT, COVER), WARD);
