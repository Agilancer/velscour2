// The Quiet Room. In Bellmourn somebody always rings; so an innkeeper lets a cellar, seven doors down, by the hour, to people who have something to say. They sit there, and then they do not say it. It has to go somewhere.
// The idea in five words: it keeps what nobody said.
// What shelters when it wants to say it all: the chair. That has been paid for. What a finger can touch: a bell with a sock in it. One cannot hear it. It can.
// What there is to hear: one's own steps, and one's own great stroke. Everything else is seen: every step throws a ring, every deed of it opens a mouth first, and what it says over its own head it swallows, a little more at every turn.
// What becomes of the place: the walls come nearer, to listen; then the candles go out, and one's own steps are the only light.
import { M, T, TAU, rnd, clamp, ease } from './play.js';
import { huge, Seated, K, S, C } from './huge.js';
import { ground } from '../../world/lair.js';
import { kit, mood } from '../quickkit.js';
import { foes, voices } from '../quick.js';
const hyp = Math.hypot, FACE = Math.PI / 4, IT = 'lair_quiet', DOOR = 'lair_quiet_door', LEAF = 'lair_quiet_leaf', PAD = 'lair_quiet_pad', CHAIR = 'lair_quiet_chair', BELL = 'lair_quiet_bell', SILVER = 'lair_quiet_silver', MOUTH = 'lair_quiet_mouth', STAND = 't_candelabra';
const WIDE = 27, DEEP = 25, STEP = 3.7, WALL = DEEP / 2 + .5, SIT = [0, 7.0], MOUTHS = 22, TONGUE = [0, 1, 2, 3, 4].map((i) => `tg${i}`);

// ------------------------------------------------------------------------------------------------ how it moves. Its hands go where they are sent; its mouths open by themselves (born, below)
const DOZE = { spine: [10, 0, 0], chest: [14, 0, 2], head: [26, 0, 5] };
const CLIPS = {
  waits: K([[0, DOZE], [3, { ...DOZE, chest: [16, 0, -1], head: [28, 0, -4] }], [6, DOZE]], { full: true, loop: true }),
  rise: K([[0, DOZE], [.7, { ...DOZE, head: [26, 0, 5] }], [1.3, { spine: [4, 0, 0], chest: [6, 0, 0], head: [4, -26, 0] }, 'o'], [1.9, { spine: [4, 0, 0], chest: [6, 0, 0], head: [4, 26, 0] }], [2.5, { spine: [-4, 0, 0], chest: [-8, 0, 0], head: [-8, 0, 0] }, 'o'], [3.2, {}]], { full: true }),
  atk: K([[0, {}], [.42, { chest: [-8, 22, 0], spine: [0, 10, 0], head: [0, -14, 0] }, 'o'], [.60, { chest: [14, -24, 0], spine: [6, -10, 0], head: [8, 16, 0] }, 'i'], [.8, { chest: [12, -20, 0] }], [1.3, {}]], { ev: [[.60, 'hit']] }),
  leans: K([[0, {}], [.4, { spine: [6, 0, 0], chest: [10, 0, 0], head: [6, 0, 0] }, 'o'], [1.5, { spine: [8, 0, 0], chest: [14, 0, 0], head: [8, 0, 0] }], [2.1, {}]]),
  licks: K([[0, {}], [.55, { spine: [-6, 0, 0], chest: [-12, 0, 0], head: [-20, 0, 0] }, 'o'], [.80, { spine: [-6, 0, 0], chest: [-13, 0, 0], head: [-22, 0, 0] }], [.90, { spine: [10, 0, 0], chest: [16, 0, 0], head: [10, 0, 0] }, 'i'], [1.2, { spine: [9, 0, 0], chest: [14, 0, 0], head: [8, 0, 0] }], [1.6, {}]]),
  swells: K([[0, {}], [.8, { spine: [-4, 0, 0], chest: [-8, 0, 0], head: [6, 0, 0] }, 'o'], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [1.0 + i * .18, { spine: [-6, 0, i % 2 ? 1.5 : -1.5], chest: [-10 - i, i % 2 ? 3 : -3, 0], head: [10 - i, i % 2 ? -5 : 5, 0] }]), [2.5, { spine: [-8, 0, 0], chest: [-20, 0, 0], head: [-26, 0, 0] }], [2.65, { spine: [10, 0, 0], chest: [20, 0, 0], head: [10, 0, 0] }, 'i'], [3.3, { chest: [16, 0, 0], head: [8, 0, 0] }], [4.0, {}]]),
  stares: K([[0, {}], [.5, { spine: [8, 0, 0], chest: [14, 0, 0], head: [2, 0, 12] }, 'o'], [2.6, { spine: [9, 0, 0], chest: [16, 0, 0], head: [2, 0, 14] }], [3.0, {}]]),
  hears: K([[0, {}], [.16, { spine: [-8, 0, 6], chest: [-14, 0, 8], head: [-18, 0, 0] }, 'o'], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [.55 + i * .42, { spine: [10, 0, i % 2 ? 8 : -8], chest: [16, i % 2 ? 8 : -8, i % 2 ? 6 : -6], head: [22, i % 2 ? -10 : 10, i % 2 ? -8 : 8] }]), [3.9, {}]]),
  hurt: K([[0, {}], [.09, { chest: [-3, 3, 2], head: [-6, 2, 4] }], [.38, {}]], { add: true }),
  spills: K([[0, {}], [.35, { spine: [-6, 0, 0], chest: [-14, 0, 0], head: [-30, 0, 0] }, 'o'], ...Array.from({ length: 16 }, (_, i) => [.6 + i * .2, { spine: [-6 + i, 0, i % 2 ? 3 : -3], chest: [-14 + i * 1.6, i % 2 ? 9 : -9, 0], head: [-30 + i * 2, i % 2 ? -14 : 14, i % 2 ? 10 : -10] }]), [4.4, { spine: [24, 0, 4], chest: [36, 0, 6], head: [50, 0, 14] }, 'i']], { hold: true }),
  die: K([[0, {}], [1, { spine: [24, 0, 4], chest: [36, 0, 6], head: [50, 0, 14] }]], { hold: true }),
};
const live = (b, dt, st, w) => { const a = b.air; b.add('root', 0, .02 * S(a) * w, 0); b.add('spine', 1.0 * S(a) * w, b.look * .06, 0); b.add('chest', 1.8 * S(a - .4) * w, b.look * .22, .8 * S(a * .43) * w); b.add('head', 1.2 * S(a - .9) * w, b.look * .42, 1.5 * S(a * .37) * w); };
const MOVES = huge(IT, { breath: .9, clips: CLIPS, live, born: (b) => {
  b.gape = new Float32Array(MOUTHS); b.SC.tg0 = .02;
  for (let i = 0; i < MOUTHS; i++) { const id = b.id['m' + i]; if (id === undefined) continue; b.free['m' + i] = (o, j) => { const u = o.gape[i]; if (u < .004) return; const P = o.o.points['m' + i]?.position; if (!P) return; const a = j * 3, p = o.par[j]; o.pin(j, ...[0, 1, 2].map((c) => { const e = p * 4, [x, y, z, q] = [o.wq[e], o.wq[e + 1], o.wq[e + 2], o.wq[e + 3]], d = [P.x - o.rp[a], P.y - o.rp[a + 1], P.z - o.rp[a + 2]], t = [2 * (y * d[2] - z * d[1]), 2 * (z * d[0] - x * d[2]), 2 * (x * d[1] - y * d[0])], r = [d[0] + q * t[0] + y * t[2] - z * t[1], d[1] + q * t[1] + z * t[0] - x * t[2], d[2] + q * t[2] + x * t[1] - y * t[0]]; return o.wp[a + c] + r[c] * u * .85; })); }; }
} });
export const FOES = foes({ [IT]: { name: 'What Nobody Said', title: 'Paid for, and never used', role: 'guardian', acts: [], tall: 1.42, r: 2.6, pace: 0, life: 1, stands: 24, blood: 1, glow: ['cold', .12], rooted: true, voice: IT, hits: [{ clip: 'atk', range: [-4, 2.2], cd: 4.6, hit: { arc: 150, r: 2.4, knock: 7 } }] } });

