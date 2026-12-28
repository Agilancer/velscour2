// The Bone Wastes as a place: a road laid of knuckles, ash on both sides, and beside it rooms that are each the skeleton of something.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const carcass = kit({
  name: 'bone_wastes', things, country: 'walled', floors: 'carcass_a carcass_c carcass_b', across: [4.2, 3.8, 3.4], bright: 1.12, mote: '#d2d2c4', brick: 'carcass_b', rail: 'coping', railBright: 1.1, inlay: 'runner 1.2', earth: 'patches .35', water: 0,
  lamps: { stand: ['v_carcass_lamp_a', 1.76, '#c4cc64', { p: 11, r: 5 }], floor: ['v_carcass_lamp_c', .35, '#c4cc64', { p: 7, r: 4 }], as: '#c4cc64' },
  walls: 'v_carcass_wall_b:3 v_carcass_wall_a:1.4 v_carcass_blade:1.3', sizes: { v_carcass_blade: 1.4 },
  first: ['gate', { of: 'v_carcass_arch', through: true }], last: ['arena', { of: 'v_carcass_great', ring: 'v_carcass_stub:2 v_carcass_low v_carcass_bones', many: 9, glow: '#8d8f6c' }],
  rooms: {
    ribs: ['avenue', { of: 'v_carcass_arch', end: 'v_carcass_stub' }], bell: ['ring', { of: 'v_carcass_stub', end: 'v_carcass_bell', blood: 2 }], marrow: ['camp', { of: 'v_carcass_pot v_carcass_sack', fire: 'v_carcass_lamp_a' }],
    nests: ['nest', { end: 'v_carcass_nest', of: 'v_carcass_eggs v_carcass_bones:2', light: 'v_carcass_lamp_c' }], blades: ['graves', { of: 'v_carcass_stub v_carcass_cairn', end: 'v_carcass_blade', blood: 2 }], gaol: ['cells', { of: 'v_carcass_box', end: 'v_carcass_bell' }], picked: ['heap', { end: 'v_carcass_low', of: 'v_carcass_bones:2 v_carcass_geode' }],
  },
  packs: 'v_carcass_worm 3-4; v_carcass_cage 2; v_carcass_vulture 1 + v_carcass_worm 2; v_carcass_cage 1 + v_carcass_worm 2; v_carcass_vulture 1 + v_carcass_cage 1', more: { stair: 'v_carcass_stair' },
});
