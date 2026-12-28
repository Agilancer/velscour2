// The Ziggurat of the Sun as a place: seven steps of copper with the great stair winding round them, workshops on the terraces, and nothing beyond the parapet but the morning.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const zigg = kit({
  name: 'copper_ziggurat', things, country: 'climb', plan: { up: 28, way: 'round', storey: 2, width: 2, broken: 0, landings: 7, landing: [5, 6], side: 1, flank: 0 },
  under: { of: 'cloud', y: -10, colour: '#17322e', crest: '#3c6a60', foam: '#c88a58', swell: .4, speed: .4 },
  floors: 'zigg_a zigg_b zigg_c', across: [4.2, 3.6, 3.8], bright: 1.12, mote: '#ffb070', brick: 'zigg_a', rail: 'merlon', railBright: 1.3, inlay: 'middle 1.0', earth: 'patches .3', water: 0,
  shine: { v_zigg_great: [2.8, '#ff9a4a', 40, 0, 1.4] },
  first: ['gate', { of: 'v_zigg_stub', end: 'v_zigg_mould' }], last: ['arena', { of: 'v_zigg_great', ring: 'v_zigg_stub v_zigg_face v_zigg_post', many: 9, glow: '#ff9a4a' }],
  rooms: {
    pour: ['workshop', { end: 'v_zigg_mould', of: 'v_zigg_crucible v_zigg_coal' }], bells: ['ring', { of: 'v_zigg_bell v_zigg_face', end: 'v_zigg_stub' }], altar: ['shrine', { end: 'v_zigg_mould', of: 'v_zigg_face', light: 'v_zigg_lamp_c', blood: 2 }],
    stock: ['cells', { of: 'v_zigg_crate:2 v_zigg_ingots', end: 'v_zigg_bell' }], polishers: ['avenue', { of: 'v_zigg_post', end: 'v_zigg_mould', tall: true }], failed: ['heap', { end: 'v_zigg_mould', of: 'v_zigg_wheel v_zigg_urn v_zigg_face', blood: 2 }],
  },
  packs: 'v_zigg_cast 2-3; v_zigg_bull 1 + v_zigg_cast 1; v_zigg_priest 1 + v_zigg_cast 2; v_zigg_bull 2; v_zigg_priest 1 + v_zigg_bull 1', more: { stair: 'v_zigg_stair' },
});