// ------------------------------------------------------------------------------------------------ what it does
export class QuietRoom extends Seated {
  static NEEDS = [LEAF, PAD, CHAIR, BELL, MOUTH, STAND]; static SEAT = SIT; static SLEEPS = 'waits'; static ROW = { tall: 1.42 }; static UP = 3.8; static SAID = 2.5; static EYE = [1.22, 1.20, 1.16]; static TILT = .66; static LIP = [.4, 5.4]; static EDGE = [2.1, 1.5, 2.6]; static DUST = [.20, .19, .23]; static OUT = [0, -5];
  static SONG = [
    [['sit', 1.0], ['tongue', 1.0], ['tell', 1.0], ['doors', 1.0], ['hold', 1.0], ['sit', .9], ['tell', .9]],
    [['now', 1.0], ['doors', .9], ['tongue', .8], ['hold', .8], ['sit', .8], ['tell', .8]],
    [['now', .9], ['tongue', .7], ['doors', .8], ['hold', .8], ['tell', .7], ['sit', .7]],
  ];
  static SAYS = { up: 'You were going to say something. Don\'t.', sit: 'You\'d better sit down for this.', tell: 'I\'ve been meaning to tell you', tongue: 'It\'s right on the tip of my tongue.', doors: 'Someone\'s at the door.', now: 'Right. Sit down. I\'ll say it.', hold: 'Shh. Don\'t move.', rings: 'Keep that bell quiet!', turn1: 'Speak up. The walls are leaning in.', turn2: 'Say it in the dark, then.' };
  static GIFT = { slot: 'amulet', name: 'The Last Word', tale: 'A small silver tongue. It is always having it. Usually it is "arse".' };
  begin() {
    super.begin(); const L = this.L, G = this.G; this.at0 = L.place(...SIT); this.heard = new Set(); this.wider = new Float32Array(MOUTHS); this.squeeze = 0; this.trod = { x: G.hero.x, z: G.hero.z, d: 0 }; this.till = -9; this.lick = null;
    // nothing is to be heard but his own boots, and his own great stroke with what belongs to it (audio.js takes this back by itself when the place changes)
    this.mine9 = (n, dx, dz) => { if (n === 'ult') { this.till = G.t + 1.7; return true; } return n === 'step' ? hyp(dx, dz) < .3 : n === 'phrase' ? G.t < this.till : false; };
    this.hung = Array.from({ length: 7 }, (_, i) => { const u = (i - 3) * STEP, q = L.place(u - .64, WALL - .04); return { u, o: 0, to: 0, p: this.prop(LEAF, q.x, q.z, { yaw: FACE, stays: 1 }) }; });
    this.pads = []; for (const s of [-1, 1]) for (let j = 0; j < 5; j++) { const v = DEEP / 2 - 1.75 - j * 3.52; if (s < 0 && v < -3) continue; const q = L.place(s * (WIDE / 2 + .35), v); this.pads.push({ s, v, p: this.prop(PAD, q.x, q.z, { yaw: FACE - s * Math.PI / 2, stays: 1 }) }); }
    this.candles = [[-6.1, 9.3], [6.1, 9.3], [-9.2, -6.5], [9.2, -6.5]].map(([u, v]) => { const q = L.place(u, v); return { p: this.prop(STAND, q.x, q.z, { yaw: FACE + rnd(-.4, .4), stays: 1 }), l: this.lamp({ x: q.x, z: q.z, y: 1.9, c: [1, .56, .24], p: 20, r: 8, flick: .10, stays: 1 }) }; });
    const c = L.place(-5.6, -3.4), b = L.place(6.4, -2.4); this.chair = this.prop(CHAIR, c.x, c.z, { yaw: FACE + .3, s: 1.2, stays: 1 }); this.bell = this.prop(BELL, b.x, b.z, { yaw: FACE - .25, s: 1.15, stays: 1 }); this.own = this.lamp({ x: G.hero.x, z: G.hero.z, y: 1.2, c: [.80, .86, 1], p: 0, r: 8, flick: 0, halo: 0, stays: 1 });
  }
  hushed(on) { const A = this.G.audio; if (A?.quiet && (A.still === this.mine9) !== on) A.quiet(on ? this.mine9 : null); }
  up() { this.gapes([0], .16, 9); }
  fight() { this.bells(); }
  halt() { super.halt(); this.wider.fill(0); this.lick = null; const R = this.rig; if (R?.strings) R.strings.tongue = null; for (const d of this.hung) if (this.mode !== 'end') d.to = 0; if (this.f) this.f.body.rig.limp = 0; }
  bye() { this.hushed(false); }

