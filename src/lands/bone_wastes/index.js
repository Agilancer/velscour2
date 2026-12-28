// The Bone Wastes, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { carcass } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: carcass, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // The seventh hour: a wafer of sun behind falling ash, and marrow burning green on the ground
  mood: mood({ hour: 'dusk', high: '#d8d4cc', shadow: '#5a5e5c', low: '#8d8a84', mist: .5, dark: .3, wet: 0, from: 'behind', more: { sat: .92 } }),
  air: { carcassash: { n: 170, v: [.35, -.55, .15], sway: 1.1, s: [.016, .050], how: 3, c: [.72, .71, .66], a: .75, add: 0, high: 7 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, m === 'v_carcass_geode' ? 10 : n, r, h, o]])), litter: litterOf(things),
  song: { root: 52.7, mode: [0, 1, 3, 6, 8], beat: .90, lead: 'breath', often: .30, drone: 'wind', drum: 'x.........x.....', bass: [0, 0, -1, -6] },
};
