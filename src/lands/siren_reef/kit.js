// The Siren Reef as a place: halls of coral that has grown round singers, pools that light them from below, and by the stumps of the masts a rope for whoever has heard of this.
import { kit } from '../quickkit.js'; import { things } from './things.js'; import { sea, round } from '../dawnwake/sea.js';
const tied = (o, A, W) => { W.put('v_siren_rope', -W.h * .5, W.h * .1); W.put('v_siren_rope', W.h * .5, -W.h * .35); };
export const siren = kit({
  name: 'siren_reef', things, country: 'walled', heights: 'terraces', floors: 'siren_a siren_b siren_c', across: [4.0, 3.6, 3.4], bright: 1.4, mote: '#a8fff0', brick: 'siren_a', rail: 'rock', railBright: 1.3, inlay: 'patches .4', earth: 'patches .7', water: .35,
  after: round(sea({ y: -1.7, colour: '#04161c', crest: '#1f7c7a', foam: '#9ff0e2', swell: .22, foamy: .4, speed: .7 })),
  walls: 'v_siren_wall_a:3 v_siren_wall_b:2', shine: { v_siren_great: [.7, '#6ef0e0', 44, 0, 2.2], v_siren_pool: [.7, '#6ef0e0', 34, 0, 0] }, sizes: { v_siren_great: 3.0, v_siren_pool: 1.7, v_siren_rope: .8 },
  first: ['gate', { of: 'v_siren_stub', end: 'v_siren_pool', also: tied }], last: ['arena', { of: 'v_siren_great', ring: 'v_siren_rope:2 v_siren_reef:2 v_siren_shells', many: 9, glow: '#6ef0e0' }],
  rooms: {
    pool: ['pool', { end: 'v_siren_pool', of: 'v_siren_low v_siren_shells', also: tied }], choir: ['rows', { of: 'v_siren_stub', end: 'v_siren_pool', also: tied }], grotto: ['corner', { end: 'v_siren_pool', of: 'v_siren_urn v_siren_eggs', also: tied }],
    masts: ['ring', { of: 'v_siren_rope', end: 'v_siren_reef', light: 'v_siren_lamp_c' }], drowned: ['wreck', { end: 'v_siren_low', of: 'v_siren_chest v_siren_barrel v_siren_bones', blood: 2, also: tied }], garden: ['grove', { of: 'v_siren_plant v_siren_reef', end: 'v_siren_pool', also: tied }],
  },
  packs: 'v_siren_suitor 2-3; v_siren_ball 1-2 + v_siren_suitor 1; v_siren_throat 1 + v_siren_suitor 2; v_siren_ball 2; v_siren_throat 1 + v_siren_ball 1', more: { stair: 'v_siren_stair' },
});
