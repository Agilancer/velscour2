// The dodge of every hero (game/hero.js): one long driving step, low and leaning, the weapon carried beside him and never before his face. It is over the ground in .26 s, so the long stride stands by .06 s (round 77 of the critics: the old dash showed it when the dart was over, and the four behind shields slid in a lunge).
// Legs and hips from the sprint of his own set of moves; both arms stay as he carries his things, and where that would bring wood or iron before his eyes the arm is told otherwise. Each leans, sinks and looks his own way.
import { act } from './own/kit.js'; import { setOf } from './ual/base.js';
const ARMS = ['aR', 'fR', 'hR', 'aL', 'fL', 'hL', 'sh'], O = [0, 0, 0];
/** Arms: [outwards, up, forwards] of upper arm, forearm and thing held. low: a staff level at the hip, head forward, as the Dragoon carries his spear. */
const LOW = { aR: [.52, -.82, -.24], fR: [.20, -.30, .93], hR: [.42, .62, .70] }, ROD = { aR: [.50, -.84, -.20], fR: [.16, -.30, .94], hR: [.38, .62, .70] }, BOW = { aL: [.56, -.80, -.16], fL: [.22, -.38, .90], hL: [.30, .52, .80] };
/** two: the woods at belt height, clear of the legs; lance: level under the forearm. */
const TWO = { aR: [.58, -.78, -.22], fR: [.42, .02, .91], hR: [.25, .92, .35], aL: [.58, -.78, -.22], fL: [.42, .02, .91], hL: [.45, .28, .85] }, LANCE = { aR: [.50, -.84, -.22], fR: [.14, -.16, .98], hR: [.10, .45, .88] };
/** the lantern hangs clear of the knee that comes up; the axes stand off the calves. */
const LAMP = { aL: [.74, -.50, .44], fL: [.46, -.10, .88] }, AXES = { aR: [.70, -.68, -.22], fR: [.48, -.30, .82], hR: [.62, .45, .64], aL: [.70, -.68, -.22], fL: [.48, -.30, .82], hL: [.62, .45, .64] };
/** class -> recording (none: the sprint of the plain set),  lean of breast and back, how far it turns into the way, how low (m) and by when, what the arms do, knee: where the front boot stands at .06 s, so that the knee stays behind the door he carries. */
const WHO = {
  monk: { lean: 12, arms: LOW }, wizard: { lean: 11, by: .1, fade: .06, turn: -6, arms: LOW }, totem_master: { lean: 14, low: .26, arms: LOW }, carrion_witch: { lean: 16, low: .22, turn: 8, arms: { ...LOW, ...LAMP } }, necromancer: { lean: 13, turn: 10, low: .26, arms: ROD }, arcane_sorcerer: { lean: 10, low: .22, arms: ROD },
  slime_lord: { lean: 12, low: .26, arms: ROD }, vampire: { lean: 11, turn: -10, low: .22, arms: ROD }, bard: { lean: 11, turn: 6 }, ranger: { lean: 13, turn: -8, arms: BOW }, boomerang_knight: { lean: 12, turn: 8, arms: TWO }, ninja: { lean: 16, low: .26 },
  paladin: { mo: 'paladin/sprint', lean: 14, low: .15 }, barbarian: { mo: 'barbarian/sprint', lean: 15, low: .25, arms: AXES }, lancer: { mo: 'lancer/sprint-gate', lean: 11, low: .17, by: .1, knee: [0, -.12, -.24], arms: LANCE }, dragon_knight: { mo: 'dragonknight/k-run-sprint', lean: 13, low: .16 }, dragoon: { mo: 'dragoon/sprint', lean: 13, low: .26, turn: -6 }, death_knight: { mo: 'deathknight/sprint', lean: 16, low: .17 },
};
export function dodge(k, clips) {
  const w = WHO[k]; if (!w) return clips.dodge || clips.dash; const mo = w.mo || `${setOf(k)}/sprint`, { lean, turn = 0, low = .24, by = .07, fade = .035, at = [.18, .25, .38, .50] } = w;          // the Gunner was approved by all who judge motion as he was, the Rogue has one of her own
  const body = (q, y) => ({ chest: [lean * q, turn, 0], spine: [lean * .85 * q, turn * .6, 0], head: [-lean * 1.1 * q, -turn, 0], root: [0, -y, .03] }), stand = .06;          // `root` takes the place of what the recording does with the hips: they go down once, lie lowest from .08 to .20 s and come up as the front leg takes them (the recorded sprint sinks twice in that time)
  return act('~' + mo, [[0, at[0]], [.06, at[1]], [.20, at[2]], [.34, at[3]]], [[.02, 'whoosh']], { fade, out: .16, flat: true, keep: ARMS, keys: [...(w.knee ? [[.02, { kL: O }], [.06, { kL: w.knee }], [.12, { kL: O }]] : []), [by, body(1, low)], [w.arms?.hR ? .11 : .07, w.arms || {}], [.20, { ...body(.9, low), ...w.arms }], [.34, { chest: O, spine: O, head: O, root: [0, -stand, 0] }]] });
}
