// Leechwater as a place: wet pink clay, a walk of old spa tiles from door to door, and terraces one behind the other with a basin on every step. What stands in the rooms is what a cure needs.
import { kit } from '../quickkit.js';
/** Where the last of the sun comes through the steam. */
const sun = (u = 0, v = 0, r = 2.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.34, .24, .20] }); };
/** The terraces: basins one behind the other, each a little nearer, a towel's width between them to walk on. */
const terraces = (o, A, W) => {
  const s = W.h; W.put('v_cure_basin', -s * .42, s * .34, { big: true, turn: .4 }); W.put('v_cure_basin', s * .46, s * .10, { big: true, turn: -.7 }); W.put('v_cure_basin', -s * .10, -s * .52, { big: true, turn: 2.2 }); for (const [u, v, t] of [[-s * .75, s * .72, .5], [-s * .30, s * .80, 0], [s * .18, s * .78, -.2], [s * .66, s * .66, -.6], [-s * .8, -.2, 1.5]]) W.put('v_cure_low', u, v, { turn: t, loose: .06 });
  W.pool(s * .1, s * .45, 1.7); W.pool(-s * .5, -s * .2, 1.4); W.lamp(s * .8, -s * .45); W.lamp(-s * .82, -s * .5); W.small(3, { edge: 2.2 }); W.bits(8); W.drag([s * .5, -s * .7], [-s * .36, s * .22], 1); sun(0, .3, 2.6)(o, A, W);
};
export const cure = kit({
  name: 'leechwater', country: 'walled', floors: 'cure_a cure_b cure_c', across: [3.6, 3.4, 3.6], bright: .86, mote: '#ffb8a0',
  inlay: 'runner .85 + middle .5', earth: 'edges .8 + patches .4', water: .36, brick: 'cure_c', rail: 'coping',
  walls: 'v_cure_wall_a:4 v_cure_wall_b:1.4 v_cure_wall_c:1.6 v_cure_wall_d:1.2', posts: 'v_cure_post_a', stubs: 'v_cure_stub', low: 'v_cure_low', beyond: 'v_cure_far', weeds: 'v_cure_salt:3 v_cure_drip:2',
  small: 'v_cure_jars:3 v_cure_pail:2 v_cure_jar:1.6 v_cure_stool:1.4', bits: 'v_cure_salt:3 v_cure_drip:2 g_gib_meat g_gib_guts',
  lamps: { stand: ['v_cure_lamp_a', 1.8, '#ffc48a', { p: 15, r: 7 }], floor: ['v_cure_lamp_b', .35, '#ffb080', { p: 13, r: 5.5 }], wall: ['v_cure_lamp_c', .5, '#ffc48a'], as: '#ffc48a' }, shine: { v_cure_great: [.95, '#ffb080', 24, 2.35, 1.5], v_cure_kitchen: [1.2, '#ffc48a', 18, -.1, .5] },
  glow: { v_cure_lamp_a: ['warm', .42, .72, 6], v_cure_lamp_b: ['warm', .42, .72, 6], v_cure_lamp_c: ['warm', .42, .72, 6], v_cure_great: ['warm', .60, .90, 5], v_cure_kitchen: ['warm', .58, .88, 5] },
  sizes: { v_cure_great: 3.6, v_cure_basin: 1.9, v_cure_hut: 1.6, v_cure_kitchen: 1.7, v_cure_couch: 1.5, v_cure_low: 1.0, v_cure_salt: .35, v_cure_drip: .45, v_cure_stool: .5 },
  first: ['gate', { of: 'v_cure_hut', side: 'v_cure_stool' }],
  last: ['arena', { of: 'v_cure_great', ring: 'v_cure_low:2 v_cure_hut', many: 9, glow: '#ffb080', also: sun(0, 0, 3.6) }],
  rooms: {
    terraces, lower: terraces,
    huts: ['line', { of: 'v_cure_hut', floor: 'inlay', small: 'v_cure_stool v_cure_pail', also: sun(0, -1, 2.4) }],
    kitchen: ['workshop', { end: 'v_cure_kitchen', of: 'v_cure_kitchen v_cure_jars', small: 'v_cure_jars:3 v_cure_pail', blood: 2 }],
    ward: ['rows', { of: 'v_cure_couch', end: 'v_cure_basin', floor: 'inlay', small: 'v_cure_jars v_cure_stool', blood: 2, also: sun(-1, 1, 2) }],
    spring: ['pool', { end: 'v_cure_basin', of: 'v_cure_low v_cure_drip:2', light: 'v_cure_lamp_b', wet: .95, also: sun(0, .4, 2.8) }],
    waiting: ['line', { of: 'v_cure_stool', also: sun(.6, .6, 2.2) }],
  },
  packs: 'v_cure_leechman 4-6; v_cure_gadfly 3; v_cure_leechman 2-3 + v_cure_cow 1; v_cure_glassback 1-2 + v_cure_leechman 2; v_cure_ticklord 1; v_cure_cow 2 + v_cure_gadfly 3; v_cure_glassback 1-2 + v_cure_cow 1; v_cure_ticklord 1 + v_cure_leechman 2-3',
  more: { stair: 'v_cure_stair', heights: { stairs: 'block', stone: 'cure_c', climb: 1, most: 3, stage: .8, ramp: 0 } },
});
