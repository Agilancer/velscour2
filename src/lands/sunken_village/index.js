// Low Mercy, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { mercy } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Lamps } from './only.js';
export const land = {
  kit: mercy, foes: FOES, deeds: DEEDS, voices: VOICES, only: Lamps, ...moves,
  // a clear night after a clear day: a high blue moon, no fog at all, and all that is warm in the picture lies under water
  mood: mood({ hour: 'night', high: '#a8d4e8', shadow: '#1c3a4a', low: '#2c5a66', mist: .12, dark: .2, wet: .7, from: 'left', more: { fog: [.020, .046, .058], low: [.030, .078, .090], back: '#04121a', thick: .02, mist: .2, sat: 1.12, con: 1.06 } }),
  air: { mercydrops: { n: 90, v: [0, 1.0, 0], sway: .25, s: [.010, .026], how: 1, c: [.62, .90, .95], a: .55, add: .3, high: 5 } },          // it does not fall, it goes up: bubbles, and nobody here has noticed that there is no water round them
  brittle: { v_mercy_pots: ['clay', 7, .42, .8, { along: 'y', goods: 'dust' }], v_mercy_clock: ['wood', 13, .92, .5, { mix: 'iron', goods: 'glass' }], v_mercy_chair: ['wood', 11, .40, .8, {}], v_mercy_chest: ['wood', 12, .44, .6, { mix: 'straw', fill: ['maggots'] }] },
  litter: 'v_mercy_pots:3 v_mercy_chair:2.4 v_mercy_chest:2 v_mercy_clock:1.2 t_barrel:.5 t_crate:.5 t_clay_jar:.5 t_urn:.5',
  song: { root: 67.3, mode: [0, 2, 3, 5, 7, 8, 11], beat: .66, lead: 'clock', often: .16, drone: 'bowls', drum: 'h...............', bass: [0, 0, -4, -5] },
};
