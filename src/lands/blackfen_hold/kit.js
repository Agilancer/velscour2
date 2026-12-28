// Blackfen Hold as a place: yards of round mossed stone one above the other, wall walks with teeth, stairs as broad as the gate, and over everything the keep with its one red window.
import { kit } from '../quickkit.js'; import { things } from './things.js';
const red = (o, A, W) => { const [x, z] = W.xz(-.5, 1.5); A.zones.push({ type: 'shaft', x: o.cx + x, z: o.cz + z, r: 2.6, c: [.55, .05, .09] }); };
export const moat = kit({
  name: 'blackfen_hold', country: 'walled', things, floors: 'moat_a moat_b moat_c', across: [3.6, 3.8, 3.2], bright: 1.4, mote: '#a8c088', brick: 'moat_a', rail: 'merlon', railBright: 1.3,
  inlay: 'paths 1.2', earth: 'edges .5 + patches .2', water: .5,
  walls: 'v_moat_wall_a:3 v_moat_wall_b:2 v_moat_wall_c:2', beyond: 'v_moat_far v_moat_roofs:2', small: 'v_moat_barrel:2 v_moat_bucket:1.5 v_moat_crate:1.5 v_moat_arms v_moat_fish v_moat_cairn v_moat_trough v_moat_urn v_moat_grave',
  lamps: { stand: 'v_moat_lamp_a', wall: 'v_moat_lamp_b', floor: 'v_moat_lamp_c', as: '#ffb468' }, shine: { v_moat_great: [2.7, '#ff2c40', 46, 0, 2.4], v_moat_lamp_c: [.4, '#ff3a40', 12] },
  sizes: { v_moat_grave: 1.15 }, heights: 'steep', stair: 'v_moat_stair',
  first: ['gate', { of: 'v_moat_stub', end: 'v_moat_knight' }], last: ['arena', { of: 'v_moat_great', ring: 'v_moat_stub:2 v_moat_cairn', many: 7, glow: '#ff2c40', also: red }],
  rooms: {
    sluice: ['corner', { end: 'v_moat_wheel', of: 'v_moat_trough v_moat_barrel', wet: 1 }], chapel: ['rows', { of: 'v_moat_grave', end: 'v_moat_knight', light: 'v_moat_lamp_c' }], watch: ['camp', { of: 'v_moat_crate v_moat_arms', fire: 'v_moat_lamp_a' }],
    lichyard: ['graves', { of: 'v_moat_grave', end: 'v_moat_stub' }], fishery: ['store', { of: 'v_moat_fish v_moat_barrel:2', wet: .9, blood: 2 }], gatehouse: ['crossing', { end: 'v_moat_knight', of: 'v_moat_stub', also: red }], ringwalk: ['line', { of: 'v_moat_cairn v_moat_stub', blood: 2 }],
  },
  packs: 'v_moat_knight_m 1-2; v_moat_snuffer 2-3; v_moat_knight_m 1 + v_moat_snuffer 1; v_moat_eel 2 + v_moat_snuffer 1; v_moat_eel 1 + v_moat_knight_m 1', more: {},
});
