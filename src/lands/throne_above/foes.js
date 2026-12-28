// Who sits on the roof, and what he becomes. Their deeds are written in lord.js, demon.js, alpha.js and omega.js as what happens (they are plays, not single blows: lands/lairs/play.js); here stand their bodies' lines.
import { acts, foes, voices } from '../quick.js';
import { people } from '../../anim/quickfolk.js';
import { SITS } from './motion.js';
export const DEEDS = acts({});
export const FOES = foes({
  velscour_lord: { role: 'guardian', name: 'Lord Velscour', title: 'He does not get up', acts: [], hits: [{ clip: 'flick', range: [-9, -8], cd: 9, hit: { arc: 60, r: 1 } }], stands: 34, tall: 2.5, r: 1.2, speed: 1.4, rooted: 1, blood: 1.6, glow: ['blood'], voice: 'lord' },
}, DEEDS);
export const VOICES = voices({ lord: 'man deep dry slow breath' });
export const moves = people({ velscour_lord: { gait: 'glide', idle: 'calm', boss: 1, weight: 1, feel: 'calm', own: { clips: SITS } } });
