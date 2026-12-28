// The Salt Flats of Ur, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { saline } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: saline, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // The first hour: no sun yet, rose above, and the light lies in the water underfoot
  mood: mood({ hour: 'dawn', high: '#f2ccca', shadow: '#5c8c9c', low: '#8cc6d2', mist: .45, dark: .2, wet: .9, from: 'behind', more: { sat: 1.0 } }),
  air: { salineglint: { n: 70, v: [.05, .16, .03], sway: .5, s: [.010, .026], how: 3, c: [.80, 1.05, 1.15], a: .8, add: .4, high: 4 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:.4'),
  song: { root: 93.8, mode: [0, 2, 5, 7, 9], beat: .98, lead: 'nails', often: .30, drone: 'strings', drum: '................', bass: [0, -5, 2, -3] },
};
