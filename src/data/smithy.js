// Homunculus at work: where he stands for each thing, how large each thing is, how his hands hold what he holds, where it lies when he does not, and where the moving parts are at any moment. Numbers only, no graphics.
// Three read it, and so they cannot disagree: live/smithy.js, which lives his day; tools/borrow/smithclips.mjs, which bends his arms until every tool meets what it is for; tools/borrow/smithy.py, which builds the tools and the yard.
// A station has a frame of its own: he stands at its origin and looks along +z, his left is +x. All lengths are his (he was made 1.74 m tall); the town multiplies them by K.
/** THE ONE SWITCH. true: the man from the sister game (npc_smith.glb), his day (live/smithy.js) and his yard. `?smith=0` in the address brings the old smith and the old yard back for one visit, to compare. What is still open: docs/briefs/smith_state.md. */
export const NEW_SMITH = !/[?&]smith=0/.test(globalThis.location?.search || '');
export const K = 1.08, D = Math.PI / 180;
/** In the town: where he stands and which way he looks (0: +z, 90: +x). The hearth, the anvil and the wheel are the models that stood here before him: [model, size, dx, dz from where he stands, how it is turned against him]. */
export const STATIONS = {
  fire: { x: 50.55, z: 40.85, yaw: -90 * D }, anvil: { x: 51.75, z: 40.85, yaw: 90 * D }, tub: { x: 51.85, z: 41.25, yaw: 22 * D }, bench: { x: 54.0, z: 40.62, yaw: 180 * D }, wheel: { x: 55.72, z: 39.86, yaw: 98 * D }, axe: { x: 47.35, z: 40.2, yaw: -90 * D }, front: { x: 53.5, z: 41.75, yaw: 46 * D },
};
export const FORGE = { off: .56, face: .88, strike: [-.12, .88, .56] };
export const FIRE = { edge: .46, top: .845, coals: [.22, .93, 1.02], hinge: [-.55, .98, .5], long: 1.1, wide: .52, pivot: [-.55, 1.98, -.3], pull: .5, link: .34, rope: .62, reach: .22, stroke: .44 };       // the bellows on his right: the hinge at their nose, the pole over them rocks on the pivot, its near end carries an arm (reach), a rope and a grip (pull), its far end a chain to the board's tail (link)
export const TUB = { off: .66, r: .34, rim: .6, water: .5 }, BENCH = { off: .5, top: 1.0, hx: 1.1, hz: .3 }, WHEEL = { off: .56, axle: .852, r: .32, thick: .14 }, RACK = { off: .42, bar: 2.3, hook: 2.18, post: .78 };
/** Each in its own frame, the grip at the origin and the thing up +y: the hammer's face to +z, the blade's edge to +z. The axe hangs from the hook (its origin) down, its blades along x. */
export const HAMMER = { butt: -.1, top: .275, handle: .015, head: .25, cheek: .024, eye: .026, face: .062, peen: -.068 }, TONGS = { butt: -.13, rivet: .33, jaws: .43, iron: .37, tip: .7, bar: .011 }, BLADE = { butt: -.1, heel: .04, tip: .56, back: -.018, edge: .034, thick: .004 }, FILE = { butt: -.11, heel: .02, tip: .31 }, AXE = { chain: .24, head: .6, span: .46, butt: 2.02 };
/** What he does, and the moments in it that count (seconds): when the blow lands, when a hand closes, when the iron meets the water. */
export const CLIPS = { blow: 'hammer', hold: 'hammer_hold', take: 'hammer_take', blowAt: .6, takeAt: .5, tongs: 'tongs_take', tongsAt: .5, pump: 'bellows', pumpDur: 1.8, draw: 'fire_draw', carry: 'tongs_carry', set: 'anvil_set', quench: 'quench', quenchAt: .95, fileTake: 'file_take', bladeTake: 'blade_take', ragTake: 'rag_take', file: 'file', grind: 'grind', polish: 'polish' };
/** How far down the bellows' rope is at each moment of a pull: down smartly, up slowly. */
export const pumpAt = (t) => { const u = ((t / CLIPS.pumpDur) % 1 + 1) % 1, s = (x) => x * x * (3 - 2 * x); return u < .36 ? s(u / .36) : u < .44 ? 1 : 1 - s((u - .44) / .56); };

