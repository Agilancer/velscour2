// Hexenmere, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { hexen } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: hexen, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'night', high: '#cfd6c4', shadow: '#40384e', low: '#2c3a20', mist: .3, dark: .1, wet: .7, from: 'left' }),
  air: { hexdrip: { n: 46, v: [0, -2.2, 0], sway: .1, s: [.018, .04], how: 3, c: [.62, .74, .50], a: .6, add: 0, high: 8 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:1 t_bone_pile:.8'),
  song: { root: 84.8, mode: [0, 2, 3, 5, 7, 8, 11], beat: .72, lead: 'voice', often: .30, drone: 'glow', drum: 'x.....o.....', bass: [0, -4, 3, -5] },
};
