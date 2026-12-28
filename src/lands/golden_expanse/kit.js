// The Golden Expanse as a place: fields of gold on cobalt, a causeway of great slabs from one to the next, obelisks, and no wall anywhere.
import { kit } from '../quickkit.js';
export const noon = kit({
  name: 'golden_expanse', country: 'open', floors: 'noon_a noon_b noon_c', across: [3.8, 3.6, 4.0], bright: 1.2, mote: '#ffeec0', brick: 'noon_c', railBright: 1.2, inlay: 'runner 1.2', earth: 'patches .5', water: 0,
  trees: 'v_noon_obelisk_a:2 v_noon_obelisk_b:2', weeds: 'v_noon_weed', low: 'v_noon_low', posts: 'v_noon_post', stubs: 'v_noon_stub', small: 'v_noon_urn:2 v_noon_idol v_noon_coffin v_noon_chest v_noon_pot:2 v_noon_cairn v_noon_shroud v_noon_arms',
  lamps: { stand: ['v_noon_lamp_a', 1.7, '#ffd980', { p: 14, r: 7 }], floor: ['v_noon_lamp_c', .4, '#ffd980', { p: 10, r: 5 }], as: '#ffd980' },
  sizes: { v_noon_great: 3.6, v_noon_gate: 2.4, v_noon_altar: 1.5, v_noon_post: .8, v_noon_stub: .8, v_noon_low: 1.3, v_noon_obelisk_a: .9, v_noon_obelisk_b: .95 },
  first: ['gate', { of: 'v_noon_gate', through: true }], last: ['arena', { of: 'v_noon_great', ring: 'v_noon_stub:2 v_noon_urn v_noon_lamp_a', many: 9, glow: '#ffd980', floor: 'middle' }],
  rooms: {
    obelisks: ['avenue', { of: 'v_noon_obelisk_a v_noon_obelisk_b', tall: true, end: 'v_noon_altar' }], legion: ['rows', { of: 'v_noon_stub:2 v_noon_arms', end: 'v_noon_altar' }], dial: ['ring', { of: 'v_noon_stub', end: 'v_noon_obelisk_a', floor: 'inlay' }],
    gate: ['crossing', { end: 'v_noon_gate', of: 'v_noon_post' }], fallen: ['ruin', { of: 'v_noon_low', end: 'v_noon_altar' }], hoard: ['heap', { end: 'v_noon_chest', of: 'v_noon_urn v_noon_low v_noon_stub', floor: 'earth' }], coffins: ['graves', { of: 'v_noon_stub v_noon_coffin', end: 'v_noon_obelisk_b' }],
  },
  packs: 'v_noon_heap 3-4; v_noon_legionary 2; v_noon_priest 1 + v_noon_heap 2-3; v_noon_legionary 2 + v_noon_priest 1; v_noon_heap 2 + v_noon_legionary 1', more: { stair: 'v_noon_stair', heights: { like: 'steep', stone: 'noon_c', climb: .9, most: 2 } },
});
