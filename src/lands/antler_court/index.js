// The Antler Court, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { court } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Hunted } from './only.js';
export const land = {
  kit: court, foes: FOES, deeds: DEEDS, voices: VOICES, only: Hunted, ...moves,
  // candlelight on old ivory, and in every corner the green of a wood that has come in
  mood: mood({ hour: 'inside', high: '#efe4c0', shadow: '#36432a', low: '#2a3720', mist: .45, dark: .42, wet: .22, from: 'left' }),
  air: { courtdust: { n: 90, v: [.05, .10, .03], sway: .5, s: [.010, .026], how: 1, c: [1.0, .86, .50], a: .8, add: 1, high: 5 } },          // what candles let go of, and what moss does
  brittle: { v_court_chair: ['wood', 11, .5, 1.5, { along: 'y', mix: 'bone' }], v_court_urn: ['clay', 13, .5, 1.6, { fill: ['spores'] }], v_court_hooves: ['straw', 10, .42, .7, { mix: 'bone', goods: 'bone' }], v_court_horns: ['bone', 12, .45, 1.5, { along: 'y', mix: 'wood' }], v_court_stool: ['wood', 9, .42, .9, { goods: 'coin', rich: [1.5, 1, 1.7] }] },
  litter: 'v_court_chair:3 v_court_urn:2 v_court_hooves:2 v_court_horns:1.4 v_court_stool',
  song: { root: 61.7, mode: [0, 2, 3, 5, 7, 8, 11], beat: .62, lead: 'cello', often: .30, drone: 'strings', drum: 'x..o..x..o..', bass: [0, 0, 5, 7] },          // in three: they are still dancing
};
