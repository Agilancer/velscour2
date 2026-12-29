// Bellmourn, the town under the bells: a street of tarred timber that climbs in three flights round a square, and over the square the Long Frame with sixty bells, five ropes and four ringers. They ring once for each of the dead of Phobos and have not stopped in eleven years.
// Laid out by lands/quicktown.js, always the same (one seed): what stands where, and who, is then put right by hand below, because a town that a picture is made of cannot be thrown with dice. Houses and things: tools/blend/bellmourn.py. What is rung, when, and what happens when it stops: only.js.
import { town } from '../quicktown.js';
import { LAMPS } from '../../world/lands.js'; import { CELL } from '../../world/gen.js';
import { SIZES } from './houses.js'; import { PEOPLE } from './people.js'; import { Ringing, sounds } from './only.js';
import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .10, soft: .7, halo: .8, ...o }), WICK = [1, .62, .26], COAL = [1, .40, .12], COLD = [.42, .68, 1];
const words = () => ({
  name: 'Bellmourn', round: 'land', rows: 1,
  plan: [
    '..................',
    '..33333...........',
    '..33333.22222.....',
    '..3P333<22222.....',
    '..33333<22222.....',
    '..33333.22222.....',
    '...^^.....^^......',
    '..22222.11111111..',
    '..22222.11111111..',
    '..22222<11111111..',
    '..22222<11111111..',
    '..22222.11111111..',
    '........1111M111..',
    '........11111111..',
    '..............^^..',
    '...........00000G.',
    '...........000000.',
    '..................',
  ],
  floors: ['bellsnow', 'belldeep', 'bellway'], scale: [3.6, 4.4, 3.4], brick: 'ashlar', bright: 1.0, road: 1.6, dirt: .3, mote: [.7, .8, .95],
  sizes: SIZES, houses: [
    ['v_bellm_trunk', 'gamble', { by: 'v_bellm_trunks:.9', at: .10 }], ['v_bellm_count', 'captain', { at: .34 }], ['v_bellm_bake', null, { at: .42 }], ['v_bellm_coat', null, { at: .36 }], ['v_bellm_drops', 'alchemist', { at: .52 }],
    ['v_bellm_inn', 'gems', { at: .72 }], ['v_bellm_wax', 'enchant', { by: 'v_bellm_dips:.9', at: .62 }], ['v_bellm_felt', 'armor', { by: 'v_bellm_rack:1.3', at: .80 }], ['v_bellm_found', 'weapons', { by: 'v_bellm_mould:1', at: .62 }], ['v_bellm_tongue', 'upgrade', { by: 'v_bellm_tongues:1.1', at: .66 }], ['v_bellm_ear', 'chorus', { at: .95 }]],
  fill: 'v_bellm_cotb v_bellm_cota', many: 3, middle: ['v_bellm_frame', 3.6, 1, 45], gate: ['v_bellm_gate', .4, 90], stair: 'v_bellm_stair', edge: { rail: 'v_bellm_rail', back: 'v_bellm_back', under: 'v_bellm_under' }, trees: 'h_pine:2:2.4', snow: true,
  lamps: 'v_bellm_lamp', every: 9, bench: 'v_bellm_bench', benches: 3, loose: 'v_bellm_logs:3 v_bellm_can:3 t_barrel:1 t_crate:1', bits: 18,
  burn: { v_bellm_lamp: [{ x: .7, y: 2.2, z: 0, l: L(WICK, 26, 9.5) }], v_bellm_frame: [], v_bellm_dips: [{ x: 0, y: .35, z: .9, l: L(COAL, 10, 4) }], v_bellm_mould: [{ x: -.95, y: .7, z: .35, l: L(COAL, 16, 6, { flick: .3 }) }], v_bellm_cakes: [{ x: -.88, y: 1.25, z: -.24, l: L(WICK, 9, 4) }] },
  people: PEOPLE,
});
const D = Math.PI / 180, hyp = Math.hypot;
/** What dice cannot do: the great thing turned to the eye and shut as it stands, five places under it, and everybody where one would paint him. All of it is measured from a house or from the Frame, so that it holds if the houses move. */
const compose = (A) => {
  const { nav, town: W } = A, g = nav.g, F = A.props.find((p) => p.m === 'v_bellm_frame'), H = Object.fromEntries(A.houses.map((h) => [h.m.slice(8), h])), folk = W.folk, burns = { ...LAMPS, ...A.kit.lamps };
  const C = Math.cos(F.yaw), S = Math.sin(F.yaw), at = (u, v) => [F.x + u * C + v * S, F.z + v * C - u * S], by = (m) => (u, v) => H[m].P(u, v), yawOf = (m) => H[m].yaw;
  const cells = (x, z, R, does) => { for (let q = Math.floor((z - R) / CELL); q <= (z + R) / CELL; q++) for (let p = Math.floor((x - R) / CELL); p <= (x + R) / CELL; p++) if (p >= 0 && q >= 0 && p < nav.w && q < nav.h) does(q * nav.w + p, (p + .5) * CELL - x, (q + .5) * CELL - z); }, shut = (x, z, R) => cells(x, z, R, (i, a, b) => { if (hyp(a, b) < R) g[i] = 0; });
  const drop = (test) => { A.props = A.props.filter((p) => !(test(p) && (p.gone = true) && (out.push(p), true))); A.lights = A.lights.filter((l) => !l.prop?.gone); const L = A.breaks.filter((b) => !(b.p || b.prop || b).gone && !test(b)); A.breaks.length = 0; A.breaks.push(...L); };
  const light = (p) => { for (const q of burns[p.m] || []) { const c = Math.cos(p.yaw), s = Math.sin(p.yaw); A.lights.push({ x: p.x + (q.x || 0) * c + (q.z || 0) * s, y: q.y, z: p.z + (q.z || 0) * c - (q.x || 0) * s, flick: .08, soft: .7, ...q.l, prop: p }); } }, put = (m, [x, z], yaw = 45, solid = 0, o = {}) => { const p = { m, x, z, y: 0, yaw: yaw * D, s: 1, far: 6, solid, ...o }; A.props.push(p); if (solid) shut(x, z, solid + .1); light(p); return p; };
  const who = (id, [x, z], yaw = 45, o = {}) => { if (folk[id]) folk[id] = { ...folk[id], x, z, yaw, walk: undefined, set: true, ...o }; }, sit = (id, [x, z], yaw, o = {}) => { W.seats.push({ x, z, yaw: yaw * D, y: .02 }); folk[id] = { ...folk[id], seat: [x, z, 0], ...o }; };
  const pet = (m, x, z, yaw, o) => W.beasts.push({ m, x, z, yaw, ...o });
  // ---- the Frame: its four feet and the floor between them are shut, the rest is not; whoever goes behind it sees through its roof
  const near = (p, R) => hyp(p.x - F.x, p.z - F.z) < R, lies = A.heights.H[nav.i(F.x, F.z)], inner = (x, z) => [[0, 0], [.8, 0], [-.8, 0], [0, .8], [0, -.8]].every(([a, b]) => A.floor(Math.floor((x + a) / A.U), Math.floor((z + b) / A.U)) && Math.abs(A.heights.H[nav.i(x + a, z + b)] - lies) < .01), out = []; drop((p) => p !== F && !p.house && !p.on && near(p, 8.5) && /lamp|bench|_can|_logs|t_/.test(p.m) && p.m !== 't_portal_arch'); for (const p of [{ x: F.x, z: F.z, solid: 3.6 }, ...out]) cells(p.x, p.z, p.solid + .7, (i, a, b) => { if (inner(p.x + a, p.z + b) && !A.houses.some((h) => p.x + a > h.box[0] - .3 && p.x + a < h.box[2] + .3 && p.z + b > h.box[1] - .3 && p.z + b < h.box[3] + .3)) g[i] = 1; }); cells(F.x, F.z, 6, (i, a, b) => { if (Math.abs(a * C - b * S) < 4.5 && Math.abs(a * S + b * C) < 2.25) g[i] = 0; }); Object.assign(F, { solid: 0, house: true, cut: 30, hx: 4.6, hz: 2.2, high: 12.5 });
  const rope = (id, u, s, o = {}) => who(id, at(u + (o.u || 0), .15 - .72 * s - (o.v ?? .36)), 45 + (o.turn || 0), { rope: u, ...(o.off ? { off: true } : {}) });
  rope('matthis_kolb', 1.2, .74); rope('corvin_sloane', -1.2, .74); rope('valentin_reck', -2.4, .86); rope('jorun_aske', 2.4, .86); rope('piet_aske', 2.4, .86, { u: .98, v: .20, turn: -58, off: true });
  put('v_bellm_lect', at(3.1, 3.5), 40, .5); who('cecily_orrell', at(3.1, 2.75), 45); who('leonard_hobday', at(4.9, 4.4), 45 - 100); who('berta_kolb', at(1.35, 1.75), 45 - 150); who('lotte_quill', at(-.2, 3.2), 45 + 165);
  W.keepers.captain = (([x, z], [a, b]) => ({ x, z, yaw: 52, at: [a, b] }))(at(-2.9, 3.0), at(-2.7, 4.9)); shut(...at(-2.9, 3.0), .55);
  put('t_brazier', at(5.5, 1.3), 0, .4); put('v_bellm_lamp', at(-5.6, 1.6), 20, .3); put('v_bellm_bench', at(-5.9, 4.0), 70, .5); sit('alma_frome', at(-5.75, 4.05), 70);
  // ---- round the square
  { const P = by('bake'), y = yawOf('bake'); put('v_bellm_cakes', P(-.1, 4.1), y, .7); who('hedda_rye', P(-.1, 3.25), y + 6); } { const P = by('coat'), y = yawOf('coat'); who('lisandra', P(.55, 2.95), y + 32); put('v_bellm_bench', P(1.6, 2.75), y, .4); }
  { const P = by('count'); who('wystan_ironhand', P(1.35, 3.05), yawOf('count') + 150); } { const P = by('drops'); who('henrik_stoll', P(1.7, 3.0), yawOf('drops') - 30); }
  // ---- the street with the inn
  { const P = by('inn'), y = yawOf('inn'); put('v_bellm_trunks', P(3.0, 3.35), y - 12, .8); who('rosamund_orpen', P(-1.35, 3.25), y + 30); put('v_bellm_ropes', P(.8, 10.6), y + 62, .7); who('arne_lank', P(-.1, 9.6), y + 30); }
  // ---- the street of the trades
  { const P = by('cotb'), T = A.houses.filter((h) => h.m === 'v_bellm_cotb').sort((a, b) => b.l - a.l)[0], Q = T ? T.P : P, y = T ? T.yaw : 0; put('v_bellm_ladder', Q(-1.72, 2.76), y, 0); put('v_bellm_heap', Q(.45, 6.0), y - 20, 1.0); { const [x, z] = Q(2.05, 5.5), a = (y - 30) * D; who('anders_berg', [x, z], y - 30, { stock: 'lean' }); put('v_bellm_shovel', [x + Math.sin(a) * .34, z + Math.cos(a) * .34], y - 30, 0); } who('emil_sauer', Q(2.0, 3.5), y - 20); put('t_barrel', Q(2.15, 3.8), 10, .35); { const [x, z] = Q(-.74, 2.36); pet('v_bellm_goat', x, z, y + 90, { set: true, y: 2.98, say: ['The goat\'s eating the roof.'] }); } }
  { const P = by('felt'); { const [x, z] = P(-1.5, 11.5), c = Math.cos(60 * D), s = Math.sin(60 * D); who('gudrun_tamm', [x, z], 60, { stock: 'crook' }); put('v_bellm_crook', [x - .27 * c + .27 * s, z + .27 * s + .27 * c], 60, 0); } for (const [u, v, a, o] of [[-3.0, 11.0, 80, { heel: 'gudrun_tamm', say: ['The bell on her collar rings a beat late.'] }], [-.2, 12.8, 300, { guard: true, say: ['She burps up half a hymn.'] }]]) pet('v_bellm_goat', ...P(u, v), a, o); }
  { const P = by('found'), m = A.props.find((p) => p.m === 'v_bellm_mould'); if (m) { const [x, z] = P(4.0, 3.9), l = A.lights.find((q) => q.prop === m), dx = x - m.x, dz = z - m.z; cells(m.x, m.z, 1.1, (i, a, b) => { if (inner(m.x + a, m.z + b)) g[i] = 1; }); m.x = x; m.z = z; m.yaw = yawOf('found') * D; if (l) { l.x += dx; l.z += dz; } shut(x, z, 1.1); } }          // on the side of the bell over the door, its mouth to the street
  // ---- by the gate
  const s = A.start; put('v_bellm_bench', [s.x + 1.6, s.z + 4.5], 24, .45); sit('thora_lind', [s.x + 1.7, s.z + 4.6], 24); pet('beast_cat_black', s.x + .5, s.z + 4.9, 60, { set: true, say: ['One ear turns your way. That\'s all you get.'] });
  put('v_bellm_sledge', [s.x - 8.9, s.z + .9], 4, .7); who('signe_frost', [s.x - 7.3, s.z + 2.6], 60); pet('beast_dog_shepherd', s.x - 8.7, s.z + 3.4, 70, { heel: 'signe_frost', say: ['The dog looks from your boots to the summit and whines.'] }); pet('beast_dog_hound', s.x - 8.9, s.z + 4.6, 40, { guard: true, say: ['The dog hides behind the sledge when you call him Halvard.'] });
  // ---- and high up, behind the portal, the road that nobody takes
  put('v_bellm_bar', [A.end.x - 6.2, A.end.z + 4.6], 90, 0, { far: 10 }); for (const v of [-2, -1, 0, 1, 2]) shut(A.end.x - 6.2, A.end.z + 4.6 + v, .7);
  const R = nav.field(A.start.x, A.start.z, A.reach); for (let i = 0; i < g.length; i++) { if (g[i] && R[i] > 1e8) g[i] = 0; } for (let i = 0; i < g.length; i++) nav.wide[i] = g[i] && g[i - 2] && g[i + 2] && g[i - 2 * nav.w] && g[i + 2 * nav.w] ? 1 : 0; A.length = R[nav.i(A.end.x, A.end.z)];
  // what is small, or lies in the shade of something large, throws no shadow of its own: a phone draws each kind of thing a second time for that
  A.kit = { ...A.kit, faint: [...(A.kit.faint || []), ...'drops dips cakes can mould tongues rack bar heap ropes under rope back logs'.split(' ').map((k) => 'v_bellm_' + k), 't_clay_jar', 't_crate', 't_barrel'] };
  return A;
};
/** The same town every time, and a new one every time: whoever comes back finds the firewood stacked again. */
export const lay = () => compose(town(words())(7));
/** Only the goat has moves of its own; the people have those of everybody (live/folk.js, motion.js). */
const MOVES = people({}, quick({ v_bellm_goat: quad({ like: 'ram', temper: 'calm', speed: 2.2 }) }));
export const land = {
  lay, only: Ringing, ...MOVES,
  // a grey noon that has given up; every window warm
  mood: { moon: '#e6e8ea', moonK: 2.5, dir: [-.46, .80, -.30], sky: '#9ea4ac', ground: '#403c3a', hemi: 2.3, env: 1.1, fog: [.066, .078, .094], low: [.096, .112, .134], mist: 1.3, thick: .10, deep: .07, far: 34, exp: 1.18, back: '#0a0e14', wet: .45, tint: [1.0, 1.0, 1.02], shade: [.97, .99, 1.04], sat: 1.05, con: 1.10, rim: [.20, .28, .38] },
  air: { bellsnow: { n: 620, v: [.25, -.62, .12], sway: .8, s: [.030, .085], how: 1, c: [.90, .93, 1.0], a: .8, add: .05, high: 12 } },
  sounds,
  brittle: { v_bellm_logs: ['wood', 13, .5, .7, { goods: 'nails', top: 1 }], v_bellm_can: ['iron', 9, .3, .62, { goods: 'nails', top: 0 }] },
};
