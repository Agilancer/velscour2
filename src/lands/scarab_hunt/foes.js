// Who is about at the court of the Scarab Emperor: a bare draft, three and the beast.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, worm, roller } from '../../anim/quickbeasts.js';
const DUST = { c: [.80, .64, .26], d: [.26, .20, .08] }, CASE = { c: [.30, .95, 1.1], d: [.05, .18, .21], edge: [.6, 2.0, 2.3] };
export const DEEDS = acts({
  chitin_shut: { shape: 'dash', of: 'sand', l: 7, w: .9, v: 12, tell: .95, dmg: .7, knock: 3, ...DUST },
  chitin_horn: { shape: 'line', of: 'bone', l: 6, w: .7, v: 13, tell: 1.05, dmg: .8, knock: 5, ...CASE },
  chitin_cocoon: { shape: 'lob', of: 'maggots', n: 2, r: 1.2, R: 2.4, high: 4, tell: 1.0, dmg: .6, slow: 25 },
  chitin_ball: { shape: 'wall', of: 'mud', w: 5, thick: 1.2, stay: .3, v: 8, far: 11, tell: 1.35, dmg: .95, knock: 6, clip: 'cast', ...DUST },
  chitin_wings: { shape: 'cone', of: 'smoke', r: 8, dur: 1.1, tell: 1.25, dmg: .8, push: 4, clip: 'cast', ...DUST },
  chitin_burrow: { shape: 'spots', of: 'stone', how: 'ring', n: 8, R: 4.2, r: 1.25, gap: .14, tell: 1.25, dmg: .85, quake: .4, clip: 'cast', ...CASE },
});
export const FOES = foes({
  v_chitin_roller: { name: 'Court Roller', role: 'grunt', acts: ['chitin_shut'], voice: 'chitin_roller', blow: .56, r: .6, blood: .8 },
  v_chitin_duke: { name: 'Horn Duke', role: 'bruiser', acts: ['chitin_horn'], voice: 'chitin_duke', blow: .60, r: .65 },
  v_chitin_nurse: { name: 'Grub Nurse', role: 'caster', acts: ['chitin_cocoon'], voice: 'chitin_nurse', blow: .58, r: .7, blood: 1.5 },
  v_chitin_emperor: { name: 'The Scarab Emperor', title: 'The congregation is still in its pews', role: 'guardian', acts: ['chitin_ball', 'chitin_wings', 'chitin_burrow'], stages: [0, 1, 2], r: 1.8, voice: 'chitin_emperor', stands: 21, blow: .78 },
}, DEEDS);
export const moves = people({ v_chitin_duke: { gait: 'march', idle: 'proud', R: 'low', atk: 'hew', atk2: 'headlong', cast: 'headlong', weight: 2, feel: 'iron', hurts: 'heavy' } }, quick({
  v_chitin_roller: roller({ like: 'ball', temper: 'mad', speed: 4.2, atk: 'ram', atk2: 'crush', cast: 'shake' }), v_chitin_nurse: worm({ like: 'leech', temper: 'calm', weight: 1, speed: 2.4, atk: 'strike', atk2: 'crush', cast: 'spit' }), v_chitin_emperor: crawler({ like: 'crab', temper: 'heavy', weight: 1, speed: 3.4, stride: 1.15, heave: 1.5, atk: 'stab', atk2: 'slam', cast: 'cases' }),
}));
export const VOICES = voices({ chitin_roller: 'insect deep dry quick wood', chitin_duke: 'insect deep hollow loud metal', chitin_nurse: 'slime deep wet slow sobbing', chitin_emperor: 'insect deep loud slow hollow bell wings' });
export const ONLY = rule({ hunt: { kind: 'beast', of: 'sand', w: 1.7, ...DUST, says: ['There goes a chapel, and it has six legs', 'A bell rings under the ground', 'It is behind its ball. Out of the way!'] } }, { says: ['The roof opens. Those were its wings', 'It digs, and the floor is no longer one'] });
