// Hexenmere as a place: columns of black basalt with violet only in the wet of them, windows of green lead, a throne that faces the wall, and bowls that burn absinthe.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const hexen = kit({
  name: 'hexenmere', things, country: 'walled', heights: 'steep', floors: 'hexen_a hexen_b hexen_c', across: [4.0, 3.6, 3.6], bright: 1.05, mote: '#d2e6a8', brick: 'hexen_a', rail: 'hex', inlay: 'patches .4', earth: 'middle + patches .2', water: .2, path: [6, 7],
  first: ['gate', { of: 'v_hexen_stub', end: 'v_hexen_toad' }], last: ['arena', { of: 'v_hexen_great', ring: 'v_hexen_stub:2 v_hexen_pot v_hexen_toad', many: 9, glow: '#b4dc6a' }],
  rooms: {
    throne: ['shrine', { end: 'v_hexen_throne', of: 'v_hexen_toad' }], kitchen: ['workshop', { end: 'v_hexen_pot', of: 'v_hexen_pot v_hexen_urn v_hexen_bottles', blood: 2 }], ninth: ['ring', { of: 'v_hexen_pot', end: 'v_hexen_wheel' }],
    guess: ['stacks', { of: 'v_hexen_books v_hexen_chest', end: 'v_hexen_throne' }], columns: ['avenue', { of: 'v_hexen_post', end: 'v_hexen_throne', tall: true }], wager: ['crossing', { of: 'v_hexen_stub', end: 'v_hexen_lamp_a', blood: 2 }],
  },
  packs: 'v_hexen_knight 2-3; v_hexen_cat 2; v_hexen_three 1 + v_hexen_knight 1-2; v_hexen_cat 1 + v_hexen_knight 2; v_hexen_three 1 + v_hexen_cat 1', more: { stair: 'v_hexen_stair' },
});
