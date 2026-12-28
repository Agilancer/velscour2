// Who is about in the Red Erg: a bare draft, three and the king.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler } from '../../anim/quickbeasts.js';
const RUST = { c: [.90, .34, .20], d: [.24, .06, .05] };
export const DEEDS = acts({
  erg_pin: { shape: 'spot', of: 'shadow', r: 1.3, tell: .85, dmg: .8, slow: 50 },
  erg_lie: { shape: 'dash', of: 'wood', l: 6, w: .9, v: 12, tell: .85, dmg: .7, knock: 4, ...RUST },
  erg_call: { shape: 'lob', of: 'iron', n: 3, r: 1.2, R: 3, high: 6, tell: 1.05, dmg: .55, ...RUST },
  erg_sting: { shape: 'spots', of: 'nails', how: 'chase', n: 4, gap: .38, r: 1.2, tell: .95, dmg: .8, bleed: .4, clip: 'atk' },
  erg_shear: { shape: 'cone', of: 'bone', r: 5.5, deg: 90, tell: 1.15, dmg: 1.05, knock: 5, clip: 'cast', ...RUST },
  erg_down: { shape: 'ring', of: 'void', r: 8.5, v: 5.5, gaps: 3, wide: 50, tell: 1.35, dmg: .95, clip: 'cast', edge: [1.8, .5, .3] },
});
export const FOES = foes({
  v_erg_trenchman: { name: 'Trench Dead', role: 'grunt', acts: ['erg_lie'], voice: 'erg_trenchman', blow: .42, r: .55, blood: 1.2 },
  v_erg_rider: { name: 'Scorpion Rider', role: 'runner', acts: ['erg_pin'], voice: 'erg_rider', blow: .46, r: .75 },
  v_erg_lookout: { name: 'Long Lookout', role: 'caster', acts: ['erg_call'], voice: 'erg_lookout', blow: .48, r: .5 },
  v_erg_king: { name: 'The Scorpion King', title: 'He sat on it. That was a long time ago', role: 'guardian', acts: ['erg_sting', 'erg_shear', 'erg_down'], stages: [0, 1, 2], r: 1.7, voice: 'erg_king', stands: 17.3, blow: .8 },
}, DEEDS);
export const moves = people({
  v_erg_trenchman: { gait: 'scuttle', idle: 'crouch', R: 'low', atk: 'chop', atk2: 'stab', cast: 'headlong', weight: 1, feel: 'loose', hurts: 'light', skirt: 1 },
  v_erg_lookout: { gait: 'stalk', idle: 'watch', R: 'low', atk: 'thrust', atk2: 'bash', cast: 'raise', weight: 0, feel: 'lithe', hurts: 'whip', skirt: 1 },
}, quick({ v_erg_rider: crawler({ like: 'spider', temper: 'mad', speed: 4.4, atk: 'stab', atk2: 'sweep', cast: 'flail' }), v_erg_king: crawler({ like: 'spider', temper: 'heavy', weight: 1, speed: 3.4, atk: 'stab', atk2: 'sweep', cast: 'drum' }) }));
export const VOICES = voices({ erg_trenchman: 'man rough dry quick breath', erg_rider: 'insect rough quick chain', erg_lookout: 'crone shrill hollow', erg_king: 'insect deep loud slow metal chain' });
export const ONLY = rule({ salvo: { kind: 'fall', of: 'iron', every: 32, n: 6, dmg: .4, says: ['They are firing again', '', ''], c: [.90, .34, .20], d: [.24, .06, .05] } }, { says: ['It has eaten him. He is the sting now', 'The sun goes down by a finger'] });
