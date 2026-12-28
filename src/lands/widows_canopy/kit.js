// The Widow's Canopy as a place: black boughs one above the other, a road of combed silk that leads from landing to landing, webs one sees the deep through, and at the top a bell as high as a house front with lights that climb about in it.
import { kit } from '../quickkit.js';
/** The moon, through one thickness of silk. */
const moon = (u = 0, v = 0, r = 2.4) => (o, A, W) => { const [x, z] = W.xz(u, v); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r }); };
const KEPT = 'v_silk_pod:3 v_silk_form:1.4';
export const silk = kit({
  name: 'widows_canopy', country: 'climb', floors: 'silk_a silk_b silk_c', across: [3.8, 3.4, 3.6], bright: 1.6, mote: '#e6dcf0',
  plan: { up: 48, way: 'zigzag', storey: 2, width: 1, broken: .5, landings: 8, landing: [4, 5], side: 3, flank: 0 },
  under: { of: 'cloud', y: -12, colour: '#150a18', crest: '#3a2340', foam: '#7d6a80', swell: .5, speed: .5 },
  rail: 'gum', brick: 'silk_a', railBright: 1.25, inlay: 'runner 1.25 + patches .42', earth: 'patches .5', water: 0,
  walls: 'v_silk_wall_a:3 v_silk_wall_b:2 v_silk_wall_c:2', posts: 'v_silk_post', stubs: 'v_silk_stub', beyond: 'v_silk_far', trees: 'v_silk_post', weeds: 'v_silk_weed', small: 'v_silk_hatbox:2 v_silk_yarn:2 v_silk_bundle:2 v_silk_urn:1.4 v_silk_clutch',
  lamps: { stand: ['v_silk_lamp_a', 1.55, '#ffe2ae', { p: 24, r: 8 }], wall: ['v_silk_lamp_b', .4, 'CANDLE'], floor: ['v_silk_lamp_c', .4, '#c98cff', { p: 13, r: 6 }], as: '#ffe2ae' },
  shine: { v_silk_great: [1.5, 'LANTERN', 30, 0, 1.9], v_silk_bed: [1.5, '#c98cff', 14, .4, .4] }, glow: { v_silk_lamp_a: ['warm', .34, .62, 7], v_silk_lamp_b: ['warm', .40, .66, 7], v_silk_lamp_c: ['violet', .14, .44, 4], v_silk_great: ['warm', .34, .64, 6], v_silk_bed: ['violet', .16, .46, 3], v_silk_wall_c: ['violet', .16, .46, 3], v_silk_far: ['warm', .40, .66, 7] },
  sizes: { v_silk_great: 1.9, v_silk_larder: 2.0, v_silk_loom: 1.9, v_silk_bed: 1.5, v_silk_pod: .62, v_silk_form: .72, v_silk_clutch: .62, v_silk_post: .8, v_silk_stub: .8, v_silk_weed: .5 },
  first: ['gate', { of: 'v_silk_stub', end: 'v_silk_pod' }], last: ['arena', { of: 'v_silk_great', ring: 'v_silk_pod:3 v_silk_clutch:2 v_silk_form', many: 9, glow: '#ffe2ae', also: moon(-.6, -.6, 3.2) }],
  rooms: {
    larder: ['corner', { end: 'v_silk_larder', of: 'v_silk_pod v_silk_clutch', blood: 2, also: moon(-1.4, 0, 1.6) }],
    loom: ['workshop', { end: 'v_silk_loom', of: 'v_silk_form', small: 'v_silk_yarn:3 v_silk_hatbox' }],
    bed: ['shrine', { end: 'v_silk_bed', of: 'v_silk_clutch', light: 'v_silk_lamp_c', also: moon(.4, 1.2, 2) }],
    fitting: ['line', { of: 'v_silk_form', small: 'v_silk_hatbox:3 v_silk_yarn', also: moon(0, .6, 1.7) }],
    eleven: ['ring', { of: 'v_silk_pod', end: 'v_silk_urn', also: moon(0, 0, 2.6) }],
    brood: ['nest', { of: 'v_silk_clutch', end: 'v_silk_pod', light: 'v_silk_lamp_c', blood: 0 }],
    crossing: ['crossing', { of: 'v_silk_stub', end: 'v_silk_pod', light: 'v_silk_lamp_a' }],
    parting: ['rows', { of: KEPT, end: 'v_silk_larder', blood: 2 }],
  },
  packs: 'v_silk_husk 2-3; v_silk_glove 3; v_silk_husk 2 + v_silk_parasol 1; v_silk_parasol 2; v_silk_knight 1 + v_silk_glove 2; v_silk_spinner 1 + v_silk_husk 1-2; v_silk_spinner 1 + v_silk_parasol 1; v_silk_knight 1',
  more: { stair: 'v_silk_stair' },
});
