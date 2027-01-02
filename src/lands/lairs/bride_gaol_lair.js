// The Bride of the Sealed Gaol. A prison built for one; it was a very good idea, and it was hers. The doors are bolted on the inside. The key is between her teeth, so that nobody can get it out of her, and that is why she says so little.
// The idea in five words: every No is a blow. One No is one sleeve, two are two, and at three she turns round once herself.
// What shelters: the porter's box, when all of them look through their holes at once; later what she has stepped out of; at the end she herself: near her is the only place where nobody can see one.
// What a finger can touch: the bolt of a door that rattles. Whoever pushes it home is thanked. If nobody does, one of them gets in.
// What becomes of the place: she takes the frame out of her skirt and can suddenly dance; then all the holes go dark, and she turns round.
import { M, T, TAU, rnd, clamp, ease } from './play.js';
import { huge, Seated, K, S, C } from './huge.js';
import { ground } from '../../world/lair.js';
import { kit, mood } from '../quickkit.js';
import { foes, voices } from '../quick.js';
import { people } from '../../anim/quickfolk.js';
import { B } from '../../render/fx.js';
const hyp = Math.hypot, BRIDE = 'lair_bride', CAGE = 'lair_bride_cage', DOOR = 'lair_bride_door', WALL = 'lair_bride_wall', FRAME = 'lair_bride_frame', BOX = 'lair_bride_box', GIFTS = 'lair_bride_gifts', PLATE = 'lair_bride_plate', SUITOR = 'lair_suitor';
const VEIL = [1.9, 1.55, 1.85], COLD = [.7, 1.5, 2.1], ROSE = [2.2, .5, .75], STONE = [.16, .19, .23], ACROSS = 32, N = 13, SPAN = 194 * Math.PI / 180, RIM = ACROSS / 2 + .45;
/** The wall, from the left to the right: a piece of it, and every second piece is a door. u and v from the middle, and which way it looks. */
const PIECES = Array.from({ length: N }, (_, i) => { const a = -SPAN / 2 + (i + .5) * SPAN / N; return { a, u: S(a) * RIM, v: C(a) * RIM, door: i % 2 === 1 }; });

