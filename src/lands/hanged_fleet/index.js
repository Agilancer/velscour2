// The Hanged Fleet, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { halyard } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: halyard, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the moon has been about to set for eleven years: as low as it goes, so that everybody who hangs lies across three decks
  mood: mood({ hour: 'night', high: '#eef0e2', shadow: '#33474a', low: '#26383a', mist: .2, dark: .1, wet: .1, more: { dir: [-.82, .44, -.36] } }),
  air: { halyarddust: { n: 34, v: [.02, -.05, .02], sway: .6, s: [.012, .03], how: 3, c: [.80, .84, .82], a: .45, add: 0, high: 7 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 56.6, mode: [0, 2, 3, 5, 7, 11], beat: 1.00, lead: 'whistle', often: .26, drone: 'strings', drum: 'x.......x...o...', bass: [0, -5, 3, -1] },
};
