// The Green Labyrinth, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { hedge } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Pruning } from './only.js';
export const land = {
  kit: hedge, foes: FOES, deeds: DEEDS, voices: VOICES, only: Pruning, ...moves,
  // noon under glass that nobody has washed: yellow, low, with shadows as long as if it were five
  mood: mood({ hour: 'noon', high: '#fff0b4', shadow: '#4c7464', low: '#4a6040', mist: .22, dark: .02, wet: .15, more: { dir: [-.68, .56, -.32], exp: 1.42 } }),
  air: { hedgeclip: { n: 60, v: [.10, -.35, .06], sway: 1.2, s: [.022, .055], how: 3, c: [.44, .62, .20], a: 1, add: 0, high: 8 } },          // it comes down all the time, very fine, from somewhere they are working
  brittle: { v_hedge_bed: ['straw', 14, .94, 1.2, { mix: 'flesh', goods: 'hair', spill: 'blood', big: true }], v_hedge_pot: ['clay', 13, .42, 1.2, { mix: 'straw', goods: 'resin' }], v_hedge_skep: ['straw', 12, .5, 1.0, { fill: ['flies'], rich: [1, .8, 1.6] }], v_hedge_barrow: ['wood', 13, .8, .7, { mix: 'flesh', fill: ['flies'], spill: 'blood' }], v_hedge_can: ['iron', 9, .45, .6, { spill: 'blood' }], v_hedge_cloche: ['glass', 14, .42, .7, { mix: 'flesh', rich: [.8, .6, 2] }] },
  litter: 'v_hedge_pot:4 v_hedge_skep:1.5 v_hedge_barrow:1.4 v_hedge_can:2 v_hedge_cloche:2.4 v_hedge_bed:.8 h_bench:.8',
  song: { root: 77.8, mode: [0, 2, 4, 6, 7, 9, 11], beat: .38, lead: 'dulcimer', often: .34, drone: 'reed', drum: 'x..o..x.oo..', bass: [0, 2, -5, -3] },
};