// ------------------------------------------------------------------------------------------------ how she moves
const NOD = { head: [16, 0, 0], neck: [8, 0, 0] };
const CLIPS = {
  sits: K([[0, { root: [0, -.10, 0], head: [22, 0, 0], neck: [10, 0, 0] }], [2.4, { root: [0, -.06, 0], head: [19, 0, 3], neck: [9, 0, 0] }], [4.8, { root: [0, -.10, 0], head: [22, 0, 0], neck: [10, 0, 0] }]], { full: true, loop: true }),
  // she has heard somebody come in, and does not look round
  rise: K([[0, { root: [0, -.10, 0], head: [22, 0, 0], neck: [10, 0, 0] }], [.7, { root: [0, -.10, 0], head: [22, 0, 0], neck: [10, 0, 0] }], [1.0, { root: [0, .02, 0], head: [-6, 0, 0], neck: [-6, 0, 0], chest: [-3, 0, 0] }, 'o'], [1.9, { head: [-4, 26, 6], neck: [0, 16, 0], chest: [-2, 8, 0] }], [2.6, { head: [-4, 26, 6], neck: [0, 16, 0], chest: [-2, 8, 0] }], [3.1, {}]], { full: true, ev: [[1.0, 'thud']] }),
  atk: K([[0, {}], [.45, { chest: [-6, -16, 0], armL: [0, -30, 60], head: [0, 10, 0] }, 'o'], [.62, { chest: [8, 30, 0], armL: [20, 40, 30], head: [4, -10, 0] }, 'i'], [1.2, {}]], { ev: [[.55, 'whoosh'], [.62, 'hit']] }),
  no: K([[0, {}], [.55, { chest: [-8, -14, 6], spine: [-4, -6, 3], armL: [-20, -20, 96], foreL: [-30, 0, 30], head: [-6, 12, 0] }, 'o'], [.85, { chest: [-9, -16, 6], spine: [-4, -7, 3], armL: [-24, -24, 104], foreL: [-34, 0, 34], head: [-8, -16, 0] }], [.98, { chest: [12, 22, -5], spine: [6, 10, -2], armL: [30, 30, 24], foreL: [-10, 0, 0], head: [6, 18, 0] }, 'i'], [1.3, { chest: [10, 18, -4], spine: [5, 8, -2], armL: [26, 24, 20], head: [4, -14, 0] }], [1.8, {}]], { ev: [[.92, 'whoosh'], [.98, 'cast']] }),
  stands: K([[0, {}], [.6, { chest: [4, 0, 0], ...NOD, armL: [0, 0, -4], armR: [0, 0, 4] }, 'o'], [2.4, { chest: [6, 0, 0], head: [22, 0, 0], neck: [10, 0, 0], armL: [0, 0, -4], armR: [0, 0, 4] }], [2.75, { chest: [-8, 0, 0], head: [-14, 0, 0], armL: [0, 0, 26], armR: [0, 0, -26] }, 'o'], [3.4, {}]]),
  spins: K([[0, {}], [.3, { chest: [-6, 0, 0], head: [-8, 0, 10], armL: [0, 0, 74], armR: [0, 0, -74] }, 'o'], [3, { chest: [-6, 0, 0], head: [-8, 0, 10], armL: [0, 0, 78], armR: [0, 0, -78] }]], { hold: true }),
  thanks: K([[0, {}], [.5, { chest: [14, 0, 0], spine: [8, 0, 0], ...NOD }, 'o'], [1.1, { chest: [16, 0, 0], spine: [9, 0, 0], head: [22, 0, 6], neck: [10, 0, 0] }], [2.6, { chest: [4, 0, 0], head: [8, 0, 0] }], [3.6, { chest: [3, 0, 0], head: [12, 0, -4] }], [4.1, {}]]),
  steps: K([[0, {}], [.7, { root: [0, .15, 0], chest: [-4, 0, 0], armL: [10, 0, -10], armR: [10, 0, 10], head: [20, 0, 0] }, 'o'], [1.2, { root: [0, .55, .1], chest: [-8, 0, 0], armL: [0, 0, 50], armR: [0, 0, -50], head: [4, 0, 0] }, 'o'], [1.6, { root: [0, -.12, 0], chest: [6, 0, 0], armL: [0, 0, 26], armR: [0, 0, -26] }, 'i'], [2.1, { chest: [-3, 0, 0], head: [-6, 0, 0] }], [2.8, {}]], { ev: [[1.6, 'thud']] }),
  gathers: K([[0, {}], [.8, { root: [0, -.1, 0], chest: [10, 0, 0], armL: [30, 40, -6], armR: [30, -40, 6], head: [10, 0, 0] }, 'o'], [2.0, { root: [0, -.14, 0], chest: [14, 0, 0], armL: [36, 50, -8], armR: [36, -50, 8], head: [14, 0, 0] }], [2.2, { root: [0, .1, 0], chest: [-12, 0, 0], armL: [0, 0, 92], armR: [0, 0, -92], head: [-12, 0, 0] }, 'i'], [2.7, { chest: [-8, 0, 0], armL: [0, 0, 70], armR: [0, 0, -70], head: [-8, 0, 0] }], [3.3, {}]], { ev: [[2.1, 'whoosh'], [2.2, 'cast']] }),
  hurt: K([[0, {}], [.09, { chest: [6, 3, 3], head: [8, 0, 5] }], [.36, {}]], { add: true }),
  // the key, and what she has to say when it is out
  tells: K([[0, {}], [.6, { chest: [6, 0, 0], head: [12, 0, 0] }], [1.1, { chest: [-4, 0, 0], head: [-10, 0, 0], jaw: 26 }, 'o'], [2.4, { head: [-4, 0, 6], jaw: 8 }], [2.7, { head: [-4, 0, 6], jaw: 16 }], [3.0, { head: [-4, 0, 4], jaw: 4 }], [4.4, { head: [2, -30, 0], neck: [0, -16, 0], jaw: 6 }], [4.7, { head: [2, 30, 0], neck: [0, 16, 0], jaw: 14 }], [5.2, { head: [2, 26, 0], neck: [0, 14, 0], jaw: 4 }], [6, { head: [6, 0, 0] }]], { hold: true }),
  last: K([[0, { head: [6, 0, 0] }], [.5, { root: [0, -.1, 0], chest: [8, 0, 0], head: [14, 0, 0] }, 'o'], [.72, { root: [0, .12, 0], chest: [-10, 0, 0], head: [-16, 0, 0], jaw: 34, armL: [0, 0, 80], armR: [0, 0, -80] }, 'i'], [1.3, { chest: [-6, 0, 0], head: [-8, 0, 0], jaw: 14, armL: [0, 0, 50], armR: [0, 0, -50] }], [2.4, { head: [14, 0, 4], neck: [6, 0, 0] }], [4, { head: [19, 0, 3], neck: [8, 0, 0] }]], { hold: true }),
  die: K([[0, {}], [1, { chest: [10, 0, 0], head: [20, 0, 0] }]], { hold: true }),
};
const live = (b, dt, st, w) => {
  const a = b.air; b.turned ??= 0; b.veil ??= 0; b.v1 = (b.v1 ?? 0) + (b.veil - (b.v1 ?? 0)) * (1 - Math.exp(-3.5 * dt)); b.sw = (b.sw || [0, 0]).map((v, i) => v + ((i ? b.vx : b.vz) - v) * (1 - Math.exp(-5 * dt)));
  b.add('root', 0, .03 * S(a) * w, 0); b.add('chest', -1.4 * S(a - .4) * w + b.sw[0] * 2.2, 0, .7 * S(a * .37) * w); b.add('head', 1.2 * S(a - .9) * w, b.look * .38, 1.4 * S(a * .43 + 1) * w); b.add('neck', 0, b.look * .3, 0); b.add('skA', clamp(-b.sw[0] * 2.4, -14, 14), 0, clamp(-b.sw[1] * 2.4, -14, 14)); b.add('skB', clamp(-b.sw[0] * 3, -18, 18) + 1.2 * S(a * .7) * w, 0, clamp(-b.sw[1] * 3, -18, 18)); b.add('cage', clamp(-b.sw[0] * 2.6, -14, 14) + .7 * S(a * 1.3) * w, 0, clamp(-b.sw[1] * 2.6, -14, 14));
  b.add('vf1', -172 * b.v1, 0, 0); b.add('vf2', -44 * b.v1, 0, 0); b.add('vf3', -26 * b.v1, 0, 0); for (const q of 'LR') { b.add('lid' + q, (b.t * .19 + .4) % 1 < .03 ? 70 : 0); b.add('eye' + q, 4, b.look * .2, 0); b.add('arm' + q, 0, 0, (q === 'L' ? 1 : -1) * 1.2 * S(a) * w); }
  b.add('hips', 0, b.spun || 0, 0);
};
const ROW = (n, k, o) => ({ bones: k.map((i) => n + i), ...o }), CHAINS = [ROW('vb', [1, 2, 3, 4], { stiff: 7, grav: 3.0, drag: 6, max: 44, wind: .3 }), ROW('vf', [2, 3], { stiff: 9, grav: 1.2, drag: 3, max: 40, wind: .4 }), ...['L', 'R'].map((q) => ({ bones: [1, 2, 3, 4].map((i) => `slv${i}${q}`), stiff: 4.5, grav: 1.6, drag: 2.4, max: 84, wind: .3 }))];
const MOVES = people({ [SUITOR]: { gait: 'march', idle: 'proud', R: 'key', L: 'bell', atk: 'bash', atk2: 'backhand', weight: 1, feel: 'loose', skirt: 1, die: 'back', rise: 'heave' } }, huge(BRIDE, { breath: .95, chains: CHAINS, clips: CLIPS, live, later: [] }));
export const FOES = foes({
  [BRIDE]: { name: 'The Bride of the Sealed Gaol', title: 'She has locked herself in', role: 'guardian', acts: [], tall: 1.14, r: 1.7, pace: 0, life: 1, stands: 16, blood: .8, rooted: true, voice: 'lair_bride', hits: [{ clip: 'atk', range: [-4, 2.2], cd: 4.6, hit: { arc: 150, r: 2.4, knock: 7 } }] },
  [SUITOR]: { name: 'Suitor', role: 'grunt', acts: [], life: .8, blow: .8, tall: 1, voice: 'lair_suitor' },
});

