// The Throne of Ten Kings as a place: a ring road of dark flags through gates, each in the light of its own hour, and at the end the dial with the ten round it.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** What stands in a gate: the colour of its hour, lying on the floor. */
const hour = (c, r = 2.2, u = 0, v = 0) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c }); }, TOMB = 'v_tenfold_tomb_a v_tenfold_tomb_b v_tenfold_tomb_c';
export const tenfold = kit({
  name: 'throne_of_ten', things, country: 'walled', floors: 'tenfold_b tenfold_c tenfold_a', across: [3.8, 3.6, 4.4], bright: 1.16, mote: '#ffe7a0', brick: 'tenfold_b', rail: 'coping', railBright: 1.2, inlay: 'runner 1.1 + middle 1.1', earth: 'edges .5', water: 0,
  lamps: { stand: ['v_tenfold_lamp_a', 1.4, '#ffd766', { p: 11, r: 5 }], floor: ['v_tenfold_lamp_c', .46, '#ffd766', { p: 7, r: 4 }], wall: ['v_tenfold_lamp_b', .56, '#ffd766', { p: 9, r: 5 }], as: '#ffd766' },
  walls: 'v_tenfold_wall_a:2 v_tenfold_wall_b:2', shine: { v_tenfold_great: [3.6, '#ffd766', 34, 0, .6] },
  first: ['gate', { of: 'v_tenfold_gate', through: true, also: hour([.90, .52, .50]) }], last: ['arena', { of: 'v_tenfold_great', ring: TOMB, many: 7, glow: '#ffd766', floor: 'inlay' }],
  rooms: {
    morning: ['avenue', { of: 'v_tenfold_gate', end: 'v_tenfold_tomb_b', also: hour([.30, .72, .34]) }], queue: ['rows', { of: 'v_tenfold_stub', end: 'v_tenfold_tomb_a', also: hour([.95, .52, .20]) }], vault: ['cells', { of: 'v_tenfold_coffin:2 v_tenfold_urn', end: 'v_tenfold_tomb_c', also: hour([.46, .36, .90]) }],
    regalia: ['store', { of: 'v_tenfold_chest v_tenfold_bundle v_tenfold_idol', also: hour([1.0, .78, .26]) }], waiting: ['line', { of: 'v_tenfold_tomb_b v_tenfold_tomb_c', small: 'v_tenfold_bones v_tenfold_shroud', blood: 2, also: hour([.90, .22, .14]) }], midnight: ['ring', { of: 'v_tenfold_post', end: 'v_tenfold_tomb_a', tall: true, also: hour([.40, .52, .95]) }],
  },
  packs: 'v_tenfold_lid 2-3; v_tenfold_queue 1-2; v_tenfold_wind 1 + v_tenfold_lid 2; v_tenfold_queue 1 + v_tenfold_lid 1; v_tenfold_wind 1 + v_tenfold_queue 1', more: { stair: 'v_tenfold_stair' },
});
