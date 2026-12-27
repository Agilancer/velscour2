// The Black Wood, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { wood } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Listening } from './only.js';
export const land = {
  kit: wood, foes: FOES, deeds: DEEDS, voices: VOICES, only: Listening, ...moves,
  // a moon somewhere above the tops: what comes through is hard and pale, what is left between is the green of a bottle
  mood: mood({ hour: 'under', high: '#cfdcc4', shadow: '#2a3d34', low: '#22332c', mist: .75, dark: .30, wet: .35, from: 'left' }),
  air: { foxleaf: { n: 70, v: [.22, -.55, .10], sway: 1.5, s: [.030, .075], how: 3, c: [.52, .16, .055], a: 1, add: 0, high: 9 } },          // one leaf at a time, and it takes its time
  brittle: { v_wood_cord: ['wood', 14, .78, .8, { fill: ['rats'] }], v_wood_creel: ['straw', 10, .46, .6, { mix: 'fungus', goods: 'dust' }], v_wood_block: ['wood', 11, .52, .9, { along: 'y', mix: 'iron', goods: 'nails' }], v_wood_owlbox: ['wood', 12, .42, 1.7, { along: 'y', goods: 'hair', rich: [1.4, 1, 1.6] }], v_wood_toads: ['fungus', 12, .52, .6, { fill: ['flies'] }] },
  litter: 'v_wood_cord:3 v_wood_creel:3 v_wood_block:2 v_wood_owlbox:1.4 v_wood_toads:3 t_barrel:.7 h_firewood:.8 t_bone_pile:.6',
  song: { root: 49.0, mode: [0, 2, 3, 5, 7, 8, 11], beat: .72, lead: 'slats', often: .22, drone: 'wind', drum: 'x.....o.........', bass: [0, 0, -4, -5] },
};
