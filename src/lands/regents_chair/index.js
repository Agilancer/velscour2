// The Regent's Chair, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { chair } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: chair, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'under', high: '#f4dfa4', shadow: '#34686c', low: '#2c5c60', mist: .2, dark: .05, wet: .3, from: 'left' }),
  air: { afternoon: { n: 48, v: [.05, .06, .04], sway: 1.1, s: [.02, .045], how: 3, c: [.95, .82, .48], a: .7, add: 0, high: 7 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:1 p_frames:1.2'),
  song: { root: 37.8, mode: [0, 2, 4, 5, 7, 9, 10], beat: .60, lead: 'pipes', often: .36, drone: 'bellows', drum: 'x..o.ox..o..', bass: [0, 5, -2, 0] },
};