// ---- turns and places, [x, y, z, w] and [x, y, z]
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qrot = (q, v) => { const t = cross(q, v).map((x) => x * 2), c = cross(q, t); return [v[0] + t[0] * q[3] + c[0], v[1] + t[1] * q[3] + c[1], v[2] + t[2] * q[3] + c[2]]; };
const fromAxes = (x, y, z) => { const [a, b, c] = x, [d, e, f] = y, [g, h, i] = z, t = a + e + i; if (t > 0) { const s = Math.sqrt(t + 1) * 2; return [(f - h) / s, (g - c) / s, (b - d) / s, s / 4]; } if (a > e && a > i) { const s = Math.sqrt(1 + a - e - i) * 2; return [s / 4, (d + b) / s, (g + c) / s, (f - h) / s]; } if (e > i) { const s = Math.sqrt(1 + e - a - i) * 2; return [(d + b) / s, s / 4, (h + f) / s, (g - c) / s]; } const s = Math.sqrt(1 + i - a - e) * 2; return [(g + c) / s, (h + f) / s, s / 4, (b - d) / s]; };
/** The turn that lays a thing's own axes: its length (+y) along h, its face (+z) towards c. */
export const toolQuat = (h, c) => { const y = unit(h), x = unit(cross(y, c)), z = cross(x, y); return fromAxes(x, y, z); };
const rx = (a) => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)], ry = (a) => [0, Math.sin(a / 2), 0, Math.cos(a / 2)], rz = (a) => [0, 0, Math.sin(a / 2), Math.cos(a / 2)];

