// The Mire Mother, down the warm hole under Barnabas Weir's hut. He has paid his rent into it for thirty years and never had a receipt. She has put every coin of it under the low end of his hut, so that his table stands straight; she wears the hut on her head, and when she turns over at night she does not spill his tea.
// The idea in five words: she holds his table level. Whatever she does, the hut stands as if it were built on rock, and one hand is always at it.
// What shelters: the light that falls out of his window. There, nothing is ever spilt. What a finger can touch: the rent. Whoever takes a coin away tips the table, and she needs both her hands.
// What becomes of the place: the moss roof comes in, and the water with the stars in it; and then she takes the house off her head and into her arms.
import { M, T, TAU, rnd, clamp, ease } from './play.js';
import { huge, Seated, K, S, C } from './huge.js';
import { ground } from '../../world/lair.js';
import { kit, mood } from '../quickkit.js';
import { acts, foes, voices } from '../quick.js';
import { B } from '../../render/fx.js';
const hyp = Math.hypot, MOTHER = 'lair_mire', RENT = 'lair_mire_rent', BANK = 'lair_mire_bank', CUP = 'lair_mire_cup', EDGE = 'lair_mire_shore', PEAT = [.13, .085, .055], WET = [.050, .036, .024], GOLD = [2.2, 1.45, .40], LAP = [0, -.95, 2.35], SIT = [0, 10.0], SHORE = 5.7;

