// The Caravan Road as a place: two dune faces, a road of trodden bone between them from halt to halt, and what the caravans left at each.
import { kit } from '../quickkit.js';
export const trek = kit({
  name: 'caravan_road', country: 'walled', floors: 'trek_a trek_b trek_c', across: [3.8, 3.4, 3.2], bright: 1.19, mote: '#ffe2bc', brick: 'trek_b', rail: 'coping', inlay: 'paths 1.3', earth: 'patches .45', water: 0,
  walls: 'v_trek_wall_a:3 v_trek_wall_b:1.6 v_trek_wall_c:.7', posts: 'v_trek_post', stubs: 'v_trek_stub', low: 'v_trek_low', beyond: 'v_trek_beyond', weeds: 'v_trek_weed', small: 'v_trek_crate v_trek_sack:2 v_trek_jar v_trek_bundle:2 v_trek_basket v_trek_bones:2 v_trek_wheel v_trek_cage',
  lamps: { stand: ['v_trek_lamp_a', 1.7, '#ffc88a', { p: 20, r: 8 }], floor: ['v_trek_lamp_c', .4, '#ffc88a', { p: 13, r: 6 }], as: '#ffc88a' },
  sizes: { v_trek_great: 3.2, v_trek_cart: 1.9, v_trek_toll: 1.4, v_trek_post: .8, v_trek_stub: .7, v_trek_low: 1.2 },
  first: ['gate', { of: 'v_trek_toll', end: 'v_trek_cart' }], last: ['arena', { of: 'v_trek_great', ring: 'v_trek_stub:2 v_trek_bones v_trek_low', many: 9, glow: '#ffc88a' }],
  rooms: {
    trough: ['pool', { end: 'v_trek_cart', of: 'v_trek_low v_trek_jar', wet: .1, light: 'v_trek_lamp_c' }], carts: ['graves', { of: 'v_trek_wheel v_trek_stub', end: 'v_trek_cart' }], toll: ['line', { of: 'v_trek_toll', small: 'v_trek_cage v_trek_sack' }],
    camp: ['camp', { of: 'v_trek_cart', fire: 'v_trek_lamp_a', blood: 2 }], ribs: ['avenue', { of: 'v_trek_post', tall: true, end: 'v_trek_low', blood: 2 }], bales: ['barricade', { of: 'v_trek_low:2 v_trek_bundle v_trek_crate', end: 'v_trek_toll' }], halt: ['ring', { of: 'v_trek_stub', end: 'v_trek_lamp_a' }],
  },
  packs: 'v_trek_jackal 3-4; v_trek_raider 2; v_trek_camel 1 + v_trek_jackal 2; v_trek_raider 2 + v_trek_jackal 2; v_trek_camel 2', more: { stair: 'v_trek_stair' },
});
