// The Throne Above, everything of it: fetched when somebody goes there (lands/bring.js). What it is about: docs/THRONE.md.
import { mood } from '../quickkit.js'; import { kit, lay } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Throne } from './only.js'; import { sounds } from './sounds.js';
export const land = {
  kit, lay, foes: FOES, deeds: DEEDS, voices: VOICES, only: Throne, sounds, ...moves,
  // starlight, thin and cold, from the left; the floor is cold slate; what is warm comes from the lamps, what is red is his blood or stands behind the door
  mood: mood({ hour: 'night', high: '#c4d2ea', shadow: '#36425a', low: '#1d2432', mist: .35, dark: .30, wet: .22, dir: [-.62, .72, -.18], more: { far: 60, thick: .035, rim: [.12, .17, .25], back: '#050108' } }),
  air: { throneash: { n: 50, v: [.10, .22, -.06], sway: .7, s: [.012, .034], how: 0, c: [1.6, .22, .16], a: .8, add: 1, high: 8 } },
};
