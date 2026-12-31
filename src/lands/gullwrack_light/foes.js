// Who comes out of the fog at Gullwrack Light: a bare draft, three and the one who eats the lamp.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, flyer } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  buoy_oar: { shape: 'cone', of: 'water', r: 3.8, tell: .95, dmg: .8, knock: 5 },
  buoy_stoop: { shape: 'dash', of: 'feathers', l: 7, w: .7, v: 12, tell: .85, dmg: .7, c: [1.1, 1.1, 1.2] },
  buoy_rock: { shape: 'round', of: 'iron', r: 3, tell: 1.05, dmg: .9, clip: 'cast' },
  buoy_snuff: { shape: 'seek', of: 'wax', n: 3, v: 3.2, r: 1.1, tell: 1.1, dmg: .8, clip: 'cast' },
  buoy_dark: { shape: 'ring', of: 'smoke', r: 8, v: 5, gaps: 3, wide: 52, tell: 1.25, dmg: .9, clip: 'cast' },
  buoy_beam: { shape: 'beam', of: 'light', l: 8, w: .5, sweep: 100, dur: 1.9, tell: 1.25, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_buoy_oarsman: { name: 'Fog Oarsman', role: 'grunt', acts: ['buoy_oar'], voice: 'buoy_oarsman', blow: .58, r: .55 },
  v_buoy_harpy: { name: 'Gull Harpy', role: 'flyer', acts: ['buoy_stoop'], voice: 'buoy_harpy', blow: .54, r: .55 },
  v_buoy_cone: { name: 'Buoy Man', role: 'heavy', acts: ['buoy_rock'], voice: 'buoy_cone', blow: .60, r: .75 },
  v_buoy_eater: { name: 'The Lamp-Eater', title: 'Forty years of oil, and still it is dark in there', role: 'guardian', acts: ['buoy_snuff', 'buoy_dark', 'buoy_beam'], stages: [0, 1, 2], r: 1.1, voice: 'buoy_eater', stands: 18, blow: .72 },
}, DEEDS);
export const moves = people({
  v_buoy_oarsman: { gait: 'wade', idle: 'lean', R: 'oar', atk: 'mow', atk2: 'sweep', cast: 'whirl', weight: 1, feel: 'heavy', hurts: 'heavy', skirt: 1 },
  v_buoy_cone: { gait: 'glide', idle: 'sway', R: 'club', L: 'chain', atk: 'bash', atk2: '~sweep', cast: 'stomp', weight: 2, feel: 'iron', hurts: 'stiff', skirt: 1 },
  v_buoy_eater: { gait: 'burden', wide: .46, idle: 'heavy', R: 'low', L: 'swing', atk: 'heave+pommel@.80', atk2: '~butt', cast: 'drink', weight: 2, feel: 'fat', hurts: 'heavy', boss: 1, skirt: 1, rise: 'heave', falls: 'B B2,F F5,S2 S3', own: { flat: .8 } },
}, quick({ v_buoy_harpy: flyer({ like: 'bird', temper: 'mad', speed: 4.6, atk: 'peck', atk2: 'dive', cast: 'shriek' }) }));
export const VOICES = voices({ buoy_oarsman: 'man hollow slow soft water', buoy_harpy: 'bird shrill loud rough wings', buoy_cone: 'man deep slow metal bell', buoy_eater: 'giant wet deep slow breath fire' });
export const ONLY = rule({ beam: { kind: 'dark', of: 'smoke', every: 34, good: [2.6, 1.6, .5], says: ['The beam has gone round. Stay in what light there is', 'The fog is aboard', 'It comes round again'] } }, { says: ['He has put it out. Only his breathing is left', 'It shines out of his mouth'] });
