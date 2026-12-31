// Who lives in the Bandit Stockade: living people, all of them in a good temper. How they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  tom_dust: { shape: 'cone', of: 'sand', r: 3.5, tell: .8, dmg: .5, slow: 30, c: [.86, .66, .36], d: [.30, .20, .10], clip: 'dust' },                                                       // a handful of sawdust in the eyes; then the cleavers
  tom_fetch: { shape: 'dash', of: 'teeth', l: 6.5, w: .7, v: 12, tell: .75, dmg: .85, knock: 3, bleed: 1 },                                                                                 // the dog has been told to fetch
  tom_quarrel: { shape: 'bolt', of: 'wood', n: 1, waves: 3, gap: .34, fan: 0, v: 13, l: 12, r: .28, size: .7, tell: .95, dmg: .55, c: [.86, .66, .36], d: [.30, .19, .09] },                // three bolts, one after the other, along the same line
  tom_powder: { shape: 'lob', of: 'fire', n: 1, r: 1.9, high: 3.8, size: .85, tell: 1.05, dmg: 1, end: 'pool', stay: 2.2, burn: 1, clip: 'powder' },                                         // the keg, with the lights from his beard to it
  tom_soup: { shape: 'mend', of: 'flesh', r: 8, k: .16, n: 4, tell: 1.2, clip: 'soup', c: [.80, .36, .16], d: [.34, .12, .05] },                                                             // he feeds them, and nobody asks what it was
  tom_ladle: { shape: 'pool', of: 'oil', r: 1.7, n: 2, stay: 3, tell: 1.05, dmg: .6, clip: 'ladle', c: [.62, .28, .10], d: [.20, .07, .03] },                                                // and some for you, boiling
  tom_crook: { shape: 'hook', of: 'metal', l: 8.5, w: .55, out: .30, home: .42, tell: 1.15, dmg: .85, stun: .3, clip: 'crook', c: [1.0, .72, .28], d: [.34, .22, .08] },                    // the bishop's crook does what it was made for
  tom_toss: { shape: 'lob', of: 'cloth', body: 'rag', n: 1, r: 1.7, high: 4.6, size: 1.3, tell: 1.2, dmg: .9, knock: 5, end: 'call', call: ['v_tom_cut', 1], clip: 'toss', c: [.70, .16, .10], d: [.26, .06, .04] },      // he throws one of his men at you, who then gets up
  tom_censer: { shape: 'orbit', of: 'coals', n: 3, R: 2.9, stay: 4.5, tell: 1.2, dmg: .65, burn: 1, clip: 'censer' },                                                                        // the censer goes round him on its chain
  tom_health: { shape: 'rain', of: 'iron', body: 'spike', n: 11, r: 1.0, R: 6.2, gap: .15, tell: 1.15, dmg: .75, clip: 'health' },                                                          // he drinks to you, and all who stand on the walls shoot
});
export const FOES = foes({
  v_tom_cut: { name: 'Merry Cutthroat', role: 'grunt', acts: ['tom_dust'], voice: 'tom_cut', blow: .62, blood: 1.2, hits: ['atk', 'atk2'] },
  v_tom_dog: { name: 'Bishop, a Dog', role: 'runner', acts: ['tom_fetch'], voice: 'tom_dog', blow: .62, r: .58, blood: 1 },
  v_tom_bow: { name: 'Vestry Door', role: 'caster', acts: ['tom_quarrel'], voice: 'tom_bow', blow: .75, r: .5, blood: 1.1 },
  v_tom_fire: { name: 'Barty Kegg', role: 'bruiser', acts: ['tom_powder'], voice: 'tom_fire', blow: .7, r: .6, blood: 1.2 },
  v_tom_cook: { name: 'The Cook', role: 'healer', acts: ['tom_soup', 'tom_ladle'], voice: 'tom_cook', blow: .8, r: .78, pace: .85, life: 1.3, blood: 1.5 },
  v_tom_black: { name: 'Black Tom', title: 'He is so glad that you have come', role: 'guardian', acts: ['tom_crook', 'tom_toss', 'tom_censer', 'tom_health'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.1, voice: 'tom_black', stands: 24, blow: .85, blood: 1.4 },
}, DEEDS);
export const moves = people({
  v_tom_cut: { gait: 'skip', idle: 'lean', R: 'swing', L: 'ready', atk: 'hew', atk2: 'whirl', dust: 'throw', cast: 'throw', weight: 1, feel: 'loose', hurts: 'light', rise: 'claw' },
  v_tom_bow: { gait: 'march', idle: 'guard', R: 'crossbow', atk: 'bash', cast: 'push', weight: 1, feel: 'heavy', hurts: 'guard', rise: 'plank' },
  v_tom_fire: { gait: 'limp', idle: 'proud', R: 'torch', atk: 'backhand', atk2: 'headlong', powder: 'throw@.9', cast: 'throw', weight: 1, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  v_tom_cook: { gait: 'lurch', idle: 'heavy', R: 'swing', L: 'low', atk: 'chop', soup: 'stir', ladle: 'spread', cast: 'stir', weight: 2, feel: 'fat', skirt: 1, hurts: 'heavy', rise: 'heave', die: 'back' },
  v_tom_black: { gait: 'stride', idle: 'proud', R: 'staff', L: 'swing', atk: '~heave+~pommel@.80', atk2: '~uplift+~quake@1.05', crook: '~veil+~hurl@1.0', toss: '~heave+~toss@1.0', censer: '~gather+~burst@1.07', health: '~veil+~kneel@1.18', cast: '~kneel+~uplift@.98', weight: 2, feel: 'fat', boss: 1, rise: 'throne', hurts: 'heavy' },
}, quick({
  v_tom_dog: quad({ like: 'hound', temper: 'mad', speed: 5.4, weight: .5, atk: 'bite', atk2: 'gore', cast: 'howl' }),
}));
export const VOICES = voices({ tom_cut: 'man high rough quick loud metal', tom_dog: 'hound deep loud wet rough', tom_bow: 'man dry old wood', tom_fire: 'man deep rough loud fire', tom_cook: 'giant wet slow soft metal', tom_black: 'giant loud clean quick bell' });