// ------------------------------------------------------------------------------------------------ what she does
export class SealedBride extends Seated {
  static NEEDS = [CAGE, DOOR, BOX, GIFTS, PLATE, SUITOR]; static SEAT = [0, 0]; static YAW = Math.PI * 1.25; static SLEEPS = 'sits'; static ROW = { tall: 1.14 }; static UP = 3.3; static SAID = 1.9; static EYE = [1.16, 1.16, 1.10]; static LEAN = .4; static TILT = .70; static EDGE = [2.0, .55, .85]; static DUST = [.20, .22, .26]; static VAST = [1, .7, 1.9]; static STAIN = .35; static LIP = [5.4, -.6]; static OUT = [-6, -5];
  static SONG = [
    [['no1', .7], ['no2', .8], ['eyes', 1.1], ['no1', .6], ['no3', 1.0], ['knock', .9]],
    [['dance', .8], ['no2', .6], ['eyes', 1.0], ['knock', .7], ['no3', .8]],
    [['closer', .8], ['no2', .5], ['knock', .6], ['dance', .7], ['closer', .8], ['no3', .7]],
  ];
  static SAYS = { up: 'No visitors.', no1: 'No.', no2: 'No, no.', no3: 'No, no, no.', eyes: 'They\'re watching.', knock: 'They\'re knocking again.', dance: 'Our dance. One, two, three.', closer: 'Closer.', thanks: 'Thank you.', turn1: 'Hold this.', turn2: 'You can look now.' };
  static GIFT = { slot: 'amulet', name: 'A Very Good Idea', tale: 'The key to a prison for one. It has teeth marks in it. It locks from the inside.' };
  begin() {
    super.begin(); const L = this.L, D45 = Math.PI / 4; this.doors = PIECES.filter((p) => p.door).map((p) => { const q = L.place(p.u, p.v), yaw = Math.atan2(L.x - q.x, L.z - q.z), hx = q.x - 1.02 * C(yaw), hz = q.z + 1.02 * S(yaw); return { ...q, u: p.u, v: p.v, yaw, open: 0, want: 0, shake: 0, p: this.prop(DOOR, hx, hz, { yaw, stays: 1 }), in: [S(yaw), C(yaw)] }; });
    this.boxes = [[-6.3, -.4], [6.5, 1.0]].map(([u, v]) => { const q = L.place(u, v), b = { ...q, p: this.prop(BOX, q.x, q.z, { yaw: D45, stays: 1 }) }; b.shut = this.close((x, z) => hyp(x - q.x, z - q.z) < 1.0); return b; }); this.holes = PIECES.flatMap((p) => p.door ? [[p.u, p.v, 2.1]] : [[p.u - .9 * C(p.a), p.v + .9 * S(p.a), 1.5], [p.u, p.v, 2.9], [p.u + .9 * C(p.a), p.v - .9 * S(p.a), 4.1]]).map(([u, v, y]) => { const q = L.place(u * .985, v * .985); return { x: q.x, y, z: q.z }; }); this.next9 = 9;
    this.chandelier = this.lamp({ x: L.x, z: L.z, y: 7, c: [1, .80, .92], p: 34, r: 15, flick: .05, halo: 0, stays: 1 });
  }
  halt() { super.halt(); this.near9 = false; const R = this.rig; if (R) { R.strings = {}; R.spun = 0; } if (this.f) this.f.body.rig.stop(.2); for (const d of this.doors) { if (d.press) { this.unpress(d.press); d.press = null; } d.want = 0; d.shake = 0; } }
  live(dt, R) {
    const { G, f } = this; for (const d of this.doors) { d.open += (d.want - d.open) * (1 - Math.exp(-14 * dt)); d.p.yaw = d.yaw - 1.9 * d.open; d.p.rz = d.shake ? S(this.t * 34 + d.u) * .018 * d.shake : 0; d.p.set(); if (d.shake && (d.k = (d.k || 0) - dt) < 0) { d.k = rnd(.28, .5); G.sound('crate', d.x, d.z, .5 * d.shake, 1.5); this.dust(d.x + d.in[0] * .6, d.z + d.in[1] * .6, .8, 4, STONE, .8); } }
    if (!f || this.mode === 'way') return; if (this.k > 0 || this.mode === 'end') R.SC.cage = .001;
    // she keeps her back to him. She always knows where he is
    if (this.mode === 'fight' && !this.busy9 || this.mode === 'turn' && this.k === 2 || this.mode === 'up') { const h = G.hero, a = Math.atan2(h.x - f.x, h.z - f.z) + (this.k === 2 ? 0 : Math.PI), d = Math.atan2(S(a - f.yaw), C(a - f.yaw)); f.yaw = f.want = f.yaw + d * (1 - Math.exp(-(this.k === 2 ? 4 : 2.4) * dt)); } f.lookAt = this.door9 || (this.k === 2 || this.mode === 'end' ? G.hero : null);
    if (this.mode === 'fight') this.rattle(dt);
  }
  aimed(h, t = .4) { return { x: h.x + (h.vx || 0) * t, z: h.z + (h.vz || 0) * t }; }
  slap(x, z, r = 1.6) { const G = this.G; G.sound('brk_cloth', x, z, 1, .8); G.sound('slam', x, z, .6, 1.2); G.stage.quake(.22, x, z); this.dust(x, z, r, 14, STONE, 1.5); }

