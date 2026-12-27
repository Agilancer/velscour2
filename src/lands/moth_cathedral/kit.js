// The Moth Cathedral as a place: wing dust on the floor, a carpet of eyes down the middle, silk where there were walls, and bowls that nobody lights, because everybody here knows what comes then.
import { kit, rooms } from '../quickkit.js';
/** A cold bowl: the rule of the place wakes it (only.js). And a shaft of what little falls in from above. */
const bait = (u, v) => (o, A, W) => W.put('v_moth_bait', u, v, { loose: 2, force: true }), shaft = (o, A, W, u = 0, v = 0, r = 2.4) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r }); };
export const moth = kit({
  name: 'moth_cathedral', country: 'walled', floors: 'moth_a moth_b moth_c', across: [3.6, 3.4, 3.7], bright: 1.36, mote: '#d8b878',
  brick: 'moth_b', rail: 'coping', railScale: 3.2, railBright: 1.2, inlay: 'runner 1.15 + middle .85', earth: 'edges .8 + patches .3',
  walls: 'v_moth_wall_a:3 v_moth_wall_b:1.5 v_moth_wall_c:1.1', posts: 'v_moth_post_a:2 v_moth_post_b', stubs: 'v_moth_stub', beyond: 'v_moth_beyond',
  small: 'v_moth_pupa:3 v_moth_skein:2 v_moth_books:1.3', bits: 'v_moth_litter:4 g_gib_ribs g_gib_meat',
  lamps: { stand: ['v_moth_lamp_a', 1.88, 'LANTERN', { p: 24, r: 9 }], wall: ['v_moth_lamp_b', 1.7, 'LANTERN'], floor: ['v_moth_lamp_c', .6, 'CANDLE'], as: 'LANTERN' },
  shine: { v_moth_womb: [2.0, 'EMBER', 24, 0, .9], v_moth_organ: [2.0, 'CANDLE', 12, 0, 1], v_moth_great: [4.0, '#5fa8ff', 34, 0, 2.2] },
  glow: { v_moth_lamp_a: ['warm', .30, .60, 8], v_moth_lamp_b: ['warm', .30, .60, 7], v_moth_lamp_c: ['warm', .42, .70, 6], v_moth_womb: ['warm', .40, .66, 5], v_moth_wall_b: ['blue', .16, .34, 3.2], v_moth_great: ['blue', .16, .34, 3.4], v_moth_organ: ['warm', .44, .70, 5] },
  sizes: { v_moth_great: 3.3, v_moth_pew: 1.35, v_moth_organ: 1.9, v_moth_womb: 1.7, v_moth_cocoons: 1.15, v_moth_bait: .65, v_moth_low: 1.05, v_moth_post_a: .8, v_moth_post_b: .8, v_moth_stub: .7 },
  first: ['gate', { side: 'v_moth_cocoons', end: 'v_moth_low' }], last: ['arena', { of: 'v_moth_great', ring: 'v_moth_cocoons:2 v_moth_low:2 v_moth_pew:2 v_moth_stub', many: 10, glow: '#5fa8ff', also: (o, A, W) => { bait(-5.6, -3.2)(o, A, W); bait(5.8, -2.6)(o, A, W); } }],
  rooms: {
    nave: ['rows', { of: 'v_moth_pew', end: 'v_moth_organ', also: bait(.2, -2.2) }],
    womb: ['nest', { end: 'v_moth_womb', of: 'v_moth_pupa:4 v_moth_cocoons', many: 9, light: 'v_moth_lamp_c', also: bait(-3.4, -2.6) }],
    waiting: ['cells', { of: 'v_moth_cocoons', floor: 'earth', also: (o, A, W) => { bait(0, .4)(o, A, W); shaft(o, A, W, 0, .6); } }],
    hatchery: ['field', { of: 'v_moth_pupa', gap: 1.6, floor: 'earth', lamps: 3, also: bait(.4, .2) }],
    saints: (o, A, W) => { rooms.avenue({ ...W, q: { of: 'v_moth_post_b', end: 'v_moth_womb' }, put: (m, u, v, f) => W.put(m, u, v, m === 'v_moth_post_b' ? { ...f, s: .70 } : f) }); bait(0, -3)(o, A, W); },
    vestry: ['store', { of: 'v_moth_cocoons v_moth_skein:2', end: 'v_moth_organ', small: 'v_moth_skein v_moth_books:2', also: bait(1.8, -1.4) }],
    rail: ['shrine', { end: 'v_moth_organ', of: 'v_moth_low', also: bait(2.6, -3) }],
    dust: ['ring', { of: 'v_moth_cocoons:2 v_moth_stub', end: 'v_moth_bait', blood: 2, also: (o, A, W) => shaft(o, A, W, 0, .5, 3) }],
  },
  packs: 'v_moth_priest 2-3 + v_moth_verger 1; v_moth_flutter 4-6; v_moth_priest 3-4; v_moth_eater 1 + v_moth_priest 2; v_moth_flutter 4-5 + v_moth_verger 1; v_moth_choir 1 + v_moth_priest 2; v_moth_verger 2-3; v_moth_eater 1 + v_moth_flutter 3-4; v_moth_choir 1 + v_moth_verger 1-2',
  more: { tops: [4.4, 6.6], stair: 'v_moth_stair', heights: { stairs: 'block', stone: 'moth_b', ledge: 'coping', climb: .9, most: 2, stage: .6 } },
});
