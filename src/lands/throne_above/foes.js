// Who sits on the roof, and what he becomes. Their deeds are written in lord.js, demon.js, alpha.js and omega.js as what happens (they are plays, not single blows: lands/lairs/play.js); here stand their bodies' lines.
import { acts, foes, voices } from '../quick.js';
import { people } from '../../anim/quickfolk.js';
import { beasts as quick } from '../../anim/quickbeasts.js';
import { hound } from './hound.js';
import { SITS, RISEN, HOLDS, WINGS, WINGHANG } from './motion.js';
export const DEEDS = acts({});
export const FOES = foes({
  velscour_lord: { role: 'guardian', name: 'Lord Velscour', title: 'He does not get up', acts: [], hits: [{ clip: 'flick', range: [-9, -8], cd: 9, hit: { arc: 60, r: 1 } }], stands: 34, gives: 'He gives way', tall: 2.5, r: 1.2, speed: 1.4, rooted: 1, blood: 1.6, glow: ['blood'], voice: 'lord' },
  velscour_demon: { role: 'guardian', name: 'Demon Lord Velscour', title: 'He wants you sitting down', acts: [], hits: [{ clip: 'd_wings', range: [-9, -8], cd: 9, hit: { arc: 60, r: 1 } }], stands: 34, gives: 'He gives way', tall: 2.3, r: 1.2, speed: 1.4, rooted: 1, blood: 1.8, glow: ['blood'], voice: 'lord' },
  velscour_alpha: { role: 'guardian', name: 'Alpha Being', title: 'He pulls the world up', acts: [], hits: [{ clip: 'atk', range: [-9, -8], cd: 9, hit: { arc: 60, r: 1 } }], stands: 34, gives: 'He gives way', tall: 1.9, r: 2, speed: 1.4, rooted: 1, blood: 2.2, glow: ['blood'], voice: 'lord' },
  velscour_omega: { role: 'guardian', name: 'Omega, Destroyer of Worlds', title: 'He has his hands full', acts: [], hits: [{ clip: 'o_look', range: [-9, -8], cd: 9, hit: { arc: 60, r: 1 } }], stands: 34, gives: 'He gives way', tall: 6.2, r: 4, speed: 1.4, rooted: 1, blood: 2.4, glow: ['blood'], voice: 'lord' },
}, DEEDS);
export const VOICES = voices({ lord: 'man deep dry slow breath' });
export const moves = people({ velscour_lord: { gait: 'glide', idle: 'calm', boss: 1, weight: 1, feel: 'calm', own: { clips: SITS } }, velscour_demon: { gait: 'glide', idle: 'proud', boss: 1, weight: 1, feel: 'heavy', hangs: WINGHANG, own: { clips: RISEN, extra: WINGS } }, velscour_omega: { gait: 'glide', idle: 'calm', boss: 1, weight: 2, feel: 'heavy', arms2: 1, own: { clips: HOLDS } } }, quick({ velscour_alpha: hound({ like: 'wolf', temper: 'heavy', weight: 1.8, speed: 3, atk: 'swipe', atk2: 'stomp', cast: 'howl' }) }));
