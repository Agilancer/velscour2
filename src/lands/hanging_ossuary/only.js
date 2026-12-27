// What happens only in the Hanging Ossuary. Everything that hangs, swings, and one stands on something that hangs: now and then the whole floor goes, the chains say so first, and people, lamps and picture
// lean with it. The hoist turns whether anybody wants it to or not: the hundred go down, ten coffins come up. The widow's husband swings. And of the coffins in the floor some are not asleep.
import { SWAY } from '../../world/drop.js';
import { T, M } from '../../render/fx.js';
import { say, DUST, BONE, VIOLET } from './common.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), D45 = Math.PI / 4;
export class HangingOssuary {
  constructor(G) {
    this.G = G; this.t = 0; this.a = [0, 0, 0, 0]; this.gust = 0; this.next = rnd(9, 14); this.lent = []; this.was = G.stage.rock; G.stage.rock = { x: 0, y: 0, r: 0 }; G.sway = this; this.hoist = null; this.seats = []; this.turn = 0; this.v = 0; this.beds = []; this.big = new Set();
    G.wardrobe.fetch(['v_oss_wheel', 'v_oss_weight', 'v_oss_load', 'v_oss_line', 'v_oss_swingseat', 'v_oss_sleeplid']).then(() => { if (G.sway === this) this.rig(); }).catch(() => {});
  }
  lend(n) { const m = this.G.prop(n); if (m) this.lent.push([n, m]); return m; }
  /** Puts up what moves: the wheel and what hangs on it, the seats of the swings, the lids. */
  rig() {
    const G = this.G; for (const p of G.A.props) {
      if (p.m === 'v_oss_hoist') { const q = {}; for (const n of ['wheel', 'weight', 'load']) q[n] = this.lend('v_oss_' + n); q.l1 = this.lend('v_oss_line'); q.l2 = this.lend('v_oss_line'); if (!q.wheel || !q.weight || !q.load) continue; const c = Math.cos(p.yaw), s = Math.sin(p.yaw); q.x = p.x; q.z = p.z; q.c = c; q.s = s; q.wheel.position.set(p.x, 1.4, p.z); this.hoist = q; }
      if (p.m === 'v_oss_swing') { const m = this.lend('v_oss_swingseat'); if (m) { m.position.set(p.x, 4.30 * p.s, p.z); m.scale.setScalar(p.s); this.seats.push({ m, p, k: rnd(0, 6) }); } }
      if (p.m === 'v_oss_sleeper') { const m = this.lend('v_oss_sleeplid'); if (m) { m.position.set(p.x, 0, p.z); m.rotation.set(0, p.yaw, 0); p.lid = m; this.beds.push({ m, p, a: 0, st: 0, t: 0, who: Math.random() }); } }
    }
  }
  update(dt) { this.t += dt; this.sway(dt); this.wheel(dt); this.wakes(dt); this.weights(); for (const q of this.seats) { const a = .30 * Math.sin(this.t * 1.35 + q.k) + this.a[1] * 2; q.m.rotation.set(0, q.p.yaw, 0); q.m.rotateX(-a); } }
  /** How the floor hangs just now. Two slow swings that never quite stop, and a gust that dies away. */
  sway(dt) {
    const G = this.G, h = G.hero, R = G.stage.rock; if (!R) return; if ((this.next -= dt) < 0) { this.next = rnd(13, 21); this.lurch(rnd(.55, 1), rnd(0, TAU)); }
    this.gust = Math.max(0, this.gust - dt * .26); const g = this.gust * this.gust * (3 - 2 * this.gust), w = Math.sin(this.t * 1.9), lean = .010 + .075 * g * (this.k || 1), x = Math.cos(this.dir || 0) * w * lean + .006 * Math.sin(this.t * .61), z = Math.sin(this.dir || 0) * w * lean + .006 * Math.cos(this.t * .47);
    SWAY.value.set(x, z, 1 + g * 1.6, g); this.a = [x, z, w, g]; const side = (x - z) * .7071; R.x = side * 1.5; R.y = Math.abs(w) * g * .05; R.r = -side * .30;
    // whoever stands on it leans the other way, each at his own moment; and stands straight again when it hangs straight
    for (const u of [h, ...G.foes, ...G.allies]) { const r = u.body?.root?.rotation; if (!r || u.move === 'fly') continue; if (u.dead || u.y > .2 || g < .01) { if (u.leant) { u.leant = false; r.x = r.z = 0; } continue; } const q = (u.swayT ??= rnd(0, .5)), m = Math.sin((this.t - q * .35) * 1.9) * g * .17 * (this.k || 1), X = Math.cos(this.dir || 0) * m, Z = Math.sin(this.dir || 0) * m; u.leant = true; r.order = 'ZXY'; r.x = -Z; r.z = X; }
  }
  /** The whole floor goes. k: how far; a: which way. */
  lurch(k = 1, a = rnd(0, TAU), mute) { const G = this.G, h = G.hero; if (this.gust > .3 && k < (this.k || 1)) return; this.k = k; this.dir = a; this.gust = 1; if (!mute) say(G, 'oss_groan', h.x + rnd(-4, 4), h.z + rnd(-4, 4), 'roar', 1); for (let i = 0; i < 26; i++) G.fx.p.one({ x: h.x + rnd(-8, 8), y: rnd(2, 6), z: h.z + rnd(-8, 8), vx: rnd(-.3, .3), vz: rnd(-.3, .3), vy: rnd(-2.2, -.8), s: rnd(.03, .08), c: DUST[i % 3], a: .8, life: rnd(1.4, 2.6), t: T.dust, add: 0, lit: 1, g: .4 }); }
  /** The coffins in the floor. One in three has somebody in it: he knocks, the lid jumps, and it is a second before it opens. What comes out is ripe, or it is only an arm, or it is what he was let down with. */
  wakes(dt) {
    const G = this.G, h = G.hero; for (const b of this.beds) {
      const p = b.p, d = Math.hypot(p.x - h.x, p.z - h.z); if (!b.st) { if (d < 1.25 && !h.dead) { b.st = b.who < .42 ? 1 : 9; b.t = 0; if (b.st === 1) { say(G, 'oss_knock', p.x, p.z, 'attack', 1); G.warn({ type: M.warn, x: p.x, z: p.z, r: 1.5, c: [1.1, .8, 2.2], a: .7, life: 1.0, fout: .05 }); } } continue; } if (b.st === 9) continue; b.t += dt;
      if (b.st === 1) { const k = b.t; b.m.position.y = Math.max(0, Math.sin(k * 38)) * .05 * (k > .3 ? 1.5 : 1); b.m.rotation.z = Math.sin(k * 31) * .025; if (Math.random() < dt * 24) G.fx.p.one({ x: p.x + rnd(-.5, .5), y: .12, z: p.z + rnd(-.5, .5), vx: rnd(-1, 1), vz: rnd(-1, 1), vy: rnd(.6, 1.8), s: rnd(.05, .14), c: DUST[(Math.random() * 3) | 0], a: .8, life: .6, t: T.dust, add: 0, lit: 1, g: 5 }); if (k > 1.0) { b.st = 2; b.t = 0; b.m.position.y = 0; this.opens(b); } }
      else { b.a = Math.min(1, b.a + dt * 5); const q = 1 - (1 - b.a) ** 2 + Math.sin(Math.min(1, b.t * 2.2) * Math.PI) * .12, s = Math.sin(p.yaw), c = Math.cos(p.yaw); b.m.position.set(p.x + c * .62 * q, .10 * q, p.z - s * .62 * q); b.m.rotation.set(0, p.yaw + .10 * q, -.62 * q, 'YXZ'); if (b.a >= 1 && b.t > .6) b.st = 9; }
    }
  }
  opens(b) {
    const G = this.G, { x, z } = b.p; G.sound('wood', x, z, 1); G.stage.quake(.25, x, z); G.vfx.p.burst(x, .2, z, { n: 12, up: 3, v: [1, 4], r: .5, s: [.05, .15], cs: BONE, life: [.6, 1.1], t: T.splinter, add: 0, lit: 1, g: 12, land: 3, spin: 9 });
    if (b.who < .22 && G.wardrobe.has('ripened') && G.foes.length < G.stage.Q.foes) { const u = G.spawn('ripened', x, z, G.lvl, { pack: null, thin: true }); u.asleep = false; u.yaw = Math.atan2(G.hero.x - x, G.hero.z - z); const c = u.body.rig.clips.rise; if (c) { u.born = c.dur * .85; u.body.rig.play('rise', { fade: .001 }); } G.vfx.m.add({ type: M.pit, x, z, r: 1.1, c: VIOLET, life: 1.2 }); say(G, 'oss_gurgle', x, z, 'wake', 1); return; }
    if (b.who < .32) { G.loot.drop(x, z, { gold: G.loot.coins(6, 16, G.lvl) }); G.sound('coin', x, z, 1); return; }
    // only an arm; it holds on for a moment
    if (Math.hypot(G.hero.x - x, G.hero.z - z) < 1.7) { G.afflict(G.hero, 'slow', 70, .9); say(G, 'oss_ripe', x, z, 'attack', .9); }
  }
  /** What they had sewn into the counterweight comes out again, and rolls. */
  weights() {
    const G = this.G; for (const f of G.foes) if (f.kind === 'counterweight') this.big.add(f); for (const f of this.big) if (f.dead) { this.big.delete(f); const { x, z } = f; G.sound('brk_stone', x, z, 1); G.stage.quake(.3, x, z); for (let i = 0; i < 16; i++) { const a = rnd(0, TAU), v = rnd(1.5, 5); G.fx.p.one({ x: x + Math.cos(a) * .3, y: rnd(.7, 1.2), z: z + Math.sin(a) * .3, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(1.5, 4.5), s: rnd(.12, .30), c: [[.22, .21, .23], [.14, .135, .15], [.30, .28, .27]][i % 3], a: 1, life: rnd(2.4, 4), t: T.gob, add: 0, lit: 1, g: 15, land: 3, spin: 6 }); } }
  }
  /** The great wheel. It stops, thinks, and goes on the other way. */
  wheel(dt) {
    const q = this.hoist; if (!q) return; const w = Math.sin(this.t * .115); this.turn = 1.05 * w; const a = this.turn, d = a * 4; q.wheel.rotation.set(0, D45, 0); q.wheel.rotateZ(a); const put = (m, x, y, line) => { const X = q.x + x * q.c, Z = q.z - x * q.s, s = SWAY.value; m.position.set(X + s.x * 3, y, Z + s.y * 3); m.rotation.set(s.y * .5, D45, -s.x * .5); if (line) { line.position.set(X, y, Z); line.scale.set(1.5, Math.max(.2, 1.4 - y), 1.5); line.rotation.set(0, D45, 0); } };
    put(q.weight, -4.02, -1.2 + d, q.l1); put(q.load, 4.02, -1.2 - d, q.l2);
  }
  clear() { const G = this.G; for (const [n, m] of this.lent) { m.scale.setScalar(1); m.rotation.set(0, 0, 0); G.unprop(n, m); } this.lent = []; this.beds = []; this.big.clear(); for (const u of [G.hero, ...G.allies, ...G.foes]) if (u?.leant) { u.leant = false; u.body.root.rotation.x = u.body.root.rotation.z = 0; } G.stage.rock = this.was || null; G.sway = null; SWAY.value.set(0, 0, 1, 0); }
}
