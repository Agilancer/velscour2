// The Barbarian: what only he can do: his book of Earth, his signature and his Cataclysm (Rage: barbarian_rage.js, Blood: barbarian_blood.js). Who he is and how he fights: barbarian.js; the words act, cut: barbarian_base.js.
// Every one is one of the owner's recordings as it was taken, breast, shoulders, both arms and the boots; where he needs a second axe the archive's man did not have, it is the same recording in a mirror (lend). What is set beside a recording says why.
import { O3 } from './kit.js'; import { act, narrow, necked, past, rolled } from './barbarian_base.js'; import { also, lend, nods, turned } from './lend.js';

export const skills = {
  // ================ Earth
  // up off the floor with one knee, and down through both heels (UAL: Jump_Start, Jump_Land)
  'Ground Stomp': act('jump-start', [[0, .08], [.22, .42], [.22, .02, 'leap-land', .42, .10], [.32, .12], [.48, .30], [.74, .80]], [[.16, 'whoosh'], [.32, 'hit']], { tail: .26, depth: .5, loose: true, cuts: false }),
  // Custom Kine, the end of the row of blows: he springs, the axe goes over his head in the air and into the ground as he lands. flat: how high he flies is the game's
  'Leap Attack': act('k-row-end', [[0, .36], [.14, .50], [.40, .72], [.54, .90], [.62, 1.05], [.71, 1.24], [.86, 1.38], [1.0, 1.50]], [[.16, 'jump'], [.56, 'whoosh'], [.70, 'land']], { tail: .30, via: [[.4, past('L')]], flat: true, full: true, loose: true, cuts: { R: [.70] }, f: necked(48) }),
  // UAL, Farm_Harvest: down to it with both arms and up with it; Custom Kine, spell with both hands: away
  'Boulder Toss': act('harvest', [[0, .34], [.20, .80], [.40, 1.50], [.40, .18, 'k-both-hands', 1.50, .12], [.62, .42], [.80, .52]], [[.48, 'whoosh'], [.62, 'throw']], { tail: .34, depth: .4, reach: 50, cuts: false, f: also(lend('L', '~barbarian/harvest', [[0, .34], [.20, .80], [.40, 1.50]], [[.34, 1], [.48, 0]]), narrow([[.44, 0], [.58, -34], [.80, -34], [.96, 0]])) }),
  // Custom Kine, heavy attack: wound up low on the right and swept along the ground before him in a long lunge
  'Fissure': act('k-heavy-a', [[0, .09], [.26, .33], [.40, .43], [.50, .455], [.58, .458]], [[.30, 'whoosh'], [.41, 'hit']], { tail: .38, depth: .42, wring: 46, f: also(necked(48), turned('L', [0, 1, 0], [[.19, 0], [.31, 4], [.35, 4], [.47, 0]])) }),
  // two strides no floor was laid for (UAL: Jog_Fwd)
  'Seismic Step': act('run', [[0, .06], [.36, .80], [.52, 1.10]], [[.04, 'cast'], [.20, 'whoosh']], { tail: .14, fade: .05, flat: true, loose: true }),
  // Custom Kine, ground pound: up, and down on one leg with the fist
  'Earthquake': act('k-jump', [[0, .08], [.08, .24], [.08, .10, 'k-pound', .24, .20], [.30, .235], [.42, .36], [.50, .44], [.64, .62], [.78, .86], [.94, 1.04]], [[.36, 'whoosh'], [.50, 'hit'], [.78, 'step']], { tail: .22, depth: .8, air: .16, bow: 64, reach: 50, loose: true, feet: [[.32, O3, O3], [.44, O3, [0, -.016, 0]], [.78, O3, [0, -.016, 0]], [.94, O3, O3]], f: also(nods([[.20, 0], [.34, 50], [.66, 40], [.86, 0]]), lend('R', 'barbarian/k-mining', [[.12, .50], [.34, .90], [.3401, 0], [.50, .155], [.66, .20], [.86, .36]], [[.10, 0], [.22, 1], [.70, 1], [.94, 0]]), lend('L', '~barbarian/k-mining', [[.12, .50], [.34, .90], [.3401, 0], [.50, .155], [.66, .20], [.86, .36]], [[.10, 0], [.22, 1], [.70, 1], [.94, 0]])) }),
  // UAL, ClimbUp_1m: both hands high into the hill, and down with it
  'Avalanche': act('pickup', [[0, .02], [.16, .10], [.24, .18], [.40, .40], [.56, .52], [.76, .78]], [[.24, 'whoosh'], [.38, 'cast']], { tail: .24, bow: 50, f: also(lend('R', 'barbarian/climb', [[0, .02], [.16, .08], [.24, .14], [.40, .33], [.56, .40]], [[0, 0], [.10, 1], [.52, 1], [.80, 0]]), lend('L', '~barbarian/climb', [[0, .02], [.16, .08], [.24, .14], [.40, .33], [.56, .40]], [[0, 0], [.10, 1], [.52, 1], [.80, 0]]), narrow([[.02, 0], [.11, -20], [.29, -20], [.42, 0]])) }),
  // UAL, Shield_Block, both arms: the hafts before his breast
  'Stone Skin': act('block', [[0, .04], [.20, .20], [.32, .44], [.42, .74], [.60, .96]], [[.16, 'whoosh'], [.30, 'cast']], { tail: .30, up: [[0, O3], [.20, [0, -26, 0]], [.42, [0, -26, 0]], [.80, O3]], f: also(lend('L', '~barbarian/block', [[0, .04], [.20, .20], [.32, .44], [.42, .74], [.60, .96]]), narrow([[0, 0], [.07, -4], [.18, -4], [.34, 0]])) }),
  'Worldsplitter': act('k-flip', [[0, .06], [.24, .24], [.56, .58], [.74, .76], [.74, .72, 'harvest', .76, .12], [.86, .84], [.96, .95], [1.12, 1.50]], [[.20, 'whoosh'], [.72, 'whoosh'], [.84, 'hit']], { tail: .32, air: .35, depth: .6, bow: 179, wring: 179, loose: true, f: also(nods([[.38, 0], [.46, -22], [.56, -22], [.64, 0], [.86, 0], [.98, 14], [1.08, 14], [1.22, 0]]), lend('R', 'barbarian/k-mining', [[.06, .30], [.36, .40], [.68, .90], [.6801, 0], [.84, .155], [.94, .20], [1.10, .36]], [[.06, 0], [.20, 1], [.98, 1], [1.20, 0]]), lend('L', '~barbarian/k-mining', [[.06, .30], [.36, .40], [.68, .90], [.6801, 0], [.84, .155], [.94, .20], [1.10, .36]], [[.06, 0], [.20, 1], [.98, 1], [1.20, 0]])) }),
};
export const signs = {
  // Custom Kine, light combo, last blow: wound up low and level across
  signature: act('k-light-d', [[0, .01], [.26, .16], [.48, .32], [.60, .42], [.72, .50]], [[.34, 'whoosh'], [.46, 'hit']], { fade: .14, tail: .36, wring: 46 }),
  // UAL, Sword_Heavy_Combo from its second turn on: twice round and all of it into one stone
  great: act('~cut-heavy', [[0, 1.13], [.14, 1.21], [.42, 1.60], [.52, 1.73], [.74, 1.93], [.92, 2.24], [1.06, 2.46], [1.16, 2.50], [1.28, 2.60], [1.40, 2.71], [1.47, 2.80]], [[.26, 'whoosh'], [.70, 'whoosh'], [1.20, 'whoosh'], [1.32, 'hit']], { span: [.06, .14], fade: .23, tail: .44, wring: 46, f: also(rolled('L', [[1.02, 0], [1.12, 36], [1.22, 28], [1.28, 0]]), turned('R', [0, 0, 1], [[.32, 0], [.48, -14], [.86, -14], [1.02, 0]]), turned('R', [1, 0, 0], [[.32, 0], [.48, 14], [.86, 14], [1.02, 0]]), narrow([[.22, 0], [.32, -10], [.38, -10], [.50, 0]])) }),
};
