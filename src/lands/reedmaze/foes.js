// Who lives in the Reedmaze: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, worm } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const SEDGE = [.60, .51, .27], WET = [.17, .14, .07], FOG = [.86, .92, .90];
export const DEEDS = acts({
  punt_sheaf: { shape: 'line', of: 'thorns', body: 'quill', l: 6.5, w: .5, v: 12, bend: .5, tell: .8, dmg: .75, bleed: .5, stay: .5, c: SEDGE, d: WET },                         // cut reed comes up out of the water, edge first, and runs at you
  punt_capsize: { shape: 'dive', of: 'mud', r: 1.7, v: 7, under: .9, tell: .9, dmg: .85, knock: 9, c: [.44, .43, .33], d: [.13, .12, .09] },                                   // the bank goes under, and what you stand on goes over
  punt_sweep: { shape: 'round', of: 'water', r: 3.9, hole: 1.35, tell: 1.05, dmg: 1.35, knock: 11, quake: .4, c: FOG, d: [.36, .42, .42] },                                      // the pole, once round, at the height of your knees. Beside him one is safe
  punt_basket: { shape: 'leap', of: 'wood', r: 1.25, l: 6, high: 1.7, tell: .85, dmg: .9, stun: .9, c: [.62, .52, .32], d: [.20, .15, .08] },                                    // he puts himself over you
  punt_boom: { shape: 'ring', of: 'smoke', r: 7, v: 7.5, gaps: 2, wide: 44, tell: 1.15, dmg: .8, knock: 13, quake: .5, c: FOG, d: [.60, .66, .65], edge: [1.3, 1.1, .6] },         // one note
  punt_snap: { shape: 'spots', of: 'teeth', how: 'chase', n: 3, gap: .42, r: 1.15, tell: .85, dmg: 1.1, bleed: 1, c: [.82, .80, .66], d: [.30, .27, .19] },                      // the first head bites, and where you go it bites again
  punt_spit: { shape: 'lob', of: 'moss', n: 4, r: 1.2, R: 4, high: 5, stay: 4, end: 'pool', tell: 1.0, dmg: .9, slow: 45, c: [.42, .47, .23], d: [.13, .15, .06] },                  // the second brings up what it has eaten
  punt_breath: { shape: 'cone', of: 'gas', r: 7.5, dur: 1.9, tell: 1.2, dmg: 1.1, weaken: 25, plain: true, c: FOG, d: [.55, .61, .60] },                                        // the third is where the fog comes from
  punt_plait: { shape: 'dash', of: 'brine', l: 9, w: 1.9, v: 12, tell: 1.35, dmg: 1.7, knock: 12, quake: .8, stay: 1.5, c: [.74, .80, .74], d: [.24, .27, .22] },                      // at the end there is one neck, and it comes ashore
});
export const FOES = foes({
  v_punt_reedman: { name: 'Reed Man', role: 'grunt', acts: ['punt_sheaf'], voice: 'punt_reedman', blood: .7, life: .7, blow: .5, pace: .92 },
  v_punt_crawler: { name: 'Fen Crawler', role: 'ambusher', acts: ['punt_capsize'], voice: 'punt_crawler', r: .74, pace: .85, blood: 1.1, life: .95, blow: .38 },
  v_punt_poleman: { name: 'Poleman', role: 'heavy', acts: ['punt_sweep'], voice: 'punt_poleman', r: .68, pace: .95, blow: .5 },
  v_punt_trap: { name: 'Trap Man', role: 'bruiser', acts: ['punt_basket'], voice: 'punt_trap', r: .56, life: .85, blow: .55, pace: 1.12 },
  v_punt_boomer: { name: 'Boomer', role: 'caster', acts: ['punt_boom'], voice: 'punt_boomer', life: 1.1 },
  v_punt_trident: { name: 'The Fen Trident', title: 'Three channels, three beasts, said the ferrymen. They were right about the channels', role: 'guardian', acts: ['punt_snap', 'punt_spit', 'punt_breath', 'punt_plait'], stages: [0, 0, 1, 2], tall: 1.15, r: 1.45, voice: 'punt_trident', stands: 41 },
}, DEEDS);
const { K } = MAKE, ev = (...L) => ({ ev: L });
/** Three heads, and each has a way of its own to do harm: one is thrown up and lets go, one leans over and sweeps, and at the end all of it comes down at once. */
const HEADS = {
  throw: K([[0, {}], [.34, { bow: [16, 0, 0], lash: [-30, 0, 0], head: [20, 0, 0], jaw: 4, open: 0 }, 'o'], [.52, { bow: [24, 0, 6], lash: [-54, 0, 0], head: [26, 0, 0], jaw: 10 }], [.66, { bow: [-40, 0, -4], lash: [44, 0, 0], head: [-34, 0, 0], jaw: 62, open: 1 }, 'i'], [.84, { bow: [-32, 0, 0], lash: [20, 0, 0], head: [-26, 0, 8], jaw: 46, open: .8 }], [1.4, {}]], ev([.54, 'whoosh'], [.66, 'cast'])),
  breathe: K([[0, {}], [.44, { bow: [-30, 0, 0], head: [22, 0, 0], jaw: 4, open: 0, lash: [-20, 0, 30] }, 'o'], [.64, { bow: [34, 34, 0], head: [-22, 16, 0], jaw: 64, open: 1, lash: [-34, 0, 50] }, 'i'], [1.2, { bow: [36, 0, 0], head: [-24, 0, 0], jaw: 66, open: 1, lash: [-40, 0, 54] }, 'l'], [1.8, { bow: [34, -36, 0], head: [-22, -16, 0], jaw: 60, open: 1, lash: [-34, 0, 50] }, 'l'], [2.3, {}]], ev([.64, 'cast'])),
  charge: K([[0, {}], [.46, { bow: [-40, 0, 0], root: [0, -.10, -.5], lash: [-80, 0, 0], head: [22, 0, 0], jaw: 30 }, 'o'], [.70, { bow: [-52, 0, 6], root: [0, -.14, -.7], lash: [-96, 0, 0], head: [28, 0, 0], jaw: 56, open: .8 }], [.84, { bow: [72, 0, -4], root: [0, .10, 1.3], lash: [88, 0, 0], head: [-26, 0, 0], jaw: 62, open: 1 }, 'i'], [1.05, { bow: [64, 0, 0], root: [0, 0, 1.0], lash: [70, 0, 0], head: [-8, 0, 12], jaw: 10 }], [1.8, {}]], ev([.72, 'whoosh'], [.84, 'cast'], [.85, 'hit'], [.86, 'thud'])),
};
export const moves = people({
  v_punt_reedman: { gait: 'puppet', idle: 'sway', atk: 'rake', atk2: 'stab', cast: 'raise', weight: 0, feel: 'lax', hurts: 'whip', die: 'slow', rise: 'heave' },
  v_punt_poleman: { gait: 'wade', idle: 'heavy', R: 'oar', atk: 'sweep', atk2: 'hew', cast: 'whirl', weight: 2, feel: 'heavy', hurts: 'heavy', skirt: 1, rise: 'throne' },
  v_punt_trap: { gait: 'skip', idle: 'twitch', atk: 'headlong', atk2: 'butt', cast: 'leap', weight: 1, hurts: 'stiff', die: 'front' },
  v_punt_boomer: { gait: 'stalk', idle: 'watch', atk: 'butt', atk2: 'claw', cast: 'scream', weight: 0, feel: 'lithe', hurts: 'whip', die: 'back' },
}, quick({ v_punt_crawler: quad({ like: 'lizard', temper: 'calm', atk: 'bite', atk2: 'whip', cast: 'stomp', speed: 3.4 }), v_punt_trident: worm({ up: true, temper: 'mad', atk: 'bite', atk2: 'lash', cast: 'gape', speed: 2.1, sway: 5, clips: HEADS }) }));
export const VOICES = voices({ punt_reedman: 'man dry soft slow breath paper', punt_crawler: 'toad deep wet slow water', punt_poleman: 'giant deep wet slow wood chain', punt_trap: 'crone hollow quick wood teeth', punt_boomer: 'bird deep hollow loud breath', punt_trident: 'snake deep wet loud slow sobbing water' });
