// What happens only in the Sealed Sanctuary. Ink keeps a copy. Whoever dies at the rim of a pool is written down there; a breath and a half later the copy gets up: black, wet, with half the life. Then
// the pool has been used, and one sees the bottom of it. On dry stone nobody gets up: that is the whole of the art. And the Saint: folded, then upright, then reading; and what it reads aloud gets up as well.
import { T, M } from '../../render/fx.js';
import { splash, stain, stroke } from './deeds.js'; import { hear } from './voices.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), INK = [.012, .011, .016], WET = { c: [.032, .031, .041], k: .97, metal: .0, rough: .13 }, REACH = 1.5, SOON = 1.5, PEOPLE = /ink_hermit|quill_scribe|door_servitor|light_eater|seal_bearer|tongue_librarian|book_worm/;
export class Sanctuary {
  constructor(G) { this.G = G; G.sanctum = this; this.pools = G.A.rooms.flatMap((r) => (r.ink || []).map((p) => Object.assign(p, { dry: false, empty: false, gone: 0, t: rnd(0, 2), room: r }))); this.live = new Set(); this.told = 0; this.stands = 0; this.t = 0; }
  clear() { this.G.sanctum = null; this.live.clear(); }
  update(dt) { this.t += dt; this.watch(); this.breathe(dt); this.saint(dt); for (const p of this.pools) if (p.empty && p.gone < 1) p.gone = Math.min(1, p.gone + dt * 1.6); this.G.A.own?.folk(this.G); }
  // ---- the pools
  /** The nearest pool that has not been used, if somebody lying at x, z touches it. */
  at(x, z, far = REACH) { let b = null, d0 = 9e9; for (const p of this.pools) if (!p.dry) { let d = 9e9; for (const [a, b_, r] of p.c) d = Math.min(d, Math.hypot(a - x, b_ - z) - r); if (d < far && d < d0) { b = p; d0 = d; } } return b; }
  watch() { const G = this.G; for (const f of G.foes) if (PEOPLE.test(f.kind) && !f.blot && !f.dead) this.live.add(f); for (const f of this.live) { if (!f.dead) { if (!G.foes.includes(f)) this.live.delete(f); continue; } this.live.delete(f); if (f.hp > 0 || G.over || G.hero.dead) continue; const p = this.at(f.x, f.z); if (p) this.copy(p, f.kind, f.lvl, f.x, f.z, f.pack); } }
  /** They move only when somebody is near who might feed them. */
  breathe(dt) { const G = this.G, h = G.hero; for (const p of this.pools) { if (p.dry || (p.t -= dt) > 0) continue; p.t = rnd(.5, 1.4); const d = Math.hypot(p.x - h.x, p.z - h.z); if (d > 11) continue; const a = rnd(0, TAU), r = rnd(0, p.r * .7), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; G.fx.p.one({ x, y: .04, z, vy: .1, s: rnd(.07, .15), s1: .24, c: INK, a: .95, life: .7, t: T.bubble, add: 0, lit: 1 }); if (Math.random() < .5) G.fx.m.add({ type: M.ring, x, z, y: .03, r: rnd(.25, .5), c: [.16, .16, .19], a: .5, life: .9 }); } }
  copy(p, kind, lvl, x, z, pack) {
    const G = this.G; if (!G.wardrobe.has(kind)) return; p.dry = true; hear(G, 'inkcopy', p.x, p.z); if (this.told < 2 && this.told++ === 0) G.banner('The ink keeps a copy', '#d9cfb8', 1); const seed = rnd(0, 9);
    G.fx.m.add({ type: M.ring, x: p.x, z: p.z, y: .04, r: p.r * .9, c: [1.5, .22, .10], a: .8, life: SOON, fout: .1 });
    G.during(SOON, (dt, w) => {
      const u = w / SOON; for (let i = 0; i < 4; i++) { const a = seed + i * 1.6, q = Math.min(1, u * 1.8), P = (k) => [x + (p.x - x) * k + Math.sin(k * 6 + a) * .16, .05, z + (p.z - z) * k + Math.cos(k * 6 + a) * .16]; for (let j = 0; j < 4; j++) if ((j + 1) / 4 <= q + .25) stroke(G, P(j / 4), P(Math.min(q, (j + 1) / 4)), .13); }
      for (let i = 0; i < 5; i++) { const a = seed + w * 5 + i * TAU / 5, h = Math.max(0, u - .3) * 2.2, r = .55 * (1 - u * .5); stroke(G, [p.x + Math.cos(a) * r, 0, p.z + Math.sin(a) * r], [p.x + Math.cos(a + .7) * r * .5, h * rnd(.6, 1), p.z + Math.sin(a + .7) * r * .5], .16 + .1 * u); } if (Math.random() < dt * 22 * u) splash(G, p.x + rnd(-.3, .3), .1 + u, p.z + rnd(-.3, .3), 2, { v: [.4, 1.8] });
    }, () => {
      if (G.over) return; const at = G.nav.free(p.x, p.z, 2) || p, u = G.spawn(kind, at.x, at.z, lvl, { asleep: false, pack, thin: true }); u.blot = true; u.hpMax *= .5; u.hp = u.hpMax; u.dmg *= .8; u.xp = 0; u.yaw = Math.atan2(G.hero.x - at.x, G.hero.z - at.z); u.body.coat(WET); const c = u.body.rig?.clips.rise; if (c) { u.born = c.dur * .6; u.body.rig.play('rise', { fade: .001, speed: 1.5 }); }
      splash(G, p.x, .3, p.z, 26, { v: [1, 4.6], up: 3 }); hear(G, 'inkpour', p.x, p.z); p.empty = true; for (let i = 0; i < 6; i++) { const a = rnd(0, TAU); stain(G, p.x + Math.cos(a) * p.r * rnd(.7, 1.15), p.z + Math.sin(a) * p.r * rnd(.7, 1.15), rnd(.15, .4), 40); }
    });
  }
  /** Somebody made of ink drips where he goes, and leaves nothing but ink when he falls. */
  drip(f) { const G = this.G, u = f.body.u; if (u) { u.uRimK.value = 4.2; u.uTint.value.setRGB(.016, .018, .023); }          // wet all round: a cold edge, or he is black on black as long as he stands in the pool
    if (Math.random() < .10) G.fx.p.one({ x: f.x + rnd(-.3, .3), y: rnd(.3, 1.5) * f.scale, z: f.z + rnd(-.3, .3), vy: -.3, s: rnd(.05, .10), c: INK, a: .95, life: .6, t: T.drop, add: 0, lit: 1, g: 8, land: 2 }); if (Math.random() < .02) stain(G, f.x, f.z, rnd(.12, .28), 7); }
  // ---- the Saint
  /** It reads. Of the pools round it, one that has not been used gives up somebody who once lay there. */
  read(f) { const G = this.G, n = G.foes.filter((u) => u.blot && !u.dead).length; if (n > 1) return; const p = this.pools.filter((q) => !q.dry && Math.hypot(q.x - f.x, q.z - f.z) < 15).sort((a, b) => Math.hypot(a.x - G.hero.x, a.z - G.hero.z) - Math.hypot(b.x - G.hero.x, b.z - G.hero.z))[0]; if (p) this.copy(p, Math.random() < .5 ? 'ink_hermit' : 'quill_scribe', f.lvl, f.x, f.z, f.pack); }
  saint(dt) {
    const G = this.G; for (const f of G.foes) if (f.blot && !f.dead) this.drip(f); const g = G.boss; if (!g || g.kind !== 'stair_saint') { if (!g) this.stands = 0; return; } const R = g.body.rig; R.fold = (g.phase || 0) >= 1 && !g.dead ? 0 : 1; const h = G.hero, X = h.x - g.x, Z = h.z - g.z, d = Math.hypot(X, Z), k = (1.6 - d) * Math.min(1, dt * 8); if (!g.dead && !h.dead && d < 1.6) { const a = d > .05 ? Math.atan2(X, Z) : g.yaw; G.nav.move(h, Math.sin(a) * k, Math.cos(a) * k); }          // nobody walks through it
    if (!g.hexes.amp && !g.hexes.mark && !(g.amp > 0)) g.amp = R.fold ? -45 : 0;          // folded it is stairs, and a blade slides off stairs
   
    if ((g.phase || 0) !== this.stands) { this.stands = g.phase || 0; if (this.stands === 1) { g.busy = Math.max(g.busy, 2.0); G.banner('It gets up', '#e8dcc0', 1); hear(G, 'inkstand', g.x, g.z); G.vfx.p.burst(g.x, 1.6, g.z, { n: 26, up: 1, v: [1, 5], r: .7, s: [.06, .18], cs: [[.02, .02, .025], [.30, .27, .22]], life: [.7, 1.4], t: T.splinter, add: 0, lit: 1, g: 9, land: 2, spin: 9 }); } else if (this.stands === 2) G.banner('It has something to read to you', '#e8dcc0', 1); }
  }
}
