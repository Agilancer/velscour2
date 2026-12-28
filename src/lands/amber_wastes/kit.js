// The Amber Wastes as a place: glass dunes one can look into, melted gullies between them, a way of burnt resin, and blocks in which something is still jumping.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const resin = kit({
  name: 'amber_wastes', country: 'open', things, floors: 'resin_a resin_b resin_c', across: [4.2, 3.8, 3.6], bright: 1.55, mote: '#ffc060', brick: 'resin_c', railBright: 1.2, inlay: 'middle .8', earth: 'patches .7 + edges .5', water: .1,
  trees: 'v_resin_dune:3 v_resin_spire:2', low: 'v_resin_low', small: 'v_resin_geode:2 v_resin_lump:2 v_resin_crate v_resin_chest v_resin_pot v_resin_bones:1.5 v_resin_bole v_resin_flasks v_resin_arms',
  lamps: { stand: 'v_resin_lamp_a', floor: 'v_resin_lamp_c', as: '#ffa028' }, shine: { v_resin_great: [2.0, '#ffa028', 44, -.4, 2.6], v_resin_block: [1.2, '#ff9820', 18, 0, 1.0], v_resin_dune: [2.2, '#ff9820', 9, .8, .6] },
  sizes: { v_resin_great: 3.2, v_resin_dune: 1.5, v_resin_spire: .9, v_resin_block: 1.5, v_resin_camp: 1.8, v_resin_low: 1.2 },
  first: ['gate', { of: 'v_resin_spire', end: 'v_resin_block' }], last: ['arena', { of: 'v_resin_great', ring: 'v_resin_spire v_resin_stub v_resin_geode', many: 9, glow: '#ffa028' }],
  rooms: {
    caught: ['field', { of: 'v_resin_block', gap: 2.0, light: 'v_resin_lamp_c' }], hunt: ['ring', { of: 'v_resin_spire', end: 'v_resin_block', tall: true, blood: 2 }], thaw: ['pool', { of: 'v_resin_stub v_resin_low', end: 'v_resin_block', wet: .8 }],
    jeweller: ['camp', { of: 'v_resin_camp', fire: 'v_resin_lamp_c', small: 'v_resin_geode:3 v_resin_flasks v_resin_chest' }], stumps: ['grove', { of: 'v_resin_stub', end: 'v_resin_lamp_a', floor: 'earth' }], crest: ['avenue', { of: 'v_resin_dune', tall: true, end: 'v_resin_block' }],
  },
  packs: 'v_resin_halfman 2-3; v_resin_gnat 2-3; v_resin_halfman 2 + v_resin_gnat 1; v_resin_stump 1 + v_resin_halfman 1; v_resin_stump 1 + v_resin_gnat 2', more: { stair: 'v_resin_stair', heights: { stone: 'resin_c', ledge: 'rock', climb: .9, most: 2 } },
});
