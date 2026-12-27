// What happens only at Drownmill. The wheel turns, with people on it, and wants grease. And the flour: it hangs in the air where somebody has stirred it up, one does not breathe well in it, and it burns
// as nothing else does. A naked flame, somebody who is on fire, a fire-ball: the cloud goes up, and takes the next one with it. It does not ask who lit it, and it does not ask who stands in it.
import { T, M } from '../../render/fx.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), AXLE = 4.72, RIM = 4.42, TURN = .21, MEN = 9, WHITE = [[.80, .78, .69], [.66, .64, .57], [.92, .90, .80]], UNDER = [.27, .25, .235], MOST = 14, HOLD = 11;
export class Drownmill {
  constructor(G) {
    this.G = G; G.flour = this; this.clouds = []; this.t = 0; this.puffT = 0; this.wait = 4; this.tick = 0; this.lit = 0; this.dishes = G.A.props.filter((p) => p.m === 'v_mill_dish'); this.chutes = G.A.props.filter((p) => p.m === 'v_mill_chute').map((p) => ({ p, next: rnd(3, 9) }));
    this.wheels = G.A.props.filter((p) => p.wheel).map((p) => ({ p, a: rnd(0, TAU), v: TURN, next: rnd(1, 3), men: null })); if (this.wheels.length) G.wardrobe.fetch(['v_mill_wheel', 'v_mill_drowned']).catch(() => {}); G.wardrobe.fetch(['v_mill_quern']).catch(() => {}); const was = G.hurt; this.was = Object.hasOwn(G, 'hurt') ? was : null;                    // whatever burns sets fire to what hangs about it
    // where the roof has gone the moon stands in the room, on a round foot, and one can see what one is breathing
    const D = G.stage.moonDir; for (const z of G.A.zones) if (z.type === 'moon') for (const [w, k, c] of [[.80, .34, [.20, .22, .27]], [.42, .30, [.30, .30, .30]]]) G.stage.fx.b.add({ type: 3, a: [z.x, .04 + (1 - w) * .5, z.z], b: [z.x + D.x * 14, D.y * 14, z.z + D.z * 14], w: z.r * w, w2: z.r * w * .62, c, k, life: 0 });
    if (G.smash) { const brk = G.smash; this.brk = Object.hasOwn(G, 'smash') ? brk : null; G.smash = (p, ...q) => { const had = p.gone, r = brk.call(G, p, ...q); if (!had && p.gone && /^(v_mill_(sacks?|drift|trough)|h_sacks)$/.test(p.m)) this.add(p.x, p.z, p.m === 'v_mill_sacks' ? 2.3 : 1.4, .8); return r; }; }
    G.hurt = (u, H, dx, dz) => { if (H?.el === 'fire' && !H.flour && u) this.spark(u.x, u.z, H.c); return was.call(G, u, H, dx, dz); };
  }
  clear() { const G = this.G; if (this.was) G.hurt = this.was; else delete G.hurt; if (this.brk) G.smash = this.brk; else delete G.smash; for (const w of this.wheels) this.drop(w); this.empty(); this.clouds.length = 0; G.flour = null; }
  // ---- the wheel
  /** Somebody has come near: the wheel that stands in the house is put away, and one that turns takes its place. */
  hang(w) {
    const G = this.G, p = w.p, m = G.prop('v_mill_wheel'); if (!m) return false; w.m = m; p.gone = true; G.build.refresh?.(true); m.scale.setScalar(p.s); m.rotation.order = 'YXZ'; w.men = []; for (let i = 0; i < MEN; i++) { const d = G.prop('v_mill_drowned'); if (!d) break; d.scale.setScalar(p.s * rnd(.92, 1.08)); d.rotation.order = 'YXZ'; w.men.push({ m: d, a: i / MEN * TAU + rnd(-.08, .08), s: 0, v: 0, y: rnd(-.5, .5), f: i % 2 ? .52 : -.52 }); } return true;
  }
  drop(w) { const G = this.G; if (!w.m) return; G.unprop('v_mill_wheel', w.m); for (const q of w.men) G.unprop('v_mill_drowned', q.m); w.m = w.men = null; w.p.gone = false; }
  turnWheel(w, dt) {
    const G = this.G, p = w.p, h = G.hero, d = Math.hypot(p.x - h.x, p.z - h.z); if (d > 34) { if (w.m) { this.drop(w); G.build.refresh?.(true); } return; } if (!w.m && !this.hang(w)) return;
    // it goes in jerks: every spoke that comes over the top has to be talked into it
    const hitch = .55 + .45 * Math.sin(w.a * 12) ** 2; w.v += (TURN * hitch - w.v) * Math.min(1, dt * 3); const da = w.v * dt; w.a -= da; const S = p.s, c = Math.cos(p.yaw), n = Math.sin(p.yaw), Y = p.y + AXLE * S; w.m.rotation.set(0, p.yaw, w.a); w.m.position.set(p.x + c * Math.sin(w.a) * AXLE * S, Y - Math.cos(w.a) * AXLE * S, p.z - n * Math.sin(w.a) * AXLE * S);
    for (const q of w.men) { const a = w.a + q.a, X = Math.cos(a) * RIM * S, y = Math.sin(a) * RIM * S, ax = -Math.sin(a) * w.v; q.v += (-q.s * 9 - q.v * .9 + ax * 1.1) * dt; q.s += q.v * dt; q.m.position.set(p.x + c * X + n * q.f, Y + y, p.z - n * X + c * q.f); q.m.rotation.set(0, p.yaw + q.y, q.s * 1.6 + Math.sin(this.t * .7 + q.a * 3) * .05); const low = Math.acos(Math.max(0, Math.min(1, (Y + y - p.y - .16) / (2.12 * S)))); q.d = (q.d || 0) + (low - (q.d || 0)) * Math.min(1, dt * (low > (q.d || 0) ? 20 : 1.6)); q.m.rotation.z += q.d;                          // down there he is dragged through the bed, and comes away from it only slowly
      if (Math.random() < dt * .5) G.fx.p.one({ x: q.m.position.x, y: Y + y - 2 * S, z: q.m.position.z, vy: -1, s: .05, c: [.10, .14, .20], a: .9, life: .9, t: T.drop, g: 9, add: 0 }); }
    if ((w.next -= dt) < 0) { w.next = rnd(2.2, 3.4); G.sound('mill_wheel', p.x, p.z, .55, rnd(.8, 1.05)); }
  }
  // ---- the miller
  /** The stone in his belly is his own, but it turns: slowly while he walks, fast while he eats. */
  miller(dt) {
    const G = this.G, g = G.boss; if (!g || g.kind !== 'mill_miller') { if (this.fed) this.empty(); return; } let W = this.fed; if (!W || W.g !== g) { this.empty(); if (!G.wardrobe.ready.v_mill_quern) { if (!this.asked) { this.asked = true; G.wardrobe.fetch(['v_mill_quern']).catch(() => {}); } return; }
      const b = g.body.o.mesh.skeleton.bones[g.body.rig.id.spine], m = G.prop('v_mill_quern'); if (!b || !m) return; b.add(m); m.position.set(0, .010, .275); m.scale.setScalar(.369); m.rotation.order = 'XYZ'; W = this.fed = { g, m, a: 0, v: 0, phase: 0, next: 1 }; g.stone = m; }
    if (g.dead) { if (!W.off) { W.off = 1; this.away(W); } return; } { const h = G.hero, x = h.x - g.x, z = h.z - g.z, l = Math.hypot(x, z), r = g.r + h.r * .7; if (!h.dead && l < r) { const a = l > .05 ? Math.atan2(x, z) : g.yaw; G.nav.move(h, Math.sin(a) * (r - l) * Math.min(1, dt * 7), Math.cos(a) * (r - l) * Math.min(1, dt * 7)); } }                      // that much belly gives way to nobody
    const act = g.busy > .05 ? g.act?.clip : '', v = act === 'millgorge' ? 15 : act === 'millfill' ? 18 : act === 'call' || act === 'millroll' ? 9 : 1.6; W.v += (v - W.v) * Math.min(1, dt * 3); W.a += W.v * dt; W.m.rotation.set(-.522, 0, W.a);
    if ((W.next -= dt * W.v) < 0) { W.next = 7; if (!g.asleep && G.boss) G.sound('mill_grind', g.x, g.z, .22, rnd(.8, 1)); }
    const k = g.phase || 0; if (k > W.phase) { W.phase = k; G.banner(k === 1 ? 'The other mouth is hungry' : 'He grinds what is left', k === 1 ? '#ffd98a' : '#ff9a7a', 1);
      // somebody has to be eaten: they come out of the flour when he calls, and are sorry they did
      for (let i = 0; i < 2 + k; i++) { const a = rnd(0, TAU), p = G.nav.free(g.x + Math.sin(a) * 6.5, g.z + Math.cos(a) * 6.5, 3); if (!p) continue; G.after(.7 + i * .25, () => { if (g.dead) return; this.add(p.x, p.z, 1.3, .8, g); G.sound('mill_puff', p.x, p.z, .7); const u = G.spawn(k === 2 && i === 0 && G.wardrobe.has('mill_sackman') ? 'mill_sackman' : 'mill_ghast', p.x, p.z, g.lvl, { asleep: false, pack: g.pack }); u.meal = true; }); } }
  }
  /** He is dead: it goes on without him for a little way, and lies down. */
  away(W) { const G = this.G, m = W.m, g = W.g; m.updateWorldMatrix(true, false); const v = m.getWorldPosition(m.position.clone()), S = .369 * g.scale, a = g.yaw + rnd(-.5, .5), s = Math.sin(a), c = Math.cos(a), R = .5 * S; m.removeFromParent(); G.stage.S.add(m); m.scale.setScalar(S); m.rotation.order = 'YXZ'; let x = v.x, y = v.y, z = v.z, vy = 1.5, d = 0, t = 0, on = 0; G.sound('mill_stone', x, z, 1); W.loose = true;
    G.during(4.2, (dt) => { t += dt; if (this.fed !== W) return; const q = Math.max(0, 2.6 - t * .95); if (y > R || vy > 0) { vy -= 12 * dt; y = Math.max(R, y + vy * dt); if (y <= R && vy < -1) { vy = -vy * .3; if (!on) { on = 1; G.sound('mill_thud', x, z, .9); G.stage.quake(.3, x, z); } } } const nx = x + s * q * dt, nz = z + c * q * dt; if (G.nav.ok(nx, nz)) { x = nx; z = nz; d += q * dt; } const f = Math.min(1, Math.max(0, (t - 2.5) / .7)), lean = f * f * 1.53; if (f >= 1 && on === 1) { on = 2; G.sound('mill_stone', x, z, .8); G.stage.quake(.25, x, z); } m.position.set(x, y * Math.cos(lean) + .07 * S * Math.sin(lean) + .02, z); m.rotation.set(lean, a + Math.PI / 2, d / R); }); }
  empty() { const W = this.fed; if (!W) return; this.fed = null; W.g.stone = null; this.G.unprop('v_mill_quern', W.m); }
  // ---- flour in the air
  /** Here it hangs now: r how wide, d how thick (0 to 1). */
  add(x, z, r, d = .6, by = null) {
    const G = this.G; if (!G.nav.ok(x, z)) return null; for (const c of this.clouds) if (Math.hypot(c.x - x, c.z - z) < Math.max(c.r, r) * .6) { c.d = Math.min(1, c.d + d * .6); c.r = Math.min(2.6, Math.max(c.r, r) + .12); c.t = Math.min(c.t, 1); c.by = by || c.by; return c; }
    if (this.clouds.length >= MOST) this.clouds.shift(); const c = { x, z, r, d, by, t: 0, n: 0, fuse: 0 }; this.clouds.push(c); return c;
  }
  /** How thick a cloud may be here: thin about the hero, and next to nothing between him and the eye, which looks from where x and z are greatest. */
  veil(x, z) { const h = this.G.hero, a = x - h.x, b = z - h.z, d = Math.hypot(a, b), f = a + b; return f > -.2 && f < 5 && Math.abs(a - b) < 1.5 ? .22 : d < 1.6 ? .6 : 1; }
  at(x, z) { for (const c of this.clouds) if (!c.fuse && c.d > .12 && Math.hypot(c.x - x, c.z - z) < c.r) return c; return null; }
  spark(x, z, by) { const c = this.at(x, z); if (c) this.light(c, by, .28); }
  /** It has caught. One sees it run through the cloud before it goes. */
  light(c, by, wait = .5) {
    const G = this.G; if (c.fuse) return; c.fuse = wait; c.lit = by; const r = c.r + .45; G.dangers.push({ x: c.x, z: c.z, r, left: wait + .1, s: 0, c: 1, line: null, cone: null }); G.warn({ type: M.warn, x: c.x, z: c.z, r, c: [2.9, 1.3, .25], a: .85, life: wait, fout: .04 }); G.sound('fuse', c.x, c.z, .4);
    if (!this.told) { this.told = true; G.banner('Flour burns. All of it, and all at once', '#ffe2a0', 1); }
  }
  blow(c) {
    const G = this.G, { x, z } = c, r = c.r + .45, k = .55 + c.d * .6; G.sound('mill_fire', x, z, 1, rnd(.85, 1.1)); G.stage.quake(.34 * k, x, z); this.lit = G.t; for (let i = 0; i < 3; i++) G.fx.p.one({ x, y: .7 + i * .35, z, s: r * (.45 + .2 * i), s1: r * 1.05, c: [6.5, 5.2, 2.9], a: .9, life: .15, t: T.glow });                    // first it is white, and has no shape
    // then a ball of fire that turns itself inside out: bright and thick in the middle of it, small tongues at its edge, sparks further than either
    for (let i = 0; i < 22; i++) { const a = rnd(0, TAU), q = Math.sqrt(Math.random()) * r * .55, v = rnd(.8, 3.4); G.fx.p.one({ x: x + Math.cos(a) * q, y: rnd(.2, 1.4), z: z + Math.sin(a) * q, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(1.0, 3.8), s: rnd(.35, .6), s1: rnd(.7, 1.15), c: i % 3 ? [2.3, .62, .07] : [3.4, 1.7, .36], a: .62, life: rnd(.26, .58), t: 1 + (i % 3), d: 2.4, spin: rnd(-3, 3) }); }
    for (let i = 0; i < 30; i++) { const a = rnd(0, TAU), q = r * rnd(.25, .85), v = rnd(1.5, 4.5); G.fx.p.one({ x: x + Math.cos(a) * q, y: rnd(.1, 1.2), z: z + Math.sin(a) * q, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(1.4, 4.2), s: rnd(.16, .30), s1: rnd(.05, .12), c: i % 4 ? [3.8, 1.05, .10] : [4.4, 2.6, .7], a: 1, life: rnd(.25, .55), t: T.flame, d: 2.2 }); if (i % 2) G.fx.p.one({ x: x + Math.cos(a) * q, y: rnd(.3, 1.5), z: z + Math.sin(a) * q, vx: Math.cos(a) * v * 1.9, vz: Math.sin(a) * v * 1.9, vy: rnd(2, 6.5), s: .045, s1: .012, c: [4.2, 1.7, .3], a: 1, life: rnd(.5, 1.1), t: T.ember, g: 7, st: .06, land: 3 }); }
    for (let i = 0; i < 12; i++) { const a = rnd(0, TAU), q = rnd(0, r); G.fx.p.one({ x: x + Math.cos(a) * q, y: rnd(.5, 1.6), z: z + Math.sin(a) * q, vx: Math.cos(a), vz: Math.sin(a), vy: rnd(1.6, 3.4), s: .4, s1: rnd(1.0, 1.7), c: [.052, .040, .030], a: this.veil(x, z) * .55, life: rnd(1.0, 1.9), t: 1 + (i % 3), add: 0, d: .9, lit: .5 }); }
    // and what stays is soot: thick in the middle, thrown outwards, thin enough for the floor to show through it
    G.fx.m.add({ type: M.blob, x, z, r: r * 1.05, c: [.020, .016, .013], a: .62, life: 12, fout: .4, add: 0 }); for (let i = 0; i < 4; i++) { const a = rnd(0, TAU), q = r * rnd(.35, .75); G.fx.m.add({ type: M.blob, x: x + Math.cos(a) * q, z: z + Math.sin(a) * q, r: r * rnd(.3, .55), c: [.018, .014, .012], a: .5, life: 12, fout: .4, add: 0 }); } G.fx.m.add({ type: M.burst, x, z, r: r * 1.15, p: .23, c: [.020, .016, .013], a: .34, life: 12, fout: .4, add: 0, y: .05 });
    // both sides of it: him it costs a mouthful, them a third of what they are
    const h = G.hero, foe = c.by && !c.by.hero ? c.by : G.foes.find((f) => !f.dead), hit = (u, d) => G.hurt(u, { c: u.hero ? foe || null : c.lit?.hero ? c.lit : h, el: 'fire', d, crit: 0, m: { burn: true }, knock: 5, flour: true, proc: true }, u.x - x, u.z - z);
    if (!h.dead && Math.hypot(h.x - x, h.z - z) < r + h.r) { const b = (foe?.dmg || h.hpMax * .08) * 1.1 * k; hit(h, [b * .8, b * 1.15]); } for (const u of G.foes.slice()) if (!u.dead && !u.asleep && !(u.safe > 0) && Math.hypot(u.x - x, u.z - z) < r + u.r) { const q = u.hpMax * (u.F.boss ? .018 : u.champion ? .12 : .30) * k; hit(u, [q * .85, q * 1.15]); }
    for (const q of this.clouds) if (q !== c && !q.fuse && Math.hypot(q.x - x, q.z - z) < q.r + r + .5) this.light(q, c.lit, .22 + Math.random() * .12);
  }
  update(dt) {
    const G = this.G, h = G.hero, C = this.clouds; this.t += dt; for (const w of this.wheels) this.turnWheel(w, dt); this.fallen(); this.miller(dt);
    for (let i = C.length - 1; i >= 0; i--) {
      const c = C[i]; c.t += dt; if (c.fuse > 0) { c.fuse -= dt; if (Math.random() < dt * 60) { const a = rnd(0, TAU), q = rnd(0, c.r); G.fx.p.one({ x: c.x + Math.cos(a) * q, y: rnd(.3, 1.7), z: c.z + Math.sin(a) * q, vy: rnd(.4, 1.4), s: rnd(.10, .3), s1: .05, c: [3.6, 2.0, .6], a: .9, life: .22, t: T.flame }); } if (c.fuse <= 0) { C.splice(i, 1); this.blow(c); } continue; }
      if (c.t > HOLD * .35) c.d -= dt / HOLD; if (c.d <= .04) { C.splice(i, 1); continue; } if (Math.hypot(c.x - h.x, c.z - h.z) > 17) continue;
      // it hangs in lumps, each dark below and light on its head, and it never stands between the eye and the hero
      c.lumps ||= Array.from({ length: 5 }, (_, i) => { const a = i * 1.257 + rnd(-.4, .4), q = c.r * (i ? rnd(.45, .8) : .1); return [Math.cos(a) * q, Math.sin(a) * q, rnd(.5, 1.15), rnd(.32, .5)]; });
      for (c.n += dt * (6 + 9 * c.d) * c.r; c.n > 1; c.n--) { const [lx, lz, ly, lr] = c.lumps[Math.random() * 5 | 0], up = Math.random() < .55, x = c.x + lx + rnd(-lr, lr) * .6, z = c.z + lz + rnd(-lr, lr) * .6; G.fx.p.one({ x, y: up ? ly + rnd(.12, .45) : ly - rnd(.15, .40), z, vx: rnd(-.12, .12), vz: rnd(-.12, .12), vy: up ? rnd(.0, .14) : rnd(-.10, .02), s: lr * rnd(.7, 1), s1: lr * rnd(1.3, 1.9), c: up ? WHITE[Math.random() * 3 | 0] : UNDER, a: (.12 + .26 * c.d) * (up ? 1 : .85) * this.veil(x, z), life: rnd(1.0, 1.9), t: 1 + (Math.random() * 3 | 0), add: 0, d: .4, lit: up ? .55 : .3, spin: rnd(-.3, .3) }); }
    }
    if ((this.tick += dt) < .2) return; const step = this.tick; this.tick = 0;
    // whoever goes through it breathes it
    if (!h.dead) { const c = this.at(h.x, h.z); if (c && c.d > .3) { G.afflict(h, 'slow', 16, .5); if ((this.cough = (this.cough || 0) - step) < 0) { this.cough = 2.6; if (!this.said) { this.said = true; G.banner('Bone flour. Best not inhaled', '#e8e2cc', 1); } } } }
    // naked flames, and those who are on fire
    for (const p of this.dishes) { if (p.gone || Math.hypot(p.x - h.x, p.z - h.z) > 15) continue; const c = this.at(p.x, p.z); if (c && c.t > .5) this.light(c, null, .6); } if (C.length) for (const u of G.foes) if (!u.dead && !u.asleep && u.dots?.some((q) => q.el === 'fire')) this.spark(u.x, u.z, h);
    // a chute lets go of a load now and then, when somebody is there to see it
    for (const q of this.chutes) { const d = Math.hypot(q.p.x - h.x, q.p.z - h.z); if (d > 11 || (q.next -= step) > 0) continue; q.next = rnd(8, 15); this.pour(q.p); }
    // and it jumps up under every boot
    if ((this.puffT += step) > .22) { this.puffT = 0; const u = [h, ...G.foes.filter((f) => !f.dead && !f.asleep && Math.hypot(f.x - h.x, f.z - h.z) < 10).slice(0, 5)]; for (const f of u) if (Math.hypot(f.vx || 0, f.vz || 0) > 1.6) G.fx.p.one({ x: f.x + rnd(-.15, .15), y: .06, z: f.z + rnd(-.15, .15), vx: rnd(-.3, .3), vz: rnd(-.3, .3), vy: rnd(.15, .5), s: .14, s1: rnd(.4, .7), c: WHITE[Math.random() * 3 | 0], a: .22, life: rnd(.5, .9), t: 1 + (Math.random() * 3 | 0), add: 0, d: 1.6, lit: .62 }); }
  }
  pour(p) { const G = this.G, x = p.x + .1, z = p.z + .1; G.sound('mill_puff', x, z, .5); G.during(1.1, (dt, w) => { for (let i = 0; i < 2; i++) G.fx.p.one({ x: x + rnd(-.12, .12), y: 2.2, z: z + rnd(-.12, .12), vx: rnd(-.2, .2), vz: rnd(-.2, .2), vy: -1, s: .2, s1: .5, c: WHITE[i % 3], a: .5, life: .6, t: 1 + (i % 3), add: 0, g: 7, lit: 1 }); }, () => this.add(x + .8, z + .8, 1.7, .7)); }
  /** What the dead leave behind them here is flour. */
  fallen() { const G = this.G; this.live ||= new Set(); for (const f of G.foes) if (/^mill_(ghast|sackman|loaf)$/.test(f.kind)) this.live.add(f); for (const f of this.live) { if (!f.dead) { if (!G.foes.includes(f)) this.live.delete(f); continue; } this.live.delete(f); if (f.hp > 0) continue; const s = f.kind === 'mill_sackman'; this.add(f.x, f.z, s ? 2.0 : 1.4, s ? .9 : .6, f); if (s) { G.sound('mill_puff', f.x, f.z, 1); for (let i = 0; i < 18; i++) { const a = rnd(0, TAU), v = rnd(1.5, 5); G.fx.p.one({ x: f.x, y: rnd(.4, 1.2), z: f.z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(.4, 2.4), s: .4, s1: rnd(1.2, 2), c: WHITE[i % 3], a: .5, life: rnd(.8, 1.6), t: 1 + (i % 3), add: 0, d: 2.2, lit: .62 }); } } } }
}
