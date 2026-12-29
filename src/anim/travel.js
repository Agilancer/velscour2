// Relaxed poses between encounters. Keep each hero's own gait in combat.
// A mount is [x, y, roll, clearance, bone, lean]: the centre of the item from the chest's own point, how far it is turned, how
// far it stays off the cloth it lies on (less than 0: it is pressed into feathers or a coat), what carries it ('chest' unless it
// says 'hips', for what is stuck in the belt), and how far aslant it may lie. How far out it hangs, arms.js measures on the suit.
// Two things that cross lie on each other: keep them apart, or the outer one stands off. over: the left one goes on first.
// R and L refer to inventory slots. The Ranger grips her main weapon with her left hand.
import { fist, poise } from './own/kit.js';

const trails = {
  ranger: { R: [.09, -.13, -36, -.02], arm: 'L', weight: .085, tilt: 4, turn: -9, scan: 19, period: 8.4, walk: 'gait/walk-female' },
  wizard: { R: [-.145, -.09, 15, .004], L: [.14, -.26, -6, -.015], pole: true, arm: 'R', weight: -.082, tilt: -4, turn: 8, scan: 12, period: 10.8, walk: 'gait/walk-formal' },
  necromancer: { R: [-.12, -.13, 24, .004], L: [.11, -.34, 0, -.01, 'hips'], arm: 'R', weight: .065, tilt: 5, turn: -13, scan: -17, period: 10.2 },
  barbarian: { R: [-.078, -.14, 35, .004], L: [.078, -.14, -35, .002], arm: 'R', twin: true, weight: .13, tilt: 8, turn: 14, scan: 13, period: 7.4, walk: 'gait/walk-large' },
  dragoon: { R: [-.07, -.02, 6, .004], pole: true, arm: 'R', weight: -.064, tilt: -4, turn: 5, scan: -15, period: 8.1 },
  totem_master: { R: [-.10, -.105, 14, -.012], L: [.15, -.26, 0, -.01], pole: true, arm: 'R', weight: -.092, tilt: -5, turn: 6, scan: 11, period: 10.1, walk: 'gait/walk-large' },
  death_knight: { R: [0, -.16, -145, .004], blade: true, arm: 'R', weight: .125, tilt: 9, turn: -11, scan: -9, period: 11.1, walk: 'gait/walk-large' },
  arcane_sorcerer: { R: [-.13, -.145, 24, .004], L: [.09, -.245, 0, -.015], arm: 'R', weight: -.095, tilt: -6, turn: 14, scan: 16, period: 8.7, walk: 'gait/walk-formal' },
  carrion_witch: { R: [-.12, -.055, 15, -.012, 'chest', .12], L: [.17, -.355, -4, -.01, 'hips'], pole: true, arm: 'R', weight: -.078, tilt: -6, turn: -8, scan: 14, period: 9.4 },
  bard: { R: [.015, -.145, 38, .004], lute: true, arm: 'R', weight: .13, tilt: 9, turn: 9, scan: 22, period: 7.8, walk: 'gait/walk-happy' },
  slime_lord: { R: [-.18, -.19, 12, .004], L: [.13, -.26, 0, -.015, 'hips'], arm: 'R', weight: -.086, tilt: -6, turn: 9, scan: -11, period: 9.9, walk: 'gait/walk-large' },
  boomerang_knight: { R: [0, -.27, -24, .004], L: [0, -.08, -24, .002], crescents: true, arm: 'R', twin: true, weight: .09, tilt: 6, turn: -14, scan: 18, period: 7.9, walk: 'gait/walk-female' },
  lancer: { R: [-.12, -.065, 24, .004], L: [.03, -.27, 5, .004], over: true, pole: true, lance: true, arm: 'R', weight: .13, tilt: 9, turn: -10, scan: -11, period: 9.6 },
  dragon_knight: { R: [-.18, -.15, -158, -.012], L: [.07, -.16, 5, .002], blade: true, arm: 'R', weight: -.086, tilt: -5, turn: -15, scan: 15, period: 8.3, walk: 'gait/walk-female' },
  gunner: { R: [-.148, -.32, -154, .002, 'hips'], L: [.148, -.32, 154, .002, 'hips'], arm: 'R', twin: true, belt: true, weight: -.108, tilt: -7, turn: 15, scan: 21, period: 8.1 },
  monk: { R: [-.14, -.09, 15, .004], L: [.145, -.255, -5, .004], pole: true, arm: 'R', weight: 0, tilt: 0, turn: 0, scan: 8, period: 11.3, walk: 'gait/walk-formal' },
  rogue: { R: [-.112, -.295, -153, .002, 'hips'], L: [.112, -.295, 153, .002, 'hips'], arm: 'R', twin: true, belt: true, weight: -.076, tilt: -4, turn: 16, scan: -23, period: 7.3, walk: 'gait/walk-female' },
  vampire: { R: [-.084, -.15, -146, .004], L: [.125, -.33, 168, -.03, 'hips', .7], goblet: true, arm: 'R', weight: .11, tilt: 6, turn: -16, scan: 14, period: 10.9, walk: 'gait/walk-formal' },
};

