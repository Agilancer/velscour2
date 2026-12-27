// Stiltwick, a town on nine hundred legs: seven decks on piles round open water, stairs and bridges between them, white above the flood line and tarred below it, and every door the same red, so that it is found in fog. Built by lands/quicktown.js out of the words below; its houses and what stands about are tools/blend/stiltwick.py.
import { town } from '../quicktown.js';
import { SIZES } from './houses.js'; import { PEOPLE } from './people.js'; import { Knocking } from './only.js';
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .12, soft: .7, halo: .9, ...o }), WICK = [1, .60, .22], STAR = [1, .78, .26];
export const lay = town({
  name: 'Stiltwick', plan: 'platforms', dials: { decks: 6, climb: 2 }, round: 'water', deep: 1.9, sea: { deep: '#1c2828', sheen: '#5a6c62', star: '#ffc838', stars: .5 }, rows: 1,
  floors: ['planks', 'millmud', 'scrubbed'], scale: [4, 6, 3.4], brick: 'bellwall', bright: 1.35, road: 1.5, dirt: .35, mote: [.9, .7, .35],
  sizes: SIZES, houses: [['v_stilt_post', 'gamble', { by: 'v_stilt_box:.4 v_stilt_crate:.5' }], ['v_stilt_hull', 'weapons', { by: 'v_stilt_net:1.4' }], ['v_stilt_legs', 'armor', { by: 'v_stilt_limbs:1.1' }], ['v_stilt_smoke', 'alchemist', { by: 'v_stilt_rack:1.35 v_stilt_creel:.4' }], ['v_stilt_cotb', 'upgrade', { by: 'v_stilt_smith:1.1' }], ['v_stilt_oil', 'enchant'], ['v_stilt_ward', 'socket']],
  fill: 'v_stilt_cot v_stilt_cotb v_stilt_cot', many: 7, middle: ['v_stilt_tide', .8], gate: ['v_stilt_boat', 1.2, 0], stair: 'v_stilt_stair', edge: { rail: 'v_stilt_rail', under: 'v_stilt_legsa' },
  lamps: 'v_stilt_lamp', every: 8, bench: 'v_stilt_bench', benches: 4, stand: 'v_stilt_rack:2:1.35 v_stilt_net:3:1.4 v_stilt_creel:6:.4 v_stilt_crate:4:.5 v_stilt_limbs:1:1.1', loose: 't_barrel:3 t_crate:2 h_sacks:1 v_stilt_creel:3 v_stilt_crate:2', bits: 20, afloat: 'v_stilt_boat:4',
  burn: { v_stilt_lamp: [{ x: .62, y: 2.5, z: .55, l: L(WICK, 26, 9.5) }], v_stilt_tide: [{ x: 0, y: 3.5, z: .9, l: L(WICK, 30, 11) }, { x: 0, y: 12.8, z: .5, l: L(STAR, 22, 9, { halo: 1.8 }) }], v_stilt_boat: [{ x: 0, y: 1.36, z: -2.18, l: L(WICK, 12, 6) }], v_stilt_stair: [{ x: -1.93, y: 1.36, z: 1.85, l: L(WICK, 9, 5) }], v_stilt_smith: [{ x: 0, y: .9, z: 0, l: L([1, .40, .12], 24, 7, { flick: .3, fire: 1 }) }] },
  // the stars lie in the water a second time, and there they are nearer
  shine: [[.50, .52, 7, 5, 1.5], [.58, .44, 4, 4, .9], [.44, .58, 4, 4, .8], [.52, .36, 5, 4, 1.1], [.62, .56, 4, 3.5, .7], [.92, .60, 5, 5, 1.2], [.30, .90, 6, 5, 1.2], [.60, .97, 5, 5, 1.0], [.98, .35, 4, 4, .9]], star: '#ffd84a',
  people: PEOPLE,
});
export const land = {
  lay, only: Knocking,
  // fog that has come up to look over the rail; what light there is hangs in glass
  mood: { moon: '#c9cfa8', moonK: 2.5, dir: [-.50, .74, .30], sky: '#66707a', ground: '#2e2a26', hemi: 2.7, env: 1.1, fog: [.030, .037, .036], low: [.056, .066, .060], mist: 1.5, thick: .09, deep: .07, far: 33, exp: 1.55, back: '#05080a', wet: .74, tint: [1.05, 1.0, .92], shade: [.90, 1.0, 1.06], sat: 1.04, con: 1.09, rim: [.16, .22, .22] },
  air: { stiltdrip: { n: 130, v: [.35, -.10, .2], sway: .8, s: [.008, .022], how: 2, c: [.70, .74, .66], a: .5, add: 0, high: 6 } },
  brittle: { v_stilt_creel: ['wood', 11, .42, .7, { goods: 'nails', top: 0 }], v_stilt_crate: ['wood', 11, .48, .62, { goods: 'nails', top: 1 }] },
  sounds: () => ({ stiltknock: (A, c, o, t, s = 1) => { for (const [f, v, d] of [[74, .8, .26], [131, .34, .15], [208, .16, .08]]) A.tone(o, t, d, f / s, f * .72 / s, 'sine', v, .002); A.hiss(o, t, .05, 900 / s, 320, 2, 'bandpass', .5, .001); A.hiss(o, t + .05, .3, 240, 120, 1.2, 'lowpass', .18, .02); } }),
};
