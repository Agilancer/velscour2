// Only here: the hunt. It has been short of prey for three centuries. A horn blows, and for half a minute it is you: hounds nobody sees run their course through the hall, again and again, and always where you are. Whoever is on his feet when the second horn blows is honoured.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { burst, fleck, mul, rnd } from '../quick/matter.js';
const CALM = '#cfe0a0', IRE = '#ff9a7a', hyp = Math.hypot, EARLY = 1.15, RUN = .85, L = 13;
const hunt = (Part, Clock) => class extends Clock {
  get D() { return { tell: 2.8, last: 21 }; }
  begin() { super.begin(); this.R0 = []; }
  shelter() { const h = this.G.hero; if (h.dead || this.G.boss && !this.G.boss.dead && !this.G.boss.asleep) return false; return undefined; }
  horn(k) { const { G } = this, A = G.audio, h = G.hero; this.play('tell', h.x, h.z, 1, k); G.stage.quake(.12, h.x, h.z); }
  told() { const { G } = this, h = G.hero; this.fell = false; this.hits = 0; this.n = 0; this.next = .25; this.from = rnd(0, 6.283); G.after(.55, () => this.horn(.8)); G.after(1.1, () => this.horn(1.2)); this.ring = this.mark({ type: M.ring, x: h.x, z: h.z, r: 1.15, c: mul(this.X.edge, 1.2), a: 0 }); this.eye = this.mark({ type: M.select, x: h.x, z: h.z, r: 1.6, c: mul(this.X.edge, .7), a: 0 }); }
  coming(dt, u) { this.R.light(1 - .22 * u, 1); this.follow(u); }
  /** He wears it on the floor under him as long as he is the prey. */
  follow(a) { const h = this.G.hero; for (const m of [this.ring, this.eye]) if (m) { m.x = h.x; m.z = h.z; m.a = a * .8; } if (this.ring) this.ring.r = 1.1 + .12 * Math.sin(this.G.t * 5); }
  start() { this.play('hit'); }
  /** One course: a lane right across the hall, over the place where he will be. */
  course() {
    const { G, X } = this, h = G.hero, a = (this.from += rnd(1.2, 2.3)), s = Math.sin(a), c = Math.cos(a), x = h.x + (h.vx || 0) * .35, z = h.z + (h.vz || 0) * .35, w = .85, o = { x, z, yaw: a, l: L, w };
    G.fx.m.add({ ...o, type: M.line, w: w * 1.15, y: .055, c: [.010, .012, .008], a: 1.4, p: 1, life: EARLY + .1, add: 0 }); G.fx.m.add({ ...o, type: M.line, y: .07, c: X.edge, a: .85, p: 0, life: EARLY }); G.dangers.push({ x, z, r: L + .2, left: EARLY + .2, s, c, line: { l: L, w }, cone: null }); this.play('run', x - s * 6, z - c * 6, .9, rnd(.9, 1.2));
    G.after(EARLY, () => { if (this.state !== 2) return; const pack = [0, 1, 2].map((i) => ({ d: i * 1.5, o: (i - 1) * .34, k: this.solid({ x, y: -9, z, s: i ? .95 : 1.25, body: i ? 'jaw' : 'plume', yaw: a, in: .05, out: .1, life: RUN + .3 }) })), hit = new Set(); this.play('hit', x, z, .8, 1.3);
      G.during(RUN, (dt, t) => { const q = -L + 2 * L * t / RUN; for (const p of pack) { const e = q - p.d, px = x + s * e + c * p.o, pz = z + c * e - s * p.o, on = G.nav.ok(px, pz); if (p.k) { p.k.x = px; p.k.z = pz; p.k.y = on ? .25 + .22 * Math.abs(Math.sin(e * 1.1 + p.d)) : -9; } if (on && Math.random() < dt * 45) fleck(G, X, px + rnd(-.3, .3), rnd(.1, .9), pz + rnd(-.3, .3), s * 6, rnd(.5, 2), c * 6, 1.2); }
        this.all((v) => { const dx = v.x - x, dz = v.z - z, l = dx * s + dz * c, b = dx * c - dz * s; if (Math.abs(b) > w + v.r * .35 || l > q + .8 || l < q - 3.4 || hit.has(v)) return; hit.add(v); if (v.hero) this.hits++; this.bite(v, v.hero ? .8 : 1.6, b * c + s * .4, -b * s + c * .4, { knock: 6 }); burst(G, X, v.x, .8, v.z, 10, { v: 4 }); }); }); });
  }
  during(dt) { const h = this.G.hero; if (h.dead) { this.fell = true; return; } this.follow(1); if ((this.next -= dt) > 0 || this.wait < EARLY + RUN) return; this.n++; this.next = Math.max(1.9, 3.1 - this.n * .16); this.course(); }
  stop() {
    const { G } = this, h = G.hero; this.R.light(1, 1); this.drop(this.ring); this.drop(this.eye); this.ring = this.eye = null; if (this.fell || h.dead) return; this.horn(1.5);
    G.after(.4, () => { burst(G, this.X, h.x, 1.2, h.z, 34, { v: 5, up: 3 }); G.fx.m.add({ type: M.ring, x: h.x, z: h.z, r: 1, grow: 4.5, y: .1, c: [1.6, 1.3, .6], a: 1, life: .8, fout: .6 }); G.mend(h, h.hpMax * .30); h.bless('rule_' + this.name, 'dmg', this.hits ? 18 : 30, 22); h.bless('rule_' + this.name + 's', 'speed', 12, 22); G.loot.drop(h.x, h.z, { gold: G.loot.coins(this.hits ? 4 : 9, this.hits ? 9 : 18, G.lvl) }); G.sound('coin', h.x, h.z, 1); G.banner(this.hits ? 'Still standing. The court is pleased' : 'Not once caught. The court rises', CALM, 1.6); });
  }
  clear() { this.R.light(1, 1); super.clear(); }
};
/** The court sits where the chair is: whoever has run with him through half the palace finds him back in it. */
const seated = (R, dt) => {
  const { G } = R, b = G.boss, h = G.hero, B = G.A.boss; if (!b || b.dead || b.asleep || !B) return; R.away = hyp(b.x - B.cx, b.z - B.cz) > 15 || hyp(b.x - h.x, b.z - h.z) > 21 ? (R.away || 0) + dt : 0; if (R.away < 1.4 || b.busy > 0) return; const p = G.nav.free(B.cx - 2.4, B.cz - 2.4, 6); if (!p) return; R.away = -6;
  const X = R.part.hunt.X, puff = (x, z) => { burst(G, X, x, 1.4, z, 40, { v: 4, up: 3, r: 1.2 }); G.fx.m.add({ type: M.ring, x, z, r: 1.4, grow: 3, y: .1, c: [1.4, 1.1, .5], a: .9, life: .7, fout: .6 }); }; puff(b.x, b.z); b.x = p.x; b.z = p.z; b.vx = b.vz = 0; puff(p.x, p.z); R.part.hunt.play('tell', p.x, p.z, 1, .7); G.banner('He is back in his chair', IRE, 1.2);
};
export const Hunted = rule({ hunt: { kind: 'hunt', of: 'smoke', every: 52, first: .40, c: [.90, .86, .66], d: [.30, .32, .20], edge: [1.25, 1.05, .52], says: ['A horn. It is you they hunt', 'Run', ''] } }, { own: { hunt }, more: seated, says: ['He sits down. Stand near him or do not stand', 'He looks round the hall. Do not be where he looks'] });
