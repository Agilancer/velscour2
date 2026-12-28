// The Amber Wastes, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { resin } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: resin, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // a late sun that comes through the dunes: what is bright here lies under one's boots
  mood: mood({ hour: 'dusk', high: '#ffc478', shadow: '#6a3c1c', low: '#a8580c', mist: .35, dark: .10, wet: .35, more: { dir: [-.62, .50, -.60], ground: '#8a4c14', hemi: 2.1, sat: .84 } }),
  air: { resinmote: { n: 70, v: [.04, .16, .03], sway: .8, s: [.012, .034], how: 1, c: [1.5, .78, .18], a: .8, add: 1, high: 5 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 78.9, mode: [0, 1, 4, 6, 7, 10], beat: .92, lead: 'box', often: .24, drone: 'glow', drum: 'x.........o.....', bass: [0, 0, -3, 1] },
};
