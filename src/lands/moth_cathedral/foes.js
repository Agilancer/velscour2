// Who serves in the Moth Cathedral: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, flyer, worm } from '../../anim/quickbeasts.js';
const OCHRE = [.78, .56, .28], BROWN = [.26, .16, .08], GLOW = [2.6, 1.5, .55], BLUE = [.35, .95, 2.4];
export const DEEDS = acts({
  moth_cope: { shape: 'seek', of: 'flies', n: 3, r: .8, v: 3.6, stay: 2.0, tell: .9, dmg: .4, slow: 20, c: OCHRE, d: BROWN, edge: [1.6, 1.1, .4] },                                   // he opens his cope, and three of what it is made of come over
  moth_thread: { shape: 'cross', of: 'silk', l: 8, w: .45, n: 2, gap: .3, v: 13, stay: 2.2, tell: .95, dmg: .65, slow: 45, c: [.88, .82, .68], d: [.34, .30, .22] },                     // two threads, drawn across where you stand; they stay
  moth_belch: { shape: 'cone', of: 'fire', r: 5, dur: 1.2, tell: 1.0, dmg: 1.0, burn: .6, clip: 'cast' },                                                                              // he lets you see what he has swallowed
  moth_psalm: { shape: 'bolt', of: 'light', n: 7, fan: 16, waves: 2, gap: .5, v: 6.2, l: 9, tell: 1.1, dmg: .32, c: [1.6, 1.3, .8], d: [.42, .30, .14], edge: [1.8, 1.3, .6] },         // seven mouths, seven notes, and once more
  moth_brush: { shape: 'dash', of: 'feathers', l: 5, w: .5, v: 12, stay: 1.4, tell: .7, dmg: .5, slow: 30, c: OCHRE, d: BROWN },                                                        // through you, and its dust hangs where it went
  // ---- whoever is him just now
  moth_sermon: { shape: 'path', of: 'flies', l: 11, w: .8, v: 6, bend: 1.7, stay: 2.2, tell: 1.1, dmg: 1.0, c: [.62, .44, .22], d: [.14, .09, .05], edge: [1.8, 1.2, .4], clip: 'atk2' },    // a river of them winds down the nave
  moth_turns: { shape: 'dive', of: 'feathers', r: 2.5, v: 7.5, under: 1.3, tell: .9, dmg: 1.4, knock: 6, end: 'burst', c: [.80, .60, .32], d: BROWN, clip: 'cast' },                     // the robe falls down empty. Behind you it is filled again
  moth_synod: { shape: 'call', of: 'feathers', call: ['v_moth_flutter', 3], most: 5, tell: 1.0, c: OCHRE, d: BROWN, clip: 'cast' },
  moth_eclipse: { shape: 'suck', of: 'void', r: 5.4, dur: 2.2, pull: 2.7, tell: 1.4, dmg: 1.6, end: 'burst', c: [.10, .12, .20], d: [.010, .010, .016], edge: BLUE, clip: 'cast' },        // he draws the light in, and you with it
});
export const FOES = foes({
  v_moth_priest: { name: 'Moth Priest', role: 'caster', acts: ['moth_cope'], voice: 'moth_priest', r: .5, keeps: 4.2, blood: .8 },
  v_moth_verger: { name: 'Silk Verger', role: 'bruiser', acts: ['moth_thread'], voice: 'moth_verger', tall: 1.04, r: .55, pace: 1.05 },
  v_moth_eater: { name: 'Lamp Eater', role: 'heavy', acts: ['moth_belch'], voice: 'moth_eater', r: .78, tall: 1.12, blow: .8, glow: ['fire', .3], blood: 1.2 },
  v_moth_choir: { name: 'Larva Choir', role: 'caster', acts: ['moth_psalm'], voice: 'moth_choir', r: .9, life: 1.3, keeps: 0, pace: .5 },
  v_moth_flutter: { name: 'Flutter', role: 'swarm', acts: ['moth_brush'], voice: 'moth_flutter', r: .42, blood: .5 },
  v_moth_archbishop: { name: 'The Dust Archbishop', title: 'There is nobody in the robe. They take turns', role: 'guardian', acts: ['moth_sermon', 'moth_turns', 'moth_synod', 'moth_eclipse'], stages: [0, 0, 1, 2], tall: 1.12, r: 1.0, voice: 'moth_archbishop', stands: 25, glow: ['holy', .4] },
}, DEEDS);
export const moves = people({
  v_moth_priest: { gait: 'glide', idle: 'pray', R: 'staff', atk: 'thrust', cast: 'spread', weight: 0, skirt: 1, die: 'knees', rise: 'claw' },
  v_moth_verger: { gait: 'stalk', idle: 'twitch', R: 'hook', L: 'claws', atk: 'hook', atk2: 'rake', cast: 'throw', weight: 1, feel: 'lithe', skirt: 1, arms2: 1, hurts: 'whip', die: 'side' },
  v_moth_eater: { gait: 'wade', idle: 'heavy', R: 'claws', L: 'claws', atk: 'slam', atk2: 'maul', cast: 'scream', weight: 2, feel: 'fat', hurts: 'load', die: 'front' },
  v_moth_archbishop: { gait: 'glide', idle: 'proud', R: 'staff', atk: '~uplift+~sunder@.93', atk2: 'heave+pommel@.72', cast: '~brood+~open@1.02', weight: 2, feel: 'ghost', skirt: 1, hangs: ['L', 'R'].map((q) => ({ bones: [1, 2, 3, 4].map((i) => 'hng' + q + i), tip: [q === 'L' ? .08 : -.08, -.43, .01], stiff: 6.5, grav: 5, drag: 3, wind: .9 })), boss: 1, falls: 'B3 S,F2 F4,S2 S', own: { flat: .28 } },
}, quick({ v_moth_choir: worm({ up: true, temper: 'heavy', atk: 'smash', atk2: 'lash', cast: 'gape' }), v_moth_flutter: flyer({ like: 'moth', temper: 'mad', speed: 6.4, atk: 'buffet', atk2: 'dive', cast: 'gust' }) }));
export const VOICES = voices({ moth_priest: 'man high dry hollow slow wings breath', moth_verger: 'insect deep dry slow wood breath', moth_eater: 'giant deep wet rough fire', moth_choir: 'choir low soft slow sobbing', moth_flutter: 'insect high soft quick wings paper', moth_archbishop: 'choir deep hollow loud slow wings wind' });
