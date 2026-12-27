// The Elder Heartwood as a place: a short way through the inside of a living tree, cross-cut grain under one's boots, ribs of root for walls and sap in all of them that shines with every beat. In every room one of the roots that feed what waits at the end.
import { kit } from '../quickkit.js';
/** One of the five: against the far side of the room, where one sees it from the door, with open ground before it. */
const root = (u = 0, v = -2.6) => (o, A, W) => { A.fed = (A.fed || 0) + 1; if (A.fed > 5) return; for (const [a, b] of [[u, v], [-u, v], [u + 1.6, v + .8], [u - 1.8, v + 1.0], [u, v + 2.2], [u + 2.4, 0], [u - 2.4, .4]]) if (W.put('v_heart_root', a, b, { solid: .95, r: 1.3 })) return; };
export const heartwood = kit({
  name: 'heart_of_forest', country: 'walled', floors: 'heart_a heart_b heart_c', across: [4.6, 4.2, 3.8], bright: 1.2, mote: '#ffc06a', path: [5, 6], side: 1,
  inlay: 'patches .55', earth: 'edges 1.2 + paths .5', water: 0, brick: 'heart_b', rail: 'coping',
  walls: 'v_heart_wall_a:3 v_heart_wall_b:1.2 v_heart_wall_c:1.3', posts: 'v_heart_post_a:2 v_heart_post_b', stubs: 'v_heart_stub', low: 'v_heart_low', trees: 'v_heart_tree', beyond: 'v_heart_far_a:2 v_heart_far_b', weeds: 'v_heart_hair:2 v_heart_bits',
  small: 'v_heart_amber:2 v_heart_gall:2 v_heart_urn:2 v_heart_pod:2', bits: 'v_heart_bits:4 v_heart_hair:2 g_gib_meat g_gib_skull g_gib_ribs',
  lamps: { stand: ['v_heart_lamp_a', 1.4, '#ffb870', { p: 17, r: 8 }], wall: ['v_heart_lamp_b', .0, '#ffb870', { p: 11, r: 6.5 }], floor: ['v_heart_lamp_c', .3, '#ffb870', { p: 9, r: 5 }], as: '#ffb870' },
  // the fifth number: it goes with the heart
  glow: { v_heart_lamp_a: ['warm', .50, .86, 1.7, 1], v_heart_lamp_b: ['warm', .50, .86, 1.7, 1], v_heart_lamp_c: ['warm', .50, .86, 1.7, 1], v_heart_wall_a: ['warm', .55, .88, 1.7, 1], v_heart_wall_b: ['warm', .55, .88, 1.7, 1], v_heart_wall_c: ['warm', .55, .88, 1.7, 1], v_heart_post_a: ['warm', .55, .88, 1.7, 1], v_heart_post_b: ['warm', .55, .88, 1.7, 1], v_heart_stub: ['warm', .55, .88, 1.5, 1], v_heart_low: ['warm', .55, .88, 1.7, 1], v_heart_tree: ['warm', .55, .88, 1.7, 1], v_heart_far_a: ['warm', .55, .88, 1.5, 1], v_heart_far_b: ['warm', .55, .88, 1.5, 1], v_heart_stair: ['warm', .60, .90, 1.7, 1], v_heart_root: ['warm', .50, .86, 2.4, 1], v_heart_great: ['warm', .50, .86, 2.4, 1], v_heart_eaten: ['warm', .58, .88, 1.5, 1], v_heart_loom: ['warm', .60, .90, 1.5, 1], v_heart_rings: ['warm', .58, .88, 1.5, 1], v_heart_urn: ['warm', .55, .88, 1.7, 1], v_heart_pod: ['warm', .55, .88, 1.7, 1] },
  shine: { v_heart_root: [1.8, '#ffa050', 18, .3, 1.0], v_heart_great: [3.4, '#ffa868', 26, .3, 1.6], v_heart_urn: [.9, '#ffa63c', 6] },
  sizes: { v_heart_great: 2.9, v_heart_root: 1.2, v_heart_eaten: 1.7, v_heart_loom: 1.5, v_heart_rings: 1.6, v_heart_low: 1.2, v_heart_post_a: .8, v_heart_post_b: .8, v_heart_tree: .7, v_heart_bits: .4, v_heart_hair: .4, v_heart_lamp_c: .6 },
  first: ['gate', { of: 'v_heart_tree', end: 'v_heart_rings', side: 'v_heart_low' }], last: ['arena', { of: 'v_heart_great', ring: 'v_heart_lamp_a:2 v_heart_stub v_heart_post_a', many: 11, glow: '#c8742c', floor: 'middle' }],
  rooms: {
    ribs: ['avenue', { of: 'v_heart_post_a v_heart_tree', floor: 'middle', also: root(0, -2.8) }],
    table: ['workshop', { end: 'v_heart_loom', of: 'v_heart_urn v_heart_pod', blood: 3, also: root(2.4, -1.8) }],
    eaten: ['wreck', { end: 'v_heart_eaten', of: 'v_heart_amber v_heart_low', blood: 2, also: root(-2.4, -2) }],
    years: ['shrine', { end: 'v_heart_rings', of: 'v_heart_stub', also: root(2.6, -1.6) }],
    larder: ['nest', { of: 'v_heart_pod v_heart_gall', end: 'v_heart_amber', blood: 2, also: root(0, -2.6) }],
    grove: ['grove', { of: 'v_heart_tree', end: 'v_heart_stub', tall: true, also: root(0, -1.6) }],
  },
  packs: 'v_heart_graft 4-6; v_heart_grub 5-7; v_heart_graft 2-3 + v_heart_choir 1; v_heart_hart 2-3; v_heart_burl 1 + v_heart_grub 4; v_heart_hart 1 + v_heart_graft 3; v_heart_burl 1-2; v_heart_choir 1 + v_heart_burl 1',
  more: { stair: 'v_heart_stair', alive: { v_heart_wall_a: .10, v_heart_wall_b: .07, v_heart_wall_c: .08, v_heart_post_a: -.05, v_heart_post_b: -.04, v_heart_root: -.10, v_heart_great: -.16, v_heart_low: -.04, v_heart_tree: -.03, v_heart_gall: -.05 }, heights: { stairs: 'roots', stone: 'heart_b', climb: .8, most: 2, stage: .7, ramp: 0 } },
});
