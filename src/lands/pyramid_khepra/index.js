// The Great Pyramid of Khepra, a bare draft: fetched when somebody goes down there (lands/bring.js).
import { mood } from '../quickkit.js'; import { khep } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: khep, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // black halls: one ray comes down the shaft, and the mirrors hand it on
  mood: mood({ hour: 'inside', high: '#ffdc98', shadow: '#24505c', low: '#4c3418', mist: .10, dark: .62, wet: .08, from: 'right' }),
  air: { khepdust: { n: 80, v: [.05, -.10, .04], sway: .6, s: [.010, .028], how: 1, c: [1.3, .95, .46], a: .7, add: 1, high: 5 } },
  brittle: { v_khep_canopic: ['clay', 12, 0.38, 0.94, { spill: 'blood', rich: [.5, 1.3, 1.5] }], v_khep_coffin: ['wood', 12, 0.59, 2.22, { goods: 'dust' }], v_khep_jar: ['clay', 11, 0.47, 0.85, { goods: 'resin' }], v_khep_chest: ['wood', 11, 0.45, 0.78, { rich: [1.5, 1.1, .4] }], v_khep_shroud: ['straw', 11, 0.85, 0.37, { goods: 'dust' }], v_khep_idol: ['stone', 11, 0.34, 0.97, { goods: 'dust' }], v_khep_basket: ['straw', 11, 0.37, 0.86, { goods: 'dust' }], v_khep_scrolls: ['paper', 11, 0.53, 0.48, { goods: 'hair' }] },
  litter: 'v_khep_canopic:2.4 v_khep_coffin:1.4 v_khep_jar:2.2 v_khep_chest:1.4 v_khep_shroud:1.6 v_khep_idol:1.4 v_khep_basket:1.8 v_khep_scrolls:1.8',
  song: { root: 41.8, mode: [0, 1, 4, 5, 8, 10], beat: .74, lead: 'lyre', often: .28, drone: 'choir', drum: 'x.....x...o.....', bass: [0, 0, 1, -4] },
};
