// The Sky Lanes: not a place to walk through but a flight to stand through, on the deck of a gothic ironclad with the sea of cloud underneath. Drawn by world/shipyard.js (ships) and world/heaven.js (all that is
// round them), played by live/skyship.js; the design is docs/briefs/airship.md, what is true today docs/briefs/airship_state.md.
// The ship has measures of her own: a along her, 0 at the foot of the cathedral on her stern (up and to the left on the screen) to 46 at her bow (down and to the right); b across her, -7 at the far rail to +7 at the
// near one. The stern is the far end on purpose: nothing tall stands between the eye and the deck, the rose window looks at us, and so does the figurehead. Whoever attacks lies at the far rail.
// She stands still and the sky goes by. She rolls, but only for the eye: the walking grid is flat and never moves. Numbers only, no graphics; gives the same kind of thing as train.js `layTrain`.
import { rng } from '../core/math.js';
import { Nav, U, CELL, K, scatter, brittle } from './gen.js';
import { BRITTLE } from '../data/brittle.js';
import { LAMPS } from './lands.js';
import { widen } from './train.js';
import { TALES } from '../data/skytales.js';

export const X0 = 14, Z0 = 22, LEN = 46, HB = 7, QD = 11, FC = 34, RAIL = 1.05;                    // where a = 0, b = 0 lies in the world; how long, half how wide; where the quarterdeck ends and the forecastle begins; how high the bulwark is
export const put = (a, b) => ({ x: X0 + a, z: Z0 + b }), back = (x, z) => ({ a: x - X0, b: z - Z0 });
/** Half the width of the deck inside the bulwark. */
export const beam = (a) => (a < 4 ? 6.1 + .9 * Math.sin(Math.max(0, a) / 4 * Math.PI / 2) : a < FC ? HB : HB * Math.max(.09, 1 - ((a - FC) / 12.6) ** 2.1));
/** Weather, and what it does to whoever stands on deck. sky: what falls (render/weather.js); mood: world/moods.js; peril: its own danger (live/skyship.js). */
export const WEATHERS = { dusk: { sky: 'spindrift', mood: 'skylanes', peril: 'gust' }, storm: { sky: 'squall', mood: 'skystorm', peril: 'bolt' }, blizzard: { sky: 'blizzard', mood: 'skysnow', peril: 'frost' }, ash: { sky: 'ashfall', mood: 'skyash', peril: 'ember' } };
/** Where a boat lies alongside (a, at the far rail), and how each kind of boat is built and manned: how long, how wide, how high her deck stands over ours, how many she carries. */
export const DOCKS = [15.5, 23.5, 31], GAP = 1.7;
export const BOATS = { sloop: { L: 11, w: 1.5, y: 1.5, n: 5, name: 'a gasbag sloop' }, cutter: { L: 11.5, w: 1.3, y: 1.1, n: 4, name: 'a harpoon cutter' }, hauler: { L: 13, w: 2.0, y: 1.7, n: 7, name: 'a grapple hauler' }, gig: { L: 8, w: 1.2, y: 1.2, n: 0, name: 'a gig under a white flag' } };
/** Her flagship when she lies alongside: her near rail at this b, as long as we are and a head higher. */
export const FLAG = { b: -HB - 3.6, L: 46, w: 7.4, y: 1.5 };
/** Who has to be dressed in time (data/skyfoes.js). They all come over the rail, so no pack has a weight and none waits on deck. */
const CREW = [['ap_boarder', 6], ['ap_glider', 3], ['ap_crow', 5], ['ap_monkey', 3], ['ap_whaler', 2], ['ap_flamer', 2], ['ap_ringer', 1]].map(([k, n]) => ({ w: 0, of: [[k, 1, n]] }));
export const LANES = { name: 'lanes', floors: ['planks', 'planks', 'planks'], scale: [4, 4, 4], brick: 'iron', bright: 1.4, bump: 1, mote: [1.1, .55, .30], packs: CREW, lamps: LAMPS, glow: {}, rooms: [], walls: [], posts: [], open: { earth: () => 0 }, inlay: () => 0, earth: () => 0 };
/** The acts of a flight, in order; which act has which boats is rolled below. */
export const ACTS = ['aloft', 'boats', 'cloud', 'captain', 'parley', 'duel', 'hooks', 'reckoner', 'mooring'];

