// The Reedmaze, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { reeds } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Furrows } from './only.js';
export const land = {
  kit: reeds, foes: FOES, deeds: DEEDS, voices: VOICES, only: Furrows, ...moves,
  // no sun and no shadow: the light is the fog itself, white, and it stands closer than a stone's throw. What is far is paler, never darker: so this fog goes above what the style allows any other place, and on purpose
  mood: mood({ hour: 'dawn', high: '#e4eae8', shadow: '#8d9896', low: '#c9d2d0', mist: .9, dark: 0, wet: .55, from: 'behind', more: { moonK: 1.5, hemi: 2.6, exp: 1.30, fog: [.330, .365, .360], low: [.300, .335, .330], back: '#9aa6a4', far: 15, thick: .15, mist: 1.15, deep: .02, lift: [.022, .026, .026], sat: .86, con: 1.06 } }),
  air: { reeddown: { n: 80, v: [.22, .03, .12], sway: 1.3, s: [.014, .036], how: 3, c: [.80, .78, .66], a: .8, add: 0, high: 5 } },          // the down of the plumes: it does not fall, it looks for somebody
  brittle: { v_punt_ducks: ['wood', 12, .50, .5, { fill: ['flies'] }], v_punt_creel: ['straw', 11, .40, 1.0, { fill: ['maggots'] }], v_punt_moor: ['wood', 11, .30, 1.0, { along: 'y' }], v_punt_pail: ['wood', 11, .36, .5, { along: 'y', fill: ['maggots'] }] },
  litter: 'v_punt_ducks:2.4 v_punt_creel:3 v_punt_moor:1.4 v_punt_pail:2 t_barrel:.4 t_crate:.4 t_clay_jar:.5',
  song: { root: 75.6, mode: [0, 2, 3, 5, 7, 9, 10], beat: .84, lead: 'pipes', often: .15, drone: 'reed', drum: '................', bass: [0, 0, -5, -2] },
};
