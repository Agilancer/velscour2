import { act, fist, hit, cast, warded } from './kit.js'; import WARD from './barbarian_ward.js';
import { done } from './tall.js';
import OLD from './barbarian_old.js';

// The bruiser, made anew in December 2026 round his new stand (stand/barbarian.js): tall, two axes at the end of two heavy arms. Whatever a man could act is a cut out of a whole recorded body, boots, hips and back included, told again in his own time;
// written by hand are only the arms, where the recorded man had something else in them. The hips go first, the breast after them, the iron starts late and stops late: it swings him round and he lets it.
/** Where his arms are when he stands (against the floor, as in the stand): the way home of every deed. */
const HANG = { aL: [.30, -.95, .02], fL: [.17, -.96, .22], hL: [.24, -.84, .49], aR: [.42, -.87, -.26], fR: [.12, -.66, .74], hR: [.26, -.46, .85] };
/** The recorded back, so many degrees straighter (mutants and old swordsmen stoop, he does not); he goes on looking where he looked. */
const tall = (d) => ({ hips: [-d * .3, 0, 0], spine: [-d * .45, 0, 0], chest: [-d * .25, 0, 0], head: [d * .3, 0, 0] });
/** A deed: recording, [[second of the deed, second of the recording]...], what happens when, and what else: `aim` where an arm has to be told (against the floor; null: the recording's again), `up` how much straighter his back is, `home` from when on the stand takes him back. */
const cut = (mo, at, ev, { up = 0, keys, ...o } = {}) => { const dur = at[at.length - 1][0]; return done(act(mo, at, ev, { full: true, fade: .10, out: .34, depth: .55, home: dur - .26, ...(up || keys ? { keys: keys || [[0, tall(up)]] } : {}), ...o })); };
/** Struck: the recorded blow, the axes stay in his fists. */
const flinch = (mo, at, up = 0) => done(act(mo, at, [], { out: .24, fade: .07, depth: .4, ...(up ? { keys: [[0, tall(up)]] } : {}) }));
const R = (a, f, h) => ({ aR: a, fR: f, hR: h }), L = (a, f, h) => ({ aL: a, fL: f, hL: h }), both = (a, f, h) => ({ ...R(a, f, h), ...L(a, f, h) }), FREE = { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null };

