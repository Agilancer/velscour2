// The Gallowmarsh Night Mail, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { letter } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: letter, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'night', high: '#a8d4ec', shadow: '#1c3a52', low: '#2a1624', mist: .35, dark: .12, wet: .35, from: 'left' }),
  air: { lettersnow: { n: 50, v: [2.6, -.12, .3], sway: 1.2, s: [.03, .08], how: 3, c: [.62, .58, .48], a: .8, add: 0, high: 5 } },          // what has got out of the sacks
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 60, mode: [0, 2, 3, 5, 7, 8, 10], beat: .36, lead: 'bugle', often: .30, drone: 'engine', drum: 'x.oox.oox.oox.oo', bass: [0, 0, -4, -2] },
};