  /** What it says it swallows: whole, then without the soft parts, then it only begins. The first time one always hears it out. */
  say(text, p) { const E = this.C.SAYS, k = Object.keys(E).find((n) => E[n] === text); if (k && !/^(up|turn|rings|hold)/.test(k)) { if (this.heard.has(k) && this.k) text = this.k === 1 ? text.replace(/^(\S+)(.*)$/, (_, a, b) => a + b.replace(/[aeiou]/g, '\u00b7')) : text.split(' ').slice(0, 2).join(' ') + ' \u2026'; else if (k === 'tell') text += ' \u2026'; this.heard.add(k); } super.say(text, p); }
  /** These mouths, so far, so long. */
  gapes(list, wide = 1, sec = 1) { for (const i of list) this.wider[i] = wide; this.also((function* () { yield sec; for (const i of list) this.wider[i] = 0; }).call(this)); }
  every(n = 1) { return Array.from({ length: MOUTHS }, (_, i) => i).filter((i) => !(i % n)); }
  rests(q, R) { if (this.mode === 'end') return null; const s = q === 'L' ? 1 : -1, v = this.mode === 'way' ? 4.3 : 3.6, p = this.L.place(s * (this.mode === 'way' ? 2.8 : 4.2) + .1 * S(this.t * .9 + s), SIT[1] - v); return { x: p.x, y: .32, z: p.z, w: 1, k: 6, palm: 'down', bend: [s * .9, .7, -.3] }; }
  live(dt, R) {
    const { G, L } = this, h = G.hero; if (this.mode !== 'end' && G.live !== false) this.hushed(true);
    if (R.gape) for (let i = 0; i < MOUTHS; i++) { const w = this.wider[i], k = w > .5 ? 26 : 9; R.gape[i] += (w * (1 + .10 * S(this.t * 31 + i * 2)) - R.gape[i]) * (1 - Math.exp(-k * dt)); } R.SC.tg0 = R.strings?.tongue ? 1 : .02;
    for (const d of this.hung) { d.o += (d.to - d.o) * (1 - Math.exp(-(d.to ? 9 : 5) * dt)); const y = FACE - 1.9 * d.o; if (Math.abs(y - d.p.yaw) > .002) { d.p.yaw = y; d.p.set(); } }
    this.keepOff(this.at0.x, this.at0.z, 3.1); this.draws(dt); this.walks(dt, h);
    if (this.dark) { this.own.x = h.x; this.own.z = h.z; this.own.p += (9 - this.own.p) * (1 - Math.exp(-3.2 * dt)); }
    if ((this.mote = (this.mote || 0) - dt) < 0) { this.mote = .12; const p = L.place(rnd(-11, 11), rnd(-11, 11)); G.fx.p.one({ x: p.x, y: rnd(.5, 3), z: p.z, vx: rnd(-.05, .05), vz: rnd(-.05, .05), vy: rnd(-.12, .04), s: .03, s1: .01, c: [.8, .76, .9], a: .5, life: 3, t: T.mote, d: .1 }); }
  }
  /** Silence draws one in: whoever stands far off from it slides nearer. */
  draws(dt) { const { G, at0: o } = this; if (this.mode !== 'fight' || this.haven) return; for (const u of [G.hero, ...G.allies]) { if (u.dead) continue; const x = o.x - u.x, z = o.z - u.z, d = hyp(x, z); if (d > 7.6) { const v = Math.min(2.2, (d - 7.6) * 1.2 + .3) * dt; G.nav.move(u, x / d * v, z / d * v); } } }
  /** One's own steps: heard, and in here seen as well. */
  walks(dt, h) { const o = this.trod, d = hyp(h.x - o.x, h.z - o.z); o.x = h.x; o.z = h.z; if (d > 2) return; o.d += d; if (o.d < 1.25 || h.dead) return; o.d = 0; const g = this.dark ? 1 : 0; this.G.fx.m.add({ type: M.ring, x: h.x, z: h.z, r: .5, grow: g ? 5.5 : 2.6, y: .07, c: g ? [.9, 1.0, 1.4] : [.50, .48, .60], a: g ? .8 : .45, life: g ? 1.0 : .8, fin: .02 }); if (g) this.own.p = 42; }

