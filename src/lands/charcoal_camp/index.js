// The Charcoal Burners' Camp, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { camp } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Smoke } from './only.js';
export const land = {
  kit: camp, foes: FOES, deeds: DEEDS, voices: VOICES, only: Smoke, ...moves,
  // no sky: a lid of smoke with a dirty light in it; no colour anywhere but in the cracks
  mood: mood({ hour: 'under', high: '#d8ccc0', shadow: '#3d3531', low: '#74695f', mist: .95, dark: .22, wet: .05, from: 'behind', more: { mist: 1.45, thick: .20, far: 24, fog: [.112, .100, .094], sat: .96 } }),
  air: { sootfall: { n: 80, v: [.16, -.34, .08], sway: 1.2, s: [.018, .046], how: 3, c: [.40, .37, .35], a: .85, add: 0, high: 8 } },                 // what comes down again of what went up
  brittle: { v_char_sack: ['straw', 10, .40, .8, { mix: 'stone', goods: 'dust' }], v_char_tar: ['wood', 14, .42, .9, { along: 'y', mix: 'iron', goods: 'dust' }], v_char_block: ['wood', 10, .52, 1.06, { along: 'y', mix: 'iron', goods: 'nails' }], v_char_coop: ['wood', 13, .56, .9, { goods: 'hair', fill: ['flies'] }] },
  litter: 'v_char_sack:4 v_char_tar:2.4 v_char_block:1 v_char_coop:1.6 t_barrel:.4 h_firewood:1.4 t_bone_pile:.8 t_crate:.8 h_sacks:.7',
  song: { root: 43.7, mode: [0, 1, 3, 5, 7, 8, 10], beat: .68, lead: 'breath', often: .16, drone: 'engine', drum: 'h...o...h.......', bass: [0, 0, -2, 1] },
};
