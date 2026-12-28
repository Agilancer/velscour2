// The Ten Floodgates as a place: the crown of a dam and down through it, grey granite and gates in red lead, a gale over all of it, and at the end the one that leaks.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const sluice = kit({
  name: 'ten_floodgates', things, country: 'walled', heights: 'steep', floors: 'sluice_a sluice_b sluice_c', across: [4.4, 3.6, 4.0], bright: 1.2, mote: '#d0dce2', brick: 'sluice_a', rail: 'coping', inlay: 'patches .35', earth: 'runner 1.4', water: .3, path: [7, 8],
  first: ['gate', { of: 'v_sluice_stub', end: 'v_sluice_crank' }], last: ['arena', { of: 'v_sluice_great', ring: 'v_sluice_stub:2 v_sluice_barrel v_sluice_bundle', many: 9, glow: '#ffb85a' }],
  rooms: {
    crank: ['workshop', { end: 'v_sluice_crank', of: 'v_sluice_barrel v_sluice_crate' }], gatehall: ['avenue', { of: 'v_sluice_post', end: 'v_sluice_crank', tall: true }], basin: ['pool', { of: 'v_sluice_stub', end: 'v_sluice_crank' }],
    stores: ['stacks', { of: 'v_sluice_crate v_sluice_barrel', end: 'v_sluice_chest' }], dock: ['wreck', { end: 'v_sluice_wheel', of: 'v_sluice_bundle v_sluice_fish', blood: 2 }], pile: ['crossing', { of: 'v_sluice_stub', end: 'v_sluice_crank', blood: 2 }],
  },
  packs: 'v_sluice_warden 2-3; v_sluice_engineer 1 + v_sluice_warden 1-2; v_sluice_beaver 1-2; v_sluice_beaver 1 + v_sluice_warden 2; v_sluice_engineer 2', more: { stair: 'v_sluice_stair' },
});
