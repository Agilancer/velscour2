// The Emerald Mirage, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { snake } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: snake, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the second hour, wet: a light that has come through leaves, and there are none
  mood: mood({ hour: 'dawn', high: '#eaffb8', shadow: '#1f6048', low: '#6c9a4c', mist: .26, dark: .12, wet: .65, more: { dir: [.60, .70, -.38], moonK: 3.7, hemi: 2.2, sat: .82 } }),
  air: { snakeseed: { n: 90, v: [.12, .10, .08], sway: 1.2, s: [.016, .044], how: 1, c: [.95, 1.25, .50], a: .75, add: 1, high: 5 } },
  brittle: { v_snake_eggs: ['flesh', 12, 0.46, 0.50, { spill: 'slime' }], v_snake_pot: ['clay', 11, 0.40, 0.87, { spill: 'water' }], v_snake_basket: ['straw', 11, 0.37, 0.62, { fill: ['flies'] }], v_snake_plant: ['straw', 11, 0.55, 0.58, { goods: 'hair' }], v_snake_nest: ['straw', 11, 0.44, 0.33, { goods: 'hair' }], v_snake_hive: ['straw', 11, 0.33, 0.76, { fill: ['bees'] }], v_snake_bucket: ['wood', 11, 0.37, 1.16, { spill: 'slime' }], v_snake_urn: ['clay', 11, 0.44, 1.10, { goods: 'resin' }] },
  litter: 'v_snake_eggs:2 v_snake_pot:2.4 v_snake_basket:2 v_snake_plant:2 v_snake_nest:1.6 v_snake_hive:1.2 v_snake_bucket:1.6 v_snake_urn:2',
  song: { root: 66.4, mode: [0, 1, 4, 5, 7, 9, 10], beat: .50, lead: 'pipes', often: .44, drone: 'reed', drum: 'x..o..x.o.x..o..', bass: [0, 1, 0, 5] },
};
