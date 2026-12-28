// The hunting ground of the Scarab Emperor: a lake that has dried and cracked, balls as thick as a house standing about where it left them, and its burrow in the middle with the last one before the door.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const chitin = kit({
  name: 'scarab_hunt', things, country: 'hunt', plan: { ring: 6, wide: 1.15, spurs: 3, trail: 1.8, broken: 'v_chitin_ball_b', drag: true },
  floors: 'chitin_a chitin_b chitin_c', across: [4.2, 3.8, 3.4], bright: 1.36, mote: '#ffe08a', brick: 'chitin_a', rail: 'rock', railBright: 1.1, inlay: 'patches .5', earth: 'patches .5', water: 0,
  trees: 'v_chitin_ball_a:2 v_chitin_ball_b:3 v_chitin_post', sizes: { v_chitin_ball_a: 1.6, v_chitin_ball_b: 1.3 },
  first: ['gate', { of: 'v_chitin_stub', end: 'v_chitin_ball_a' }], last: ['arena', { of: 'v_chitin_great', ring: 'v_chitin_stub:2 v_chitin_shells v_chitin_ball_b', many: 8, glow: '#ffd25a' }],
  rooms: {
    street: ['line', { of: 'v_chitin_ball_a v_chitin_ball_b', small: 'v_chitin_wheel v_chitin_crate' }], wing: ['shrine', { end: 'v_chitin_spade', of: 'v_chitin_shells', light: 'v_chitin_lamp_c' }], graves: ['graves', { of: 'v_chitin_stone', end: 'v_chitin_ball_b', blood: 2 }],
    brood: ['nest', { end: 'v_chitin_hive', of: 'v_chitin_eggs:3 v_chitin_shells', light: 'v_chitin_lamp_c' }], carts: ['wreck', { end: 'v_chitin_ball_a', of: 'v_chitin_wheel v_chitin_crate v_chitin_sack', blood: 2 }], bell: ['ring', { of: 'v_chitin_stub v_chitin_stone', end: 'v_chitin_bell' }],
  },
  packs: 'v_chitin_roller 2-3; v_chitin_nurse 1 + v_chitin_roller 1; v_chitin_duke 1 + v_chitin_roller 1; v_chitin_nurse 2; v_chitin_duke 2', more: { stair: 'v_chitin_stair' },
});
