// The Golden Expanse, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { noon } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: noon, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the sixth hour: straight from above, every shadow short and cobalt
  mood: mood({ hour: 'noon', high: '#fff0c4', shadow: '#4a5a88', low: '#4c4c60', mist: .12, dark: .06, wet: 0, more: { dir: [-.10, .985, -.12], moonK: 3.9, hemi: 1.9 } }),
  air: { noonleaf: { n: 60, v: [.7, -.25, .4], sway: 1.3, s: [.02, .05], how: 3, c: [1.3, .98, .40], a: .9, add: 0, high: 7 } },
  brittle: { v_noon_urn: ['clay', 11, 0.44, 1.08, { goods: 'dust', rich: [1.5, 1.1, .4] }], v_noon_idol: ['stone', 11, 0.34, 0.88, { goods: 'dust' }], v_noon_coffin: ['wood', 12, 0.65, 2.20, { goods: 'dust' }], v_noon_chest: ['wood', 11, 0.45, 0.78, { rich: [1.5, 1.1, .4] }], v_noon_pot: ['clay', 11, 0.45, 0.73, { spill: 'oil' }], v_noon_cairn: ['stone', 11, 0.49, 0.76, { goods: 'dust' }], v_noon_shroud: ['straw', 11, 0.85, 0.38, { goods: 'dust' }], v_noon_arms: ['iron', 10, 0.56, 1.55, { goods: 'nails' }] },
  litter: 'v_noon_urn:2.4 v_noon_idol:1.6 v_noon_coffin:1.2 v_noon_chest:1.4 v_noon_pot:2.2 v_noon_cairn:2 v_noon_shroud:1.6 v_noon_arms:1.6',
  song: { root: 83.6, mode: [0, 2, 4, 7, 11], beat: .86, lead: 'horn', often: .22, drone: 'glow', drum: 'x.......x..x....', bass: [0, 0, 4, -1] },
};