/** plan: { kit, tale (id), sky (weather), acts (for the tests) }. */
export function layShip(seed = 1, plan = {}) {
  const r = rng(seed * 9173 + 41),  W = 17, H = 9, nav = new Nav(W * K, H * K), g = nav.g, m = r.chance(.5) ? 1 : -1;                                  // m: which way round the waist is stowed
  const props = [], lights = [], zones = [], breaks = [], shut = [], tale = TALES.find((t) => t.id === plan.tale) || r.pick(TALES), weather = plan.sky || (r.chance(.28) ? 'blizzard' : tale.sky), kit = plan.kit || { ...LANES, packs: [...CREW, { w: 0, of: [[tale.captain.look, 1, 1]] }] };
  // ---- what stands on deck. Boxes are [a0, b0, a1, b1], rounds [a, b, radius]
  const wheel = { a: 5.4, b: 0 }, capstan = { a: 37.6, b: 0 }, chaser = { a: 42.2, b: 0 }, hatches = [{ a0: 16.2 + r.range(-.4, .4), w: 1.55, l: 3.6 }, { a0: 26.4 + r.range(-.4, .4), w: 1.35, l: 2.8 }], posts = [13.4, 32.4], guns = [], rails = [];
  shut.push([wheel.a, wheel.b, .95], [capstan.a, capstan.b, 1.15], [chaser.a - 1.2, -.75, chaser.a + 1.6, .75]); for (const h of hatches) shut.push([h.a0 - .1, -h.w - .1, h.a0 + h.l + .1, h.w + .1]); for (const a of posts) shut.push([a, 0, .5]);
  for (const a of [14.6, 19.6, 25, 30.2]) guns.push({ a, s: -1 }); for (const a of [17.2, 22.4, 28]) guns.push({ a, s: 1 }); for (const q of guns) shut.push([q.a - .72, q.s < 0 ? -HB : HB - 2.15, q.a + .72, q.s < 0 ? -HB + 2.5 : HB]);
  for (const s of [-1, 1]) rails.push([QD, s * 2.7, QD, s * HB], [FC, s * 3.1, FC, s * HB]); for (const [a0, b0, a1, b1] of rails) shut.push([a0 - .3, Math.min(b0, b1), a1 + .3, Math.max(b0, b1)]);
  const stow = (md, a, b, deg = 0, o = {}) => { const p = { m: md, ...put(a, b), y: o.y || 0, yaw: deg * Math.PI / 180, s: o.s || 1, rx: 0, rz: 0, far: 9, solid: o.solid ?? .5 }; props.push(p); if (p.solid) shut.push(Object.assign([a, b, p.solid + .1], { p })); if (o.chest) { p.chest = true; } for (const q of LAMPS[md] || []) lights.push({ x: p.x + (q.x || 0) * p.s, y: p.y + q.y * p.s, z: p.z + (q.z || 0) * p.s, ...q.l, prop: p }); return p; };
  // cargo lashed down in the waist, on the two sides of the way; what is not lashed down can be broken
  for (const [a, b] of [[12.6, m * 5.4], [12.7, m * 4.2], [22.6, -m * 2.9], [33, -m * 5.3], [33, -m * 4.1], [36.2, m * 4.6], [24.1, m * 3.4], [9.8, m * 5.2], [9.6, -m * 5.4], [39.2, -m * 3.1]]) if (r.chance(.8)) stow(r.pick(['t_barrel', 't_crate']), a + r.range(-.25, .25), b + r.range(-.25, .25), r.range(0, 360), { solid: .3 });
  // and what the crew has taken from other ships and never sorted, along the bulwark between the guns
  scatter(r, 't_barrel:4 t_crate:4 h_sacks:3 t_clay_jar:3 t_urn:1.4 h_firewood:.8 p_scrollcase:.4 t_offering_box:.9 t_bone_pile:.7 t_skull_candles:.9 h_barrel_swords:.8 p_urns:.6 p_pikes:.5', 15, () => { const a = r.range(2.2, LEN - 6), s = r.sign(); return r.chance(.8) ? [a, s * (beam(a) - r.range(.75, 1.5))] : [r.range(8.4, 10.4), s * r.range(3.2, 5.4)]; }, (a, b, R) => a > 1.6 + R && a < LEN - 3.4 && Math.abs(b) < beam(a) - .30 - R * .7 && !(a > 21.4 && a < 26 && b > 2) && !(a > 20.5 && a < 26.5 && Math.abs(b) < 4.2) && ![[12.4, 5.9], [32.6, 5.9]].some(([x, y]) => Math.hypot(a - x, Math.abs(b) - y) < 1.5 + R) && !(Math.abs(a - QD) < 1.2 && Math.abs(b) < 3.4) && !(Math.abs(a - FC) < 1.2 && Math.abs(b) < 3.6) && !shut.some((s) => (s.length === 3 ? Math.hypot(a - s[0], b - s[1]) < s[2] + R * .85 : a > s[0] - R && a < s[2] + R && b > s[1] - R && b < s[3] + R)), (md, a, b, o) => stow(md, a, b, r.range(0, 360), o));
  for (const [a, b, q] of [[8, 1, .8], [15, 3, 1.1], [21.5, -3.5, 1.3], [23.5, 4, .7], [31, 2.5, 1], [36, -2, .8]]) zones.push({ type: 'blood', ...put(a + r.range(-.8, .8), b + r.range(-.6, .6)), r: q });
  // under the bowsprit, a woman who has seen every sunset since the ship was laid down
  { const p = stow('t_angel_statue', LEN + 1.75, 0, 90, { y: -2.3, solid: 0, s: 1.25 }); p.rx = .30; }
  // ---- the walking grid: the whole deck inside the bulwark, less what stands on it
  const inside = (a, b, k = .42) => a > .5 && a < LEN - 1.6 && Math.abs(b) < beam(a) - k, bare = new Uint8Array(g.length); for (let q = 0; q < nav.h; q++) for (let p = 0; p < nav.w; p++) { const { a, b } = back((p + .5) * CELL, (q + .5) * CELL); if (!inside(a, b)) continue; const on = shut.filter((s) => (s.length === 3 ? Math.hypot(a - s[0], b - s[1]) < s[2] : a > s[0] && a < s[2] && b > s[1] && b < s[3])); if (!on.length) g[q * nav.w + p] = 1; if (on.every((s) => s.p && BRITTLE[s.p.m])) bare[q * nav.w + p] = 1; } brittle(props, breaks, (p) => p.y > -1);
  const at = (a, b) => { const p = put(a, b); return nav.free(p.x, p.z, 6); }, start = at(2.6, .9), post = at(22.4, 1.2), reach = nav.field(start.x, start.z); for (let i = 0; i < g.length; i++) if (g[i] && reach[i] > 1e8) g[i] = 0; widen(nav);
  const tile = new Int16Array(W * H).fill(-1); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const { a, b } = back((i + .5) * U, (j + .5) * U); if (a > -3 && a < LEN + 2 && Math.abs(b) < HB + 2) tile[j * W + i] = 0; } const T = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? -1 : tile[j * W + i]);
  // ---- rooms are only there for the map and the route; the guardian's is out of reach on purpose: the flight brings him, not the hero's feet
  const mid = put(22, 0), room = { id: 0, kind: 'deck', x: 3, y: 3, w: 12, h: 5, cx: mid.x, cz: mid.z, role: 'start', links: [], depth: 0, name: 'The Deck' }, far = { ...room, id: 1, kind: 'sky', role: 'boss', links: [room], depth: 1, name: 'The Sky', cx: 1e5, cz: 1e5 }; room.links.push(far);
  // ---- the flight: which boat comes when, where she lies, who is in her
  const docks = r.shuffle([0, 1, 2]), many = (n) => Array.from({ length: n }, () => r.weighted(Object.keys(tale.crew), (k) => tale.crew[k])), boat = (kind, dock, crew, wait = 0) => ({ kind, dock, crew, wait }), of = (k, n) => Array(n).fill(k);
  const flight = {
    boats: [boat('sloop', docks[0], [...of('ap_boarder', 4), 'ap_boarder']), boat('cutter', docks[1], ['ap_whaler', ...of('ap_boarder', 2), r.pick(['ap_monkey', 'ap_boarder'])], 13)], gliders: weather === 'dusk' ? 3 : 2,
    cloud: [boat('hauler', docks[2], ['ap_ringer', ...many(4), 'ap_monkey'], 4), boat('sloop', docks[0], many(4), 16)], crows: 5,
    captain: boat('cutter', docks[1], many(3)), parley: boat('gig', 1, []), duel: { salvos: 4, ropes: Array.from({ length: 4 }, () => many(3)) }, hooks: [many(4), many(4)], last: [many(2), many(2)],
  };
  const spots = { post, helm: at(wheel.a + 1.6, 0), end: at(30, 1.5), chest: at(24.2, 1.6), parley: at(23.4, -2.6), gang: { a: 23.5, b: HB }, stays: [[12.4, -5.9], [32.6, -5.9], [12.4, 5.9], [32.6, 5.9]].map(([a, b]) => ({ a, b, ...at(a, b) })), irons: posts.map((a) => ({ ...put(a, 0), y: 6.4 })), vents: [12.2, 15.9, 20.9, 25.8, 31.4].map((a) => put(a, 3.35)) };
  /** Is there something under your feet here? Whoever is thrown past the bulwark is gone, and what he carried with him. */
  const ground = (x, z) => { const { a, b } = back(x, z); return a > -.2 && a < LEN && Math.abs(b) < beam(a) + .15; };
  return { kit, seed, W, H, U, tile, at: T, sky: WEATHERS[weather].sky, mood: WEATHERS[weather].mood, floor: (i, j) => T(i, j) >= 0, land: () => false, roads: [], open: true, scenery: [], rooms: [room, far], walls: [], posts: [], fronts: [], props, lights, marks: [], zones, chests: [], breaks, packs: [], start, end: spots.end, boss: { ...far }, nav, bare, reach, path: [room], length: reach[nav.i(post.x, post.z)], ground, ship: { m, tale, weather, peril: WEATHERS[weather].peril, wheel, capstan, chaser, hatches, masts: posts, guns, rails, spots, flight, shut, inside } };
}