const W = {
  soft: .34,
  stance: { ...HANG, ...fist(74, 74) },
  runPose: OLD.runPose, gait: OLD.gait, moves: OLD.moves,
  clips: {
    ...OLD.clips,
    // the right axe from behind the shoulder down through them, slantwise; the left arm is thrown back against it
    swing1: cut('axe/downward', [[0, .20], [.18, .52], [.26, .66], [.35, .86], [.44, .98], [.62, 1.12], [.88, 1.34]], hit(.35, .13)),
    // the left one flat after it, with the whole back
    swing2: cut('~axe/horizontal', [[0, .30], [.24, .60], [.33, .78], [.41, .94], [.52, 1.03], [.70, 1.16], [.90, 1.40]], hit(.41, .15)),
    // both together from the left, across and through: they turn him half round
    swing3: cut('great/slash3', [[0, .40], [.14, .66], [.22, .78], [.31, .94], [.40, 1.03], [.58, 1.12], [.92, 1.22]], [...hit(.31, .13), [.55, 'whoosh']]),
    // round on the heel, and up out of the turn with the right one
    swing4: cut('axe/backhand', [[0, .46], [.14, .76], [.24, .88], [.32, .98], [.42, 1.12], [.58, 1.19], [.94, 1.40]], hit(.32, .15), { home: .60 }),
    // both from over his head
    swing5: cut('strike/attack-two-handed-overhead-slam', [[0, .24], [.22, .50], [.31, .62], [.40, .76], [.52, .90], [.70, 1.14], [.95, 1.40]], hit(.40, .12)),
    throw: cut('strike/attack-overhandthrow', [[0, .06], [.18, .24], [.25, .31], [.31, .36], [.42, .46], [.64, .70], [.86, 1.05]], [[.18, 'whoosh'], [.31, 'throw'], [.64, 'draw']]),
    guard: cut('axe/block-react-large', [[0, .06], [.16, .26], [.30, .37], [.44, .60]], [], { home: .34 }),
    cast: cut('rokoko/block-bash', [[0, .02], [.08, .06], [.20, .18], [.40, .50], [.64, .75]], cast(.20, .12)),
    push: cut('strike/attack-two-hand-blast', [[0, 0], [.13, .045], [.25, .11], [.45, .24], [.66, .38]], cast(.25, .12)),
    raise: cut('great/casting', [[0, .20], [.18, .42], [.40, .79], [.60, 1.10], [.94, 1.60]], cast(.40, .22)),
    slam: cut('axe/melee-run-jump-attack', [[0, 1.45], [.20, 1.66], [.38, 1.90], [.60, 2.17], [.90, 2.70]], hit(.38, .18), { flat: true }),
    leap: cut('axe/melee-run-jump-attack', [[0, .66], [.10, .90], [.34, 1.30], [.50, 1.68], [.58, 1.86], [.70, 1.95], [.94, 2.30]], [[.10, 'jump'], [.58, 'hit']], { flat: true }),
    dash: cut('gait/sprint', [[0, 0], [.40, .40]], [[.02, 'whoosh']], { fade: .05, home: undefined }),
    roar: cut('beast/roaring', [[0, .70], [.20, 1.20], [.32, 1.50], [.70, 2.00], [1.05, 2.50]], [[.20, 'roar'], [.32, 'cast']], { up: 20 }),
    pray: cut('sword/death2', [[0, .90], [.50, 1.60], [.70, 1.90], [1.20, 2.20], [1.50, 1.60], [1.90, .90]], [[.70, 'cast']], { depth: 1 }),
    wake: cut('sword/death2', [[0, 2.60], [.60, 2.70], [1.40, 1.90], [2.00, 1.30], [2.60, .60]], [], { depth: 1, fade: .01 }),
    hurt: flinch('great/impact2', [[0, .10], [.16, .33], [.35, .55], [.63, .95]]),
    hurt2: flinch('sword/impact3', [[0, .08], [.12, .22], [.45, .58]]),
    hurt3: flinch('axe/react-large-from-left', [[0, .06], [.14, .25], [.30, .42], [.56, .75]]),
    hurtB: flinch('magic/react-small-from-back', [[0, .06], [.14, .25], [.47, .70]]),
    hurt4: flinch('axe/react-large-from-right', [[0, .10], [.20, .42], [.50, .80], [.86, 1.20]]),
    die: cut('great/death', [[0, .12], [.30, .50], [.70, 1.07], [1.15, 1.60], [1.50, 1.90], [2.14, 2.35]], [[1.15, 'fall']], { hold: true, home: undefined }),
    die2: cut('dead/dying', [[0, .40], [.40, .95], [.90, 1.50], [1.56, 2.30], [2.00, 2.70]], [[1.56, 'fall']], { hold: true, home: undefined }),
  },
  skills: {
    ...OLD.skills,
    'Frenzy': cut('axe/melee-combo-attack3', [[0, .55], [.10, .70], [.22, .88], [.34, 1.06], [.54, 1.42], [.72, 1.66], [.94, 1.95]], [[.10, 'whoosh'], [.22, 'hit'], [.34, 'whoosh'], [.54, 'whoosh']]),
    'Furious Charge': cut('rokoko/block-dash', [[0, .05], [.12, .16], [.24, .30], [.50, .52], [.70, .75], [.90, 1.00]], [[.08, 'whoosh'], [.24, 'hit']], { up: 15 }),
    'Cleave': cut('great/slash', [[0, .22], [.16, .50], [.24, .60], [.32, .69], [.42, .78], [.60, .90], [.84, 1.06]], hit(.32, .14)),
    'Double Throw': cut('~barbarian/attack-boulder', [[0, .06], [.18, .26], [.25, .34], [.31, .41], [.44, .52], [.68, .80], [.98, 1.12]], [[.18, 'whoosh'], [.31, 'throw'], [.68, 'draw']]),
    'Executioner': cut('axe/melee-combo-attack2', [[0, 2.02], [.24, 2.40], [.32, 2.52], [.42, 2.72], [.54, 2.80], [.76, 2.92], [1.05, 3.25]], hit(.42, .12)),
    'Bloodlust': cut('axe/taunt-chest-thump', [[0, .35], [.21, .68], [.42, .90], [.76, 1.27], [1.00, 1.50], [1.28, 2.10]], [[.21, 'whoosh'], [.42, 'cast'], [.76, 'whoosh']]),
    'Wrath of the Berserker': cut('beast/flexing-muscles', [[0, 1.10], [.21, 1.44], [.42, 1.77], [.80, 2.20], [1.40, 3.20]], cast(.42, .21), { up: 18 }),
    'Battle Orders': cut('axe/taunt-battlecry', [[0, .10], [.21, .30], [.42, .52], [.62, .75], [.90, 1.20], [1.14, 1.70]], cast(.42, .21)),
    'Howl': cut('dead/scream', [[0, .50], [.17, .75], [.34, 1.05], [.70, 1.50], [1.06, 2.20]], cast(.34, .17), { up: 22 }),
    'Taunt': cut('magic/1h-attack1', [[0, .30], [.17, .50], [.34, .74], [.70, .87], [1.12, 1.04]], cast(.34, .17)),
    'War Cry': cut('sword/power-up', [[0, .15], [.18, .36], [.36, .56], [.70, 1.10], [1.00, 1.70]], cast(.36, .18)),
    'Battle Command': cut('strike/attack-weapon-draw', [[0, .14], [.21, .36], [.42, .62], [.62, .84], [1.20, 1.20]], cast(.42, .21)),
    'Grim Ward': cut('great/casting', [[0, 1.70], [.21, 2.10], [.42, 2.52], [.80, 3.20], [1.00, 3.60], [1.24, 4.10]], [[.21, 'roar'], [.42, 'cast']]),
    'Rallying Cry': cut('magic/1h-cast-spell1', [[0, .25], [.20, .42], [.40, .68], [.80, 1.00], [1.12, 1.35]], cast(.40, .20)),
    'Call of the Ancients': cut('magic/2h-cast-spell1', [[0, .62], [.21, .95], [.34, 1.22], [.42, 1.36], [.90, 1.60], [1.44, 2.00]], cast(.42, .21)),
    'Undying Rage': cut('magic/2h-attack1', [[0, .30], [.21, .60], [.42, .86], [.90, 1.02], [1.40, 1.20]], cast(.42, .21)),
    'Ground Stomp': cut('slimelord/attack-drop', [[0, .10], [.18, .30], [.26, .44], [.34, .66], [.50, .80], [.86, 1.10]], cast(.34, .16), { up: 15 }),
    'Leap Attack': cut('beast/jump-attack', [[0, .36], [.10, .66], [.30, 1.00], [.50, 1.44], [.62, 1.72], [.80, 1.98], [1.16, 2.60]], [[.10, 'jump'], [.50, 'whoosh']], { flat: true, up: 15 }),
    'Boulder Toss': cut('barbarian/lift-boulder', [[0, .45], [.16, .84], [.29, 1.62], [.30, .54, 'strike/attack-two-handed-overhead-slam', 1.66, .08], [.42, .74], [.60, .95], [1.06, 1.40]], [[.30, 'whoosh'], [.42, 'throw']]),
    'Fissure': cut('magic/2h-attack5', [[0, .35], [.19, .60], [.38, .84], [.60, 1.02], [1.04, 1.34]], cast(.38, .19), { up: 15 }),
    'Seismic Step': cut('axe/unarmed-jump-running', [[0, .16], [.08, .28], [.24, .36], [.55, .74], [.72, .97], [1.04, 1.25]], [[.08, 'whoosh'], [.24, 'jump']], { flat: true }),
    'Earthquake': cut('beast/jump-attackb', [[0, 1.00], [.16, 1.36], [.32, 1.66], [.70, 2.00], [1.26, 2.75]], cast(.32, .16), { flat: true, up: 15 }),
    'Avalanche': cut('great/slash2', [[0, 1.90], [.23, 2.30], [.36, 2.50], [.44, 2.62], [.60, 2.75], [.90, 2.95], [1.20, 3.10]], hit(.44, .21)),
    'Stone Skin': cut('great/power-up', [[0, .10], [.21, .33], [.42, .75], [1.00, 1.60], [1.40, 2.60]], cast(.42, .21)),
    'Worldsplitter': cut('magic/2h-area-attack1', [[0, .50], [.23, .92], [.36, 1.15], [.45, 1.33], [.90, 1.60], [1.20, 1.85], [1.56, 2.20]], cast(.45, .22)),
    'Rending Chop': cut('strike/attack-dual-wield-cross-slash', [[0, .16], [.14, .40], [.25, .60], [.34, .72], [.46, .90], [.66, 1.10], [.88, 1.30]], [[.14, 'whoosh'], [.25, 'hit'], [.40, 'whoosh']]),
    'Bloodletting Nova': cut('axe/360-low', [[0, .30], [.18, .59], [.36, .92], [.54, 1.13], [.80, 1.40], [1.06, 1.60]], cast(.36, .18)),
    'Crimson Cleave': cut('rokoko/slash-a', [[0, .08], [.18, .20], [.25, .24], [.31, .27], [.40, .32], [.60, .38], [.90, .40]], hit(.31, .13)),
    'Blood Howl': cut('magic/2h-area-attack2', [[0, 1.30], [.21, 1.55], [.42, 1.90], [.90, 2.15], [1.44, 2.60]], cast(.42, .21)),
    'Blood Totem': cut('magic/2h-attack4', [[0, .45], [.21, .72], [.42, 1.03], [.80, 2.00], [1.24, 2.90]], cast(.42, .21), { up: 15 }),
    'Massacre': cut('axe/melee-combo-attack1', [[0, 1.30], [.12, 1.55], [.24, 1.86], [.36, 2.12], [.52, 2.50], [.70, 3.05], [.86, 3.40], [1.10, 3.75]], [[.12, 'whoosh'], [.24, 'hit'], [.36, 'whoosh'], [.52, 'whoosh'], [.70, 'whoosh']]),
    'Axe Rain': cut('great/casting', [[0, .05], [.23, .22], [.44, .62], [.60, .82], [.90, 1.47], [1.10, 1.80], [1.44, 2.17]], [[.23, 'whoosh'], [.44, 'cast'], [1.04, 'draw']]),
    'Bloodbath': cut('axe/360-high', [[0, .30], [.20, .60], [.39, .97], [.55, 1.20], [.80, 1.45], [1.30, 1.85]], cast(.39, .19)),
    'Avatar of Carnage': cut('beast/roaring', [[0, .30], [.30, .85], [.56, 1.27], [1.00, 1.80], [1.50, 2.80], [2.05, 4.00]], [[.30, 'roar'], [.56, 'cast']], { up: 20 }),
  },
  signs: {
    ...OLD.signs,
    signature: cut('great/high-spin-attack', [[0, .10], [.30, .50], [.50, .95], [.62, 1.20], [.80, 1.40], [1.60, 1.80]], [[.30, 'roar'], [.50, 'whoosh'], [.62, 'hit']]),
    great: cut('axe/melee-combo-attack2', [[0, 1.00], [.26, 1.60], [.52, 2.20], [.66, 2.50], [.74, 2.72], [1.00, 2.90], [1.28, 3.20], [1.88, 3.90]], [[.26, 'whoosh'], [.66, 'whoosh'], [.74, 'cast'], [1.28, 'whoosh']]),
  },
};
export default warded(W, WARD);
