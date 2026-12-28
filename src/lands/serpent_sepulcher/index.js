// The Serpent Sepulcher, everything of it: fetched when somebody goes down there (lands/bring.js).
import { mood } from '../quickkit.js'; import { throat } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Maws } from './only.js';
export const land = {
  kit: throat, foes: FOES, deeds: DEEDS, voices: VOICES, only: Maws, ...moves,
  // venom burns pale: what is lit is nearly white and a little green, what is not is the green of deep jade, and only what is alive is pink
  mood: mood({ hour: 'inside', high: '#e2f6e2', shadow: '#36584a', low: '#5a2c30', mist: .38, dark: .24, wet: .45, from: 'behind' }),
  air: { shedflake: { n: 70, v: [.05, -.10, .04], sway: .9, s: [.012, .030], how: 0, c: [.80, .74, .50], a: .7, add: 0, high: 4.6 } },          // skin, in the smallest pieces: it never quite comes down
  brittle: { v_throat_egg: ['flesh', 13, .55, .6, { spill: 'slime', fill: ['spiders'] }], v_throat_canopic: ['clay', 12, .34, .95, { spill: 'blood', rich: [1.4, 1, 1.6] }], v_throat_basket: ['straw', 11, .45, 1.16, { fill: ['rats'] }], v_throat_venom: ['iron', 10, .46, .6, { spill: 'slime', goods: 'resin' }], v_throat_shed: ['paper', 11, .55, .4, { goods: 'hair' }] },
  litter: 'v_throat_egg:2.2 v_throat_canopic:2.4 v_throat_basket:1.8 v_throat_venom:1.4 v_throat_shed:2 t_urn:.8 t_bone_pile:.9 t_skull_candles:.4 t_candle_floor:.5 t_offering_box:.5',
  song: { root: 42.4, mode: [0, 1, 4, 5, 7, 8, 10], beat: .66, lead: 'flute', often: .26, drone: 'choir', drum: 'x..x..o.x..x.o..', bass: [0, 1, 0, -2] },          // a gourd pipe, played to somebody who can not hear it
};
