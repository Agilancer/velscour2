// The Ten Floodgates, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { sluice } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: sluice, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'storm', high: '#dfe6ea', shadow: '#56646e', low: '#4a5860', mist: .25, dark: .02, wet: .6, from: 'right' }),
  air: { galespray: { n: 70, v: [2.6, -.7, 1.1], sway: .6, s: [.018, .045], how: 3, c: [.78, .84, .88], a: .55, add: 0, high: 8 } },
  brittle: { ...Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), v_sluice_bucket: ['wood', 9, 0.35, 1.13, { along: 'y', spill: 'water' }] }, litter: litterOf(things, 't_crate:1.2 t_barrel:1'),
  song: { root: 47.6, mode: [0, 2, 4, 6, 7, 9, 10], beat: .46, lead: 'organ', often: .28, drone: 'engine', drum: 'x..o..x.o..ox...', bass: [0, 2, -3, -5] },
};
