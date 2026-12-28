// The Moonlit Barrens as a place: silver sand that comes and goes like water, roofs of tombs and pieces of paving for islands, mooring posts, boats that lie dry until the bell.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const ebb = kit({
  name: 'moonlit_barrens', country: 'open', things, floors: 'ebb_a ebb_b ebb_c', across: [4.4, 3.8, 4.0], bright: .85, mote: '#dce8ff', brick: 'ebb_c', railBright: 1.1, inlay: 'middle 1.1 + runner .6', earth: 'edges .8 + patches .4', water: .3,
  trees: 'v_ebb_tomb:1.6 v_ebb_mooring:2.4', low: 'v_ebb_low', small: 'v_ebb_coffin v_ebb_urn:2 v_ebb_chest v_ebb_shroud:1.5 v_ebb_barrel v_ebb_shells:2 v_ebb_anchor v_ebb_idol v_ebb_bones:1.5',
  lamps: { stand: 'v_ebb_lamp_a', floor: 'v_ebb_lamp_c', as: '#a8f0e8' }, shine: { v_ebb_great: [2.0, '#dcf0ff', 40, .4, 2.8] },
  sizes: { v_ebb_great: 3.4, v_ebb_tomb: 1.7, v_ebb_mooring: .8, v_ebb_boat: 1.8, v_ebb_door: 1.7, v_ebb_low: 1.3, v_ebb_post: .8, v_ebb_stub: .8 },
  first: ['gate', { of: 'v_ebb_door' }], last: ['arena', { of: 'v_ebb_great', ring: 'v_ebb_mooring v_ebb_stub v_ebb_shells', many: 9, glow: '#dcf0ff' }],
  rooms: {
    street: ['line', { of: 'v_ebb_door', blood: 2 }], roofs: ['field', { of: 'v_ebb_tomb', gap: 1.6 }], harbour: ['avenue', { of: 'v_ebb_mooring', tall: true, end: 'v_ebb_boat' }], stranded: ['wreck', { end: 'v_ebb_boat', of: 'v_ebb_barrel v_ebb_shells v_ebb_shroud', blood: 2 }],
    columns: ['ring', { of: 'v_ebb_stub', end: 'v_ebb_tomb', floor: 'inlay' }], hollow: ['pool', { of: 'v_ebb_mooring v_ebb_low', end: 'v_ebb_door', wet: .8 }],
  },
  packs: 'v_ebb_jackal 2-3; v_ebb_scribe 1 + v_ebb_jackal 1; v_ebb_snail 1-2; v_ebb_scribe 1 + v_ebb_snail 1; v_ebb_jackal 2 + v_ebb_snail 1', more: { stair: 'v_ebb_stair', heights: { stone: 'ebb_c', ledge: 'coping', climb: .85, most: 2 } },
});
