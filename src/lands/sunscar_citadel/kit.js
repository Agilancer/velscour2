// Sunscar Citadel as a place: slate tents in the dust, then red walls, one ring behind the other, with everything still standing about that was used to get in; and at the end of every street the citadel.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const redoubt = kit({
  name: 'sunscar_citadel', country: 'siege', things, floors: 'redoubt_a redoubt_b redoubt_c', across: [3.8, 3.8, 3.4], bright: 1.13, mote: '#d8cabc', brick: 'redoubt_a', rail: 'merlon', railBright: 1.25,
  plan: { rings: 2, deep: [4, 5], high: 4, steps: 1, ditch: 1, camps: 2, keep: 6, towers: 1, ladders: 1 }, under: { of: 'mud', y: -1.4, colour: '#5c5650' },
  inlay: 'runner .8', earth: 'patches .7 + edges .3', water: 0, beyond: 'v_redoubt_tents:3 v_redoubt_far', sizes: { v_redoubt_ram: 1.7 },
  first: ['gate', { of: 'v_redoubt_tent', end: 'v_redoubt_ram' }], last: ['arena', { of: 'v_redoubt_great', ring: 'v_redoubt_stub:2 v_redoubt_arms v_redoubt_low', many: 8, glow: '#ffb070' }],
  rooms: {
    host: ['camp', { of: 'v_redoubt_tent', fire: 'v_redoubt_lamp_a' }], lines: ['barricade', { of: 'v_redoubt_low v_redoubt_bundle v_redoubt_sack', end: 'v_redoubt_ram', blood: 2 }], works: ['workshop', { end: 'v_redoubt_ram', of: 'v_redoubt_wheel v_redoubt_crate' }],
    ward: ['line', { of: 'v_redoubt_tent', small: 'v_redoubt_arms v_redoubt_barrel', blood: 2 }], garrison: ['rows', { of: 'v_redoubt_shroud', end: 'v_redoubt_stub', blood: 2 }], court: ['crossing', { end: 'v_redoubt_tent', of: 'v_redoubt_stub' }], stores: ['store', { of: 'v_redoubt_jar v_redoubt_barrel:2' }],
  },
  packs: 'v_redoubt_tentcoat 2-3; v_redoubt_sling 2; v_redoubt_elephant 1 + v_redoubt_tentcoat 1; v_redoubt_tentcoat 2 + v_redoubt_sling 1; v_redoubt_elephant 1 + v_redoubt_sling 1', more: { stair: 'v_redoubt_stair' },
});
