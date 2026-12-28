// Only here: the labyrinth minds its doors. The way one has come by grows shut behind one, for good a quarter of a minute, and nothing that was following gets through; the way one is about to take stands grown over and opens before one does. For every door it shuts it opens a small one with something in it.
// And the sexton has his hall measured again in every phase: hedges of root, each time to another drawing. Never on top of anybody, and never so that a way is lost: before anything stays shut it is asked whether every room that is left can still be reached.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { burst, stain, mul, rnd } from '../quick/matter.js';
const CALM = '#d8ecd0', IRE = '#ff9a7a', hyp = Math.hypot, U = 4, CELL = .5, SHUT = 15, EARLY = 1.1, OPENS = 4.6;
/** Everything that is about, but for what sleeps. */
const folk = (G) => [G.hero, ...G.allies.filter((a) => !a.dead), ...G.foes.filter((f) => !f.dead)];
const clear = (G, x, z, r) => !folk(G).some((u) => hyp(u.x - x, u.z - z) < r + (u.r || .4));
/** Roots over some cells of the walkable map; give() lets them go again. */
const bar = (G, L, r = .5) => { const N = G.nav, was = []; for (const [x, z] of L) for (let v = -r; v <= r; v += CELL * .5) for (let u = -r; u <= r; u += CELL * .5) { if (u * u + v * v > r * r + .01) continue; const i = N.i(x + u, z + v); if (i >= 0 && N.g[i]) { N.g[i] = 0; was.push(i); } } const turn = () => { G.goal = null; G.fieldT = 0; }; turn(); return () => { for (const i of was) N.g[i] = 1; was.length = 0; turn(); }; };
/** Whether he can still get to everything he has before him, and to whatever lies about and is his. */
const whole = (G) => { const h = G.hero, N = G.nav, F = N.field(h.x, h.z), to = (x, z) => { const p = N.free(x, z, 3); return !p || F[N.i(p.x, p.z)] < 1e8; }; for (const r of G.route.slice(G.leg)) if (!to(r.cx, r.cz)) return false; if (G.A.boss && !to(G.A.boss.cx, G.A.boss.cz)) return false; if (G.portal && !to(G.portal.x, G.portal.z)) return false; for (const o of G.loot.all) if (o.want && hyp(o.x - h.x, o.z - h.z) < 18 && !to(o.x, o.z)) return false; for (const p of G.A.props) if (((p.chest && !p.open) || (p.shrine && !p.used)) && hyp(p.x - h.x, p.z - h.z) < 18 && !to(p.x, p.z)) return false; return true; };

