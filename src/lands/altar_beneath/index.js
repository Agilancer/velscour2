// The Altar Beneath the Meat, everything of it: fetched when somebody goes there (lands/bring.js).
import { altar } from './kit.js'; import { MEAT } from './foes.js'; import { MEAT_WHO, MEAT_DIE, MEAT_IS, MEAT_FALLS, MEAT_OWN, MEAT_BEASTS } from './motion.js'; import { altarStrikes } from './deeds.js'; import { AltarBeneath } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: altar, foes: MEAT, who: MEAT_WHO, die: MEAT_DIE, is: MEAT_IS, falls: MEAT_FALLS, own: MEAT_OWN, beasts: MEAT_BEASTS, deeds: altarStrikes, only: AltarBeneath, voices,
  // the light one sees through one's own eyelid: a dull rose from above, tallow yellow low down, and the shade the colour of a bruise
  mood: { moon: '#dcc6c4', moonK: 3.1, dir: [.30, .78, .46], sky: '#727688', ground: '#4a3426', hemi: 2.2, env: 1.05, fog: [.040, .028, .034], low: [.034, .026, .034], mist: 1.1, thick: .06, deep: .12, far: 29, exp: 1.65, back: '#0a0409', wet: .55, tint: [1.05, 1.0, .93], shade: [.92, .97, 1.08], sat: 1.0, con: 1.10, rim: [.24, .30, .44], fill: .06, lift: [.036, .032, .038], blood: [.112, .007, .008], bloodK: .62 },
  air: { tallowmotes: { n: 260, v: [.05, .10, .04], sway: .9, s: [.012, .040], how: 1, c: [1.0, .74, .46], a: .55, add: .55, high: 6 } },                         // fat, warm enough to float, going up and down with the breath
  // ---- what breaks here, and what lies about (data/brittle.js)
  brittle: {
  v_altar_jar: ['clay', 12, .34, .78, { fill: ['flies'], mix: 'flesh', spill: 'blood', goods: 'dust', rich: [1, 1, 1.6] }], v_altar_limbs: ['wax', 12, .50, .75, { goods: 'wax', rich: [1.4, 1, 1] }], v_altar_cyst: ['flesh', 12, .48, .72, { fill: ['flies'], spill: 'slime', goods: 'hair' }], v_altar_shoes: ['straw', 12, .60, .42, { fill: ['rats'], goods: 'nails', top: true }], v_altar_casket: ['wood', 11, .42, .62, { mix: 'iron', rich: [2.6, 1.3, 1.8], goods: 'dust', top: true }],
  v_altar_ampoules: ['glass', 12, .36, .55, { spill: 'slime', rich: [1, 1, 1.8], goods: 'wax' }], v_altar_bonebox: ['bone', 13, .52, .66, { rich: [.8, 1, 2], fill: ['bones'], top: true }], v_altar_prickets: ['iron', 12, .44, 1.75, { along: 'y', mix: 'wax', goods: 'wax' }], v_altar_choir: ['flesh', 14, .72, 1.75, { along: 'y', mix: 'bone', goods: 'hair', fill: ['flies'] }], v_altar_swallowed: ['flesh', 13, .66, 1.25, { along: 'y', mix: 'bone', goods: 'hair', rich: [1.2, 1.4, 1] }],
  },
  litter: 'v_altar_jar:3 v_altar_cyst:2.4 v_altar_limbs:2 v_altar_shoes:2.4 v_altar_casket:1.6 v_altar_ampoules:1.6 v_altar_bonebox:1.8 t_candle_floor:1.4 t_bone_pile:1 v_altar_prickets:.8',
};
