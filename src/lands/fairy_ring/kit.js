// The Ring of Teeth as a place: gums under one's boots, milk teeth for gravel, a jaw all round for walls, and whatever somebody large has lost here. The light comes out of the ground.
import { kit } from '../quickkit.js';
/** Mushrooms in a ring, by themselves, where one is not looking. */
const rings = (u = 0, v = 0) => (o, A, W) => W.put('v_teeth_lamp_c', u, v, { solid: 0, r: .7 });
export const teeth = kit({
  name: 'fairy_ring', country: 'walled', floors: 'teeth_a teeth_b teeth_c', across: [4.2, 3.6, 4.4], bright: 1.2, mote: '#f0dcc8',
  inlay: 'patches .9', earth: 'edges 1.1 + paths .7', water: .10, brick: 'teeth_c', rail: 'coping',
  walls: 'v_teeth_wall_a:3 v_teeth_wall_b:1.2 v_teeth_wall_c:1.4', posts: 'v_teeth_post_a:2 v_teeth_post_b', stubs: 'v_teeth_stub', low: 'v_teeth_low', trees: 'v_teeth_tree_a:2 v_teeth_tree_b', beyond: 'v_teeth_far_a v_teeth_far_b:1.6', weeds: 'v_teeth_hair:2 v_teeth_bits',
  small: 'v_teeth_loose:3 v_teeth_button:2 v_teeth_cushion:1.4 v_teeth_cup:2 v_teeth_dew:1.8', bits: 'v_teeth_bits:4 v_teeth_hair:2 g_gib_meat g_gib_skull',
  lamps: { stand: ['v_teeth_lamp_a', 1.5, '#ffcaa0', { p: 17, r: 8 }], wall: ['v_teeth_lamp_b', .1, '#ffcaa0'], floor: ['v_teeth_lamp_c', .4, '#ffcaa0'], as: '#ffcaa0' }, glow: { v_teeth_lamp_a: ['warm', .72, .98, 3], v_teeth_lamp_b: ['warm', .72, .98, 3], v_teeth_lamp_c: ['warm', .76, .98, 3], v_teeth_wall_b: ['warm', .90, .99, 5], v_teeth_great: ['warm', .84, .97, 6] }, shine: { v_teeth_thimble: [.5, 'EMBER', 14], v_teeth_wall_b: [2.9, '#ffb890', 12, .28, 1.2] },
  sizes: { v_teeth_great: 2.9, v_teeth_thimble: 1.5, v_teeth_spool: 1.5, v_teeth_jug: 1.9, v_teeth_coins: 1.4, v_teeth_low: 1.1, v_teeth_post_b: .7, v_teeth_tree_a: .7, v_teeth_tree_b: .55, v_teeth_bits: .5, v_teeth_hair: .4, v_teeth_lamp_c: .7 },
  first: ['gate', { of: 'v_teeth_tree_a', end: 'v_teeth_coins', side: 'v_teeth_low' }], last: ['arena', { of: 'v_teeth_great', ring: 'v_teeth_lamp_a:2 v_teeth_low v_teeth_stub', many: 12, glow: '#ffc890', floor: 'middle' }],
  rooms: {
    kitchen: ['camp', { end: 'v_teeth_thimble', of: 'v_teeth_button v_teeth_low', blood: 2, also: rings(-2.4, -1.6) }],
    thread: ['shrine', { end: 'v_teeth_spool', of: 'v_teeth_loose', light: undefined, also: rings(2.2, -2) }],
    milk: ['corner', { end: 'v_teeth_jug', of: 'v_teeth_low v_teeth_tree_b', wet: .5 }],
    bank: ['heap', { end: 'v_teeth_coins', of: 'v_teeth_button v_teeth_cushion', floor: 'inlay' }],
    meadow: ['grove', { of: 'v_teeth_tree_a:3 v_teeth_tree_b:2', end: 'v_teeth_stub', tall: true, also: rings(0, -1.2) }],
    jaw: ['ring', { of: 'v_teeth_stub v_teeth_low', end: 'v_teeth_lamp_a', floor: 'inlay', blood: 2 }],
    needles: ['avenue', { of: 'v_teeth_post_b', end: 'v_teeth_cushion', floor: 'earth' }],
  },
  packs: 'v_teeth_collector 4-6; v_teeth_swarm 3-5; v_teeth_collector 2-3 + v_teeth_counter 1; v_teeth_knight 2-3; v_teeth_molar 1 + v_teeth_swarm 3; v_teeth_knight 2 + v_teeth_collector 2; v_teeth_molar 1-2; v_teeth_counter 1 + v_teeth_molar 1',
  more: { stair: 'v_teeth_stair', heights: { stairs: 'bone', stone: 'teeth_c', climb: .8, most: 2, stage: .7, ramp: 0 } },
});
