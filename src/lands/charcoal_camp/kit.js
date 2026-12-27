// The Charcoal Burners' Camp as a place: lanes between stacks of firewood as high as a house, soot and pale ash underfoot, kilns with the fire showing through their cracks, and at the end the one that has a mouth.
import { kit } from '../quickkit.js';
const SEAM = ['warm', .55, .76, 4.4], GLIMMER = '#ff4a10';
/** A lane of kilns: h is half the room. */
const kilns = (W, P) => { for (const [u, v] of P) W.put('v_char_kiln', u * W.h, v * W.h, { at: [0, -W.h * .6], loose: .3 }); };
export const camp = kit({
  name: 'charcoal_camp', country: 'walled', floors: 'char_a char_b char_c', across: [3.6, 2.8, 3.0], bright: 1.62, mote: '#a89c92',
  brick: 'char_b', rail: 'turf', railBright: 1.3, inlay: 'runner .9', earth: 'edges .8 + patches .35',
  walls: 'v_char_wall_a:3 v_char_wall_b:1.5 v_char_wall_c:2', posts: 'v_char_post', stubs: 'v_char_stub', low: 'v_char_low', beyond: 'v_char_far', weeds: 'v_char_brush', small: 'v_char_sack:3 v_char_tar:2 v_char_block:1.3 v_char_coop',
  lamps: { stand: ['v_char_lamp_a', 1.35, 'EMBER', { p: 10, r: 6.5 }], wall: ['v_char_lamp_w', 1.6, 'EMBER', { p: 9, r: 5.5 }], floor: ['v_char_lamp_b', .5, 'EMBER', { p: 9, r: 5 }], as: 'EMBER' },
  shine: { v_char_kiln: [.6, GLIMMER, 7, 0, 2.1], v_char_great: [1.5, GLIMMER, 26, 0, 4.4] },
  glow: { v_char_wall_a: SEAM, v_char_wall_b: SEAM, v_char_wall_c: SEAM, v_char_post: SEAM, v_char_stub: SEAM, v_char_low: SEAM, v_char_far: SEAM, v_char_stair: SEAM, v_char_kiln: SEAM, v_char_great: SEAM, v_char_hut: SEAM, v_char_coop: SEAM, v_char_brush: SEAM, v_char_lamp_a: ['warm', .66, .86, 5], v_char_lamp_w: ['warm', .55, .76, 6], v_char_lamp_b: ['warm', .55, .76, 5] },
  sizes: { v_char_great: 3.7, v_char_kiln: 1.85, v_char_stack: 1.6, v_char_meiler: 1.75, v_char_hut: 1.8, v_char_low: 1.1 },
  first: ['gate', { of: 'v_char_post', end: 'v_char_kiln', small: 'v_char_sack v_char_block' }],
  last: ['arena', { of: 'v_char_great', ring: 'v_char_stub v_char_low', many: 7, glow: 'EMBER', blood: 2 }],
  rooms: {
    burners: ['camp', { of: 'v_char_hut', fire: 'v_char_lamp_b', small: 'v_char_sack v_char_block' }],                          // where they sleep with one eye open
    ring: (o, A, W) => { W.put('v_char_meiler', 0, 0, { big: true }); kilns(W, [[-.92, .10], [.0, .92], [.92, .0]]); W.lamp(-.45 * W.h, -.45 * W.h); W.lamp(.5 * W.h, -.4 * W.h); W.small(5); W.pool(0, -2.4, 1.7); W.drag([0, -6], [0, -2.4]); W.bits(6, 5); },   // and what the kilns are looking at is not finished
    woodyard: ['stacks', { of: 'v_char_stack', small: 'v_char_block', blood: 2 }],
    long: ['shrine', { end: 'v_char_meiler', of: 'v_char_block', floor: 'middle', blood: 2 }],                                        // the long ones first, then the short ones, then the turf
    row: (o, A, W) => { kilns(W, [[-.52, .52], [.52, .52], [-.56, -.12], [.56, -.12]]); W.put('v_char_stack', 0, .72 * W.h, { big: true }); W.lamp(0, .1 * W.h); W.lamp(-.3 * W.h, -.6 * W.h); W.small(4); W.drag([0, -5], [0, 3]); W.bits(5, 5); },
    coops: ['field', { of: 'v_char_coop', gap: 1.5, floor: 'earth', lamps: 3 }],
    tally: ['store', { of: 'v_char_sack:4 v_char_tar:2', end: 'v_char_kiln', floor: 'middle' }],
    fence: ['barricade', { of: 'v_char_low', end: 'v_char_kiln', small: 'v_char_tar v_char_sack', blood: 2 }],
  },
  packs: 'v_char_carrier 4-5; v_char_hen 5-7; v_char_carrier 2-3 + v_char_golem 1; v_char_carrier 2-3 + v_char_stoker 1; v_char_bellows 1 + v_char_carrier 3; v_char_stoker 2 + v_char_hen 3; v_char_golem 1-2 + v_char_hen 3-4; v_char_bellows 1-2 + v_char_stoker 1',
  more: { stair: 'v_char_stair', heights: { stairs: 'rough', stone: 'char_c', ledge: 'turf', climb: .9, most: 2, stage: .8, ramp: .12 } },
});
