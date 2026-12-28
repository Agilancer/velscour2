// The Caravan Road, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { trek } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: trek, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the sun stands low, straight ahead, behind dust: whoever comes is an outline first
  mood: mood({ hour: 'dawn', high: '#ffdcae', shadow: '#5f7488', low: '#8fa3b5', mist: .72, dark: .05, wet: 0, more: { dir: [-.56, .52, -.56] } }),
  air: { trekdust: { n: 150, v: [1.6, -.06, .9], sway: .8, s: [.014, .045], how: 3, c: [.82, .76, .66], a: .55, add: 0, high: 6 } },
  brittle: { v_trek_crate: ['wood', 11, 0.41, 0.87, { goods: 'dust' }], v_trek_sack: ['straw', 11, 0.53, 0.77, { goods: 'dust' }], v_trek_jar: ['clay', 11, 0.50, 0.75, { spill: 'wine' }], v_trek_bundle: ['straw', 11, 0.53, 0.48, { goods: 'hair' }], v_trek_basket: ['straw', 11, 0.37, 0.83, { goods: 'dust' }], v_trek_bones: ['bone', 10, 0.49, 0.51, { goods: 'dust' }], v_trek_wheel: ['wood', 11, 0.48, 0.88, { goods: 'nails' }], v_trek_cage: ['wood', 11, 0.33, 0.81, { goods: 'dust' }] },
  litter: 'v_trek_crate:2 v_trek_sack:2.4 v_trek_jar:2 v_trek_bundle:2 v_trek_basket:2 v_trek_bones:2.6 v_trek_wheel:1.6 v_trek_cage:1.2',
  song: { root: 74.5, mode: [0, 2, 3, 7, 9], beat: .56, lead: 'icicles', often: .30, drone: 'wind', drum: 'x...o...x...o...', bass: [0, 0, -5, -3] },
};