  // ---- the bell. There is a sock in it, and it hears it all the same
  bells() { const p = this.bell; if (p.press) return; p.press = this.press({ x: p.x, z: p.z, r: 1.7, y: 1.2, id: 'the bell with a sock in it', rest: 40, c: [2, 1.4, .5], want: () => !this.haven && this.mode === 'fight' && !this.sore, on: () => { this.stop(); this.G.dangers.length = 0; this.play('rings', .8); } }); p.press.cool = 9; }
  *rings(f) { this.G.audio?.field?.script(this.f, 'rings');
    const { G } = this, p = this.bell; this.sore = true; this.clip('hears', { fade: .06 }); f.hexes.amp = { a: 45, t: 4.4 }; this.gapes(this.every(1), .75, .35); let t = 0, n = 0; const s = L9(this);
    for (const [q, k] of [['L', 1], ['R', -1]]) this.want[q] = { ...s(k), w: 1, k: 14, palm: 'in', bend: [k * .9, .2, -.2] };
    yield (dt) => { t += dt; p.rz = .34 * S(t * 11) * Math.max(0, 1 - t / 3.6); p.set(); const k = Math.floor(t / .30); if (k !== n && k < 11) { n = k; G.fx.m.add({ type: M.ring, x: p.x, z: p.z, r: 1, grow: 13, y: .08, c: [2.0, 1.45, .55], a: .8 * (1 - k / 14), life: .9, fin: .02 }); } for (const [q, w] of [['L', 1], ['R', -1]]) Object.assign(this.want[q], s(w)); return t > 3.6; }; p.rz = 0; p.set(); this.want = { L: null, R: null }; this.sore = false; yield .5;
  }

  // ---- you had better sit down: the flat of the hand
  *sit(f, h) { this.G.audio?.field?.script(this.f, 'sit'); const n = [2, 3, 4][this.k], t0 = 1.10, hold = .66 - .04 * this.k; this.clip('leans', { speed: 2.1 / (t0 + n * hold) }); this.gapes([6, 7, 8], .5, .8); for (let i = 0; i < n; i++) { const p = this.inside(h.x + (h.vx || 0) * .35, h.z + (h.vz || 0) * .35, 1.2), u = this.L.uv(p.x, p.z)[0], q = i ? (this.side = this.side === 'L' ? 'R' : 'L') : (this.side = u > 0 ? 'L' : 'R'); this.also(this.palm(q, p, 2.5, t0)); yield hold; } yield t0 - hold + .35; }
  *palm(q, p, r, t) { this.G.audio?.field?.script(this.f, 'palm'); yield* this.slam(q, p.x, p.z, r, t, 1.0, { stun: .3 }); this.ripple(p.x, p.z, r); yield .16; if (this.want[q] && this.deed) this.want[q] = null; }
  /** A blow without a sound: one sees how it goes through the floor. */
  ripple(x, z, r, k = 1) { for (let i = 0; i < 3; i++) this.G.after(i * .07, () => this.G.fx.m.add({ type: M.ring, x, z, r: r * .7, grow: 3.2 * k, y: .075, c: [.75, .70, .95], a: .55 - i * .14, life: .6, fin: .02 })); }

  // ---- I always wanted to tell you that ...: two hands, from both sides
  *tell(f, h) { this.G.audio?.field?.script(this.f, 'tell');
    const { G, L } = this, n = this.k ? 2 : 1; this.gapes([1, 2, 9, 10], .6, 1.0); for (let i = 0; i < n; i++) {
      const lim = this.half - 1.5, [hu, hv] = L.uv(h.x, h.z), u = clamp(hu, -lim + 3, lim - 3), v = clamp(hv, -10, SIT[1] - 3.6), W = i ? 1.0 : 1.2, w = 1.55, a = L.place(Math.max(-lim, u - 7), v), b = L.place(Math.min(lim, u + 7), v), m = L.place(u, v); this.clip('leans', { speed: 1.4 / W }); this.lane(a.x, a.z, b.x, b.z, w, W); const go = { L: b, R: a };
      for (const q of 'LR') this.also((function* () { yield* this.goes(q, { x: go[q].x, y: 1.5, z: go[q].z }, W - .2, { how: 'o', palm: 'in', arch: 1.2 }); yield* this.goes(q, { x: m.x + (q === 'L' ? .3 : -.3) * Math.SQRT1_2, y: 1.2, z: m.z - (q === 'L' ? .3 : -.3) * Math.SQRT1_2 }, .2, { how: 'i', palm: 'in' }); }).call(this)); yield W;
      const once = new Set(); this.hitLane(a.x, a.z, b.x, b.z, w, 1.25, { once, knock: 5, stun: .4 }); G.stage.quake(.45, m.x, m.z); this.ripple(m.x, m.z, 2, 1.6); this.dust(m.x, m.z, 1.6, 14, QuietRoom.DUST, 1.8); G.fx.m.add({ type: M.burst, x: m.x, z: m.z, r: 2.6, c: [1.2, 1.1, 1.6], a: .8, life: .25 }); yield .34;
    } this.want = { L: null, R: null }; yield .2;
  }

