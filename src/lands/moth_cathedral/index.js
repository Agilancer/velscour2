// The Moth Cathedral, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { moth } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Bait } from './only.js';
export const land = {
  kit: moth, foes: FOES, deeds: DEEDS, voices: VOICES, only: Bait, ...moves,
  // pale as wing dust where anything falls in, and behind it the blue of the eyes; low down it is thick with what they have shed
  mood: mood({ hour: 'inside', high: '#c3c6c8', shadow: '#2c4a86', low: '#3a3a44', mist: .5, dark: .5, wet: .04, from: 'left' }),
  air: { wingdust: { n: 90, v: [.10, -.10, .06], sway: 1.1, s: [.014, .044], how: 3, c: [.62, .46, .22], a: .9, add: 0, high: 6 } },
  brittle: { v_moth_pupa: ['flesh', 13, .42, .95, { along: 'y', mix: 'straw', fill: ['flies'], rich: [1.3, 1, 1.5] }], v_moth_skein: ['straw', 12, .42, .8, { mix: 'wood', goods: 'hair' }], v_moth_books: ['wood', 12, .5, .7, { goods: 'dust' }],
    v_moth_cocoons: ['straw', 16, 1.15, 2.7, { along: 'y', mix: 'flesh', spill: 'blood', goods: 'hair', big: true, rich: [1.4, 1.4, 1.4] }], v_moth_pew: ['wood', 14, 1.4, 1.6, { big: true }], v_moth_lamp_c: ['wax', 9, .62, .67, { goods: 'wax' }] },
  litter: 'v_moth_pupa:4 v_moth_skein:3 v_moth_books:1.4 v_moth_lamp_c:.8 t_urn:.9 t_offering_box:.9 t_skull_candles:.9',
  song: { root: 69.3, mode: [0, 2, 3, 6, 7, 8, 11], beat: .66, lead: 'harmonium', often: .24, drone: 'bees', drum: 'x.........o.....', bass: [0, 3, -1, -4] },
};