const reach = (s, high) => high ? {
  ['a' + s]: [.84, .22, .49], ['f' + s]: [-.48, .82, -.29], ['h' + s]: [-.45, .88, .15],
} : {
  ['a' + s]: [.46, -.84, -.26], ['f' + s]: [.06, -.65, .76], ['h' + s]: [.12, -.52, .84],
};

// Each transfer is interruptible. The rig returns the grip immediately for an attack.
function exchange(p, draw) {
  const arm = p.arm, t = draw ? .18 : .42, d = draw ? .58 : .92;
  const window = [t - .145, t + .16], timing = { R: window, L: window };
  const pose = (high) => ({ ...reach(arm, high), ...(p.twin && reach('L', high)) });
  const high = pose(!p.belt), low = pose(false), sign = p.twin ? 0 : arm === 'L' ? 1 : -1;
  if (p.pole) {
    // Slide the haft up beside the shoulder, then present the point or plant the staff.
    Object.assign(high, { aR: [.79, .02, .60], fR: [.08, .99, .14], hR: [.24, .95, .19] });
    Object.assign(low, { aR: [.49, -.84, .20], fR: [.31, .18, .93],
      hR: p.lance ? [.26, .22, .94] : [.16, .97, .17] });
  } else if (p.crescents) {
    // Hooked blades clear the head by travelling at waist height.
    for (const s of ['L', 'R']) {
      high['a' + s] = [.78, -.57, .25];
      high['f' + s] = [.67, .34, .71];
      high['h' + s] = [.52, .07, .85];
    }
  } else if (p.blade) {
    Object.assign(low, { aR: [.53, -.83, .16], fR: [.24, .27, .93], hR: [.35, .70, .62] });
    Object.assign(high, { aR: [.8, .12, .58], fR: [-.22, .96, .16], hR: [.24, .88, -.39] });
  }
  const release = Object.fromEntries(Object.keys(high).map((channel) => [channel, null]));
  return { dur: d, fade: .10, out: .20, turns: t,
    ...(draw ? { fetches: timing } : { stows: timing }),
    ev: draw ? [[t, 'whoosh']] : [],
    keys: [[t * .44, { ...low, chest: [2, sign * 5, 0] }],
      [t - .06, { ...high, chest: [-3, sign * 13, 0], head: [0, -sign * 8, 0] }],
      [t + .075, { ...high, chest: [-4, sign * 9, 0] }],
      [t + .21, { ...low, chest: [0, sign * 4, 0], head: [0, 0, 0] }],
      [d, { ...release, chest: [0, 0, 0] }]] };
}

