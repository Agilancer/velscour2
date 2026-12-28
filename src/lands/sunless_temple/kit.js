// The Temple of the Sunless Dynasty as a place: long halls in lapis, one always below the last, nail heads for stars, bedrooms between them, and lamps that make it darker.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const lapis = kit({
  name: 'sunless_temple', country: 'walled', things, floors: 'lapis_a lapis_b lapis_c', across: [3.8, 3.6, 3.2], bright: 1.65, mote: '#c8c8f0', brick: 'lapis_a', rail: 'coping', railBright: 1.3, inlay: 'runner 1.1', earth: 'edges .6 + patches .2', water: 0,
  walls: 'v_lapis_wall_a:3 v_lapis_wall_b:2 v_lapis_wall_c:1.4', small: 'v_lapis_urn:2 v_lapis_idol v_lapis_shroud:1.5 v_lapis_chest v_lapis_scrolls v_lapis_basket v_lapis_jar:2 v_lapis_coffin v_lapis_books',
  lamps: { stand: 'v_lapis_lamp_a', wall: 'v_lapis_lamp_b', floor: 'v_lapis_lamp_c', as: '#aab0ff' }, shine: { v_lapis_great: [2.6, '#b4b8ff', 40, 0, 2.6] }, sizes: { v_lapis_great: 3.0, v_lapis_bed: 1.3, v_lapis_watcher: 1.2, v_lapis_post: .8, v_lapis_stub: .8 },
  first: ['gate', { of: 'v_lapis_watcher' }], last: ['arena', { of: 'v_lapis_great', ring: 'v_lapis_stub v_lapis_lamp_a v_lapis_urn', many: 9, glow: '#b4b8ff' }],
  rooms: {
    sleepers: ['rows', { of: 'v_lapis_bed', end: 'v_lapis_watcher', blood: 1 }], watchers: ['avenue', { of: 'v_lapis_watcher', tall: true, end: 'v_lapis_lamp_a' }], readers: ['workshop', { end: 'v_lapis_watcher', of: 'v_lapis_books v_lapis_scrolls v_lapis_stub' }],
    chamber: ['corner', { end: 'v_lapis_bed', of: 'v_lapis_low v_lapis_chest', blood: 2 }], lamps: ['ring', { of: 'v_lapis_lamp_a', end: 'v_lapis_stub' }], wrapped: ['cells', { of: 'v_lapis_coffin v_lapis_stub', end: 'v_lapis_bed', blood: 2 }],
  },
  packs: 'v_lapis_ear 2-3; v_lapis_lord 2; v_lapis_lord 1 + v_lapis_ear 2; v_lapis_reader 1 + v_lapis_lord 1; v_lapis_reader 1 + v_lapis_ear 2', more: { stair: 'v_lapis_stair', heights: { like: 'steep', stone: 'lapis_a', ledge: 'coping', climb: 1, most: 3 } },
});
