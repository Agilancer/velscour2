// The Unseen Hand: the one on the glass. The dead pay for it; once it is paid, press on an enemy, drag it through the others, and let it fly. It comes back for more.
import * as THREE from 'three';
import { M } from '../render/fx.js';

const rnd = (a, b) => a + Math.random() * (b - a), hyp = Math.hypot, TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), MODEL = 't_reaching_hand', PRICE = 24;

/** The model stands on a block of earth. Here there is no earth: from the wrist on it runs out into a tail, like smoke. */
function wrist(g) {
  const P = g.attributes.position, n = P.count, a = new Float32Array(n * 3), top = .86; let cx = 0, cz = 0, k = 0; for (let i = 0; i < n; i++) if (P.getY(i) > top && P.getY(i) < top + .14) { cx += P.getX(i); cz += P.getZ(i); k++; } cx /= k || 1; cz /= k || 1;
  for (let i = 0; i < n; i++) { let x = P.getX(i) - cx, y = P.getY(i), z = P.getZ(i) - cz; if (y < top) { const t = (top - y) / top, r = Math.hypot(x, z) || 1, w = Math.min(r, .25) * (1 - t) ** 1.2; x *= w / r; z *= w / r; x += Math.sin(t * 5) * .10 * t; y = top - (top - y) * 1.5; } a.set([x, y, z], i * 3); }
  const q = new THREE.BufferGeometry(); for (const s in g.attributes) q.setAttribute(s, g.attributes[s]); q.setAttribute('position', new THREE.BufferAttribute(a, 3)); q.setIndex(g.index); q.drawRange.start = g.drawRange.start; q.drawRange.count = g.drawRange.count; q.computeVertexNormals(); q.computeBoundingSphere(); return q;
}

