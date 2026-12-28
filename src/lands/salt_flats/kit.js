// The Salt Flats of Ur as a place: pans of rose salt with a finger of water in them, ridges from one to the next, and the dead of all ages standing about in it, not quite still.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** The light lies in the water: a glow from underneath. */
const under = (u = 0, v = 0, r = 2.4) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.16, .36, .42] }); }, DEAD = 'v_saline_dead_a:2 v_saline_dead_b v_saline_dead_c';
export const saline = kit({
  name: 'salt_flats', things, country: 'open', floors: 'saline_a saline_b saline_c', across: [4.2, 3.6, 3.8], bright: 1.05, mote: '#c4f0fa', brick: 'saline_c', railBright: 1.2, inlay: 'paths 1.1', earth: 'middle .8 + patches .3', water: .55,
  trees: 'v_saline_post:2 v_saline_dead_a v_saline_dead_b', shine: { v_saline_great: [3.2, '#ff4044', 16, 0, 1.4] },
  first: ['gate', { of: 'v_saline_stub', end: 'v_saline_dead_b', also: under() }], last: ['arena', { of: 'v_saline_great', ring: 'v_saline_dead_a v_saline_dead_c v_saline_stub', many: 9, glow: '#8cc6d2', also: under(0, 0, 3.6) }],
  rooms: {
    pointing: ['ring', { of: DEAD, end: 'v_saline_stub', also: under(0, 0, 3) }], boats: ['wreck', { end: 'v_saline_boat', of: 'v_saline_basket v_saline_boatlet', wet: .9, blood: 2 }], pans: ['pool', { of: 'v_saline_stub', end: 'v_saline_dead_c', also: under() }],
    works: ['camp', { of: 'v_saline_sack v_saline_rakes', fire: 'v_saline_lamp_a' }], queue: ['line', { of: DEAD, small: 'v_saline_urn', blood: 2, also: under(0, -1) }], ridge: ['avenue', { of: 'v_saline_post', end: 'v_saline_dead_a', tall: true }], drowned: ['rows', { of: DEAD, end: 'v_saline_boat', also: under(0, 1) }],
  },
  packs: 'v_saline_statue 3-4; v_saline_wader 1-2; v_saline_cube 1 + v_saline_statue 2; v_saline_wader 1 + v_saline_statue 2; v_saline_cube 1 + v_saline_wader 1', more: { stair: 'v_saline_stair', heights: { like: 'gentle', stone: 'saline_c', climb: .8 } },
});