const doors = (Part) => class extends Part {
  begin() { this.room = null; this.cool = 6; this.door = null; this.veil = null; this.gift = null; this.lx = null; }
  at(x, z) { return this.G.A.at(Math.floor(x / U), Math.floor(z / U)); }
  /** The passage between two rooms, seen from the second: where it lets one out, which way it runs, how wide it is, how long. */
  road(from, to) {
    for (const [p, a, b, q] of this.G.A.roads) { const s = this.at(...p), e = this.at(...q), back = s === to && e === from; if (!back && !(s === from && e === to)) continue; const [i, o] = back ? [b, a] : [a, b], l = hyp(o[0] - i[0], o[1] - i[1]) || 1, ux = (o[0] - i[0]) / l, uz = (o[1] - i[1]) / l; let w = 0; for (const k of [-1, 1]) for (let d = .25; d < 5; d += .25) { if (!this.G.nav.ok(o[0] - ux * l * .5 - uz * d * k, o[1] - uz * l * .5 + ux * d * k)) break; w = Math.max(w, d); } return { x: o[0], z: o[1], ux, uz, l, w: Math.max(1.2, w + .35) }; } return null;
  }
  /** A curtain of roots right across, two deep. */
  curtain(x, z, ux, uz, w, o = {}) { const L = []; for (let r = 0; r < 2; r++) for (let d = -w + r * .3; d <= w; d += .62) { const px = x - uz * d + ux * (r - .5) * .55, pz = z + ux * d + uz * (r - .5) * .55; L.push(this.solid({ body: Math.random() < .8 ? 'root' : 'bramble', x: px, z: pz, y: -.1, s: rnd(1.75, 2.35), yaw: rnd(0, 6.283), c: r ? [.56, .40, .27] : [.42, .28, .19], d: [.15, .095, .06], in: rnd(.5, 1.0), out: rnd(.35, .7), how: 'rise', bye: 'rise', ...o })); } for (let d = -w + .5; d <= w; d += 1.1) L.push(this.solid({ body: 'crest', x: x - uz * d, z: z + ux * d, y: rnd(.5, 1.3), s: rnd(.5, .8), yaw: rnd(0, 6.283), mat: 'plasma', c: [.95, 1.2, .86], d: [.30, .38, .27], in: 1.2, how: 'grow', bye: 'pop' })); return L; }
  shake(x, z, w, ux, uz, n = 26) { const { G, X } = this; for (let i = 0; i < 5; i++) { const d = rnd(-w, w); burst(G, X, x - uz * d, rnd(.2, 1.4), z + ux * d, n / 5 | 0, { v: 2.4, up: 2 }); } }
  shut(r) {
    const { G } = this, k = r.l * .5, x = r.x - r.ux * k, z = r.z - r.uz * k; if (!clear(G, x, z, r.w + .5)) return false; const L = []; for (let d = -r.w; d <= r.w; d += .4) L.push([x - r.uz * d, z + r.ux * d]); const give = bar(G, L, .62); if (!whole(G)) { give(); return false; } give();
    // first one hears it
    const D = this.door = { ...r, x, z, L, t: 0, up: 0, all: [this.mark({ type: M.line, x, z, yaw: Math.atan2(-r.uz, r.ux), l: r.w, w: .9, y: .05, c: [.030, .022, .016], a: .1, p: 1, add: 0, fin: .4 })] }; this.play('tell', x, z, 1.1, .8); this.say(0, CALM, 1.5); this.said++; this.shake(x, z, r.w, r.ux, r.uz); G.stage.quake(.16, x, z); return D;
  }
  open() { const D = this.door; if (!D) return; this.door = null; D.give?.(); for (const m of D.all) this.drop(m); if (D.up) { this.play('run', D.x, D.z, 1, .9); this.shake(D.x, D.z, D.w, D.ux, D.uz); } this.cool = rnd(7, 12); this.close(); }
  /** What it gives for what it has taken: somewhere near the floor opens, and there it lies. */
  give() { const { G, X } = this, [p] = this.reach(1, 7, 4, 2.6); if (!p) return; this.gift = { ...p, all: [this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.0, c: [1.2, 1.5, 1.05], a: .9, fin: .5 }), this.mark({ type: M.crack, x: p.x, z: p.z, r: 1.3, c: [.03, .022, .016], a: 1.2, add: 0, fin: .4 }), this.solid({ body: 'blister', mat: 'plasma', x: p.x, z: p.z, y: .1, s: .62, c: [.95, 1.2, .82], d: [.32, .40, .27] }), ...[0, 1, 2, 3].map((i) => this.solid({ body: 'root', x: p.x + Math.sin(i * 1.57) * .5, z: p.z + Math.cos(i * 1.57) * .5, s: .62, yaw: i * 1.57 + 3.14, c: [.62, .52, .40], d: [.18, .14, .10], how: 'rise' })), this.lamp({ x: p.x, z: p.z, y: .8, p: 15 })] }; this.play('run', p.x, p.z, .8, 1.3); burst(G, X, p.x, .3, p.z, 18, { v: 2.5, up: 2 }); }
  close() { if (!this.gift) return; for (const m of this.gift.all) this.drop(m); this.gift = null; }
  take() { const { G, X } = this, h = G.hero, p = this.gift; this.close(); this.play('hit', p.x, p.z, .8, 1.4); burst(G, X, p.x, .7, p.z, 26, { v: 4, up: 3 }); stain(G, X, p.x, p.z, .9); G.mend(h, h.hpMax * .14); h.bless('rule_' + this.name, 'speed', 10, 10); G.loot.drop(p.x, p.z, { gold: G.loot.coins(2, 6, G.lvl) }); }
  /** The way ahead: grown over, until he is nearly there. */
  ahead() {
    const { G } = this, h = G.hero, to = G.route[G.leg], here = this.room, V = this.veil;
    if (V) { const d = hyp(V.x - h.x, V.z - h.z); if (d < OPENS || d > 24 || V.to !== to) { this.veil = null; for (const m of V.all) this.drop(m); if (d < 9) { this.play('run', V.x, V.z, 1, 1.1); this.shake(V.x, V.z, V.w, V.ux, V.uz, 34); if (this.said < 4 && G.t - (this.R.spoke ?? -9) > 1.6) { this.R.spoke = G.t; this.said++; G.banner(this.o.says[1], CALM, 1.3); } } } return; }
    if (!to || here === null || to.id === here || (this.done === `${here}:${to.id}`)) return; const r = this.road(to.id, here); if (!r) return; const x = r.x - r.ux * .9, z = r.z - r.uz * .9, d = hyp(x - h.x, z - h.z); if (d < 7 || d > 17 || !clear(G, x, z, r.w)) return;
    this.done = `${here}:${to.id}`; this.veil = { ...r, x, z, to, all: this.curtain(x, z, r.ux, r.uz, r.w) };
  }
  tick(dt) {
    const { G } = this, h = G.hero, T = this.at(h.x, h.z), D = this.door, busy = G.boss && !G.boss.asleep; if (this.lx !== null && hyp(h.x - this.lx, h.z - this.lz) > 7) this.open(); this.lx = h.x; this.lz = h.z;          // he has been put somewhere else
    if (T >= 0 && T < 1000 && T !== this.room) { this.behind = this.room === null ? null : this.road(this.room, T); this.room = T; }
    if (!busy) this.ahead(); else if (this.veil) { for (const m of this.veil.all) this.drop(m); this.veil = null; }
    if (D) {
      D.t += dt; if (!D.up) { if (D.all[0]) D.all[0].a = Math.min(1.2, D.t * 1.3); if (D.t < EARLY) return; if (!clear(G, D.x, D.z, D.w + .2)) { if (D.t > EARLY + 2.5) this.open(); return; } D.up = 1; D.give = bar(G, D.L, .62); if (!whole(G)) { this.open(); return; } D.all.push(...this.curtain(D.x, D.z, D.ux, D.uz, D.w)); this.play('hit', D.x, D.z, 1.1, .8); G.stage.quake(.3, D.x, D.z); this.shake(D.x, D.z, D.w, D.ux, D.uz, 50); this.give(); return; }
      if (Math.random() < dt * 3) { const d = rnd(-D.w, D.w); burst(G, this.X, D.x - D.uz * d, rnd(.3, 1.6), D.z + D.ux * d, 2, { v: 1 }); } if (this.gift && hyp(this.gift.x - h.x, this.gift.z - h.z) < 1.2) this.take(); if (D.t > SHUT + EARLY || busy) this.open(); return;
    }
    if ((this.cool -= dt) > 0 || busy || !this.behind) return; const r = this.behind, d = (h.x - r.x) * r.ux + (h.z - r.z) * r.uz; if (d < 2.6) return; this.behind = null; if (!this.shut(r)) this.cool = 2;
  }
  want(h) { const p = this.gift; return p && !this.G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 6) ? p : null; }
  clear() { const D = this.door; this.door = null; D?.give?.(); this.veil = this.gift = null; super.clear(); }
};

