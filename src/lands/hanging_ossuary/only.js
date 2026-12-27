// What happens only in the Hanging Ossuary. Everything that hangs, swings, and one stands on something that hangs: now and then the whole floor goes, the chains say so first, and people, lamps and picture
// lean with it. The hoist turns whether anybody wants it to or not: the hundred go down, ten coffins come up. The widow's husband swings. And of the coffins in the floor some are not asleep.
import { SWAY } from '../../world/drop.js';
import { T, M } from '../../render/fx.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), D45 = Math.PI / 4, DUST = [[.42, .37, .30], [.30, .26, .22], [.52, .47, .38]];
export class HangingOssuary {
  constructor(G) {
    this.G = G; this.t = 0; this.a = [0, 0, 0, 0]; this.gust = 0; this.next = rnd(9, 14); this.lent = []; this.was = G.stage.rock; G.stage.rock = { x: 0, y: 0, r: 0 }; G.sway = this; this.hoist = null; this.seats = []; this.turn = 0; this.v = 0;
    G.wardrobe.fetch(['v_oss_wheel', 'v_oss_weight', 'v_oss_load', 'v_oss_line', 'v_oss_swingseat', 'v_oss_sleeplid']).then(() => { if (G.sway === this) this.rig(); }).catch(() => {});
  }
  lend(n) { const m = this.G.prop(n); if (m) this.lent.push([n, m]); return m; }
  /** Puts up what moves: the wheel and what hangs on it, the seats of the swings, the lids. */
  rig() {
    const G = this.G; for (const p of G.A.props) {
      if (p.m === 'v_oss_hoist') { const q = {}; for (const n of ['wheel', 'weight', 'load']) q[n] = this.lend('v_oss_' + n); q.l1 = this.lend('v_oss_line'); q.l2 = this.lend('v_oss_line'); if (!q.wheel || !q.weight || !q.load) continue; const c = Math.cos(p.yaw), s = Math.sin(p.yaw); q.x = p.x; q.z = p.z; q.c = c; q.s = s; q.wheel.position.set(p.x, 1.4, p.z); this.hoist = q; }
      if (p.m === 'v_oss_swing') { const m = this.lend('v_oss_swingseat'); if (m) { m.position.set(p.x, 4.30 * p.s, p.z); m.scale.setScalar(p.s); this.seats.push({ m, p, k: rnd(0, 6) }); } }
      if (p.m === 'v_oss_sleeper') { const m = this.lend('v_oss_sleeplid'); if (m) { m.position.set(p.x, 0, p.z); m.rotation.set(0, p.yaw, 0); p.lid = m; } }
    }
  }
  update(dt) { this.t += dt; this.sway(dt); this.wheel(dt); for (const q of this.seats) { const a = .30 * Math.sin(this.t * 1.35 + q.k) + this.a[1] * 2; q.m.rotation.set(0, q.p.yaw, 0); q.m.rotateX(-a); } }
  /** How the floor hangs just now. Two slow swings that never quite stop, and a gust that dies away. */
  sway(dt) {
    const G = this.G, h = G.hero, R = G.stage.rock; if (!R) return; if ((this.next -= dt) < 0) { this.next = rnd(13, 21); this.lurch(rnd(.55, 1), rnd(0, TAU)); }
    this.gust = Math.max(0, this.gust - dt * .26); const g = this.gust * this.gust * (3 - 2 * this.gust), w = Math.sin(this.t * 1.9), lean = .010 + .075 * g * (this.k || 1), x = Math.cos(this.dir || 0) * w * lean + .006 * Math.sin(this.t * .61), z = Math.sin(this.dir || 0) * w * lean + .006 * Math.cos(this.t * .47);
    SWAY.value.set(x, z, 1 + g * 1.6, g); this.a = [x, z, w, g]; const side = (x - z) * .7071; R.x = side * 1.5; R.y = Math.abs(w) * g * .05; R.r = -side * .30;
    if (g > .05 && !h.dead) for (const u of [h, ...G.foes]) if (!u.dead && u.body?.rig?.kick) { const s = (u.swayT ||= rnd(0, 1)); if (this.t - s > .5) { u.swayT = this.t; } }
  }
  /** The whole floor goes. k: how far; a: which way. */
  lurch(k = 1, a = rnd(0, TAU)) { const G = this.G, h = G.hero; this.k = k; this.dir = a; this.gust = 1; G.sound('oss_groan', h.x + rnd(-4, 4), h.z + rnd(-4, 4), .8 * k); for (let i = 0; i < 26; i++) G.fx.p.one({ x: h.x + rnd(-8, 8), y: rnd(2, 6), z: h.z + rnd(-8, 8), vx: rnd(-.3, .3), vz: rnd(-.3, .3), vy: rnd(-2.2, -.8), s: rnd(.03, .08), c: DUST[i % 3], a: .8, life: rnd(1.4, 2.6), t: T.dust, add: 0, lit: 1, g: .4 }); }
  /** The great wheel. It stops, thinks, and goes on the other way. */
  wheel(dt) {
    const q = this.hoist; if (!q) return; const w = Math.sin(this.t * .115); this.turn = 1.05 * w; const a = this.turn, d = a * 4; q.wheel.rotation.set(0, D45, 0); q.wheel.rotateZ(a); const put = (m, x, y, line) => { const X = q.x + x * q.c, Z = q.z - x * q.s, s = SWAY.value; m.position.set(X + s.x * 3, y, Z + s.y * 3); m.rotation.set(s.y * .5, D45, -s.x * .5); if (line) { line.position.set(X, y, Z); line.scale.set(1.5, Math.max(.2, 1.4 - y), 1.5); line.rotation.set(0, D45, 0); } };
    put(q.weight, -4.02, -1.2 + d, q.l1); put(q.load, 4.02, -1.2 - d, q.l2);
  }
  clear() { const G = this.G; for (const [n, m] of this.lent) { m.scale.setScalar(1); m.rotation.set(0, 0, 0); G.unprop(n, m); } this.lent = []; G.stage.rock = this.was || null; G.sway = null; SWAY.value.set(0, 0, 1, 0); }
}