// ------------------------------------------------------------------------------------------------ how she moves
const UNDER = { root: [0, -3.42, 0], head: [6, 0, 0] };
const CLIPS = {
  sunk: K([[0, UNDER], [2, { ...UNDER, root: [0, -3.44, 0] }], [4, UNDER]], { full: true, loop: true }),
  // first the hut trembles. Then one sees that it stands on somebody
  rise: K([[0, UNDER], [.35, { ...UNDER, hut: [2, 0, 3] }], [.55, { ...UNDER, hut: [-2, 0, -3] }], [.75, { ...UNDER, root: [0, -3.2, 0], hut: [1, 0, 2] }], [1.5, { root: [0, -1.75, 0], head: [26, 0, 0], chest: [10, 0, 0] }], [2.2, { root: [0, -.2, 0], head: [14, 0, 0], chest: [6, 0, 0], armL: [0, 0, 16], armR: [0, 0, -16] }], [2.7, { root: [0, .10, 0], head: [-10, 0, 0], chest: [-5, 0, 0] }, 'o'], [3.3, {}]], { full: true, ev: [[1.0, 'thud'], [2.1, 'thud']] }),
  atk: K([[0, {}], [.42, { chest: [-8, 22, 4], spine: [0, 10, 0], armL: [-30, 20, 40], foreL: [-30, 0, 0], head: [0, -14, 0], jaw: 12 }, 'o'], [.60, { chest: [12, -26, -4], spine: [6, -12, 0], armL: [40, -50, 10], head: [8, 18, 0], jaw: 20 }, 'i'], [.80, { chest: [10, -22, 0], armL: [30, -40, 6] }], [1.3, {}]], { ev: [[.55, 'whoosh'], [.60, 'hit']] }),
  wipes: K([[0, {}], [.5, { chest: [16, 20, 0], spine: [8, 8, 0], head: [-6, -10, 0], jaw: 10 }, 'o'], [1.2, { chest: [20, 26, 0], spine: [10, 12, 0], head: [-8, -12, 0], jaw: 16 }], [1.95, { chest: [20, -30, 0], spine: [10, -12, 0], head: [-8, 16, 0], jaw: 22 }], [2.5, {}]], { ev: [[1.3, 'whoosh']] }),
  leans: K([[0, {}], [.35, { chest: [14, 0, 0], spine: [10, 0, 0], head: [6, 0, 0] }, 'o'], [3.0, { chest: [18, 0, 0], spine: [12, 0, 0], head: [8, 0, 0] }], [3.5, {}]]),
  shakes: K([[0, {}], [.35, { root: [0, -.2, 0], chest: [10, 0, 0], head: [10, 0, 0] }, 'o'], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [.55 + i * .13, { root: [(i % 2 ? .10 : -.10), .1, 0], chest: [-4, i % 2 ? 11 : -11, i % 2 ? 6 : -6], head: [-6, i % 2 ? -9 : 9, 0], jaw: 18 }]), [1.9, {}]], { ev: [[.80, 'cast'], [.9, 'thud'], [1.3, 'thud']] }),
  // she turns over. What stands on her does not
  turns: K([[0, {}], [.8, { root: [0, -.35, 0], chest: [-8, 0, 0], head: [-6, 0, 0], jaw: 20, armL: [0, 0, 20], armR: [0, 0, -20] }, 'o'], [2.1, { root: [0, -.65, 0], chest: [8, -18, 0], spine: [4, -10, 0], head: [10, 0, 0], armL: [0, 0, 34], armR: [0, 0, -34], lidL: 40, lidR: 40 }], [2.4, { root: [0, -.8, 0], chest: [4, 10, 8], armL: [-10, 0, 62], armR: [10, 0, -62], lidL: 60, lidR: 60 }, 'i'], [3.3, { root: [0, -.8, 0], chest: [4, 10, -8], armL: [-10, 0, 62], armR: [10, 0, -62], lidL: 60, lidR: 60 }], [3.8, { root: [0, .1, 0], chest: [-6, 0, 0], armL: [0, 0, 14], armR: [0, 0, -14] }, 'o'], [4.3, {}]], { ev: [[2.4, 'whoosh'], [2.6, 'thud'], [3.2, 'thud']] }),
  // his table!
  oh: K([[0, {}], [.18, { root: [0, -.25, 0], chest: [-14, 0, 6], head: [-14, 0, 0], jaw: 34, hut: [4, 0, 17] }, 'o'], [.6, { root: [.10, -.1, 0], chest: [-8, 0, 3], head: [-10, 0, 0], jaw: 30, hut: [-3, 0, -13] }], [1.0, { root: [-.08, -.12, 0], chest: [-8, 0, -3], head: [-10, 0, 0], jaw: 26, hut: [2, 0, 10] }], [1.5, { root: [.05, -.1, 0], chest: [-6, 0, 2], head: [-10, 0, 0], jaw: 20, hut: [-2, 0, -7] }], [2.2, { root: [-.03, -.1, 0], chest: [-6, 0, -1], head: [-8, 0, 0], jaw: 16, hut: [1, 0, 4] }], [3.0, { chest: [-5, 0, 0], head: [-8, 0, 0], jaw: 10, hut: [0, 0, -2] }], [4.0, { chest: [-3, 0, 0], head: [-6, 0, 0] }], [4.5, {}]]),
  rugs: K([[0, {}], [.7, { root: [0, -.5, .1], chest: [30, 0, 0], spine: [16, 0, 0], head: [-14, 0, 0], jaw: 8 }, 'o'], [1.05, { root: [0, -.55, .1], chest: [32, 0, 0], spine: [16, 0, 0], head: [-14, 0, 0], jaw: 14 }], [1.35, { root: [0, .25, -.1], chest: [-16, 0, 0], spine: [-8, 0, 0], head: [-6, 0, 0], jaw: 30 }, 'i'], [1.9, { chest: [-8, 0, 0], head: [-4, 0, 0] }], [2.6, {}]], { ev: [[1.2, 'whoosh'], [1.35, 'cast']] }),
  rocks: K([[0, {}], [.9, { root: [0, -.3, 0], chest: [12, 0, 9], spine: [6, 0, 5], head: [14, 0, 8], lidL: 34, lidR: 34 }], [1.9, { root: [0, -.3, 0], chest: [12, 0, -9], spine: [6, 0, -5], head: [14, 0, -8], lidL: 34, lidR: 34 }], [2.9, { root: [0, -.3, 0], chest: [12, 0, 9], spine: [6, 0, 5], head: [14, 0, 8], lidL: 34, lidR: 34 }], [3.6, {}]]),
  over: K([[0, {}], [1.2, { chest: [6, 10, -16], spine: [0, 6, -10], head: [0, 0, 12], jaw: 8 }, 'o'], [1.8, { chest: [8, 12, -22], spine: [0, 8, -14], head: [0, 0, 16], jaw: 12 }], [2.05, { root: [.9, -1.0, .6], chest: [44, 26, -30], spine: [20, 14, -16], head: [-22, -10, 14], jaw: 28 }, 'i'], [2.7, { root: [.9, -1.0, .6], chest: [42, 26, -28], spine: [20, 14, -16], head: [-18, -10, 14], jaw: 14 }], [3.5, {}]], { ev: [[1.95, 'whoosh'], [2.05, 'thud']] }),
  hurt: K([[0, {}], [.09, { chest: [-5, 3, 3], head: [-7, 0, 5], jaw: 10 }], [.36, {}]], { add: true }),
  takes: K([[0, {}], [.8, { chest: [-8, 0, 0], head: [-12, 0, 0], jaw: 12 }], [1.9, { root: [0, -.2, 0], chest: [6, 0, 0], head: [12, 0, 0] }], [2.6, { root: [0, -.25, 0], chest: [10, 0, 0], spine: [4, 0, 0], head: [18, 0, 6], lidL: 24, lidR: 24 }], [3.4, {}]]),
  // she sets it down, and looks along the edge of it, as one does
  sets: K([[0, {}], [.5, { chest: [-10, 0, 4], head: [-16, 0, 8], jaw: 26 }, 'o'], [1.4, { root: [0, -.5, .2], chest: [26, 0, 0], spine: [14, 0, 0], head: [4, 0, 0], jaw: 10 }], [2.6, { root: [0, -.8, .3], chest: [36, 0, 0], spine: [20, 0, 0], head: [-10, 0, 14], jaw: 6 }], [4.4, { root: [0, -.8, .3], chest: [36, 2, 0], spine: [20, 0, 0], head: [-8, 4, 18], jaw: 4 }], [5.2, { root: [0, -1.4, .2], chest: [30, 0, 0], spine: [16, 0, 0], head: [6, 0, 6], lidL: 40, lidR: 40 }], [6.8, { root: [0, -4.6, 0], chest: [20, 0, 0], head: [12, 0, 0], lidL: 70, lidR: 70 }, 'i'], [7, { root: [0, -5.2, 0], chest: [20, 0, 0], head: [12, 0, 0], lidL: 70, lidR: 70 }]], { full: true, hold: true }),
  die: K([[0, {}], [1, { root: [0, -3, 0], chest: [20, 0, 0] }]], { hold: true }),
};
const live = (b, dt, st, w) => {
  const a = b.air, up = clamp(1 + b.v('root', 1) / 2); b.spun = b.spun || 0; b.lap = b.lap || 0; b.l1 = (b.l1 ?? b.lap) + (b.lap - (b.l1 ?? b.lap)) * (1 - Math.exp(-2.6 * dt)); b.k1 = (b.k1 || 0) + ((b.still9 ? 1 : 0) - (b.k1 || 0)) * (1 - Math.exp(-9 * dt)); void up;
  b.add('root', 0, (.045 * S(a) + 1.15 * b.l1 * (b.still9 ? 0 : 1)) * w, 0); b.add('chest', (-7 * (1 - b.l1) - 1.6 * S(a - .4)) * w, 0, .8 * S(a * .37) * w); b.add('head', (-17 * (1 - b.l1) + 6 * b.l1 + 1.4 * S(a - .9)) * w, b.look * .42, 1.6 * S(a * .43 + 1) * w); b.add('neck', 0, b.look * .30, 0); b.add('armL', 2 * S(a - .3) * w, 0, 1.5 * S(a) * w); b.add('armR', 2 * S(a - .3) * w, 0, -1.5 * S(a) * w); for (const q of 'LR') { b.add('eye' + q, 6, b.look * .25, 0); b.add('lid' + q, (b.t * .21 + .3) % 1 < .03 ? 70 : 0); b.add('grip' + q, .12 + .05 * S(a * .7 + (q === 'L' ? 0 : 2))); }
  b.add('hips', 0, b.spun, 0);
};
/** The hut: level, whatever happens under it. On her head; while she turns over, where it was; in her lap; or on the floor (b.down: { x, y, z, w }). */
const hut = (b, i) => {
  const p = i * 3, wp = b.wp, l = ease(clamp(b.l1)), k = b.k1 || 0, y0 = b.v('root', 1); let x = wp[p] + (b.rw[p] - wp[p]) * k, y = wp[p + 1] + (b.rw[p + 1] + y0 * .8 - wp[p + 1]) * k, z = wp[p + 2] + (b.rw[p + 2] - wp[p + 2]) * k; const arc = 4 * l * (1 - l); z -= .95 * (1 - l) * (1 - k * .5); y += .06; x += (LAP[0] - x) * l; y += (LAP[1] + .3 + y0 * .5 - y) * l + arc * .5; z += (LAP[2] - z) * l + arc * .9;
  const d = b.down; if (d) { const q = b.here(d.x, d.y, d.z), u = d.w; x += (q[0] - x) * u; y += (q[1] - y) * u + 4 * u * (1 - u) * .5; z += (q[2] - z) * u; } b.pin(i, x, y, z); b.level(i, b.v('hut', 0), 0, b.v('hut', 2));
};
const HAIR = ['L', 'R'].map((q) => ({ bones: [1, 2, 3].map((n) => `hair${n}${q}`), stiff: 5, grav: 1.6, drag: 2.6, max: 78, wind: .2 }));
const MOVES = huge(MOTHER, { breath: 1.1, chains: HAIR, clips: CLIPS, live, born: (b) => { b.free.hut = hut; } });
export const DEEDS = acts({
  lm_rain: { shape: 'rain', clip: 'shakes', of: 'mud', n: 9, R: 6.5, r: 1.55, gap: .15, how: 'strew', tell: 1.0, dmg: .85, slow: 30, edge: [2.3, .9, .3] },
  lm_star: { shape: 'rain', clip: 'takes', of: 'stars', n: 8, R: 6, r: 1.5, gap: .24, how: 'ring', tell: 1.35, dmg: .95, plain: true, c: [2.6, 1.9, .5], edge: [2.4, 1.6, .35] },
});
export const FOES = foes({ [MOTHER]: { name: 'The Mire Mother', title: 'She has all his rent', role: 'guardian', acts: ['lm_rain', 'lm_star'], clips: { lm_rain: 'shakes', lm_star: 'takes' }, tall: 1.62, r: 3.2, pace: 0, life: 1, stands: 17, blood: .7, rooted: true, voice: 'lair_mire', hits: [{ clip: 'atk', range: [-6, 2.4], cd: 4.2, hit: { arc: 150, r: 2.6, knock: 7 } }] } }, DEEDS);

