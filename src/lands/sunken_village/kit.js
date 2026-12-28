// Low Mercy as a place: roofs. One walks on slates and on the doors that somebody laid from chimney to chimney; where the roof ends, the front of the house goes down into the water, with the lamps lit, and at the foot of it is the street.
import { kit } from '../quickkit.js';
/** Moonlight, where there is nothing in its way. */
const moon = (u = 0, v = 0, r = 2.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: [.08, .20, .26] }); };
/** A roof with its stacks, and one of them is still warm: what comes out of it is somebody (only.js). */
const stacks = (o, A, W) => {
  const s = W.h; W.put('v_mercy_stack', -s * .52, s * .30, { big: true, turn: .1 }); W.put('v_mercy_stack', s * .50, s * .48, { big: true, turn: -.2 }); W.put('v_mercy_line', -s * .02, s * .62, { big: true, turn: 0 });
  W.lamp(s * .80, -s * .40); W.lamp(-s * .80, -s * .46); W.small(4, { edge: 2.2 }); W.bits(9); W.drag([-s * .1, -s * .7], [-s * .46, s * .16], 1); moon(.1, -.1, 2.8)(o, A, W);
};
export const mercy = kit({
  name: 'sunken_village', country: 'hanging', floors: 'mercy_a mercy_b mercy_c', across: [3.2, 3.6, 3.9], bright: 1.35, mote: '#a8e0ea',
  inlay: 'runner .9', earth: 'patches .5 + edges .6', water: .22, brick: 'mercy_a', rail: 'iron',
  posts: 'v_mercy_post_a', stubs: 'v_mercy_stub', low: 'v_mercy_low:3 v_mercy_rail', weeds: 'v_mercy_weed:3 v_mercy_slates:2',
  small: 'v_mercy_pots:3 v_mercy_chair:2 v_mercy_chest:1.8 v_mercy_clock:1', bits: 'v_mercy_slates:3 v_mercy_weed:3 g_gib_meat g_gib_guts',
  lamps: { stand: ['v_mercy_lamp_a', 1.8, '#ffd67a', { p: 14, r: 7 }], floor: ['v_mercy_lamp_b', .35, '#ffd67a', { p: 11, r: 5.5 }], as: '#ffd67a' },
  shine: { v_mercy_great: [3.4, '#ffd67a', 22, .2, 1.6], v_mercy_piano: [1.1, '#ffd67a', 13, .1, .6], v_mercy_loft: [.9, '#ffd67a', 16, 0, .5] },
  glow: { v_mercy_lamp_a: ['warm', .55, .85, 6], v_mercy_lamp_b: ['warm', .55, .85, 6], v_mercy_great: ['warm', .58, .88, 5], v_mercy_piano: ['warm', .58, .88, 5], v_mercy_loft: ['warm', .58, .88, 5], v_mercy_front_a: ['warm', .52, .80, 5.5], v_mercy_front_b: ['warm', .52, .80, 5.5], v_mercy_front_c: ['warm', .52, .80, 5.5], v_mercy_gable_a: ['warm', .55, .85, 5], v_mercy_house_a: ['warm', .52, .80, 6], v_mercy_house_b: ['warm', .52, .80, 6], v_mercy_street: ['warm', .55, .85, 5] },
  sizes: { v_mercy_great: 3.2, v_mercy_loft: 1.4, v_mercy_piano: 1.3, v_mercy_bedstead: 1.5, v_mercy_line: 2.1, v_mercy_board: 1.4, v_mercy_stack: .9, v_mercy_low: 1.0, v_mercy_weed: .35, v_mercy_slates: .4, v_mercy_chair: .5, v_mercy_clock: .9 },
  drop: { hull: 'v_mercy_front_a v_mercy_front_b v_mercy_front_c', hullDown: 4.68, back: 'v_mercy_gable_a v_mercy_low v_mercy_gable_b v_mercy_rail', dark: '#031018', mist: '#0c3440', high: '#2a7480', gain: .35, nibble: .25, stay: 'v_mercy_post_a', post: 'v_mercy_stub', many: 0, few: 0 },
  first: ['gate', { of: 'v_mercy_stack', side: 'v_mercy_chair' }],
  last: ['arena', { of: 'v_mercy_great', ring: 'v_mercy_stack:2 v_mercy_board', many: 7, glow: '#ffd67a', also: moon(0, 0, 3.8) }],
  rooms: {
    stacks, chimneys: stacks,
    parlour: ['ring', { of: 'v_mercy_chair', end: 'v_mercy_piano', also: moon(-.2, .4, 2.6) }],
    ward: ['rows', { of: 'v_mercy_bedstead', end: 'v_mercy_stack', small: 'v_mercy_chest v_mercy_pots', blood: 2, also: moon(.8, .8, 2.2) }],
    loft: ['corner', { of: 'v_mercy_stack', end: 'v_mercy_loft', light: 'v_mercy_lamp_b', small: 'v_mercy_chest:2 v_mercy_chair', blood: 2, also: moon(0, -.4, 2.4) }],
    count: ['shrine', { of: 'v_mercy_chair', end: 'v_mercy_board', light: 'v_mercy_lamp_b', also: moon(0, .5, 2.6) }],
    monday: ['line', { of: 'v_mercy_line', small: 'v_mercy_chest:2 v_mercy_pots', tall: true, also: moon(0, -.8, 2.6) }],
  },
  packs: 'v_mercy_householder 4-6; v_mercy_cock 2-3; v_mercy_householder 2-3 + v_mercy_diver 1; v_mercy_bed 1-2 + v_mercy_householder 2; v_mercy_pike 1-2; v_mercy_diver 1 + v_mercy_cock 2; v_mercy_bed 1 + v_mercy_pike 1; v_mercy_cock 2 + v_mercy_householder 3',
  /** The street, and the houses of those who did not climb: all of it lies five metres down in clear water, and is laid only where one can see it. */
  after(A, r) {
    for (const e of A.scenery) if (e.eave) e.sx = .857; for (const e of A.rails) if (e.m.includes('gable')) e.sx = .86;                       // a front is as wide as a wall is, a roof only as wide as its tiles
    const { U, W, H } = A, near = (x, z, R) => { const a = Math.floor((x - R) / U), b = Math.floor((x + R) / U), c = Math.floor((z - R) / U), d = Math.floor((z + R) / U); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) if (A.floor(i, j)) return true; return false; }, Y = -5.32, L = A.scenery;
    for (let z = -12; z < H * U + 12; z += 7.9) for (let x = -12; x < W * U + 12; x += 7.9) if (near(x, z, 9)) L.push({ m: 'v_mercy_street', x, z, y: Y, yaw: r.int(0, 3) * Math.PI / 2, s: 1, w: 1, far2: true });
    const put = []; for (let k = 0; k < 900 && put.length < 34; k++) { const x = r.range(-9, W * U + 9), z = r.range(-9, H * U + 9); if (near(x, z, 4.1) || !near(x, z, 11) || put.some((q) => Math.hypot(q[0] - x, q[1] - z) < 8.2)) continue; put.push([x, z]); L.push({ m: r.chance(.55) ? 'v_mercy_house_a' : 'v_mercy_house_b', x, z, y: Y, yaw: r.int(0, 3) * Math.PI / 2 + r.range(-.10, .10), s: r.range(.94, 1.05), w: 1, far2: true }); }
  },
  more: { stair: 'v_mercy_stair', heights: { stairs: 'block', stone: 'mercy_c', climb: .8, most: 2, stage: 0, ramp: 0, swell: 0 } },
});
