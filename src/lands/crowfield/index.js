// Crowfield, everything of it: fetched when somebody goes there (lands/bring.js).
import { crowfield } from './kit.js'; import { FIELD } from './foes.js'; import { FIELD_WHO, FIELD_DIE, FIELD_IS, FIELD_FALLS, FIELD_OWN, FIELD_BEASTS } from './motion.js'; import { fieldStrikes } from './deeds.js'; import { Crowfield } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: crowfield, foes: FIELD, who: FIELD_WHO, die: FIELD_DIE, is: FIELD_IS, falls: FIELD_FALLS, own: FIELD_OWN, beasts: FIELD_BEASTS, deeds: fieldStrikes, only: Crowfield, voices,
  // a harvest moon, low behind the corn, and its light is the colour of straw: a blue sky over yellow stubble makes a lawn of it, so the sky here is grey. Shadows stay slate. Red is left to what is spilt, to what warns, and to the mist far out where the moon stands
  mood: { moon: '#ffb488', moonK: 4.7, dir: [-.72, .50, -.34], sky: '#9a9698', ground: '#4a4044', hemi: 2.8, env: 1.1, fog: [.040, .030, .034], low: [.046, .040, .046], mist: 1.4, thick: .10, deep: .055, far: 34, exp: 1.6, back: '#0b0709', wet: .1, tint: [1.05, .955, .93], shade: [.93, .94, 1.12], sat: .98, con: 1.08, rim: [.40, .28, .20], blood: [.165, .0055, .004], bloodK: .36, lift: [.030, .027, .026] },
  air: { cinderchaff: { n: 230, v: [-1.5, .22, 2.1], sway: 1.1, s: [.016, .046], how: 3, c: [.86, .46, .20], a: 1, add: 0, high: 8 } },          // straw and what is left of straw, going where the wind takes the fire (live/crowfield.js)
  // ---- what breaks here, and what lies about (data/brittle.js)
  brittle: {
  v_bales: ['straw', 12, .78, 1.1, { fill: ['rats'] }], v_bones: ['bone', 14, .72, .5, { rich: [.6, 1, 1.8], fill: ['rats'] }],
  v_creel: ['straw', 10, .50, .90, { fill: ['rats'] }], v_stook: ['straw', 13, .72, 1.8, { along: 'y', fill: ['rats'] }], v_turnip: ['wood', 11, .36, 2.4, { along: 'y', mix: 'wax', goods: 'wax' }], v_corndolly: ['straw', 14, .75, 3.3, { along: 'y', goods: 'hair', rich: [1, .8, 1.6] }], v_winnow: ['wood', 15, 1.3, 1.1, { mix: 'straw', goods: 'nails' }], v_scare_m: ['straw', 12, 1.15, 2, { along: 'y', mix: 'wood', fill: ['bones'] }], v_scare_f: ['straw', 12, 1.15, 2, { along: 'y', mix: 'wood', fill: ['flies'] }],
  },
  litter: 'v_stook:3 v_creel:3 h_sacks:3 v_bales:2 t_barrel:2.4 t_crate:2 t_clay_jar:2 v_turnip:1.2 h_firewood:1 v_bones:.9 v_corndolly:.5 v_winnow:.4',
};
