// Witchlight Hollow, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { hollow } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { PrettyLights } from './only.js';
export const land = {
  kit: hollow, foes: FOES, deeds: DEEDS, voices: VOICES, only: PrettyLights, ...moves,
  // an evening the colour of a bruise that is healing; every light in it is blue, and one is not
  mood: mood({ hour: 'dusk', high: '#c9b4f0', shadow: '#3a2c66', low: '#6a5a96', mist: .7, dark: .12, wet: .7, from: 'left', more: { tint: [1.0, .96, 1.06] } }),
  air: { gnats: { n: 46, v: [.05, .03, .04], sway: 1.2, s: [.020, .050], how: 2, c: [.35, .75, 1.6], a: .9, add: 1, high: 3.2 } },          // small ones, that have not learnt to lead yet
  brittle: { v_wisp_bottles: ['glass', 10, .4, 1.14, { goods: 'dust' }], v_wisp_basket: ['straw', 10, .45, .55, { mix: 'wood' }], v_wisp_spawn: ['glass', 9, .5, .5, { rich: [.7, .9, 1.6] }], v_wisp_dolls: ['straw', 12, .5, 1.05, { rich: [1.5, .9, 1.3] }], v_wisp_shoes: ['straw', 7, .35, .35, { rich: [1.2, .9, .8] }] },
  litter: 'v_wisp_bottles:2.4 v_wisp_basket:1.4 v_wisp_spawn:2.2 v_wisp_dolls:2.6 v_wisp_shoes:2.8 t_crate:.4 t_barrel:.5 h_sacks:.6',
  song: { root: 92.5, mode: [0, 1, 4, 6, 7, 9, 11], beat: .38, lead: 'box', often: .34, drone: 'wind', drum: 'x..o..x..o..x..o', bass: [0, 6, 0, -5] },          // a music box somebody has wound too far; it goes in three, and it limps
};
