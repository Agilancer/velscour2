// The Temple of the Sunless Dynasty, a bare draft: fetched when somebody goes down there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { lapis } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: lapis, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // a thin dusk that comes from nowhere: electrum where it falls, lapis where it does not
  mood: mood({ hour: 'inside', high: '#e0dab8', shadow: '#3c48a8', low: '#20246c', mist: .3, dark: .25, wet: .15, from: 'left' }),
  air: { lapisdusk: { n: 60, v: [.02, -.08, .03], sway: .6, s: [.012, .030], how: 1, c: [.80, .76, .56], a: .7, add: 1, high: 5 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 35.2, mode: [0, 1, 3, 6, 7, 8], beat: .80, lead: 'breath', often: .26, drone: 'choir', drum: 'o.......x.......', bass: [0, 1, -4, 0] },
};
