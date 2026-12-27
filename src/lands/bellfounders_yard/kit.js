// THE BELLFOUNDER'S YARD (docs/briefs/blender_land.md)      ruin, small: 8 to 12 rooms, five minutes; a side way after the Forsaken Wilds, level 3 to 9
//   A good bell wants a good voice in it. They cast twelve here, each of them round the ringer who was to ring it; eleven came out clean, and the twelfth is still waiting.
//   Colours   yard brick #4a3a2c · casting sand #171714 · verdigris #6fae90 · poured bronze #ffd98a, thin as a thread and nowhere else · old blood #4a0d09
//   Light     a green night with copper smoke in it; low down, from launders, ladles and split moulds, a yellow that is nearly white. Never red: that is the Infernal Forge. Never teal: that is under the ground.
//   The great thing   the twelfth bell, eight metres of gantry, clay and bronze, fallen on its side with its mouth to the door, and in the mouth whoever was cast into it, half way out
//   Set pieces        the frame of eleven bells, hung by size, with a place left over · the furnace and its two bellows · the pit under the crane, a mould in it and a hand out of the mould
//   Only here         the toll (only.js): the yard strikes, one to eleven. Whoever stands under or beside a hanging bell when it speaks is shaken out of his wits, the dead as well, and anybody may strike one himself
//   Who               slag men, rung men, eleventh harpers, clappers, lost wax, tongue cutters, wire hounds, cope bearers
//   Guardian          the Keeper of the Twelfth Toll. One: he counts. Two: he lets the bells down. Three: he has got to eleven.
//   Song              struck bronze tubes over the sound of a glass being rubbed; a beat that counts to eleven and leaves the twelfth out
const D45 = Math.PI / 4, TAU = Math.PI * 2, s = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const L = (c, p, r, o = {}) => ({ c, p, r, flick: .12, soft: .8, ...o }), POUR = L([1, .62, .27], 20, 7.5, { halo: .8 }), LADLE = L([1, .60, .25], 22, 8.5, { flick: .22, halo: 1 }), STUB = L([1, .58, .25], 13, 6.5);
const half = (o, A) => Math.min(o.w, o.h) * A.U / 2, bits = (o, A, m, n, f = {}) => A.scatter(o, m, n, { r: .45, solid: 0, ...f }), pool = (o, A, r = 1.8, x = 0, z = 0) => A.zones.push({ type: 'blood', x: o.cx + x, z: o.cz + z, r });
const set = (o, A, m, x, z, f = {}) => A.put(m, o.cx + x, o.cz + z, { yaw: D45, r: 1, solid: .6, ...f });                                              // measured from the middle, facing whoever comes up from the camera's side
export const bellyard = (LAMPS) => ({
  name: 'bellyard', first: 'gate', last: 'twelfth', side: 3, grid: 6, path: [7, 9], span: [4, 6], wide: .5,
  floors: ['bellpave', 'bellsand', 'bellloam'], scale: [4.6, 4.4, 4.0], brick: 'bellwall', rail: 'coping', railScale: 3.2, bright: 1.7, mote: [.62, .74, .40], breaks: ['t_barrel', 't_crate'], chest: 't_chest',
  rooms: ['pits', 'kneelers', 'carillon', 'waxroom', 'tuning', 'oreyard', 'furnace', 'graves', 'ropes', 'scales'], pillar: 'v_bell_post_flue', heaps: ['p_ash_a', 'p_rock_c'],
  walls: [{ m: 'v_bell_wall_brick', w: 3 }, { m: 'v_bell_wall_channel', w: 1.5, glow: { ...POUR, p: 17, r: 7 } }, { m: 'v_bell_wall_kiln', w: 1.2, glow: { ...POUR, p: 8, r: 5 } }, { m: 'v_bell_wall_moulds', w: 1.4 }, { m: 'v_bell_wall_scaffold', w: 1.7 }],
  posts: [['v_bell_post_pier', 4], ['v_bell_post_derrick', 1.6], ['v_bell_post_flue', 1.4]], postsBroken: ['v_bell_post_stub'],
  lamps: { ...LAMPS }, packs: [{ w: 5, of: [['bell_acolyte', 3, 4]] }],
  glow: { v_bell_wall_channel: ['warm', .56, .76, 3.4], v_bell_wall_kiln: ['warm', .56, .76, 3], v_bell_twelfth: ['warm', .56, .76, 3.4] },
  inlay: (rm, X, Z, n, D, R) => (rm ? { kneelers: 1, waxroom: 1, tuning: .9 }[rm.kind] || 0 : 0) * s(.8, 1.8, D + n) + (rm ? 0 : (1 - s(1.0, 1.9, R + (n - .5) * 1.6)) * .8),
  earth: (rm, X, Z, n, D) => (rm ? { pits: 1, furnace: .7, oreyard: .8, twelfth: 1, graves: .9 }[rm.kind] || 0 : 0) * s(1.0, 2.4, D + n * 1.4) || s(.60, .74, n), water: () => 0,
  dress: {
    gate(o, A) { A.put('p_shrine', o.cx - 1, o.cz - 1, { r: 1.6, solid: 1, shrine: true, force: true, yaw: D45 }); },
    pits() {}, kneelers() {}, carillon() {}, waxroom() {}, tuning() {}, oreyard() {}, furnace() {}, graves() {}, ropes() {}, scales() {},
    /** The twelfth. */
    twelfth(o, A) { const x = o.x * A.U, z = o.y * A.U; set(o, A, 'v_bell_twelfth', -6.2, -6.6, { r: 5.4, solid: 4.2, force: true, yaw: D45 + .62 }); A.light(o.cx - 4.2, 2.4, o.cz - 3.6, { ...POUR, p: 46, r: 13 }); A.put('t_portal_arch', x + 3, z + o.h * A.U - 6, { r: 2.4, solid: 1.6, yaw: Math.PI / 2, s: 1.1, force: true, portal: true }); },
  },
});
