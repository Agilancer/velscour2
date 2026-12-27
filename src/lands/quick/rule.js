// What happens only in one place, out of parts. rule({ tide: { kind: 'tide', of: 'brine', every: 34, says: ['The tide is coming in'] }, wells: { kind: 'spring', of: 'light', n: 3 } }) is what an index.js gives as `only`.
// Everything that wants the hero somewhere tells auto-play so by one door (G.wild.fetch): he goes where it is safe or useful, and if he gets nowhere in a second and a half he forgets it for a while, so nothing here can hold up a walk.
// Everything that is about to land lies in G.dangers like any other blow. A clock stands still before the first step, while the hero is dead and when the guardian lies.
import { T, M } from '../../render/fx.js';
import { instruments } from '../../audio/audio.js';
import { foeBite } from '../../data/scale.js';
import { matter, burst, hang, stain, fleck, glow, noises, hash, rnd, mul, mix, TAU } from './matter.js';
import { solid } from './solids.js';
import { beast } from './beast.js';
const WARM = '#ffd98a', IRE = '#ff9a7a', CALM = '#a9d8b4', hyp = Math.hypot, near = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < r * r, DARK = [.010, .008, .012], within = (L, u, k = 1) => L.some((s) => near(s, u, s.r * k + (u.hero ? .1 : 0)));

/** What every part has. o: its row; X: what it is made of; dial: a number of its own out of its name. */
class Part {
  constructor(R, name, o) {
    this.R = R; this.G = R.G; this.name = name; this.o = o; this.dial = (w, a = 0, b = 1) => a + hash(name + ':' + w) * (b - a); this.X = matter(o.of || 'light', o, this.dial); this.snd = 'rule_' + name; instruments(() => noises(this.snd, this.X, this.dial('pitch', .75, 1.1))); this.marks = new Set(); this.solids = new Set(); this.lamps = new Set(); this.said = 0; this.on = !o.stage; this.kind = o.kind; this.begin?.();
  }
  /** A line of the land's, the next one each time; only the first few times, then it is known. */
  say(i, css = WARM, s = 1.3) { const L = [].concat(this.o.says || []), t = L[i]; if (t && (this.said < 3 || this.o.loud) && this.G.t - (this.R.spoke ?? -9) > 1.6) { this.R.spoke = this.G.t; this.G.banner(t, css, s); } }
  play(what, x = this.G.hero.x, z = this.G.hero.z, v = 1, rate) { this.G.sound(this.snd + '_' + what, x, z, v, rate); }
  mark(o) { const m = this.G.fx.m.add({ y: .065, life: 0, ...o }); if (m && !o.life) this.marks.add(m); return m; }
  solid(o) { const { G, X } = this, m = G.fx.f.add({ shape: solid(G.fx.f, o.body || this.o.body || X.body, o.i ?? (Math.random() * 3 | 0)), mat: o.mat || X.of, y: 0, s: 1, c: mul(X.c, X.glow ? 1 : .9), d: X.d, life: 0, in: .5, out: .4, how: 'grow', bye: 'rise', ...o }); if (m && !o.life) this.solids.add(m); return m; }
  lamp(o) { const l = this.G.stage.lights.add({ y: 1.2, c: mul(this.X.edge, .5), p: 12, r: 5, flick: .2, halo: .3, ...o }); this.lamps.add(l); return l; }
  drop(o) { if (!o) return; this.marks.delete(o) && this.G.fx.m.remove?.(o); this.solids.delete(o) && this.G.fx.f.remove(o, .4); this.lamps.delete(o) && this.G.stage.lights.remove(o); }
  sweep() { for (const S of [this.marks, this.solids, this.lamps]) for (const o of [...S]) this.drop(o); }
  /** A share of what an ordinary foe of this level bites with. */
  bite(u, k = 1, dx = 0, dz = 0, o = {}) { const { G, X } = this, el = this.o.el || X.el; if (u.dead || u.asleep || u.born > 0) return; if (u.hero) { const v = this.R.bite * k; G.hurt(u, { c: this.R.blame(), el, d: [v * .85, v * 1.15], crit: 0, m: {}, dot: !!o.dot, knock: o.knock }, dx, dz); } else if (u.team === 1 && this.o.foes !== 0) { const v = u.hpMax * (u.F?.boss ? .012 : .16) * (this.o.foes ?? 1) * k; G.hurt(u, { c: G.hero, el, d: [v * .85, v * 1.15], crit: 0, m: {}, dot: !!o.dot, proc: true, knock: o.knock }, dx, dz); } if (this.o.slow || o.slow) G.afflict(u, 'slow', o.slow || this.o.slow, .8); if (o.stun) G.afflict(u, 'stun', 0, o.stun); }
  all(fn) { const { G } = this; if (!G.hero.dead) fn(G.hero); for (const f of G.foes.slice()) if (!f.dead && !f.asleep) fn(f); for (const a of G.allies.slice()) if (!a.dead) fn(a); }
  /** Points of the way that he can reach in this many metres of walking; r apart from each other. */
  reach(n, most, r = 4, least = 0) { const { G } = this, h = G.hero, N = G.nav, F = N.field(h.x, h.z, null, most * 1.6), out = []; for (let k = 0; k < 90 && out.length < n; k++) { const a = rnd(0, TAU), d = least + (most - least) * Math.sqrt(Math.random()), x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (!N.ok(x, z) || !N.ok(x + .7, z) || !N.ok(x - .7, z) || !N.ok(x, z + .7) || !N.ok(x, z - .7) || F[N.i(x, z)] > most * 1.25 || out.some((p) => hyp(p.x - x, p.z - z) < r)) continue; out.push({ x, z }); } return out; }
  tick() {} want() { return null; } clear() { this.sweep(); }
}

