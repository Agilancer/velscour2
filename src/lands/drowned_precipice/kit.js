// The Drowned Precipice as a place: slabs of wet slate behind a waterfall, iron posts and a chain, foam that lights everything from below.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const ledge = kit({
  name: 'drowned_precipice', things, country: 'climb', plan: { up: 26, way: 'switchback', storey: 2, width: 1.5, broken: .35, landings: 6, landing: [4, 5], side: 1, flank: 1 },
  under: { of: 'sea', y: -10, colour: '#2c5a5c', crest: '#a8d4cc', foam: '#e6f6f0', swell: .6, speed: 1.4 },
  floors: 'ledge_a ledge_b ledge_c', across: [4.0, 3.6, 3.6], bright: 1.3, mote: '#c8eee6', brick: 'ledge_a', rail: 'rock', inlay: 'patches .3', earth: 'patches .3', water: .2, trees: 'v_ledge_post',
  first: ['gate', { of: 'v_ledge_stub', end: 'v_ledge_anchor' }], last: ['arena', { of: 'v_ledge_great', ring: 'v_ledge_shells:2 v_ledge_barrel v_ledge_stub', many: 7, glow: '#bff4e6' }],
  rooms: {
    mill: ['corner', { end: 'v_ledge_mill', of: 'v_ledge_crate v_ledge_barrel' }], ferry: ['wreck', { end: 'v_ledge_anchor', of: 'v_ledge_barrel v_ledge_crate', blood: 2 }], niche: ['shrine', { end: 'v_ledge_cairn', of: 'v_ledge_shells', light: 'v_ledge_lamp_c' }],
    posts: ['avenue', { of: 'v_ledge_stub', end: 'v_ledge_bones' }], catch: ['ring', { of: 'v_ledge_fish v_ledge_bucket', end: 'v_ledge_cairn' }], slab: ['crossing', { of: 'v_ledge_stub', end: 'v_ledge_mill', light: 'v_ledge_lamp_c' }],
  },
  packs: 'v_ledge_faller 2-3; v_ledge_salmon 1 + v_ledge_faller 1; v_ledge_eel 1-2; v_ledge_eel 1 + v_ledge_faller 2; v_ledge_salmon 2', more: { stair: 'v_ledge_stair' },
});
