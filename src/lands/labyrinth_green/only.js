// Only here: pruning. A hedge grows shut across the way; it can be waded through, and it holds whoever is in it. Then the shears come down the whole length of it, for everybody, and it bleeds.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { matter, burst, stain } from '../quick/matter.js';
const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), IRE = '#ff9a7a', LONG = 7.6, WIDE = .95, SHUT = 5.0, WARN = 1.35;
const prune = (Part, Clock) => class extends Clock {
  begin() { super.begin(); this.B = matter('blood', {}, this.dial); }
  get D() { return { tell: 1.4, last: SHUT + WARN + 1.1 }; }
  shelter() { const { G } = this, h = G.hero; if (h.dead) return false; const a = h.yaw ?? 0, d = 2.6, p = G.nav.free(h.x + Math.sin(a) * d, h.z + Math.cos(a) * d, 2); if (!p) return false; this.x = p.x; this.z = p.z; this.a = a + Math.PI / 2 + rnd(-.35, .35); this.s = Math.sin(this.a); this.c = Math.cos(this.a); this.row = []; this.phase = 0; }
  /** Along the row, and across it. */
  of(q) { const dx = q.x - this.x, dz = q.z - this.z; return [dx * this.s + dz * this.c, dx * this.c - dz * this.s]; }
  told() { this.ground = this.mark({ type: M.line, x: this.x, z: this.z, yaw: this.a, w: WIDE * 1.1, l: LONG, y: .05, c: [.10, .22, .06], a: .1, p: 1, fin: .5 }); }
  coming(dt, u) {
    const { G } = this; if (this.ground) this.ground.a = .2 + .8 * u; const n = Math.floor(u * 2 * LONG / .82);
    while (this.row.length < n) { const i = this.row.length, k = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .82, x = this.x + this.s * k, z = this.z + this.c * k, ok = G.nav.ok(x, z) && Math.abs(k) < LONG; this.row.push({ k, x, z, m: ok ? this.solid({ body: 'cubes', x, z, y: -.12, s: rnd(1.15, 1.4), yaw: this.a + rnd(-.1, .1), c: [.46, .70, .23], d: [.16, .28, .085], in: .45, how: 'rise' }) : null }); if (ok) { burst(G, this.X, x, .5, z, 3, { v: 1 }); if (i % 4 === 0) this.play('run', x, z, .5, 1.2); } }
  }
  start() { this.hurtT = 0; this.hit = new Set(); this.blades = []; }
  in(q, more = 0) { const [l, w] = this.of(q); return Math.abs(l) < LONG && Math.abs(w) < WIDE + more; }
  during(dt) {
    const { G } = this;
    if (this.t < SHUT + WARN) { if ((this.hurtT -= dt) <= 0) { this.hurtT = .4; this.all((q) => { if (this.in(q) && !q.F?.boss) this.bite(q, .10, 0, 0, { dot: true, slow: 40 }); }); } }
    if (this.phase === 0 && this.t > SHUT) {                                                                                                       // one hears them before one sees them
      this.phase = 1; const o = { x: this.x, z: this.z, yaw: this.a, l: LONG, w: WIDE * 1.15 }; this.warn = this.mark({ ...o, type: M.line, y: .08, c: [2.4, .5, .3], a: .9, p: 0, life: WARN }); G.dangers.push({ x: this.x, z: this.z, r: LONG + .4, left: WARN + .3, s: this.s, c: this.c, line: { l: LONG, w: WIDE * 1.15 }, cone: null }); G.banner(this.said < 4 ? 'They are pruning. Out of the hedge' : 'Snip', IRE, 1.1); this.play('tell', this.x, this.z, 1, 1.5);
    }
    if (this.phase === 1 && this.t > SHUT + WARN) { this.phase = 2; for (const s of [-1, 1]) this.blades.push({ s, m: this.solid({ body: 'sickle', mat: 'metal', x: this.x, y: -9, z: this.z, s: 2.3, yaw: this.a + (s > 0 ? 0 : Math.PI), c: [.84, .88, .90], d: [.22, .24, .26], in: .05, how: 'pop' }) }); this.play('hit', this.x, this.z, 1.2, .8); G.stage.quake(.4, this.x, this.z); }
    if (this.phase === 2) {
      const u = (this.t - SHUT - WARN) / .75, q = LONG * (1 - u); for (const b of this.blades) if (b.m) { const k = b.s * Math.max(0, q); b.m.x = this.x + this.s * k; b.m.z = this.z + this.c * k; b.m.y = u < 1 ? .15 : -9; b.m.yaw += dt * 22 * b.s; }
      for (const r of this.row) if (r.m && Math.abs(r.k) > q) { this.drop(r.m); r.m = null; burst(G, this.X, r.x, .6, r.z, 7, { v: 2.6 }); burst(G, this.B, r.x, .7, r.z, 6, { v: 2.4, up: 4 }); stain(G, this.B, r.x + rnd(-.3, .3), r.z + rnd(-.3, .3), rnd(.5, 1.0)); }
      this.all((v) => { const [l, w] = this.of(v); if (this.hit.has(v) || Math.abs(l) < q - .4 || Math.abs(l) > LONG + .5 || Math.abs(w) > WIDE * 1.15 + v.r * .3) return; this.hit.add(v); this.bite(v, 1.35, this.c * Math.sign(w || 1), -this.s * Math.sign(w || 1), { knock: 6 }); });
    }
  }
  stop() { for (const r of this.row) this.drop(r.m); for (const b of this.blades) this.drop(b.m); this.drop(this.ground); this.row = []; this.blades = []; }
  /** Auto-play steps out of the row, to the side it stands on. */
  want(h) { if (this.state !== 2 || this.phase > 1 || !this.in(h, .5)) return null; if (this.go && this.t - this.goT < .8) return this.go; const [l, w] = this.of(h), k = (w < 0 ? -1 : 1) * (WIDE + 1.5), N = this.G.nav; for (const e of [k, -k]) { const p = { x: this.x + this.s * l + this.c * e, z: this.z + this.c * l - this.s * e }; if (N.ok(p.x, p.z)) { this.goT = this.t; return (this.go = p); } } return null; }
};
export const Pruning = rule({ prune: { kind: 'prune', of: 'leaves', every: 24, first: .5, foes: 1.2, says: ['The hedge is growing shut', '', ''] } }, { own: { prune }, stages: { 1: ['prune'], 2: ['prune'] }, says: ['He sends for more shears', 'It is his move'] });