  // ---- it is on the tip of my tongue
  tongue9(to, u) { const R = this.rig, a = R.there('head', [0, .02, .38]), P = []; for (let i = 0; i <= 5; i++) { const t = i / 5 * u; P.push([a[0] + (to.x - a[0]) * t, a[1] + (.45 - a[1]) * Math.min(1, t * 1.5) ** .8 + .5 * S(t * Math.PI * 2) * (1 - u), a[2] + (to.z - a[2]) * t]); } R.strings.tongue = { B: TONGUE.map((b) => R.id[b]), P, w: 1 }; }
  *tongue(f, h) { this.G.audio?.field?.script(this.f, 'tongue');
    const n = [2, 3, 4][this.k], W = [.95, .88, .82][this.k]; for (let i = 0; i < n; i++) {
      const o = this.at0, a = Math.atan2(h.x + (h.vx || 0) * .2 - o.x, h.z + (h.vz || 0) * .2 - o.z), len = 19, w = 1.0, x0 = o.x + S(a) * 2.4, z0 = o.z + C(a) * 2.4; let far = 4; while (far < len && this.L.inside(o.x + S(a) * far, o.z + C(a) * far) > .5) far += .5; const e = { x: o.x + S(a) * far, z: o.z + C(a) * far }; this.clip('licks', { speed: .9 / W }); this.wider[0] = 1; this.lane(x0, z0, e.x, e.z, w, W); yield W - .1; let t = 0; yield (dt) => { t += dt; this.tongue9(e, clamp(t / .1)); return t >= .1; };
      this.hitLane(x0, z0, e.x, e.z, w, 1.15, { knock: 8 }); this.G.stage.quake(.35, e.x, e.z); this.dust(e.x, e.z, 1.2, 8, QuietRoom.DUST, 1.4); for (let d = 3; d < far; d += 1.5) if (Math.random() < .7) this.G.fx.m.add({ type: M.blob, x: o.x + S(a) * d, z: o.z + C(a) * d, r: rnd(.5, 1), y: .035, c: [.05, .03, .035], a: .7, add: 0, life: 5, fout: .4, fin: .02 }); t = 0; yield (dt) => { t += dt; this.tongue9(e, clamp(1 - (t - .16) / .2)); return t >= .36; }; this.rig.strings.tongue = null; this.wider[0] = 0; yield .12;
    }
  }

