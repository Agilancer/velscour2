// The Beak Rookery as a place: a stair that winds round a tower which is not there any more, surgery upon surgery on brown boards, hard white lamps with the rain in them, and nothing underneath.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** A mirror lamp on its arm, further up. */
const lamp = (u, v, r = 2) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.50, .56, .62] }); };
export const beak = kit({
  name: 'beak_rookery', country: 'climb', things, floors: 'beak_a beak_b beak_c', across: [3.4, 3.2, 3.0], bright: 1.35, mote: '#dcebff', brick: 'beak_a', rail: 'baluster', railBright: 1.3,
  plan: { up: 40, way: 'round', storey: 2, width: 1.5, broken: .3, landings: 7, landing: [4, 5], side: 2, flank: 0 }, under: { of: 'cloud', y: -13, colour: '#140b06', crest: '#4a2e16', foam: '#8a6a48', swell: .8, speed: 1.2 },
  inlay: 'middle .9', earth: 'patches .4', water: .3,
  walls: 'v_beak_wall_a:3 v_beak_wall_b:2 v_beak_wall_c:2', small: 'v_beak_bucket:2 v_beak_jar:1.5 v_beak_bottles:1.5 v_beak_crate v_beak_books v_beak_basket v_beak_shroud:1.5 v_beak_cage v_beak_chest',
  lamps: { stand: 'v_beak_lamp_a', wall: 'v_beak_lamp_b', floor: 'v_beak_lamp_c', as: '#dcebff' }, shine: { v_beak_great: [2.6, '#dcebff', 40, 0, 2.6], v_beak_table: [1.8, '#dcebff', 24] },
  first: ['gate', { of: 'v_beak_stub', end: 'v_beak_chair' }], last: ['arena', { of: 'v_beak_great', ring: 'v_beak_shroud v_beak_bucket v_beak_basket', many: 6, glow: '#dcebff', also: lamp(-1, -1, 3) }],
  rooms: {
    waiting: ['line', { of: 'v_beak_chair', also: lamp(0, .6, 1.8) }], theatre: ['corner', { end: 'v_beak_table', of: 'v_beak_bucket v_beak_basket', blood: 2, also: lamp(.6, .8, 2.4) }], teeth: ['shrine', { end: 'v_beak_chair', of: 'v_beak_jar v_beak_bucket', blood: 2, also: lamp(.8, .8, 1.8) }],
    eyes: ['store', { of: 'v_beak_jar:2 v_beak_bottles', also: lamp(-1.2, 0, 1.6) }], laundry: ['rows', { of: 'v_beak_shroud', end: 'v_beak_crate' }], bones: ['heap', { end: 'v_beak_table', of: 'v_beak_basket', blood: 2, also: lamp(0, .5, 2) }],
  },
  packs: 'v_beak_patient 2-3; v_beak_crow 2-3; v_beak_doctor 1 + v_beak_patient 1; v_beak_doctor 1 + v_beak_crow 2; v_beak_patient 2 + v_beak_crow 1', more: { stair: 'v_beak_stair' },
});
