// The Trial Glades as a place: dark wood, and in it clearings of which every one has a light of its own. What stands in the middle says which trial it is; the colour says it from further away.
import { kit } from '../quickkit.js';
/** The colours, linear: what falls into a glade from above (c), how strong, and what its shaft is made of. only.js takes the same ones for the picture. */
export const GLADES = {
  wolf: { m: 'v_trial_well', c: [.80, .92, 1.18], shaft: [.15, .19, .27], p: 40 },
  druid: { m: 'v_trial_stone', c: [1.30, .90, .30], shaft: [.20, .135, .035], p: 46 },
  fey: { m: 'v_trial_ring', c: [.84, .32, 1.22], shaft: [.14, .045, .21], p: 50 },
  thorn: { m: 'v_trial_heart', c: [1.40, .18, .14], shaft: [.20, .018, .016], p: 48 },
  wicker: { m: 'v_trial_effigy', c: [.34, 1.0, .80], shaft: [.045, .15, .12], p: 38 },
  vigil: { m: 'v_trial_lamp_a', c: [1.6, .78, .24], shaft: null, p: 0 },
};
const TREES = 'v_trial_tree_a:3 v_trial_tree_b:2', TAU = Math.PI * 2;
/** A glade: light from above in its colour, a shaft or two through it, trees round the back, and what is done here (lay). */
const glade = (kind, lay) => (o, A, W) => {
  const L = GLADES[kind], h = W.h; if (L.p) { A.light(o.cx, 5.2, o.cz, { c: L.c, p: L.p * 1.5, r: Math.max(10, h * 1.5), core: .5, flick: 0, halo: .55, fire: 0 }); for (const [u, v, r] of [[0, .4, 2.8], [-h * .55, h * .42, .8], [h * .60, h * .10, .7]]) { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r, c: L.shaft }); } }
  lay(W, h, o, A); for (let i = 0; i < 9; i++) { const a = -.5 + (i + W.r.range(.2, .8)) / 9 * 4.2, d = h * W.r.range(1.02, 1.28); W.put(TREES, Math.cos(a) * d, Math.sin(a) * d, { at: [0, 0], loose: .5 }); }
  W.small(4, { edge: 3 }); W.bits(9, 2.4);
};
const round = (W, m, n, R, f = {}, a0 = Math.PI / n) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU; W.put(m, Math.cos(a) * R, Math.sin(a) * R, { at: [0, 0], loose: .12, ...f }); } };
/** Where slabs lie: a narrow way from glade to glade, and in each a ring somebody once laid. */
const ease = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, slabs = (rm, X, Z, n, D, R) => Math.max(1 - ease(.40, .70, R + (n - .5) * .7), rm && GLADES[rm.kind] ? 1 - ease(.16, .40, Math.abs(Math.hypot(X - rm.cx, Z - rm.cz) - 3.4) + (n - .5) * .5) : 0);
const LIT = ['pale', .52, .80, 5];
export const trials = kit({
  name: 'trial_glades', country: 'open', floors: 'trial_a trial_b trial_c', across: [3.8, 3.4, 3.6], bright: 1.55, mote: '#a9b8ff',
  brick: 'trial_c', railBright: 1.1, inlay: slabs, earth: 'patches .7 + edges .5',
  low: 'v_trial_low', trees: TREES, weeds: 'v_trial_bells:3 v_trial_lamp_b:.5', small: 'v_trial_eggs:2 v_trial_cage:2 v_trial_drum v_trial_lamp_b:1.4',
  lamps: { stand: ['v_trial_lamp_a', 1.8, '#a9c4ff', { p: 8, r: 5.5 }], floor: ['v_trial_lamp_b', .6, '#a44dff', { p: 9, r: 4.5 }], as: '#a9c4ff' },
  shine: { v_trial_great: [4.4, '#cfe0ff', 34, 0, 1.6], v_trial_heart: [1.2, '#ff3a24', 11, 0, .9], v_trial_ring: [.7, '#b04dff', 16], v_trial_well: [.9, '#cfe4ff', 18], v_trial_effigy: [2.9, '#6fffd0', 7, 0, .5] },
  glow: { v_trial_lamp_a: LIT, v_trial_great: LIT, v_trial_well: ['pale', .58, .82, 4], v_trial_stone: ['warm', .42, .66, 7], v_trial_stair: ['warm', .42, .66, 6], v_trial_ring: ['violet', .20, .46, 4], v_trial_lamp_b: ['violet', .20, .46, 3.4], v_trial_heart: ['red', .40, .70, 2.6], v_trial_effigy: ['green', .30, .58, 7], v_trial_bells: ['pale', .62, .86, 2.2] },
  sizes: { v_trial_great: 3.0, v_trial_tree_a: 1.5, v_trial_tree_b: 1.45, v_trial_arch: 2.2, v_trial_stone: .9, v_trial_ring: 1.7, v_trial_effigy: 1.1, v_trial_heart: 1.25, v_trial_well: 1.6, v_trial_low: 1.05, v_trial_bells: .4, v_trial_lamp_b: .5 },
  first: ['gate', { of: 'v_trial_arch', through: true, small: 'v_trial_cage v_trial_lamp_b' }],
  last: ['arena', { of: 'v_trial_great', ring: 'v_trial_tree_a v_trial_tree_b v_trial_stone', tall: true, many: 10, glow: '#cfe0ff', also: (o, A) => { A.light(o.cx, 5.6, o.cz, { c: [.80, .92, 1.18], p: 62, r: 14, core: .5, flick: 0, halo: .35, fire: 0 }); A.zones.push({ type: 'shaft', x: o.cx, z: o.cz, r: 3.4, c: [.10, .13, .19] }); } }],
  rooms: {
    wolf: glade('wolf', (W) => { W.put('v_trial_well', 0, .8, { big: true }); round(W, 'v_trial_low', 5, 4.6); W.drag([-4, -3], [-.6, -1.2]); W.pool(-.4, -1.4, 1.5); }),                                     // the moon lies in it, and there is none above
    druid: glade('druid', (W, h) => { round(W, 'v_trial_stone', 5, Math.min(4.6, h - 2), { big: true }, Math.PI / 2); W.pool(0, 0, 1.9); W.drag([0, -4.4], [0, -.4]); }),                                               // five, and they count along
    fey: glade('fey', (W, h) => { W.put('v_trial_ring', 0, .6, { big: true, solid: 0 }); const d = Math.min(4.8, h - 1.8); W.put('v_trial_ring', -d, -.8, { solid: 0, s: .72 }); W.put('v_trial_ring', d * .8, 2.6, { solid: 0, s: .62 }); W.pool(0, -1.6, 1.2); }),
    thorn: glade('thorn', (W, h) => { W.put('v_trial_heart', 0, .8, { big: true }); const d = Math.min(4.6, h - 1.8); W.put('v_trial_heart', -d, 1.6, { s: .72 }); W.put('v_trial_heart', d, -.6, { s: .66 }); for (const a of [-2.3, -.8, .7]) W.drag([Math.cos(a) * 5.4, Math.sin(a) * 5.4], [Math.cos(a) * 1.5, .8 + Math.sin(a) * 1.5], .5); W.pool(0, -.9, 2.2); }),
    wicker: glade('wicker', (W, h) => { const d = Math.min(4.8, h - 1.8); for (const [u, v] of [[0, 1.6], [-d, .4], [d, .8], [d * .3, -d * .8]]) W.put('v_trial_effigy', u, v, { at: [0, -9], loose: .5 }); W.pool(-.4, .4, 1.6); }),
    vigil: glade('vigil', (W, h, o, A) => { const R = Math.min(4.2, h - 1.8); round(W, 'v_trial_lamp_a', 4, R, { big: true }, .6); for (let i = 0; i < 4; i++) { const a = .6 + i * TAU / 4, [x, z] = W.xz(Math.cos(a) * R * .9, Math.sin(a) * R * .9); A.light(o.cx + x, 1.7, o.cz + z, { c: GLADES.vigil.c, p: 30, r: 6.2, core: .4, halo: 1, flick: .16 }); } W.put('v_trial_drum', 0, 0, {}); W.pool(.6, .4, 1.7); W.drag([4, -4], [.8, -.4]); }),            // four lamps, and it is getting dark
    between: ['avenue', { of: TREES, tall: true, end: 'v_trial_low', floor: 'inlay' }],
    silence: ['grove', { of: TREES, low: 'v_trial_bells', many: 6, end: 'v_trial_low' }],
  },
  packs: 'v_trial_wolf 3-4; v_trial_wicker 3-4; v_trial_rider 2-3; v_trial_wolf 2-3 + v_trial_walker 1; v_trial_scale 1 + v_trial_wicker 2-3; v_trial_rider 2-3 + v_trial_scale 1; v_trial_walker 1 + v_trial_rider 2; v_trial_wolf 3 + v_trial_rider 1',
  more: { tops: [4.2, 6.6], stair: 'v_trial_stair', heights: { stairs: 'rough', stone: 'trial_c', ledge: 'rock', climb: .9, most: 2, stage: .7, swell: .5, ramp: .12 } },
});
