// The Regent's Chair as a place: a small palace on the bottom, warped parquet and turquoise silk, tall windows with the Fen behind the glass, and one afternoon's sun over all of it.
import { kit } from '../quickkit.js'; import { things } from './things.js';
/** The sun of that afternoon, through the water. */
const sun = (u = 0, v = 0, r = 2.8) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.42, .35, .16] }); };
export const chair = kit({
  name: 'regents_chair', things, country: 'walled', heights: 'steep', path: [5, 6], side: 1, floors: 'chair_a chair_b chair_c', across: [3.8, 4.0, 4.0], bright: 1.0, mote: '#ffe8a8', brick: 'chair_c', rail: 'baluster', inlay: 'runner 1.6', earth: 'middle', water: 0,
  first: ['gate', { of: 'v_chair_stub', end: 'v_chair_bust' }], last: ['arena', { of: 'v_chair_great', ring: 'v_chair_bust v_chair_urn v_chair_stub', many: 9, glow: '#ffe0a0', also: sun(0, 0, 3.6) }],
  rooms: {
    petition: ['line', { of: 'v_chair_bust', small: 'v_chair_books v_chair_urn', also: sun(0, .8) }], cloaks: ['stacks', { of: 'v_chair_chest v_chair_books', end: 'v_chair_bust' }], bowing: ['avenue', { of: 'v_chair_post', end: 'v_chair_bust', tall: true, also: sun(0, -1) }],
    banquet: ['feast', { of: 'v_chair_table', end: 'v_chair_bust', blood: 2, also: sun(1, .5) }], ball: ['ring', { of: 'v_chair_lily v_chair_urn', end: 'v_chair_shells', also: sun(0, 0, 3.4) }], verdict: ['crossing', { of: 'v_chair_stub', end: 'v_chair_chest', blood: 2 }],
  },
  packs: 'v_chair_bower 3-4; v_chair_stool 3; v_chair_taster 1 + v_chair_bower 2; v_chair_taster 1 + v_chair_stool 2; v_chair_bower 2 + v_chair_stool 2', more: { stair: 'v_chair_stair' },
});
