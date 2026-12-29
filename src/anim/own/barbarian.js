import { sure } from './deeds.js'; import { edged } from '../edge.js'; import EDGE from './barbarian_edge.js';
import { act, clip, fist, hit, cast, warded } from './kit.js'; import WARD from './barbarian_ward.js';
import { done } from './tall.js';

// The bruiser, made anew in December 2026 round his new stand (stand/barbarian.js): tall, two axes at the end of two heavy arms. Whatever a man could act is a cut out of a whole recorded body, boots, hips and back included, told again in his own time;
// written by hand are only the arms, where the recorded man had something else in them. The hips go first, the breast after them, the iron starts late and stops late: it swings him round and he lets it.
/** Where his arms are when he stands (against the floor, as in the stand): the way home of every deed. */
const HANG = { aL: [.36, -.92, -.06], fL: [.02, -.34, .94], hL: [.05, .10, .99], aR: [.38, -.90, -.20], fR: [.02, -.22, .97], hR: [.05, .16, .98] };
/** The recorded back, so many degrees straighter (mutants and old swordsmen stoop, he does not); he goes on looking where he looked. */
const tall = (d) => ({ hips: [-d * .3, 0, 0], spine: [-d * .45, 0, 0], chest: [-d * .25, 0, 0], head: [d * .3, 0, 0] });
/** A deed: recording, [[second of the deed, second of the recording]...], what happens when, and what else: `aim` where an arm has to be told (against the floor; null: the recording's again), `up` how much straighter his back is, `home` from when on the stand takes him back. */
const cut = (mo, at, ev, { up = 0, keys, ...o } = {}) => { const dur = at[at.length - 1][0]; return done(sure(act(mo, at, ev, { full: true, fade: .10, out: .34, depth: .25, home: dur - .26, ...(up || keys ? { keys: keys || [[0, tall(up)]] } : {}), ...o }), mo, at)); };
/** Struck: the recorded blow, the axes stay in his fists. */
const flinch = (mo, at, up = 0) => done(act(mo, at, [], { out: .24, fade: .07, depth: .4, ...(up ? { keys: [[0, tall(up)]] } : {}) }));
const R = (a, f, h) => ({ aR: a, fR: f, hR: h }), L = (a, f, h) => ({ aL: a, fL: f, hL: h }), both = (a, f, h) => ({ ...R(a, f, h), ...L(a, f, h) });
const FREE = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null };          // the recording has both arms
/** Both axes come down in front of him and stay there: for recorded beasts who beat the ground with bare fists. t: they still hang in the air, h: they are down, e: the recording has the arms again. */
const beat = (t, h, e, w = .36) => [[t, both([.40, .84, .36], [-.10, .90, .42], [-.10, .86, -.50])], [h, both([w, -.62, .70], [.02, -.80, .60], [.10, -.62, .78])], [e, both([w + .04, -.76, .50], [.06, -.84, .54], [.12, -.66, .74])]];
/** He turns like a top (the game turns him): tall, leaning back against the pull, both axes level at the end of his arms; the breast swings a little from side to side and the boots tread round. n beats of `b` seconds from second a on. */
const top = (a, b, n) => Array.from({ length: n }, (_, i) => { const s = i % 2 ? 1 : -1, t = a + i * b; return [t, { root: [.04 * s, -.09, 0], hips: [-3, 9 * s, 7 * s], spine: [2, 5 * s, 3 * s], chest: [5, 10 * s, 5 * s], head: [-2, -15 * s, -8 * s], kL: s > 0 ? [.05, .06, .20] : [.06, 0, -.06], kR: s > 0 ? [.06, 0, -.06] : [.05, .06, .20], aR: [.84, -.44 + .12 * s, .26 * s], fR: [.92, -.34 + .12 * s, .30 * s], hR: [.97, -.10, -.18], aL: [.86, -.30 - .12 * s, -.26 * s], fL: [.95, .10 - .12 * s, -.26 * s], hL: [.96, .24, -.18] }, 's']; });

