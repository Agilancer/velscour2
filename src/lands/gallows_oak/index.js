// The Gallows Oak, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { oak } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { FourHundredRopes } from './only.js';
export const land = {
  kit: oak, foes: FOES, deeds: DEEDS, voices: VOICES, only: FourHundredRopes, ...moves,
  // the hour before it, and it has been that hour for a long time: a band of straw-pale light low behind the tree, and everything that stands before it blue as a bruise
  mood: mood({ hour: 'dawn', high: '#ffdba6', shadow: '#40587e', low: '#56607a', mist: .5, dark: .0, wet: .2, from: 'behind', more: { dir: [-.66, .40, -.62], tint: [1.03, 1.0, .98] } }),
  air: { chaff: { n: 60, v: [.55, -.16, .30], sway: .8, s: [.018, .045], how: 3, c: [.62, .54, .36], a: .9, add: 0, high: 6 } },          // what the hemp loses, all of it going the same way
  brittle: { v_oak_stook: ['straw', 12, .5, 1.48, { goods: 'dust' }], v_oak_coffin: ['wood', 12, .8, .5, { along: 'z', goods: 'nails', rich: [1.2, 1.2, 1] }], v_oak_basket: ['straw', 10, .46, .6, { mix: 'bone' }], v_oak_coil: ['straw', 9, .5, .5, { goods: 'dust' }], v_oak_shoes: ['straw', 6, .3, .3, { rich: [1.8, .6, 1.2] }] },
  litter: 'v_oak_stook:3 v_oak_coffin:1.4 v_oak_basket:1.6 v_oak_coil:2.4 v_oak_shoes:2.4 t_crate:.6 t_barrel:.6 h_sacks:.8',
  song: { root: 51.9, mode: [0, 1, 3, 5, 7, 8, 10], beat: .92, lead: 'whistle', often: .20, drone: 'wires', drum: 'x...........o...', bass: [0, 0, -2, -7] },          // the hangman whistles at his work; the ropes hum
};
