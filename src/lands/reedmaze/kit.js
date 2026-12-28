// The Reedmaze as a place: ankle-deep white water, a road of duckboards, and reed twice as high as a man round everything. What stands in the rooms are boats and what boats were for.
import { kit, rooms } from '../quickkit.js';
/** The fog opens for as long as it takes to look. */
const gap = (u = 0, v = 0, r = 2.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.20, .22, .20] }); };
const REEDS = 'v_punt_reeds_a:3 v_punt_reeds_b:3 v_punt_reeds_c:1.1';
/** Lengths of sedge on a net, every corner with a way out; one looks for the way and hears somebody else looking for it. */
const maze = (o, A, W) => {
  const g = 3.6, I = Math.floor((W.X * 2 - 2.4) / g), J = Math.floor((W.Z * 2 - 2.4) / g), x0 = -I * g / 2, z0 = -J * g / 2, set = (x, z, along) => W.r.chance(.60) && W.box('v_punt_sedge', x, z, { solid: 1.0, turn: 0, loose: .05, face: along ? [x, z + 9] : [x + 9, z], r: 1.7 });
  for (let i = 0; i <= I; i++) for (let j = 0; j <= J; j++) { const x = x0 + i * g, z = z0 + j * g, right = i < I && (j === J || W.n.chance(.5)); if (right) set(x + g / 2, z, true); else if (j < J) set(x, z + g / 2, false); }
  W.lamp(0, 0, undefined, { at: [0, -3] }); W.lamp(W.h * .7, 0, 'v_punt_lamp_b'); W.pool(-W.h * .5, .8, 1.9); W.pool(W.h * .5, -1, 1.6); W.small(4, { edge: 2.4 }); W.bits(9); W.drag([-2.2, 1.4], [2.4, -2.2], .5); gap(.5, .5, 2.2)(o, A, W);
};
export const reeds = kit({
  name: 'reedmaze', country: 'open', floors: 'punt_a punt_b punt_c', across: [3.6, 3.2, 3.6], bright: 1.09, mote: '#dfe4da',
  brick: 'punt_c', railBright: 1.0, inlay: 'runner .75', earth: 'patches .8 + edges .7', water: .62,
  low: 'v_punt_low', trees: [['v_punt_reeds_a', 3, [.85, 1.25], 1.35], ['v_punt_reeds_b', 3, [.9, 1.3], 1.35], ['v_punt_reeds_c', 1.1, [.9, 1.3], 1.9]], weeds: 'v_punt_tuft:4 v_punt_mat:2.4', small: 'v_punt_ducks:2 v_punt_creel:3 v_punt_moor:1.2 v_punt_pail:2',
  lamps: { stand: ['v_punt_lamp_a', 1.95, '#f0e0a0', { p: 15, r: 6.5 }], floor: ['v_punt_lamp_b', .35, '#dfe8a8', { p: 14, r: 5 }], as: '#f0e0a0' }, shine: { v_punt_ferry: [1.95, '#f0e0a0', 20, 1.64, -.18], v_punt_great: [1.5, '#f0e0a0', 26, 1.3, 1.85] },
  glow: { v_punt_lamp_a: ['warm', .42, .66, 6], v_punt_lamp_b: ['pale', .30, .58, 5], v_punt_ferry: ['warm', .55, .85, 5], v_punt_great: ['warm', .60, .90, 5] },
  sizes: { v_punt_reeds_a: 1.35, v_punt_reeds_b: 1.3, v_punt_reeds_c: 1.3, v_punt_great: 2.2, v_punt_pipe: 2.1, v_punt_traps: 1.6, v_punt_ferry: 2.2, v_punt_hull: 1.5, v_punt_bell: 1.6, v_punt_sedge: 1.7, v_punt_low: 1.0, v_punt_tuft: .4, v_punt_mat: .5, v_punt_moor: .45, v_punt_creel: .5 },
  first: ['gate', { of: 'v_punt_bell', side: 'v_punt_hull' }],
  last: ['arena', { of: 'v_punt_great', ring: REEDS, tall: true, many: 11, glow: '#f0e0a0', also: gap(-1, 1, 3.4) }],
  rooms: {
    maze, blind: maze,
    decoy: ['corner', { end: 'v_punt_pipe', of: 'v_punt_reeds_b', small: 'v_punt_ducks', also: gap(-.4, -.4, 2) }],
    traps: ['workshop', { end: 'v_punt_traps', of: 'v_punt_traps v_punt_low', small: 'v_punt_creel:3 v_punt_pail', blood: 2 }],
    ferry: ['pool', { end: 'v_punt_ferry', of: 'v_punt_low v_punt_tuft:2 v_punt_mat:2', light: 'v_punt_lamp_b', wet: .95, also: gap(0, .6, 2.8) }],
    counted: ['graves', { of: 'v_punt_hull', end: 'v_punt_bell', small: 'v_punt_moor v_punt_pail', also: gap(.8, -.8, 2) }],
    channel: ['avenue', { of: 'v_punt_reeds_a v_punt_reeds_b', tall: true, end: 'v_punt_ferry', floor: 'inlay', light: 'v_punt_lamp_b' }],
    island: ['grove', { of: REEDS, low: 'v_punt_tuft', many: 6, also: gap(0, .4, 2.6) }],
  },
  packs: 'v_punt_reedman 3-4; v_punt_crawler 2; v_punt_reedman 2-3 + v_punt_poleman 1; v_punt_trap 2-3; v_punt_boomer 1 + v_punt_reedman 3-4; v_punt_crawler 1-2 + v_punt_trap 1-2; v_punt_poleman 1-2 + v_punt_boomer 1; v_punt_trap 2 + v_punt_boomer 1-2',
  more: { stair: 'v_punt_stair', heights: { stairs: 'rough', stone: 'punt_b', ledge: 'rock', climb: .8, most: 2, stage: .5, swell: .25, ramp: .1 } },
});
void rooms;
