// Gullwrack Light as a place: a red iron ship that goes up and up out of the fog, deck over deck, each open on one side to nothing, and over the last of them the lamp.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const buoy = kit({
  name: 'gullwrack_light', things, country: 'climb', plan: { up: 32, way: 'round', storey: 2, width: 1.7, broken: .2, landings: 7, landing: [4, 5], side: 2, flank: 0 },
  under: { of: 'cloud', y: -4.5, colour: '#1c1a2a', crest: '#6c6680', foam: '#aaa2b8', swell: 1.2, speed: .9, heel: 0 },          // no water: one only hears it
  floors: 'buoy_a buoy_b buoy_c', across: [4.0, 3.4, 3.4], bright: 1.7, mote: '#d8cce8', brick: 'buoy_a', rail: 'coping', railBright: 1.5, inlay: 'patches .4', earth: 'patches .4', water: .3,
  walls: 'v_buoy_wall_a:3 v_buoy_wall_b:1.4', shine: { v_buoy_great: [3.4, '#ffb648', 90, 0, 1.4], v_buoy_float: [2.2, '#ffb040', 16] }, sizes: { v_buoy_great: 2.4, v_buoy_float: 1.4 },
  first: ['gate', { of: 'v_buoy_stub', end: 'v_buoy_float' }], last: ['arena', { of: 'v_buoy_great', ring: 'v_buoy_jar:2 v_buoy_barrel v_buoy_bucket', many: 7, glow: '#ffb648' }],
  rooms: {
    locker: ['corner', { end: 'v_buoy_float', of: 'v_buoy_anchor v_buoy_barrel' }], oil: ['store', { of: 'v_buoy_jar:3 v_buoy_barrel v_buoy_crate' }], bunks: ['rows', { of: 'v_buoy_shroud', end: 'v_buoy_books' }],
    roost: ['nest', { end: 'v_buoy_nest', of: 'v_buoy_nest v_buoy_bucket', blood: 2 }], paint: ['ring', { of: 'v_buoy_bucket v_buoy_stub', end: 'v_buoy_float', light: 'v_buoy_lamp_c' }], watch: ['shrine', { end: 'v_buoy_lamp_a', of: 'v_buoy_books v_buoy_jar', blood: 2 }],
  },
  packs: 'v_buoy_oarsman 1-2; v_buoy_harpy 2-3; v_buoy_cone 1 + v_buoy_harpy 1; v_buoy_oarsman 2 + v_buoy_harpy 1; v_buoy_cone 1 + v_buoy_oarsman 1', more: { stair: 'v_buoy_stair' },
});