// ------------------------------------------------------------------------------------------------ what she does
export class MireMother extends Seated {
  static NEEDS = [RENT, BANK, CUP, EDGE]; static VAST = [1, 1.4, 2.8]; static STAIN = .36; static SEAT = SIT; static SLEEPS = 'sunk'; static ROW = { tall: 1.62 }; static UP = 3.7; static SAID = 2.5; static EYE = [1.16, 1.20, 1.16]; static LEAN = .46; static TILT = .62; static LIP = [1.6, 6.4]; static EDGE = [2.5, .95, .28]; static DUST = [.16, .115, .075]; static OUT = [0, -5];
  static SONG = [
    [['wipe', 1.0], ['steps', 1.0], ['rain', .9], ['cups', 1.2], ['steps', .9], ['wipe', 1.0]],
    [['rug', 1.0], ['stars', .8], ['wipe', .8], ['cups', 1.1], ['steps', .8], ['stars', .8]],
    [['there', .9], ['lean', 1.0], ['rug', .8], ['cups', 1.0], ['lean', .8], ['rain', .7]],
  ];
  static SAYS = { up: 'Is it rent day already?', wipe: 'Wipe your feet.', steps: 'Who\'s stomping about up there?', rain: 'It\'s only rain, love.', cups: 'Hold on to your cups!', rug: 'Let me shake this rug out.', stars: 'Here come the stars. Late again.', there: 'There, there. Back and forth we go.', lean: 'I\'ll just lean across, dear.', spill: 'Oh, mind his table!', cup: 'That\'s his cup! Give it here!', turn1: 'Now you\'ve let the rain in!', turn2: 'Leave his house alone!' };
  static GIFT = { slot: 'ring', name: 'Never a Receipt', tale: 'A coin, bent into a ring. There is a mark in it, as of a very large thumb. It is the receipt.' };
  begin() {
    super.begin(); const L = this.L, p = this.sit = L.place(...SIT); this.pond = this.water(p.x, p.z, 5.3, { y: .07 }); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .3; this.prop(EDGE, p.x + S(a) * 5.35, p.z + C(a) * 5.35, { yaw: a, stays: 1 }); } this.heaps = [[-10.4, 1.2], [10.4, 1.2], [-7.6, -7.4], [7.6, -7.4]].map(([u, v]) => { const q = L.place(u, v); return { ...q, p: this.prop(RENT, q.x, q.z, { yaw: rnd(0, TAU), s: 1.05, stays: 1 }) }; }); this.window = this.lamp({ x: p.x, z: p.z, y: 5, c: [1, .66, .28], p: 26, r: 11, flick: .08, stays: 1 }); this.side = 1; this.breath = 0;
  }
  fight() { this.rents(); }
  rests(q, R) { if (this.mode === 'way' || this.mode === 'up' && this.wait > .7 || R.still9 || this.mode === 'end') return null; const both = this.k === 2 || this.grab, o = q === 'L' ? 'R' : 'L'; if (!both && !this.want[o] && q === 'L') return null; const s = q === 'L' ? 1 : -1, p = R.there('hut', this.k === 2 ? [s * 1.42, .55, .15] : [s * 1.30, .06, .55]); return { x: p[0], y: p[1], z: p[2], w: 1, k: 7, palm: 'in', bend: this.k === 2 ? [s * .9, -.5, -.3] : [s * .9, .1, -.2] }; }
  live(dt, R) {
    this.keepOff(this.sit.x, this.sit.z, SHORE + .25); this.pond.tick(dt); this.moat?.tick(dt); const b = this.f && this.mode !== 'way' ? this.f.body : this.sleeper, G = this.G; if (!b) return; const w = b.at('lamp', G.va); this.window.x = w.x + .7; this.window.z = w.z + .7; this.window.y = Math.max(.9, w.y); R.lap = this.k === 2 ? 1 : 0;
    // the chimney smokes. It always goes straight up
    if ((this.smoke = (this.smoke || 0) - dt) < 0) { this.smoke = .16; const s = b.at('smoke', G.va); G.fx.p.one({ x: s.x, y: s.y, z: s.z, vx: 0, vz: 0, vy: 1.1, s: .22, s1: .8, c: [.34, .32, .29], a: .5, life: 1.9, t: 1 + (Math.random() * 3 | 0), add: 0, d: .2 }); }
    // rings in the water about her, as long as she breathes
    if ((this.breath -= dt) < 0) { this.breath = 1.5; G.fx.m.add({ type: M.ring, x: this.sit.x, z: this.sit.z, r: 3, grow: 1.6, y: .12, c: [.20, .17, .12], a: .5, life: 1.8, fin: .3 }); }
    if (this.k > 0 && this.mode !== 'end') this.twinkle(dt);
  }
  /** Stars in the water, a little later than in the sky. */
  twinkle(dt) { if ((this.tw = (this.tw || 0) - dt) > 0) return; this.tw = .11; const L = this.L, a = rnd(0, TAU), r = rnd(12.6, 15.4); this.G.fx.m.add({ type: M.star, x: L.x + S(a) * r, z: L.z + C(a) * r, r: rnd(.14, .34), y: .16, c: GOLD, a: .9, life: rnd(1.4, 2.6), fin: .4, fout: .5 }); }
  /** Under his life bar and his line, not behind them: on an upright phone everything lies a little lower. */
  gaze(st) { if (this.mode === 'way' || this.mode === 'end' || st.C.aspect > 1) return; const k = 1.9 * Math.SQRT1_2; st.aim.x -= k; st.aim.z -= k; }
  mud(x, z, r = 2, n = 20) { const G = this.G; G.fx.p.burst(x, .2, z, { n, up: 3, v: [2, 7], r: [0, r * .6], s: [.07, .22], c: WET, life: [.5, 1.1], t: T.gob, add: 0, lit: 1, g: 13, land: 2 }); G.sound('squelch', x, z, .8, .7); }
  far(x, z) { return hyp(x - this.sit.x, z - this.sit.z); }
  /** A place she can reach, and nobody stands in the pond. */
  near(x, z, a = 6.2, b = 13) { const p = this.sit, d = this.far(x, z) || 1, k = clamp(d, a, b) / d; return this.inside(p.x + (x - p.x) * k, p.z + (z - p.z) * k, 1.2); }

  // ---- the rent
  rents() { for (const h of this.heaps) { if (h.press || h.gone) continue; h.press = this.press({ x: h.x, z: h.z, r: 1.75, y: 1.6, id: 'the rent', rest: 60, c: [2, 1.35, .45], want: () => this.k < 2 && !this.haven && this.mode === 'fight' && !this.busy9, on: () => this.takes(h) }); h.press.cool = 7; } }
  takes(h) { const G = this.G; if (this.k > 1 || this.busy9) return; for (const o of this.heaps) if (o.press) o.press.cool = Math.max(o.press.cool, 24); G.sound('coin', h.x, h.z, 1); G.fx.p.burst(h.x, 1.6, h.z, { n: 16, up: 3, v: [1, 4], s: [.10, .16], c: [1.3, .85, .28], life: [.6, 1.2], t: T.coin, add: 0, lit: 1, g: 11, land: 3, spin: 9 }); this.stop(); G.dangers.length = 0; this.mode = 'fight'; this.play('spill', .8); }
  *spill(f) {
    const { G } = this, R = this.rig; this.busy9 = this.grab = true; R.still9 = 0; this.clip('oh', { fade: .06 }); G.sound('creak', f.x, f.z, 1); f.hexes.amp = { a: 45, t: 4.4 }; G.stage.quake(.2, f.x, f.z); yield .32; this.also(this.cupFalls()); yield 4.0; this.busy9 = this.grab = false;
  }
  *cupFalls() { const { G, L } = this, a = this.f.body.at('lamp', G.va).clone(), q = L.place(rnd(-3, 3), 1.6), c = this.prop(CUP, a.x, a.z, { y: a.y, s: 1.5, stays: 1 }); let t = 0; yield (dt) => { t += dt; const u = Math.min(1, t / .8); c.x = a.x + (q.x - a.x) * u; c.z = a.z + (q.z - a.z) * u; c.y = a.y * (1 - u * u) + 1.2 * 4 * u * (1 - u) * .3; c.rx = u * 9; c.rz = u * 5; if (u >= 1) { c.y = 0; c.rx = 0; c.rz = 0; } c.set(); return u >= 1; }; G.sound('brk_clay', q.x, q.z, .7, 1.3); G.fx.p.burst(q.x, .2, q.z, { n: 14, up: 2, v: [1, 3], s: [.05, .12], c: [.30, .17, .07], life: [.4, .8], t: T.drop, add: 0, lit: 1, g: 12 }); this.dropped = c; if (this.k > 1) this.cupLies(); else this.G.after(9, () => { if (this.dropped === c && this.k < 2) { this.drop(c); this.dropped = null; } }); }
  /** Later, with her arms full: whoever puts his cup straight has her thanks, and her attention. */
  cupLies() { const c = this.dropped; if (!c || this.cupPress) return; this.cupPress = this.press({ x: c.x, z: c.z, r: 1.6, y: .8, id: 'his cup', c: [2, 1.35, .45], want: () => !this.haven && this.mode === 'fight', on: () => { this.cupPress = null; this.dropped = null; this.stop(); this.G.dangers.length = 0; this.mode = 'fight'; this.held = c; this.play('cup', .8); } }); this.cupPress.cool = 4; }
  *cup(f) { const c = this.held, { G } = this; f.hexes.amp = { a: 45, t: 4.2 }; this.clip('rocks', { fade: .3 }); let t = 0; const a = { x: c.x, z: c.z }; yield (dt) => { t += dt; const u = ease(clamp(t / 1.3)), w = f.body.at('lamp', G.va); c.x = a.x + (w.x - a.x) * u; c.z = a.z + (w.z - a.z) * u; c.y = (w.y - .3) * u + 2 * 4 * u * (1 - u) * .5; c.set(); return u >= 1; }; this.drop(c); G.sound('cup', f.x, f.z, .6); yield 2.6; this.also(this.later(24)); }
  *later(n) { yield n; if (this.k === 2 && this.mode === 'fight' && !this.dropped) yield* this.cupFalls(); }

  // ---- wipe your feet
  *wipe(f, h) {
    const n = this.k ? 2 : 1, P = this.sit, w = 1.7; for (let i = 0; i < n; i++) {
      const R = clamp(this.far(h.x + (h.vx || 0) * .3, h.z + (h.vz || 0) * .3), 6.0, 12.5), s = (this.side = -this.side), q = s > 0 ? 'L' : 'R', y = Math.PI / 4, A = 1.12, at = (a) => ({ x: P.x + S(y + a) * R, z: P.z + C(y + a) * R }), t0 = i ? 1.0 : 1.2, go = .72, N = 6; for (let j = 0; j < N; j++) { const a = at(s * A * (1 - 2 * j / N)), b = at(s * A * (1 - 2 * (j + 1) / N)); this.lane(a.x, a.z, b.x, b.z, w, t0 + go * (j + .5) / N); }
      const a = at(s * A), id = this.clip(s > 0 ? 'wipes' : '~wipes', { speed: 1.2 / t0 }); void id; if (s < 0) f.body.rig.play('~wipes', { fade: .14, speed: 1.2 / t0 }); yield* this.goes(q, { x: a.x, y: .5, z: a.z }, t0, { arch: 1.4, palm: 'down', dir: null }); const once = new Set(); let t = 0, e = 0; const g = this.want[q];
      yield (dt) => { t += dt; const u = Math.min(1, t / go), b = s * A * (1 - 2 * ease(u)), p = at(b); g.x = p.x; g.z = p.z; g.y = .42; this.hit(p.x, p.z, w - .3, 1.1, { once, knock: 10 }); if ((e -= dt) < 0) { e = .05; this.dust(p.x, p.z, 1.6, 6, PEAT, 1.4); this.mud(p.x, p.z, 1, 5); this.G.stage.quake(.10, p.x, p.z); } return u >= 1; }; this.want[q] = null; yield .25;
    }
  }
  // ---- somebody is walking about
  *steps(f, h) {
    const n = [3, 4, 3][this.k]; for (let i = 0; i < n; i++) { const p = this.near(h.x + (h.vx || 0) * .35, h.z + (h.vz || 0) * .35), q = i % 2 ? 'R' : 'L', end = i === n - 1; this.clip('leans', { speed: 1.4, fade: .2 }); if (end) { const o = q === 'L' ? 'R' : 'L', d = this.L.place(...SIT), a = Math.atan2(p.x - d.x, p.z - d.z), s = q === 'L' ? 1 : -1; this.round(p.x, p.z, 3.5, 1.15); this.also(this.goes(o, { x: p.x - C(a) * 1.1 * s, y: 5, z: p.z + S(a) * 1.1 * s }, .95, { how: 'o' })); yield* this.goes(q, { x: p.x + C(a) * 1.1 * s, y: 5, z: p.z - S(a) * 1.1 * s }, .97, { how: 'o' }); this.also(this.goes(o, { x: this.want[o].x, y: .3, z: this.want[o].z }, .18, { how: 'i' })); yield* this.goes(q, { x: this.want[q].x, y: .3, z: this.want[q].z }, .18, { how: 'i' }); this.thump(p.x, p.z, 3.5, 1.3); this.mud(p.x, p.z, 3, 26); this.hit(p.x, p.z, 3.5, 1.35, { knock: 11, stun: .5 }); yield .55; } else { yield* this.slam(q, p.x, p.z, 2.45, .95 - .05 * this.k, 1, { knock: 7 }); this.mud(p.x, p.z, 2, 14); yield .12; this.want[q === 'L' ? 'R' : 'L'] = null; } } this.want.L = this.want.R = null; yield .3;
  }
  // ---- it is only rain
  *rain() { const t = this.act('lm_rain', 'shakes'); yield t + 1.7; }
  *stars() { this.clip('takes', { speed: 1.1 }); const t = this.act('lm_star'); yield t + 2.4; }
  // ---- she turns over. Whoever stands in the light of his window is not spilt
  *cups(f, h) {
    const { G, L } = this, R = this.rig, W = 2.35, o = [[-5.6, -1.4], [5.6, -1.4], [0, -4.6], [-4.4, -6.2], [4.4, -6.2]].map(([u, v]) => L.place(u, v)).map((p) => ({ ...p, d: hyp(p.x - h.x, p.z - h.z) })).filter((p) => p.d > 2.5 && p.d < 9.5), p = o[(Math.random() * o.length) | 0] || L.place(0, -4), r = 2.25;
    this.clip('turns'); this.round(L.x, L.z, L.across / 2, W, { a: .26, c: [1.0, .50, .22] }); this.shade(p.x, p.z, r, W + 1.4, [2.2, 1.45, .5]); this.haven = { x: p.x, z: p.z, r: r * .8, stay: true }; const lamp = this.lamp({ x: p.x, z: p.z, y: 1.6, c: [1, .66, .28], p: 24, r: 6.5, flick: .05, halo: .1 }), w = f.body.at('lamp', G.va).clone(); for (const s of [-1, 1]) G.fx.b.add({ type: B.beam, a: [w.x, w.y, w.z], b: [p.x + s * .9 * Math.SQRT1_2, .1, p.z - s * .9 * Math.SQRT1_2], w: .5, w2: 1.3, c: [.55, .36, .13], k: .5, life: W + 1.2 }); G.sound('creak', f.x, f.z, .8, .6); yield W;
    this.want.L = this.want.R = null; R.still9 = 1; G.sound('gust', f.x, f.z, 1, .6); G.stage.quake(.6, f.x, f.z); let t = 0, e = 0; const once = new Set(); yield (dt) => { t += dt; const u = Math.min(1, t / 1.05); R.spun = 360 * ease(u) * this.side; const d = 4 + u * 24; if ((e -= dt) < 0) { e = .07; G.stage.quake(.22, h.x, h.z); for (let i = 0; i < 9; i++) { const a = Math.PI / 4 + rnd(-1.5, 1.5), x = this.sit.x + S(a) * d, z = this.sit.z + C(a) * d; if (L.inside(x, z) > .5 && hyp(x - p.x, z - p.z) > r + .3) this.mud(x, z, 1.6, 6); } G.fx.m.add({ type: M.ring, x: this.sit.x, z: this.sit.z, r: d + 1, y: .1, c: PEAT, a: .9, life: .35, fin: .02 }); } for (const o2 of [h, ...G.allies]) if (!o2.dead && !once.has(o2) && this.far(o2.x, o2.z) < d) { once.add(o2); if (hyp(o2.x - p.x, o2.z - p.z) > r + .15) { G.hurt(o2, this.H(1.7, { knock: 9 }), o2.x - f.x, o2.z - f.z); G.afflict(o2, 'stun', 100, .5); } } return u >= 1; }; R.spun = 0; this.haven = null; this.drop(lamp); yield .25; R.still9 = 0; yield .7;
  }
  // ---- the rug is the floor
  *rug(f, h) {
    const { L, G } = this; this.clip('rugs'); const a = L.place(-2.6, 4.4), b = L.place(2.6, 4.4); this.also(this.goes('L', { x: b.x, y: .3, z: b.z }, .7, { arch: 1 })); this.also(this.goes('R', { x: a.x, y: .3, z: a.z }, .7, { arch: 1 })); const N = 6, wide = 1.62, t0 = 1.3, step = .30, u0 = clamp(L.uv(h.x, h.z)[0] + rnd(-4.5, 4.5), -7, 7), row = []; for (let i = 0; i < N; i++) { const v = 2.6 - i * wide * 1.9, gap = clamp(u0 + (i % 2 ? 1 : -1) * .8 * i * .5, -8, 8), t = t0 + i * step; row.push({ v, gap, t }); for (const [p, q] of [[-13.5, gap - 1.9], [gap + 1.9, 13.5]]) if (q - p > 1) { const x = L.place(p, v), z = L.place(q, v); this.lane(x.x, x.z, z.x, z.z, wide, t); } }
    yield 1.15; this.also(this.goes('L', { x: b.x, y: 5.4, z: b.z }, .3, { how: 'i' })); this.also(this.goes('R', { x: a.x, y: 5.4, z: a.z }, .3, { how: 'i' })); yield .15; G.sound('gust', f.x, f.z, 1, .7); const once = new Set(); for (const o of row) { for (let u = -12.5; u < 13; u += 1.6) if (Math.abs(u - o.gap) > 1.9) { const p = L.place(u, o.v); if (L.inside(p.x, p.z) > .5) { this.dust(p.x, p.z, 1.2, 4, PEAT, 2); if (Math.random() < .5) this.mud(p.x, p.z, 1, 5); } } G.stage.quake(.25, f.x, f.z); G.sound('slam', L.place(0, o.v).x, L.place(0, o.v).z, .5, 1.1); for (const [p, q] of [[-13.5, o.gap - 1.9], [o.gap + 1.9, 13.5]]) if (q - p > 1) { const x = L.place(p, o.v), z = L.place(q, o.v); this.hitLane(x.x, x.z, z.x, z.z, wide, 1.15, { once, knock: 6 }); } yield step; } this.want.L = this.want.R = null; yield .5;
  }
  // ---- there, there: near her, then not near her
  *there(f) { this.clip('rocks'); const P = this.sit, a = 8.4, n = 2; for (let i = 0; i < n; i++) { this.round(P.x, P.z, a, 1.0); yield 1.0; this.swell(P.x, P.z, 4, a); this.hit(P.x, P.z, a, 1.05, { knock: 5 }); this.round(P.x, P.z, 22, 1.15, { hole: a - .5 }); yield 1.15; this.swell(P.x, P.z, a, 20); this.hit(P.x, P.z, 22, 1.05, { hole: a - .5 }); } void f; yield .3; }
  swell(x, z, a, b) { const { G, L } = this; G.sound('slam', x, z, .7, .7); G.stage.quake(.3, x, z); for (let r = a; r < b; r += 2) for (let i = 0; i < 7; i++) { const q = Math.PI / 4 + (i - 3) * .42 + rnd(-.15, .15), X = x + S(q) * r, Z = z + C(q) * r; if (L.inside(X, Z) > .6) { this.dust(X, Z, 1.6, 3, PEAT, 1.6); if (i % 3 === 0) this.mud(X, Z, 1, 4); } } G.fx.m.add({ type: M.ring, x, z, r: a, grow: (b - a) * 1.4, c: PEAT, a: .9, life: .6, fin: .02 }); }
  // ---- she will only lean over: half of everything
  *lean(f, h) { const { L } = this, s = L.uv(h.x, h.z)[0] > 0 ? 1 : -1, W = 2.05, a = L.place(s * 7.6, 7), b = L.place(s * 7.6, -15); f.body.rig.play(s > 0 ? 'over' : '~over', { fade: .2 }); this.lane(a.x, a.z, b.x, b.z, 7.2, W); yield W; const o = L.place(s * 6, 2); this.thump(o.x, o.z, 5, 1.6); for (let i = 0; i < 16; i++) { const p = L.place(s * rnd(1.5, 13), rnd(-13, 6)); if (L.inside(p.x, p.z) > .6) { this.dust(p.x, p.z, 2, 5, PEAT, 1.8); this.mud(p.x, p.z, 1.4, 6); } } this.hitLane(a.x, a.z, b.x, b.z, 7.2, 1.6, { knock: 10, out: 1, stun: .5 }); yield 1.4; }

  // ------------------------------------------------------------------------------------------------ what becomes of the place
  /** The moss gives way over all their heads. What falls stays where it falls, the water comes in after it, and there are stars, some of them already in the water. */
  *turn1(f) {
    const { G, L } = this; this.clip('oh', { speed: .8, fade: .3 }); this.grab = true; yield .7; G.sound('thunder', L.x, L.z, .8, .8); this.light(1.42, 1.15, 2.6); const E = L.edge.filter((e, i) => i % 11 === 4 && !e.door && this.far(e.x, e.z) > 8).map((e) => ({ x: e.x + S(e.in) * rnd(1.2, 2), z: e.z + C(e.in) * rnd(1.2, 2), d: rnd(0, 1.1), p: null, s: rnd(.62, .95), y: rnd(0, TAU) })); this.moat = this.water(L.x, L.z, L.across / 2 + 1.5, { hole: L.across / 2 - 3.5, y: -.12 }); let t = 0, e = 0;
    yield (dt) => { t += dt; for (const o of E) { const u = clamp((t - o.d) / .7); if (u <= 0) continue; if (!o.p) o.p = this.prop(BANK, o.x, o.z, { y: 14, s: o.s, yaw: o.y, rx: rnd(-.5, .5), stays: 1 }); if (o.done) continue; o.p.y = 14 * (1 - u * u) - .5 * u; o.p.set(); if (u >= 1) { o.done = 1; this.thump(o.x, o.z, 2.4, .8); this.mud(o.x, o.z, 2, 18); } } if ((e -= dt) < 0) { e = .1; for (let i = 0; i < 3; i++) G.fx.p.one({ x: G.hero.x + rnd(-9, 9), y: rnd(6, 9), z: G.hero.z + rnd(-9, 9), vx: 0, vz: 0, vy: rnd(-6, -3), s: rnd(.05, .16), c: PEAT, a: 1, life: 1.4, t: T.gob, add: 0, lit: 1, g: 6, land: 2 }); G.stage.quake(.14, L.x, L.z); } this.moat.y = -.12 + .22 * ease(clamp((t - 1) / 1.6)); return t > 2.9; }; this.close((x, z) => L.inside(x, z) < 3.4); this.grab = false; G.hero && this.rents(); yield .3;
  }
  /** Not his house. She takes it off her head, and holds it. Now there is only its lamp. */
  *turn2(f) { const { G } = this; for (const h of this.heaps) if (h.press) { this.unpress(h.press); h.press = null; } this.clip('takes'); this.light(.62, .74, 2.4); G.sound('creak', f.x, f.z, 1, .7); this.window.p = 34; yield 1.2; G.sound('moss', f.x, f.z, .8); yield 1.6; if (this.dropped) { this.drop(this.dropped); this.dropped = null; } this.also(this.later(5)); yield .3; }

  // ------------------------------------------------------------------------------------------------ and then she sets it down
  *ending(f) {
    const { G, L } = this, R = this.rig, h = G.hero; for (const o of [this.cupPress]) if (o) this.unpress(o); if (this.dropped) { this.drop(this.dropped); this.dropped = null; } R.spun = 0; R.still9 = 0; R.play('sets', { fade: .3, hold: true }); this.light(1.25, 1.12, 3); const q = L.place(0, 2.4), d = (R.down = { x: q.x, y: .02, z: q.z, w: 0 }); if (hyp(h.x - q.x, h.z - q.z) < 3.4) { const p = this.G.nav.free(...Object.values(L.place(0, -2.4)), 6); if (p) { h.x = p.x; h.z = p.z; } } let t = 0; const s = [1, -1].map((k) => ({ q: k > 0 ? 'L' : 'R', k }));
    yield (dt) => { t += dt; d.w = ease(clamp((t - .5) / 1.2)); for (const { q: n, k } of s) { const p = R.there('hut', [k * 1.40, .5, -.1]); this.want[n] = { x: p[0], y: p[1], z: p[2], w: 1, k: 9, palm: 'in', bend: [k * .9, .4, -.3] }; } return t > 1.75; }; this.thump(q.x, q.z, 3, .5); this.G.sound('creak', q.x, q.z, .8);
    // it is not level. She sees that at once, and puts something under the low end, and does not take the thumb away
    const low = L.place(-2.35, 2.1); this.want.L = null; this.also(this.goes('R', { x: low.x, y: .12, z: low.z }, .7, { palm: 'down' })); yield .7; R.play('sets', { fade: .2, hold: true, at: 2.6 }); G.sound('coin', low.x, low.z, 1); const c = this.prop(CUP, q.x, q.z, { y: 0, s: 1.5, stays: 1 }), e = L.place(2.6, .4); t = 0; yield (dt) => { t += dt; const u = clamp(t / .9), k = 1 - (1 - u) ** 2; const a = L.place(-.6, .4); c.x = a.x + (e.x - a.x) * k * .62; c.z = a.z + (e.z - a.z) * k * .62; c.y = .02; c.yaw = k * 2; c.set(); return u >= 1; }; G.hud?.above?.(f, 'He never spilt a drop.'); yield 1.9;
    // and then she goes, and everything she is made of comes up
    this.want.R = null; R.play('sets', { fade: .2, hold: true, at: 5.0 }); G.voice(f, 'die'); t = 0; let b = 0; yield (dt) => { t += dt; if ((b -= dt) < 0) { b = .12; const a = rnd(0, TAU), r = rnd(0, 4), x = this.sit.x + S(a) * r, z = this.sit.z + C(a) * r; this.mud(x, z, 1.4, 8); G.vfx.gore(x, .4, z, rnd(-1, 1), rnd(-1, 1), 1.2); } return t > 1.5; }; G.stage.quake(.7, f.x, f.z); G.vfx.boom(this.sit.x, this.sit.z, 5, 'blood', 2, 1); for (let i = 0; i < 9; i++) { const p = L.place(rnd(-8, 8), rnd(-3, 5)); this.splat(p.x, p.z, rnd(1.2, 2.6)); } for (let i = 0; i < 6; i++) G.gibs?.meat?.(this.sit.x + rnd(-2, 2), 1.4, this.sit.z + rnd(-2, 2), 4, rnd(-1, 1), rnd(-.2, 1), 1.4); const o = L.place(3.4, -2.6); this.leave(o.x, o.z, 1.8);
  }
}

