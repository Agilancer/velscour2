// The Red Erg as a place: rust for sand, duckboards along the trenches, stakes and wire on every crest, and a sun that will not go down.
import { kit } from '../quickkit.js';
export const erg = kit({
  name: 'red_erg', country: 'open', floors: 'erg_a erg_b erg_c', across: [3.6, 3.6, 3.0], bright: 1.46, mote: '#ff9c70', brick: 'erg_c', railBright: 1.1, inlay: 'runner 1.1', earth: 'patches .6', water: 0,
  trees: 'v_erg_stakes:3 v_erg_wire:2.4 v_erg_post', weeds: 'v_erg_weed', low: 'v_erg_low', posts: 'v_erg_post', stubs: 'v_erg_stub', small: 'v_erg_crate v_erg_barrel v_erg_sack:2 v_erg_arms:2 v_erg_wreck v_erg_grave v_erg_bones:2 v_erg_bucket',
  lamps: { stand: ['v_erg_lamp_a', 1.8, 'EMBER', { p: 13, r: 7 }], floor: ['v_erg_lamp_c', .5, 'EMBER', { p: 10, r: 6 }], as: 'EMBER' },
  sizes: { v_erg_great: 3.3, v_erg_cart: 1.4, v_erg_dugout: 1.8, v_erg_stakes: 1.1, v_erg_wire: 1.4, v_erg_post: .7, v_erg_stub: .7, v_erg_low: 1.3 },
  first: ['gate', { of: 'v_erg_wire', end: 'v_erg_cart' }], last: ['arena', { of: 'v_erg_great', ring: 'v_erg_stakes:2 v_erg_arms v_erg_stub', many: 9, glow: '#5a2a18' }],
  rooms: {
    trench: ['barricade', { of: 'v_erg_low v_erg_sack v_erg_wire', end: 'v_erg_dugout', blood: 2 }], graves: ['graves', { of: 'v_erg_grave v_erg_stub', end: 'v_erg_cart' }], dugout: ['camp', { of: 'v_erg_dugout', fire: 'v_erg_lamp_c' }],
    wire: ['line', { of: 'v_erg_wire', blood: 2 }], lances: ['avenue', { of: 'v_erg_stakes', tall: true, end: 'v_erg_cart' }], stores: ['stacks', { of: 'v_erg_low:3 v_erg_crate' }], fallen: ['wreck', { end: 'v_erg_cart', of: 'v_erg_arms v_erg_bones v_erg_wreck', blood: 2 }],
  },
  packs: 'v_erg_trenchman 3-4; v_erg_rider 2; v_erg_lookout 1 + v_erg_trenchman 2; v_erg_rider 1 + v_erg_trenchman 2; v_erg_lookout 2 + v_erg_rider 1', more: { stair: 'v_erg_stair', heights: { stone: 'erg_c', ledge: 'rock', climb: .9, most: 2 } },
});
