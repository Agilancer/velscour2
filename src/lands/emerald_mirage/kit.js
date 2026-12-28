// The Emerald Mirage as a place: groves for rooms, sour water in every hollow, palms, silk tents, and between the leaves nothing at all.
import { kit } from '../quickkit.js';
export const snake = kit({
  name: 'emerald_mirage', country: 'open', floors: 'snake_a snake_b snake_c', across: [3.8, 3.6, 3.2], bright: 1.55, mote: '#e8ffb0', brick: 'snake_b', railBright: 1.1, inlay: 'paths', earth: 'patches .5 + edges .5', water: .5,
  trees: 'v_snake_palm_a:3 v_snake_palm_b:2.4 v_snake_stub:1.4', weeds: 'v_snake_weed', low: 'v_snake_low', posts: 'v_snake_post', stubs: 'v_snake_stub', small: 'v_snake_eggs v_snake_pot:2 v_snake_basket v_snake_plant:2 v_snake_nest v_snake_hive v_snake_bucket v_snake_urn',
  lamps: { stand: ['v_snake_lamp_a', 1.5, '#dcff9a', { p: 17, r: 7 }], floor: ['v_snake_lamp_c', .4, '#dcff9a', { p: 12, r: 6 }], as: '#dcff9a' },
  sizes: { v_snake_great: 3.3, v_snake_pool: 1.9, v_snake_tent: 1.8, v_snake_palm_a: .7, v_snake_palm_b: .7, v_snake_post: .8, v_snake_stub: .9, v_snake_low: 1.2 },
  first: ['gate', { of: 'v_snake_palm_a', side: 'v_snake_stub', end: 'v_snake_tent' }], last: ['arena', { of: 'v_snake_great', ring: 'v_snake_palm_b:2 v_snake_eggs v_snake_low', many: 9, glow: '#dcff9a' }],
  rooms: {
    pool: ['pool', { end: 'v_snake_pool', of: 'v_snake_low v_snake_plant', wet: .8 }], tents: ['camp', { of: 'v_snake_tent', fire: 'v_snake_lamp_a' }], grove: ['grove', { of: 'v_snake_palm_a v_snake_palm_b', end: 'v_snake_pool', tall: true }],
    feast: ['ring', { of: 'v_snake_basket v_snake_urn', end: 'v_snake_tent', blood: 2 }], brood: ['nest', { end: 'v_snake_eggs', of: 'v_snake_eggs v_snake_nest', floor: 'inlay' }], path: ['avenue', { of: 'v_snake_palm_b', tall: true, end: 'v_snake_pool' }],
  },
  packs: 'v_snake_cobra 2-3; v_snake_dancer 2-3; v_snake_guest 1 + v_snake_dancer 2; v_snake_cobra 2 + v_snake_dancer 1; v_snake_guest 2', more: { stair: 'v_snake_stair', heights: { stone: 'snake_b', ledge: 'rock', climb: .8, most: 2, stage: .5 } },
});
