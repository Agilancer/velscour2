// The Sealed Sanctuary, everything of it: fetched when somebody goes there (lands/bring.js). The card is at the top of kit.js.
import { sanctuary } from './kit.js'; import { SEALED } from './foes.js'; import { INK_WHO, INK_DIE, INK_IS, INK_FALLS, INK_OWN, INK_BEASTS } from './motion.js'; import { inkStrikes } from './deeds.js'; import { voices } from './voices.js'; import { Sanctuary } from './only.js';
export const land = {
  kit: sanctuary, foes: SEALED, who: INK_WHO, die: INK_DIE, is: INK_IS, falls: INK_FALLS, own: INK_OWN, beasts: INK_BEASTS, deeds: inkStrikes, only: Sanctuary, voices,
  // lime in a light that comes through a skin: grey from above, warm where a candle stands, black where there is ink. Nothing in the air moves
  mood: { moon: '#d9dde4', moonK: 3.6, dir: [-.62, .66, .36], sky: '#a6a9ad', ground: '#4e453a', hemi: 2.1, env: 1.05, fog: [.052, .050, .047], low: [.016, .016, .019], mist: .5, thick: .07, deep: .08, far: 30, exp: 1.42, back: '#050506', wet: .55, tint: [1.03, 1, .95], shade: [.96, .98, 1.05], sat: 1.10, con: 1.12, rim: [.30, .32, .36], blood: [.150, .0055, .004], bloodK: .30, lift: [.020, .020, .023] },
  air: { burntleaf: { n: 46, v: [.05, -.20, .03], sway: .5, s: [.022, .055], how: 3, c: [.055, .052, .055], a: 1, add: 0, high: 7 } },          // burnt paper, one flake at a time
  brittle: {
    v_ink_jar: ['clay', 11, .32, .75, { spill: 'ink' }], v_ink_stack: ['paper', 12, .42, .85, {}], v_ink_basket: ['paper', 10, .34, .80, {}], v_ink_heap: ['paper', 11, .55, .80, { mix: 'wax', goods: 'wax' }], v_ink_tree: ['iron', 11, .46, 2.2, { mix: 'wax', goods: 'wax' }], v_ink_desk: ['wood', 13, .85, 1.3, { mix: 'paper', spill: 'ink' }], v_ink_vellum: ['wood', 13, .95, 2.7, { along: 'y', mix: 'flesh', goods: 'hair' }], v_ink_cot: ['wood', 12, .95, 1.0, { mix: 'straw', fill: ['bones'] }], v_ink_shelf: ['wood', 18, 1.05, 3.65, { along: 'y', big: true, mix: 'glass', spill: 'ink', rich: [1, 1, 1.5], goods: 'glass' }], v_ink_bell: ['wood', 12, .75, 1.7, { along: 'y', mix: 'iron', goods: 'nails' }],
  },
  litter: 'v_ink_jar:4 v_ink_stack:4 v_ink_basket:2.6 v_ink_heap:1.2 t_urn:1.2 t_crate:1.6 t_barrel:1.6 h_bench:.8 t_bone_pile:.7',
};