  // ---- a door rattles
  rattle(dt) {
    const { G } = this; if (this.guest) { const d = this.guest; if ((d.left -= dt) > 0) return; this.guest = null; if (d.press) { this.unpress(d.press); d.press = null; } d.shake = 0; this.letIn(d, this.k === 1 ? 2 : 1); return; } if ((this.next9 -= dt) > 0 || this.haven) return;
    this.next9 = this.k === 2 ? 24 : 17; const d = this.doors[(Math.random() * this.doors.length) | 0]; this.guest = d; d.left = 8.5; d.shake = 1; G.sound('gate', d.x, d.z, .7, 1.3); const X = d.x + d.in[0] * 2.0, Z = d.z + d.in[1] * 2.0; d.press = this.press({ x: X, z: Z, r: 1.7, y: 1.2, id: 'a bolt', c: [2, 1.5, .6], want: () => !this.haven && this.guest === d, on: () => { d.press = null; this.bolted(d); } });
  }
  bolted(d) { const { G } = this; this.guest = null; d.shake = 0; G.sound('hit', d.x, d.z, .9, 1.4); G.sound('clank', d.x, d.z, 1); G.fx.p.burst(d.x + d.in[0] * .4, 1.25, d.z + d.in[1] * .4, { n: 12, dir: [d.in[0], .5, d.in[1]], cone: .7, v: [2, 6], s: [.03, .07], c: [2.4, 1.5, .6], life: [.2, .5], t: T.spark, g: 8 }); if (this.haven || this.mode !== 'fight') return; this.stop(); G.dangers.length = 0; this.play('thanks', .7); }
  *thanks(f) { this.G.audio?.field?.script(this.f, 'thanks'); if (this.k === 2) this.say('Thank you. No, really.'); f.hexes.amp = { a: 45, t: 4 }; this.clip('thanks'); yield 4; }
  letIn(d, n, end = false) { const { G } = this; d.want = 1; G.sound('gate', d.x, d.z, 1); G.sound('slam', d.x, d.z, .7); const L = []; if (!G.wardrobe.has(SUITOR)) return L; for (let i = 0; i < n; i++) { const p = G.nav.free(d.x + d.in[0] * (1.4 + i * 1.1) + rnd(-.5, .5), d.z + d.in[1] * (1.4 + i * 1.1) + rnd(-.5, .5), 4); if (!p) continue; const u = G.spawn(SUITOR, p.x, p.z, G.lvl, { asleep: false }); u.born = 0; u.yaw = u.want = d.yaw; L.push(u); } if (!end) G.after(1.4, () => { d.want = 0; }); return L; }

