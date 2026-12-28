// The Storm Sands as a place: wet dunes, a thicket of glass trees where the bolts have gone in, copper poles that somebody put up against it, and the pyramid that hangs over itself.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const djinn = kit({
  name: 'storm_sands', things, country: 'open', floors: 'djinn_a djinn_b djinn_c', across: [4.0, 3.6, 3.8], bright: 1.6, mote: '#d8c8ff', brick: 'djinn_c', rail: 'rock', railBright: 1.2, inlay: 'patches .5', earth: 'middle .8', water: .35,
  trees: 'v_djinn_tree_a:3 v_djinn_tree_b:3 v_djinn_pole:.6', shine: { v_djinn_great: [2.1, '#b49cff', 34], v_djinn_well: [1.0, '#b49cff', 16], v_djinn_tree_a: [1.6, '#b49cff', 5] },
  first: ['gate', { of: 'v_djinn_pole', end: 'v_djinn_tree_b' }], last: ['arena', { of: 'v_djinn_great', ring: 'v_djinn_stub:2 v_djinn_tree_b v_djinn_pole', many: 9, glow: '#b49cff' }],
  rooms: {
    poles: ['avenue', { of: 'v_djinn_pole', end: 'v_djinn_tree_a', tall: true }], well: ['ring', { of: 'v_djinn_stub', end: 'v_djinn_well' }], thicket: ['grove', { of: 'v_djinn_tree_a v_djinn_tree_b', end: 'v_djinn_geode' }],
    camp: ['camp', { of: 'v_djinn_crate v_djinn_bundle', fire: 'v_djinn_lamp_a', blood: 2 }], pool: ['pool', { of: 'v_djinn_low', end: 'v_djinn_tree_b', wet: .9 }], caught: ['line', { of: 'v_djinn_ice', small: 'v_djinn_cage v_djinn_bones', blood: 2 }], scree: ['field', { of: 'v_djinn_stub v_djinn_geode', light: 'v_djinn_lamp_c' }],
  },
  packs: 'v_djinn_grown 2-3; v_djinn_zigzag 2; v_djinn_tortoise 1 + v_djinn_grown 1; v_djinn_zigzag 1 + v_djinn_grown 2; v_djinn_tortoise 1 + v_djinn_zigzag 1', more: { stair: 'v_djinn_stair', heights: { like: 'steep', stone: 'djinn_c' } },
});