/** Comes on a clock, says so, is there for a while, goes. While it is there it is safe in some places: shelters by name of the land's own things (by: 'v_rib'), or rounds the part lays itself within reach. */
class Clock extends Part {
  begin() { const o = this.o; this.every = o.every || this.dial('every', 28, 40); this.wait = this.every * (o.first ?? this.dial('first', .35, .6)); this.tell = o.tell || this.D?.tell || 3; this.last = o.last || this.D?.last || 4.5; this.state = 0; this.safe = []; this.a = o.from ?? this.dial('from', 0, TAU); }
  /** Now, whatever the clock says (a stage of the guardian). */
  now() { if (!this.state) this.wait = 0; }
  tick(dt) {
    this.wait -= dt; if (this.state === 0) { if (this.wait > 0) return; if (this.shelter() === false) { this.wait = 5; return; } this.state = 1; this.t = 0; this.wait = this.tell; this.say(0, WARM, 1.6); this.play('tell'); this.told?.(); return; }
    this.t += dt; if (this.state === 1) { this.coming(dt, this.t / this.tell); if (this.wait > 0) return; this.state = 2; this.t = 0; this.wait = this.last; this.say(1, IRE, 1); this.play('hit'); this.said++; this.start?.(); return; }
    this.during(dt, this.t / this.last); if (this.wait <= 0) { this.state = 0; this.wait = this.every * rnd(.85, 1.15); this.stop?.(); for (const s of this.safe) for (const m of s.all) this.drop(m); this.safe = []; this.say(2, CALM, 1); }
  }
  coming() {} during() {}
  shelter() {
    const { G, o, X } = this, h = G.hero, r = o.r || 1.9, by = o.by && [].concat(o.by); let L = []; if (o.safe === 0) return; const F = G.nav.field(h.x, h.z, null, 30), far = Math.max(5, this.tell * h.speed * .8 || 9);
    if (by) for (const p of G.A.props) { if (p.gone || !by.includes(p.m) || !near(p, h, 14)) continue; const s = this.lee ? { x: p.x + Math.sin(this.a) * 1.7, z: p.z + Math.cos(this.a) * 1.7 } : p, q = G.nav.free(s.x, s.z, 1.6); if (q && F[G.nav.i(q.x, q.z)] < far * 1.3) L.push(q); } L.sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); L = L.slice(0, 4); if (!L.length) L = this.reach(o.n || 3, Math.min(8.5, far), 4.2, 1.6); if (!L.length) return false;
    const good = this.kind === 'glare' ? [.25, .32, .55] : o.good || (this.kind === 'dark' ? [2.4, 1.5, .6] : [1.3, 1.6, 1.0]); this.safe = L.map((p) => { const s = { ...p, r, all: [this.mark({ type: M.ring, x: p.x, z: p.z, r, c: mul(good, 1.5), a: 1, fin: .4 }), this.mark({ type: M.select, x: p.x, z: p.z, r: r * .86, c: mul(good, .55), a: .8, fin: .5 })] };
      // what stands round it: stones, or whatever the land says; in the dark a flame in the middle
      if (this.kind === 'dark') s.all.push(this.solid({ body: o.shield || 'flame', mat: 'plasma', x: p.x, z: p.z, y: .25, s: .8, c: mul(good, 1.6), d: mul(good, .4) }), this.lamp({ x: p.x, z: p.z, c: mul(good, .45), p: 34, r: r * 3.4, halo: .6 })); else { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + this.a; s.all.push(this.solid({ body: o.shield || 'rock', mat: 'stone', x: p.x + Math.sin(a) * r * .95, z: p.z + Math.cos(a) * r * .95, y: -.05, s: rnd(.42, .62), yaw: a, c: [.50, .47, .43], d: [.12, .11, .10], how: 'rise' })); } if (o.lit !== 0 && this.kind !== 'glare') s.all.push(this.lamp({ x: p.x, z: p.z, c: mul(good, .7), p: 10, r: 4 })); } return s; });
  }
  want(h) { if (!this.state || !this.safe.length || within(this.safe, h, .72) || (this.state === 1 && this.t < .35)) return null; let b = 1e9, s = null; for (const p of this.safe) { const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return b < 13 ? s : null; }
  /** Long streaks that go by with it. */
  streak(dt, n, v, w = .10) { if (Math.random() > dt * n) return; const { G, X } = this, h = G.hero, s = Math.sin(this.a), c = Math.cos(this.a), o = rnd(-7, 7), b = rnd(-9, -3), y = rnd(.25, 2.1), k = rnd(.2, .6), q = rnd(1.6, 3.4), x = h.x + c * o + s * b, z = h.z - s * o + c * b, p = rnd(0, 6); G.fx.r.add({ mat: 'smoke', w: w * rnd(.6, 1.5), c: mul(mix(X.c, [.8, .8, .8], .3), .9), d: mul(X.d, .8), a: .55, life: 1.1, out: .4, at: (u, t) => { const d = t * v + u * q; return [x + s * d + c * Math.sin(d * .7 + p) * k, y + Math.sin(d * .5 + p) * .22, z + c * d - s * Math.sin(d * .7 + p) * k]; } }); }
  /** Bits of it all round the hero, going the way it goes. */
  drift(dt, k, v, y = 1.2) { const { G, X } = this, h = G.hero, s = Math.sin(this.a), c = Math.cos(this.a), many = G.stage.Q?.name === 'low' ? .5 : 1; for (let n = dt * k * many; n > 0; n--) if (Math.random() < n) { const u = rnd(-8, 8), w = rnd(-9, 5); fleck(G, X, h.x + c * u + s * w, rnd(.1, y), h.z - s * u + c * w, s * v * rnd(.7, 1.3), rnd(-.3, .6), c * v * rnd(.7, 1.3), 1.2, Math.random() < .5 ? 'p' : 'q'); } }
}

