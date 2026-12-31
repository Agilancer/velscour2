// Who lives in the Widow's Canopy: each of them is something a widow owns. How they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const { K } = MAKE;
export const DEEDS = acts({
  silk_pinch: { shape: 'dash', of: 'cloth', l: 4.8, w: .5, v: 9, tell: .8, dmg: .7, slow: 25, c: [.52, .15, .44], d: [.16, .04, .13] },                                                    // the glove runs at your ankle, and has it
  silk_line: { shape: 'hook', of: 'silk', l: 7, w: .45, gap: .3, tell: 1.0, dmg: .65, slow: 25 },                                                                                             // the fingers in his mouth throw a thread; you are at the end of it
  silk_alight: { shape: 'leap', of: 'feathers', r: 1.55, l: 7, high: 5.5, tell: 1.0, dmg: .85, end: 'burst', c: [.86, .80, .72], d: [.30, .16, .28] },                                      // up on the parasol, and down on you
  silk_purl: { shape: 'wall', of: 'hair', w: 5.2, thick: .5, stay: 4.5, v: 1.1, far: 4, tell: 1.05, dmg: .7, slow: 45, c: [.86, .82, .74], d: [.34, .30, .27] },                           // one plain, one purl: a wall, and it comes on
  silk_burst: { shape: 'round', of: 'iron', r: 2.9, tell: 1.25, dmg: 1.1, knock: 6, quake: .3 },                                                                                             // he has got the sword free, and turns round once with it
  silk_curtsy: { shape: 'round', of: 'bone', r: 6.2, hole: 2.3, tell: 1.6, dmg: 1.2, knock: 6, quake: .7, clip: 'curtsy', c: [.80, .72, .60], d: [.26, .10, .22] },                    // eight legs go out, the gown goes down. Close to her it is safe, and that is worse
  silk_brood: { shape: 'egg', of: 'flesh', call: 'v_silk_glove', n: 2, stay: 4.5, tell: 1.0, clip: 'brood', c: [.72, .30, .66], d: [.24, .06, .20] },                                    // she drops them as another drops a handkerchief
  silk_train: { shape: 'path', of: 'silk', l: 11, w: 1.25, v: 8.5, bend: .5, stay: 4.5, tell: 1.15, dmg: .9, slow: 45, clip: 'train' },                                                   // the train is laid out, and one does not step on it
  silk_loom: { shape: 'spots', of: 'nails', how: 'spiral', n: 12, R: 6, r: .95, gap: .13, tell: 1.1, dmg: .75, clip: 'loom' },                                                              // the needles come down, from the middle outwards, as one casts on
});
export const FOES = foes({
  v_silk_husk: { name: 'Husband, Third', role: 'grunt', acts: ['silk_line'], voice: 'silk_husk', blow: .56, blood: .7, hits: ['atk', 'atk2'] },
  v_silk_glove: { name: 'Mourning Glove', role: 'swarm', acts: ['silk_pinch'], voice: 'silk_glove', blow: .65, r: .42, blood: .6 },
  v_silk_parasol: { name: 'Parasol Aunt', role: 'ambusher', acts: ['silk_alight'], voice: 'silk_parasol', blow: .58, r: .5, tall: 1.05, pace: .9, blood: .8 },
  v_silk_spinner: { name: 'Knitter', role: 'caster', acts: ['silk_purl'], voice: 'silk_spinner', tall: 1.05, blow: .8, r: .5 },
  v_silk_knight: { name: 'Cocooned Knight', role: 'heavy', acts: ['silk_burst'], voice: 'silk_knight', blow: .72, life: .85, r: .72, pace: .9, blood: .8 },
  v_silk_duchess: { name: 'The Brood Duchess', title: 'Eleven husbands, and she speaks well of every one', role: 'guardian', acts: ['silk_curtsy', 'silk_train', 'silk_brood', 'silk_loom'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.3, voice: 'silk_duchess', stands: 24, blow: .85 },
}, DEEDS);
// ---- the Duchess's own four: the curtsy, the train, what she drops, and the casting on. Her head's bone is her waist: when it turns, all of her does
const GOWN = {
  curtsy: K([[0, {}], [.34, { root: [0, .16, -.04], hips: [-3, 0, 0], head: [-14, 0, 0], jaw: 14, pF: [.10, .30, .05] }, 'o'], [.86, { root: [0, .26, -.06], hips: [-6, 5, 0], head: [-20, 8, 0], jaw: 26, pF: [.16, .55, .10], pH: [.08, .18, 0] }, 'o'], [1.12, { root: [0, .28, -.06], hips: [-6, -5, 0], head: [-22, -8, 0], jaw: 30, pF: [.18, .62, .12], pH: [.10, .22, 0] }], [1.36, { root: [0, -.62, .06], hips: [4, 0, 0], head: [46, 0, 0], jaw: -8, pF: [.50, 0, .40], pH: [.46, 0, -.10] }, 'i'], [1.75, { root: [0, -.66, .06], hips: [4, 0, 0], head: [50, 6, 0], jaw: -8, pF: [.50, 0, .40], pH: [.46, 0, -.10] }], [2.4, {}]], { ev: [[1.14, 'whoosh'], [1.36, 'cast'], [1.36, 'hit'], [1.36, 'thud']] }),
  train: K([[0, {}], [.30, { root: [0, .05, .05], hips: [0, 26, 0], head: [-6, 30, 8], tail1: [-20, 20, 0], jaw: 12 }, 'o'], [.66, { root: [0, .08, .08], hips: [0, 44, 0], head: [-8, 46, 12], tail1: [-34, 34, 0], jaw: 20, pF: [.05, .20, .05] }], [.98, { root: [0, -.10, .10], hips: [4, -40, 0], head: [10, -44, -14], tail1: [16, -46, 0], jaw: -4 }, 'i'], [1.25, { root: [0, -.06, .06], hips: [2, -26, 0], head: [6, -30, -8], tail1: [8, -30, 0] }], [1.8, {}]], { ev: [[.74, 'whoosh'], [.96, 'cast'], [.98, 'stepL']] }),
  brood: K([[0, {}], [.28, { root: [0, .20, 0], hips: [6, 0, 0], head: [-8, 0, -6], jaw: 10, tail1: [-10, 0, 0] }, 'o'], [.52, { root: [.05, .22, 0], hips: [6, 0, 5], head: [-8, 12, -10], jaw: 24 }], [.66, { root: [-.05, .20, 0], hips: [6, 0, -5], head: [-8, -12, 10], jaw: 16 }], [.86, { root: [0, -.20, 0], hips: [-4, 0, 0], head: [16, 0, 0], jaw: 34, tail1: [14, 0, 0] }, 'i'], [1.4, {}]], { ev: [[.52, 'stepL'], [.66, 'stepR'], [.86, 'cast'], [.88, 'thud']] }),
  loom: K([[0, {}], [.36, { root: [0, .24, -.10], hips: [-14, 0, 0], head: [-26, 0, 0], jaw: 40, pFL: [.24, 1.1, .14], pFR: [.24, 1.0, .20] }, 'o'], [.56, { root: [0, .26, -.10], hips: [-15, 5, 0], head: [-28, 10, 6], jaw: 48, pFL: [.05, 1.3, .24], pFR: [.34, .95, .10] }, 'l'], [.76, { root: [0, .26, -.10], hips: [-15, -5, 0], head: [-28, -10, -6], jaw: 48, pFL: [.34, .95, .10], pFR: [.05, 1.3, .24] }, 'l'], [.96, { root: [0, .26, -.10], hips: [-15, 5, 0], head: [-28, 10, 6], jaw: 50, pFL: [.05, 1.3, .24], pFR: [.34, .95, .10] }, 'l'], [1.16, { root: [0, -.10, .08], hips: [6, 0, 0], head: [22, 0, 0], jaw: 0, pF: [.10, 0, .16] }, 'i'], [1.7, {}]], { ev: [[.60, 'whoosh'], [.90, 'cast'], [1.16, 'thud']] }),
};
export const moves = people({
  v_silk_husk: { gait: 'puppet', idle: 'slack', atk: 'claw', atk2: 'flick', cast: 'scream', weight: 0, feel: 'lax', hurts: 'whip', rise: 'plank' },
  v_silk_parasol: { gait: 'glide', idle: 'calm', atk: 'rake', atk2: 'under', leap: 'leap', cast: 'raise', weight: 0, feel: 'ghost', skirt: 1, hurts: 'light', rise: 'plank' },
  v_silk_spinner: { gait: 'stalk', idle: 'watch', R: 'ready', L: 'ready', atk: 'stab', cast: 'stir', weight: 1, skirt: 1, arms2: 1, hurts: 'stiff', die: 'knees' },
  v_silk_knight: { gait: 'burden', idle: 'heavy', R: 'greatsword', atk: 'chop', atk2: 'sweep', cast: 'round', weight: 2, feel: 'iron', skirt: 1, hurts: 'load', rise: 'heave', die: 'slow' },
}, quick({
  v_silk_glove: crawler({ like: 'hand', temper: 'mad', speed: 4.6, atk: 'pounce', atk2: 'slam', cast: 'drum' }),
  v_silk_duchess: crawler({ like: 'spider', temper: 'heavy', weight: 1, speed: 3.4, stride: 1.62, nod: .4, atk: 'point', atk2: 'embrace', cast: 'reverence', rise: 'drop', clips: GOWN, lies: { body: /^(hips|tail)/, give: { chest: [80, 40], neck: [40, 40], head: [40, 60], arm: [80, 60], fore: [60, 60] } } }),
}));
export const VOICES = voices({ silk_husk: 'man hollow dry slow breath paper', silk_glove: 'rat soft quick dry', silk_parasol: 'crone high clean soft wind', silk_spinner: 'crone deep dry slow metal', silk_knight: 'giant deep hollow slow metal sobbing', silk_duchess: 'woman deep clean loud slow glass breath' });
