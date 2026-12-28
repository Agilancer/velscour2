// Who still works at the Ten Floodgates: a bare draft, three and the cradle.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  sluice_rod: { shape: 'pool', of: 'water', r: 1.7, stay: 3.5, tell: .9, dmg: .75, slow: 35 },
  sluice_circle: { shape: 'round', of: 'bronze', r: 3.2, hole: 1.2, tell: 1.05, dmg: .9, plain: true },
  sluice_dam: { shape: 'wall', of: 'wood', w: 5, thick: .8, stay: 3.5, tell: .95, dmg: .8, knock: 4 },
  sluice_gates: { shape: 'trio', of: 'water', l: 9, w: .9, fan: 30, tell: 1.15, dmg: 1.0, clip: 'cast' },
  sluice_rock: { shape: 'ring', of: 'brine', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast' },
  sluice_rivets: { shape: 'spots', of: 'metal', how: 'chase', n: 6, r: 1.1, gap: .3, tell: 1.1, dmg: .85, clip: 'cast' },
});
export const FOES = foes({
  v_sluice_warden: { name: 'Gate Warden', role: 'grunt', acts: ['sluice_rod'], voice: 'sluice_warden', blow: .56 },
  v_sluice_engineer: { name: 'Drowned Engineer', role: 'bruiser', acts: ['sluice_circle'], voice: 'sluice_engineer', blow: .56, r: .6 },
  v_sluice_beaver: { name: 'Dam Beaver', role: 'heavy', acts: ['sluice_dam'], voice: 'sluice_beaver', blow: .54, r: .85 },
  v_sluice_cradle: { name: 'The Cradle of Ten Floodgates', title: 'He was told to hold it for a moment', role: 'guardian', acts: ['sluice_gates', 'sluice_rock', 'sluice_rivets'], stages: [0, 1, 2], r: 1.1, voice: 'sluice_cradle', stands: 19, blow: .76 },
}, DEEDS);
export const moves = people({
  v_sluice_warden: { gait: 'march', idle: 'proud', R: 'staff', atk: 'thrust', atk2: 'sweep', cast: 'raise', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank' },
  v_sluice_engineer: { gait: 'limp', idle: 'lean', R: 'maul', atk: 'hew', atk2: 'sweep', cast: 'spread', weight: 1, feel: 'loose', hurts: 'heavy', rise: 'heave' },
  v_sluice_cradle: { gait: 'lurch', idle: 'heavy', arms2: 1, boss: 1, R: 'claws', L: 'claws', atk: 'bash', atk2: 'slam', cast: 'spread', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
}, quick({ v_sluice_beaver: quad({ like: 'rat', temper: 'heavy', atk: 'bite', atk2: 'whip', cast: 'stamp' }) }));
export const VOICES = voices({ sluice_warden: 'man low clean slow metal', sluice_engineer: 'man rough wet metal water', sluice_beaver: 'boar deep rough wood teeth', sluice_cradle: 'giant deep loud wet metal water' });
export const ONLY = rule({ gate: { kind: 'tide', of: 'water', every: 38, first: .5, foes: 1, says: ['A gate has opened. Not the right one', 'The water is here', 'It runs off'] } }, { says: ['He rocks the basin', 'All ten are open'] });
