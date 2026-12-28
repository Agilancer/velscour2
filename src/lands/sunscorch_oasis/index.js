// Sunscorch Oasis, the one town by day: a round market between three wells, lanes like spokes, a terrace behind it to which one walks up on trodden mud, because of the camels. Melon and washed indigo. High over the market hang strips of tent; one never sees them, only the stripes they lay over everybody. Built by lands/quicktown.js out of the words below; its houses, its wheel, its people and what stands about are tools/blend/sunscorch_oasis.py.
import { town } from '../quicktown.js'; import { townsfolk } from '../../anim/quickfolk.js'; import { mood } from '../quickkit.js';
import { SIZES } from './houses.js'; import { PEOPLE, MOVES } from './people.js'; import { Third } from './only.js';
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .2, soft: .7, halo: .5, ...o }), COAL = [1, .34, .10];
export const lay = town({
  name: 'Sunscorch Oasis', round: 'land', climb: 'ramp',
  // the market round the wheel; two ramps behind it, one lane to the right, one to the gate; the third has been walled up
  plan: [
    '................',
    '.2222...........',
    '.2P22<111111....',
    '.2222<1111111...',
    '......111k111...',
    '.......^^..^....',
    '...00000000000..',
    '..0000000000000.',
    '..000000M000000.',
    '..0000000000000.',
    '..000000kG000...',
    '..000000........',
    '...0000.........',
    '................'],
  floors: ['awn_a', 'awn_b', 'awn_c'], scale: [4.2, 5.0, 3.2], brick: 'awn_c', bright: 1.35, road: 1.7, dirt: .5, mote: [1.0, .88, .66],
  sizes: SIZES, houses: [['v_awn_water', 'alchemist', { by: 'v_awn_jars:.95' }], ['v_awn_stable', 'upgrade', { by: 'v_awn_patient:1.4' }], ['v_awn_lens', 'gems', { by: 'v_awn_grind:1.2' }], ['v_awn_mend', 'armor', { by: 'v_awn_loom:1.7' }], ['v_awn_grave', 'weapons'], ['v_awn_still', 'enchant'], ['v_awn_bones', 'socket', { by: 'v_awn_heap:1.05' }], ['v_awn_coffin', 'gamble', { by: 'v_awn_coffins:1.1' }]],
  fill: 'v_awn_cot v_awn_cotb v_awn_cot', many: 5, middle: ['v_awn_wheel+v_awn_turn+v_awn_bucket', 2.3, .84, 62, -.25], gate: 'v_awn_gate', stair: 'v_awn_ramp', edge: { rail: 'v_awn_low', back: 'v_awn_wall', under: 'v_awn_face' },
  lamps: 'v_awn_mast+v_awn_pennon', every: 9, bench: 'v_awn_bench', benches: 3,
  stand: 'v_awn_line+v_awn_dyed@12/8:1:2.2 v_awn_vats@gate:1:1.6 v_awn_stalla@11/9:1:1.5 v_awn_stallb@5/10:1:1.5 v_awn_stallc:3:1.5 v_awn_well@3/9:1:1.35 v_awn_well@8/3:1:1.35 v_awn_pegs@6/9:1:1.05 v_awn_basket@11/8:2:.35', loose: 'v_awn_urn:4 v_awn_basket:2 h_sacks:1', bits: 22,
  hang: 'v_awn_sail@floor:24:6.4', unseen: ['v_awn_sail'], swing: { v_awn_sail: [30, .25], v_awn_pennon: [6.2, 1.8], v_awn_dyed: [2.7, 1.5] }, spin: { v_awn_turn: ['z', 4.35] },
  smoke: { v_awn_vats: [[.98, .7, 0]] }, trees: 'v_awn_palm:7 v_awn_dune:8', low: 'v_awn_thorn:16',
  burn: { v_awn_still: [{ x: -1.0, y: 3.0, z: .4, l: L(COAL, 12, 5) }], v_awn_wheel: [{ x: 0, y: -.6, z: 0, l: L([.25, .45, 1], 7, 4.5, { flick: 0, halo: .2 }) }] },
  people: PEOPLE,
});
export const land = {
  lay, only: Third, ...townsfolk(MOVES),
  // a high sun from the left through dust: whatever it does not reach is indigo, never black
  mood: mood({ hour: 'noon', high: '#fbe6c0', shadow: '#4a5a90', low: '#8a7458', mist: .10, dark: .48, wet: .06, dir: [-.66, .72, .22] }),
  air: { awnmotes: { n: 70, v: [.30, -.02, .22], sway: .9, s: [.010, .024], how: 1, c: [1.0, .80, .60], a: .5, add: 1, high: 6 } },
  brittle: { v_awn_urn: ['stone', 11, .28, .66, { goods: 'dust', top: 0 }], v_awn_basket: ['wood', 10, .33, .44, { goods: 'dust', top: 0 }] },
  sounds: () => ({
    // bone on bronze: a tooth of the wheel goes by
    awntooth: (A, c, o, t, s = 1) => { A.tone(o, t, .22, 240 * s, 170 * s, 'triangle', .22, .004); A.hiss(o, t, .05, 1900 * s, 900, 4, 'bandpass', .30, .002); A.tone(o, t + .01, .6, 118 * s, 112 * s, 'sine', .20, .01); },
    // a bucket put down on wet mud brick, and what runs off it
    awnbucket: (A, c, o, t, s = 1) => { A.tone(o, t, .25, 150 / s, 70, 'sine', .4, .004); A.hiss(o, t, .06, 700, 300, 1.4, 'bandpass', .4, .002); for (let i = 0; i < 6; i++) A.tone(o, t + .16 + i * .09 + Math.random() * .05, .06, 700 + Math.random() * 900, 1500 + Math.random() * 700, 'sine', .07, .004); },
    // it has been taken: a long breath in, from below
    awntake: (A, c, o, t, s = 1) => { A.hiss(o, t, 1.3, 160, 900 * s, 2.4, 'bandpass', .34, .9); A.tone(o, t + .2, 1.2, 58, 74, 'sine', .3, .6); A.tone(o, t + 1.35, .3, 92, 46, 'sine', .4, .004); },
  }),
};
