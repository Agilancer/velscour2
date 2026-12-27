// Crowfield, everything of it: fetched when somebody goes there (lands/bring.js).
import { crowfield } from './kit.js'; import { FIELD } from './foes.js'; import { FIELD_WHO, FIELD_DIE, FIELD_IS, FIELD_FALLS, FIELD_OWN, FIELD_BEASTS } from './motion.js'; import { fieldStrikes } from './deeds.js'; import { Crowfield } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: crowfield, foes: FIELD, who: FIELD_WHO, die: FIELD_DIE, is: FIELD_IS, falls: FIELD_FALLS, own: FIELD_OWN, beasts: FIELD_BEASTS, deeds: fieldStrikes, only: Crowfield, voices,
  // a harvest moon, the colour of a cut, low behind the corn: everything is an edge of red with teal dark in front of it, and only what burns is yellow
  mood: { moon: '#ff7a56', moonK: 6.4, dir: [-.72, .50, -.34], sky: '#7898b4', ground: '#4c3a30', hemi: 2.9, env: 1.15, fog: [.088, .022, .024], low: [.105, .028, .022], mist: 1.5, thick: .10, deep: .06, far: 36, exp: 1.6, back: '#160406', wet: .1, tint: [1.06, .98, .92], shade: [.88, .97, 1.14], sat: 1.04, con: 1.10, rim: [.42, .15, .10] },
  air: { cinderchaff: { n: 230, v: [-1.5, .22, 2.1], sway: 1.1, s: [.016, .046], how: 3, c: [.86, .46, .20], a: 1, add: 0, high: 8 } },          // straw and what is left of straw, going where the wind takes the fire (live/crowfield.js)
  // ---- what breaks here, and what lies about (data/brittle.js)
  brittle: {
  v_creel: ['straw', 10, .50, .90, { fill: ['rats'] }], v_stook: ['straw', 13, .72, 1.8, { along: 'y', fill: ['rats'] }], v_turnip: ['wood', 11, .36, 2.4, { along: 'y', mix: 'wax', goods: 'wax' }], v_corndolly: ['straw', 14, .75, 3.3, { along: 'y', goods: 'hair', rich: [1, .8, 1.6] }], v_winnow: ['wood', 15, 1.3, 1.1, { mix: 'straw', goods: 'nails' }], v_scare_m: ['straw', 12, 1.15, 2, { along: 'y', mix: 'wood', fill: ['bones'] }], v_scare_f: ['straw', 12, 1.15, 2, { along: 'y', mix: 'wood', fill: ['flies'] }],
  },
  litter: 'v_stook:3 v_creel:3 h_sacks:3 h_hay_bale:2 t_barrel:2.4 t_crate:2 t_clay_jar:2 v_turnip:1.2 h_firewood:1 t_bone_pile:1.4 v_corndolly:.5 v_winnow:.4',
};