// Where the empty hands are while they stand: upper arm, forearm and hand, each [outward, up, forward] from the breast.
// Every hero has lines of their own, found by looking and by measure: hips, coats and pouches are of twenty widths, and a hand
// that hangs free on one goes into the next one's belly. Only the standing uses them; on the way the hands swing as recorded.
const arms = {
  // the thumb behind the belt; the other hangs before the cloak
  ranger: { R: [[.42, -.88, -.20], [-.36, -.24, .90], [-.48, -.38, .79]], L: [[.20, -.95, .22], [.09, -.90, .42], [.06, -.95, .30]] },
  // the left on the strap of his satchel, as men stand who carry a book all day
  wizard: { R: [[.34, -.92, .18], [.14, -.82, .55], [.08, -.94, .33]], L: [[.34, -.93, .12], [-.72, .16, .67], [-.88, .06, .46]] },
  // the right on the buckle, over the sealed strips
  necromancer: { R: [[.40, -.91, -.10], [-.61, -.11, .78], [-.53, -.45, .72]], L: [[.24, -.94, .22], [.12, -.90, .41], [.08, -.96, .26]] },
  // one thumb in the belt, the other arm hangs like a side of beef
  barbarian: { R: [[.40, -.90, -.16], [-.38, -.24, .90], [-.45, -.51, .73]], L: [[.42, -.90, .06], [-.06, -.84, .54], [.02, -.96, .28]] },
  dragoon: { R: [[.42, -.90, .02], [.03, -.83, .55], [.06, -.97, .24]], L: [[.45, -.88, -.17], [-.52, -.32, .79], [-.50, -.30, .81]] },
  totem_master: { R: [[.45, -.88, -.17], [-.43, -.14, .89], [-.56, -.48, .68]], L: [[.38, -.90, .20], [-.04, -.86, .51], [.02, -.96, .27]] },
  // the left on the skull at his belt
  death_knight: { R: [[.32, -.93, .16], [.03, -.86, .51], [.06, -.95, .31]], L: [[.38, -.92, -.13], [-.30, -.40, .87], [-.30, -.66, .69]] },
  arcane_sorcerer: { R: [[.46, -.88, -.08], [-.52, -.23, .83], [-.70, -.29, .65]], L: [[.26, -.95, .16], [.06, -.92, .38], [.06, -.97, .24]] },
  carrion_witch: { R: [[.44, -.89, .14], [.04, -.80, .60], [.02, -.95, .31]], L: [[.38, -.91, -.15], [-.39, -.37, .84], [-.46, -.45, .77]] },
  bard: { R: [[.45, -.88, -.14], [-.52, -.19, .83], [-.60, -.41, .68]], L: [[.32, -.92, .20], [.06, -.84, .54], [.04, -.96, .28]] },
  // before the bucket and before the pouch, not in them
  slime_lord: { R: [[.42, -.82, .38], [-.02, -.79, .61], [.02, -.95, .30]], L: [[.42, -.89, -.18], [-.38, -.46, .80], [-.40, -.70, .59]] },
  boomerang_knight: { R: [[.25, -.96, .02], [.10, -.93, .36], [.04, -.95, .30]], L: [[.46, -.87, -.16], [-.36, -.42, .83], [-.52, -.52, .68]] },
  lancer: { R: [[.34, -.93, -.14], [-.37, -.22, .90], [-.42, -.50, .76]], L: [[.30, -.88, .36], [-.11, -.87, .47], [-.05, -.91, .41]] },
  dragon_knight: { R: [[.49, -.85, -.17], [-.37, -.32, .87], [-.55, -.42, .72]], L: [[.32, -.95, .05], [-.12, -.85, .51], [-.06, -.94, .33]] },
  // both thumbs at the belt: the right one over the pouch
  gunner: { R: [[.52, -.85, -.03], [-.35, -.37, .86], [-.40, -.64, .66]], L: [[.40, -.91, -.10], [-.45, -.36, .82], [-.46, -.32, .83]] },
  // his hands meet before him, one on the knot of the sash
  monk: { R: [[.38, -.91, .16], [-.71, .20, .67], [-.87, .06, .48]], L: [[.43, -.90, -.09], [-.57, -.18, .80], [-.67, -.19, .72]] },
  rogue: { R: [[.42, -.90, .10], [.08, -.89, .45], [-.04, -.95, .30]], L: [[.44, -.88, -.20], [-.50, -.20, .84], [-.50, -.40, .77]] },
  vampire: { R: [[.24, -.97, .03], [.04, -.91, .42], [.05, -.96, .27]], L: [[.40, -.91, -.02], [-.71, .19, .67], [-.87, .06, .49]] },
};
// How far finger and fingertip are bent, in degrees; who is not named here has the loose hand of all of them.
const curl = { slime_lord: { L: [42, 36] }, dragon_knight: { L: [42, 36], R: [26, 15] } };
function relaxed(k) {
  const { R, L } = arms[k], o = { aR: R[0], fR: R[1], hR: R[2], aL: L[0], fL: L[1], hL: L[2], ...fist(28, 26) };
  for (const s in curl[k] || {}) {
    const f = fist(...curl[k][s]);
    for (const c of ['fing' + s, 'tip' + s]) if (f[c]) o[c] = f[c];
  }
  return o;
}

