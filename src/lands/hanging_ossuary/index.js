// The Hanging Ossuary, everything of it: fetched when somebody goes there (lands/bring.js).
import { hanging } from './kit.js'; import { HUNG } from './foes.js'; import { HUNG_WHO, HUNG_DIE, HUNG_IS, HUNG_FALLS, HUNG_OWN, HUNG_BEASTS } from './motion.js'; import { hungStrikes } from './deeds.js'; import { HangingOssuary } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: hanging, foes: HUNG, who: HUNG_WHO, die: HUNG_DIE, is: HUNG_IS, falls: HUNG_FALLS, own: HUNG_OWN, beasts: HUNG_BEASTS, deeds: hungStrikes, only: HangingOssuary, voices,
  // a moon that comes down a shaft from very far up, violet and thin; what warmth there is stands on wicks. Under the floors it gets bluer and bluer and does not end (world/drop.js)
  mood: { moon: '#cfc8ea', moonK: 4.3, dir: [-.42, .80, -.30], sky: '#726d92', ground: '#3a3044', hemi: 2.2, env: 1.0, fog: [.022, .019, .050], low: [.050, .040, .125], mist: 1.0, thick: .05, deep: .055, far: 34, exp: 1.5, back: '#07061a', wet: .15, tint: [1.04, 1, .95], shade: [.94, .94, 1.12], sat: 1.02, con: 1.09, rim: [.30, .26, .54], blood: [.150, .0060, .0050], bloodK: .36, lift: [.020, .018, .028] },
  air: { hangdust: { n: 240, v: [.05, -.85, .04], sway: .45, s: [.010, .034], how: 3, c: [.66, .58, .52], a: .9, add: 0, high: 9 } },          // dust and threads, falling past
  // ---- what breaks here, and what lies about (data/brittle.js)
  brittle: {
  v_oss_coil: ['straw', 12, .56, .50, { fill: ['rats'] }], v_oss_coffin: ['wood', 18, .82, .72, { goods: 'bones', fill: ['bones'], rich: [1, .8, 1.6] }], v_oss_openbox: ['wood', 16, .84, .6, { goods: 'bones', fill: ['bones'] }], v_oss_small: ['wood', 11, .46, .50, { top: 1, goods: 'bones', fill: ['bones'] }], v_oss_urn: ['clay', 8, .27, .88, { along: 'y', fill: ['ash'] }], v_oss_bundle: ['straw', 12, .72, .44, { goods: 'hair', fill: ['bones', 'flies'] }], v_oss_spool: ['wood', 10, .40, .72, { along: 'y', mix: 'straw', goods: 'nails' }], v_oss_stack: ['wood', 20, 1.05, 1.7, { goods: 'bones', fill: ['bones'], rich: [1, .8, 1.6] }], v_oss_hooks: ['wood', 14, .9, 2.0, { mix: 'iron', goods: 'nails' }], v_oss_tub: ['wood', 13, .68, .66, { along: 'y', fill: ['flies'] }], v_oss_candles: ['wood', 10, .5, 1.0, { mix: 'wax', goods: 'wax' }], v_oss_lids_heap: ['wood', 13, .95, 1.9, { goods: 'nails' }],
  },
  litter: 'v_oss_coil:3 v_oss_small:3 v_oss_urn:2.6 v_oss_coffin:2 v_oss_bundle:1.6 v_oss_spool:1.6 v_oss_openbox:.8 v_oss_stack:.4 t_clay_jar:1 t_crate:.8 t_barrel:.8',
};
