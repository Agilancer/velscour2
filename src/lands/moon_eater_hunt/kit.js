// The Great Hunt as a place: a plain of moon dust under a plum night, black trees, fires that the hunters left burning, and in the middle what it has not eaten yet.
import { kit } from '../quickkit.js';
export const hunt = kit({
  name: 'moon_eater_hunt', country: 'hunt', plan: { ring: 8, wide: 1.1, spurs: 2, trail: 1.3, broken: 'v_hunt_tree_b' },
  floors: 'hunt_a hunt_b hunt_c', across: [4.0, 3.6, 3.4], bright: 1.4, mote: '#e6e2d0', brick: 'hunt_b', inlay: 'patches .35', earth: 'paths + patches .4', water: 0,
  trees: 'v_hunt_tree_a:3 v_hunt_tree_b:2', weeds: 'v_hunt_weed', low: 'v_hunt_low', posts: 'v_hunt_post', stubs: 'v_hunt_stub', small: 'v_hunt_stump:2 v_hunt_nest v_hunt_bones:2 v_hunt_shard:2 v_hunt_sack',
  lamps: { stand: ['v_hunt_lamp_a', 1.2, 'FIRE', { p: 28, r: 9 }], floor: ['v_hunt_lamp_c', .4, '#c8d0ff', { p: 14, r: 6 }], as: 'FIRE' },
  shine: { v_hunt_great: [2.2, '#cdd6ff', 40, 0, 2.4] }, sizes: { v_hunt_great: 3.2, v_hunt_gallows: 1.4, v_hunt_post: .8, v_hunt_stub: .8, v_hunt_low: 1.4 },
  first: ['gate', { of: 'v_hunt_stub', end: 'v_hunt_gallows' }], last: ['arena', { of: 'v_hunt_great', ring: 'v_hunt_stub:2 v_hunt_bones v_hunt_shard:2', many: 8, glow: '#cdd6ff' }],
  rooms: {
    camp: ['camp', { of: 'v_hunt_sack v_hunt_stump', fire: 'v_hunt_lamp_a' }], kill: ['wreck', { end: 'v_hunt_post', of: 'v_hunt_bones', blood: 2 }], warning: ['crossing', { end: 'v_hunt_gallows', of: 'v_hunt_stub' }],
    crater: ['ring', { of: 'v_hunt_shard', light: 'v_hunt_lamp_c' }], thicket: ['grove', { of: 'v_hunt_tree_b', end: 'v_hunt_nest' }], spines: ['avenue', { of: 'v_hunt_stub', end: 'v_hunt_post', blood: 2 }],
  },
  packs: 'v_hunt_tick 3-4; v_hunt_calf 2; v_hunt_hunter 1 + v_hunt_tick 2; v_hunt_calf 1 + v_hunt_tick 2; v_hunt_hunter 2', more: { stair: 'v_hunt_stair' },
});
