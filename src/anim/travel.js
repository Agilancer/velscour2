// Relaxed poses between encounters. Keep each hero's own gait in combat.
// A mount is [x, y, roll, clearance] in chest space, at the centre of the item.
// R and L refer to inventory slots. The Ranger grips her main weapon with her left hand.
import { fist, poise } from './own/kit.js';

const trails = {
  ranger: { R: [.09, -.13, -36, .045], arm: 'L', weight: .085, tilt: 4, turn: -9, scan: 19, period: 8.4, walk: 'gait/walk-female' },
  wizard: { R: [-.09, -.09, 27, .018], L: [.13, -.26, -8, .049], pole: true, arm: 'R', weight: -.082, tilt: -4, turn: 8, scan: 12, period: 10.8, walk: 'gait/walk-formal' },
  necromancer: { R: [-.14, -.13, 30, .038], L: [.105, -.28, 0, .12], arm: 'R', weight: .065, tilt: 5, turn: -13, scan: -17, period: 10.2 },
  barbarian: { R: [-.078, -.14, 35, .016], L: [.078, -.14, -35, .075], arm: 'R', twin: true, weight: .11, tilt: 6, turn: 14, scan: 13, period: 7.4, walk: 'gait/walk-large' },
  dragoon: { R: [-.155, -.02, 24, .025], L: [.04, -.16, -8, .097], pole: true, arm: 'R', weight: -.064, tilt: -4, turn: 5, scan: -15, period: 8.1 },
  totem_master: { R: [-.082, -.105, 22, .026], L: [.15, -.26, 0, .082], pole: true, arm: 'R', weight: -.092, tilt: -5, turn: 6, scan: 11, period: 10.1, walk: 'gait/walk-large' },
  death_knight: { R: [0, -.16, -145, .029], blade: true, arm: 'R', weight: .094, tilt: 5, turn: -11, scan: -9, period: 11.1, walk: 'gait/walk-large' },
  arcane_sorcerer: { R: [-.13, -.145, 28, .045], L: [.09, -.245, 0, .135], arm: 'R', weight: -.095, tilt: -6, turn: 14, scan: 16, period: 8.7, walk: 'gait/walk-formal' },
  carrion_witch: { R: [-.115, -.055, 24, .02], L: [.18, -.355, -4, .063], pole: true, arm: 'R', weight: -.078, tilt: -6, turn: -8, scan: 14, period: 9.4 },
  bard: { R: [.015, -.145, 38, .10], lute: true, arm: 'R', weight: .084, tilt: 5, turn: 9, scan: 22, period: 7.8, walk: 'gait/walk-happy' },
  slime_lord: { R: [-.155, -.19, 24, .105], L: [.16, -.24, 0, .15], arm: 'R', weight: -.086, tilt: -6, turn: 9, scan: -11, period: 9.9, walk: 'gait/walk-large' },
  boomerang_knight: { R: [0, -.23, -24, .018], L: [0, -.105, 156, .065], crescents: true, arm: 'R', twin: true, weight: .09, tilt: 6, turn: -14, scan: 18, period: 7.9, walk: 'gait/walk-female' },
  lancer: { R: [-.218, -.065, 22, .025], L: [.031, -.195, 0, .108], pole: true, lance: true, arm: 'R', weight: .074, tilt: 4, turn: -10, scan: -11, period: 9.6 },
  dragon_knight: { R: [-.15, -.18, -156, .019], L: [.03, -.16, 6, .112], blade: true, arm: 'R', weight: -.086, tilt: -5, turn: -15, scan: 15, period: 8.3, walk: 'gait/walk-female' },
  gunner: { R: [-.148, -.32, -154, .055], L: [.148, -.32, 154, .055], arm: 'R', twin: true, belt: true, weight: -.108, tilt: -7, turn: 15, scan: 21, period: 8.1 },
  monk: { R: [-.09, -.09, 25, .023], L: [.125, -.265, -7, .05], pole: true, arm: 'R', weight: 0, tilt: 0, turn: 0, scan: 8, period: 11.3, walk: 'gait/walk-formal' },
  rogue: { R: [-.112, -.295, -153, .014], L: [.112, -.295, 153, .014], arm: 'R', twin: true, belt: true, weight: -.076, tilt: -4, turn: 16, scan: -23, period: 7.3, walk: 'gait/walk-female' },
  vampire: { R: [-.084, -.15, -146, .021], L: [.13, -.265, 0, .08], goblet: true, arm: 'R', weight: .11, tilt: 6, turn: -16, scan: 14, period: 10.9, walk: 'gait/walk-formal' },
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

// Keep an easy bend in the free elbow. Only the idle uses these arm lines.
// The travelling hands swing freely with the steps from the original capture.
const rest = {
  belt: [[.43, -.89, -.12], [-.54, -.40, .73], [-.65, -.43, .60]],
  loose: [[.25, -.96, -.12], [.04, -.92, .38], [.05, -.94, .34]],
  heavy: [[.38, -.91, -.18], [.07, -.88, .47], [.04, -.95, .30]],
  fold: [[.32, -.94, .08], [-.84, .32, .43], [-.94, .2, .28]],
  guard: [[.29, -.95, .03], [-.50, -.70, .50], [-.70, -.52, .44]],
};
const hands = {
  ranger: ['belt', 'loose'], wizard: ['loose', 'fold'], necromancer: ['guard', 'loose'],
  barbarian: ['heavy', 'heavy'], dragoon: ['heavy', 'belt'], totem_master: ['guard', 'heavy'],
  death_knight: ['heavy', 'loose'], arcane_sorcerer: ['fold', 'loose'], carrion_witch: ['loose', 'guard'],
  bard: ['belt', 'guard'], slime_lord: ['heavy', 'heavy'], boomerang_knight: ['loose', 'belt'],
  lancer: ['loose', 'heavy'], dragon_knight: ['belt', 'heavy'], gunner: ['belt', 'belt'],
  monk: ['fold', 'guard'], rogue: ['guard', 'belt'], vampire: ['loose', 'fold'],
};
function relaxed(k) {
  const [[aR, fR, hR], [aL, fL, hL]] = hands[k].map((name) => rest[name]);
  return { aR, fR, hR, aL, fL, hL };
}

export function travel(k, own) {
  const p = trails[k];
  if (!p || own.peace) return own;
  const { weight, turn, tilt, period, scan } = p;
  const broad = p.walk === 'gait/walk-large', formal = p.walk === 'gait/walk-formal';
  const stride = broad ? -.084 : formal ? .048 : .085;
  const stance = { ...relaxed(k), hips: [0, turn, 0], spine: [0, 0, 0], chest: [-2, -turn * .6, 0], neck: [0, 0, 0], head: [1, 0, 0],
    root: [0, 0, 0], kL: [0, 0, .06], kR: [0, 0, -.06], ...fist(23, 26) };
  const peace = { mounts: p, stance,
    poise: poise(period, { root: [weight, 0, .01], hips: [0, turn * .3, tilt], chest: [0, -turn * .5, -tilt * 1.4], head: [0, -scan * .55, tilt * .5] },
      { root: [weight * .54, -.006, -.01], hips: [0, 0, tilt * .65], chest: [2, -turn * .26, -tilt], head: [2, scan, 0] }),
    gait: { carry: null, crouch: 0, step: broad ? 1.20 : formal ? 1.10 : 1.04, leap: 1.02, armSwing: .16, breath: Math.PI * 4 / period },
    moves: { idle: ['plain/idle'], walk: { f: p.walk || 'plain/walkingb', b: 'magic/walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' },
      run: { f: 'plain/runningb', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' },
      track: { stand: broad ? .205 : .18, walk: stride, run: .06, side: .18, toes: 34, splay: 7 }, ankle: [24, 26, 40], up: null, add: null, over: null, lock: false,
      gaze: { by: .42, most: 24, up: 11, low: 3 }, keep: { arms: [.92, 0, 0], fores: [.94, 0, 0], hands: [.87, 0, 0], hips: [.52, 0, 0], chest: [.45, 0, 0], root: [.76, 0, 0], kL: [.42, 0, 0], kR: [.42, 0, 0] } } };
  return { ...own, peace, clips: { ...own.clips, stow: exchange(p, false), fetch: exchange(p, true) } };
}
