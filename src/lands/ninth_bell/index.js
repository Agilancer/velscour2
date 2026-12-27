// Ninth Bell Harbour: three streets on a black rock in the sea. One comes in at the top, by the light, and goes down to the quay where the Dawnwake lies. White walls, green doors, and one lamp that turns and is given back by every wall it passes. Built by lands/quicktown.js out of the words below; its houses, its light, its ship, its people are tools/blend/ninth_bell.py.
import { town } from '../quicktown.js'; import { townsfolk } from '../../anim/quickfolk.js'; import { mood } from '../quickkit.js';
import { SIZES } from './houses.js'; import { PEOPLE, MOVES } from './people.js'; import { Leave } from './only.js';
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .12, soft: .8, halo: .6, ...o }), OIL = [.62, 1, .78], LAMP = [.30, 1, .58];
export const lay = town({
  name: 'Ninth Bell Harbour', round: 'water', deep: 1.9, sea: { deep: '#0d1518', sheen: '#33504a', star: '#9fd8b4', stars: .14 },
  // the top street round the light; the middle one to its right; under both the quay, and the ship to the left of it
  plan: [
    '...................',
    '...3333333.........',
    '..333333333.2222...',
    '..333333333<22222..',
    '..33...3333<22222..',
    '..33.O.333..22222..',
    '..33...333...^^....',
    '..3333Gk33..11111..',
    '............111111.',
    '............111111.',
    '.............^^....',
    '..00000000000000...',
    '..00P0000000000000.',
    '..0000000000000....',
    '...................'],
  floors: ['quay_a', 'quay_b', 'quay_c'], scale: [4.4, 4.6, 3.0], brick: 'bellwall', bright: 1.35, road: 1.5, dirt: .4, mote: [.72, .95, .86],
  sizes: SIZES, houses: [['v_quay_trim', 'enchant'], ['v_quay_egg', 'alchemist', { by: 'v_quay_nests:1.05' }], ['v_quay_found', 'upgrade', { by: 'v_quay_moulds:1.35' }], ['v_quay_tattoo', 'socket', { by: 'v_quay_chair:.95' }], ['v_quay_sail', 'armor', { by: 'v_quay_canvas:1.75' }], ['v_quay_due', 'gamble', { by: 'v_quay_board:1.25' }], ['v_quay_dive', 'gems', { by: 'v_quay_finds:1.35' }], ['v_quay_gaff', 'weapons', { by: 'v_quay_harp:1.1' }]],
  fill: 'v_quay_cot v_quay_cotb v_quay_cot', many: 5, middle: ['v_quay_light', 4.2, 1, 0, -6.4], stair: 'v_quay_stair', edge: { rail: 'v_quay_rail', back: 'v_quay_wall', under: 'v_quay_rock' },
  fixed: [['v_quay_ship', .15, 11.6, 0]], afloat: 'v_quay_boat:3:2.2',
  lamps: 'v_quay_lamp', every: 7.5, bench: 'v_quay_bench', benches: 4, stand: 'v_quay_walk@9/2:1:2.9 v_quay_ninth@9/12:1:.7 v_quay_line+v_quay_wash@14/8:1:1.8 v_quay_net@12/11:1:1.5 v_quay_net:1:1.5 v_quay_line+v_quay_wash@13/4:1:1.8', loose: 'v_quay_pot:5 v_quay_cask:4 t_crate:1.4', bits: 26,
  swing: { v_quay_wash: [2.05, 1.9] },
  burn: { v_quay_lamp: [{ x: 0, y: 1.2, z: 0, l: L(OIL, 11, 5.5) }], v_quay_light: [{ x: 3, y: 2.8, z: 3, l: L(LAMP, 60, 13, { flick: 0, turn: 9.5, halo: 0 }) }, { x: 9, y: 2.6, z: 9, l: L(LAMP, 46, 13, { flick: 0, turn: 21, halo: 0 }) }, { x: 0, y: 3.2, z: 0, l: L(LAMP, 18, 9, { flick: 0, halo: 2 }) }], v_quay_moulds: [{ x: -.75, y: 1.2, z: 0, l: L([1, .40, .12], 13, 5) }], v_quay_ship: [{ x: 0, y: 3.4, z: -9, l: L(LAMP, 18, 7) }, { x: 2, y: 2, z: 1, l: L(OIL, 10, 6) }] },
  people: PEOPLE,
});
export const land = {
  lay, only: Leave, ...townsfolk(MOVES),
  // a wet night with hardly a moon: the white is the walls' own, the green is the lamp's, and it is never there for long
  mood: mood({ hour: 'night', high: '#b9cbd0', shadow: '#26383c', low: '#1c3a36', mist: .45, dark: .38, wet: .62, from: 'left' }),
  air: { quayspray: { n: 80, v: [.55, -.55, .40], sway: .5, s: [.008, .018], how: 1, c: [.70, .95, .88], a: .45, add: 1, high: 6 } },
  brittle: { v_quay_pot: ['wood', 9, .37, .54, { goods: 'dust', top: 0 }], v_quay_cask: ['wood', 13, .34, .78, { along: 'y', goods: 'dust', mix: 'iron' }] },
  sounds: () => ({
    // one of the eight; the ninth is a third lower than it should be and comes through water
    quaybell: (A, c, o, t, s = 1) => { for (const [m, a, l] of [[1, .20, 2.6], [2.01, .10, 1.6], [2.98, .06, 1.0], [4.3, .03, .5]]) A.tone(o, t, l, 523 * s * m, 521 * s * m, 'sine', a, .003); A.hiss(o, t, .03, 4200, 2600, 6, 'bandpass', .20, .001); },
    quayninth: (A, c, o, t, s = 1) => { for (const [m, a, l] of [[1, .42, 5.5], [1.49, .16, 4.4], [2.02, .14, 3.4], [2.76, .07, 2.2]]) A.tone(o, t, l, 98 * s * m, 95 * s * m, 'sine', a, .05); A.hiss(o, t + .1, 2.6, 220, 90, 1.6, 'lowpass', .30, .5); },
    // somebody comes up out of the water, or goes back
    quayrise: (A, c, o, t, s = 1) => { A.hiss(o, t, .9, 420 * s, 1500 * s, .9, 'bandpass', .34, .12); for (let i = 0; i < 7; i++) A.tone(o, t + .3 + Math.random() * .8, .06, 500 + Math.random() * 900, 1300 + Math.random() * 600, 'sine', .06, .004); },
    quaycoin: (A, c, o, t, s = 1) => { A.tone(o, t, .12, 1900 * s, 1700 * s, 'triangle', .14, .002); A.hiss(o, t + .02, .16, 900, 500, 2, 'bandpass', .26, .01); A.tone(o, t + .09, .2, 2500 * s, 2300 * s, 'triangle', .08, .002); },
  }),
};
