// Who is about on the Drowned Precipice: a bare draft, three and the castellan.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, worm } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  ledge_grasp: { shape: 'line', of: 'water', l: 5.5, w: .6, tell: .85, dmg: .8, slow: 25 },
  ledge_lash: { shape: 'cone', of: 'brine', r: 3.4, tell: .9, dmg: .8 },
  ledge_leap: { shape: 'leap', of: 'ice', r: 1.4, l: 6, high: 2.4, tell: .9, dmg: .85, plain: true, c: [.90, .56, .48], d: [.30, .14, .12] },
  ledge_anchor: { shape: 'hook', of: 'iron', l: 9, w: .9, tell: 1.15, dmg: 1.0, clip: 'cast' },
  ledge_sluice: { shape: 'ring', of: 'water', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.25, dmg: .9, clip: 'cast' },
  ledge_tower: { shape: 'rain', of: 'stone', n: 8, r: 1.1, R: 6, gap: .18, tell: 1.15, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_ledge_faller: { name: 'Waterfall Dead', role: 'grunt', acts: ['ledge_grasp'], voice: 'ledge_faller', blow: .56 },
  v_ledge_eel: { name: 'Cling Eel', role: 'ambusher', acts: ['ledge_lash'], voice: 'ledge_eel', blow: .56, r: .5 },
  v_ledge_salmon: { name: 'Salmon Pilgrim', role: 'bruiser', acts: ['ledge_leap'], voice: 'ledge_salmon', blow: .56, r: .55 },
  v_ledge_castellan: { name: 'The Drowned Castellan', title: 'He holds the gate. The gate holds nothing', role: 'guardian', acts: ['ledge_anchor', 'ledge_sluice', 'ledge_tower'], stages: [0, 1, 2], r: 1.0, voice: 'ledge_castellan', stands: 19, blow: .74 },
}, DEEDS);
export const moves = people({
  v_ledge_faller: { gait: 'lurch', idle: 'sway', R: 'free', L: 'free', atk: 'claw', atk2: 'rake', cast: 'throw', weight: 1, feel: 'lax', hurts: 'whip', rise: 'claw' },
  v_ledge_salmon: { gait: 'wade', idle: 'lean', R: 'staff', atk: 'thrust', atk2: 'sweep', cast: 'summon', weight: 1, feel: 'heavy', hurts: 'heavy' },
  v_ledge_castellan: { gait: 'march', idle: 'heavy', R: 'anchor', boss: 1, atk: 'hew', atk2: 'sweep', cast: 'raise', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'heave' },
}, quick({ v_ledge_eel: worm({ like: 'eel', up: true, temper: 'mad', atk: 'bite', atk2: 'lash', cast: 'spore' }) }));
export const VOICES = voices({ ledge_faller: 'man wet high slow water', ledge_eel: 'snake wet deep water', ledge_salmon: 'fish deep rough bell', ledge_castellan: 'giant deep loud hollow chain water' });
export const ONLY = rule({ slab: { kind: 'fall', of: 'stone', every: 32, first: .5, n: 5, r: 1.2, foes: 1, says: ['Something has come over the edge', 'It is coming down', ''] } }, { says: ['He has opened his sluices', 'He lets go of the chain'] });
