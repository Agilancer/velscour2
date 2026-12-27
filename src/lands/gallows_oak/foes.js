// Who hangs on the Gallows Oak: how they come down, go, swing and fall, what each of them does that nobody else does, and how they sound. And the tree, which has never taken a step.
import { acts, foes, voices } from '../quick.js'; import { M, B, T } from '../../render/fx.js'; import { SPLAT } from '../../render/gore.js';
import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, worm, ghost, rooted, Drift, Stalk } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const { K } = MAKE, S = Math.sin, C = Math.cos, TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), HEMP = [.56, .46, .30], HEMPD = [.24, .19, .12], RED = [[.30, .012, .010], [.20, .010, .010], [.38, .030, .022]];
/** A rope for one moment: from here to there. */
export const strand = (G, a, b, w = .10, life = .03, c = HEMP) => G.fx.b.add({ type: B.thread, a, b, w, c, add: .04, life });
/** Somebody comes down out of the crown, and does not get up. */
export const dropped = (G, x, z, sec, then) => {
  const m = G.prop('v_oak_hung'), y0 = 8.5, yaw = rnd(0, TAU); if (m) { m.rotation.set(0, yaw, 0); m.scale.setScalar(1); m.position.set(x, y0, z); }
  G.during(sec, (dt, t) => { const u = Math.min(1, t / sec), y = y0 * (1 - u * u); if (m) { m.position.set(x, y, z); m.rotation.set(S(u * 5) * .3, yaw + u * 2, C(u * 4) * .25); } }, () => {
    if (m) { m.position.set(x, .10, z); m.rotation.set(Math.PI / 2 * .94, 0, yaw); G.after(1.5, () => G.during(.7, (dt, t) => m.position.set(x, .10 - t * .6, z), () => G.unprop('v_oak_hung', m))); }
    G.vfx.p.burst(x, .35, z, { n: 18, up: 3.2, v: [1, 5], r: .3, s: [.06, .19], cs: RED, life: [.5, 1.2], t: T.gob, add: 0, lit: 1, g: 11, land: 2, spin: 5 }); G.stage.gore.splat(x, z, 2.6, 2.6, rnd(0, TAU), SPLAT.burst, 1); G.sound('gib', x, z, .8, rnd(.7, .9)); G.stage.quake(.22, x, z); then?.();
  });
};
export const DEEDS = acts({
  oak_noose: { shape: 'hook', of: 'hair', l: 6.8, w: .42, gap: .25, tell: .95, dmg: .8, slow: 30, c: [.70, .57, .36], d: [.26, .20, .12], edge: [2.4, 1.5, .55], rest: 9 },                    // he takes the rope from his own neck and throws it
  oak_swing: { shape: 'dash', of: 'blood', l: 8.5, w: 1.0, v: 11.5, tell: .9, dmg: 1.05, bleed: 1, end: 'back', again: .55, clip: 'swing', stains: 2 },                                           // through you, and back through you: it is a pendulum
  oak_irons: { shape: 'round', of: 'iron', r: 4.0, hole: 1.55, tell: 1.15, dmg: 1.0, knock: 7, quake: .35, c: [.42, .33, .28], d: [.12, .09, .08] },                                       // he spins in his irons; whoever hugs the cage is not hit by it
  oak_pond: { shape: 'leap', of: 'water', r: 1.45, l: 5.2, high: 1.1, tell: .8, dmg: .9, slow: 45, end: 'pool', stay: 3.2 },                                                              // the pond is still in the sack with him
  oak_laugh: { shape: 'cone', of: 'teeth', r: 5.4, tell: 1.0, dmg: .85, weaken: 20, dur: .8 },                                                                                         // he laughs his teeth at you
  oak_reach: { shape: 'path', of: 'roots', l: 15, w: .85, v: 8.5, bend: 1.6, stay: 2.6, tell: 1.2, dmg: 1.1, slow: 40, range: [0, 26], rest: 6.5, clip: 'reach', c: [.30, .25, .20], d: [.10, .085, .07] },          // a root under the hill, and it knows where you are
  /** A rope comes down round whoever stands there, and for two breaths he sees the hill as the others see it. Between them one place is empty. */
  oak_lift: () => ({
    warn(f, D, lead, t) { const G = f.G; f.loop = [t.x, t.z]; const [x, z] = f.loop; G.warn({ type: M.warn, x, z, r: 1.5, c: [2.4, 1.5, .55], a: .8, life: lead, fout: .05 }); G.fx.m.add({ type: M.select, x, z, r: 2.1, grow: .55, y: .08, c: [2.0, 1.4, .6], a: .9, life: lead, fout: .05 }); G.sound('whoosh', x, z, .7, .6); G.during(lead, (dt, q) => { const u = q / lead, y = 11 - 8.6 * u * u; strand(G, [x, 13, z], [x, y, z]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, b = (i + 1) / 8 * TAU, r = .55; strand(G, [x + S(a) * r, y - .1, z + C(a) * r], [x + S(b) * r, y - .1, z + C(b) * r], .09); } }); },
    go(f, D, H) {
      const G = f.G, h = G.hero, [x, z] = f.loop || [f.x, f.z]; let got = false; G.circle(f, x, z, 1.5, (u) => { G.hurt(u, H(.55), 0, 0); if (!u.hero) return; got = !u.dead; }); G.sound('crate', x, z, .8, 1.3); if (!got) { G.during(.7, (dt, q) => strand(G, [x, 13, z], [x, 1.6 + q * 13, z])); return; }
      const X = h.x, Z = h.z, L = 1.5; h.busy = Math.max(h.busy, L); h.push = null; if (!f.told) { f.told = true; G.banner('There is one place left', '#ffd98a', 1.4); }
      G.during(L, (dt, q) => { if (h.dead) { h.y = 0; return; } const u = q / L; h.y = 2.5 * S(Math.min(1, u * 1.35) * Math.PI / 2) * (u > .86 ? Math.max(0, 1 - (u - .86) / .14) : 1); h.vx = h.vz = 0; h.busy = Math.max(h.busy, .12); h.x = X + S(q * 3.2) * .16; h.z = Z; if (u < .86) strand(G, [h.x, 13, h.z], [h.x, h.y + 1.62, h.z], .11); }, () => { h.y = 0; if (h.dead) return; G.hurt(h, H(.75), 0, .1); G.afflict(h, 'slow', 45, 1.2); G.stage.quake(.4, h.x, h.z); G.sound('slam', h.x, h.z, .7, 1.1); G.vfx.p.burst(h.x, .1, h.z, { n: 14, up: 1.6, v: [1, 3.5], r: .4, s: [.05, .14], cs: [[.30, .27, .20], [.20, .22, .26]], life: [.5, 1], t: T.splinter, add: 0, lit: 1, g: 12, land: 3, spin: 8 }); });
    },
  }),
  /** It shakes, and those who have hung longest come down. */
  oak_shed: () => ({
    warn(f, D, lead, t) { const G = f.G, L = f.shed = []; for (let k = 0; k < 60 && L.length < 8; k++) { const i = L.length, a = rnd(0, TAU), d = i ? rnd(1.6, 7) : 0, x = t.x + S(a) * d, z = t.z + C(a) * d; if (G.nav.ok(x, z) && L.every((p) => Math.hypot(p[0] - x, p[1] - z) > 2.3) && Math.hypot(x - f.x, z - f.z) > f.r + 1) L.push([x, z, lead * .55 + i * .19]); } for (const [x, z, w] of L) { const T0 = w + .5; G.warn({ type: M.warn, x, z, r: 1.15, c: [2.6, .5, .2], a: .8, life: T0, fout: .05 }); G.fx.m.add({ type: M.blob, x, z, r: 1.15, y: .06, c: [.012, .010, .014], a: .8, add: 0, life: T0, fin: .5, fout: .05 }); } G.voice(f, 'attack'); },
    go(f, D, H) { const G = f.G; G.stage.quake(.4, f.x, f.z); for (const [x, z, w] of f.shed || []) dropped(G, x, z, Math.max(.35, w * .45 + .5), () => G.circle(f, x, z, 1.15, (u) => G.hurt(u, H(1.0, { knock: 5 }), u.x - x, u.z - z))); },
  }),
  oak_bough: { shape: 'beam', of: 'wood', l: 12, w: .75, sweep: 118, dur: 2.0, tell: 1.4, dmg: 1.35, knock: 11, quake: .3, range: [0, 26], rest: 9, clip: 'sweep' },                                 // the lowest bough, over the whole hilltop, once
});
export const FOES = foes({
  v_oak_neck: { name: 'Hanged by the Neck', role: 'grunt', acts: ['oak_noose'], voice: 'oak_neck', blow: .80, hits: ['atk', 'atk2'] },
  v_oak_foot: { name: 'Hanged by the Heel', role: 'runner', acts: ['oak_swing'], voice: 'oak_foot', life: 1.05, blow: .78, r: .5, blood: 1.6, pace: .92 },
  v_oak_cage: { name: 'Hanged in Irons', role: 'heavy', acts: ['oak_irons'], voice: 'oak_cage', r: .68, pace: .95, blood: .6, life: .85, blow: .76 },
  v_oak_sack: { name: 'Drowned in a Sack', role: 'swarm', acts: ['oak_pond'], voice: 'oak_sack', r: .48, pace: .62, life: 1.2, blow: .85, blood: 1 },
  v_oak_drawn: { name: 'Drawn, and Laughing', role: 'caster', acts: ['oak_laugh'], voice: 'oak_drawn', r: .62, life: 1.1, blow: .76, blood: 1.4 },
  v_oak_lord: { name: 'The Gallows Oak', title: 'Four hundred ropes, and no empty ones', role: 'guardian', acts: ['oak_reach', 'oak_lift', 'oak_shed', 'oak_bough'], stages: [0, 0, 1, 2], hits: ['atk'], speed: 0, rooted: 1, heavy: 99, tall: 1, r: 1.75, glow: ['fire', .3], voice: 'oak_lord', stands: 34 },
}, DEEDS);
for (const d of FOES.v_oak_lord.do) if (d.strike?.[0] === 'oak_lift') Object.assign(d, { range: [0, 26], cd: 13, clip: 'lift' }); else if (d.strike?.[0] === 'oak_shed') Object.assign(d, { range: [0, 26], cd: 10, clip: 'shed' });
FOES.v_oak_lord.speed = 0;

