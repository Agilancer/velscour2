// Thornwick Motte: not a place to walk through but a night to stand through. A small stone castle on a mound, one good gate, a hundred people behind the hero's back.
// Drawn by world/ramparts.js, played by live/siege.js; the design is docs/briefs/siege.md.
// The castle has a frame of its own, turned an eighth towards the eye: u runs to the right of the picture, v towards the player, and the gate is at u = v = 0. So the
// gate looks straight at us and what comes up the road comes straight down the picture, also on a phone held upright. `put(u, v)` says where that is in the world.
// Numbers only, no graphics; gives the same kind of thing as gen.js `generate` and train.js `layTrain`.
import { rng, clamp } from '../core/math.js';
import { Nav, U, CELL, K, scatter, brittle } from './gen.js';
import { LAMPS } from './lands.js';
import { BRITTLE } from '../data/brittle.js';
import { widen } from './train.js';

const R = Math.SQRT1_2; export const MID = 36, TURN = Math.PI / 4;                               // where the gate stands in the world (x and z), and how far the frame is turned
export const put = (u, v) => ({ x: MID + (u + v) * R, z: MID + (v - u) * R }), back = (x, z) => ({ u: (x - z) * R, v: (x + z - 2 * MID) * R });
/** The measures of the castle. HU: half its width inside, DV: how deep the yard is, GATE: half the gateway, BARS: where the portcullis falls, OUT: how far the road can be walked by those who come up it. */
export const HU = 16.6, DV = 25.6, GATE = 2.05, THICK = 2.6, WALK = 4.3, BARS = -1.25, DRUM = { u: 4.75, v: -1.1, r: 2.65 }, CORNER = { u: 17.4, v: -.9, r: 3.5 }, OUT = -25;
/** How high the ground lies. The castle stands level on its mound; the road goes down it like a ramp, the flanks fall away steeper, and the plain rolls off into the dark. */
export function rise(u, v) {
  const e = Math.max(0, -v - 6.5, Math.abs(u) - 22, v - 29.5); if (!e) return 0; const road = clamp((Math.abs(u) - 2.6) / 4), k = clamp(e / (18 - 5 * road)), s = k * k * (3 - 2 * k), far = Math.max(0, -v - 34); return -6.4 * s - .35 * Math.sin(u * .21 + v * .13) * s * road + Math.sin(u * .07 + 1.3) * .8 * clamp(far / 20) + far * .05;
}
/** Who has to be dressed in time: the Unburied Company (data/siegefoes.js). None of them stands in the yard when the hero comes, so no pack has a weight. */
const COMPANY = ['uc_footman', 'uc_pikeman', 'uc_pavise', 'uc_sapper', 'uc_drummer', 'uc_crossbow', 'uc_banner', 'uc_climber', 'uc_burning', 'uc_priest', 'uc_rider', 'uc_quiet'].map((k) => ({ w: 0, of: [[k, 1, 1]] }));
export const MOTTE = { name: 'motte', floors: ['cobble', 'mud', 'flags'], scale: [3.4, 4, 3], brick: 'ashlar', bright: 1.5, bump: 1, mote: [1.2, .55, .16], packs: COMPANY, lamps: LAMPS, glow: {}, rooms: [], walls: [], posts: [], open: { earth: () => 0 }, inlay: () => 0, earth: () => 0 };
/** The assaults of a night, and when each may come: [earliest, latest place in the order]. */
export const TIMES = { ram: [0, 2], ladders: [0, 4], breach: [2, 5], stones: [1, 5], well: [1, 5], priest: [3, 6], charge: [4, 6], quiet: [2, 5] };

