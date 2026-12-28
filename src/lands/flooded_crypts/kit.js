// The Flooded Crypts as a place: rose salt over graves of ink, doors of coffins, candles that burn downwards, and a steeple with its point to the floor.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const cistern = kit({
  name: 'flooded_crypts', things, country: 'walled', heights: 'steep', floors: 'cistern_a cistern_b cistern_c', across: [3.8, 3.6, 4.0], bright: 1.1, mote: '#f0ccd0', brick: 'cistern_b', rail: 'coping', inlay: 'patches 1.1', earth: 'middle + edges .4', water: .2, path: [7, 8],
  first: ['gate', { of: 'v_cistern_stub', end: 'v_cistern_bell' }], last: ['arena', { of: 'v_cistern_great', ring: 'v_cistern_coffin v_cistern_geode:2 v_cistern_stub', many: 9, glow: '#ffb48c' }],
  rooms: {
    graves: ['graves', { of: 'v_cistern_stone v_cistern_coffin', end: 'v_cistern_altar' }], font: ['pool', { of: 'v_cistern_geode', end: 'v_cistern_bell' }], mass: ['shrine', { end: 'v_cistern_altar', of: 'v_cistern_shroud', blood: 2 }],
    salt: ['ring', { of: 'v_cistern_stub v_cistern_geode', end: 'v_cistern_coffin' }], cells: ['cells', { of: 'v_cistern_coffin', end: 'v_cistern_stub' }], bells: ['avenue', { of: 'v_cistern_stub', end: 'v_cistern_bell', light: 'v_cistern_lamp_c' }],
  },
  packs: 'v_cistern_confessor 2-3; v_cistern_attendant 1 + v_cistern_confessor 1-2; v_cistern_lung 2; v_cistern_lung 1 + v_cistern_confessor 2; v_cistern_attendant 2', more: { stair: 'v_cistern_stair' },
});
