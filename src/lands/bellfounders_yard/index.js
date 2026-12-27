// The Bellfounder's Yard, everything of it: fetched when somebody goes there (lands/bring.js).
import { bellyard } from './kit.js';
export const land = {
  kit: bellyard, foes: {}, who: {}, die: {}, is: {}, falls: {}, own: {}, beasts: {}, deeds: () => ({}), only: class { update() {} clear() {} }, voices: () => ({}),
  // a green night: the moon comes through copper smoke, and everything it does not reach is brown and soot
  mood: { moon: '#d3dccb', moonK: 3.6, dir: [-.42, .84, -.22], sky: '#72887c', ground: '#54432f', hemi: 2.6, env: 1.15, fog: [.024, .033, .023], low: [.030, .044, .026], mist: 1.3, thick: .10, deep: .07, far: 31, exp: 1.55, back: '#040805', wet: .32, tint: [1.03, 1.01, .94], shade: [.94, 1.03, .97], sat: 1.02, con: 1.10, rim: [.16, .24, .17] },
  air: { greensoot: { n: 210, v: [.25, .85, -.15], sway: .7, s: [.010, .030], how: 2, c: [.95, .72, .30], a: .8, add: 1, high: 7 } },
  brittle: {}, litter: 't_barrel:2 t_crate:2',
};