export function travel(k, own) {
  const p = trails[k];
  if (!p || own.peace) return own;
  const { weight, turn, tilt, period, scan } = p;
  const broad = p.walk === 'gait/walk-large', formal = p.walk === 'gait/walk-formal';
  const stride = broad ? -.084 : formal ? .048 : .085;
  const stance = { ...relaxed(k), hips: [0, turn, 0], spine: [0, 0, 0], chest: [-2, -turn * .6, 0], neck: [0, 0, 0], head: [1, 0, 0],
    root: [0, 0, 0], kL: [0, 0, .06], kR: [0, 0, -.06] };
  const peace = { mounts: p, stance,
    poise: poise(period, { root: [weight, 0, .01], hips: [0, turn * .3, tilt], chest: [0, -turn * .5, -tilt * (Math.abs(tilt) > 6 ? 1.15 : 1.4)], head: [0, -scan * .55, tilt * .5] },
      { root: [weight * .54, -.006, -.01], hips: [0, 0, tilt * .65], chest: [2, -turn * .26, -tilt], head: [2, scan, 0] }),
    gait: { carry: null, crouch: 0, step: broad ? 1.20 : formal ? 1.10 : 1.04, leap: 1.02, armSwing: .16, breath: Math.PI * 4 / period },
    moves: { idle: ['plain/idle'], walk: { f: p.walk || 'plain/walkingb', b: 'magic/walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' },
      run: { f: 'plain/runningb', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' },
      track: { stand: broad ? .205 : .18, walk: stride, run: .06, side: .18, toes: 34, splay: 7 }, ankle: [24, 26, 40], up: null, add: null, over: null, lock: false,
      gaze: { by: .42, most: 24, up: 11, low: 3 }, keep: { arms: [.92, 0, 0], fores: [.94, 0, 0], hands: [.87, 0, 0], hips: [.52, 0, 0], chest: [.45, 0, 0], root: [.76, 0, 0], kL: [.42, 0, 0], kR: [.42, 0, 0] } } };
  if (own.calm) { const m = peace.moves, c = own.calm; if (c.idle) m.idle = c.idle; m.walk = { ...m.walk, ...c.walk }; m.run = { ...m.run, ...c.run }; if (c.gait) Object.assign(peace.gait, c.gait); if (c.track) m.track = { ...m.track, ...c.track }; }          // his own way of going when nobody is about
  return { ...own, peace, clips: { stow: exchange(p, false), fetch: exchange(p, true), ...own.clips } };          // whoever puts his arms away in his own manner says so in his file
}
