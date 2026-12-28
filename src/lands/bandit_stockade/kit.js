// The Bandit Stockade as a place: ring behind ring of sharpened trunks, yellow where the axe was, two ditches, and in every yard something that was brought here to break in and is now used to dry shirts on. Up in the last ring stands the gate, taken off its hinges, with everybody on it who has knocked.
import { kit } from '../quickkit.js';
/** One of the bells: at the edge, where anybody can get at the rope. */
const bell = (u, v) => (o, A, W) => { W.put('v_tom_bell', u, v, { at: [0, 0] }); };
export const tom = kit({
  name: 'bandit_stockade', country: 'siege', floors: 'tom_a tom_b tom_c', across: [3.8, 3.4, 3.2], bright: 1.5, mote: '#ffb878',
  plan: { rings: 2, deep: [4, 5], high: 4, steps: 1, ditch: 2, camps: 2, keep: 6, towers: 1, ladders: 1.6 },
  under: { of: 'mud', y: -1.35 }, rail: 'stakes', camprail: 'stakes', brick: 'tom_d', railScale: 2.6, railBright: 1.5, inlay: 'worn .7 + middle .6', earth: 'edges .6 + patches .5', water: .22,
  walls: 'v_tom_wall_a:2 v_tom_wall_b:2 v_tom_wall_c:1.2', posts: 'v_tom_post', stubs: 'v_tom_stub', beyond: 'v_tom_far:3 v_tom_field:2 v_tom_mantlet', trees: 'v_tom_stub', weeds: 'v_tom_weed', small: 'v_tom_crate:2 v_tom_sack:2 v_tom_keg:1.6 v_tom_arms v_tom_logs',
  lamps: { stand: ['v_tom_lamp_a', 1.7, 'FIRE', { p: 27, r: 9 }], wall: ['v_tom_lamp_b', .36, 'FIRE', { p: 20, r: 7.5 }], floor: ['v_tom_lamp_c', .5, 'FIRE', { p: 24, r: 8 }], as: 'FIRE' },
  shine: { v_tom_great: [.7, 'CANDLE', 24, 0, 1.6], v_tom_spit: [.5, 'EMBER', 26, 0, .3], v_tom_table: [1.2, 'CANDLE', 12] }, glow: { v_tom_lamp_a: ['warm', .34, .62, 8], v_tom_lamp_b: ['warm', .34, .62, 8], v_tom_lamp_c: ['warm', .34, .62, 7], v_tom_great: ['warm', .60, .85, 6], v_tom_spit: ['warm', .42, .70, 6], v_tom_table: ['warm', .60, .85, 6], v_tom_wall_c: ['warm', .52, .80, 4] },
  sizes: { v_tom_great: 2.9, v_tom_ram: 2.0, v_tom_table: 1.6, v_tom_seat: 1.7, v_tom_spit: 1.9, v_tom_bell: .9, v_tom_mantlet: 1.2, v_tom_horse: 1.4, v_tom_tent: 1.7, v_tom_gibbet: 1.2, v_tom_post: .8, v_tom_stub: 1.0, v_tom_logs: .6, v_tom_weed: .5 },
  first: ['gate', { of: 'v_tom_stub', end: 'v_tom_gibbet', light: 'v_tom_lamp_a' }], last: ['arena', { of: 'v_tom_great', ring: 'v_tom_arms:2 v_tom_keg:2 v_tom_horse', many: 7, glow: '#ff9a48' }],
  rooms: {
    ram: ['wreck', { end: 'v_tom_ram', of: 'v_tom_mantlet:2 v_tom_horse', blood: 2, also: bell(2.6, 2.2) }],
    cards: ['corner', { end: 'v_tom_table', of: 'v_tom_keg:2 v_tom_crate', light: 'v_tom_lamp_a' }],
    tents: ['camp', { of: 'v_tom_tent', fire: 'v_tom_lamp_c', also: bell(-3.0, 2.0) }],
    tollgate: ['crossing', { end: 'v_tom_gibbet', of: 'v_tom_arms:2 v_tom_logs', also: bell(3.0, 1.4) }],
    vestry: ['shrine', { end: 'v_tom_seat', of: 'v_tom_sack:2 v_tom_crate', light: 'v_tom_lamp_c' }],
    kitchen: ['workshop', { end: 'v_tom_spit', of: 'v_tom_keg v_tom_sack:2', blood: 2, also: bell(-2.6, 2.4) }],
    spikes: ['barricade', { of: 'v_tom_horse', end: 'v_tom_mantlet', blood: 2 }],
    woodyard: ['ring', { of: 'v_tom_logs', end: 'v_tom_stub', small: 'v_tom_arms v_tom_crate', also: bell(2.8, -2.0) }],
  },
  packs: 'v_tom_cut 3-4; v_tom_dog 2-3; v_tom_cut 2 + v_tom_bow 1; v_tom_fire 1 + v_tom_cut 2; v_tom_bow 2 + v_tom_dog 1; v_tom_cook 1 + v_tom_cut 2; v_tom_fire 1 + v_tom_dog 2; v_tom_cook 1 + v_tom_bow 1 + v_tom_dog 1',
  more: { stair: 'v_tom_stair' },
});
