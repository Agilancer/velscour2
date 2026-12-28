// The Buried Observatory as a place: every room a part of one brass machine, ink behind it, nail heads for stars, and a crank here and there that sends their eyes elsewhere.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** A pinhole in the dome. */
const pin = (u = 0, v = 0, r = 1.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.50, .44, .30] }); };
export const azimuth = kit({
  name: 'astronomy_halls', country: 'walled', things, floors: 'azimuth_a azimuth_b azimuth_c', across: [3.8, 3.4, 3.4], bright: 1.4, mote: '#ffe4a8', brick: 'azimuth_a', rail: 'baluster', railBright: 1.3, inlay: 'middle 1', earth: 'edges .7', water: .05,
  walls: 'v_azimuth_wall_a:2.4 v_azimuth_wall_b:2 v_azimuth_wall_c:2', small: 'v_azimuth_crate v_azimuth_books:1.6 v_azimuth_lens:1.6 v_azimuth_wheel:1.6 v_azimuth_chest v_azimuth_urn v_azimuth_cage v_azimuth_charts:1.6 v_azimuth_bones',
  lamps: { stand: 'v_azimuth_lamp_a', wall: 'v_azimuth_lamp_b', floor: 'v_azimuth_lamp_c', as: '#ffe4a8' }, shine: { v_azimuth_great: [2.5, '#ffd890', 46, 0, 1.0], v_azimuth_crank: [1.4, '#ff3018', 8, 0, .6] },
  sizes: { v_azimuth_great: 3.0, v_azimuth_scope: 1.6, v_azimuth_globe: 1.1, v_azimuth_crank: .8, v_azimuth_post: .7, v_azimuth_stub: .8 },
  first: ['gate', { of: 'v_azimuth_globe', also: pin(0, 0) }], last: ['arena', { of: 'v_azimuth_great', ring: 'v_azimuth_crank v_azimuth_stub v_azimuth_lamp_a', many: 9, glow: '#ffd890', floor: 'middle' }],
  rooms: {
    chairs: ['corner', { end: 'v_azimuth_scope', of: 'v_azimuth_books v_azimuth_crank', also: pin(.5, .5) }], globes: ['rows', { of: 'v_azimuth_globe', end: 'v_azimuth_crank', also: pin(-1, 1) }], charts: ['stacks', { of: 'v_azimuth_low v_azimuth_charts v_azimuth_books', end: 'v_azimuth_crank' }],
    wheels: ['workshop', { end: 'v_azimuth_crank', of: 'v_azimuth_wheel v_azimuth_stub v_azimuth_crate', blood: 2, also: pin(1, 0) }], lenses: ['ring', { of: 'v_azimuth_lamp_a v_azimuth_lens', end: 'v_azimuth_globe', also: pin(0, 0, 2.4) }], meridian: ['avenue', { of: 'v_azimuth_scope', tall: true, end: 'v_azimuth_globe', also: pin(0, -1) }],
  },
  packs: 'v_azimuth_keeper 2-3; v_azimuth_mantis 2; v_azimuth_golem 1 + v_azimuth_keeper 1; v_azimuth_mantis 1 + v_azimuth_keeper 2; v_azimuth_golem 1 + v_azimuth_mantis 1', more: { stair: 'v_azimuth_stair', heights: { like: 'terraces', stone: 'azimuth_a', ledge: 'coping', climb: .9, most: 2 } },
});
