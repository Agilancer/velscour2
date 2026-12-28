// The Alchemists' Cellars, everything of it: fetched when somebody goes down there (lands/bring.js).
import { mood } from '../quickkit.js'; import { retort } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Liquids } from './only.js';
const GLASS = (more) => ['glass', 15, .48, 1.04, { goods: 'glass', ...more }];
export const land = {
  kit: retort, foes: FOES, deeds: DEEDS, voices: VOICES, only: Liquids, ...moves,
  // spirit behind blue glass: what is lit is white and a little cold, what is not has the blue of the glass; nothing here is brown but one of the liquids
  mood: mood({ hour: 'inside', high: '#eef3ff', shadow: '#4a5d8e', low: '#2c3f74', mist: .22, dark: .10, wet: .5, from: 'left' }),
  air: { spiritmote: { n: 70, v: [.03, .14, .02], sway: .4, s: [.008, .020], how: 2, c: [.5, 1.1, 3.0], a: .7, add: 1, high: 4.2 } },          // what rises from the burners and does not go out at once
  brittle: { v_retort_blue: GLASS({ spill: 'water' }), v_retort_brown: GLASS({ spill: 'oil' }), v_retort_clear: GLASS({ spill: 'water' }), v_retort_crate: ['wood', 14, .52, .9, { goods: 'glass' }], v_retort_rack: ['glass', 16, .50, 1.12, { mix: 'wood', spill: 'potion', rich: [.8, 1, 1.5] }], v_retort_mortar: ['iron', 10, .42, .83, { fill: ['ash'], goods: 'dust' }] },
  litter: 'v_retort_blue:2 v_retort_brown:1.8 v_retort_clear:1.8 v_retort_crate:1.6 v_retort_rack:2 v_retort_mortar:1.4 t_clay_jar:.6 h_potion_shelf:.4 t_book_heap:.8',
  song: { root: 89.9, mode: [0, 2, 3, 6, 7, 9, 10], beat: .74, lead: 'glass', often: .22, drone: 'engine', drum: 'x.....o...x.....', bass: [0, 0, 6, 3] },          // somebody blows across the bottles; the pump keeps time
};
