// Aboard the Dawnwake as a place: five ships running side by side, the first of them hers; pale decks, blue sails that have come down, and guns that wait for somebody.
import { kit } from '../quickkit.js'; import { things } from './things.js'; import { sea } from './sea.js';
const guns = (o, A, W) => { W.put('v_keel_gun', W.h * .5, W.h * .3, { turn: .5 }); };
export const keel = kit({
  name: 'dawnwake', things, country: 'fleet', plan: { ships: 5, beam: 4, waist: [5, 6], castles: 'both', high: 2, apart: [1, 1], ahead: .2, boats: 1, hulks: 0, masts: 1, nets: .4, great: true, climb: 3 },
  under: sea({ y: -1.9, run: 15, crest: '#3f6a7c', foam: '#dfeef0', swell: .42, foamy: .92, speed: 1.6 }),
  floors: 'keel_a keel_b keel_c', across: [3.6, 3.4, 3.6], bright: 1.05, mote: '#e8e2d2', brick: 'keel_a', railBright: 1.45, inlay: 'patches .30', earth: 'patches .40', water: .15,
  sizes: { v_keel_great: 3.0, v_keel_gun: 1.1, v_keel_sail: 1.7 },
  shine: { v_keel_gun: [1.5, '#5aff9a', 10, 0, -.75], v_keel_great: [.6, '#5aff9a', 24, -1.5, 1.7] },
  first: ['gate', { of: 'v_keel_stub', end: 'v_keel_sail', also: guns }], last: ['arena', { of: 'v_keel_great', ring: 'v_keel_gun v_keel_barrel v_keel_low', many: 7, glow: '#ffb468' }],
  rooms: {
    guns: ['line', { of: 'v_keel_gun', small: 'v_keel_shot v_keel_barrel' }], sails: ['corner', { end: 'v_keel_sail', of: 'v_keel_bundle v_keel_sack', also: guns }], mess: ['camp', { of: 'v_keel_crate v_keel_barrel', fire: 'v_keel_lamp_c', also: guns }],
    stores: ['store', { of: 'v_keel_crate:2 v_keel_barrel v_keel_chest' }], helm: ['shrine', { end: 'v_keel_wheel', of: 'v_keel_low', blood: 2 }], boarding: ['wreck', { end: 'v_keel_sail', of: 'v_keel_crate v_keel_bucket', blood: 2, also: guns }],
  },
  packs: 'v_keel_plank 1-2; v_keel_topman 2-3; v_keel_wraith 2 + v_keel_topman 1; v_keel_plank 1 + v_keel_topman 2; v_keel_wraith 2 + v_keel_plank 1', more: { stair: 'v_keel_stair' },
});
