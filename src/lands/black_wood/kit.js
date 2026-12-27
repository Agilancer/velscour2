// The Black Wood as a place: leaves on black earth, roots, a road of split logs; trunks as thick as a hut; and one tree that has a face, but not on the side one comes from.
import { kit, rooms } from '../quickkit.js';
/** A hard shaft of moon where something stands. */
const moon = (u = 0, v = 0, r = 2.6) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r }); };
const TREES = 'v_wood_tree_a:3 v_wood_tree_b:2 v_wood_tree_c:2';
export const wood = kit({
  name: 'black_wood', country: 'open', floors: 'wood_a wood_b wood_c', across: [3.6, 3.8, 3.2], bright: 1.6, mote: '#8fb89a',
  brick: 'wood_b', railBright: 1.1, inlay: 'runner .8', earth: 'patches .9 + edges .5',
  low: 'v_wood_low', trees: TREES, weeds: 'v_wood_fern:4 v_wood_sapling:1.4', small: 'v_wood_cord:2 v_wood_creel:2 v_wood_block:1.4 v_wood_owlbox v_wood_toads:3',
  lamps: { stand: ['v_wood_lamp_a', 2.15, 'LANTERN'], floor: ['v_wood_lamp_b', .75, '#7dffb0', { p: 13, r: 6.5 }], as: 'LANTERN' }, shine: { v_wood_offering: [1.9, 'LANTERN', 20], v_wood_great: [3.4, 'LANTERN', 22, 0, 2.9] }, glow: { v_wood_lamp_a: ['warm', .34, .62, 9], v_wood_lamp_b: ['pale', .30, .60, 5], v_wood_offering: ['warm', .55, .85, 6], v_wood_great: ['warm', .60, .90, 7] },
  sizes: { v_wood_tree_a: 1.5, v_wood_tree_b: 1.6, v_wood_tree_c: 1.6, v_wood_great: 3.4, v_wood_log: 2.3, v_wood_offering: 1.5, v_wood_seat: 1.6, v_wood_low: 1.1, v_wood_crop: .75, v_wood_fern: .5, v_wood_sapling: .5 },
  first: (o, A, W) => { W.put('v_wood_great', 0, 3.6, { big: true, solid: 0, turn: Math.PI, loose: 0 }); W.q = { few: 4 }; rooms.gate(W); },                                                      // one comes out of the back of it, and there is nothing to be seen there
  last: ['arena', { of: 'v_wood_great', ring: TREES, tall: true, many: 11, glow: 'LANTERN', also: moon(-1.8, 1, 3.4) }],
  rooms: {
    log: ['corner', { end: 'v_wood_log', of: 'v_wood_tree_a v_wood_low' }],
    seat: ['grove', { end: 'v_wood_seat', of: TREES, low: 'v_wood_fern', many: 5, also: moon(-.6, -.6, 1.9) }],
    offering: ['shrine', { end: 'v_wood_offering', of: 'v_wood_crop', also: moon(0, 2.4, 1.8) }],
    crop: ['field', { of: 'v_wood_crop', gap: .9, floor: 'earth', lamps: 3, also: moon(1.5, 1.5, 2) }],
    hush: ['grove', { of: TREES, low: 'v_wood_fern', many: 7, blood: 0, light: 'v_wood_lamp_b', also: moon(0, .4, 2.8) }],
    avenue: ['avenue', { of: TREES, tall: true, end: 'v_wood_log', floor: 'inlay', also: moon(0, -2, 1.7) }],
    pond: ['pool', { end: 'v_wood_tree_c', of: 'v_wood_low v_wood_fern:2', light: 'v_wood_lamp_b', wet: .9 }],
    fence: ['barricade', { of: 'v_wood_low', end: 'v_wood_seat', small: 'v_wood_cord v_wood_block', blood: 2 }],
  },
  packs: 'v_wood_horned 4-6; v_wood_wolf 3-4; v_wood_horned 2-3 + v_wood_stalker 1; v_wood_drift 3-4; v_wood_stalker 1-2 + v_wood_listener 1; v_wood_wolf 2-3 + v_wood_horned 2; v_wood_listener 1-2 + v_wood_drift 2-3; v_wood_stalker 2-3',
  more: { tops: [4.2, 6.9], stair: 'v_wood_stair', heights: { stairs: 'rough', stone: 'wood_c', ledge: 'rock', climb: .9, most: 2, stage: .6, swell: .8, ramp: .15 } },
});
