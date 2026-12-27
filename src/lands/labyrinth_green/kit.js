// The Green Labyrinth as a place: mown lawn and raked gravel under a glass roof, chessmen of box at every corner, and hedges in which one sees, where the shears have been, what a hedge is made of.
import { kit } from '../quickkit.js';
/** Noon comes down between two bars of the roof. */
const noon = (u = 0, v = 0, r = 2.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.40, .34, .13] }); };
/** The hedges of a maze: a net of breast-high rows, every corner of it with a way out, and here and there one that the shears have opened. */
const maze = (o, A, W) => { const g = 3.55, I = Math.floor((W.X * 2 - 2.6) / g), J = Math.floor((W.Z * 2 - 2.6) / g), x0 = -I * g / 2, z0 = -J * g / 2, set = (x, z, along) => W.r.chance(.80) && W.box(W.r.chance(.86) ? 'v_hedge_block' : 'v_hedge_low', x, z, { solid: 1.02, turn: 0, loose: .02, face: along ? [x, z + 9] : [x + 9, z], r: 1.75 }); for (let i = 0; i <= I; i++) for (let j = 0; j <= J; j++) { const x = x0 + i * g, z = z0 + j * g, right = i < I && (j === J || W.n.chance(.5)); if (right) set(x + g / 2, z, true); else if (j < J) set(x, z + g / 2, false); } W.lamp(0, 0, undefined, { at: [0, -3] }); W.lamp(W.h * .7, 0); W.lamp(-W.h * .7, .4); W.small(4, { edge: 2.4 }); W.bits(10); W.drag([-2.4, 1.6], [2.2, -2.4], .5); noon(.6, .6, 2.2)(o, A, W); };
export const hedge = kit({
  name: 'labyrinth_green', country: 'walled', floors: 'hedge_a hedge_b hedge_c', across: [4, 4, 4], bright: 1.6, mote: '#e8e090',
  inlay: 'patches 1.2', earth: 'runner 1.5 + edges .5', brick: 'hedge_b', rail: 'baluster',
  walls: 'v_hedge_wall_a:4 v_hedge_wall_b:1.6 v_hedge_wall_c:1', posts: 'v_hedge_post_a v_hedge_post_b', stubs: 'v_hedge_stub', low: 'v_hedge_low', beyond: 'v_hedge_far_a:2 v_hedge_far_b', weeds: 'v_hedge_daisy:3 v_hedge_clip',
  small: 'v_hedge_pot:3 v_hedge_skep:1.4 v_hedge_barrow:1.2 v_hedge_can:1.6 v_hedge_cloche:1.8 h_bench:.6', bits: 'v_hedge_clip:4 v_hedge_daisy:3 g_gib_meat g_gib_guts',
  lamps: { stand: ['v_hedge_lamp_a', 1.75, 'GOLD', { p: 15, r: 7.5 }], wall: ['v_hedge_lamp_b', .5, '#ffcf7a'], as: 'GOLD' }, glow: { v_hedge_lamp_a: ['warm', .45, .75, 7], v_hedge_lamp_b: ['warm', .45, .75, 6], v_hedge_skep: ['warm', .5, .8, 4] },
  sizes: { v_hedge_great: 3.3, v_hedge_cut: 1.9, v_hedge_tea: 2.4, v_hedge_fount: 2.4, v_hedge_bed: 1.1, v_hedge_block: 1.75, v_hedge_knight: .8, v_hedge_low: 1.0, v_hedge_clip: .5, v_hedge_daisy: .4, v_hedge_barrow: .8 },
  first: ['gate', { end: 'v_hedge_knight', side: 'v_hedge_bed' }], last: ['arena', { of: 'v_hedge_great', ring: 'v_hedge_knight:2 v_hedge_bed', many: 10, glow: 'GOLD', floor: 'inlay', also: noon(0, 0, 3.6) }],
  rooms: {
    maze, round: maze,
    tea: ['corner', { end: 'v_hedge_tea', of: 'v_hedge_low', floor: 'inlay', also: noon(0, 1.4, 2.6) }],
    cut: ['workshop', { end: 'v_hedge_cut', of: 'v_hedge_block v_hedge_barrow', small: 'v_hedge_barrow:2 v_hedge_can v_hedge_pot', blood: 2, also: noon(1.4, -.6, 2) }],
    fount: ['crossing', { end: 'v_hedge_fount', of: 'v_hedge_knight', floor: 'middle', also: noon(0, .4, 2.8) }],
    beds: ['field', { of: 'v_hedge_bed', gap: .9, floor: 'earth', also: noon(-1.6, 1, 2.2) }],
    chess: ['field', { of: 'v_hedge_knight', gap: 1.6, floor: 'inlay', blood: 2, also: noon(.6, .6, 3) }],
    walk: ['avenue', { of: 'v_hedge_low v_hedge_bed', end: 'v_hedge_cut', floor: 'earth', also: noon(0, -1.6, 2) }],
  },
  packs: 'v_hedge_gardener 4-6; v_hedge_lion 2-4; v_hedge_gardener 2-3 + v_hedge_dial 1; v_hedge_bees 1-2 + v_hedge_gardener 2-3; v_hedge_minotaur 1-2; v_hedge_lion 2-3 + v_hedge_bees 1; v_hedge_dial 1-2 + v_hedge_lion 2; v_hedge_minotaur 1 + v_hedge_gardener 3-4',
  more: { stair: 'v_hedge_stair', heights: { stairs: 'block', stone: 'hedge_b', climb: .9, most: 2, stage: .65, ramp: 0 } },
});
