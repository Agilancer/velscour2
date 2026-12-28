// The Great Pyramid of Khepra as a place: black courts one below the other, great stairs between them, ochre and glaze along the walls, and in every court a mirror.
import { kit } from '../quickkit.js';
/** The ray, where a mirror has sent it. */
const ray = (u = 0, v = 0, r = 2.4) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.62, .46, .20] }); };
export const khep = kit({
  name: 'pyramid_khepra', country: 'walled', floors: 'khep_a khep_b khep_c', across: [3.6, 3.4, 3.2], bright: 1.57, mote: '#ffdc98', brick: 'khep_a', rail: 'coping', railBright: 1.3, inlay: 'runner .9', earth: 'edges .7', water: 0,
  walls: 'v_khep_wall_a:3 v_khep_wall_b:1.4 v_khep_wall_c:1.4', posts: 'v_khep_post', stubs: 'v_khep_stub', low: 'v_khep_low', beyond: 'v_khep_beyond', small: 'v_khep_canopic:2 v_khep_coffin v_khep_jar:2 v_khep_chest v_khep_shroud v_khep_idol v_khep_basket v_khep_scrolls',
  lamps: { stand: ['v_khep_lamp_a', 1.7, '#ffe2a0', { p: 18, r: 7.5 }], wall: ['v_khep_lamp_b', 2.2, '#ffc060', { p: 15, r: 7 }], floor: ['v_khep_lamp_c', .4, '#ffc060', { p: 13, r: 6 }], as: '#ffc060' },
  shine: { v_khep_great: [2.7, '#ffcc70', 40, 0, 2.6] }, sizes: { v_khep_great: 3.0, v_khep_bier: 1.6, v_khep_king: 1.4, v_khep_post: .8, v_khep_stub: .8, v_khep_low: 1.3 },
  first: ['gate', { of: 'v_khep_king', also: ray(0, 0) }], last: ['arena', { of: 'v_khep_great', ring: 'v_khep_stub v_khep_lamp_a v_khep_canopic', many: 9, glow: '#ffcc70', also: ray(2.5, 3.5, 2.4) }],
  rooms: {
    porters: ['store', { of: 'v_khep_low v_khep_stub v_khep_jar', also: ray(1, 0) }], bakers: ['workshop', { end: 'v_khep_bier', of: 'v_khep_jar v_khep_basket', also: ray(-1, .5) }], archers: ['rows', { of: 'v_khep_stub:2 v_khep_coffin', end: 'v_khep_king', also: ray(0, -1) }],
    knew: ['cells', { of: 'v_khep_stub v_khep_coffin', end: 'v_khep_bier', blood: 2 }], kings: ['avenue', { of: 'v_khep_king', tall: true, end: 'v_khep_lamp_a', also: ray(0, 1) }], mirrors: ['ring', { of: 'v_khep_lamp_a', end: 'v_khep_bier', also: ray(0, 0, 3) }], washers: ['shrine', { end: 'v_khep_king', of: 'v_khep_shroud v_khep_canopic', blood: 2 }],
  },
  packs: 'v_khep_courtier 3; v_khep_jarling 2-3; v_khep_knight 1 + v_khep_courtier 2; v_khep_jarling 2 + v_khep_courtier 1; v_khep_knight 2', more: { stair: 'v_khep_stair', heights: { like: 'steep', stone: 'khep_a', ledge: 'coping', climb: 1, most: 3 } },
});
