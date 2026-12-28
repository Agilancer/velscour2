// The Red Canyon Tombs as a place: ledges of striped stone to and fro across a gorge, boards over the gaps, tombs in the walls, blue below and gold above.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** Where the strip of sun reaches down. */
const sun = (u, v, r = 1.7) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.95, .62, .24] }); };
export const gulch = kit({
  name: 'red_canyon_tombs', things, country: 'climb', plan: { up: 34, way: 'zigzag', storey: 2, width: 1, broken: .6, landings: 7, landing: [4, 5], side: 1, flank: 1 },
  under: { of: 'cloud', y: -11, colour: '#1c3450', crest: '#4a6c92', foam: '#8caac8', swell: .5, speed: .5 },
  floors: 'gulch_a gulch_b gulch_c', across: [3.8, 3.4, 3.4], bright: 1.17, mote: '#ffd8a0', brick: 'gulch_a', rail: 'rock', railBright: 1.2, inlay: 'patches .25', earth: 'edges .6', water: 0,
  first: ['gate', { of: 'v_gulch_stub', end: 'v_gulch_coffin', also: sun(.6, .8) }], last: ['arena', { of: 'v_gulch_great', ring: 'v_gulch_stub v_gulch_urn v_gulch_low', many: 7, glow: '#ffc870', also: sun(-2.6, .4, 2) }],
  rooms: {
    painted: ['cells', { of: 'v_gulch_coffin v_gulch_urn', end: 'v_gulch_cairn', also: sun(.8, 0) }], keeper: ['crossing', { of: 'v_gulch_stub', end: 'v_gulch_counter' }], sleepers: ['rows', { of: 'v_gulch_shroud', end: 'v_gulch_coffin', blood: 2, also: sun(-.6, .9) }],
    larder: ['corner', { end: 'v_gulch_low', of: 'v_gulch_jar v_gulch_basket' }], shrine: ['shrine', { end: 'v_gulch_coffin', of: 'v_gulch_pot', light: 'v_gulch_lamp_c', also: sun(0, 1) }], fallen: ['wreck', { end: 'v_gulch_counter', of: 'v_gulch_bones v_gulch_urn', blood: 2 }],
  },
  packs: 'v_gulch_knee 2-3; v_gulch_jackal 2; v_gulch_keeper 1 + v_gulch_knee 1; v_gulch_jackal 1 + v_gulch_knee 2; v_gulch_keeper 1 + v_gulch_jackal 1', more: { stair: 'v_gulch_stair' },
});
