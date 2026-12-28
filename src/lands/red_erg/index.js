// The Red Erg, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { erg } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: erg, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the eighth hour: the sun sits on the ground, all shadows lie to one side and far
  mood: mood({ hour: 'dusk', high: '#ffae80', shadow: '#5c4450', low: '#7a3c30', mist: .34, dark: .04, wet: 0, more: { dir: [-.88, .36, -.30], moonK: 4.9, hemi: 2.4, exp: 1.55, sat: .88 } }),
  air: { ergash: { n: 110, v: [1.1, -.12, .5], sway: .7, s: [.012, .034], how: 3, c: [.62, .18, .12], a: .8, add: 0, high: 6 } },
  brittle: { v_erg_crate: ['wood', 11, 0.44, 0.61, { goods: 'nails' }], v_erg_barrel: ['wood', 11, 0.48, 0.62, { spill: 'oil' }], v_erg_sack: ['straw', 11, 0.67, 0.77, { goods: 'dust' }], v_erg_arms: ['iron', 10, 0.56, 1.55, { goods: 'nails' }], v_erg_wreck: ['wood', 11, 0.48, 0.88, { goods: 'nails' }], v_erg_grave: ['stone', 11, 0.58, 0.75, { goods: 'dust' }], v_erg_bones: ['bone', 10, 0.69, 0.51, { goods: 'dust' }], v_erg_bucket: ['wood', 11, 0.36, 1.16, { spill: 'blood' }] },
  litter: 'v_erg_crate:2 v_erg_barrel:1.8 v_erg_sack:2.4 v_erg_arms:2.2 v_erg_wreck:1.4 v_erg_grave:1.6 v_erg_bones:2.4 v_erg_bucket:1.6',
  song: { root: 46.9, mode: [0, 1, 3, 6, 7], beat: .42, lead: 'kettle', often: .24, drone: 'reed', drum: 'x.x...x.xx....o.', bass: [0, 0, 1, -2] },
};
