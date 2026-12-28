// Who lies in the Flooded Crypts and will not: a bare draft, three and the gaoler.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, blob } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  cistern_salt: { shape: 'pool', of: 'salt', r: 1.7, stay: 4, tell: .9, dmg: .7, slow: 35, c: [.94, .70, .74], d: [.34, .18, .24] },
  cistern_eels: { shape: 'trio', of: 'brine', l: 6, w: .55, fan: 26, tell: .85, dmg: .8 },
  cistern_breath: { shape: 'suck', of: 'void', r: 3.4, dur: 1.6, pull: 2, tell: 1.1, dmg: .8 },
  cistern_hook: { shape: 'hook', of: 'iron', l: 9, w: .9, tell: 1.15, dmg: 1.0, clip: 'cast' },
  cistern_ceiling: { shape: 'rain', of: 'brine', n: 9, r: 1.15, R: 6, gap: .16, tell: 1.15, dmg: .9, clip: 'cast' },
  cistern_turn: { shape: 'ring', of: 'ink', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_cistern_attendant: { name: 'Brine Attendant', role: 'heavy', acts: ['cistern_salt'], voice: 'cistern_attendant', blow: .62, r: .65 },
  v_cistern_confessor: { name: 'Eel-Rib Confessor', role: 'grunt', acts: ['cistern_eels'], voice: 'cistern_confessor', blow: .66 },
  v_cistern_lung: { name: 'Cistern-Lung Watcher', role: 'caster', acts: ['cistern_breath'], voice: 'cistern_lung', blow: .66, r: .65, blood: 1.4 },
  v_cistern_gaoler: { name: 'Gaoler of the Upside-Down Cistern', title: 'All his prisoners have fallen up', role: 'guardian', acts: ['cistern_hook', 'cistern_ceiling', 'cistern_turn'], stages: [0, 1, 2], r: 1.0, voice: 'cistern_gaoler', stands: 19, blow: .76 },
}, DEEDS);
export const moves = people({
  v_cistern_attendant: { gait: 'burden', idle: 'heavy', R: 'low', L: 'claws', atk: 'bash', atk2: 'shove', cast: 'throw', weight: 2, feel: 'fat', skirt: 1, hurts: 'load', rise: 'heave' },
  v_cistern_confessor: { gait: 'glide', idle: 'pray', R: 'candle', atk: 'stab', atk2: 'backhand', cast: 'spread', weight: 1, feel: 'ghost', skirt: 1, hurts: 'stiff', rise: 'plank' },
  v_cistern_gaoler: { gait: 'lurch', idle: 'heavy', R: 'hook', boss: 1, atk: 'sweep', atk2: 'hew', cast: 'raise', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
}, quick({ v_cistern_lung: blob({ like: 'slime', temper: 'calm', atk: 'slap', atk2: 'fall', cast: 'burst' }) }));
export const VOICES = voices({ cistern_attendant: 'man deep wet slow bell', cistern_confessor: 'ghost dry low slow bone water', cistern_lung: 'slime deep hollow slow breath', cistern_gaoler: 'giant deep hollow slow chain bell' });
export const ONLY = rule({ up: { kind: 'dead', of: 'brine', does: 'burst', odds: .3, says: ['What dies here falls up', '', ''] } }, { says: ['He looks at the ceiling', 'He turns the cistern over'] });