  // ---- no
  *whip(q, x, z, t, w, k = 1, o = {}) { this.G.audio?.field?.script(this.f, 'whip');
    const f = this.f, G = this.G, R = this.rig, B = [1, 2, 3, 4].map((n) => R.id[`slv${n}${q}`]), s = (R.strings['slv' + q] = { B, P: null, w: 0 }), dx = x - f.x, dz = z - f.z, d = hyp(dx, dz) || 1, a = dx / d, b = dz / d, l = clamp(d + 2.6, 7.5, 16), ex = f.x + a * l, ez = f.z + b * l, hand = () => { const p = R.there('fore' + q, [0, 0, 0]), e = R.there('slv1' + q); return [e[0], Math.max(1.4, e[1]), e[2], p]; };
    this.lane(f.x + a * 1.2, f.z + b * 1.2, ex, ez, w, t); let T0 = 0, hitAt = false; const lift = (j, u) => { const h = hand(), e = j / 4; return [h[0] - a * e * 3.4 * u + b * S(this.t * 5 + j) * .25 * e, h[1] + e * (5.2 - 2.2 * e) * u - (1 - u) * e * 2, h[2] - b * e * 3.4 * u - a * S(this.t * 5 + j) * .25 * e]; }, floor = (j) => { const h = hand(), e = [0, .26, .52, .78, 1][j]; return [h[0] + (ex - h[0]) * e, [h[1], h[1] * .42, .34, .24, .20][j], h[2] + (ez - h[2]) * e]; };
    yield (dt) => { T0 += dt; const up = ease(clamp(T0 / (t - .15))), c = clamp((T0 - (t - .15)) / .15), back = clamp((T0 - t - .26) / .34); s.w = T0 < t + .26 ? Math.min(1, T0 / .2) : 1 - back; s.P = [0, 1, 2, 3, 4].map((j) => { const p = lift(j, up), g = floor(j), e = clamp(c * (1.5 - j * .125)) ** 1.6; return p.map((v, i) => v + (g[i] - v) * e); }); if (T0 >= t && !hitAt) { hitAt = true; for (let i = 1; i < 5; i++) this.slap(f.x + a * l * i / 4, f.z + b * l * i / 4, w); this.hitLane(f.x, f.z, ex, ez, w - .15, k, { knock: 8, ...o }); G.fx.m.add({ type: M.slash, x: (f.x + ex) / 2, z: (f.z + ez) / 2, yaw: Math.atan2(a, b), w: w * 1.2, l: l / 2, c: VEIL, a: .8, life: .3 }); } if (back >= 1) { delete R.strings['slv' + q]; return true; } return false; };
  }
  arm(q, sp = 1) { const f = this.f; f.body.rig.play(q === 'L' ? 'no' : '~no', { fade: .12, speed: sp }); }
  *no1(f, h) { this.G.audio?.field?.script(this.f, 'no1'); this.busy9 = true; const q = Math.random() < .5 ? 'L' : 'R', p = this.aimed(h); this.arm(q); yield* this.whip(q, p.x, p.z, .98, 1.45, 1.15, { stun: .3 }); this.busy9 = false; }
  *no2(f, h) { this.G.audio?.field?.script(this.f, 'no2'); this.busy9 = true; let p = this.aimed(h, .3); this.arm('L', 1.1); this.also(this.whip('L', p.x, p.z, .90, 1.3, 1)); yield .55; p = this.aimed(h, .5); this.arm('R', 1.1); yield* this.whip('R', p.x, p.z, .90, 1.3, 1); this.busy9 = false; }
  *no3(f, h) { this.G.audio?.field?.script(this.f, 'no3'); this.busy9 = true; let p = this.aimed(h, .3); this.arm('L', 1.15); this.also(this.whip('L', p.x, p.z, .86, 1.25, .95)); yield .5; p = this.aimed(h, .5); this.arm('R', 1.15); yield* this.whip('R', p.x, p.z, .86, 1.25, .95); yield .1; this.round(f.x, f.z, 6.6, 1.15); this.clip('spins', { fade: .3 }); yield 1.0; yield* this.whirl(6.6, 1.25, .62, 1); this.busy9 = false; yield .3; }
  /** Once round, both sleeves out, as far as r. */
  *whirl(r, k, sec, turns = 1) { this.G.audio?.field?.script(this.f, 'whirl');
    const f = this.f, R = this.rig, G = this.G, y0 = f.yaw, once = new Set(), rows = [['L', 1], ['R', -1]].map(([q, s]) => ({ s, o: (R.strings['slv' + q] = { B: [1, 2, 3, 4].map((n) => R.id[`slv${n}${q}`]), P: null, w: 0 }), q })); let t = 0, e = 0; G.sound('gust', f.x, f.z, 1, 1.2);
    yield (dt) => { t += dt; const u = Math.min(1, t / sec), a = y0 + ease(u) * TAU * turns; f.yaw = f.want = a; for (const { s, o, q } of rows) { const h = R.there('slv1' + q), lag = 1.1 * (1 - Math.abs(u * 2 - 1)); o.w = Math.min(1, t / .1) * clamp((1 - u) * 6 + .15); o.P = [0, 1, 2, 3, 4].map((j) => { const v = j / 4, g = a + s * (Math.PI / 2) - lag * v, d = 1.5 + (r - 1.6) * v; return j ? [f.x + S(g) * d, h[1] * (1 - v) + .8 * v + .3 * S(t * 20 + j), f.z + C(g) * d] : [h[0], h[1], h[2]]; }); } if (u > .15) this.hit(f.x, f.z, r - .3, k, { once, knock: 9 }); if ((e -= dt) < 0) { e = .05; for (const s of [1, -1]) { const g = a + s * Math.PI / 2; this.dust(f.x + S(g) * r * .8, f.z + C(g) * r * .8, 1, 4, STONE, 1.4); } } return u >= 1; }; delete R.strings.slvL; delete R.strings.slvR; G.stage.quake(.25, f.x, f.z);
  }
  // ---- they are looking: through every hole at once
  *eyes(f, h) { this.G.audio?.field?.script(this.f, 'eyes');
    const { G, L } = this, W = 2.35; this.busy9 = true; this.clip('stands'); let p; if (this.k) { const c = this.frame; p = { x: c.x, z: c.z, r: 1.35 }; } else { let m = 1e9; for (const b of this.boxes) { const q = { x: b.x + S(Math.PI / 4) * 1.75, z: b.z + C(Math.PI / 4) * 1.75, r: 1.25 }, d = hyp(q.x - h.x, q.z - h.z); if (d < m) { m = d; p = q; } } } const safe = this.k ? [p] : this.boxes.map((b) => ({ x: b.x + S(Math.PI / 4) * 1.75, z: b.z + C(Math.PI / 4) * 1.75, r: 1.25 }));
    this.round(L.x, L.z, L.across / 2, W, { a: .30 }); for (const q of safe) this.shade(q.x, q.z, q.r + .25, W + .6, COLD); this.haven = { ...p, stay: true }; const H = this.holes.slice().sort(() => Math.random() - .5), eye = f.body.at('head', G.va).clone(); let i = 0, t = 0; yield (dt) => { t += dt; while (i < H.length && t > i / H.length * (W - .5)) { const o = H[i++]; G.fx.b.add({ type: B.thread, a: [o.x, o.y, o.z], b: [eye.x + rnd(-.3, .3), eye.y + rnd(-.5, .3), eye.z + rnd(-.3, .3)], w: .10, c: VEIL.map((v) => v * .8), life: W - t + .15 }); if (i % 2) G.sound('gate', o.x, o.z, .25, 2.4); } return t >= W; };
    this.haven = null; G.sound('shriek', f.x, f.z, .8, 1.2); G.stage.quake(.4, f.x, f.z); for (const o of H) { const a = rnd(0, TAU), r = rnd(1, 13), x = L.x + S(a) * r, z = L.z + C(a) * r; G.fx.b.add({ type: B.beam, a: [o.x, o.y, o.z], b: [x, .1, z], w: .16, c: [2.4, 1.9, 2.2], life: .28 }); G.fx.m.add({ type: M.burst, x, z, r: 1.6, c: VEIL, a: .8, life: .3 }); } for (const u of [h, ...G.allies]) if (!u.dead && !safe.some((q) => hyp(u.x - q.x, u.z - q.z) < q.r + .35)) { G.hurt(u, this.H(1.6, { knock: 4 }), u.x - f.x, u.z - f.z); G.afflict(u, 'stun', 100, .7); } this.busy9 = false; yield .7;
  }
  // ---- somebody is knocking: what they have brought comes in before them
  *knock(f, h) { this.G.audio?.field?.script(this.f, 'knock');
    const n = [2, 3, 4][this.k], D = this.doors.slice().sort(() => Math.random() - .5); this.clip('stands', { speed: 1.4 }); for (let i = 0; i < n; i++) { this.also(this.present(D[i % D.length], this.aimed(h, .2))); yield .62; } yield 1.25;
  }
  *present(d, p) { this.G.audio?.field?.script(this.f, 'present');
    const { G, L } = this, t0 = 1.15, dx = p.x - d.x, dz = p.z - d.z, l0 = hyp(dx, dz) || 1, a = dx / l0, b = dz / l0; let l = 8; while (l < 34 && L.inside(d.x + a * (l + .5), d.z + b * (l + .5)) > 1.6) l += .5; const x1 = d.x + a * l, z1 = d.z + b * l, w = 1.55; d.shake = 1.6; this.lane(d.x + d.in[0] * .4, d.z + d.in[1] * .4, x1, z1, w, t0 + .1); for (let i = 0; i < 3; i++) G.after(i * .3, () => G.sound('crate', d.x, d.z, .9, .8)); yield t0; d.shake = 0; d.want = 1; G.sound('gate', d.x, d.z, 1); G.sound('slam', d.x, d.z, .8); const g = this.prop(GIFTS, d.x, d.z, { yaw: rnd(0, TAU) }), once = new Set(); let t = 0; const T1 = l / 21;
    yield (dt) => { t += dt; const u = Math.min(1, t / T1); g.x = d.x + a * l * u; g.z = d.z + b * l * u; g.y = Math.abs(S(u * 9)) * .35; g.yaw += dt * 5; g.set(); this.hit(g.x, g.z, w - .1, 1.05, { once, knock: 9 }); if (Math.random() < .5) this.dust(g.x, g.z, 1, 3, STONE); return u >= 1; }; this.drop(g); G.sound('crate', x1, z1, 1); G.sound('brk_wood', x1, z1, .7); this.dust(x1, z1, 1.8, 12, STONE); for (const c of [[.32, .05, .07], [.36, .30, .33], [.10, .16, .22]]) G.fx.p.burst(x1, .7, z1, { n: 12, up: 2.4, v: [2, 7], s: [.07, .22], c, life: [.6, 1.3], t: T.splinter, add: 0, lit: 1, g: 11, land: 3, spin: 9 }); yield .5; d.want = 0;
  }
  // ---- this is our dance: one, two, three; one, two, three
  *dance(f, h) { this.G.audio?.field?.script(this.f, 'dance');
    const { G } = this; this.busy9 = true; this.clip('spins', { fade: .3 }); const n = this.k === 2 ? 3 : 6; for (let i = 0; i < n; i++) { const one = i % 3 === 0, r = one ? 5.6 : 3.7, t = one ? 1.05 : .72, p = this.inside(...Object.values(this.towards(f, this.aimed(h, .3), one ? 7.5 : 4.6)), r * .4 + 1); this.round(p.x, p.z, r, t); G.phrase([['~tone', .10, one ? 231.4 : 346.9, one ? 231.4 : 346.9, .5, 'triangle']], f.x, f.z); yield* this.glide(p.x, p.z, t - .14); yield* this.whirl(r, one ? 1.15 : .8, one ? .5 : .36, 1); this.clip('spins', { fade: .05 }); } f.body.rig.stop(.3); this.busy9 = false; yield .4;
  }
  towards(f, p, most) { const dx = p.x - f.x, dz = p.z - f.z, d = hyp(dx, dz) || 1, k = Math.min(1, most / d); return { x: f.x + dx * k, z: f.z + dz * k }; }
  *glide(x, z, sec) { this.G.audio?.field?.script(this.f, 'glide'); const f = this.f, x0 = f.x, z0 = f.z; let t = 0; yield (dt) => { t += dt; const u = Math.min(1, t / sec), e = ease(u), X = x0 + (x - x0) * e, Z = z0 + (z - z0) * e; f.vx = (X - f.x) / Math.max(dt, .004) * .5; f.vz = (Z - f.z) / Math.max(dt, .004) * .5; f.x = X; f.z = Z; if (u >= 1) f.vx = f.vz = 0; return u >= 1; }; }
  // ---- closer. And then: not that close
  *closer(f, h) { this.G.audio?.field?.script(this.f, 'closer');
    const { G, L } = this, W = 2.1, r = 4.4; this.busy9 = true; this.clip('gathers'); this.round(f.x, f.z, L.across, W, { hole: r, a: .32 }); this.haven = { x: f.x, z: f.z, r: r - .9 }; this.near9 = true; yield 1.6; this.near9 = false; yield W - 1.6; this.haven = null; G.sound('gust', f.x, f.z, 1, .7); G.stage.quake(.5, f.x, f.z); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, x = f.x + S(a) * rnd(6, 13), z = f.z + C(a) * rnd(6, 13); if (L.inside(x, z) > .5) this.slap(x, z, 1.8); } G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: r, grow: 24, c: VEIL, a: .9, life: .6, fin: .02 }); for (const u of [h, ...G.allies]) if (!u.dead && hyp(u.x - f.x, u.z - f.z) > r + .2) { G.hurt(u, this.H(1.55, { knock: 3 }), f.x - u.x, f.z - u.z); G.afflict(u, 'stun', 100, .5); } yield .35;
    this.say('Not that close.'); this.round(f.x, f.z, 5.0, 1.1); this.clip('spins', { fade: .3 }); yield .95; yield* this.whirl(5.0, 1.1, .5, 1); f.body.rig.stop(.3); this.busy9 = false; yield .3;
  }

  // ------------------------------------------------------------------------------------------------ what becomes of the place
  /** She steps out of the frame of her skirt. It stands there as if somebody were still in it; the porters' boxes go, and she is quick. */
  *turn1(f) { this.G.audio?.field?.script(this.f, 'turn1');
    const { G, L } = this, R = this.rig; this.guest = null; this.next9 = 12; this.busy9 = true; yield* this.glide(L.x, L.z, .9); this.clip('steps'); yield 1.2; this.frame = { x: L.x, z: L.z, p: this.prop(CAGE, L.x, L.z, { s: 1.14, stays: 1, yaw: f.yaw }) }; R.SC.cage = .001; G.sound('clank', L.x, L.z, 1, .7); this.thumped(L.x, L.z); const p = L.place(0, 5.4); this.also(this.glide(p.x, p.z, 1.0)); yield .5; for (const b of this.boxes) { this.open(b.shut); this.drop(b.p); G.sound('crate', b.x, b.z, 1); G.sound('brk_wood', b.x, b.z, 1); this.dust(b.x, b.z, 2.2, 16, STONE); for (const c of [[.30, .28, .24], [.07, .12, .17]]) G.fx.p.burst(b.x, 1.4, b.z, { n: 22, up: 2.6, v: [2, 8], s: [.09, .30], c, life: [.7, 1.5], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 9 }); yield .25; } this.boxes = []; this.light(1.12, 1.08, 1.5); G.phrase([0, 4, 7, 12, 7, 12].map((n, i) => ['~tone', .14, 231.4 * 2 ** (n / 12), 231.4 * 2 ** (n / 12), .5, 'triangle', i * .2]), L.x, L.z); yield 1.0; this.busy9 = false;
  }
  thumped(x, z) { this.G.stage.quake(.4, x, z); this.dust(x, z, 2.4, 20, STONE, 1.4); this.G.fx.m.add({ type: M.ring, x, z, r: 2.2, grow: 5, c: STONE, a: .8, life: .6 }); }
  /** The holes go dark, one after the other; and then she turns round. */
  *turn2(f) { this.G.audio?.field?.script(this.f, 'turn2');
    const { G, L } = this, R = this.rig; this.guest = null; this.busy9 = true; f.body.rig.stop(.2); this.light(.58, .70, 1.8); this.chandelier.p = 16; for (let i = 0; i < 12; i++) { const o = this.holes[(i * 7) % this.holes.length]; G.sound('gate', o.x, o.z, .7, 1.7); yield .10; } if (this.frame) { this.drop(this.frame.p); G.sound('clank', this.frame.x, this.frame.z, 1, .6); this.dust(this.frame.x, this.frame.z, 2.2, 18, STONE); this.frame = null; } this.busy9 = false; yield .7; R.veil = 1; this.face = this.lamp({ x: f.x, z: f.z, y: 5.6, c: [1, .74, .84], p: 26, r: 7, flick: .04, halo: .2, stays: 1 }); G.phrase([['~tone', .16, 115.7, 115.7, 2.2, 'sine'], ['~tone', .10, 137.6, 137.6, 2.2, 'sine', .1], ['~tone', .08, 173.4, 173.4, 2.2, 'sine', .2]], f.x, f.z); yield 1.6;
  }
  idle(dt) { super.idle(dt); const f = this.f; if (this.face && f) { this.face.x = f.x + S(f.yaw) * 1.6; this.face.z = f.z + C(f.yaw) * 1.6; } }
  /** 'Closer': the picture goes to her face, and for a breath there is nothing else. */
  gaze(st) { const to = this.near9 ? 1 : 0; this.n9 = (this.n9 || 0) + (to - (this.n9 || 0)) * .07; if (this.n9 < .01 || !this.f) return; const p = this.f.body.at('head', this.G.va), u = this.n9, back = (p.y - 1.6) * Math.SQRT1_2; st.aim.x += (p.x - back - st.aim.x) * .8 * u; st.aim.z += (p.z - back - st.aim.z) * .8 * u; this.eye += (.74 - this.eye) * u; }
  bye() { this.face = null; }

  // ------------------------------------------------------------------------------------------------ one last No
  *ending(f) { this.G.audio?.field?.script(this.f, 'ending');
    const { G, L } = this, h = G.hero, R = this.rig, D = Math.PI / 4; R.veil = 1; this.busy9 = true; if (this.frame) { this.drop(this.frame.p); this.frame = null; } this.light(1.1, 1.05, 2.5); yield* this.glide(L.x, L.z, .8); f.yaw = f.want = D; const a = Math.atan2(h.x - f.x, h.z - f.z); if (hyp(h.x - f.x, h.z - f.z) < 3.6) { const p = G.nav.free(f.x + S(a) * 4.2, f.z + C(a) * 4.2, 6); if (p) { h.x = p.x; h.z = p.z; } }
    // the key
    this.clip('tells', { hold: true }); yield 1.0; const m = f.body.at('mouth', G.va).clone(), q = L.place(0, -3.4), k = this.prop(PLATE, m.x, m.z, { y: m.y, s: 1.3, yaw: D, stays: 1 }); R.SC.key = .001; let t = 0; yield (dt) => { t += dt; const u = Math.min(1, t / .5); k.x = m.x + (q.x - m.x) * u; k.z = m.z + (q.z - m.z) * u; k.y = m.y * (1 - u * u); k.rx = (1 - u) * 2; k.set(); return u >= 1; }; G.sound('coin', q.x, q.z, 1, .7); G.hud?.above?.({ F: f.F, name: f.name, x: f.x, z: f.z, body: { height: 5.2 }, scale: 1 }, 'I locked it myself.'); yield 1.7; G.hud?.above?.({ F: f.F, name: f.name, x: f.x, z: f.z, body: { height: 5.2 }, scale: 1 }, 'Have you seen who\'s out there?');
    for (const d of this.doors) d.shake = 1.4; this.door9 = this.doors[0]; yield 1.1; const W = []; for (const d of this.doors) { d.shake = 0; W.push(...this.letIn(d, 2, true)); yield .07; } for (const u of W) { u.busy = 9; u.safe = 3; } t = 0; let said = false;
    // they come from every door at once, hats in place, keys in front of them
    yield (dt) => { t += dt; for (const u of W) if (!u.dead) { const dx = f.x - u.x, dz = f.z - u.z, d = hyp(dx, dz) || 1, v = Math.min(5.4, Math.max(0, (d - 2.9) * 6)); u.vx = dx / d * v; u.vz = dz / d * v; u.x += u.vx * dt; u.z += u.vz * dt; u.yaw = u.want = Math.atan2(dx, dz); } if (t > 1.0 && !said) { said = true; this.clip('last', { hold: true, fade: .2 }); } return t > 1.7; }; G.hud?.above?.({ F: f.F, name: f.name, x: f.x, z: f.z, body: { height: 5.2 }, scale: 1 }, 'No.'); G.slowmo(.25, .6); G.stage.quake(.8, f.x, f.z); G.sound('shriek', f.x, f.z, 1, .8); G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: 1, grow: 26, c: VEIL, a: 1, life: .7, fin: .01 }); for (const u of W) { u.safe = 0; const dx = u.x - f.x, dz = u.z - f.z, d = hyp(dx, dz) || 1; G.vfx.gore(u.x, 1.1, u.z, dx / d, dz / d, 1.8); this.splat(u.x + dx / d * 1.4, u.z + dz / d * 1.4, rnd(1.4, 2.4)); if (!u.dead) G.kill(u, { el: 'blood', big: true, m: {} }, dx / d, dz / d, 3); } this.clip('last', { hold: true, at: .7, fade: .05 }); yield 1.1;
    // and then it is quiet, and she bolts them again
    for (const d of this.doors) { d.want = 0; } G.after(.35, () => { for (const d of this.doors) G.sound('gate', d.x, d.z, .6, .9); }); const g = L.place(-2.8, -4.2); this.leave(g.x, g.z, 1.8);
  }
}