export class Hand {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.n = 0; this.on = null; this.rest = 0; }
  begin() { this.rest = 6; this.G.wardrobe.fetch([MODEL]).catch(() => {}); }
  clear() { if (this.on) { this.on.u.held = false; this.on.u.y = 0; this.away(this.on); } this.on = null; for (const m of this.out || []) this.back(m); this.out = []; }
  /** Every enemy is a coin; a marked one is three. */
  kill(u) { const was = this.n | 0; this.n = Math.min(3, this.n + (u.F.boss ? 24 : u.champion ? 3 : 1) / (u.many || 1) / PRICE); if ((this.n | 0) > was) { this.fresh = 1; this.G.sound('curse', u.x, u.z, .35, 1.5); this.vig.hint('hand', 'Press on an enemy, drag it, and throw it'); } }
  /** What a finger may have now. */
  get may() { const G = this.G; return this.n >= 1 && !this.on && !G.hero.dead && !G.over && G.hero.save.auto && G.wardrobe.has(MODEL); }
  tap(px, py) {
    if (!this.may) return false; const G = this.G, P = {}; let b = null, v = 44; for (const u of G.foes) { if (u.dead || u.asleep || u.born > 0 || G.hero.dist(u) > 13) continue; G.stage.screen(u.x, u.body.height * u.scale * .5, u.z, P); if (P.off) continue; const d = hyp(P.x - px, P.y - py) - (u.champion ? 12 : 0) - (u.F.boss ? 40 : 0); if (d < v) { v = d; b = u; } }
    if (!b) return false; this.take(b, px, py); return true;
  }
  /** It closes. */
  take(u, px, py, own) {
    const G = this.G, m = this.pool?.pop() || G.prop(MODEL); if (!m) return; if (!m.userData.tail) { m.geometry = wrist(m.geometry); m.userData.tail = true; m.castShadow = true; } if (!m.parent) G.stage.S.add(m); this.n -= 1; const U = m.material.userData.u, boss = !!u.F.boss, size = (boss ? 2.6 : 1.15) * Math.max(.8, u.body.height * u.scale / 1.8); U.uCoat.value.set(.20, .27, .46, .9); U.uCoat2.value.set(.07, .09, .18, .8); U.uCoatM.value.set(.1, .35, 3); U.uEdge.value.setRGB(.5, .8, 3.2); U.uRimK.value = 5; U.uGone.value = .98; m.rotation.set(Math.PI, rnd(0, TAU), 0, 'YXZ'); m.scale.setScalar(size);
    (this.out ||= []).push(m); this.on = { u, m, size, px, py, x: u.x, z: u.z, x0: u.x, z0: u.z, vx: 0, vz: 0, t: 0, boss, heavy: u.F.heavy || u.champion, own, up: 0 }; if (own) this.on.own = 0; if (!boss) { u.held = true; u.busy = 0; u.act = null; u.push = null; } G.sound('whoosh', u.x, u.z, .8, .6); G.voice(u, 'wail'); if (!own) G.slowmo(.4, .5); G.vfx.p.burst(u.x, 1.2, u.z, { n: 18, v: [.5, 2.5], r: .4, s: [.2, .45], s1: .8, c: [.05, .07, .16], a: .7, life: .6, t: [1, 2, 3], add: .3, d: 2 });
  }
  drag(px, py) { const o = this.on; if (!o || o.own !== undefined) return false; o.px = px; o.py = py; o.moved = true; return true; }
  drop() { const o = this.on; if (o && o.own === undefined) o.go = true; }
  update(dt, real) {
    this.rest -= dt; const o = this.on, G = this.G; if (!o) { if (this.n >= 3 && !this.vig.active && this.rest < 0) this.self(); return; } const u = o.u, U = o.m.material.userData.u; o.t += real; if (u.dead) { u.held = false; this.on = null; this.away(o); return; }
    U.uGone.value = Math.max(0, .98 - o.t / .14); const H = u.body.height * u.scale;
    if (o.boss) { const k = clamp(o.t / .34, 0, 1), y = 9 - 8.2 * k * k * k; o.m.position.set(u.x, H * .7 + y + o.size * .4, u.z); if (k >= 1) this.slap(o); return; }
    if (o.own !== undefined) { o.own += dt; if (o.own > .42) o.go = true; } else if (o.moved) { const p = G.stage.ground(o.px, o.py, 1); if (p) { let dx = p.x - o.x0, dz = p.z - o.z0; const l = hyp(dx, dz), R = o.heavy ? 3.2 : 5.5; if (l > R) { dx *= R / l; dz *= R / l; } const X = o.x0 + dx, Z = o.z0 + dz, e = 1 - Math.exp(-real * (o.heavy ? 9 : 16)), nx = u.x + (X - u.x) * e, nz = u.z + (Z - u.z) * e; if (G.nav.ok(nx, nz)) { o.vx += ((nx - u.x) / Math.max(real, .004) - o.vx) * .35; o.vz += ((nz - u.z) / Math.max(real, .004) - o.vz) * .35; this.sweep(o, nx, nz); u.x = nx; u.z = nz; } else { o.vx *= .8; o.vz *= .8; } } } else { o.vx *= .9; o.vz *= .9; }
    if (!o.own && o.t < 1.5) G.slo = Math.max(G.slo, .08); o.up += ((o.heavy ? .55 : 1.25) - o.up) * Math.min(1, real * 11); u.y = o.up; u.stun = Math.max(u.stun, .25); u.spin = Math.sin(o.t * 9) * .25; o.m.position.set(u.x, u.y + H * .62 + o.size * 1.45, u.z); o.m.rotation.z = clamp(-o.vx * .03, -.6, .6); o.m.rotation.x = Math.PI + clamp(o.vz * .03, -.6, .6);
    if (Math.random() < .5) G.fx.p.one({ x: u.x + rnd(-.4, .4), y: u.y + rnd(.4, H), z: u.z + rnd(-.4, .4), vy: -.4, s: .1, s1: .3, c: [.12, .2, .7], a: .5, life: .5, t: [1, 2, 3], add: .6 }); if (o.t > 1.9) o.go = true; if (o.go) this.loose(o);
  }
  /** What stands in the way of the thing it holds. */
  sweep(o, x, z) { const G = this.G, u = o.u, v = hyp(o.vx, o.vz); if (v < 5) return; o.hit ||= new Set(); for (const f of G.around(G.hero, x, z, .9 + u.r)) { if (f === u || o.hit.has(f)) continue; o.hit.add(f); this.blow(f, 2.2, f.x - u.x, f.z - u.z, 9); this.blow(u, .8, 0, 0); G.hitstop(.03); if (u.dead) return; } }
  blow(f, k, dx, dz, knock = 0) { const G = this.G, h = G.hero, b = h.basicK(), K = G.power(h, b, Math.max(1, h.rank(b))); G.hurt(f, { ...K, el: 'phys', d: K.d.map((v) => v * k), m: {}, knock, big: k > 3, hand: true, proc: true }, dx, dz); }
  /** Let go of: thrown the way the finger went, or put down hard where it hangs. */
  loose(o) {
    const G = this.G, u = o.u, v = hyp(o.vx, o.vz), fling = !o.own && v > 5; this.on = null; this.rest = 22; this.vig.emit('hand', u); if (o.own === undefined) this.vig.s.thrown = (this.vig.s.thrown || 0) + 1;
    const land = () => { u.y = 0; u.spin = 0; u.held = false; u.stun = Math.max(u.stun, .9); const x = u.x, z = u.z; G.vfx.boom(x, z, 2.3, 'phys', 1.2); G.vfx.m.add({ type: M.crack, x, z, r: 1.9, c: [.4, .5, 1.6], life: 4, add: .4 }); G.stage.quake(.6, x, z); G.sound('slam', x, z, .9); for (const f of G.around(G.hero, x, z, 2.4)) if (f !== u) this.blow(f, 3.2, f.x - x, f.z - z, 8); if (!u.dead) this.blow(u, 7.5, o.vx, o.vz); G.hitstop(.06); };
    if (!fling) { const y0 = u.y + (o.heavy ? .3 : .8); this.away(o, true); G.during(.13, (dt, t) => { u.y = Math.max(0, y0 * (1 - (t / .13) ** 2)); }, land); return; }
    const s = clamp(v, 9, 19) * (o.heavy ? .6 : 1), dx = o.vx / v, dz = o.vz / v, dur = o.heavy ? .34 : .5, y0 = u.y; let over = false; this.away(o); G.sound('whoosh', u.x, u.z, 1, .8); o.hit = new Set(); G.during(dur, (dt, t) => { if (over) return; const k = t / dur; u.y = y0 * (1 - k * k) + Math.sin(k * Math.PI) * .7; u.spin += dt * 14; const x = u.x + dx * s * dt, z = u.z + dz * s * dt; if (!G.nav.ok(x, z)) { over = true; G.sound('gib', u.x, u.z, .8); G.vfx.gore(u.x, 1.1, u.z, dx, dz, 1.6); this.blow(u, 5, -dx, -dz); land(); return; } u.x = x; u.z = z; for (const f of G.around(G.hero, x, z, .8 + u.r)) if (f !== u && !o.hit.has(f)) { o.hit.add(f); this.blow(f, 3, dx, dz, 12); } }, () => { if (!over) land(); });
  }
  /** Guardians are not picked up. They are slapped. */
  slap(o) { const G = this.G, u = o.u; this.on = null; this.rest = 22; this.away(o); this.vig.emit('hand', u); G.stage.quake(1, u.x, u.z); G.hitstop(.12); G.sound('slam', u.x, u.z, 1, .7); G.vfx.nova(u.x, u.z, 4, 'arcane', 1); this.blow(u, 9, 0, 1); if (!u.dead) { u.stun = Math.max(u.stun, .8); u.busy = 0; u.act = null; this.vig.parry.stagger(u, .16); } }
  away(o, fist) { const G = this.G, m = o.m, U = m.material.userData.u, y = m.position.y; G.during(.32, (dt, t) => { U.uGone.value = Math.min(.99, t / .3); m.position.y = y + (fist ? -Math.min(1, t * 9) * .9 : t * 3); }, () => { const i = this.out.indexOf(m); if (i < 0) return; this.out.splice(i, 1); this.back(m); }); }
  /** Its own, never lent to a skill: this one has no block to stand on. */
  back(m) { m.removeFromParent(); (this.pool ||= []).push(m); }
  /** Nobody there to use it: it helps itself, not often, and only to the worst of them. */
  self() { const G = this.G, L = G.foes.filter((u) => !u.dead && !u.asleep && !(u.born > 0) && G.hero.dist(u) < 8); if (L.length < 4 && !L.some((u) => u.champion || u.F.boss)) return; const u = L.sort((a, b) => (b.champion ? 9 : 0) + (b.F.heavy ? 4 : 0) - (a.champion ? 9 : 0) - (a.F.heavy ? 4 : 0) || G.hero.dist(a) - G.hero.dist(b))[0]; this.take(u, 0, 0, true); }
  /** Whom it would like: five fingertips round the worst of them, and how many times it is paid for. */
  draw(x, st) {
    if (!this.may || !this.vig.active && this.n < 2) return; const G = this.G, P = {}; let b = this.eye; if (!b || b.dead || b.asleep || G.hero.dist(b) > 10 || (this.look = (this.look || 0) - 1) < 0) { this.look = 40; b = null; let v = 1e9; for (const u of G.foes) { if (u.dead || u.asleep || u.born > 0) continue; const d = G.hero.dist(u) - (u.champion ? 6 : 0) - (u.F.boss ? 9 : 0); if (d < v && G.hero.dist(u) < 9) { v = d; b = u; } } this.eye = b; } if (!b) return;
    st.screen(b.x, b.body.height * b.scale + .35 + b.y, b.z, P); if (P.off) return; const n = this.n | 0, t = G.t, s = 1 + Math.sin(t * 5) * .06; x.save(); x.translate(P.x, P.y - 16); x.scale(s, s); x.lineCap = 'round'; x.lineJoin = 'round'; const limbs = () => { x.beginPath(); for (const [q, y, X, Y] of [[-4.6, 2, -5.6, 11], [-1.6, 3, -1.9, 14.5], [1.6, 3, 1.7, 14], [4.6, 2, 5.2, 10.5], [5, -3, 10.5, 4]]) { x.moveTo(q, y); x.lineTo(X, Y); } x.moveTo(-3.6, -3); x.lineTo(3.6, -3); x.moveTo(-3.6, 0); x.lineTo(3.6, 0); x.moveTo(0, -4); x.lineTo(0, -11); };
    limbs(); x.lineWidth = 6.6; x.strokeStyle = 'rgba(4,6,16,.9)'; x.stroke(); limbs(); x.lineWidth = 3.6; x.strokeStyle = '#a9c4ff'; x.stroke(); for (let i = 0; i < n; i++) { x.beginPath(); x.arc((i - (n - 1) / 2) * 8, -19, 2.6, 0, TAU); x.fillStyle = '#dfe9ff'; x.fill(); x.lineWidth = 1.4; x.strokeStyle = 'rgba(4,6,16,.9)'; x.stroke(); } x.restore();
  }
}
