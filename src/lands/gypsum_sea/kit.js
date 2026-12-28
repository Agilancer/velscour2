// The White Gypsum Sea as a place: combed white dunes, black cloth on poles to look at instead, and the dark flags of a cloister that has sunk into it.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const chalk = kit({
  name: 'gypsum_sea', things, country: 'open', floors: 'chalk_a chalk_b chalk_c', across: [4.2, 3.6, 4.0], bright: 1.5, mote: '#30343e', brick: 'chalk_c', railBright: 1.3, inlay: 'runner 1.2 + middle .6', earth: 'patches .4', water: 0,
  trees: 'v_chalk_veil:3 v_chalk_post', sizes: { v_chalk_veil: 1.2 },
  first: ['gate', { of: 'v_chalk_arch', through: true }], last: ['arena', { of: 'v_chalk_great', ring: 'v_chalk_stub v_chalk_post v_chalk_shroud', many: 9, glow: '#d8dce6', floor: 'inlay' }],
  rooms: {
    cloister: ['avenue', { of: 'v_chalk_post', end: 'v_chalk_arch', tall: true, floor: 'inlay' }], drying: ['rows', { of: 'v_chalk_veil', end: 'v_chalk_coffin', tall: true }], moulds: ['line', { of: 'v_chalk_coffin v_chalk_mould', small: 'v_chalk_jar v_chalk_sack' }],
    blind: ['ring', { of: 'v_chalk_stub v_chalk_mould', end: 'v_chalk_veil', blood: 2 }], kitchen: ['camp', { of: 'v_chalk_sack v_chalk_jar', fire: 'v_chalk_lamp_a' }], roses: ['field', { of: 'v_chalk_rose', gap: 1.1, light: 'v_chalk_lamp_c' }], sunk: ['ruin', { of: 'v_chalk_low v_chalk_stub', end: 'v_chalk_arch', blood: 2, floor: 'inlay' }],
  },
  packs: 'v_chalk_crawler 3-4; v_chalk_monk 1 + v_chalk_crawler 2; v_chalk_grinder 2; v_chalk_monk 2; v_chalk_grinder 1 + v_chalk_crawler 2', more: { stair: 'v_chalk_stair', heights: { stone: 'chalk_c', climb: .9, most: 2 } },
});
