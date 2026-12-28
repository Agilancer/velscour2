// The Fetid Culverts, a bare draft: fetched when somebody goes down there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { grate } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: grate, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'inside', high: '#b4d0ec', shadow: '#3c4650', low: '#4a442e', mist: .4, dark: .3, wet: .6, from: 'behind' }),
  air: { gullydust: { n: 110, v: [.02, -.22, .02], sway: .4, s: [.010, .028], how: 2, c: [.80, .95, 1.15], a: .7, add: .8, high: 8 } },          // what the day shows on its way down
  brittle: { ...things.brittle, v_grate_bell: ['iron', 10, .54, 1, { goods: 'nails' }] }, litter: litterOf(things),
  song: { root: 100.9, mode: [0, 1, 3, 6, 7, 10], beat: .70, lead: 'gong', often: .30, drone: 'wind', drum: 'x....o....x..o..', bass: [0, 1, -5, 0] },
};
