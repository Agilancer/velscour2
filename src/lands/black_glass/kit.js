// The Black Glass Desert as a place: black sand, then shards, then a floor in which everything stands twice; splashes that stopped in the air; a white ring that runs out under all of it at every tick.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const crater = kit({
  name: 'black_glass', country: 'open', things, floors: 'crater_a crater_b crater_c', across: [4.4, 3.8, 4.0], bright: 1.3, mote: '#c4f4d0', brick: 'crater_c', railBright: 1.6, inlay: 'edges .5', earth: 'patches .5 + paths .5', water: .5,
  trees: 'v_crater_splash:2 v_crater_curl:1.6 v_crater_post', low: 'v_crater_low', small: 'v_crater_lump:2 v_crater_geode:2 v_crater_bones:1.5 v_crater_wheel v_crater_arms v_crater_crate v_crater_barrel v_crater_flasks v_crater_cairn',
  lamps: { stand: 'v_crater_lamp_a', floor: 'v_crater_lamp_c', as: '#c4f4d0' }, shine: { v_crater_great: [.7, '#e4ffec', 44, .4, 2.4], v_crater_cart: [1.2, 'EMBER', 13, 0, .6] },
  sizes: { v_crater_great: 3.0, v_crater_splash: 1.4, v_crater_curl: 1.3, v_crater_post: .8, v_crater_stub: .8, v_crater_low: 1.2, v_crater_cart: 1.8, v_crater_twice: 1.2 },
  first: ['gate', { of: 'v_crater_curl', end: 'v_crater_cart' }], last: ['arena', { of: 'v_crater_great', ring: 'v_crater_splash v_crater_stub v_crater_lamp_c', many: 9, glow: '#e4ffec' }],
  rooms: {
    caravan: ['line', { of: 'v_crater_cart', blood: 2 }], splashes: ['ring', { of: 'v_crater_splash', tall: true, end: 'v_crater_twice' }], shards: ['grove', { of: 'v_crater_post v_crater_stub', end: 'v_crater_cart' }],
    twice: ['avenue', { of: 'v_crater_twice', tall: true, end: 'v_crater_lamp_a' }], still: ['pool', { of: 'v_crater_low v_crater_geode', end: 'v_crater_twice', wet: 1 }], rim: ['barricade', { of: 'v_crater_low v_crater_stub', end: 'v_crater_cart', blood: 2 }],
  },
  packs: 'v_crater_scorpion 2-3; v_crater_drover 2; v_crater_drover 1 + v_crater_scorpion 2; v_crater_tear 1 + v_crater_drover 1; v_crater_tear 1 + v_crater_scorpion 2', more: { stair: 'v_crater_stair', heights: { stone: 'crater_c', ledge: 'rock', climb: .9, most: 2 } },
});