// ------------------------------------------------------------------------------------------------ the hole
const hole = kit({
  name: 'lair_mire', country: 'open', floors: 'fen mud mycelium', across: [3.4, 3.8, 3.0], bright: 1.0, mote: '#c9b36a', inlay: 'edges .35', earth: 'patches .45', blood: 0,
  low: BANK, trees: 'p_roots', weeds: 'p_reed:2 p_tuft_a:3 p_tuft_b:2', small: 't_clay_jar', lamps: { floor: 't_candle_floor', stand: 't_skull_candles', as: 'LANTERN' },
  first: (o, A, W) => { W.put('p_roots', -2.4, 2.2, { solid: .7 }); W.lamp(2.4, 1.2); }, last: () => {},
  more: { lay: ground({ shape: 'round', across: 32, way: 12, up: -1.6, wild: .7, rise: [[3, 1.6], [8, 4.4], [18, 8]], front: .08, rim: { back: `${BANK}:4 p_roots`, front: 'p_tuft_a:2 p_reed', gap: 3.5, off: 1.5, sizes: [.95, 1.35], few: .8 } }), packs: [], throne: 3 },
});
export const land = {
  kit: hole, foes: FOES, only: MireMother, deeds: DEEDS, ...MOVES, voices: voices({ lair_mire: 'giant deep wet slow water breath' }),
  mood: mood({ hour: 'under', high: '#dcc894', shadow: '#33463f', low: '#40332a', mist: .22, dark: .15, wet: .6, from: 'left' }), air: { mirewarm: { n: 90, v: [.05, .16, .03], sway: .8, s: [.015, .045], how: 1, c: [1.0, .78, .32], a: .6, add: .6, high: 6 } }, brittle: {}, litter: 't_clay_jar:1',
};
