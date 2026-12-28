// The Great Hunt of the Fen as a place: black peat with white cotton on it, birches, a star in every pool, and at the end the hole she came out of.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const mire = kit({
  name: 'mire_mother_hunt', things, country: 'hunt', plan: { ring: 7, wide: 1.15, spurs: 3, trail: 1.4, broken: 'v_mire_snag' },
  floors: 'mire_a mire_b mire_c', across: [4.0, 3.6, 3.6], bright: 1.15, mote: '#f0e4c0', brick: 'mire_c', railBright: 1.1, inlay: 'patches .5', earth: 'patches .4', water: .45,
  trees: 'v_mire_birch:3 v_mire_snag:2', weeds: 'v_mire_cotton:3 v_mire_sedge:2',
  first: ['gate', { of: 'v_mire_stub', end: 'v_mire_raft' }], last: ['arena', { of: 'v_mire_great', ring: 'v_mire_stub:2 v_mire_bones v_mire_toad:2', many: 8, glow: '#ffcf5a' }],
  rooms: {
    island: ['grove', { of: 'v_mire_birch', end: 'v_mire_nest' }], eye: ['pool', { of: 'v_mire_stub v_mire_toad', end: 'v_mire_stump' }], landing: ['camp', { of: 'v_mire_sack v_mire_barrel', fire: 'v_mire_lamp_c' }],
    raft: ['wreck', { end: 'v_mire_raft', of: 'v_mire_basket v_mire_barrel', blood: 2 }], turf: ['store', { of: 'v_mire_turf', end: 'v_mire_stub' }], stars: ['ring', { of: 'v_mire_stub', end: 'v_mire_bones', light: 'v_mire_lamp_c', blood: 2 }],
  },
  packs: 'v_mire_spawn 3-4; v_mire_cotton_woman 2; v_mire_pony 1 + v_mire_spawn 2; v_mire_cotton_woman 1 + v_mire_spawn 2; v_mire_pony 2', more: { stair: 'v_mire_stair' },
});