const KIND = {
  /** A front of it runs across everything, once. Whoever stands in a shelter lets it go by; everybody else is thrown, the foes too. */
  wave: class extends Clock {
    get D() { return { tell: 3.4, last: 2.6 }; }
    told() { this.row = []; this.hit = new Set(); }
    coming(dt, u) { this.drift(dt, 10 + 60 * u, 1 + 5 * u, .8); if (Math.random() < dt * 5) this.G.stage.quake(.06 + .14 * u); }
    start() { const { G } = this, h = G.hero; this.ox = h.x; this.oz = h.z; const W = 10, n = this.o.thick || 26; for (let i = 0; i < n; i++) this.row.push({ b: -(i % 2) * 1.1 + rnd(-.25, .25), u: (i - (n - 1) / 2) * W * 2 / n + rnd(-.3, .3), k: this.solid({ x: h.x, y: -9, z: h.z, s: (i % 2 ? 1.1 : 1.7) * rnd(.85, 1.2), yaw: this.a + rnd(-.35, .35), in: .1 }) }); this.foot = [[0, 1.3, .8], [-1.9, 1.9, .5]].map(([d, l, a]) => ({ d, m: this.mark({ type: M.pool, x: h.x, z: h.z, yaw: this.a, w: W * 1.15, l: l * 1.5, y: .06, c: mul(this.X.c, this.X.glow ? .4 : .7), a, fin: .1, add: this.X.glow ? 1 : 0 }) })); G.stage.quake(.5); }
    during(dt, u) {
      const { G, X } = this, s = Math.sin(this.a), c = Math.cos(this.a), w = -14 + 28 * u, was = this.w ?? w; this.w = w; for (const f of this.foot) if (f.m) { f.m.x = this.ox + s * (w + f.d); f.m.z = this.oz + c * (w + f.d); } for (const p of this.row) { const x = this.ox + c * p.u + s * (w + p.b), z = this.oz - s * p.u + c * (w + p.b); if (p.k) { p.k.x = x; p.k.z = z; p.k.y = G.nav.ok(x, z) ? -.1 : -9; p.k.roll = Math.sin(G.t * 9 + p.u) * .15; } if (G.nav.ok(x, z)) if (Math.random() < dt * 24) fleck(G, X, x + rnd(-.9, .9), rnd(.1, 1.3), z + rnd(-.9, .9), s * rnd(3, 9), rnd(1, 4), c * rnd(3, 9), 1.5); }
      this.all((q) => { const d = (q.x - this.ox) * s + (q.z - this.oz) * c; if (d < Math.min(was, w) - .5 || d > w + .6 || this.hit.has(q) || within(this.safe, q)) return; this.hit.add(q); this.bite(q, this.o.dmg ?? 1.9, s, c, { knock: this.o.knock ?? 9 }); burst(G, X, q.x, .8, q.z, 14, { v: 4 }); }); if (Math.random() < dt * 8) stain(G, X, this.ox + s * w + c * rnd(-8, 8), this.oz + c * w - s * rnd(-8, 8), rnd(.6, 1.2)); if (Math.random() < dt * 4) this.play('run', this.ox + s * w, this.oz + c * w, .7);
    }
    stop() { for (const p of this.row) this.drop(p.k); for (const f of this.foot || []) this.drop(f.m); this.row = []; this.foot = []; this.w = undefined; }
  },
  /** A gust: everything that does not stand in the lee is pushed one way, slowly at first. */
  wind: class extends Clock {
    get D() { return { tell: 2.2, last: 4.2 }; } get lee() { return true; }
    coming(dt, u) { this.drift(dt, 16 + 40 * u, 2 + 4 * u, 2.2); this.streak(dt, 3 + 5 * u, 6 + 4 * u); }
    during(dt, u) { const { G } = this, k = Math.sin(Math.min(1, u * 1.15) * Math.PI) ** .5, v = (this.o.push || 2.6) * k, s = Math.sin(this.a), c = Math.cos(this.a); this.drift(dt, 110, 11, 2.4); this.streak(dt, 22, 15, .14); this.all((q) => { if (within(this.safe, q) || q.fixed || q.F?.boss) return; const m = v * (q.hero ? 1 : q.F?.heavy ? .5 : 1.3) * dt; G.nav.move(q, s * m, c * m); }); if ((this.n = (this.n || 0) - dt) < 0) { this.n = .8; this.play('run', undefined, undefined, .7); if (this.o.dmg) this.all((q) => { if (!within(this.safe, q)) this.bite(q, this.o.dmg * .3, s, c, { dot: true }); }); } }
  },
  /** It rises over the whole floor and stands there: slow and sore for everybody who is not on a dry place. */
  tide: class extends Clock {
    get D() { return { tell: 3, last: 6 }; }
    told() { const h = this.G.hero; this.sheet = this.mark({ type: M.pool, x: h.x, z: h.z, r: 12, y: .045, c: this.X.glow ? mul(this.X.c, .22) : mul(mix(this.X.c, this.X.d, .35), 1.15), a: 0, fin: .1, add: this.X.glow ? 1 : 0 }); this.level = 0; this.hurtT = 0; }
    lay(k) { const m = this.sheet, h = this.G.hero; if (!m) return; m.x = h.x; m.z = h.z; m.a = k * .72; }
    coming(dt, u) { this.lay(u * .6); this.ooze(dt, 14 * u); }
    ooze(dt, n) { const { G, X } = this, h = G.hero; if (Math.random() < dt * n) { const a = rnd(0, TAU), d = rnd(1, 8), x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (G.nav.ok(x, z) && !within(this.safe, { x, z })) { hang(G, X, x, z, .8, 2, .5); if (Math.random() < .35) this.solid({ x, z, s: rnd(.4, .9), life: 1.6, in: .3, yaw: rnd(0, TAU) }); stain(G, X, x, z, rnd(.5, 1.1)); } } }
    during(dt, u) { this.lay(Math.min(1, .6 + u * 3) * Math.min(1, (1 - u) * 5)); this.ooze(dt, 26); if ((this.hurtT -= dt) > 0) return; this.hurtT = .5; this.all((q) => { if (!within(this.safe, q)) this.bite(q, (this.o.dmg ?? .9) * .32, 0, 0, { dot: true, slow: this.o.slow ?? 35 }); }); if (Math.random() < .4) this.play('run', undefined, undefined, .5); }
    stop() { this.drop(this.sheet); this.sheet = null; }
  },
  /** Too bright, too hot: it burns whoever is not in the shade. */
  glare: class extends Clock {
    get D() { return { tell: 2.8, last: 5 }; }
    coming(dt, u) { this.R.light(1 + .8 * u, 1 + .25 * u); this.drift(dt, 20 * u, .6, 2); }
    during(dt, u) { const k = Math.sin(u * Math.PI) ** .3; this.R.light(1 + 1.9 * k, 1 + .55 * k); this.drift(dt, 40, .8, 2.4); if ((this.n = (this.n || 0) - dt) > 0) return; this.n = .45; this.all((q) => { if (within(this.safe, q)) return; this.bite(q, (this.o.dmg ?? .9) * .32, 0, 0, { dot: true }); burst(this.G, this.X, q.x, 1.2, q.z, 5, { v: 1.4 }); }); }
    stop() { this.R.light(1, 1); }
  },
  /** It goes dark. In the dark the foes are quicker and hit harder, and only round the lamps that go on burning is it as before. */
  dark: class extends Clock {
    get D() { return { tell: 2.4, last: 7 }; }
    coming(dt, u) { this.R.light(1 - .75 * u, 1 - .25 * u); this.drift(dt, 24 * u, .5, 2.2); }
    during(dt, u) { const k = Math.min(1, (1 - u) * 6); this.R.light(1 - .75 * k, 1 - .25 * k); this.drift(dt, 26, .5, 2.4); const h = this.G.hero; h.amp = within(this.safe, h) ? 0 : 25; this.hers = h; if ((this.n = (this.n || 0) - dt) > 0) return; this.n = .7; for (const f of this.G.foes) if (!f.dead && !f.asleep && !f.F.boss && !within(this.safe, f)) { f.bless?.('dark', 'speed', 25, 1); if (Math.random() < .3) hang(this.G, this.X, f.x, f.z, .4, 2, 1.2); } }
    stop() { this.R.light(1, 1); if (this.hers) this.hers.amp = 0; this.hers = null; }
  },
  /** Something somewhere tolls: rings run out from one place through everybody. In each is the same gap or two; who stands in the way of a gap hears it go by. */
  toll: class extends Clock {
    get D() { return { tell: 1.9, last: 4.6 }; } shelter() { const { G, o } = this, h = G.hero, by = o.by && [].concat(o.by), p = (by && G.A.props.filter((q) => !q.gone && by.includes(q.m) && near(q, h, 13)).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]) || this.reach(1, 5.5, 1, 2.6)[0]; if (!p) return false; this.x = p.x; this.z = p.z; this.rings = []; this.k = 0; }
    told() { const { G, X, o } = this, h = G.hero, b = Math.atan2(h.x - this.x, h.z - this.z), n = o.gaps || 3; if (!o.by) this.thing = this.solid({ x: this.x, z: this.z, s: 1.7, how: 'rise' }); this.lamp1 = this.lamp({ x: this.x, z: this.z, p: 24 }); this.wide = (o.wide || 50) * Math.PI / 360; this.open = Array.from({ length: n }, (_, i) => b + .75 * (Math.random() < .5 ? 1 : -1) + i / n * TAU); this.ways = this.open.map((a) => this.mark({ type: M.line, x: this.x + Math.sin(a) * 6, z: this.z + Math.cos(a) * 6, yaw: a, w: .85, l: 5.2, c: o.good || [.5, .8, .45], a: .8, p: 0, fin: .3 })); this.mark({ type: M.warn, x: this.x, z: this.z, r: 1.6, c: X.edge, a: .8, life: this.tell }); }
    in(q) { const a = Math.atan2(q.x - this.x, q.z - this.z); return this.open.some((b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < this.wide); }
    coming(dt, u) { if (Math.random() < dt * 30 * u) burst(this.G, this.X, this.x, 1.4, this.z, 2, { v: 1.5 }); }
    during(dt) {
      const { G, X, o } = this, n = o.n || 3, v = o.v || 5; if (this.k < n && this.t > this.k * (this.last - 2.3) / n) { this.k++; const m = Array.from({ length: 30 }, (_, i) => (i + .5) / 30 * TAU).filter((a) => !this.in({ x: this.x + Math.sin(a), z: this.z + Math.cos(a) })); this.rings.push({ r: .7, hit: new Set(), n: 0, L: m.map((a) => ({ a, m: this.mark({ type: M.line, x: this.x, z: this.z, w: .1, l: .1, yaw: a + Math.PI / 2, c: X.edge, a: 1, p: 1, y: .08 }) })) }); this.play('hit', this.x, this.z, .9, 1 - this.k * .04); G.stage.quake(.14, this.x, this.z); }
      for (const r of this.rings) { if (r.r > 11.5) { for (const q of r.L) this.drop(q.m); r.L = []; continue; } r.r += v * dt; for (const { a, m } of r.L) if (m) { m.x = this.x + Math.sin(a) * r.r; m.z = this.z + Math.cos(a) * r.r; m.l = r.r * TAU / 30 * .52; m.w = .06 + r.r * .004; m.a = G.nav.ok(m.x, m.z) ? Math.min(1, (11.5 - r.r) * .5) : 0; } for (let i = 0; i < 4; i++) if (Math.random() < dt * 24) { const a = rnd(0, TAU), x = this.x + Math.sin(a) * r.r, z = this.z + Math.cos(a) * r.r; if (G.nav.ok(x, z) && !this.in({ x, z })) fleck(G, X, x, .3, z, Math.sin(a), 1.8, Math.cos(a), 1.2); }
        this.all((q) => { if (r.hit.has(q)) return; const d = hyp(q.x - this.x, q.z - this.z); if (Math.abs(d - r.r) < .3 + q.r * .35) { r.hit.add(q); if (!this.in(q)) this.bite(q, o.dmg ?? .7, q.x - this.x, q.z - this.z, { knock: 2, slow: q.hero ? 30 : 0, stun: q.hero ? 0 : .7 }); } }); }
    }
    want(h) { if (!this.state || this.t < .3 && this.state === 1 || this.in(h) || this.rings.length && this.k >= (this.o.n || 3) && this.rings.every((r) => r.r > hyp(h.x - this.x, h.z - this.z) + 1)) return null; const N = this.G.nav; let v = 1e9, s = null; for (const a of this.open) for (const d of [3, 4.5, 6]) { const p = { x: this.x + Math.sin(a) * d, z: this.z + Math.cos(a) * d }, w = hyp(p.x - h.x, p.z - h.z); if (w < v && N.ok(p.x, p.z)) { v = w; s = p; } } if (!s) return null; const q = this.go ||= {}; if (q.x === undefined || hyp(q.x - s.x, q.z - s.z) > .1) this.go = s; return this.go; }
    stop() { for (const r of this.rings) for (const q of r.L) this.drop(q.m); for (const m of this.ways || []) this.drop(m); this.rings = []; this.ways = []; this.go = null; this.drop(this.thing); this.drop(this.lamp1); }
  },
  /** Something comes down out of the sky, here and there and once on you. */
  fall: class extends Clock {
    get D() { return { tell: .8, last: 4 }; } shelter() { this.k = 0; }
    during() { const { G, X, o } = this, n = o.n || 7; if (this.k >= n || this.t < this.k * (this.last - 1.4) / n) return; this.k++; const h = G.hero, on = this.k % 3 === 1, a = rnd(0, TAU), d = on ? 0 : rnd(1.6, 6), p = G.nav.free(h.x + (h.vx || 0) * .4 + Math.sin(a) * d, h.z + (h.vz || 0) * .4 + Math.cos(a) * d, 2); if (!p) return; const r = o.r || 1.35, w = o.warn || .95; this.mark({ type: M.pit, x: p.x, z: p.z, r: r * 1.15, c: DARK, a: .9, life: w, add: 0, fin: .1 }); G.warn({ type: M.warn, x: p.x, z: p.z, r, y: .07, c: X.edge, a: .8, life: w, fout: .05 }); const s = this.solid({ x: p.x, y: 9, z: p.z, s: r * .8, life: w + .5, in: .05, how: 'pop', pitch: Math.PI * (o.flip === 0 ? 0 : 1) }); G.during(w, (_, u) => { if (s) s.y = 9 * (1 - u * u) + .5; }, () => { burst(G, X, p.x, .4, p.z, 22, { v: 4.5 }); stain(G, X, p.x, p.z, r); glow(G, X, p.x, p.z); G.stage.quake(.2, p.x, p.z); this.play('hit', p.x, p.z, .8); this.all((q) => { if (near(q, p, r + q.r)) this.bite(q, o.dmg ?? 1.1, q.x - p.x, q.z - p.z, { knock: 4 }); }); }); }
  },
  /** Something drives, runs or rolls through: a lane across everything, for whoever stands in it. */
  pass: class extends Clock {
    get D() { return { tell: 1.3, last: 1.5 }; }
    shelter() { const h = this.G.hero; this.x = h.x; this.z = h.z; this.a = this.o.from ?? this.a + rnd(.7, 2.4); this.w = this.o.w || 1.15; }
    told() { const { G, X } = this, s = Math.sin(this.a), c = Math.cos(this.a), l = 13, o = { x: this.x - s * l, z: this.z - c * l, yaw: this.a, l: l * 2, w: this.w }; this.mark({ ...o, type: M.line, w: this.w * 1.15, c: DARK, a: 1.4, p: 1, life: this.tell + .1, add: 0 }); G.fx.m.add({ ...o, type: M.line, y: .07, c: X.edge, a: .85, p: 0, life: this.tell }); G.dangers.push({ x: this.x, z: this.z, r: l + .2, left: this.tell + .25, s, c, line: { l, w: this.w }, cone: null }); this.hit = new Set(); }
    start() { this.k = [0, .9, 1.8].slice(0, this.o.n || 2).map((d, i) => ({ d, k: this.solid({ x: this.x, y: -9, z: this.z, s: this.w * (2.3 - i * .3), yaw: this.a, in: .05, ...(this.o.spin && { spin: [this.o.spin, 0, 0] }) }) })); }
    during(dt, u) { const { G, X, o } = this, s = Math.sin(this.a), c = Math.cos(this.a), q = -13 + 26 * u; for (const p of this.k) { const w = q - p.d * 1.2, x = this.x + s * w, z = this.z + c * w; if (p.k) { p.k.x = x; p.k.z = z; p.k.y = G.nav.ok(x, z) ? 0 : -9; } if (G.nav.ok(x, z) && Math.random() < dt * 50) fleck(G, X, x + rnd(-.6, .6), rnd(.1, 1), z + rnd(-.6, .6), s * 4, rnd(1, 3), c * 4, 1.4); } G.stage.quake(.12, this.x + s * q, this.z + c * q); this.all((v) => { const dx = v.x - this.x, dz = v.z - this.z, l = dx * s + dz * c, a = dx * c - dz * s; if (Math.abs(a) > this.w + v.r * .4 || l > q + .8 || l < q - 1.6 || this.hit.has(v)) return; this.hit.add(v); this.bite(v, o.dmg ?? 2.1, a * c + s * .4, -a * s + c * .4, { knock: 9 }); burst(G, X, v.x, .8, v.z, 12, { v: 4 }); }); }
    stop() { for (const p of this.k || []) this.drop(p.k); this.k = []; }
  },
  /** The floor leans, or something draws breath: for a while everything slides towards one place, and there it bites. */
  lean: class extends Clock {
    get D() { return { tell: 1.8, last: 4 }; }
    shelter() { const p = this.reach(1, 7, 1, 4)[0]; if (!p) return false; this.x = p.x; this.z = p.z; }
    told() { this.pit = this.mark({ type: M.pit, x: this.x, z: this.z, r: this.o.r || 1.7, c: DARK, a: 1, fin: 1, add: 0 }); this.rim = this.mark({ type: M.ring, x: this.x, z: this.z, r: this.o.r || 1.7, c: mul(this.X.edge, 1.3), a: 1, fin: .5 }); this.mouth = this.solid({ x: this.x, z: this.z, s: (this.o.r || 1.7) * .75, how: 'rise' }); }
    suck(dt, n) { const { G, X } = this; if (Math.random() < dt * n) { const a = rnd(0, TAU), d = rnd(2, 7), x = this.x + Math.sin(a) * d, z = this.z + Math.cos(a) * d; if (G.nav.ok(x, z)) fleck(G, X, x, rnd(.1, .8), z, -Math.sin(a) * d * 1.3, .4, -Math.cos(a) * d * 1.3, 1.2); } }
    coming(dt, u) { this.suck(dt, 40 * u); }
    during(dt, u) { const { G, o } = this, k = Math.sin(Math.min(1, u * 1.1) * Math.PI) ** .5 * (o.pull || 2.4), r = o.r || 1.7; this.suck(dt, 70); this.all((q) => { const dx = this.x - q.x, dz = this.z - q.z, d = hyp(dx, dz); if (d > 9 || d < .4 || q.F?.boss || q.fixed) return; G.nav.move(q, dx / d * k * dt * (q.hero ? 1 : 1.3), dz / d * k * dt * (q.hero ? 1 : 1.3)); }); if ((this.n = (this.n || 0) - dt) > 0) return; this.n = .3; G.dangers.push({ x: this.x, z: this.z, r: r + .3, left: .4, s: 0, c: 1, line: null, cone: null }); if ((this.odd = !this.odd)) this.all((q) => { if (near(q, this, r)) { this.bite(q, o.dmg ?? .55, 0, 0, { dot: !q.hero }); burst(G, this.X, q.x, .6, q.z, 8); } }); }
    want(h) { return null; } stop() { this.drop(this.pit); this.drop(this.rim); this.drop(this.mouth); }
  },
  /** Good places that are there from the start: they heal (does: 'heal'), quicken ('haste'), harden ('ward') or whet ('wrath'). bad: after that many breaths they turn, hurt, and rest. */
  spring: class extends Part {
    begin() { this.does = this.o.does || 'heal'; this.L = this.R.places(this.o.n || 3, this.o.by, this).map((p) => ({ ...p, r: this.o.r || 1.6, full: this.o.bad || 4, rest: 0, n: 0 })); for (const p of this.L) { p.ring = this.mark({ type: M.ring, x: p.x, z: p.z, r: p.r, c: mul(this.X.edge, .8), a: .8 }); p.sheet = this.mark({ type: this.X.floor, x: p.x, z: p.z, r: p.r * .98, y: .05, c: mul(this.X.c, .5), a: .8, add: this.X.glow ? 1 : 0 }); if (!this.o.by) p.k = this.solid({ x: p.x, z: p.z, s: .6, how: 'grow' }); p.l = this.lamp({ x: p.x, z: p.z, p: 10, r: 4.4 }); } }
    tick(dt) {
      const { G, X } = this, h = G.hero; for (const p of this.L) { if (!near(p, h, 15)) continue; const on = p.rest <= 0; p.l.p += ((on ? 10 : 1.5) - p.l.p) * dt * 3; if (p.ring) p.ring.a += ((on ? .8 : .15) - p.ring.a) * dt * 3; if (on && Math.random() < dt * 4) hang(G, X, p.x, p.z, p.r * .8, 1, .4); if (p.rest > 0) { p.rest -= dt; if (p.rest <= 0) p.full = this.o.bad || 4; continue; } if (h.dead || !near(p, h, p.r)) { p.n = 0; continue; } if ((p.n -= dt) > 0) continue; p.n = .8; if (p.full-- <= 0) { p.rest = this.o.rest || 22; if (this.o.bad) { this.bite(h, this.o.dmg ?? .8); burst(G, X, p.x, .3, p.z, 24, { v: 4 }); this.play('hit', p.x, p.z); this.say(1, IRE, 1); } continue; }
        this.play('run', p.x, p.z, .6); burst(G, X, p.x, .2, p.z, 9, { v: 1.4, r: .7 }); this.say(0, CALM, 1); this.said++; if (this.does === 'heal') G.mend(h, h.hpMax * (this.o.gives ?? .09)); else h.bless('rule_' + this.name, { haste: 'as', wrath: 'dmg', ward: 'armor', legs: 'speed' }[this.does] || this.does, this.o.gives ?? { haste: 22, wrath: 22, ward: 50, legs: 22 }[this.does] ?? 20, this.o.last || 9); }
    }
    want(h) { const need = this.does === 'heal' ? h.hp < h.hpMax * .6 : this.G.foes.some((f) => !f.dead && !f.asleep && (f.champion || f.F.boss) && near(f, h, 11)) && !h.blessings['rule_' + this.name]; if (!need) return null; let b = 9, s = null; for (const p of this.L) { if (p.rest > 0 || (this.o.bad && p.full <= 0)) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return s && b > s.r * .6 ? s : null; }
  },
  /** Bad places that are there from the start: to walk through costs, and auto-play goes round them. */
  mire: class extends Part {
    begin() { this.L = this.R.places(this.o.n || 6, this.o.by, this, 2.6).map((p) => ({ ...p, r: (this.o.r || 1.5) * rnd(.85, 1.2) })); for (const p of this.L) { this.mark({ type: M.blob, x: p.x, z: p.z, r: p.r * 1.15, y: .045, c: DARK, a: .75, add: 0 }); this.mark({ type: this.X.floor, x: p.x, z: p.z, r: p.r, y: .05, c: this.X.glow ? mul(this.X.c, .5) : mix(this.X.d, this.X.c, .35), a: .85, add: this.X.glow ? 1 : 0 }); for (let i = 0; i < 3; i++) { const a = i * 2.1 + rnd(0, 1); this.solid({ x: p.x + Math.sin(a) * p.r * .6, z: p.z + Math.cos(a) * p.r * .6, s: rnd(.25, .5), yaw: rnd(0, TAU) }); } } this.n = 0; }
    tick(dt) { const { G, X } = this, h = G.hero; for (const p of this.L) if (Math.random() < dt * 3 && near(p, h, 12)) hang(G, X, p.x, p.z, p.r * .8, 1, .3); if ((this.n -= dt) > 0) return; this.n = .3; this.k = (this.k || 0) + 1; for (const p of this.L) { if (!near(p, h, 9)) continue; G.dangers.push({ x: p.x, z: p.z, r: p.r + .1, left: .36, s: 0, c: 1, line: null, cone: null }); if (this.k % 2) this.all((q) => { if (near(q, p, p.r)) this.bite(q, (this.o.dmg ?? .7) * .4, 0, 0, { dot: true, slow: this.o.slow ?? 40 }); }); } }
  },
  /** Who stands still is taken by it: roots, salt, frost, hands. After so many seconds on one spot it bites; two steps are enough. */
  still: class extends Part {
    begin() { this.x = this.z = 0; this.t = 0; this.most = this.o.after || 3.2; this.L = []; }
    tick(dt) { const { G, X, o } = this, h = G.hero, awake = G.foes.some((f) => !f.dead && !f.asleep && near(f, h, 11)); if (h.dead || !awake || hyp(h.x - this.x, h.z - this.z) > 1) { this.x = h.x; this.z = h.z; this.t = 0; for (const k of this.L) this.drop(k); this.L = []; return; } this.t += dt; const u = this.t / this.most; if (u > .35 && this.L.length < (u - .35) * 11) { const a = this.L.length * 2.4, d = .75; this.L.push(this.solid({ x: this.x + Math.sin(a) * d, z: this.z + Math.cos(a) * d, s: rnd(.35, .6), yaw: a, in: .4 })); if (this.L.length === 1) { this.play('tell', this.x, this.z, .6); this.say(0); G.warn({ type: M.warn, x: this.x, z: this.z, r: 1.15, y: .07, c: X.edge, a: .8, life: this.most * .65, fout: .05 }); } } if (u < 1) return; this.said++; this.bite(h, o.dmg ?? 1.2); burst(G, X, this.x, .4, this.z, 20); this.play('hit', this.x, this.z); if (o.slow) G.afflict(h, 'slow', o.slow, 1.5); this.t = 0; for (const k of this.L) this.drop(k); this.L = []; }
  },
  /** Something in him fills, slowly (cold, thirst, dread), and empties near its cure: things by name, or fires the part lights. Full, it slows and hurts. */
  meter: class extends Part {
    begin() { this.v = 0; this.L = this.R.places(this.o.n || 6, this.o.by, this, 2).map((p) => ({ ...p, r: this.o.r || 2.6 })); const good = this.o.good || [3, 1.5, .5]; for (const p of this.L) { this.mark({ type: M.ring, x: p.x, z: p.z, r: p.r, c: mul(good, .6), a: .6 }); if (!this.o.by) { this.solid({ body: this.o.cure || 'flame', mat: 'plasma', x: p.x, z: p.z, s: .7, c: good, d: mul(good, .4) }); this.lamp({ x: p.x, z: p.z, c: mul(good, .33), p: 14, r: 5 }); } } this.ring = this.mark({ type: M.ring, x: 0, z: 0, r: .01, c: this.X.edge, a: 0 }); this.n = 0; }
    tick(dt) { const { G, X, o, ring } = this, h = G.hero, by = within(this.L, h); this.v = Math.max(0, Math.min(1.2, this.v + dt * (by ? -.45 : 1 / (o.sec || 24)))); if (ring) { ring.x = h.x; ring.z = h.z; ring.r = 1.5 - this.v * .75; ring.a = this.v > .35 ? (this.v - .2) * (this.v > .8 ? .7 + .3 * Math.sin(G.t * 9) : .8) : 0; } if (this.v > .5 && Math.random() < dt * 20 * this.v) hang(G, X, h.x, h.z, .7, 1, 1.4); if (this.v > .7 && !this.near) { this.near = true; this.say(0); this.play('tell', h.x, h.z, .6); } if (this.v < .3) this.near = false; if (this.v < 1 || (this.n -= dt) > 0 || h.dead) return; this.n = 1; this.said++; this.say(1, IRE, 1); this.bite(h, o.dmg ?? .45, 0, 0, { dot: true, slow: 35 }); burst(G, X, h.x, 1, h.z, 8); }
    want(h) { if (this.v < .72 && !(this.going && this.v > .2)) { this.going = false; return null; } let b = 14, s = null; for (const p of this.L) { const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } if (!s) return null; this.going = true; return b > s.r * .7 ? s : null; }
  },
  /** A thing to use: whoever walks up to it sets it off, he himself or auto-play when it is worth it. does: 'burst' (blows up round it), 'stun', 'heal', 'wrath', 'sweep' (a wave of it from here), 'light' (all of them seen and weakened), 'pull'. */
  thing: class extends Part {
    begin() { this.does = this.o.does || 'burst'; this.R0 = this.o.r || 4; this.L = this.R.places(this.o.n || 5, this.o.by, this).map((p) => ({ ...p, rest: 0 })); for (const p of this.L) { p.ring = this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.05, c: mul(this.o.good || this.X.edge, .9), a: .85 }); if (!this.o.by) p.k = this.solid({ x: p.x, z: p.z, s: this.o.size || .95, how: 'grow' }); p.l = this.lamp({ x: p.x, z: p.z, p: 7, r: 3.4 }); } }
    tick(dt) { const h = this.G.hero; for (const p of this.L) { if (p.off) continue; if (p.rest > 0) { p.rest -= dt; if (p.rest <= 0) { p.ring && (p.ring.a = .85); p.l.p = 7; } continue; } if (!h.dead && near(p, h, 1.35 + (p.block || 0)) && (this.worth(p) || this.does === 'heal' && h.hp < h.hpMax * .95 || !h.save?.auto)) this.use(p); } }
    crowd(p) { return this.G.foes.filter((f) => !f.dead && !f.asleep && near(f, p, this.R0)).length; }
    worth(p) { const h = this.G.hero; return this.does === 'heal' ? h.hp < h.hpMax * .6 : this.does === 'wrath' ? this.G.foes.some((f) => !f.dead && !f.asleep && near(f, h, 9)) : this.crowd(p) >= (this.o.min || 2) || this.G.foes.some((f) => f.F.boss && !f.dead && !f.asleep && near(f, p, this.R0)); }
    use(p) {
      const { G, X, o } = this, h = G.hero, r = this.R0; if (p.ring) p.ring.a = .12; p.l.p = 1; if (o.once) { p.off = true; this.drop(p.k); } else p.rest = o.rest || 16; this.say(0, WARM, 1); this.said++; this.play('hit', p.x, p.z); burst(G, X, p.x, .9, p.z, 34, { v: 5 }); glow(G, X, p.x, p.z, 1.6); G.stage.quake(.25, p.x, p.z);
      if (this.does === 'heal') return G.mend(h, h.hpMax * (o.gives ?? .3)); if (this.does === 'wrath') { h.bless('rule_' + this.name, 'dmg', o.gives ?? 30, o.last || 10); return; }
      const go = this.mark({ type: M.ring, x: p.x, z: p.z, r: .5, c: X.edge, a: 1, life: .5 }), hit = new Set(); G.during(.42, (_, u) => { if (go) go.r = .5 + r * u; for (let i = 0; i < 2; i++) { const a = rnd(0, TAU); fleck(G, X, p.x + Math.sin(a) * r * u, .3, p.z + Math.cos(a) * r * u, Math.sin(a) * 3, 2, Math.cos(a) * 3, 1.3); } for (const f of G.foes.slice()) { if (f.dead || f.asleep || hit.has(f) || !near(f, p, .5 + r * u + f.r)) continue; hit.add(f); const k = { burst: 2.4, sweep: 1.4, stun: .6, light: .4, pull: .5 }[this.does] ?? 1; this.bite(f, k * (o.dmg ?? 1), f.x - p.x, f.z - p.z, { knock: this.does === 'sweep' ? 9 : this.does === 'burst' ? 5 : 0 }); if (this.does === 'stun') G.afflict(f, 'stun', 0, o.last || 2, null); if (this.does === 'light') { G.afflict(f, 'weaken', 30, 5); G.afflict(f, 'slow', 40, 4); } if (this.does === 'pull') G.shove(f, p.x - f.x, p.z - f.z, 6); } }); stain(G, X, p.x, p.z, r * .6);
    }
    want(h) { let b = this.o.far || 6, s = null; for (const p of this.L) { if (p.off || p.rest > 0) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b && this.worth(p)) { b = d; s = p; } } return s; }
  },
  /** A thing that calls: as long as it stands and he is near, more come out of it. To walk up to it puts it out for good. calls: kind of the land's foes. */
  nest: class extends Part {
    begin() { this.L = this.R.places(this.o.n || 4, this.o.by, this).map((p) => ({ ...p, t: 2.5, n: 0, hold: 0 })); for (const p of this.L) { p.ring = this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.2, c: this.X.edge, a: .8 }); p.k = this.solid({ body: this.o.body || 'egg', x: p.x, z: p.z, s: this.o.size || 1.1 }); p.l = this.lamp({ x: p.x, z: p.z, p: 12 }); } }
    tick(dt) { const { G, X, o } = this, h = G.hero; for (const p of this.L) { if (p.off) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d > 12 || h.dead) continue; if (d < 1.7) { p.off = true; this.said++; this.say(1, CALM, 1); this.play('hit', p.x, p.z); burst(G, X, p.x, .8, p.z, 40, { v: 5 }); stain(G, X, p.x, p.z, 1.4); this.drop(p.k); this.drop(p.ring); this.drop(p.l); if (o.gives) G.mend(h, h.hpMax * o.gives); continue; } if ((p.t -= dt) > 0) { if (p.t < 1 && Math.random() < dt * 30) hang(G, X, p.x, p.z, .7, 1, 1); continue; } p.t = o.every || 8; if (p.n >= (o.most || 4) || !G.wardrobe.has(o.calls) || G.foes.filter((f) => !f.dead && !f.asleep).length > 14) continue; const a = Math.atan2(h.x - p.x, h.z - p.z) + rnd(-.8, .8), q = G.nav.free(p.x + Math.sin(a) * 1.3, p.z + Math.cos(a) * 1.3, 2); if (!q) continue; p.n++; this.say(0); this.play('tell', p.x, p.z, .8); burst(G, X, q.x, .3, q.z, 22, { v: 3 }); const f = G.spawn(o.calls, q.x, q.z, this.R.lvl, { asleep: false, thin: true }); f.yaw = a; f.runs = true; } }
    want(h) { let b = this.o.far || 9, s = null; for (const p of this.L) { if (p.off) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b && p.n) { b = d; s = p; } } return s && this.G.foes.filter((f) => !f.dead && !f.asleep && near(f, h, 2.4)).length < 4 ? s : null; }
  },
  /** What the dead leave. from: kinds (all if nothing is said); odds; does: 'pool' (hurts whoever stands in it), 'burst' (goes off after a moment), 'boon' (a light to pick up: heals), 'wrath' (the same, whets), 'rise' (somebody gets up again: calls). */
  dead: class extends Part {
    begin() { this.L = []; this.live = new Set(); this.does = this.o.does || 'pool'; this.of = this.o.from && new Set([].concat(this.o.from)); }
    tick(dt) {
      const { G, X, o } = this, h = G.hero; for (const f of G.foes) if (!f.F.boss && !f.sum && !f.again && (!this.of || this.of.has(f.kind))) this.live.add(f); for (const f of this.live) { if (!f.dead) { if (!G.foes.includes(f)) this.live.delete(f); continue; } this.live.delete(f); if (f.hp > 0 || Math.random() > (o.odds ?? .5) || this.L.length > 7) continue; this.leave(f); }
      for (let i = this.L.length - 1; i >= 0; i--) { const p = this.L[i]; p.t -= dt; if (p.t <= 0) { this.gone(p); this.L.splice(i, 1); continue; } if (Math.random() < dt * 5) hang(G, X, p.x, p.z, p.r * .7, 1, .4); if (p.good) { if (p.k) p.k.y = .55 + Math.sin(G.t * 3 + p.x) * .12; if (!h.dead && near(p, h, 1.1)) { if (this.does === 'boon') G.mend(h, h.hpMax * (o.gives ?? .08)); else h.bless('rule_' + this.name, 'dmg', o.gives ?? 18, o.last || 7); this.play('hit', p.x, p.z, .6); burst(G, X, h.x, 1, h.z, 14, { v: 2 }); this.gone(p); this.L.splice(i, 1); } continue; } if ((p.n -= dt) > 0) continue; p.n = .3; G.dangers.push({ x: p.x, z: p.z, r: p.r + .15, left: .36, s: 0, c: 1, line: null, cone: null }); if (near(p, h, p.r)) this.bite(h, (o.dmg ?? .7) * .3, 0, 0, { dot: true }); }
    }
    leave(f) {
      const { G, X, o } = this, x = f.x, z = f.z; this.play('tell', x, z, .5); this.say(0, WARM, 1); this.said++; if (this.does === 'burst') { const r = o.r || 1.7, w = o.warn || .9; G.warn({ type: M.warn, x, z, r, y: .07, c: X.edge, a: .8, life: w, fout: .05 }); const k = this.solid({ x, z, s: .55, life: w + .1, in: w * .8, how: 'pop' }); void k; G.after(w, () => { burst(G, X, x, .5, z, 30, { v: 5 }); glow(G, X, x, z, 1.3); stain(G, X, x, z, r); this.play('hit', x, z, .9); this.all((q) => { if (near(q, { x, z }, r + q.r)) this.bite(q, o.dmg ?? 1, q.x - x, q.z - z, { knock: 5 }); }); }); return; }
      if (this.does === 'rise') { if (!G.wardrobe.has(o.calls || f.kind) || G.over) return; G.after(o.warn || 1.4, () => { if (G.over) return; const p = G.nav.free(x, z, 1.5); if (!p) return; burst(G, X, x, .3, z, 24, { v: 3 }); this.play('hit', x, z); const u = G.spawn(o.calls || f.kind, p.x, p.z, f.lvl, { asleep: false, pack: f.pack, thin: true }); u.again = true; u.hp = u.hpMax *= .5; }); this.mark({ type: X.floor, x, z, r: 1, c: X.c, a: .7, life: 1.5 }); return; }
      const good = this.does === 'boon' || this.does === 'wrath', r = good ? .5 : o.r || 1.2; this.L.push({ x, z, r, good, n: .3, t: o.stay || (good ? 14 : 5), k: this.solid(good ? { x, y: .5, z, s: .34, spin: 2, how: 'pop' } : { x, z, s: .4 }), m: this.mark({ type: good ? M.ring : X.floor, x, z, r: good ? .6 : r, c: good ? X.edge : mul(X.c, .8), a: .8, add: good || X.glow ? 1 : 0 }), l: good ? this.lamp({ x, z, p: 6, r: 3 }) : null });
    }
    gone(p) { this.drop(p.k); this.drop(p.m); this.drop(p.l); }
    want(h) { let b = 5, s = null; for (const p of this.L) { if (!p.good || (this.does === 'boon' && h.hp > h.hpMax * .9)) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return s; }
  },
  /** Everything goes quiet: whoever stands still has not been there. Who moves is heard: the foes about are quicker for a while, and those named in `who` have come a step nearer in the silence anyhow. */
  hush: class extends Clock {
    get D() { return { tell: 2.1, last: 1.7 }; }
    ear(k, s = .25) { const A = this.G.audio, g = A?.master?.gain; if (g && A.ac) g.setTargetAtTime(A.vol.master * k, A.ac.currentTime, s); }
    about(r = 19, who = this.o.who) { const h = this.G.hero, L = who && [].concat(who); return this.G.foes.filter((f) => !f.dead && (L ? L.includes(f.kind) : !f.asleep) && near(f, h, r)); }
    shelter() { const { G } = this; return G.hero.dead || (G.boss && !G.boss.dead && !this.o.boss) ? false : undefined; }
    told() { const h = this.G.hero; this.ear(.10, .35); this.seen = false; this.ring = this.mark({ type: M.ring, x: h.x, z: h.z, r: 1.1, c: this.X.edge, a: 0 }); }
    coming(dt, u) { const h = this.G.hero; this.R.light(1 - .42 * u, 1 - .10 * u); if (this.ring) { this.ring.x = h.x; this.ring.z = h.z; this.ring.a = u * .8; this.ring.r = 1.9 - .8 * u; } }
    start() { const { G } = this, h = G.hero; this.x = h.x; this.z = h.z; this.loud = 0; this.ear(.02, .08); if (this.o.who) for (const f of this.about()) { const dx = h.x - f.x, dz = h.z - f.z, d = hyp(dx, dz), l = Math.min(1.9, d - 2); if (l < .3) continue; G.during(.32, (t) => G.nav.move(f, dx / d * l * t / .32, dz / d * l * t / .32)); f.yaw = Math.atan2(dx, dz); G.after(.32, () => { G.stage.quake(.18, f.x, f.z); this.play('hit', f.x, f.z, 1); }); } }
    during(dt) { const { G } = this, h = G.hero; if (this.ring) { this.ring.x = h.x; this.ring.z = h.z; } const v = hyp(h.x - this.x, h.z - this.z) / Math.max(dt, .001); this.x = h.x; this.z = h.z; if (this.seen || h.dead || this.t < .25) return; if (v > 1.3 && !(h.busy > 0)) this.loud += dt; if (this.loud < .22) return; this.seen = true; this.ear(1, .05); this.say(3, IRE, 1.2); if (this.ring) this.ring.c = [2.2, .5, .2]; for (const f of this.about()) { f.wake?.(); f.bless?.('hush', 'speed', 60, 5); G.voice(f, 'attack'); } }
    stop() { const h = this.G.hero; this.R.light(1, 1); this.ear(1, .5); this.drop(this.ring); if (!this.seen && !h.dead) h.bless('rule_' + this.name, 'dmg', this.o.gives ?? 24, 9); }
    /** Auto-play holds its breath, unless somebody is at its throat already. */
    want(h) { if (!(this.state === 2 || (this.state === 1 && this.wait < .25)) || this.seen || this.G.foes.some((f) => !f.dead && !f.asleep && near(f, h, 2.1))) return null; const q = this.here ||= {}; q.x = h.x; q.z = h.z; return q; }
    clear() { this.ear(1, .2); super.clear(); }
  },
};
/** What is hunted shows itself on the way (beast.js). */
KIND.beast = beast(Part, Clock);
export const RULES = Object.keys(KIND);
/**
 * rule({ name: { kind, of, says: [...], ... } }, { stages, more, own }).
 *   stage: 1 or 2   a part begins only when the guardian turns that far; stages: { 1: ['tide'], 2: ['tide', 'fall'] } lets parts go off at once when he turns, says: ['...', '...'] is said then
 *   more(R, dt)     your own handiwork, each frame; R.part.<name> are the parts; own: kind name -> class to add a kind of your own
 */
