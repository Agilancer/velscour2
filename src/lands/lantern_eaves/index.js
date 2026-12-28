// Lanternrest, a hunters' town hung in one oak: decks and slung stairs that climb round its trunk, both ways round to the same place, houses that are lanterns, amber on smoke blue, and under everything a ground that nobody lets go dark. Built by lands/quicktown.js out of the words below; its houses, its oak, its people and what stands about are tools/blend/lantern_eaves.py.
import { town } from '../quicktown.js'; import { townsfolk } from '../../anim/quickfolk.js'; import { mood } from '../quickkit.js';
import { SIZES } from './houses.js'; import { PEOPLE, MOVES } from './people.js'; import { Gutter } from './only.js';
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .14, soft: .7, halo: .8, ...o }), AMBER = [1, .47, .12], HONEY = [1, .60, .24];
export const lay = town({
  name: 'Lanternrest', round: 'air', drop: { dark: [.010, .016, .026], mist: [.050, .078, .115], high: [.13, .18, .25], lamp: [1.05, .50, .13], gain: .95, coffins: 0 }, rows: 1,
  // round the oak: left and up, or right and up; both ways end at the top
  plan: [
    '..................',
    '.222222...........',
    '.2P22222<11111....',
    '.2222222<111111...',
    '.2222....k11111...',
    '.222.......1111...',
    '.^^.........^^....',
    '.11.........00....',
    '1111........000...',
    '11111.......0000..',
    '11111.....O.0000..',
    '1111k.......000...',
    '.1111<0000kkG.....',
    '.1111<0000000.....',
    '......0000000.....',
    '......0000000.....',
    '......00000.......',
    '..................'],
  floors: ['rest_a', 'rest_b', 'rest_c'], scale: [3.4, 3.4, 3.0], brick: 'bellwall', bright: 1.2, road: 1.4, dirt: .55, mote: [1.0, .62, .26],
  sizes: SIZES, houses: [['v_rest_wright', 'enchant', { by: 'v_rest_box:.4' }], ['v_rest_honey', 'alchemist', { by: 'v_rest_hives:1.2' }], ['v_rest_bow', 'weapons', { by: 'v_rest_bows:1.25' }], ['v_rest_skin', 'armor', { by: 'v_rest_hides:1.35' }], ['v_rest_moth', 'gems', { by: 'v_rest_moths:.55' }], ['v_rest_whet', 'upgrade'], ['v_rest_tooth', 'socket', { by: 'v_rest_teeth:.9' }], ['v_rest_bet', 'gamble', { by: 'v_rest_tally:1.05' }]],
  fill: 'v_rest_cot v_rest_cotb v_rest_cot', many: 6, middle: ['v_rest_oak', 3.2, 1, 0, 0], gate: ['v_rest_hoist', .5, 0], stair: 'v_rest_stair', edge: { rail: 'v_rest_rail', under: 'v_rest_under' },
  lamps: 'v_rest_lamp+v_rest_lit+v_rest_out', every: 8.5, bench: 'v_rest_bench', benches: 4, stand: 'v_rest_pot@10/13:1:1.0 v_rest_line+v_rest_wash@8/13:1:1.8 v_rest_table@gate:1:1 v_rest_rug@11/13:1:1.0 v_rest_rug@7/14:1:1.0 v_rest_rug@3/3:1:1.0 v_rest_rug@13/3:1:1.0 v_rest_table@4/10:1:1 v_rest_bows@5/12:1:1.25 v_rest_hives@6/2:1:1.2 v_rest_line+v_rest_wash@13/3:1:1.8 v_rest_hides@2/9:1:1.35 v_rest_moths:2:.55 v_rest_hives:1:1.2 v_rest_tally@middle:1:1.05', loose: 'v_rest_box:4 v_rest_cask:4 t_crate:2 h_sacks:1', bits: 30,
  smoke: { v_rest_pot: [[0, 1.0, 0]] }, hang: 'v_rest_garl@floor:12:4.4 v_rest_bunch:26:2.3 v_rest_big:5:5', swing: { v_rest_bunch: [13, 1.3], v_rest_big: [13, .7], v_rest_garl: [9, .5], v_rest_wash: [1.95, 1.6], v_rest_lit: [2.98, .8], v_rest_out: [2.98, .8] },
  burn: { v_rest_lit: [{ x: .60, y: 2.55, z: .52, l: L(AMBER, 30, 9.5) }], v_rest_bunch: [{ x: 0, y: 1.5, z: 0, l: L(AMBER, 9, 5.5, { halo: .4 }) }], v_rest_big: [{ x: 0, y: 1.1, z: 0, l: L(AMBER, 20, 8, { halo: 1.2 }) }], v_rest_stair: [{ x: -1.98, y: 1.0, z: 1.98, l: L(AMBER, 9, 5) }],
    v_rest_oak: [{ x: 0, y: 2.2, z: 0, l: L(HONEY, 70, 17, { halo: 2.6, flick: .05 }) }, { x: 2.6, y: .8, z: 2.6, l: L(AMBER, 16, 7) }], v_rest_hoist: [{ x: 0, y: 4.0, z: 0, l: L(AMBER, 16, 7) }], v_rest_garl: [{ x: 0, y: 3.6, z: 0, l: L(AMBER, 12, 7, { halo: .3 }) }], v_rest_pot: [{ x: 0, y: .5, z: 0, l: L([1, .32, .08], 16, 6, { flick: .3 }) }], v_rest_table: [{ x: .55, y: 1.2, z: 0, l: L(HONEY, 12, 5) }], v_rest_moths: [{ x: 0, y: 1.0, z: 0, l: L(HONEY, 14, 5.5) }], v_rest_tally: [{ x: 0, y: 2.0, z: .4, l: L(AMBER, 8, 4.5) }], v_rest_teeth: [{ x: 0, y: 1.3, z: -.2, l: L(AMBER, 8, 4) }], v_rest_hives: [{ x: .55, y: .3, z: .52, l: L([1, .45, .06], 5, 3) }] },
  people: PEOPLE,
});
export const land = {
  lay, only: Gutter, ...townsfolk(MOVES),
  // evening smoke between the boughs: what falls from above is blue, whatever is warm was lit by somebody
  mood: mood({ hour: 'night', high: '#a9bdd6', shadow: '#2c3a48', low: '#243444', mist: .55, dark: .42, wet: .22, from: 'left' }),
  air: { restmoths: { n: 90, v: [.10, .16, -.08], sway: 1.7, s: [.010, .026], how: 1, c: [1.0, .60, .22], a: .8, add: 1, high: 7 } },
  brittle: { v_rest_box: ['wood', 11, .36, .72, { goods: 'dust', top: 0 }], v_rest_cask: ['wood', 13, .36, .74, { along: 'y', goods: 'dust', mix: 'iron' }] },
  sounds: () => ({
    // a wick that drowns in its own fat, and one that is lit again
    restout: (A, c, o, t, s = 1) => { A.hiss(o, t, .34, 2600 / s, 500, 1.2, 'bandpass', .34, .01); A.tone(o, t + .05, .5, 190 / s, 64, 'sine', .22, .03); for (let i = 0; i < 4; i++) A.hiss(o, t + i * .06, .03, 1500 + i * 300, 700, 5, 'bandpass', .22, .002); },
    restlit: (A, c, o, t, s = 1) => { A.hiss(o, t, .42, 500, 2400 / s, 1, 'bandpass', .30, .10); [392, 588, 784].forEach((f, i) => A.tone(o, t + .10 + i * .08, .9, f * s, f * s, 'triangle', .10, .01)); },
  }),
};
