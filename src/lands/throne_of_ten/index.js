// The Throne of Ten Kings, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { tenfold } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: tenfold, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // Night round a pale dial. The light itself belongs to whoever has the crown: foes.js hands it on
  mood: mood({ hour: 'night', high: '#ffe2a4', shadow: '#4c4670', low: '#3c3450', mist: .3, dark: .5, wet: .2, from: 'left' }),
  air: { tenfoldgold: { n: 60, v: [.10, .22, .10], sway: .9, s: [.010, .026], how: 3, c: [1.5, 1.15, .45], a: .8, add: .6, high: 6 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things),
  song: { root: 99.4, mode: [0, 2, 3, 6, 7, 8, 11], beat: .80, lead: 'organ', often: .26, drone: 'choir', drum: 'x...x...o.x.x...', bass: [0, -1, 3, -5] },
};
