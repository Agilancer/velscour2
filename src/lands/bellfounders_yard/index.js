// The Bellfounder's Yard, everything of it: fetched when somebody goes there (lands/bring.js).
import { bellyard } from './kit.js'; import { YARD } from './foes.js'; import { YARD_WHO, YARD_DIE, YARD_IS, YARD_FALLS, YARD_OWN, YARD_BEASTS } from './motion.js'; import { yardStrikes } from './deeds.js'; import { Yard } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: bellyard, foes: YARD, who: YARD_WHO, die: YARD_DIE, is: YARD_IS, falls: YARD_FALLS, own: YARD_OWN, beasts: YARD_BEASTS, deeds: yardStrikes, only: Yard, voices,
  // a green night: the moon comes through copper smoke, and everything it does not reach is brown and soot
  mood: { moon: '#b9d6c8', moonK: 3.7, dir: [-.42, .84, -.22], sky: '#5c8784', ground: '#3c4038', hemi: 2.5, env: 1.1, fog: [.016, .032, .029], low: [.018, .043, .035], mist: 1.2, thick: .08, deep: .07, far: 31, exp: 1.58, back: '#030807', wet: .36, tint: [1.03, 1.0, .97], shade: [.87, 1.02, 1.02], sat: 1.02, con: 1.12, rim: [.14, .42, .38] },
  air: { greensoot: { n: 210, v: [.25, .85, -.15], sway: .7, s: [.010, .030], how: 2, c: [.95, .72, .30], a: .8, add: 1, high: 7 } },
  // ---- what breaks here, and what lies about (data/brittle.js)
  brittle: {
    v_bell_pots: ['clay', 13, .70, .9, { fill: ['ash'], spill: 'oil' }], v_bell_scrap: ['iron', 12, .80, .8, { rich: [1.4, 1.6, .6], goods: 'nails' }], v_bell_pigs: ['iron', 11, .85, .7, { rich: [2.4, 1, .6], goods: 'nails' }], v_bell_barrow: ['wood', 14, .95, 1.1, { mix: 'iron', goods: 'nails' }],
    v_bell_kneel: ['clay', 16, .85, 1.7, { fill: ['bones', 'ash'], rich: [1, 1, 1.8], goods: 'dust' }], v_bell_kneel_c: ['clay', 16, .85, 1.3, { fill: ['bones', 'ash'], rich: [1, 1, 1.8], goods: 'dust' }], v_bell_kneel_d: ['clay', 15, .85, 1.7, { fill: ['bones', 'ash'], rich: [1, 1, 1.8], goods: 'dust' }],
    v_bell_kneel_e: ['clay', 15, .95, 1.0, { fill: ['bones', 'ash'], goods: 'dust' }], v_bell_kneel_f: ['clay', 16, .95, 2.0, { fill: ['bones', 'flies'], rich: [1, 1, 2], goods: 'dust' }], v_bell_kneel_g: ['wood', 13, .80, 1.1, { mix: 'clay' }], v_bell_core: ['clay', 15, .80, 2.1, { fill: ['ash'], goods: 'hair' }], v_bell_lantern: ['iron', 10, .42, 2.6, { along: 'y', bang: ['coals', .4], goods: 'wax' }], v_bell_split: ['clay', 13, .85, 1.0, { bang: ['coals', .7] }],
    v_bell_waxrack: ['wood', 15, 1.2, 2.9, { along: 'y', mix: 'wax', goods: 'wax' }], v_bell_vat: ['iron', 13, .95, 1.8, { mix: 'wax', goods: 'wax' }], v_bell_bench: ['wood', 15, 1.2, 2.5, { mix: 'iron', rich: [.8, 1.4, 1], goods: 'nails' }], v_bell_grave: ['stone', 11, 1.1, 1.6, { fill: ['bones'], rich: [1, .8, 1.5] }],
  },
  litter: 'v_bell_pots:3.4 v_bell_scrap:2.6 v_bell_pigs:2 v_bell_core:1.4 v_bell_barrow:1 t_barrel:2 t_crate:2 t_clay_jar:2 h_sacks:1.2 t_bone_pile:.8',
};
