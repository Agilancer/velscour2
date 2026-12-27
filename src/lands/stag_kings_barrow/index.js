// The Hollow King's Barrow, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { king } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Goods } from './only.js';
export const land = {
  kit: king, foes: FOES, deeds: DEEDS, voices: VOICES, only: Goods, ...moves,
  // ochre where the gold gets to, and green as old bronze where it does not
  mood: mood({ hour: 'inside', high: '#cfcdc0', shadow: '#24504c', low: '#22382f', mist: .22, dark: .52, wet: .02, from: 'right' }),
  air: { barrowsand: { n: 300, v: [.01, -2.4, .01], sway: .04, s: [.008, .020], how: 1, c: [.80, .66, .42], a: .8, add: .1, high: 7 } },          // the hill comes in, a thread at a time, straight down
  brittle: { v_king_chest: ['wood', 12, .5, .6, { mix: 'iron', rich: [2.2, 1.2, 1.4], goods: 'nails' }], v_king_jar: ['clay', 12, .38, .88, { spill: 'oil', goods: 'resin' }], v_king_spears: ['wood', 11, .55, 2.0, { along: 'y', mix: 'iron', rich: [.6, 2.4, .5] }], v_king_helms: ['iron', 10, .48, .92, { fill: ['bones'], rich: [.8, 2, .8] }],
    v_king_prize: ['stone', 12, .72, 1.03, { big: true, rich: [3, 1, 2] }], v_king_board: ['wood', 15, 1.4, 1.2, { big: true, spill: 'wine', goods: 'wax' }], v_king_wagon: ['wood', 18, 1.9, 1.7, { big: true, mix: 'iron', rich: [1.5, 1.2, 1.5] }], v_king_lamp_c: ['iron', 9, .45, .52, { rich: [2.5, .5, 1.5] }] },
  litter: 'v_king_jar:4 v_king_chest:2.4 v_king_helms:1.6 v_king_spears:1.4 v_king_lamp_c:.6 t_barrel:.7 t_urn:.7 t_bone_pile:.8',
  song: { root: 46.2, mode: [0, 2, 3, 5, 7, 9, 10], beat: .58, lead: 'conch', often: .20, drone: 'choir', drum: 'x...x...x..xx...', bass: [0, -2, 3, -5] },
};