  // ---- somebody is at the door. Seven of them, and out of some comes what was meant to be shouted
  *doors(f, h) { this.G.audio?.field?.script(this.f, 'doors');
    const { G, L } = this, D = this.k ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6], n = [3, 2, 3][this.k], rounds = this.k === 2 ? 2 : 1; for (let r = 0; r < rounds; r++) {
      const u = L.uv(h.x, h.z)[0], near = D.slice().sort((a, b) => Math.abs((a - 3) * STEP - u) - Math.abs((b - 3) * STEP - u)), set = [near[0]]; for (const i of near.slice(1).sort(() => Math.random() - .5)) if (set.length < n && !(set.includes(i - 1) && set.includes(i + 1)) && !(set.includes(i - 1) && set.includes(i - 2)) && !(set.includes(i + 1) && set.includes(i + 2))) set.push(i);
      const W = r ? 1.25 : 1.6, w = 1.5, once = new Set(), go = set.map((i) => { this.hung[i].to = 1; const q = this.hung[i].u, a = L.place(q, DEEP / 2 - .5), b = L.place(q, -DEEP / 2 + .5); this.lane(a.x, a.z, b.x, b.z, w, W); return { q, a, b, p: this.prop(MOUTH, a.x, a.z, { y: -6, s: 2.5, yaw: FACE }) }; }); this.clip('stares', { speed: 1.7 / W }); yield W; let t = 0; const T9 = .52;
      yield (dt) => { t += dt; const e = clamp(t / T9), v = DEEP / 2 - DEEP * e; for (const o of go) { const c = L.place(o.q, v); o.p.x = c.x; o.p.z = c.z; o.p.y = .35 + .15 * S(t * 40); o.p.rx = .15 * S(t * 30); o.p.set(); this.dust(c.x, c.z, 1.3, 3, QuietRoom.DUST, 1.2); G.fx.m.add({ type: M.ring, x: c.x, z: c.z, r: 1.2, grow: 1.6, y: .08, c: [.8, .7, 1.1], a: .35, life: .4, fin: .02 }); const k = L.place(o.q, v + 1.6), m = L.place(o.q, v - 1.2); this.hitLane(k.x, k.z, m.x, m.z, w, 1.3, { once, knock: 10 }); } G.stage.quake(.12, h.x, h.z); return e >= 1; };
      for (const o of go) { G.vfx.gore(o.p.x, 1, o.p.z, 0, 0, .8); this.splat(o.p.x, o.p.z, 1.1); this.drop(o.p); } for (const i of set) this.hung[i].to = 0; yield .35;
    }
  }

  // ---- shh. Nobody moves
  *hold(f, h) { this.G.audio?.field?.script(this.f, 'hold');
    const { G } = this, q = this.side === 'L' ? 'R' : 'L', s = q === 'L' ? 1 : -1, W = 1.15, on = 1.35; this.clip('stares', { speed: 1.0 }); let t = 0; const ring = this.mark({ type: M.select, x: h.x, z: h.z, r: 1.5, c: [1.6, 1.7, 2.6], a: .9 }), pool = this.mark({ type: M.blob, x: h.x, z: h.z, r: 1.8, c: [.20, .20, .34], a: .9, add: .8, y: .06 }), at = () => { const p = this.rig.there('head', [s * .10, -.25, .95]); return { x: p[0], y: p[1], z: p[2] }; }; this.want[q] = { ...at(), w: 1, k: 9, palm: 'in', bend: [s * .9, -.4, 0] };
    yield (dt) => { t += dt; Object.assign(this.want[q], at()); ring.x = pool.x = h.x; ring.z = pool.z = h.z; ring.r = 2.6 - 1.4 * clamp(t / W); if (t > W - .55 && !this.haven) this.haven = { x: h.x, z: h.z, r: 1.6, stay: true }; return t >= W; }; const o = { x: h.x, z: h.z }; ring.c = [2.4, 2.5, 3.6]; this.gapes(this.every(2), .12, on); t = 0; let heard = false; yield (dt) => { t += dt; Object.assign(this.want[q], at()); if (hyp(h.x - o.x, h.z - o.z) > .55 && !h.dead) heard = true; return heard || t > on; }; this.drop(ring); this.drop(pool); this.haven = null; this.want[q] = null;
    if (heard) { this.wider[0] = 1; const e = { x: h.x, z: h.z }; t = 0; yield (dt) => { t += dt; this.tongue9(e, clamp(t / .12)); return t >= .12; }; this.hit(e.x, e.z, 1.5, 1.0, { knock: 9, stun: .5 }); this.ripple(e.x, e.z, 1.5); G.stage.quake(.3, e.x, e.z); t = 0; yield (dt) => { t += dt; this.tongue9(e, clamp(1 - (t - .12) / .2)); return t > .32; }; this.rig.strings.tongue = null; this.wider[0] = 0; } yield .15;
  }

  // ---- all right. It will say it now. Whoever sits in the chair has paid, and is not meant
  *now(f, h) { this.G.audio?.field?.script(this.f, 'now');
    const { G, L } = this, W = 2.55, p = this.chair, r = 1.9, a0 = rnd(0, TAU), c = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => this.inside(h.x + S(a0 + i * .8) * 4.4, h.z + C(a0 + i * .8) * 4.4, 2.4)).sort((A, B) => (hyp(B.x - f.x, B.z - f.z) > 5) - (hyp(A.x - f.x, A.z - f.z) > 5))[0], b = { x: p.x, z: p.z }; this.clip('swells', { speed: 2.62 / (W + .05) }); let t = 0; this.also((function* () { yield (dt) => { t += dt; const q = ease(Math.min(1, t / .5)); p.x = b.x + (c.x - b.x) * q; p.z = b.z + (c.z - b.z) * q; p.rz = .12 * S(t * 40) * (1 - q); p.y = .1 * Math.abs(S(t * 20)) * (1 - q); p.set(); return t >= .5; }; p.rz = p.y = 0; p.set(); }).call(this));
    this.round(L.x, L.z, WIDE * .62, W, { a: .26, c: [.9, .55, 1.3] }); this.shade(c.x, c.z, r, W + .9); this.haven = { x: c.x, z: c.z, r: r * .75, stay: true }; const lamp = this.lamp({ x: c.x, z: c.z, y: 1.5, c: [1, .7, .34], p: 24, r: 5.5, flick: .05, halo: .1 }); if (this.bell.press) this.bell.press.cool = Math.max(this.bell.press.cool, W + 2);
    for (const q of 'LR') { const s = q === 'L' ? 1 : -1, e = L.place(s * 4.6, SIT[1] - 1); this.want[q] = { x: e.x, y: 3.6, z: e.z, w: 1, k: 3, palm: 'up', bend: [s, .2, 0] }; } for (let i = 1; i < MOUTHS; i++) this.also((function* () { yield W * .3 + i / MOUTHS * W * .55; this.wider[i] = .30; }).call(this)); yield W - .05; this.wider.fill(1); yield .05;
    G.stage.quake(.9, h.x, h.z); G.fx.m.add({ type: M.ring, x: this.at0.x, z: this.at0.z, r: 2.5, grow: 26, y: .09, c: [1.3, 1.1, 1.9], a: 1, life: .7, fin: .02 }); for (const o of [h, ...G.allies]) if (!o.dead && hyp(o.x - c.x, o.z - c.z) > r + .1) { G.hurt(o, this.H(1.7, { knock: 12 }), o.x - f.x, o.z - f.z); G.afflict(o, 'stun', 100, .5); }
    let e = 0; t = 0; yield (dt) => { t += dt; if ((e -= dt) < 0) { e = .10; G.stage.quake(.3, h.x, h.z); G.fx.m.add({ type: M.ring, x: this.at0.x, z: this.at0.z, r: 3, grow: 24, y: .085, c: [.7, .62, 1.0], a: .6, life: .8, fin: .02 }); for (let i = 0; i < 6; i++) { const q = L.place(rnd(-this.half, this.half), rnd(-11, 6)); if (hyp(q.x - c.x, q.z - c.z) > r + .5) this.dust(q.x, q.z, 1.2, 3, QuietRoom.DUST, 1.7); } } return t > .75; }; this.wider.fill(0); this.haven = null; this.drop(lamp); this.want = { L: null, R: null }; yield .5;
  }

  // ------------------------------------------------------------------------------------------------ what becomes of the place
  get half() { return WIDE / 2 - this.squeeze; }
  /** The walls come nearer. They are padded, so they do it without a sound. */
  *turn1(f) { this.G.audio?.field?.script(this.f, 'turn1');
    const { G, L } = this; this.clip('stares', { speed: .9 }); let t = 0; const last = this.pads; this.own.p = 0; yield .5; yield (dt) => { t += dt; const u = ease(clamp(t / 1.9)); this.squeeze = 3.5 * u; for (const o of last) { const q = L.place(o.s * (WIDE / 2 + .35 - this.squeeze), o.v); o.p.x = q.x; o.p.z = q.z; o.p.y = .02 * S(t * 40 + o.v); o.p.set(); if (Math.random() < dt * 6) this.dust(q.x, q.z, 1.4, 4, QuietRoom.DUST, 1); } if (Math.random() < dt * 9) G.stage.quake(.10, L.x, L.z); for (const c of this.candles) { const [cu, cv] = L.uv(c.p.x, c.p.z); if (Math.abs(cu) > this.half - .9) { const q = L.place(Math.sign(cu) * (this.half - .9), cv); c.p.x = c.l.x = q.x; c.p.z = c.l.z = q.z; c.p.set(); } } return t > 2.1; };
    this.close((x, z) => Math.abs(L.uv(x, z)[0]) > this.half - .7); for (const p of [this.chair, this.bell]) { const [u, v] = L.uv(p.x, p.z), q = L.place(clamp(u, -this.half + 2, this.half - 2), v); p.x = q.x; p.z = q.z; p.set(); if (p.press) { p.press.x = q.x; p.press.z = q.z; } } this.bells(); void f; yield .3;
  }
  /** It licks its fingers and puts the candles out, one after the other. */
  *turn2(f) { this.G.audio?.field?.script(this.f, 'turn2');
    const { G } = this; this.light(.30, .42, 2.2); this.clip('stares', { speed: .9 }); for (const c of this.candles) { const w = this.L.uv(c.p.x, c.p.z)[0] > 0 ? 'L' : 'R'; this.also((function* () { yield* this.goes(w, { x: c.p.x, y: 2.1, z: c.p.z }, .34, { how: 'i', palm: 'in' }); }).call(this)); yield .36; c.l.p = 0; for (let i = 0; i < 6; i++) G.fx.p.one({ x: c.p.x, y: 1.9, z: c.p.z, vx: rnd(-.2, .2), vz: rnd(-.2, .2), vy: rnd(.5, 1.2), s: .12, s1: .5, c: [.4, .38, .42], a: .5, life: 1.6, t: 1, add: 0, d: .3 }); yield .06; }
    this.want = { L: null, R: null }; this.dark = true; this.own.p = 40; this.bells(); void f; yield .5;
  }

  // ------------------------------------------------------------------------------------------------ everything is said at once
  *ending(f) { this.G.audio?.field?.script(this.f, 'ending');
    const { G, L } = this, R = this.rig, h = G.hero, k0 = f.body.st.scale; R.look = 0; this.clip('spills', { fade: .1, hold: true }); this.wider.fill(0); yield .55; this.dark = false; this.light(1.25, 1.2, .5); for (const c of this.candles) c.l.p = 30; for (const d of this.hung) d.to = 1;
    // here one hears again
    this.hushed(false); this.wider.fill(1.15); G.sound('slam', f.x, f.z, 1.3, .7); G.sound('roar', f.x, f.z, 1); G.stage.quake(1, h.x, h.z); const SAID = ['I buried him. He knocked.', 'I blamed the dog.', 'You\'re standing on her.', 'That wasn\'t mutton!', 'I ate the other one first.', 'Grandad didn\'t fall.', 'I\'ve still got his finger.', 'He was alive when we started.', 'I never liked your mother.', 'I loved you. Pass the salt.']; let t = 0, n = 0, e = 0, w = 0; const D = 4.3;
    yield (dt) => { t += dt; const j = Math.floor(t / (D / SAID.length)); if (j >= n && n < SAID.length) { const i = [0, 7, 11, 1, 14, 6, 2, 12, 8, 0][n], p = R.there('m' + i), s = L.uv(p[0], p[2]), q = L.place(s[0] + (n % 2 ? 2.8 : -2.8), s[1] - 1.5 - (n % 3)), o = { F: null, name: '', body: { height: 1 + (n % 3) * 1.1 }, scale: 1, x: q.x, z: q.z }; G.hud?.above?.(o, SAID[n]); G.audio?.voice?.(['husk', 'growl', 'ghost'][n % 3], n % 2 ? 'roar' : 'attack', p[0] - h.x, p[2] - h.z, .7 + (n % 4) * .3); G.audio?.murmur?.(.7 + (n % 5) * .25, 9, p[0] - h.x, p[2] - h.z); n++; }
      if ((e -= dt) < 0) { e = .07; const i = (Math.random() * MOUTHS) | 0, p = R.there('m' + i), a = Math.atan2(p[0] - f.x, p[2] - f.z) + rnd(-.3, .3); G.vfx.gore(p[0], p[1], p[2], S(a), C(a), 1.1); G.stage.quake(.25, f.x, f.z); if (Math.random() < .5) { const d = rnd(3, 7); this.splat(f.x + S(a) * d, f.z + C(a) * d, rnd(.7, 1.7)); } if (Math.random() < .3) G.audio?.murmur?.(rnd(.6, 1.7), 7, p[0] - h.x, p[2] - h.z); G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: 2, grow: 20, y: .085, c: [1.1, .8, .8], a: .5, life: .7, fin: .02 }); }
      // and the more it says the less of it there is
      if ((w += dt) > 0) { const u = clamp((t - .8) / (D - .8)); f.body.st.scale = k0 * (1 - .42 * u); R.SC.head = 1 + .25 * u; } return t > D; };
    // it has no jaw left
    G.slowmo(.3, .6); const m = R.there('head', [0, 0, .3]); for (let i = 0; i < 8; i++) G.gibs?.meat?.(m[0] + rnd(-1, 1), m[1], m[2] + rnd(-1, 1), 4, rnd(-1, 1), rnd(-1, 1), 1.6); G.vfx.boom(f.x, f.z, 5, 'blood', 2, 1); G.sound('gib', f.x, f.z, 1); G.stage.quake(1, f.x, f.z); for (let i = 0; i < 10; i++) { const a = rnd(0, TAU), d = rnd(1, 5); this.splat(f.x + S(a) * d, f.z + C(a) * d, rnd(1.2, 2.6)); } this.wider.fill(.25); this.wider[0] = 1.5; R.SC.head = .55; yield 1.0;
    // one of them has not finished
    const q0 = L.place(0, SIT[1] - 2.2), q1 = L.place(.6, SIT[1] - 4.6), p = this.prop(MOUTH, q0.x, q0.z, { y: 1.5, s: 1.25, yaw: FACE, stays: 1 }); t = 0; let hop = -1; yield (dt) => { t += dt; const u = clamp(t / 1.3), j = Math.floor(u * 3), v = u * 3 % 1; p.x = q0.x + (q1.x - q0.x) * u; p.z = q0.z + (q1.z - q0.z) * u; p.y = 1.0 * 4 * v * (1 - v) * (u < 1 ? 1 : 0); p.rz = .2 * S(t * 12); p.set(); if (j !== hop) { hop = j; G.sound('squelch', p.x, p.z, .6, 1.3); this.splat(p.x, p.z, .6); } return u >= 1; }; p.rz = 0; p.y = 0; p.set(); G.hud?.above?.({ F: null, name: '', body: { height: 1.3 }, scale: 1, x: q1.x, z: q1.z }, 'And another thing.'); G.audio?.murmur?.(1.5, 8, p.x - h.x, p.z - h.z); yield 1.5;
    const d = this.prop(LEAF, q1.x, q1.z, { y: 0, yaw: FACE, s: 1.15, stays: 1 }), a = L.place(L.uv(q1.x, q1.z)[0] - .75, L.uv(q1.x, q1.z)[1] + 2.0); d.x = a.x; d.z = a.z; t = 0; yield (dt) => { t += dt; const u = clamp(t / .34); d.y = 7 * (1 - u); d.rx = 1.52 * u * u; d.set(); return u >= 1; }; d.y = .12; d.set(); this.drop(p); this.thump(q1.x, q1.z, 2, 1.3); G.vfx.gore(q1.x, .3, q1.z, 0, 1, 1.6); G.vfx.gore(q1.x, .3, q1.z, 1, 0, 1.6); this.splat(q1.x, q1.z, 2.6); G.sound('gib', q1.x, q1.z, 1, 1.2); yield 1.1; const o = L.place(-3.2, -3.4); this.leave(o.x, o.z, 1.8);
  }
}
/** Where its hands are when it does not want to hear: on the largest of its mouths. It has no ears. */
const L9 = (o) => (s) => { const p = o.rig.there('head', [s * .34, -.10, .75]); return { x: p[0], y: p[1], z: p[2] }; };