// ---- where each thing lies when it is out of his hand: [whose frame, { q, t } in it]
const UP = [0, 1, 0], flat = (h) => toolQuat(h, cross(unit(h), UP));
export const RAG_BELT = { q: toolQuat([0, 0, 1], [0, -1, 0]), t: [-.225, 0, .085] };          // from his hips, in the way he faces
export const REST = {
  hammer: ['anvil', (() => { const h = unit([.2, 0, 1]); return { q: toolQuat(h, [0, -1, 0]), t: [-.05 - h[0] * HAMMER.head, FORGE.face + HAMMER.face, FORGE.off - .012 - h[2] * HAMMER.head] }; })()],
  tongs: ['fire', (() => { const tip = [FIRE.coals[0] - .02, FIRE.coals[1] + .015, FIRE.coals[2] - .05], edge = [FIRE.coals[0] - .02 + .036, FIRE.top + .014, FIRE.edge], h = unit(tip.map((v, i) => v - edge[i])); return { q: toolQuat(h, [0, -1, 0]) /* on their edge: laid flat they had his wrist bent through 120 degrees at the fire (tools/tests/bounds.mjs) */, t: tip.map((v, i) => v - h[i] * (TONGS.tip - .04)) }; })()],   // across the hearth's edge, the iron in the coals
  blade: ['bench', { q: flat([1, 0, 0]), t: [-.2, BENCH.top + BLADE.thick + .002, BENCH.off - .2] }], file: ['bench', { q: flat([.3, 0, 1]), t: [-.38, BENCH.top + .008, BENCH.off - .22] }],
};
/** The bellows' own frame: +z from the nose back towards the yard, x the hinge. */
export const BACK = ry(Math.PI), SHUT = Math.asin(.1 / FIRE.long);
/** The moving parts in their station's frame, for how far the rope is pulled (0 to 1), the wheel's turn and the axe's sway [sideways, about its chain]. */
export const machines = (pump, spin, sway) => {
  const rock = pump * FIRE.stroke, lever = qmul(BACK, rx(-rock)), end = (z, x = 0) => { const p = qrot(lever, [x, 0, z]); return p.map((v, i) => v + FIRE.pivot[i]); };
  return { base: { q: BACK, t: FIRE.hinge }, board: { q: qmul(BACK, rx(-(SHUT + Math.asin(FIRE.link * Math.sin(rock) / FIRE.long)))), t: FIRE.hinge }, lever: { q: lever, t: FIRE.pivot }, pull: { q: BACK, t: end(-FIRE.pull, -FIRE.reach) }, link: { q: BACK, t: end(FIRE.link) }, wheel: { q: rx(spin), t: [0, WHEEL.axle, WHEEL.off] }, axe: { q: qmul(rz(sway[0]), ry(sway[1])), t: [0, RACK.hook, RACK.off] } };
};
/** Where the grip on the rope is, in the fire's frame: what his hand follows. */
export const pullGrip = (pump) => { const a = pump * FIRE.stroke; return [FIRE.pivot[0] + FIRE.reach, FIRE.pivot[1] - FIRE.pull * Math.sin(a) - FIRE.rope, FIRE.pivot[2] + FIRE.pull * Math.cos(a)]; };
/** Which station's frame each part of the kit moves in. */
export const HOME = { yard: 'fire', base: 'fire', board: 'fire', lever: 'fire', pull: 'fire', link: 'fire', wheel: 'wheel', axe: 'axe', hammer: 'anvil', tongs: 'fire', blade: 'bench', file: 'bench' };
/** A point, or a frame, of a station in the town. */
export const place = (st, [x, y, z]) => { const c = Math.cos(st.yaw), s = Math.sin(st.yaw); return [st.x + (x * c + z * s) * K, y * K, st.z + (z * c - x * s) * K]; };
export const placed = (st, f) => ({ q: qmul(ry(st.yaw), f.q), t: place(st, f.t) });
const deg = (a) => Math.round(a / D * 100) / 100, stand = (m, at, p, turn, o) => { const [x, , z] = place(STATIONS[at], p); return [m, Math.round(x * 1000) / 1000, Math.round(z * 1000) / 1000, deg(STATIONS[at].yaw) + turn, o]; };
/** What stands still in the yard, for world/town.js: [model, x, z, which way, {s, solid}]. The hearth and the anvil are the ones this town had; a kit's worth of new things keeps the wood and the iron of the old. */
export const YARD = [
  stand('h_forge', 'fire', [.14, 0, 1.154], 180, { s: 1.25, solid: .95 }), ['h_anvil', STATIONS.anvil.x + FORGE.off * K - .05, STATIONS.anvil.z, 270, { s: 1.011, solid: .42 }], stand('h_smith_tub', 'tub', [0, 0, TUB.off], 30, { solid: .34 }), stand('h_smith_bench', 'bench', [0, 0, BENCH.off], 0, { solid: .45 }), stand('h_smith_wheel', 'wheel', [0, 0, WHEEL.off], 0, { solid: .38 }), stand('h_smith_rack', 'axe', [0, 0, RACK.off], 0, { solid: .5 }),
];
/** What nobody walks through and one round is too few for: [x, z, how far round]. */
export const SOLID = [['fire', .95, 1.2, .55], ['fire', -.70, 1.2, .55], ['fire', FIRE.hinge[0], .30, .28], ['fire', FIRE.hinge[0] - .05, -.05, .30], ['fire', FIRE.hinge[0] - .05, -.42, .30], ['bench', -.75, BENCH.off, .42], ['bench', .75, BENCH.off, .42], ['axe', -.80, .62, .40], ['axe', .80, .62, .40]].map(([at, x, z, R]) => { const p = place(STATIONS[at], [x, 0, z]); return [p[0], p[2], R]; });