/** plan: { kit, order (fixed, for the tests), many (assaults in a night) }. */
export function laySiege(seed = 1, plan = {}) {
  const r = rng(seed * 7331 + 19), kit = plan.kit || MOTTE, W = 18, H = 18, nav = new Nav(W * K, H * K), g = nav.g, m = r.chance(.5) ? 1 : -1;       // m: which way round the yard is furnished
  const props = [], lights = [], zones = [], breaks = [], shut = [];
  const breach = { u: m * r.range(9.2, 11.2), w: 1.9 }, fallen = -m, ladders = [-13, -9.6, 9.6, 13].filter((u) => Math.abs(u - breach.u) > 2.6), well = { u: -m * 7.6, v: 11.4 + r.range(-.8, .8) }, chapel = { u: m * 10.4, v: 19.4, s: .8 }, door = { u: m * 3.6, v: 21.2 }, stair = { u: -m * 11.5, v: 22.6 };
  const P = (md, u, v, deg = 0, o = {}) => { const w = put(u, v), p = { m: md, x: w.x, z: w.z, y: o.y || 0, yaw: deg * Math.PI / 180 + TURN, s: o.s || 1, rx: 0, rz: 0, far: 9, solid: o.solid ?? .6 }; props.push(p); if (p.solid) shut.push(Object.assign([u, v, p.solid + .1], { p })); for (const q of LAMPS[md] || []) lights.push({ x: p.x + (q.x || 0) * p.s, y: p.y + q.y * p.s, z: p.z + (q.z || 0) * p.s, ...q.l, prop: p }); return p; };
  // the smithy under one wall, and what it makes tonight
  P('h_forge', -m * 14.4, 4.6, m * 90, { solid: 1 }); P('h_anvil', -m * 12.3, 5.6, 20, { solid: .4 }); P('h_grindstone', -m * 14.8, 7.8, 70, { solid: .5 }); P('h_weapon_rack', -m * 15.5, 10.2, m * 90, { solid: .5 }); P('h_barrel_swords', -m * 13.2, 8.9, 0, { solid: .4 }); P('p_pikes', -m * 15.6, 13.2, 0, { solid: .7 });
  // the well, which has a way of its own; last month's gallows, tonight's firewood; the harvest, which came in before they did; the fair that was to have been on Sunday
  P('h_well', well.u, well.v, 0, { solid: 1 }); P('p_scaffold', -m * 13.6, 17.2, m * 38, { solid: 1.1 }); P('h_firewood', -m * 11.3, 18.4, m * 20, { solid: .7 }); P('t_brazier', -m * 9.6, 16.4, 0, { solid: .45 });
  P('p_haywain', m * 13.9, 8.2, m * 64, { solid: 1.1 }); P('h_hay_bale', m * 15.2, 11.2, 12, { solid: .8 }); P('h_cart', m * 12.9, 12.9, -m * 24, { solid: .8 }); P('h_sacks', m * 15.1, 13.6, 40, { solid: .6 }); P(r.pick(['h_stall_red', 'h_stall_blue']), m * 14.6, 4.4, -m * 58, { solid: 1 }); P('h_flower_cart', -m * 4.6, 23.6, 150, { solid: .7 });
  // light by which to fight, and what can be broken
  P('t_brazier', -5.6, 3.5, 0, { solid: .45 }); P('t_brazier', 5.6, 3.5, 0, { solid: .45 }); P('t_brazier', m * 2.6, 18.6, 0, { solid: .45 }); P('h_lamp_post', m * 6.1, 24.3, 0, { solid: .3, s: .9 });
  for (const [u, v] of [[-m * 11.9, 3.4], [m * 11.2, 6.1], [-m * 6.4, 20.6], [m * 8.4, 3.0], [-m * 15.2, 21.2], [m * 5.2, 10.9]]) if (r.chance(.8)) P(r.pick(['t_barrel', 't_crate']), u + r.range(-.4, .4), v + r.range(-.4, .4), r.range(0, 360), { solid: .3 });
  // coffins for barricades, in two arms open in the middle: they turn whoever gets through the gate towards the hero. Beds, the cook pot, the stair the hero came up by
  const works = [[-6.9, 6.7, 24], [6.9, 6.7, -24], [-8.7, 7.9, 40], [8.7, 7.9, -40]].map(([u, v, a]) => [u + r.range(-.3, .3), v + r.range(-.3, .3), a + r.range(-8, 8)]), beds = [[m * 9.8, 11.6, 6], [m * 9.9, 13.6, -5], [m * 7.6, 12.6, 3]], pot = { u: -m * 3.4, v: 16.2 }; for (const q of works) shut.push([q[0], q[1], .85]); for (const q of beds) shut.push([q[0], q[1], .7]); shut.push([pot.u, pot.v, .75], [stair.u, stair.v, 1.25]);
  for (const [u, v, q] of [[1, 3, 1.4], [-2, 6, .9], [beds[0][0], beds[0][1], 1.1], [beds[1][0] - m, beds[1][1], .8], [0, 11, .7], [m * 4, 17, .6], [breach.u, 3, .9]]) zones.push({ type: 'blood', ...put(u, v), r: q });
  shut.push([chapel.u - 4.6, chapel.v - 3.9, chapel.u + 4.6, chapel.v + 3.9]); props.push({ m: 'house_chapel', ...put(chapel.u, chapel.v), y: -.03, yaw: TURN + (m > 0 ? Math.PI : 0), s: chapel.s, far: 14, solid: 0, chapel: true });       // which gable the door is in has not been looked at in a picture yet
  // whatever was carried up from the village in time stands along the walls, and nobody will want it back
  { const keep = [[stair.u, stair.v, 2.4], [door.u, door.v, 2], [well.u, well.v, 2.6], [breach.u, 2, 3.2], [0, 2, 3.4], [pot.u, pot.v, 1.6], [chapel.u, chapel.v, 5.4], [0, 5.2, 2], [0, 13, 2]], clear = (u, v, R) => Math.abs(u) < HU - .5 - R * .7 && v > 1.3 + R * .7 && v < DV - .7 - R && Math.hypot(Math.abs(u) - CORNER.u, v - CORNER.v) > CORNER.r + R + .3 && !shut.some((s) => (s.length === 3 ? Math.hypot(u - s[0], v - s[1]) < s[2] + R * .85 : u > s[0] - R && u < s[2] + R && v > s[1] - R && v < s[3] + R)) && !keep.some((s) => Math.hypot(u - s[0], v - s[1]) < s[2] + R);
    scatter(r, 't_barrel:4 t_crate:4 h_sacks:3 t_clay_jar:4 t_urn:2 h_hay_bale:1.6 h_firewood:1.2 p_pikes:.5 p_urns:.7 h_bench:.7 t_skull_candles:1 h_barrel_swords:.7', 19, () => { const w = r(), e = r.range(.9, 2.2); return w < .36 ? [-HU + e, r.range(2.5, DV - 1.5)] : w < .72 ? [HU - e, r.range(2.5, DV - 1.5)] : w < .9 ? [r.range(-HU + 2, HU - 2), DV - e] : [r.range(4.2, HU - 3) * r.sign(), 1 + e]; }, clear, (md, u, v, o) => P(md, u, v, r.range(0, 360), o)); }
  // ---- what can be walked on: the yard, the gateway, the road up to it; and, once the wall is down, the hole and the way round to it
  const off = (u, v, c, k) => Math.hypot(Math.abs(u) - c.u, v - c.v) > c.r + k, inside = (u, v) => Math.abs(u) < HU && v > .55 && v < DV && off(u, v, CORNER, .15) && off(u, v, DRUM, .1), way = (u, v) => Math.abs(u) < GATE - .1 && v <= .6 && v > -4.2, road = (u, v) => v <= -3.6 && v > OUT && Math.abs(u) < Math.min(6.4, 1.9 + (-3.6 - v) * .42) && off(u, v, DRUM, .25), hole = (u, v) => Math.abs(u - breach.u) < breach.w - .1 && v <= .6 && v > -5.6, round = (u, v) => v < -4 && v > -6.6 && u * breach.u > 0 && Math.abs(u) < Math.abs(breach.u) + 1.7 && Math.abs(u) > 1.5 && off(u, v, DRUM, .25);
  const bare = new Uint8Array(g.length); breach.cells = []; for (let q = 0; q < nav.h; q++) for (let p = 0; p < nav.w; p++) { const { u, v } = back((p + .5) * CELL, (q + .5) * CELL), i = q * nav.w + p, on = shut.filter((s) => (s.length === 3 ? Math.hypot(u - s[0], v - s[1]) < s[2] : u > s[0] && u < s[2] && v > s[1] && v < s[3])), taken = on.length > 0; if (inside(u, v) && on.every((s) => s.p && BRITTLE[s.p.m])) bare[i] = 1; if ((inside(u, v) && !taken) || way(u, v) || road(u, v)) g[i] = 1; else if (hole(u, v) || round(u, v)) breach.cells.push(i); }
  const at = (u, v) => { const p = put(u, v); return nav.free(p.x, p.z, 6); }, start = at(stair.u + m * 1.9, stair.v - .6), post = at(0, 5.2), reach = nav.field(start.x, start.z); for (let i = 0; i < g.length; i++) if (g[i] && reach[i] > 1e8) g[i] = 0; widen(nav);
  const tile = new Int16Array(W * H).fill(-1); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const { u, v } = back((i + .5) * U, (j + .5) * U); if (Math.abs(u) < HU + 2 && v > -3 && v < DV + 2) tile[j * W + i] = 0; } const T = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? -1 : tile[j * W + i]);
  const c = put(0, 11), room = { id: 0, kind: 'yard', x: Math.floor(c.x / U) - 4, y: Math.floor(c.z / U) - 4, w: 9, h: 9, cx: c.x, cz: c.z, role: 'start', links: [], depth: 0, name: 'The Yard' }, field = { ...room, id: 1, kind: 'field', role: 'boss', links: [room], depth: 1, name: 'The Field', cx: 1e5, cz: 1e5 }; room.links.push(field);       // the guardian's room is out of reach on purpose: the night brings him, not the hero's feet
  let order = plan.order; if (!order) for (let t = 0; t < 4000 && !order; t++) { const O = r.shuffle(Object.keys(TIMES)).slice(0, plan.many || 7); if (O.every((k, i) => i >= TIMES[k][0] && i <= TIMES[k][1])) order = O; }
  const spots = { post, door: at(door.u, door.v), well: at(well.u + m * .2, well.v - 1.9), gate: { ...put(0, BARS), r: .5 }, hole: at(breach.u, 2.4), out: put(0, -21), end: at(0, 13), hatch: put(stair.u, stair.v) }, ground = (x, z) => { const { u, v } = back(x, z); return v > -30 && Math.abs(u) < 26; };
  const weather = r.pick(['mist', 'rain', 'snow']); brittle(props, breaks);
  return { kit, seed, W, H, U, tile, at: T, sky: { mist: 'mist', rain: 'storm', snow: 'snow' }[weather], floor: (i, j) => T(i, j) >= 0, land: () => false, roads: [], open: true, scenery: [], rooms: [room, field], walls: [], posts: [], fronts: [], props, lights, marks: [], zones, chests: [], breaks, packs: [], start, end: spots.end, boss: { ...field }, nav, bare, reach, path: [room], length: reach[nav.i(post.x, post.z)], ground, siege: { m, breach, fallen, ladders, well, chapel, door, stair, works, beds, pot, order, spots, weather, inside, way, road } };
}
/** The hole in the wall is there, or it is not. */
export function open(nav, breach, on) { for (const i of breach.cells) nav.g[i] = on ? 1 : 0; widen(nav); }