export function rule(parts, o = {}) {
  for (const k in parts) if (!KIND[parts[k].kind] && !o.own?.[parts[k].kind]) throw new Error(`quick: no rule of kind '${parts[k].kind}' (${k}). There are: ${RULES.join(' ')}`);
  return class Rule {
    constructor(G) { this.G = G; this.lvl = G.night?.lvl || G.hero?.lvl || 1; this.bite = foeBite(o.bite || 12, this.lvl, G.night); this.phase = 0; this.legs = { x: 0, z: 0, t: 0, no: 0, seen: 0 }; this.spears = []; this.taken = []; this.lit = [1, 1]; this.part = {}; for (const k in parts) this.part[k] = new (o.own?.[parts[k].kind]?.(Part, Clock) || KIND[parts[k].kind])(this, k, parts[k]); this.list = Object.values(this.part); if (!G.wild) G.wild = this; o.begin?.(this); }
    drop() {}
    /** Who has done it, for the hero's book of deaths: the guardian, or the next one who is alive. */
    blame() { const { G } = this; return G.boss && !G.boss.dead ? G.boss : G.foes.find((f) => !f.dead) || null; }
    /** Where things of a rule stand: at the land's own things of that name, or free spots in its rooms, never in the first and never two in one place. */
    places(n, by, part, off = 0) { const { G } = this, R = G.A.rooms.filter((r) => r !== G.A.rooms[0]), out = [], ok = (x, z) => ![...this.taken, ...out].some((p) => hyp(p.x - x, p.z - z) < 4.5); if (by) { const L = [].concat(by), P = G.A.props.filter((p) => L.includes(p.m) && !p.gone); for (const p of P.sort(() => Math.random() - .5)) { if (out.length >= Math.max(n, 12)) break; const q = G.nav.free(p.x, p.z, 2.5); if (q && ok(p.x, p.z)) out.push({ x: q.x, z: q.z, block: hyp(q.x - p.x, q.z - p.z), p }); } } for (let k = 0; k < n * 14 && !out.length || (!by && out.length < n && k < n * 14); k++) { const r = R[(k + Math.floor(part.dial('room', 0, 9))) % R.length] || G.A.rooms[0], w = (r.w || r.r * 2 || 8) * .36, q = G.nav.free(r.cx + rnd(-w, w), r.cz + rnd(-w, w), 3); if (q && ok(q.x, q.z) && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => G.nav.ok(q.x + a * .8, q.z + b * .8))) out.push(q); } this.taken.push(...out); void off; return out; }
    /** The light of the whole place, times: moon and sky, and how bright the picture is. */
    light(k, e) { if (Math.abs(k - this.lit[0]) + Math.abs(e - this.lit[1]) < .01) return; this.lit = [k, e]; const S = this.G.stage, m = S.mooded; if (!m) return; S.moon.intensity = m.moonK * k; S.hemi.intensity = m.hemi * (k < 1 ? .25 + .75 * k : .7 + .3 * k); S.S.environmentIntensity = m.env * Math.min(1.3, k); S.post.mOut.uniforms.uExp.value = m.exp * e; }
    update(dt) { const { G } = this, b = G.boss, h = G.hero; if (!G.live || G.over || !h) { if (G.over && !this.ended) { this.ended = true; for (const p of this.list) { if (p.state === 2 || p.state === 1) p.stop?.(); p.clear(); } this.light(1, 1); h && (h.amp = 0); } return; } const ph = b?.phase || 0; if (ph > this.phase) { this.phase = ph; const L = [].concat(o.stages?.[ph] || []), t = [].concat(o.says || [])[ph - 1]; if (t) { this.spoke = G.t; G.banner(t, IRE, 1.4); } for (const p of this.list) if (p.o.stage && p.o.stage <= ph) p.on = true; for (const k of L) this.part[k]?.now?.(); } if (h.dead) return; for (const p of this.list) if (p.on) p.tick(dt); o.more?.(this, dt); }
    /** The door to auto-play. What keeps him alive comes first; nothing holds him who gets nowhere. */
    fetch(h) { const { G, legs: L } = this; if (G.t < L.no) return null; let t = null; for (const p of this.list) if (p.on && (t = p.want(h))) break; if (!t || !G.nav.ok(t.x, t.z)) return null; if (G.t - L.seen > .5 || hyp(h.x - L.x, h.z - L.z) > .5) { L.x = h.x; L.z = h.z; L.t = G.t; } if (L.goal !== t) { L.goal = t; L.from = G.t; } L.seen = G.t; if (hyp(t.x - h.x, t.z - h.z) < .15) { L.t = G.t; (L.here ||= {}).x = h.x; L.here.z = h.z; if (G.t - L.from < 7) return L.here; } if (G.t - L.t > 1.5 || G.t - L.from > 7) { L.no = G.t + 5; L.goal = null; return null; } return t; }
    clear() { for (const p of this.list) p.clear(); this.light(1, 1); if (this.G.hero) this.G.hero.amp = 0; if (this.G.wild === this) this.G.wild = null; o.end?.(this); }
  };
}
