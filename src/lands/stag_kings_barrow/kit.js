// The Hollow King's Barrow as a place: a hill has been heaped over a ship, and the ship has come through again. Boards and ochre underfoot, a litter of coin where the most was laid; no lamp and no flame anywhere, the gold does it.
import { kit, rooms } from '../quickkit.js';
/** Something that belonged to somebody: the rule of the place knows to whom (only.js). */
const prize = (...L) => (o, A, W) => { for (const [u, v] of L) W.put('v_king_prize', u, v, { loose: .4, force: true }); }, sand = (o, A, W, u = 0, v = 0, r = 1.8) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r }); };
export const king = kit({
  name: 'stag_kings_barrow', country: 'walled', floors: 'king_a king_b king_c', across: [3.4, 3.5, 3.0], bright: 1.56, mote: '#c8c0a0',
  brick: 'king_b', rail: 'rock', railBright: 1.1, inlay: 'middle .8', earth: 'edges .9 + patches .4',
  walls: 'v_king_wall_a:3 v_king_wall_b:1.6 v_king_wall_c:1.2', posts: 'v_king_post_a:2 v_king_post_b', stubs: 'v_king_stub', beyond: 'v_king_beyond',
  small: 'v_king_jar:3 v_king_chest:2 v_king_helms:1.4 v_king_spears:1.2', bits: 'v_king_coins:5 g_gib_ribs g_gib_skull',
  lamps: { stand: ['v_king_lamp_a', 1.98, '#ffe2b4', { p: 24, r: 9.5, flick: .05 }], wall: ['v_king_lamp_b', 1.8, '#ffe2b4'], floor: ['v_king_lamp_c', .5, '#ffd890', { p: 12, r: 6 }], as: '#ffe2b4' },
  shine: { v_king_hoard: [1.8, '#ffd890', 22, 0, .8], v_king_great: [3.6, '#ffd890', 36, 0, 1.2], v_king_prize: [1.5, '#ffd890', 9, 0, .5], v_king_board: [1.4, '#ffd890', 6, 0, .3] },
  glow: { v_king_lamp_a: ['warm', .50, .76, 7], v_king_lamp_b: ['warm', .50, .76, 6], v_king_lamp_c: ['warm', .50, .76, 5], v_king_hoard: ['warm', .52, .80, 3], v_king_great: ['warm', .52, .80, 3.4], v_king_prize: ['warm', .52, .80, 3.4], v_king_board: ['warm', .54, .80, 2.4], v_king_wagon: ['warm', .56, .82, 2], v_king_horse: ['warm', .68, .90, 2], v_king_chest: ['warm', .54, .80, 2.6], v_king_helms: ['warm', .56, .82, 2], v_king_coins: ['warm', .52, .80, 2.4], v_king_wall_b: ['warm', .56, .82, 2], v_king_low: ['warm', .56, .82, 1.6], v_king_door: ['warm', .56, .82, 2.4] },
  sizes: { v_king_great: 3.6, v_king_door: 1.7, v_king_hoard: 1.55, v_king_wagon: 1.75, v_king_board: 1.5, v_king_horse: 1.6, v_king_prize: .72, v_king_low: 1.3, v_king_post_a: .75, v_king_post_b: .7, v_king_stub: .8, v_king_beyond: 1.9 },
  first: ['gate', { of: 'v_king_door', side: 'v_king_low', end: 'v_king_horse', also: prize([-1.6, -3.4]) }],
  last: ['arena', { of: 'v_king_great', ring: 'v_king_low:3 v_king_post_b:1.4 v_king_hoard v_king_stub', many: 10, glow: '#ffd890', also: prize([-6.2, -3.4], [6.4, -2.2]) }],
  rooms: {
    hall: ['feast', { of: 'v_king_board', seat: 'v_king_helms:2 v_king_jar', end: 'v_king_hoard', light: 'v_king_lamp_a', also: prize([3.2, -3.2]) }],
    stable: ['graves', { of: 'v_king_horse', end: 'v_king_wagon', floor: 'earth', also: prize([.2, -.6]) }],
    wagon: ['shrine', { end: 'v_king_wagon', of: 'v_king_low', also: prize([-2.8, -3]) }],
    heap: ['heap', { end: 'v_king_hoard', of: 'v_king_chest:2 v_king_jar v_king_lamp_c', many: 9, also: prize([-3.4, -2.2], [3.6, -1.2]) }],
    shields: ['barricade', { of: 'v_king_low', end: 'v_king_hoard', blood: 2, also: prize([.6, 4.4]) }],
    berths: ['cells', { of: 'v_king_spears:2 v_king_helms v_king_chest', end: 'v_king_horse', floor: 'earth', also: (o, A, W) => { prize([2.6, -2])(o, A, W); sand(o, A, W, -2.4, .8); } }],
    stems: (o, A, W) => { rooms.avenue({ ...W, q: { of: 'v_king_post_b', end: 'v_king_wagon' }, put: (m, u, v, f) => W.put(m, u, v, m === 'v_king_post_b' ? { ...f, s: .72 } : f) }); prize([0, -2.6])(o, A, W); },
    // another one lies here, and has been let rot: one walks in at its side and stands between its ribs
    ribs: (o, A, W) => { for (const [u, k] of [[-3.9, -1], [3.9, 1]]) for (const v of [-1.6, 2.8]) W.put('v_king_beyond', u, v, { s: .46, r: 1.0, solid: .5, at: [u + k * 9, v], loose: .06 }); W.put('v_king_hoard', 0, W.far(1.5), { big: true }); W.pool(.4, .4, 1.6); W.drag([.4, .4], [0, -4.6]); W.bits(9, 3); W.small(6, { edge: 2 }); for (const e of [-1, 1]) W.lamp(e * 2.2, 4.4); sand(o, A, W, .3, 1); prize([-.4, -2.4])(o, A, W); },
  },
  packs: 'v_king_guard 2-3; v_king_hound 4-6; v_king_guard 2 + v_king_cup 1; v_king_rider 1-2; v_king_axe 1 + v_king_hound 3; v_king_guard 2 + v_king_axe 1; v_king_rider 1 + v_king_guard 1-2; v_king_axe 1-2 + v_king_cup 1; v_king_hound 3-4 + v_king_rider 1',
  more: { tops: [4.4, 6.6], stair: 'v_king_stair', heights: { stairs: 'block', stone: 'king_b', ledge: 'rock', climb: .9, most: 2, stage: .6 } },
});
