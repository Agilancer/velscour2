// The Rootmaze, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { maze } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Closing } from './only.js';
export const land = {
  kit: maze, foes: FOES, deeds: DEEDS, voices: VOICES, only: Closing, ...moves,
  // under the ground: what light there is comes out of the roots, white as something that has never seen any; all the rest is wet earth
  mood: mood({ hour: 'under', high: '#dfe6d6', shadow: '#40302c', low: '#24150f', mist: .30, dark: .55, wet: .72, from: 'left' }),
  air: { rootfall: { n: 80, v: [.02, -.16, .02], sway: .3, s: [.010, .024], how: 1, c: [.84, .96, .80], a: .75, add: 1, high: 5 } },          // what trickles out of a ceiling that is growing
  brittle: { v_root_bulbs: ['fungus', 12, .5, .8, { goods: 'dust' }], v_root_basket: ['straw', 11, .45, .8, { mix: 'bone', goods: 'hair' }], v_root_stakes: ['wood', 10, .42, 1.3, { along: 'y', goods: 'nails' }], v_root_pod: ['flesh', 12, .5, 1.25, { along: 'y', mix: 'wood', spill: 'slime' }], v_root_jar: ['clay', 12, .5, .8, { fill: ['worms'] }] },
  litter: 'v_root_bulbs:3 v_root_basket:2 v_root_stakes:1.4 v_root_pod:1.6 v_root_jar:2 t_crate:.4 t_barrel:.4 t_clay_jar:.4',
  song: { root: 38.9, mode: [0, 1, 4, 6, 7, 10], beat: .78, lead: 'lute', often: .32, drone: 'choir', drum: 'x....x..x.', bass: [0, 0, 1, 0] },          // in five: one never knows where it begins
};