/** What he draws, each line from here to there, in shares of the hall: a triangle that does not close, and a star with one arm too long. */
const PLANS = [[[-.62, -.10, -.12, -.62], [.20, -.60, .66, -.02], [.44, .42, -.36, .50]], [[-.24, -.24, -.78, -.52], [.22, -.28, .50, -.80], [.28, .22, .74, .58], [-.22, .30, -.44, .84]]];
const angles = (Part) => class extends Part {
  begin() { this.n = 0; this.L = []; this.wait = 0; }
  now() { this.off(); this.plan = PLANS[this.n++ % PLANS.length]; const { G } = this, B = G.A.boss, half = Math.min(B.w, B.h) * U / 2; this.t = 0; this.up = false; this.said++; this.turn = this.dial('turn', -.25, .25) + this.n * .4; const s = Math.sin(this.turn), c = Math.cos(this.turn), P = (u, v) => [B.cx + (u * c - v * s) * half, B.cz + (u * s + v * c) * half]; this.L = this.plan.map(([a, b, d, e]) => { const [x0, z0] = P(a, b), [x1, z1] = P(d, e), l = hyp(x1 - x0, z1 - z0), yaw = Math.atan2(x1 - x0, z1 - z0); G.dangers.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: l / 2 + .2, left: 1.7, s: Math.sin(yaw), c: Math.cos(yaw), line: { l: l / 2, w: .8 }, cone: null }); return { x0, z0, x1, z1, l, all: [this.mark({ type: M.line, x: (x0 + x1) / 2, z: (z0 + z1) / 2, yaw, l: l / 2, w: .75, y: .06, c: [.03, .022, .016], a: 1.2, p: 1, add: 0, fin: .3 }), this.mark({ type: M.line, x: (x0 + x1) / 2, z: (z0 + z1) / 2, yaw, l: l / 2, w: .16, y: .08, c: [1.4, 1.75, 1.2], a: .9, p: 1, life: 1.7, fin: .3 })] }; }); this.play('tell', B.cx, B.cz, 1.2, .7); }
  tick(dt) {
    if (!this.L.length) return; const { G } = this, b = G.boss; if (!b || b.dead) return this.off(); this.t += dt; if (this.up || this.t < 1.5) return; this.up = true; G.stage.quake(.5, b.x, b.z);
    for (const W of this.L) { const C = []; for (let d = .2; d < W.l; d += .5) { const x = W.x0 + (W.x1 - W.x0) * d / W.l, z = W.z0 + (W.z1 - W.z0) * d / W.l; if (!G.nav.ok(x, z) || !clear(G, x, z, 1.0)) continue; C.push([x, z]); W.all.push(this.solid({ body: 'root', x: x + rnd(-.12, .12), z: z + rnd(-.12, .12), y: -.1, s: rnd(1.0, 1.35), yaw: rnd(0, 6.283), c: [.54, .39, .26], d: [.15, .10, .065], in: rnd(.25, .6), how: 'rise' })); if (Math.random() < .3) burst(G, this.X, x, .4, z, 5, { v: 2.5 }); } W.give = bar(G, C, .4); const N = G.nav, F = N.field(G.hero.x, G.hero.z), p = N.free(b.x, b.z, 3); if (p && F[N.i(p.x, p.z)] > 1e8) { W.give(); W.give = null; } this.play('hit', (W.x0 + W.x1) / 2, (W.z0 + W.z1) / 2, .8, rnd(.7, 1)); }
  }
  off() { for (const W of this.L) { W.give?.(); for (const m of W.all) this.drop(m); } this.L = []; }
  clear() { this.off(); super.clear(); }
};
/** His hall is where his clock is: whoever has drawn him through half the labyrinth finds that he has measured the way back. */
const measured = (R, dt) => {
  const { G } = R, b = G.boss, h = G.hero, B = G.A.boss; if (!b || b.dead || b.asleep || !B) return; R.away = hyp(b.x - B.cx, b.z - B.cz) > 15 || hyp(b.x - h.x, b.z - h.z) > 21 ? (R.away || 0) + dt : 0; if (R.away < 1.4 || b.busy > 0) return; const p = G.nav.free(B.cx - 2.4, B.cz - 2.4, 6); if (!p) return; R.away = -6;
  const X = R.part.doors.X, hole = (x, z) => { burst(G, X, x, .6, z, 44, { v: 4, up: 3, r: 1.2 }); G.fx.m.add({ type: M.crack, x, z, r: 2.2, y: .07, c: [.03, .022, .016], a: 1.4, life: 6, fout: 2, add: 0 }); }; hole(b.x, b.z); b.x = p.x; b.z = p.z; b.vx = b.vz = 0; hole(p.x, p.z); R.part.doors.play('tell', p.x, p.z, 1, .7); G.banner('He has measured the way back', IRE, 1.2);
};
export const Closing = rule({
  doors: { kind: 'doors', of: 'roots', c: [.50, .36, .24], d: [.15, .10, .06], edge: [.85, 1.1, .76], says: ['The way behind you closes. Politely', 'It opens. It was expecting you'] },
  angles: { kind: 'angles', of: 'roots', c: [.48, .34, .22], d: [.14, .09, .055], edge: [.85, 1.1, .76] },
}, { own: { doors, angles }, stages: { 1: ['angles'], 2: ['angles'] }, more: measured, says: ['He has the hall measured again', 'Four corners. He counts five'] });
