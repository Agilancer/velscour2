// The Hanged Fleet as a place: silver decks chained side by side on a mirror, gallows where the guns were, and the flagship last, with her whole company up.
import { kit } from '../quickkit.js'; import { things } from './things.js'; import { sea } from '../dawnwake/sea.js';
const rope = (o, A, W) => { W.put('v_halyard_gallows', -W.h * .55, W.h * .45, { turn: .3 }); };
export const halyard = kit({
  name: 'hanged_fleet', things, country: 'fleet', plan: { ships: 7, beam: 4, waist: [4, 6], castles: 'aft', high: 1.25, apart: [1, 1], ahead: .3, boats: 0, hulks: 6, masts: 1, nets: .3, great: true, climb: 4 },
  under: sea({ y: -1.5, colour: '#0c1216', crest: '#42525a', foam: '#c8d4d8', swell: .02, foamy: 0, speed: .08 }),
  floors: 'halyard_a halyard_b halyard_c', across: [3.8, 3.4, 3.4], bright: 1.5, mote: '#d4dce4', brick: 'halyard_a', railBright: 1.5, inlay: 'patches .40', earth: 'patches .40', water: 0,
  sizes: { v_halyard_great: 3.2, v_halyard_gallows: 1.3, v_halyard_noose: 1.2 }, shine: { v_halyard_great: [1.2, '#c8dcff', 26, 0, 1.6] },
  first: ['gate', { of: 'v_halyard_stub', end: 'v_halyard_gallows' }], last: ['arena', { of: 'v_halyard_great', ring: 'v_halyard_coffin v_halyard_gallows v_halyard_bones', many: 7, glow: '#c8dcff' }],
  rooms: {
    row: ['line', { of: 'v_halyard_gallows', tall: true }], pilgrims: ['graves', { of: 'v_halyard_coffin', end: 'v_halyard_noose' }], prison: ['ring', { of: 'v_halyard_cage', end: 'v_halyard_gallows' }],
    bakery: ['store', { of: 'v_halyard_sack:2 v_halyard_barrel v_halyard_crate', also: rope }], court: ['shrine', { end: 'v_halyard_noose', of: 'v_halyard_books v_halyard_bones', light: 'v_halyard_lamp_c' }], copper: ['corner', { end: 'v_halyard_gallows', of: 'v_halyard_urn', blood: 2 }],
  },
  packs: 'v_halyard_mutineer 2-3; v_halyard_wraith 1 + v_halyard_mutineer 1; v_halyard_gun 1 + v_halyard_mutineer 1; v_halyard_wraith 2 + v_halyard_mutineer 1; v_halyard_gun 2', more: { stair: 'v_halyard_stair' },
});