// ------------------------------------------------------------------------------------------------ the gaol
const gaol = kit({
  name: 'lair_gaol', country: 'open', floors: 'flags whitewash marble', across: [3.6, 3.4, 6.4], bright: .92, mote: '#c9d4e4', inlay: 'middle', earth: 'edges .3', blood: 0,
  low: GIFTS, trees: '', weeds: '', small: '', lamps: { stand: ['t_candelabra', 1.9, 'CANDLE'], floor: 't_candle_floor', as: 'CANDLE' },
  first: (o, A, W) => { W.put(GIFTS, -2.4, 2.0, { solid: .9 }); W.put(GIFTS, 2.6, -1.8, { solid: .9 }); W.lamp(2.6, 1.6); }, last: () => {},
  more: { lay: ground({ shape: 'round', across: ACROSS, way: 12, up: 0, wild: 0, rise: [[2, .1], [10, .5]], front: .1, rim: { front: `${GIFTS} t_candelabra:2`, gap: 4.4, off: .5, sizes: [.85, 1.05], turn: C(SPAN / 2) * RIM - 1.5 }, last: (A, dice, L) => { for (const p of PIECES) { const q = L.place(p.u, p.v); A.scenery.push({ m: p.door ? FRAME : WALL, x: q.x, z: q.z, y: 0, yaw: Math.atan2(L.x - q.x, L.z - q.z), s: 1, w: 2, rim: true }); } } }), packs: [], throne: 3 },
});
export const land = {
  kit: gaol, foes: FOES, only: SealedBride, ...MOVES, voices: voices({ lair_bride: 'ghost low metal hollow', lair_suitor: 'man dry old' }),
  mood: mood({ hour: 'inside', high: '#f2d5f0', shadow: '#2a4a60', low: '#26394a', mist: .35, dark: .15, wet: .25, from: 'behind' }), air: { gaoldust: { n: 80, v: [.04, .10, .02], sway: .7, s: [.012, .035], how: 1, c: [.9, .86, 1.0], a: .5, add: .5, high: 7 } }, brittle: {}, litter: '',
};
void ROSE;
