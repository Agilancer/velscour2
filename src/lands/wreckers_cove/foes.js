// Who lives in Wreckers' Cove on other people's mistakes: a bare draft, three and the one who lights the lamps.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  cove_roll: { shape: 'dash', of: 'wood', l: 7, w: 1.1, v: 9, tell: 1.0, dmg: .85, knock: 5 },
  cove_wheel: { shape: 'cone', of: 'brine', r: 3.4, tell: .95, dmg: .8, slow: 20 },
  cove_cling: { shape: 'spot', of: 'teeth', r: 1.2, tell: .8, dmg: .6, slow: 30 },
  cove_white: { shape: 'suck', of: 'light', r: 4.2, dur: 1.3, pull: 5, tell: 1.1, dmg: .9, clip: 'cast' },
  cove_bow: { shape: 'wall', of: 'wood', w: 6, thick: .9, stay: 4, tell: 1.25, dmg: .95, clip: 'cast' },
  cove_mines: { shape: 'lob', of: 'iron', n: 5, r: 1.4, R: 4.5, high: 2.4, tell: 1.1, dmg: .85, clip: 'cast' },
});
export const FOES = foes({
  v_cove_limpets: { name: 'Limpet Skull', role: 'swarm', acts: ['cove_cling'], voice: 'cove_limpets', blow: .54, r: .45 },
  v_cove_lured: { name: 'Lured Sailor', role: 'grunt', acts: ['cove_wheel'], voice: 'cove_lured', blow: .58, r: .55 },
  v_cove_crab: { name: 'Crab Man', role: 'heavy', acts: ['cove_roll'], voice: 'cove_crab', blow: .60, r: .85 },
  v_cove_liar: { name: 'The Lamp-Liar', title: 'It is quite safe. Come closer', role: 'guardian', acts: ['cove_white', 'cove_bow', 'cove_mines'], stages: [0, 1, 2], r: 1.0, voice: 'cove_liar', stands: 18, blow: .74 },
}, DEEDS);
export const moves = people({
  v_cove_lured: { gait: 'wade', idle: 'lean', R: 'lantern', L: 'wheel', atk: '~bash', atk2: 'claw', cast: 'whirl', weight: 1, feel: 'lax', hurts: 'heavy', rise: 'heave' },
  v_cove_liar: { gait: 'stalk', idle: 'watch', R: 'anchor', L: 'lamp', atk: 'flick+drive@.86', atk2: 'uplift+pommel@.61', cast: 'kneel+uplift@.98', weight: 2, feel: 'heavy', hurts: 'heavy', boss: 1, skirt: 1, rise: 'heave', falls: 'B2 S,F F2,S2 S', own: { flat: .5 }, hangs: [[['hnglamp1', 'hnglamp2'], [0, -.40, 0], { drag: 7, stiff: .6, grav: 16, wind: .05, max: 50 }]] },
}, quick({ v_cove_limpets: crawler({ like: 'spider', temper: 'twitchy', speed: 4, atk: 'bite', atk2: 'pounce', cast: 'drum' }), v_cove_crab: crawler({ like: 'crab', temper: 'heavy', weight: 1, speed: 3, atk: 'slam', atk2: 'sweep', cast: 'drum' }) }));
export const VOICES = voices({ cove_limpets: 'insect high dry quick bone', cove_lured: 'man wet low slow sobbing', cove_crab: 'stone deep hollow slow wood', cove_liar: 'man deep old soft glass water' });
export const ONLY = rule({ lamps: { kind: 'nest', of: 'brine', c: [.88, .88, .26], edge: [1.4, 1.35, .3], by: ['v_cove_false'], calls: 'v_cove_lured', every: 9, most: 2, body: 'flame', size: .55, n: 5, gives: .08, says: ['A ship has seen that lamp. She has struck', 'That one is out'] } }, { says: ['Green glass. Somebody out there turns his wheel', 'He breaks his own light. Mind what floats'] });
