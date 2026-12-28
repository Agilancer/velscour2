// Wreckers' Cove as a place: caves of mussel-blue rock mended with hulls, water between all of them, and three lamps that say harbour where there is none.
import { kit } from '../quickkit.js'; import { things } from './things.js'; import { sea, round } from '../dawnwake/sea.js';
export const cove = kit({
  name: 'wreckers_cove', things, country: 'walled', heights: 'steep', floors: 'cove_a cove_b cove_c', across: [3.4, 4.0, 3.6], bright: 1.6, mote: '#c8ccf0', brick: 'cove_b', rail: 'rock', inlay: 'patches .45', earth: 'patches .5', water: .45,
  after: round(sea({ y: -1.5, colour: '#070a1a', crest: '#39406a', foam: '#b8bc7a', swell: .34, foamy: .5, speed: .8 })),
  walls: 'v_cove_wall_a:3 v_cove_wall_b:1.8 v_cove_wall_c:1.2', shine: { v_cove_false: [2.4, '#ecea3c', 34, .7, 0], v_cove_great: [2.9, '#ecea3c', 40, 0, 1.6], v_cove_hull: [.5, '#ecea3c', 10, 0, 1] },
  sizes: { v_cove_great: 3.0, v_cove_hull: 2.2, v_cove_false: .8 },
  first: ['gate', { of: 'v_cove_stub', end: 'v_cove_hull' }], last: ['arena', { of: 'v_cove_great', ring: 'v_cove_anchor v_cove_shells:2 v_cove_low', many: 8, glow: '#ecea3c' }],
  rooms: {
    lamp: ['crossing', { end: 'v_cove_false', of: 'v_cove_stub v_cove_shells' }], cabin: ['corner', { end: 'v_cove_hull', of: 'v_cove_crate v_cove_barrel' }], gully: ['pool', { end: 'v_cove_false', of: 'v_cove_low v_cove_anchor' }],
    takings: ['store', { of: 'v_cove_crate v_cove_chest v_cove_barrel:2' }], mooring: ['wreck', { end: 'v_cove_false', of: 'v_cove_bones v_cove_basket', blood: 2 }], drying: ['avenue', { of: 'v_cove_stub', end: 'v_cove_hull', light: 'v_cove_lamp_c' }],
  },
  packs: 'v_cove_limpets 3-4; v_cove_lured 2; v_cove_crab 1 + v_cove_limpets 2; v_cove_lured 2 + v_cove_limpets 2; v_cove_crab 2', more: { stair: 'v_cove_stair' },
});
