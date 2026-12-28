// The Storm Sands, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { djinn } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: djinn, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // The fourth hour, a storm that came and stayed: thunder violet, and glass that goes on glowing after the bolt. Nothing here flashes by itself; the bolts are the rule, two in a second at most
  mood: mood({ hour: 'storm', high: '#cbbcf4', shadow: '#4c4488', low: '#4a3f86', mist: .45, dark: .1, wet: .7, from: 'right' }),
  air: { djinnspark: { n: 60, v: [1.4, .10, -.6], sway: 1.6, s: [.010, .028], how: 3, c: [1.3, 1.05, 2.2], a: .8, add: .7, high: 6 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things),
  song: { root: 37.2, mode: [0, 1, 3, 4, 6, 9], beat: .68, lead: 'tubes', often: .32, drone: 'engine', drum: 'x....x..x....x..', bass: [0, 3, 1, -3] },
};
