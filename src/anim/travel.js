// Where a hero's things hang when he has put them away. Only that: how he stands and goes with free hands is in his own file (peace), and how he puts them away and draws them (stow, fetch) too.
// A mount is [x, y, roll, clearance, bone, lean]: the centre of the item from the chest's own point, how far it is turned, how
// far it stays off the cloth it lies on (less than 0: it is pressed into feathers or a coat), what carries it ('chest' unless it
// says 'hips', for what is stuck in the belt), and how far aslant it may lie. How far out it hangs, arms.js measures on the suit.
// Two things that cross lie on each other: keep them apart, or the outer one stands off. over: the left one goes on first.
// near: how far a thing swings out on its way between hand and back, for one that hangs as the hand brings it and has nothing to go round.
// R and L refer to inventory slots. The Ranger grips her main weapon with her left hand.
export const MOUNTS = {
  ranger: { R: [.09, -.13, -36, -.02] },
  wizard: { R: [-.145, -.09, 15, .004], L: [.14, -.26, -6, -.015], pole: true },
  necromancer: { R: [-.12, -.13, 24, .004], L: [.11, -.34, 0, -.01, 'hips'] },
  barbarian: { R: [-.078, -.14, 215, .004], L: [.078, -.14, -215, .002], twin: true, near: .05 },          // grips up behind his shoulders, heads down his back: so the archive puts a weapon away and takes it up, and so no axe turns over on its way from the hand
  dragoon: { R: [-.07, -.02, 6, .004], pole: true },
  totem_master: { R: [-.10, -.105, 14, -.012], L: [.15, -.26, 0, -.01], pole: true },
  death_knight: { R: [0, -.16, -145, .004], blade: true },
  arcane_sorcerer: { R: [-.13, -.145, 24, .004], L: [.09, -.245, 0, -.015] },
  carrion_witch: { R: [-.12, -.055, 15, -.012, 'chest', .12], L: [.17, -.355, -4, -.01, 'hips'], pole: true },
  bard: { R: [.015, -.145, 38, .004], lute: true },
  slime_lord: { R: [-.15, -.06, 205, -.02], L: [.16, -.34, 0, -.015, 'hips'], near: .05 },
  boomerang_knight: { R: [0, -.27, -24, .004], L: [0, -.08, -24, .002], crescents: true, twin: true },
  lancer: { R: [-.12, -.065, 24, .004], L: [.03, -.27, 5, .004], over: true, pole: true, lance: true },
  dragon_knight: { R: [-.18, -.15, -158, -.012], L: [.07, -.16, 5, .002], blade: true },
  gunner: { R: [-.148, -.32, -154, .002, 'hips'], L: [.148, -.32, 154, .002, 'hips'], twin: true, belt: true },
  monk: { R: [-.14, -.09, 15, .004], L: [.145, -.255, -5, .004], pole: true },
  rogue: { R: [-.118, -.295, -165, .002, 'hips'], L: [.118, -.295, 165, .002, 'hips'], twin: true, belt: true, sheath: 'rogue_sheath' }          /* sheath: one for each of the two, always on the belt, empty while she fights (tools/forge/rogue_sheath.py) */,
  vampire: { R: [-.084, -.15, -146, .004], L: [.125, -.33, 168, -.03, 'hips', .7], goblet: true },
};
