// The Bandit Stockade, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { tom } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Alarm } from './only.js';
export const land = {
  kit: tom, foes: FOES, deeds: DEEDS, voices: VOICES, only: Alarm, ...moves,
  // the last of the sun, low and through smoke, on wood that was still a tree in spring: everything that was cut is yellow, everything behind it has the colour of a bruise
  mood: mood({ hour: 'dusk', high: '#ffbf7c', shadow: '#4a4a62', low: '#2a2018', mist: .42, dark: .30, wet: .4, from: 'left' }),
  air: { sparks: { n: 40, v: [.30, .55, -.12], sway: 1.1, s: [.018, .042], how: 1, c: [1.5, .62, .16], a: .8, add: 1, high: 6 } },          // there is always something burning here
  brittle: { v_tom_keg: ['wood', 14, .44, .8, { along: 'y', mix: 'iron', spill: 'tar', goods: 'dust' }], v_tom_crate: ['wood', 13, .5, .7, { goods: 'nails', rich: [1.4, 1.2, 1] }], v_tom_sack: ['straw', 11, .42, .6, { goods: 'dust', fill: ['rats'] }], v_tom_arms: ['wood', 12, .5, 1.3, { along: 'y', mix: 'iron', goods: 'nails' }], v_tom_logs: ['wood', 14, .46, .6, { along: 'x', fill: ['rats'] }] },
  litter: 'v_tom_crate:3 v_tom_sack:2.4 v_tom_arms:2 v_tom_logs:1.6 v_tom_keg:1 t_barrel:.6 h_firewood:.9 t_bone_pile:.8 h_grindstone:.4',
  song: { root: 82.4, mode: [0, 2, 3, 5, 7, 9, 10], beat: .52, lead: 'jaw', often: .46, drone: 'reed', drum: 'x.o.x.oox.o.xoo.', bass: [0, 0, 5, 3] },
};
