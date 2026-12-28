// Mourncross as a place: carts stopped in the mud, one wall between those outside and those inside, straw yards with rows of sick, and in the cloister the censer that has come down from its tower.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const abbey = kit({
  name: 'swamp_abbey', country: 'siege', things, floors: 'abbey_a abbey_b abbey_c', across: [3.6, 3.8, 3.6], bright: 1.35, mote: '#e8cc6a', brick: 'abbey_c', rail: 'coping', camprail: 'rock', railBright: 1.2,
  plan: { rings: 1, deep: [5, 5], high: 4, steps: 1, ditch: 1, camps: 4, keep: 7, towers: 1, ladders: .7 }, under: { of: 'mud', y: -1.2, colour: '#3a3016' },
  inlay: 'middle .9', earth: 'patches .5 + edges .4', water: .15,
  walls: 'v_abbey_wall_a:3 v_abbey_wall_b:2 v_abbey_wall_c:2', beyond: 'v_abbey_far:3 v_abbey_tower v_abbey_ladder:2', small: 'v_abbey_bucket:2 v_abbey_sack:1.5 v_abbey_basket v_abbey_barrel v_abbey_shroud:2 v_abbey_flasks v_abbey_crate v_abbey_logs v_abbey_trough',
  lamps: { stand: 'v_abbey_lamp_a', wall: 'v_abbey_lamp_b', floor: 'v_abbey_lamp_c', as: '#ffd45a' }, shine: { v_abbey_great: [1.6, '#ffc040', 34, 0, 1.6] }, sizes: { v_abbey_bed: 1.2 },
  first: ['gate', { of: 'v_abbey_stub', end: 'v_abbey_cart' }], last: ['arena', { of: 'v_abbey_great', ring: 'v_abbey_bed:2 v_abbey_shroud v_abbey_stub', many: 7, glow: '#ffd45a' }],
  rooms: {
    carts: ['wreck', { end: 'v_abbey_cart', of: 'v_abbey_sack v_abbey_shroud:2', blood: 2 }], sick: ['rows', { of: 'v_abbey_bed', light: 'v_abbey_lamp_a', blood: 2 }], ladders: ['corner', { end: 'v_abbey_ladder', of: 'v_abbey_logs v_abbey_crate' }],
    kitchen: ['store', { of: 'v_abbey_basket v_abbey_barrel:2' }], dying: ['line', { of: 'v_abbey_bed', small: 'v_abbey_bucket:3 v_abbey_flasks' }], cloister: ['ring', { of: 'v_abbey_stub', end: 'v_abbey_trough' }], linen: ['graves', { of: 'v_abbey_shroud', end: 'v_abbey_cart', blood: 2 }],
  },
  packs: 'v_abbey_brother 2-3; v_abbey_mule 2; v_abbey_giant 1 + v_abbey_brother 1; v_abbey_brother 2 + v_abbey_mule 1; v_abbey_giant 1 + v_abbey_mule 1', more: { stair: 'v_abbey_stair' },
});