const W = {
  calm: { idle: ['great/idle2'], walk: { f: 'paladin/stroll' }, track: { walk: .10, run: .07 }, run: { f: 'plain/runningb' }, gait: { step: 1 } },          // nobody about
  soft: .34,
  stance: { ...HANG, ...fist(74, 74) },
  runPose: { aR: [.44, -.86, -.24], fR: [.16, -.36, .92], hR: [.02, .10, .99], aL: [.44, -.86, -.20], fL: [.10, -.38, .92], hL: [.02, .06, .99] },
  gait: { breath: Math.PI * 2 / 4.5, stir: { every: [7, 13], s: 1.1 }, step: 1, leap: 1, carry: { turn: [0, 0] }, twist: 1.2, lean: 3, runLean: 12 },
  moves: { ward: true, edge: true, track: { stand: .05, walk: .10, run: .07 }, idle: ['beast/breathing-idle'], walk: { f: 'plain/walkingb', b: 'axe/unarmed-walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'plain/runningb', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, over: null, keep: { arms: [.72, .5, .9], fores: [.8, .6, .95], hands: [1, 1, 1], chest: [0, 0, .75], spine: [0, 0, .75] }, gaze: { by: .7, most: 40, up: 26 }, rest: 1 },
  clips: {
    // the right axe from behind the shoulder down through them, slantwise; the left arm is thrown back against it
    swing1: cut('axe/downward', [[0, .20], [.18, .52], [.26, .66], [.35, .86], [.44, .98], [.62, 1.12], [.88, 1.34]], hit(.35, .13)),
    // the left one flat after it, with the whole back
    swing2: cut('~axe/horizontal', [[0, .30], [.24, .60], [.33, .78], [.41, .94], [.52, 1.03], [.70, 1.16], [.90, 1.40]], hit(.41, .15), { home: .56, out: .44 }),
    // both together from the left, across and through: they turn him half round
    swing3: cut('great/slash3', [[0, .40], [.14, .66], [.22, .78], [.31, .94], [.40, 1.03], [.58, 1.12], [.92, 1.22]], [...hit(.35, .13), [.55, 'whoosh']], { up: 26, aim: [[.27, FREE], [.40, both([.34, -.68, .65], [.06, -.84, .54], [.10, -.70, .71])], [.52, both([.34, -.76, .55], [.08, -.88, .46], [.12, -.76, .64])], [.66, both([.38, -.84, .39], [.06, -.60, .80], [.08, -.30, .95])]] }),
    // round on the heel, and up out of the turn with the right one
    swing4: cut('axe/backhand', [[0, .46], [.14, .76], [.24, .88], [.32, .98], [.42, 1.12], [.58, 1.19], [.94, 1.40]], hit(.32, .15), { home: .54, out: .40, up: 20 }),
    // both from over his head
    swing5: cut('strike/attack-two-handed-overhead-slam', [[0, .24], [.22, .50], [.31, .62], [.40, .76], [.52, .90], [.70, 1.14], [.95, 1.40]], hit(.40, .12)),
    throw: cut('strike/attack-overhandthrow', [[0, .06], [.18, .24], [.25, .31], [.31, .36], [.42, .46], [.64, .70], [.86, 1.05]], [[.18, 'whoosh'], [.31, 'throw'], [.64, 'draw']], { depth: .42, up: 28 }),
    // away: both at once over the shoulders, elbows to the sky, and they cross behind his neck; out: he grips them there and tears them apart
    stow: act('paladin/overback2', [[0, .10], [.20, .40], [.42, .80], [.60, 1.02], [.92, 1.50]], [], { fade: .10, out: .20, turns: .42, stows: { R: [.275, .58], L: [.275, .58] }, keys: [[.18, { ...both([.86, .16, .48], [.10, .96, .26], [.0, .90, .43]), chest: [2, 0, 0] }], [.36, { ...both([.66, .70, .26], [-.40, .30, -.86], [-.50, -.30, -.81]), chest: [-8, 0, 0], head: [6, 0, 0] }], [.50, { ...both([.66, .70, .24], [-.40, .24, -.88], [-.50, -.36, -.78]), chest: [-8, 0, 0], head: [6, 0, 0] }], [.68, { ...both([.88, -.10, .46], [.20, .20, .96], [.10, -.10, .99]), chest: [0, 0, 0], head: [0, 0, 0] }], [.92, { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null, chest: [0, 0, 0] }]] }),
    fetch: act('axe/unarmed-equip-over-shoulder', [[0, .60], [.18, 1.02], [.34, 1.22], [.58, 1.50]], [[.18, 'whoosh']], { fade: .10, out: .20, turns: .18, fetches: { R: [.035, .34], L: [.035, .34] }, keys: [[.10, { ...both([.66, .70, .26], [-.40, .30, -.86], [-.50, -.30, -.81]), chest: [-6, 0, 0] }], [.18, { ...both([.68, .70, .22], [-.36, .34, -.87], [-.46, -.20, -.86]), chest: [-8, 0, 0] }], [.32, { ...both([.92, .10, .38], [.62, .50, .60], [.60, .60, .53]), chest: [4, 0, 0] }], [.44, { ...both([.80, -.50, .34], [.40, .06, .91], [.40, .20, .90]) }], [.58, { ...HANG, chest: [0, 0, 0] }]] }),
    guard: cut('axe/block-react-large', [[0, .06], [.16, .26], [.30, .37], [.60, .74]], [], { home: .32 }),
    cast: cut('rokoko/block-bash', [[0, .02], [.08, .06], [.20, .18], [.40, .50], [.64, .75]], cast(.20, .12)),
    // braced behind both crossed axes, one boot far behind; it shoves him and he shoves back
    channel: done(clip(1, [[.1, 'cast']], [[0, { root: [0, -.10, .06], hips: [8, -14, 0], spine: [6, 4, 0], chest: [4, 8, 0], head: [-8, 4, 0], kL: [.05, 0, .30], kR: [.07, 0, -.34], aR: [.40, -.10, .91], fR: [-.44, .72, .54], hR: [-.46, .84, .28], aL: [.42, -.04, .91], fL: [-.42, .76, .50], hL: [-.50, .82, .28] }], [.30, { root: [0, -.07, -.02], hips: [3, -12, 0], chest: [-1, 10, 0], aR: [.48, -.24, .84], aL: [.50, -.18, .84] }, 's'], [.46, { root: [0, -.12, .10], hips: [11, -15, 0], chest: [8, 6, 0], aR: [.34, .02, .94], aL: [.36, .08, .93] }, 's'], [.72, { root: [0, -.08, .01], hips: [5, -13, 0], chest: [1, 9, 0], aR: [.45, -.18, .87], aL: [.47, -.12, .87] }, 's'], [1, { root: [0, -.10, .06], hips: [8, -14, 0], spine: [6, 4, 0], chest: [4, 8, 0], head: [-8, 4, 0], kL: [.05, 0, .30], kR: [.07, 0, -.34], aR: [.40, -.10, .91], fR: [-.44, .72, .54], hR: [-.46, .84, .28], aL: [.42, -.04, .91], fL: [-.42, .76, .50], hL: [-.50, .82, .28] }, 's']], { fade: .09, full: true, loop: true })),
    whirl: done(clip(.8, [], [...top(0, .4, 3)], { fade: .08, full: true, loop: true })),
    // the left wrist at the beard, head back, one pull; the axe hangs over the shoulder meanwhile
    drink: done(clip(.8, [[.3, 'cast']], [[.16, { ...L([.52, -.44, .73], [-.52, .80, .30], [-.10, .30, .95]), chest: [-3, 4, 0], head: [-6, 4, 0] }, 'o'], [.30, { ...L([.45, .22, .86], [-.88, .46, -.12], [-.60, .55, -.58]), hips: [-3, 0, 0], chest: [-8, 5, 0], head: [-20, 4, 0] }, 's'], [.50, { chest: [-9, 5, 0], head: [-22, 3, 0] }, 's'], [.64, { ...L([.52, -.60, .60], [-.30, .34, .88], [.0, -.1, .99]), chest: [2, 0, 0], head: [2, -4, 0] }, 's'], [.8, { ...L(HANG.aL, HANG.fL, HANG.hL), hips: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]], { fade: .08, out: .2, gone: { L: [.07, .70] } })),
    push: cut('strike/attack-two-hand-blast', [[0, 0], [.13, .045], [.25, .11], [.45, .24], [.66, .38]], cast(.25, .12), { depth: .35 }),
    raise: cut('great/casting', [[0, .20], [.18, .42], [.40, .79], [.60, 1.10], [.94, 1.60]], cast(.40, .22), { keys: [[.20, both([.70, .20, .69], [.30, .90, .32], [.34, .90, -.26])], [.40, both([.66, .66, .36], [.30, .94, .14], [.36, .90, -.24])], [.58, both([.72, .40, .56], [.34, .86, .38], [.34, .88, -.32])]] }),
    slam: cut('axe/melee-run-jump-attack', [[0, 1.45], [.20, 1.66], [.38, 1.90], [.60, 2.17], [.90, 2.70]], hit(.38, .18), { flat: true, depth: .42 }),
    leap: cut('axe/melee-run-jump-attack', [[0, .66], [.10, .90], [.34, 1.30], [.50, 1.68], [.58, 1.86], [.70, 1.95], [.94, 2.30]], [[.10, 'jump'], [.58, 'hit']], { flat: true, loose: true, depth: .45 }),
    dash: cut('gait/sprint', [[0, 0], [.40, .40]], [[.02, 'whoosh']], { fade: .05, home: undefined }),
    roar: cut('beast/roaring', [[0, .70], [.20, 1.20], [.32, 1.50], [.70, 2.00], [1.05, 2.50]], [[.20, 'roar'], [.32, 'cast']], { up: 20 }),
    pray: cut('sword/death2', [[0, .90], [.50, 1.50], [.70, 1.62], [1.20, 1.66], [1.50, 1.44], [1.90, .90]], [[.70, 'cast']], { depth: 1 }),
    wake: cut('sword/death2', [[0, 2.60], [.60, 2.70], [1.40, 1.90], [2.00, 1.30], [2.60, .60]], [], { depth: 1, fade: .01 }),
    hurt: flinch('great/impact2', [[0, .10], [.16, .33], [.35, .55], [.63, .95]], 14),
    hurt2: flinch('sword/impact3', [[0, .08], [.12, .22], [.45, .58]]),
    hurt3: flinch('axe/react-large-from-left', [[0, .06], [.14, .25], [.30, .42], [.56, .75]]),
    hurtB: flinch('magic/react-small-from-back', [[0, .06], [.14, .25], [.47, .70]]),
    hurt4: flinch('axe/react-large-from-right', [[0, .10], [.20, .42], [.50, .80], [.86, 1.20]]),
    die: cut('great/death', [[0, .12], [.40, .46], [.80, 1.04], [1.15, 1.60], [1.50, 1.90], [2.14, 2.35]], [[1.15, 'fall']], { hold: true, fade: .22, home: undefined }),
    die2: cut('dead/dying', [[0, .40], [.40, .95], [.90, 1.50], [1.56, 2.30], [2.00, 2.70]], [[1.56, 'fall']], { hold: true, home: undefined, keys: [[.30, { aL: [.60, -.70, .38], fL: [.40, -.50, .77], hL: [.50, .10, .86] }], [.66, { aL: [.66, -.66, .36], fL: [.50, -.60, .62], hL: [.60, -.10, .79] }], [1.0, { aL: null, fL: null, hL: null }]] }),
  },
  skills: {
    'Frenzy': cut('axe/melee-combo-attack3', [[0, .55], [.10, .70], [.22, .88], [.34, 1.06], [.54, 1.42], [.72, 1.66], [.94, 1.95]], [[.10, 'whoosh'], [.22, 'hit'], [.34, 'whoosh'], [.54, 'whoosh']]),
    'Furious Charge': cut('rokoko/block-dash', [[0, .05], [.12, .16], [.24, .30], [.50, .52], [.70, .75], [.90, 1.00]], [[.08, 'whoosh'], [.24, 'hit']], { up: 15 }),
    'Whirlwind': done(clip(3.9, [[.12, 'whoosh'], [.28, 'hit']], [[.13, { root: [.02, -.06, 0], hips: [0, -24, 0], spine: [2, -10, 0], chest: [2, -14, 0], head: [0, 34, 0], ...R([.50, -.40, .76], [-.50, .10, .86], [-.70, .20, .68]), ...L([.60, -.60, -.50], [.70, -.40, -.60], [.86, -.20, -.46]) }, 'o'], ...top(.28, .4, 9), [3.60, { root: [0, -.04, 0], hips: [2, 8, 0], spine: [2, 4, 0], chest: [3, 8, 0], head: [0, -8, 0], kL: [0, 0, 0], kR: [0, 0, 0], ...R([.70, -.66, .28], [.50, -.60, .62], [.60, -.50, .62]), ...L([.70, -.68, -.20], [.60, -.76, .24], [.66, -.66, .36]) }, 's'], [3.9, { root: [0, 0, 0], hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], ...HANG }, 's']], { fade: .08, out: .3, full: true })),
    'Cleave': cut('great/slash', [[0, .22], [.16, .50], [.24, .60], [.32, .69], [.42, .78], [.60, .90], [.84, 1.06]], hit(.32, .14)),
    'Double Throw': cut('~barbarian/attack-boulder', [[0, .06], [.18, .26], [.25, .34], [.31, .41], [.44, .52], [.68, .80], [.98, 1.12]], [[.18, 'whoosh'], [.31, 'throw'], [.68, 'draw']]),
    'Executioner': cut('axe/melee-combo-attack2', [[0, 2.02], [.24, 2.40], [.32, 2.52], [.42, 2.72], [.54, 2.80], [.76, 2.92], [1.05, 3.25]], hit(.42, .12), { depth: .16 }),
    'Bloodlust': cut('axe/taunt-chest-thump', [[0, .35], [.21, .68], [.42, .90], [.76, 1.27], [1.00, 1.50], [1.28, 2.10]], [[.21, 'whoosh'], [.42, 'cast'], [.76, 'whoosh']]),
    'Wrath of the Berserker': cut('beast/flexing-muscles', [[0, 1.10], [.21, 1.44], [.42, 1.77], [.80, 2.20], [1.40, 3.20]], cast(.42, .21), { up: 18 }),
    'Battle Orders': cut('axe/taunt-battlecry', [[0, .10], [.21, .30], [.42, .52], [.62, .75], [.90, 1.20], [1.14, 1.70]], cast(.42, .21)),
    'Howl': cut('dead/scream', [[0, .50], [.17, .75], [.34, 1.05], [.70, 1.50], [1.06, 2.20]], cast(.34, .17), { up: 22 }),
    'Taunt': cut('magic/1h-attack1', [[0, .30], [.17, .50], [.34, .74], [.70, .87], [1.12, 1.04]], cast(.34, .17)),
    'War Cry': cut('sword/power-up', [[0, .15], [.18, .36], [.36, .56], [.70, 1.10], [1.00, 1.70]], cast(.36, .18), { keys: [[0, { hips: [0, 0, 0] }], [.22, { hips: [0, 10, 0] }], [.38, { hips: [0, 55, 0] }], [.72, { hips: [0, 55, 0] }], [1, { hips: [0, 0, 0] }]] }),
    'Battle Command': cut('strike/attack-weapon-draw', [[0, .14], [.21, .36], [.42, .62], [.62, .84], [1.20, 1.20]], cast(.42, .21)),
    'Grim Ward': cut('great/casting', [[0, 1.70], [.21, 2.10], [.42, 2.52], [.80, 3.20], [1.00, 3.60], [1.24, 4.10]], [[.21, 'roar'], [.42, 'cast']], { depth: .12, keys: [[0, tall(20)], ...beat(.21, .42, .96, .46)] }),
    'Rallying Cry': cut('~vampire/salute', [[0, .06], [.20, .36], [.40, .78], [.76, 1.24], [1.16, 1.62]], cast(.40, .20), { home: .68 }),
    'Call of the Ancients': cut('magic/2h-cast-spell1', [[0, .62], [.21, .95], [.34, 1.22], [.42, 1.36], [.90, 1.60], [1.44, 2.00]], cast(.42, .21)),
    'Undying Rage': cut('magic/2h-attack1', [[0, .30], [.21, .60], [.42, .86], [.90, 1.02], [1.40, 1.20]], cast(.42, .21)),
    'Ground Stomp': cut('slimelord/attack-drop', [[0, .10], [.18, .30], [.26, .44], [.34, .66], [.50, .80], [.86, 1.10]], cast(.34, .16), { depth: .15, keys: [[0, tall(18)], ...beat(.24, .34, .66, .52)] }),
    'Leap Attack': cut('beast/jump-attack', [[0, .36], [.10, .66], [.30, 1.00], [.50, 1.44], [.62, 1.72], [.80, 1.98], [1.16, 2.60]], [[.10, 'jump'], [.50, 'whoosh']], { flat: true, loose: true, depth: .25, keys: [[0, tall(26)], ...beat(.46, .60, .96)] }),
    'Boulder Toss': cut('barbarian/lift-boulder', [[0, .45], [.16, .84], [.29, 1.62], [.30, .54, 'strike/attack-two-handed-overhead-slam', 1.66, .08], [.42, .74], [.60, .95], [1.06, 1.40]], [[.30, 'whoosh'], [.42, 'throw']]),
    'Fissure': cut('magic/2h-attack5', [[0, .35], [.19, .60], [.38, .84], [.60, 1.02], [1.04, 1.34]], cast(.38, .19), { up: 15, depth: .3 }),
    'Seismic Step': cut('axe/unarmed-jump-running', [[0, .16], [.08, .28], [.24, .36], [.55, .74], [.72, .97], [1.04, 1.25]], [[.08, 'whoosh'], [.24, 'jump']], { flat: true }),
    'Earthquake': cut('beast/jump-attackb', [[0, 1.00], [.16, 1.34], [.32, 1.72], [.70, 2.04], [1.26, 2.75]], cast(.32, .16), { loose: true, depth: .20, keys: [[0, tall(26)], ...beat(.22, .32, .96, .5)] }),
    'Avalanche': cut('great/slash2', [[0, 1.90], [.23, 2.30], [.36, 2.50], [.44, 2.62], [.60, 2.75], [.90, 2.95], [1.20, 3.10]], hit(.44, .21)),
    'Stone Skin': cut('great/power-up', [[0, .10], [.21, .33], [.42, .75], [1.00, 1.60], [1.40, 2.60]], cast(.42, .21)),
    'Worldsplitter': cut('magic/2h-area-attack1', [[0, .50], [.23, .92], [.36, 1.15], [.45, 1.33], [.90, 1.60], [1.20, 1.85], [1.56, 2.20]], cast(.45, .22), { depth: .15 }),
    'Rending Chop': cut('strike/attack-dual-wield-cross-slash', [[0, .16], [.14, .40], [.25, .60], [.34, .72], [.46, .90], [.66, 1.10], [.88, 1.30]], [[.14, 'whoosh'], [.25, 'hit'], [.40, 'whoosh']]),
    'Bloodletting Nova': cut('axe/360-low', [[0, .30], [.18, .59], [.36, .92], [.54, 1.13], [.80, 1.40], [1.06, 1.60]], cast(.36, .18), { loose: true, depth: .2, up: 22 }),
    'Crimson Cleave': cut('rokoko/slash-a', [[0, .08], [.18, .20], [.25, .24], [.31, .27], [.40, .32], [.60, .38], [.90, .40]], hit(.31, .13)),
    'Blood Howl': cut('magic/2h-area-attack2', [[0, 1.30], [.21, 1.55], [.42, 1.90], [.90, 2.15], [1.44, 2.60]], cast(.42, .21)),
    'Blood Totem': cut('magic/2h-attack4', [[0, .45], [.21, .72], [.42, 1.03], [.80, 2.00], [1.24, 2.90]], cast(.42, .21), { up: 15 }),
    'Massacre': cut('axe/melee-combo-attack1', [[0, 1.30], [.12, 1.55], [.24, 1.86], [.36, 2.12], [.52, 2.50], [.70, 3.05], [.86, 3.40], [1.10, 3.75]], [[.12, 'whoosh'], [.24, 'hit'], [.36, 'whoosh'], [.52, 'whoosh'], [.70, 'whoosh']]),
    'Axe Rain': cut('great/casting', [[0, .05], [.23, .22], [.44, .62], [.60, .82], [.90, 1.47], [1.10, 1.80], [1.44, 2.17]], [[.23, 'whoosh'], [.44, 'cast'], [1.04, 'draw']], { keys: [[.72, both([.72, .50, .48], [.30, .92, .24], [.34, .90, -.26])], [1.10, both([.76, -.10, .64], [.36, .74, .57], [.30, .92, -.24])], [1.22, both([.60, -.60, .53], [.24, .20, .95], [.20, .70, .68])]] }),
    'Bloodbath': cut('axe/360-high', [[0, .30], [.20, .60], [.39, .97], [.55, 1.20], [.80, 1.45], [1.30, 1.85]], cast(.39, .19)),
    'Avatar of Carnage': cut('beast/roaring', [[0, .30], [.30, .85], [.56, 1.27], [1.00, 1.80], [1.50, 2.80], [2.05, 4.00]], [[.30, 'roar'], [.56, 'cast']], { up: 20 }),
  },
  signs: {
    signature: cut('great/high-spin-attack', [[0, .10], [.30, .50], [.50, .95], [.62, 1.20], [.80, 1.40], [1.60, 1.80]], [[.30, 'roar'], [.50, 'whoosh'], [.62, 'hit']]),
    great: cut('axe/melee-combo-attack2', [[0, 1.00], [.26, 1.60], [.52, 2.20], [.66, 2.50], [.74, 2.72], [1.00, 2.90], [1.28, 3.20], [1.88, 3.90]], [[.26, 'whoosh'], [.66, 'whoosh'], [.74, 'cast'], [1.28, 'whoosh']], { depth: .16 }),
  },
};
export default edged(warded(W, WARD), EDGE);
