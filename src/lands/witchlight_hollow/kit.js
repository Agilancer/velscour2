// Witchlight Hollow as a place: lilac cushions of moss with black water between them, planks laid from one dry spot to the next by people who did not come back over them, willows full of dolls. All the lamps are blue. At the end stands the hut on its three legs, and shows its back (only.js).
import { kit } from '../quickkit.js';
const WILLOWS = 'v_wisp_willow_a:3 v_wisp_willow_b:2', all = (...F) => (o, A, W) => F.forEach((f) => f(o, A, W));
/** A row of boots that goes somewhere and stops. */
const steps = (u, v, turn = 0) => (o, A, W) => W.put('v_wisp_standing', u, v, { turn, solid: 0, r: 1, loose: 2, force: true });
/** Lights in the reeds that only look like somebody's. */
const jars = (...P) => (o, A, W) => { for (const [u, v] of P) W.lamp(u, v); };
export const THRONE = 3.0, HUT = 5.6;
export const hollow = kit({
  name: 'witchlight_hollow', country: 'open', floors: 'wisp_a wisp_b wisp_c', across: [3.4, 3.6, 3.4], bright: .95, mote: '#8fc4ff',
  brick: 'wisp_c', railBright: 1.1, inlay: 'runner .8', earth: 'patches 1.1 + edges .7', water: .55,
  low: 'v_wisp_low', trees: 'v_wisp_willow_a:2.4 v_wisp_willow_b:2 v_wisp_mace:3 v_wisp_cap:1.6', weeds: 'v_wisp_weed', small: 'v_wisp_bottles:2 v_wisp_basket v_wisp_spawn:2 v_wisp_dolls:2.2 v_wisp_shoes:2.6',
  lamps: { stand: ['v_wisp_lamp_a', 1.7, '#58a8ff', { p: 15, r: 6, flick: .1, halo: .5 }], floor: ['v_wisp_lamp_b', .5, '#58a8ff', { p: 10, r: 4.8, flick: .1, halo: .35 }], as: 'TEAL' },
  sizes: { v_wisp_willow_a: 1.4, v_wisp_willow_b: 1.7, v_wisp_mace: .9, v_wisp_cap: 1.3, v_wisp_low: 1.1, v_wisp_weed: .4, v_wisp_sign: 1.2, v_wisp_table: 1.9, v_wisp_punt: 2.4, v_wisp_line: 2.4, v_wisp_kettle: 1.5, v_wisp_standing: 1.6 },
  first: ['gate', { of: 'v_wisp_sign', few: 4, also: all(steps(-2.6, .6, .5), jars([3.4, 2.6])) }],
  last(o, A, W) {
    const T = THRONE, H = HUT; A.take(o.cx - H, o.cz - H, 3.0); A.take(o.cx - T, o.cz - T, 1.6);
    A.put('t_portal_arch', o.x * A.U + 3, o.y * A.U + o.h * A.U - 6, { r: 2.4, solid: 1.6, yaw: Math.PI / 2, s: 1.1, force: true, portal: true });
    for (const [u, v, m] of [[-8.8, 3.2, 'v_wisp_willow_a'], [8.8, 3.0, 'v_wisp_willow_b'], [-9.4, -2.8, 'v_wisp_cap'], [9.6, -3.4, 'v_wisp_mace'], [-6.0, -7.4, 'v_wisp_low'], [5.4, -8.0, 'v_wisp_mace'], [-6.4, 5.4, 'v_wisp_kettle'], [6.2, 6.0, 'v_wisp_low']]) W.put(m, u, v, { at: [0, 0] });
    for (const [u, v] of [[-5.2, 2.6], [5.6, 2.4], [-7.4, -5.2], [7.6, -5.4]]) W.lamp(u, v); W.pool(-2.6, 1.0, 1.7); W.pool(3.0, -2.4, 1.4); W.drag([4.4, -5], [1.0, 1.4]); W.bits(10, 5); W.small(8, { away: 6.5 }); steps(-3.4, -4.4, .4)(o, A, W);
  },
  rooms: {
    ferry: ['pool', { end: 'v_wisp_punt', of: 'v_wisp_mace:2 v_wisp_low v_wisp_weed:2', light: 'v_wisp_lamp_b', wet: 1 }],
    tea: ['ring', { end: 'v_wisp_table', of: 'v_wisp_dolls v_wisp_cap', blood: 1, also: jars([-3.6, 3.0], [3.8, 2.6]) }],                                              // she has them all to tea
    washing: ['line', { of: 'v_wisp_line', floor: 'inlay', small: 'v_wisp_basket v_wisp_shoes', blood: 2 }],
    kitchen: ['workshop', { end: 'v_wisp_kettle', of: 'v_wisp_bottles:2 v_wisp_basket v_wisp_low', floor: 'inlay', blood: 2 }],
    ended: ['grove', { end: 'v_wisp_standing', of: 'v_wisp_mace:2 v_wisp_low', low: 'v_wisp_weed', many: 6, also: all(steps(-3.2, -1.4, -.4), steps(3.0, 1.2, .7)) }],          // footprints that end
    caps: ['grove', { end: 'v_wisp_cap', of: 'v_wisp_cap', low: 'v_wisp_spawn', many: 5, light: 'v_wisp_lamp_b' }],
    willows: ['avenue', { of: WILLOWS, tall: true, end: 'v_wisp_sign', floor: 'inlay' }],
    spawn: ['field', { of: 'v_wisp_spawn:2 v_wisp_low', gap: 2.1, floor: 'earth', wet: .8, lamps: 3 }],
  },
  packs: 'v_wisp_puppet 3-4; v_wisp_puppet 2-3 + v_wisp_light 1; v_wisp_toad 1-2 + v_wisp_puppet 1-2; v_wisp_jar 2-3; v_wisp_light 2-3; v_wisp_boots 1 + v_wisp_puppet 2; v_wisp_jar 2 + v_wisp_light 1; v_wisp_toad 2; v_wisp_boots 1 + v_wisp_jar 1',
  more: { throne: THRONE, tops: [3.6, 5.2], stair: 'v_wisp_stair', heights: { stairs: 'rough', stone: 'wisp_a', ledge: 'turf', climb: .8, most: 2, stage: .4, swell: .6, ramp: .2 } },
});
