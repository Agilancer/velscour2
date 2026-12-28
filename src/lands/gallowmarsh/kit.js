// The Gallowmarsh Night Mail as a place: nine cars of blue boards and pink tape on a trestle, the black marsh far below, and gas flames that run past.
import { kit } from '../quickkit.js'; import { things } from './things.js';
export const letter = kit({
  name: 'gallowmarsh', country: 'train', things, floors: 'letter_a letter_b letter_c', across: [3.4, 3.2, 3.0], bright: 1.55, mote: '#8fc8e8', brick: 'letter_a',
  plan: { cars: 9, length: [5, 7], beam: 3, split: .65, walls: 1.25, engine: 1, tracks: 1 }, under: { of: 'mud', y: -4.4, run: 19, colour: '#05090c', crest: '#0c1a22', foam: '#123444' }, passing: 'v_letter_jet:4 v_letter_reeds:5 v_letter_pile:2',
  inlay: 'runner .8', earth: 'none', water: 0, weeds: 'v_letter_reeds', small: 'v_letter_sack:3 v_letter_crate:2 v_letter_basket v_letter_bundle:2 v_letter_books v_letter_glue v_letter_chest v_letter_cage',
  lamps: { stand: 'v_letter_lamp_a', floor: 'v_letter_lamp_c', as: '#5cb8e8' }, shine: { v_letter_great: [.9, '#5cb8e8', 26, 0, 1.9], v_letter_lamp_a: [2.0, '#7cc8f0', 26], v_letter_lamp_c: [.6, '#7cc8f0', 18] },
  first: ['gate', { end: 'v_letter_stub', of: 'v_letter_sack' }], last: ['arena', { of: 'v_letter_great', ring: 'v_letter_sack:2 v_letter_coffin v_letter_chest', many: 5, glow: '#5cb8e8' }],
  rooms: {
    sorting: ['workshop', { end: 'v_letter_sorter', of: 'v_letter_basket v_letter_sack:2' }], parcels: ['store', { of: 'v_letter_crate:2 v_letter_bundle' }], coffins: ['rows', { of: 'v_letter_coffin', blood: 2 }],
    counter: ['corner', { end: 'v_letter_counter', of: 'v_letter_books v_letter_sack' }], pigeons: ['nest', { of: 'v_letter_cage', end: 'v_letter_basket' }], glue: ['line', { of: 'v_letter_glue v_letter_bundle', blood: 2 }], registered: ['heap', { end: 'v_letter_chest', of: 'v_letter_sack v_letter_books' }],
  },
  packs: 'v_letter_parcel 3-4; v_letter_wraith 2-3; v_letter_ghoul 1 + v_letter_parcel 2; v_letter_wraith 2 + v_letter_parcel 1; v_letter_ghoul 2', more: { stair: 'v_letter_stair' },
});