// ------------------------------------------------------------------------------------------------ the cellar
const cellar = kit({
  name: 'lair_quiet', country: 'open', floors: 'flags whitewash marble', across: [3.6, 3.4, 3.2], bright: .55, mote: '#c9c4d4', inlay: 'middle', earth: 'edges .3', blood: 0,
  low: SILVER, trees: '', weeds: '', small: '', lamps: { stand: [STAND, 1.9, 'CANDLE'], floor: 't_candle_floor', as: 'CANDLE' },
  first: (o, A, W) => { W.put(CHAIR, -2.3, 1.8, { solid: .6 }); W.lamp(2.6, 1.4); }, last: () => {},
  more: { lay: ground({ shape: 'court', across: WIDE, deep: DEEP, way: 12, up: 0, wild: 0, rise: [[2, .05], [10, .2]], front: .1, rim: { front: '', back: '' }, last: (A, dice, L) => {
    for (let i = 0; i < 7; i++) { const q = L.place((i - 3) * STEP, WALL); A.scenery.push({ m: DOOR, x: q.x, z: q.z, y: 0, yaw: FACE, s: 1, w: 2, rim: true }); }
    for (const [u, v, s] of [[-4.9, 8.6, 1.2], [5.0, 8.9, 1.3], [-3.7, 10.0, 1.5], [3.6, 10.0, 1.5], [-11.6, 10.6, 1.0], [11.4, 10.4, 1.1]]) { const q = L.place(u, v); A.scenery.push({ m: SILVER, x: q.x, z: q.z, y: 0, yaw: dice.range(0, TAU), s, w: 1, rim: true }); }
  } }), packs: [], throne: 3 },
});
export const land = {
  kit: cellar, foes: FOES, only: QuietRoom, ...MOVES, voices: voices({ [IT]: 'ghost low hollow breath slow' }),
  mood: mood({ hour: 'inside', high: '#c9cbe6', shadow: '#2c2c4c', low: '#26263c', mist: .35, dark: .35, wet: .15, from: 'behind' }), air: { quietdust: { n: 60, v: [.02, .03, .02], sway: .4, s: [.010, .028], how: 1, c: [.8, .76, .9], a: .45, add: .5, high: 6 } }, brittle: {}, litter: '',
};
