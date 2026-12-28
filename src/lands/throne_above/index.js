// The Throne Above, everything of it: fetched when somebody goes there (lands/bring.js). What it is about: docs/THRONE.md.
import { mood } from '../quickkit.js'; import { kit, lay } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Throne } from './only.js'; import { sounds } from './sounds.js';
export const land = {
  kit, lay, foes: FOES, deeds: DEEDS, voices: VOICES, only: Throne, sounds, ...moves,
  // starlight, thin and cold, from the left; everything warm up here is red and comes from the lamps or through the keyhole
  mood: mood({ hour: 'night', high: '#c6c2e6', shadow: '#4a3350', low: '#401a2c', mist: .35, dark: .30, wet: .22, dir: [-.62, .72, -.18], more: { far: 60, thick: .035, rim: [.30, .10, .14], back: '#050108' } }),
  air: { throneash: { n: 50, v: [.10, .22, -.06], sway: .7, s: [.012, .034], how: 0, c: [1.6, .22, .16], a: .8, add: 1, high: 8 } },
};
