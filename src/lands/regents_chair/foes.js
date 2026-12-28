// The court of the Regent, still bowing: a bare draft, three and he himself.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  chair_bow: { shape: 'dash', of: 'cloth', l: 6.5, w: .9, v: 10, tell: .9, dmg: .8, knock: 3 },
  chair_ankles: { shape: 'leap', of: 'teeth', r: 1.1, l: 4.5, high: .8, tell: .8, dmg: .7 },
  chair_course: { shape: 'lob', of: 'acid', n: 2, r: 1.3, R: 3, tell: .9, dmg: .75, c: [.80, .62, .20], d: [.26, .18, .05] },
  chair_beckon: { shape: 'cross', of: 'coins', l: 9, w: .9, n: 1, tell: 1.15, dmg: 1.0, clip: 'cast' },
  chair_sunset: { shape: 'ring', of: 'water', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast' },
  chair_evening: { shape: 'rain', of: 'brine', n: 9, r: 1.15, R: 6, gap: .16, tell: 1.15, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_chair_bower: { name: 'Bower', role: 'grunt', acts: ['chair_bow'], voice: 'chair_bower', blow: .55 },
  v_chair_stool: { name: 'Footstool', role: 'swarm', acts: ['chair_ankles'], voice: 'chair_stool', blow: .55, r: .5 },
  v_chair_taster: { name: 'The Taster', role: 'heavy', acts: ['chair_course'], voice: 'chair_taster', blow: .54, r: .7, blood: 1.4 },
  v_chair_regent: { name: 'The Drowned Regent in His Chair', title: 'He ruled for one afternoon, and it is still going on', role: 'guardian', acts: ['chair_beckon', 'chair_sunset', 'chair_evening'], stages: [0, 1, 2], r: 1.0, voice: 'chair_regent', stands: 18, blow: .74 },
}, DEEDS);
export const moves = people({
  v_chair_bower: { gait: 'scuttle', idle: 'weary', R: 'knife', atk: 'stab', atk2: 'headlong', cast: 'push', weight: 0, feel: 'loose', hurts: 'light', rise: 'claw' },
  v_chair_taster: { gait: 'wade', idle: 'heavy', R: 'low', L: 'claws', atk: 'slam', atk2: 'shove', cast: 'throw', weight: 2, feel: 'fat', hurts: 'load', rise: 'heave' },
  v_chair_regent: { gait: 'stride', idle: 'proud', R: 'sword', boss: 1, atk: 'hew', atk2: 'sweep', cast: 'raise', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'throne' },
}, quick({ v_chair_stool: crawler({ like: 'table', temper: 'twitchy', speed: 4, atk: 'bite', atk2: 'slam', cast: 'flail' }) }));
export const VOICES = voices({ chair_bower: 'man high clean quick breath', chair_stool: 'man low hollow quick wood teeth', chair_taster: 'man deep wet slow glass', chair_regent: 'man low old slow loud water' });
export const ONLY = rule({ afternoon: { kind: 'spring', of: 'light', does: 'heal', n: 3, says: ['The sun is out there. It is still that afternoon', 'You may get your breath back', 'The afternoon moves on'] } }, { says: ['The chair gets up', 'It is evening'] });