// ------------------------------------------------------------------------------------------------ who hangs by one foot: a pendulum, whatever it does
const PIVOT = 3.6;
class Swing extends Drift {
  fidget(dt, mw, st) { super.fidget(dt, mw, st); if (this.dead) return; const t = this.t, U = this.U, w = 2.5, a = (S(t * w + this.seed) * (5 + 13 * mw)) * Math.PI / 180, b = S(t * w * .61 + this.seed * 2) * (3 + 3 * mw) * Math.PI / 180; this.add('hips', a / Math.PI * 180, S(t * .5 + this.seed) * 16, b / Math.PI * 180); this.add('root', PIVOT * S(b) / U, PIVOT * (1 - C(a)) / U, -PIVOT * S(a) / U); }
  bones(dt, f, skip) { super.bones(dt, (n, i) => (n.startsWith('tail') ? (this.dead ? [this.v('trail') + 9 * S(i * 2.1), this.v('trail', 1), 14 * S(i * 1.3)] : [S(this.t * 2 - i) * .7, 0, 0]) : f?.(n, i)), skip); }
}
const hung = (o) => (name) => {
  const d = ghost({ like: 'torso', temper: 'mad', ...o })(name), H = (a) => -PIVOT / 3 * S(a * Math.PI / 180), sw = (a, x = {}) => ({ hips: [a, 0, 0], root: [0, .02, H(a)], ...x }), arm = (a, b = 20) => ({ arm: [a, 0, b], fore: [-12, 0, 0] });
  // he has been let go: head first, and then the rest of him
  const lie = (p, y, x = {}) => ({ root: [0, -.10, 0], hips: [p, y, 0], down: 1, limp: 1, trail: [0, 0], ...x }), fall = (p, y) => K([[0, {}], [.12, { hips: [p * .3, 0, 8], head: [p * .2, 0, 0], jaw: 50, arm: [-60, 0, 40] }, 'o'], [.40, { root: [0, -.14, 0], hips: [p * .42, y * .5, 10], down: .55, limp: .4, head: [50, 0, 20], arm: [-40, 0, 60] }, 'i'], [.62, lie(p * .96, y, { head: [30, 0, 30], arm: [-20, 0, 70] }), 'i'], [.74, lie(p * .90, y, { root: [0, -.07, 0] }), 'o'], [.90, lie(p, y, { arm: [10, 0, 60], head: [12, 20, 24] })], [1.6, lie(p, y, { arm: [14, 0, 66], head: [12, 24, 26] })]], { hold: true, full: true, ev: [[.40, 'thud'], [.64, 'thud']] });
  return { ...d, kind: Swing, o: { ...d.o, lean: 0 }, chains: [], stance: { arm: [-8, 0, 10], fore: [-10, 0, 0] }, idles: ['turn'], clips: { ...d.clips,
    atk: K([[0, {}], [.30, sw(26, { ...arm(-30, 40), head: [-20, 0, 0], jaw: 20 }), 'o'], [.42, sw(30, { ...arm(-70, 50), head: [-24, 0, 0], jaw: 40 })], [.60, sw(-24, { ...arm(-110, -6), head: [18, 0, 0], jaw: 54 }), 'i'], [.70, sw(-28, { ...arm(-60, -30), jaw: 20 }), 'l'], [.95, sw(10, arm(-10))], [1.25, {}]], { ev: [[.44, 'whoosh'], [.60, 'hit']] }),
    atk2: K([[0, {}], [.26, { ...sw(8), hips: [8, 90, 12], ...arm(-60, 70), jaw: 30 }, 'o'], [.44, { hips: [-6, 230, -8], ...arm(-80, 80), jaw: 50 }], [.62, { hips: [-10, 360, 6], ...arm(-70, 70), jaw: 30 }, 'l'], [.9, { hips: [4, 360, 0] }], [1.2, { hips: [0, 360, 0] }]], { ev: [[.34, 'whoosh'], [.50, 'hit']] }),
    swing: K([[0, {}], [.30, sw(34, { ...arm(20, 20), head: [-24, 0, 0] }), 'o'], [.62, sw(46, { ...arm(30, 30), head: [-30, 0, 0], jaw: 40 })], [.74, sw(6, { ...arm(-60, 20), jaw: 60 }), 'i'], [.96, sw(-46, { ...arm(-120, 10), head: [24, 0, 0], jaw: 64 }), 'l'], [1.20, sw(20, { ...arm(-40, 30), jaw: 30 })], [1.55, sw(-10)], [1.9, {}]], { ev: [[.62, 'whoosh'], [.72, 'cast']] }),
    cast: K([[0, {}], [.4, sw(20, arm(-40, 40)), 'o'], [.7, sw(-16, { ...arm(-120, 20), jaw: 60 }), 'i'], [1.2, {}]], { ev: [[.66, 'cast']] }),
    rise: K([[0, { root: [0, 1.5, 0], ...arm(-150, 10) }], [.6, { root: [0, -.08, 0], ...arm(-170, 6), jaw: 50 }, 'i'], [.8, { root: [0, .10, 0], ...arm(-100, 20), jaw: 30 }, 'o'], [1.1, { root: [0, -.03, 0], ...arm(-30, 14) }], [1.5, {}]], { full: true, ev: [[.58, 'thud']] }), dieB: fall(88, 30), dieF: fall(-88, -24), dieS: fall(84, 110) } };
};
// ------------------------------------------------------------------------------------------------ what stands on the hilltop. raise: every bough by its own way out and up; the ropes hang from them and come after
class Oak extends Stalk {
  constructor(i, d, m) { super(i, d, m); this.way = this.names.map((n, k) => { const q = /^lash(\d)([a-d])$/.exec(n); if (!q) return null; const v = this.tip[k], l = Math.hypot(v[0], v[2]) || 1; return [v[0] / l, v[2] / l, +q[1], q[2].charCodeAt(0) - 97]; }); }
  bones(dt, f, skip) {
    const t = this.t, live = this.dead ? 0 : 1, up = this.v('lash'), turn = this.v('lash', 1), shake = this.v('lash', 2);
    super.bones(dt, (n, i) => { const w = this.way[i]; if (w) { const [x, z, m, e] = w, r = up * (e ? .34 : .62) + (S(t * .55 + m * 1.7 - e * .7) * .8 + S(t * 1.3 + m * 2.9 - e) * .35) * live + shake * S(t * 38 + m * 2 + e * 1.3), y = turn * (z > 0 ? 1 : -.35) * (e ? .26 : .55); return [-z * r, y, x * r]; } if (n.startsWith('rope')) return [shake * 1.4 * S(t * 23 + i), 0, shake * C(t * 21 + i)]; return f?.(n, i); }, skip);
  }
}
const tree = (o) => (name) => {
  const d = rooted({ like: 'pillar', temper: 'heavy', stiff: 1, sway: .22, ...o })(name), calm = (c) => ({ ...c, keys: c.keys.map(([k, p, e]) => [k, Object.fromEntries(Object.entries(p).map(([n, v]) => [n, n === 'bow' ? v.map((x) => x * .16) : n === 'lash' ? v.map((x) => x * .10) : n === 'root' ? [0, 0, 0] : v])), ...(e ? [e] : [])]) });
  const L = (up, turn = 0, shake = 0, x = {}) => ({ lash: [up, turn, shake], ...x }), dead = (t) => K([[0, {}], [.2, L(16, 0, 2.4, { bow: [-2, 0, 2], jaw: 34 }), 'o'], [.9, L(6, 8, 1.8, { bow: [2, 0, -3], jaw: 40 })], [1.7, L(-16, 4, .6, { bow: [3, 0, -4], jaw: 44, limp: .3 }), 'i'], [2.0, L(-22, 0, 1.6, { bow: [4, 0, -5], jaw: 46 }), 'i'], [2.5, L(-20, 0, 0, { bow: [4, 0, -5], jaw: 46 })], [t, L(-24, 0, 0, { bow: [5, 0, -6], jaw: 48 })]], { hold: true, full: true, ev: [[.25, 'crack'], [1.7, 'thud'], [2.0, 'thud']] });
  return { ...d, kind: Oak, chains: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => ({ bones: [`rope${k}a`, `rope${k}b`], stiff: 1.6, taper: .06, grav: 1, drag: 1.3, wind: .35, max: 46 })), idles: ['creak'], clips: { ...Object.fromEntries(Object.entries(d.clips).map(([k, c]) => [k, calm(c)])),
    creak: K([[0, {}], [1.2, L(2.5, 5, 0, { bow: [0, 0, 1.2], jaw: 6 })], [2.6, L(-1.5, -4, 0, { bow: [0, 0, -1], jaw: 2 })], [3.8, {}]], { idle: true }),
    atk: K([[0, {}], [.55, L(18, 16, 0, { bow: [-2, 0, 0], jaw: 12 }), 'o'], [.85, L(22, 20, .4, { bow: [-2.6, 0, 0], jaw: 22 })], [1.02, L(-26, -14, 0, { bow: [3.4, 0, 0], jaw: 30 }), 'i'], [1.18, L(-22, -18, .8, { bow: [2.8, 0, 0] }), 'o'], [2.0, {}]], { ev: [[.88, 'whoosh'], [1.02, 'hit'], [1.03, 'thud']] }),
    reach: K([[0, {}], [.4, L(8, 0, 0, { jaw: 8, bow: [-1.5, 0, 0] }), 'o'], [.62, L(-9, 0, .7, { jaw: 34, bow: [2.4, 0, 0] }), 'i'], [1.0, L(-6, 0, .5, { jaw: 28, bow: [1.6, 0, 0] })], [1.7, {}]], { ev: [[.60, 'cast'], [.61, 'thud']] }),
    lift: K([[0, {}], [.5, L(-14, 6, 0, { jaw: 10 }), 'o'], [1.05, L(-16, 8, .2, { jaw: 24 })], [1.25, L(18, 0, .4, { jaw: 42, bow: [-2, 0, 0] }), 'i'], [2.2, L(14, -3, .1, { jaw: 36 })], [3.0, {}]], { ev: [[1.12, 'cast']] }),
    shed: K([[0, {}], [.3, L(6, 0, 0), 'o'], [.45, L(0, 10, 2.6, { jaw: 40, bow: [0, 0, 2] })], [.75, L(2, -10, 3.2, { jaw: 46, bow: [0, 0, -2] })], [1.05, L(-2, 8, 3.0, { jaw: 40, bow: [0, 0, 1.6] })], [1.4, L(0, 0, 1, { jaw: 20 })], [2.0, {}]], { ev: [[.46, 'whoosh'], [.62, 'cast'], [.9, 'thud']] }),
    cast: K([[0, {}], [.5, L(10, 0, 0, { jaw: 12 }), 'o'], [.7, L(-6, 0, .8, { jaw: 40 }), 'i'], [1.4, {}]], { ev: [[.66, 'cast']] }),
    sweep: K([[0, {}], [.7, L(-12, 42, 0, { jaw: 14, bow: [0, 3, 2] }), 'o'], [1.1, L(-16, 48, .3, { jaw: 30, bow: [0, 4, 2] })], [2.2, L(-18, -30, .4, { jaw: 40, bow: [2, -4, -2] }), 'l'], [3.0, L(-10, -44, 0, { jaw: 20, bow: [1, -3, -2] }), 'o'], [3.9, {}]], { ev: [[1.1, 'whoosh'], [1.14, 'cast']] }),
    rise: K([[0, L(-9, 0, 0)], [.5, L(12, 0, 2.0, { jaw: 44, bow: [-2, 0, 0] }), 'o'], [1.2, L(14, 6, 2.6, { jaw: 50, bow: [-2, 0, 1] })], [1.8, L(4, -4, .6, { jaw: 20 })], [2.4, {}]], { full: true, ev: [[.3, 'crack'], [.5, 'scream'], [1.0, 'thud']] }), dieB: dead(3.6), dieF: dead(3.8), dieS: dead(3.4) } };
};
export const moves = people({
  v_oak_neck: { gait: 'puppet', idle: 'slack', atk: 'claw', atk2: 'lash', cast: 'throw', weight: 0, feel: 'loose', skirt: 1, hurts: 'whip', die: 'knees', rise: 'claw', add: { spine: [-6, 0, 3], chest: [-10, 0, 0], neck: [-22, 0, 4], head: [-16, 0, 0] } },
  v_oak_cage: { gait: 'lurch', idle: 'heavy', L: 'flail', atk: 'sweep', atk2: 'headlong', cast: 'clap', weight: 2, feel: 'iron', hurts: 'stiff', rise: 'heave', die: 'slow' },
}, quick({ v_oak_foot: hung({}), v_oak_sack: worm({ like: 'leech', temper: 'heavy', atk: 'strike', atk2: 'crush', cast: 'rattle' }), v_oak_drawn: crawler({ temper: 'mad', atk: 'bite', atk2: 'slam', cast: 'spit', speed: 3.0 }), v_oak_lord: tree({}) }));
export const VOICES = voices({ oak_neck: 'man hollow high rough breath slow', oak_foot: 'man shrill wet loud blood', oak_cage: 'man deep hollow metal chain slow', oak_sack: 'toad wet soft low water', oak_drawn: 'crone shrill quick loud teeth', oak_lord: { kind: 'choir', pitch: .55, slow: 1.5, loud: 1.2, with: ['wood', 'breath', 'wind'] } });
