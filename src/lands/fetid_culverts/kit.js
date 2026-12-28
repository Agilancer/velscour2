// The Fetid Culverts as a place: short, wide pipes of ribbed iron, a crust of cold grease in them, a shaft in the roof of every second one, and bars of day on the floor.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** The day, through a grating a long way up. */
const day = (...P) => (o, A, W) => P.forEach(([u, v, r]) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.24, .34, .48] }); });
export const grate = kit({
  name: 'fetid_culverts', country: 'walled', things, floors: 'grate_a grate_b grate_c', across: [3.6, 3.4, 2.8], bright: 1.35, mote: '#b8d4ec', brick: 'grate_a', rail: 'coping', railBright: 1.2, path: [5, 6], side: 1,
  inlay: 'middle .8', earth: 'patches .35 + edges .5', water: .35,
  walls: 'v_grate_wall_a:3 v_grate_wall_b:2 v_grate_wall_c:2', small: 'v_grate_pot:1.5 v_grate_basket:2 v_grate_jar:2 v_grate_bottles v_grate_chest v_grate_cage v_grate_barrel v_grate_wheel v_grate_bell',
  lamps: { stand: 'v_grate_lamp_a', wall: 'v_grate_lamp_b', floor: 'v_grate_lamp_c', as: '#a8ccec' }, shine: { v_grate_great: [2.4, '#a8ccec', 34, 0, 2.2] },
  heights: 'terraces', stair: 'v_grate_stair',
  first: ['gate', { of: 'v_grate_stub', end: 'v_grate_heap', also: day([0, 0, 2.4]) }], last: ['arena', { of: 'v_grate_great', ring: 'v_grate_wheel v_grate_barrel v_grate_stub', many: 7, glow: '#a8ccec', also: day([-1, -1, 3], [3.4, 1.5, 1.6]) }],
  rooms: {
    breakfast: ['feast', { of: 'v_grate_table', end: 'v_grate_heap', also: day([.4, .6, 2.2]) }], shaft: ['heap', { end: 'v_grate_heap', of: 'v_grate_basket v_grate_pot', also: day([0, .4, 3]) }], lost: ['store', { of: 'v_grate_chest v_grate_basket:2 v_grate_jar', also: day([-1.6, 0, 1.6]) }],
    joint: ['crossing', { end: 'v_grate_bell', of: 'v_grate_stub', also: day([-1.8, -1, 1.5], [1.8, 1, 1.5]) }], cages: ['line', { of: 'v_grate_cage v_grate_barrel', blood: 2 }], grease: ['nest', { of: 'v_grate_jar v_grate_pot', end: 'v_grate_heap', floor: 'earth', also: day([1.4, 0, 1.8]) }],
  },
  packs: 'v_grate_gnawer 3-4; v_grate_wig 2; v_grate_gnawer 2 + v_grate_peg 1; v_grate_wig 1 + v_grate_gnawer 2; v_grate_peg 1 + v_grate_wig 1', more: { tops: [4.4, 6.8] },
});
