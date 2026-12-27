// The Plague Sewers, everything of it: fetched when somebody goes down there (lands/bring.js).
import { mood } from '../quickkit.js'; import { gully } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { March } from './only.js';
export const land = {
  kit: gully, foes: FOES, deeds: DEEDS, voices: VOICES, only: March, ...moves,
  // tallow, and nothing else: what is lit is the colour of a hand held before a candle, what is not has the brown of liver
  mood: mood({ hour: 'inside', high: '#ffcf98', shadow: '#54402e', low: '#39401a', mist: .45, dark: .28, wet: .55, from: 'right' }),
  air: { tallowsoot: { n: 90, v: [.06, .26, .03], sway: .7, s: [.009, .024], how: 2, c: [3.2, 1.35, .30], a: .8, add: 1, high: 4.5 } },          // what goes up from two hundred wicks
  brittle: { v_gully_crate: ['wood', 14, .52, .9, { goods: 'nails' }], v_gully_flasks: ['glass', 16, .48, 1.14, { fill: ['bile'] }], v_gully_bucket: ['wood', 11, .40, 1.45, { fill: ['bile'] }], v_gully_lime: ['straw', 10, .62, .7, { goods: 'dust' }], v_gully_nest: ['straw', 12, .55, .4, { fill: ['rats'], rich: [1.4, 1, 1.5] }] },
  litter: 'v_gully_crate:2 v_gully_flasks:2.4 v_gully_bucket:2 v_gully_lime:1.6 v_gully_nest:3 t_barrel:.7 t_candle_floor:.8 t_bone_pile:.8 t_offering_box:.5',
  song: { root: 44.9, mode: [0, 1, 3, 5, 7, 8, 10], beat: .60, lead: 'whistle', often: .24, drone: 'reed', drum: 'x...x...x...x.x.', bass: [0, 0, 1, -4] },          // a fife, and a drum that does not wait for anybody
};
