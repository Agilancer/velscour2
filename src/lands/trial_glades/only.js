// Only here: the trials. Every glade has a light, a rule told in one line, and a prize. The light of the whole picture goes over into that of the glade one walks into, and between them it is dark. Five of them are waiting; the lamp tree has five lamps.
// Auto-play stands a trial when he is not hurt; whoever goes by goes by. And the withy men: they do not move as long as one looks at them.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { GLADES } from './kit.js'; import { burst, matter, stain } from '../quick/matter.js';
const hyp = Math.hypot, near = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < r * r, rnd = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2, mul = (c, k) => c.map((v) => v * k), FIVE = ['One', 'Two', 'Three', 'Four', 'All five'];
/** name, the rule in one line, what it says when it is done; touch: how many of its things are to be walked up to (in turn: one of them shines), hold: seconds in or beside one, last: seconds to live through. */
const TRIALS = {
  wolf: { name: 'Wolf Moon', rule: 'While it lies in the well they run faster. Put it out', hold: 1.3, css: '#dfeaff' },
  druid: { name: 'The Druid Circle', rule: 'Touch the stone that shines', touch: 3, css: '#ffd976' },
  fey: { name: 'The Fey Ring', rule: 'Step into the ring, and stay', hold: 3.6, inside: true, css: '#d9a0ff' },
  thorn: { name: 'Creeping Thorns', rule: 'They come up where you stand. Tear out the hearts', touch: 2, each: true, css: '#ff8a7a' },
  wicker: { name: 'The Effigies', rule: 'Burn them, and do not turn your back', touch: 3, each: true, css: '#9affdf' },
  vigil: { name: 'The Lantern Vigil', rule: 'It gets dark. Stay with the lamps', last: 11, css: '#ffc27a' },
};
const DARK = { k: .84, e: 1 }, LIGHT = { k: 1.12, e: 1.05 };
const trials = (Part) => class extends Part {
  begin() {
    const { G } = this; this.passed = 0; this.tone = [0, 0, 0]; this.mix = 0; this.c0 = null; this.L = []; this.stuff = {}; const seen = new Set();
    for (const R of G.A.rooms) {
      const kind = R.kind, L = GLADES[kind], w = R.w * G.A.U / 2, d = R.h * G.A.U / 2; if (!L) continue; const Q = G.A.props.filter((p) => p.m === L.m && !p.gone && Math.abs(p.x - R.cx) < w && Math.abs(p.z - R.cz) < d); if (!Q.length) continue;
      const things = Q.map((p) => { const q = G.nav.free(p.x, p.z, 2.5) || p; return { x: kind === 'fey' ? p.x : q.x, z: kind === 'fey' ? p.z : q.z, px: p.x, pz: p.z, on: true }; }), waits = !seen.has(kind) && seen.size < 5; if (waits) seen.add(kind); this.L.push({ kind, x: R.cx, z: R.cz, r: Math.min(w, d) + 1.5, T: TRIALS[kind], waits, things, t: 0, n: 0, hold: 0 });
    }
    for (const g of this.L) if (g.waits) { const c = GLADES[g.kind].c; for (const p of g.things) p.ring = this.mark({ type: M.ring, x: p.px, z: p.pz, r: g.kind === 'fey' ? 1.75 : 1.25, c: mul(c, 1.4), a: g.kind === 'druid' ? .15 : .7 }); }
    const T = G.A.props.find((p) => p.m === 'v_trial_great'); this.tree = T || null; this.lampsUp = [];
  }
  /** The colour of the picture: moon, sky and mist go over into that of the glade. k 0: the dark between. */
  wear(dt) {
    const S = this.G.stage, m = S.mooded, h = this.G.hero; if (!m) return; const F = S.post.mFog.uniforms; if (!this.c0) this.c0 = { moon: S.moon.color.clone(), sky: S.hemi.color.clone(), fog: F.uFogC.value.clone(), low: F.uLow.value.clone() };
    let g = null, k = 0; for (const q of this.L) { const d = hyp(q.x - h.x, q.z - h.z), u = Math.max(0, Math.min(1, (q.r + 2 - d) / 4)); if (u > k) { k = u; g = q; } } this.here = k > .5 ? g : null; const vig = g?.kind === 'vigil', goal = g ? GLADES[g.kind].c : this.tone, a = Math.min(1, dt * 2.6); this.mix += (k - this.mix) * a; for (let i = 0; i < 3; i++) this.tone[i] += (goal[i] - this.tone[i]) * Math.min(1, dt * 3.4);
    const c = this.tone, x = this.mix * (vig ? .45 : .72), top = Math.max(...c, .01), t = c.map((v) => v / top), C = this.c0, to = (o, b, s) => o.setRGB(b.r + (t[0] * s - b.r) * x, b.g + (t[1] * s - b.g) * x, b.b + (t[2] * s - b.b) * x);
    to(S.moon.color, C.moon, .95); to(S.hemi.color, C.sky, .34); const f = Math.max(C.fog.r, C.fog.g, C.fog.b) * 1.1, l = Math.max(C.low.r, C.low.g, C.low.b) * 1.1; to(F.uFogC.value, C.fog, f); to(F.uLow.value, C.low, l);
    const L = vig && g.waits && !g.done && g.t > 0 ? { k: .30, e: .86 } : { k: DARK.k + (LIGHT.k - DARK.k) * this.mix, e: DARK.e + (LIGHT.e - DARK.e) * this.mix }; this.lk = (this.lk ?? L.k) + (L.k - (this.lk ?? L.k)) * a; this.le = (this.le ?? L.e) + (L.e - (this.le ?? L.e)) * a; this.R.light(this.lk, this.le);
  }
  hunted(g) { return this.G.foes.some((f) => !f.dead && !f.asleep && near(f, g, g.r + 2)); }
  spark(p, kind, n = 16) { const X = this.stuff[kind] ||= matter('light', { c: mul(GLADES[kind].c, 1.6) }, this.dial); burst(this.G, X, p.x, .6, p.z, n, { v: 2.4, up: 4 }); if (n > 4) this.mark({ type: M.ring, x: p.x, z: p.z, r: 2.6, c: GLADES[kind].c, a: .9, life: .7 }); }
  next(g) { const L = g.things.filter((p) => p.on); g.at = L.length ? L[Math.floor(Math.random() * L.length)] : null; for (const p of g.things) if (p.ring) p.ring.a = p === g.at ? 1 : g.T.each ? (p.on ? .7 : .08) : .15; }
  done(g) {
    const { G } = this, h = G.hero; g.done = true; this.passed++; for (const p of g.things) { this.drop(p.ring); p.ring = null; } this.play('hit', h.x, h.z); G.stage.quake(.18, h.x, h.z); this.spark(h, g.kind, 34); this.R.spoke = G.t; G.banner(`${FIVE[Math.min(4, this.passed - 1)]} of five`, g.T.css, 1.6);
    G.mend(h, h.hpMax * .5); h.bless('rule_' + this.name, 'dmg', 6 * this.passed, 9999); G.after(.3, () => { const p = G.nav.free(g.x, g.z, 3) || h; G.loot.drop(p.x, p.z, { gold: G.loot.coins(14, 34, G.lvl) }); G.loot.extra({ x: p.x + .8, z: p.z, lvl: G.lvl, F: {} }, 0); });
    for (const f of G.foes) if (!f.dead && !f.asleep && near(f, g, g.r + 2)) { G.afflict(f, 'stun', 0, 1.6); G.afflict(f, 'weaken', 30, 6); } this.lamps5();
  }
  /** The tree in the last glade: as many of its lamps burn as trials have been passed. */
  lamps5() { const T = this.tree; if (!T) return; while (this.lampsUp.length < this.passed) { const i = this.lampsUp.length, a = -.9 + i * .45, c = Object.values(GLADES)[i].c; this.lampsUp.push(this.lamp({ x: T.x + Math.sin(a + (T.yaw || 0)) * 2.6, y: 3.6 + (i % 2) * .9, z: T.z + Math.cos(a + (T.yaw || 0)) * 2.6, c: mul(c, .8), p: 20, r: 7, halo: .8 })); } }
  step(g, dt) {
    const { G } = this, h = G.hero, T = g.T; if (!g.t) { g.t = .001; this.R.spoke = G.t; G.banner(T.name, T.css, 1.7); G.after(1.5, () => { if (!g.done && !G.over) G.banner(T.rule, T.css, 1.1); }); this.play('tell', g.x, g.z); this.next(g); return; } g.t += dt;
    // what each of them does to him meanwhile
    if (g.kind === 'wolf' && (g.b = (g.b || 0) - dt) <= 0) { g.b = 1; for (const f of G.foes) if (!f.dead && !f.asleep && near(f, g, g.r + 3)) f.bless?.('moon', 'speed', 10, 1.3); }
    if (g.kind === 'thorn' && (g.b = (g.b ?? 2.2) - dt) <= 0 && this.hunted(g)) { g.b = 2.4; const x = h.x, z = h.z; G.warn({ type: M.warn, x, z, r: 1.25, y: .07, c: [2.2, .3, .2], a: .85, life: .95, fout: .05 }); G.after(.95, () => { if (G.over) return; for (let i = 0; i < 5; i++) { const a = i * 1.26 + rnd(0, .6), d = i ? .8 : 0; this.solid({ body: 'bramble', mat: 'wood', x: x + Math.sin(a) * d, z: z + Math.cos(a) * d, s: rnd(.7, 1.1), yaw: a, life: 1.3, in: .1, how: 'rise', c: [.20, .04, .04], d: [.05, .012, .012] }); } this.play('hit', x, z, .7); this.all((q) => { if (near(q, { x, z }, 1.25 + q.r)) this.bite(q, .5, q.x - x, q.z - z, { knock: 2, slow: 35 }); }); }); }
    if (g.kind === 'vigil') { const by = g.things.some((p) => near(p, h, 2.6)); if ((g.b = (g.b || 0) - dt) <= 0) { g.b = .6; for (const f of G.foes) if (!f.dead && !f.asleep && near(f, g, g.r + 3) && !g.things.some((p) => near(p, f, 2.6))) f.bless?.('dark', 'speed', 20, .9); if (!by && g.t > 2 && this.hunted(g)) this.bite(h, .15, 0, 0, { dot: true }); } if (g.t > T.last || g.t > 3 && !this.hunted(g)) return this.done(g); return; }
    // and what he has to do
    if (T.hold) { const p = g.things.filter((q) => q.on).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]; g.at = p; const inn = p && hyp(p.x - h.x, p.z - h.z) < (T.inside ? 1.55 : 1.7); g.hold = Math.max(0, g.hold + dt * (inn ? 1 : -.5)); if (p?.ring) { p.ring.r = (T.inside ? 1.75 : 1.25) * (1 + .9 * g.hold / T.hold); p.ring.a = .7 + .3 * Math.sin(G.t * 7); } if (inn && Math.random() < dt * 14) this.spark({ x: p.x + rnd(-1, 1), z: p.z + rnd(-1, 1) }, g.kind, 1); if (g.hold >= T.hold) this.done(g); return; }
    for (const p of g.things) if (p.on && (T.each || p === g.at) && near(p, h, 1.45)) { p.on = !T.each && g.n + 1 < T.touch; g.n++; this.spark(p, g.kind, 22); this.play('hit', p.x, p.z, .8, 1 + g.n * .12); if (p.ring) p.ring.a = .1; if (g.kind === 'druid') for (const f of G.foes) if (!f.dead && !f.asleep && near(f, p, 4.5)) this.bite(f, 1.2, f.x - p.x, f.z - p.z, { stun: 1 }); if (g.kind === 'wicker') { this.solid({ body: 'flame', mat: 'plasma', x: p.px, z: p.pz, y: 1.2, s: 1.5, life: 6, in: .4, c: [2.4, 1.1, .3], d: [.8, .2, .05] }); this.lamp({ x: p.px, z: p.pz, c: [1, .5, .15], p: 18, r: 6 }); } if (g.kind === 'thorn') { burst(G, this.stuff.blood ||= matter('blood', {}, this.dial), p.x, .9, p.z, 40, { v: 4.5 }); stain(G, this.stuff.blood, p.x, p.z, 1.8); } if (g.n >= Math.min(T.touch, g.things.length)) return this.done(g); const was = p; for (let i = 0; i < 6; i++) { this.next(g); if (g.at !== was || g.things.length < 2) break; } break; }
  }
  /** They stand while he looks at them, and are nearer when he does not. */
  looks() { const { G } = this, h = G.hero, s = Math.sin(h.yaw ?? 0), c = Math.cos(h.yaw ?? 0); for (const f of G.foes) { if (f.dead || f.asleep || f.kind !== 'v_trial_wicker') continue; const dx = f.x - h.x, dz = f.z - h.z, d = hyp(dx, dz); if (d < 2.6 || d > 13) continue; if ((dx * s + dz * c) / d > .62) G.afflict(f, 'slow', 88, .35); else f.bless?.('unseen', 'speed', 45, .35); } }
  tick(dt) { const h = this.G.hero; this.wear(dt); if ((this.lk_ = (this.lk_ || 0) - dt) <= 0) { this.lk_ = .22; this.looks(); } const g = this.here; if (g && g.waits && !g.done && !h.dead && (g.t || near(g, h, g.r - 1.2))) this.step(g, dt); }
  /** Auto-play stands a trial if he is well, and leaves it after a while if nothing comes of it. */
  want(h) { const g = this.here; if (!g || !g.waits || g.done || !g.t || g.t > 24 || h.hp < h.hpMax * .5) return null; if (g.kind === 'vigil') { if (!this.hunted(g)) return null; let b = 1e9, s = null; for (const p of g.things) { const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return b > 2.2 ? s : null; } const foes = this.G.foes.filter((f) => !f.dead && !f.asleep && near(f, h, 3)).length; if (g.T.inside && g.at && hyp(g.at.x - h.x, g.at.z - h.z) < 1.5) { const k = Math.floor(this.G.t / 1.1) % 2; return (g.pace ||= [-.55, .55].map((e) => ({ x: g.at.x + e, z: g.at.z - e * .4 })))[k]; } return foes < 4 || g.T.inside ? g.at : null; }
  clear() { const S = this.G.stage, F = S.post.mFog.uniforms, C = this.c0; if (C) { S.moon.color.copy(C.moon); S.hemi.color.copy(C.sky); F.uFogC.value.copy(C.fog); F.uLow.value.copy(C.low); } super.clear(); }
};
export const Trials = rule({ trials: { kind: 'trials', of: 'light', loud: 1, says: [] } }, { own: { trials }, says: ['The pack has heard it', 'It shuts the eye'] });
