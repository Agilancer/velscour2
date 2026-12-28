// Who still stands on the Salt Flats of Ur: a bare draft, three and the oracle.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js';
const ROSE = { c: [1.1, .72, .72], d: [.34, .16, .20] };
export const DEEDS = acts({
  saline_turn: { shape: 'line', of: 'salt', l: 5.5, w: .7, v: 9, tell: .9, dmg: .75, slow: 30, ...ROSE },
  saline_stab: { shape: 'spot', of: 'water', r: 1.2, tell: .8, dmg: .8, bleed: .3 },
  saline_corner: { shape: 'lob', of: 'ice', n: 2, r: 1.3, R: 2.6, high: 5, tell: 1.0, dmg: .7, plain: true, ...ROSE },
  saline_future: { shape: 'spots', of: 'light', how: 'cross', n: 5, r: 1.3, gap: .22, tell: 1.25, dmg: .85, clip: 'cast', c: [.70, 1.1, 1.2], d: [.12, .28, .34] },
  saline_three: { shape: 'trio', of: 'salt', l: 9, w: .8, fan: 36, v: 10, tell: 1.15, dmg: .85, slow: 30, clip: 'cast', ...ROSE },
  saline_step: { shape: 'ring', of: 'glass', r: 8, v: 5, gaps: 3, wide: 52, tell: 1.3, dmg: .9, clip: 'cast', ...ROSE },
});
export const FOES = foes({
  v_saline_statue: { name: 'Salt Statue', role: 'grunt', acts: ['saline_turn'], voice: 'saline_statue', blow: .56, r: .5 },
  v_saline_wader: { name: 'Rose Wader', role: 'runner', acts: ['saline_stab'], voice: 'saline_wader', blow: .58, r: .5, blood: 1.3 },
  v_saline_cube: { name: 'Cube Head', role: 'caster', acts: ['saline_corner'], voice: 'saline_cube', blow: .58, r: .65 },
  v_saline_ysse: { name: 'Saltmother Ysse, the Pillar Oracle', title: 'She has already told you how this ends', role: 'guardian', acts: ['saline_future', 'saline_three', 'saline_step'], stages: [0, 1, 2], r: 1.05, voice: 'saline_ysse', stands: 18, blow: .76 },
}, DEEDS);
export const moves = people({
  v_saline_statue: { gait: 'puppet', idle: 'slack', R: 'claws', L: 'claws', atk: 'rake', atk2: 'shove', cast: 'throw', weight: 1, feel: 'iron', hurts: 'stiff', rise: 'plank' },
  v_saline_wader: { gait: 'stalk', idle: 'watch', R: 'free', L: 'free', atk: 'headlong', atk2: 'butt', cast: 'headlong', weight: 0, feel: 'lithe', hurts: 'whip' },
  v_saline_cube: { gait: 'stagger', idle: 'heavy', R: 'claws', L: 'claws', atk: 'bash', atk2: 'slam', cast: 'throw', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  v_saline_ysse: { gait: 'totter', idle: 'proud', R: 'staff', L: 'claws', boss: 1, atk: 'sweep', atk2: 'bash', cast: 'raise', weight: 2, feel: 'iron', skirt: 1, hurts: 'stiff', rise: 'plank' },
});
export const VOICES = voices({ saline_statue: 'man dry slow glass', saline_wader: 'bird shrill wet quick', saline_cube: 'giant deep dry stone glass', saline_ysse: 'woman deep slow hollow glass water' });
export const ONLY = rule({ salt: { kind: 'still', of: 'salt', after: 4, dmg: .5, says: ['Keep moving. It is over your ankles'] } }, { says: ['Three pillars. Three futures. One of them makes rings', 'Her pillar breaks. She has to walk'] });
