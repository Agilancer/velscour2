// Sunscar Citadel, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { redoubt } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: redoubt, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // Plain day through smoke and dust: nothing here has a colour of its own but brick and tent
  mood: mood({ hour: 'noon', high: '#f4ede0', shadow: '#6b7a8c', low: '#8c8680', mist: .5, dark: .1, wet: 0, from: 'left', more: { sat: .96, exp: 1.12 } }),
  air: { siegedust: { n: 130, v: [.9, .10, .4], sway: 1.0, s: [.016, .050], how: 3, c: [.62, .56, .52], a: .55, add: 0, high: 6 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:.4'),
  song: { root: 59.1, mode: [0, 2, 3, 5, 7, 8, 10], beat: .44, lead: 'bugle', often: .22, drone: 'reed', drum: 'x..xo.x.x..xooo.', bass: [0, 0, -2, -5] },
};
