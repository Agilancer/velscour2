// The Gallows Oak as a place: a bare hill under combed hemp, bare trodden earth, and the hurdles on which they were drawn up it. No trees: gibbets, and ropes that come down from where nobody sees. At the top the tree itself, which is the land's lord (only.js keeps it standing there from the beginning).
import { kit } from '../quickkit.js'; import { roadAt } from '../../world/gen.js';
/** Ropes out of the dark: here, there, one more than last time. */
const ropes = (...P) => (o, A, W) => { P.forEach(([u, v], i) => W.put(i % 3 === 1 ? 'v_oak_ropeb' : 'v_oak_rope', u, v, { solid: 0, r: .3, force: true, loose: 3 })); };
const all = (...F) => (o, A, W) => F.forEach((f) => f(o, A, W));
const GIBBETS = 'v_oak_post_a:3 v_oak_post_b:2 v_oak_post_c:2.4';
export const THRONE = 5.0;
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Bare trodden earth: where everybody was led up, in the middle of every room, all over the hemp field, and round the tree, where nothing grows. n: a cloud, D: how far the edge is. The game hands `earth` the whole area and not, as it does `inlay`, how far the way is: so that is measured here. */
const trodden = (rm, X, Z, n, D, A) => {
  const R = roadAt(A, X + (n - .5) * 3, Z + (n - .5) * 3), way = (1 - smooth(1.3, 2.5, R + (n - .5) * 1.8)) * smooth(.10, .26, n + .05); if (!rm) return way; if (rm.kind === 'hemp') return smooth(.5, 1.7, D + (n - .5) * 1.6);
  const lord = rm.role === 'boss', d = lord ? Math.hypot(X - rm.cx + THRONE, Z - rm.cz + THRONE) : Math.hypot(X - rm.cx, Z - rm.cz), r = lord ? 5.4 : 2.5; return Math.max(way, 1 - smooth(r, r + 1.7, d + (n - .5) * 2.6));
};
export const oak = kit({
  name: 'gallows_oak', country: 'open', floors: 'oak_a oak_b oak_c', across: [3.4, 3.6, 2.8], bright: 1.56, mote: '#d8c79a',
  brick: 'oak_c', railBright: 1.1, inlay: 'runner .75', earth: trodden, water: .1,
  low: 'v_oak_low', trees: 'v_oak_post_a:2 v_oak_post_b:1.2 v_oak_post_c:1.6 v_oak_root:1.5 v_oak_rope:4 v_oak_ropeb:2.4', weeds: 'v_oak_weed', small: 'v_oak_stook:2.4 v_oak_coffin:1.2 v_oak_basket v_oak_coil:2 v_oak_shoes:2.4',
  lamps: { stand: ['v_oak_lamp_a', 2.35, '#ffc070', { p: 15, r: 6.2, flick: .25, halo: .4 }], floor: ['v_oak_lamp_b', .75, '#ffc070', { p: 9, r: 4.6, flick: .25 }], as: 'CANDLE' },
  sizes: { v_oak_post_a: 1.1, v_oak_post_b: 1.1, v_oak_post_c: 1.2, v_oak_root: 1.9, v_oak_gate: 2.8, v_oak_triple: 2.7, v_oak_walk: 2.6, v_oak_stool: 2.5, v_oak_boots: 1.6, v_oak_low: 1.1, v_oak_weed: .4, v_oak_rope: .3, v_oak_ropeb: .3 },
  first: ['gate', { of: 'v_oak_gate', through: true, few: 4, also: ropes([-4.2, 1.2], [5.4, -1.8], [-1.8, -4.2], [3.4, 3.8]) }],
  last(o, A, W) {
    const T = THRONE, { TAU } = Math; A.take(o.cx - T, o.cz - T, 3.4); A.zones.push({ type: 'blood', x: o.cx - T + 2, z: o.cz - T + 2, r: 2.6 });
    A.put('t_portal_arch', o.x * A.U + 3, o.y * A.U + o.h * A.U - 6, { r: 2.4, solid: 1.6, yaw: Math.PI / 2, s: 1.1, force: true, portal: true });
    for (const [u, v, m] of [[-8.6, 3.4, 'v_oak_root'], [8.8, 2.8, 'v_oak_root'], [-9.6, -2.8, 'v_oak_post_b'], [9.8, -3.6, 'v_oak_post_c'], [-5.6, -7.6, 'v_oak_low'], [5.4, -8.0, 'v_oak_low']]) W.put(m, u, v, { at: [0, 0] }); for (const [u, w] of [[-5.6, 4.6], [5.8, 4.4], [-7.6, -5.0], [7.8, -5.4]]) W.lamp(u, w); W.pool(-2.4, 1.6, 2.0); W.pool(2.6, -1.4, 1.6); W.drag([4.6, -5.2], [.8, 2.0]); W.drag([-5.4, -2], [-.6, 3.4]); W.bits(10, 5); W.small(7, { away: 7 }); ropes([-3.4, -4.2], [6.6, .4], [2.2, -7.4], [-7.4, 1], [4.8, 7.2], [-2.6, 7.6])(o, A, W);
  },
  rooms: {
    row: ['line', { of: GIBBETS, tall: true, floor: 'inlay', also: ropes([1.4, -2.6], [-3.6, 2.2], [4.4, 1.6]) }],                                                     // side by side, and one place empty
    pound: ['pool', { end: 'v_oak_stool', of: 'v_oak_low v_oak_weed:3', light: 'v_oak_lamp_b', wet: .8, also: ropes([-4.2, -3], [3.8, 3.6]) }],
    walk: ['workshop', { end: 'v_oak_walk', of: 'v_oak_coil:2 v_oak_stook:2 v_oak_low', floor: 'inlay', also: ropes([-4, 2.4], [4.2, 3], [.6, 4.6]) }],
    triple: ['ring', { end: 'v_oak_triple', of: 'v_oak_coffin v_oak_basket v_oak_low', blood: 2, also: ropes([-4.6, 1], [4.8, -2.4]) }],
    boots: ['heap', { end: 'v_oak_boots', of: 'v_oak_shoes', also: ropes([-3.6, 2.0], [3.2, 3.0], [.4, 4.4]) }],
    hemp: ['field', { of: 'v_oak_stook', gap: 1.7, floor: 'earth', lamps: 3, also: ropes([-1.2, 1.0], [2.8, -2.2]) }],
    reach: ['grove', { of: 'v_oak_root', end: 'v_oak_root', low: 'v_oak_weed', many: 4, also: ropes([2.2, 1.8], [-2.8, -1.2], [-.6, 3.6]) }],
    avenue: ['avenue', { of: GIBBETS, tall: true, end: 'v_oak_boots', floor: 'inlay', also: ropes([0, -1.5], [1.2, 3.4]) }],
  },
  packs: 'v_oak_neck 3-4; v_oak_neck 2-3 + v_oak_foot 1-2; v_oak_sack 3-5; v_oak_drawn 1-2 + v_oak_neck 2; v_oak_cage 1 + v_oak_neck 2-3; v_oak_foot 2-4; v_oak_sack 3-4 + v_oak_drawn 1; v_oak_cage 1-2 + v_oak_foot 2; v_oak_drawn 2-3',
  more: { throne: THRONE, tops: [4.9, 7.2], stair: 'v_oak_stair', heights: { stairs: 'rough', stone: 'oak_a', ledge: 'rock', climb: .96, most: 2, stage: .3, swell: .9, ramp: .22 } },
});
