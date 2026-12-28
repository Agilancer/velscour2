// Only here: three liquids, always the same. They stand about in glass as high as a knee and run in the pipes. Break one and it lies there: blue on brown burns, blue on clear sets like stone, brown on clear sends to sleep; whoever stands in it, hero, foe or oven.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { matter, burst, hang } from '../quick/matter.js';
const hyp = Math.hypot, WARM = '#ffd98a', COLD = '#a9c8ff', IRE = '#ff9a7a';
const KIND = { v_retort_blue: 0, v_retort_brown: 1, v_retort_clear: 2 };
/** What each looks like on white tile: the colour of the pool, its rim, and the light it gives. */
const LOOK = [{ c: [.025, .085, .62], e: [.22, .52, 2.3], l: [.25, .45, 1], p: 9 }, { c: [.15, .050, .008], e: [1.0, .42, .10], l: [1, .5, .15], p: 3 }, { c: [.46, .60, .66], e: [1.1, 1.4, 1.5], l: [.7, .9, 1], p: 4 }];
/** a + b: what comes of it. 1 fire (blue, brown), 2 stone (blue, clear), 3 sleep (brown, clear). */
const COMES = { 1: { of: 'fire', say: 'Blue on brown burns', css: IRE, tell: .7, last: 5 }, 2: { of: 'salt', say: 'Blue on clear sets like stone', css: COLD, tell: .7, last: 6 }, 3: { of: 'gas', say: 'Brown on clear: do not breathe', css: WARM, tell: .8, last: 4.5 } };
const liquids = (Part) => class extends Part {
  begin() { this.pools = []; this.works = []; this.seen = new Set(); this.wait = (this.o.every || 15) * .55; this.scan = 0; this.X3 = {}; for (const k in COMES) this.X3[k] = matter(COMES[k].of, k === '3' ? { c: [.62, .40, .20], d: [.20, .10, .05] } : {}, this.dial); this.told = {}; }
  pour(k, x, z, r = 1.75) {
    const { G } = this, L = LOOK[k]; if (!G.nav.ok(x, z)) { const q = G.nav.free(x, z, 1.8); if (!q) return; x = q.x; z = q.z; } if (this.pools.length > 9) this.dry(this.pools[0]); const p = { k, x, z, r: .3, R: r, t: 15 };
    p.all = [this.mark({ type: M.blob, x, z, r: .3, y: .052, c: L.c, a: .96, add: 0 }), this.mark({ type: M.pool, x, z, r: .3, y: .058, c: L.e, a: .42, p: .3, add: 1 }), this.lamp({ x, z, y: .5, c: L.l, p: L.p, r: 4, halo: 0, flick: .05 })]; this.pools.push(p); burst(G, this.X, x, .5, z, 12, { v: 3 }); this.play('hit', x, z, .8, .9 + k * .12); return p;
  }
  dry(p) { p.gone = true; for (const m of p.all) this.drop(m); this.pools = this.pools.filter((q) => q !== p); }
  /** Two that have met. What comes of it stands between them, and takes both. */
  meet(a, b) {
    const { G } = this, n = a.k + b.k, C = COMES[n], X = this.X3[n], x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, r = Math.min(3.1, hyp(a.x - b.x, a.z - b.z) / 2 + 1.35), w = { n, C, X, x, z, r, t: 0, hit: new Set(), all: [], beat: 0 }; this.works.push(w); a.t = b.t = Math.min(a.t, b.t, C.tell + .5); a.met = b.met = true; G.warn({ type: M.warn, x, z, r, y: .07, c: X.edge, a: .85, life: C.tell, fout: .1 }); G.dangers.push({ x, z, r: r + .2, left: C.tell + (n === 2 ? .3 : 2.4), s: 0, c: 1, line: null, cone: null }); this.play('tell', x, z, .7);
    if (!this.told[n] || this.told[n] < 2) { this.told[n] = (this.told[n] || 0) + 1; G.banner(C.say, C.css, 1.1); }
  }
  /** It has come. */
  comes(w) {
    const { G } = this, { n, X, x, z, r } = w; burst(G, X, x, .4, z, 26, { v: 4, r: r * .6 }); this.play('hit', x, z, 1, [0, 1, .7, .5][n]); const put = (k, body, mat, s0, s1, o) => { for (let i = 0; i < k; i++) { const a = i * 2.4, d = r * .92 * Math.sqrt((i + .5) / k), px = x + Math.sin(a) * d, pz = z + Math.cos(a) * d; if (G.nav.ok(px, pz)) w.all.push(this.solid({ body, mat, x: px, z: pz, s: s0 + (i * 7 % 5) / 5 * (s1 - s0), yaw: a, i: i % 3, ...o })); } };
    if (n === 1) { put(13, 'flame', 'plasma', .6, 1.25, { c: [.9, 1.5, 3.4], d: [2.6, .7, .10], how: 'pop' }); w.all.push(this.mark({ type: M.fire, x, z, r, y: .06, c: [2.0, .75, .22], a: .9, add: 1 }), this.lamp({ x, z, c: [1, .5, .2], p: 40, r: 8, halo: .4 })); }
    if (n === 2) { put(15, 'drift', 'stone', .5, .95, { c: [.74, .80, .92], d: [.24, .32, .60], how: 'rise' }); w.all.push(this.mark({ type: M.blob, x, z, r: r * 1.05, y: .056, c: [.50, .56, .70], a: .96, add: 0 }), this.mark({ type: M.crack, x, z, r, y: .062, c: [.10, .15, .34], a: .8, add: 0 })); }
    if (n === 3) w.all.push(this.mark({ type: M.pool, x, z, r, y: .06, c: [.42, .22, .08], a: .7, add: 1 }));
    this.touch(w, true);
  }
  touch(w, first) {
    const { G } = this; this.all((q) => {
      if (hyp(q.x - w.x, q.z - w.z) > w.r + q.r * .3) return; const boss = q.F?.boss;
      if (w.n === 1) this.bite(q, first ? .9 : .42, 0, 0, { dot: !first });
      if (w.n === 2 && !w.hit.has(q)) { w.hit.add(q); this.bite(q, .5, 0, 0, { stun: q.hero ? 1.1 : 2.3, slow: q.hero ? 40 : 60 }); if (boss && q.phase) this.crack(q, 1.5); }
      if (w.n === 3 && !w.hit.has(q)) { w.hit.add(q); this.bite(q, .12, 0, 0, { slow: q.hero ? 45 : 65, stun: q.hero ? .7 : 2.4 }); }
    });
  }
  /** Hot brick and blue water: the guardian cracks. */
  crack(b, k = 1) { const { G } = this; if (G.t - (this.cracked ?? -9) < 4) return; this.cracked = G.t; this.bite(b, 2.6 * k); G.afflict(b, 'stun', 0, 2.2); burst(G, this.X3[2], b.x, 1.6, b.z, 34, { v: 5 }); this.play('hit', b.x, b.z, 1, .5); G.stage.quake(.5, b.x, b.z); if ((this.told.b = (this.told.b || 0) + 1) < 3) G.banner('The blue cracks it', COLD, 1.2); }
  tick(dt) {
    const { G } = this, h = G.hero, awake = G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 13);
    // what has been broken since
    if ((this.scan -= dt) <= 0) { this.scan = .2; for (const p of G.A.props) { if (!p.gone || this.seen.has(p)) continue; const k = KIND[p.m]; if (k === undefined) continue; this.seen.add(p); if (hyp(p.x - h.x, p.z - h.z) < 24) this.pour(k, p.x, p.z); } }
    // a pipe gives way, twice, close together: two that are not the same
    if (awake && (this.wait -= dt) <= 0) { this.wait = (this.o.every || 15) * (.8 + Math.random() * .4); const q = this.reach(1, 6, 2, 2.4)[0]; if (q) { const a = Math.random() * 6.283, i = Math.random() * 3 | 0, j = (i + 1 + (Math.random() * 2 | 0)) % 3; this.say(0, WARM, 1.2); this.said++; for (const [k, s] of [[i, -1], [j, 1]]) { const x = q.x + Math.sin(a) * 1.35 * s, z = q.z + Math.cos(a) * 1.35 * s; this.mark({ type: M.select, x, z, r: 1.5, c: LOOK[k].e, a: .9, life: 1.3, fin: .2, p: 0 }); this.play('tell', x, z, .5, .9 + k * .1); G.during(1.3, () => { if (Math.random() < .5) hang(G, this.X, x, z, .5, 1, 1.4); }, () => { if (!G.over) this.pour(k, x, z, 1.7); }); } } }
    for (const p of this.pools.slice()) { p.t -= dt; p.r += (p.R - p.r) * Math.min(1, dt * 3.2); const k = Math.min(1, p.t * .8); for (const m of p.all.slice(0, 2)) if (m) { m.r = p.r * (.75 + .25 * k); m.a = (m === p.all[0] ? .96 : .42) * k; } if (p.t <= 0) this.dry(p); }
    for (let i = 0; i < this.pools.length; i++) for (let j = i + 1; j < this.pools.length; j++) { const a = this.pools[i], b = this.pools[j]; if (a.met || b.met || a.k === b.k || hyp(a.x - b.x, a.z - b.z) > a.r + b.r - .25) continue; this.meet(a, b); }
    const boss = G.boss; if (boss && !boss.dead && boss.phase) { const p = this.pools.find((q) => q.k === 0 && !q.met && hyp(q.x - boss.x, q.z - boss.z) < q.r + boss.r * .6); if (p) { p.t = Math.min(p.t, .5); this.crack(boss); } }
    for (const w of this.works.slice()) {
      const was = w.t; w.t += dt; if (was < w.C.tell) { if (w.t >= w.C.tell) this.comes(w); continue; } if (w.t > w.C.tell + w.C.last) { for (const m of w.all) this.drop(m); this.works.splice(this.works.indexOf(w), 1); continue; }
      if (w.n === 3 && Math.random() < dt * 26) hang(G, w.X, w.x, w.z, w.r, 1, .5); if (w.n === 1 && Math.random() < dt * 14) hang(G, w.X, w.x, w.z, w.r * .8, 1, 1.6); if (w.n === 2 || (w.beat -= dt) > 0) continue; w.beat = .5; if (w.n === 1) G.dangers.push({ x: w.x, z: w.z, r: w.r + .1, left: .55, s: 0, c: 1, line: null, cone: null }); this.touch(w);
    }
  }
  clear() { this.pools = []; this.works = []; super.clear(); }
};
export const Liquids = rule({ liquids: { kind: 'liquids', of: 'glass', every: 15, foes: 1.4, says: ['A pipe gives way'] } }, { own: { liquids }, says: ['It has been fired. Its joints glow', 'It has broken itself a door. He steps out'] });
