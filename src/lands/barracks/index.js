// The Abandoned Barracks, everything of it: fetched when somebody goes there (lands/bring.js).
import { barracks } from './kit.js'; import { RANK } from './rank.js'; import { TRADES } from './trades.js'; import { MOUNTS } from './mounts.js'; import { STAFF } from './staff.js'; import { TRUMPETER } from './trumpeter.js'; import { RollCall, attend } from './only.js';
const ALL = [RANK, TRADES, MOUNTS, STAFF, TRUMPETER], of = (k) => Object.assign({}, ...ALL.map((q) => q[k])), made = (k) => (tools) => Object.assign({}, ...ALL.map((q) => q[k](tools))), foes = of('foes'), own = of('own');
for (const k of ['rank_and_file', 'quiver_deserter', 'pike_mutineer', 'belly_drummer', 'field_surgeon', 'last_grenadier', 'colour_sergeant']) if (own[k]) own[k] = { ...own[k], clips: { attend, ...own[k].clips } };          // roll call (only.js)
export const land = {
  kit: (L) => { const K = barracks(L); K.packs = K.packs.filter((p) => p.of.every(([k]) => foes[k])); if (!K.packs.length) K.packs = [{ w: 1, of: [['barrow_wight', 3, 4]] }]; return K; },
  foes, who: of('who'), die: of('die'), is: of('is'), falls: of('falls'), own, beasts: of('beasts'), aim: of('aim'), deeds: made('deeds'), voices: made('voices'), only: RollCall,
  // a full moon almost straight over the square and a little behind whoever looks: white walls take it, frost gives it back, and every man has his shadow at his feet
  mood: { moon: '#e6ecf8', moonK: 4.2, dir: [.30, .88, .24], sky: '#8493ae', ground: '#3b4049', hemi: 1.7, env: 1.15, fog: [.036, .044, .060], low: [.058, .068, .088], mist: 1.1, thick: .09, deep: .06, far: 32, exp: 1.22, back: '#05070b', wet: .22, tint: [1.01, 1.0, .99], shade: [.92, .97, 1.08], sat: 1.04, con: 1.14, rim: [.19, .23, .32], blood: [.150, .0060, .0050], bloodK: .34, lift: [.012, .015, .021] },          // what was spilt here has half frozen: as much of it as anywhere, and darker (bloodK)
  air: { hoarfrost: { n: 190, v: [.05, -.17, .04], sway: .45, s: [.010, .024], how: 2, c: [1.0, 1.2, 1.5], a: .8, add: .8, high: 7 } },          // the air itself has frozen, and comes down glinting, in no hurry
  brittle: {
  v_barr_crate: ['wood', 12, .45, .57, { goods: 'nails' }], v_barr_drums: ['wood', 12, .62, 1.1, { mix: 'flesh', fill: ['flies'] }], v_barr_letters: ['paper', 12, .55, .6, { fill: ['moths'] }], v_barr_marker: ['stone', 7, .22, .75, { along: 'y' }],
  v_barr_bucket: ['wood', 9, .24, .5, { mix: 'flesh', fill: ['flies'] }], v_barr_arms: ['wood', 13, .55, 1.9, { along: 'y', mix: 'iron', goods: 'nails' }], v_barr_stretcher: ['wood', 13, .85, 1.63, { mix: 'flesh', fill: ['flies'] }], v_barr_shot: ['iron', 15, .6, .78, { mix: 'bone', fill: ['bones'] }],
  v_barr_file: ['ice', 15, .34, 1.9, { along: 'y', mix: 'flesh', rich: [1, .8, 1.6] }],          // whoever has been at attention since November comes apart along the buttons
  },
  litter: 'v_barr_crate:4 v_barr_letters:2 t_barrel:2.4 v_barr_marker:1.6 v_barr_drums:1.2 v_barr_bucket:2.2 h_sacks:2 h_firewood:1.4 t_crate:1 v_barr_file:.5 v_barr_arms:.4',
};
