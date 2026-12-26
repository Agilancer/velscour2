// What happens only in Thornwood Barrow: the way in closes behind you. Go into one of four rooms where somebody waits, and briars stand up in every passage of it
// until they are all dead, or until the wood has lost interest. They take back their ground cell by cell, and give it back the same way.
import { widen } from '../world/train.js';
import { U, CELL } from '../world/gen.js';
const PROP = 'v_thornspear', LAST = 14, STEP = [[-1, 0], [0, -1], [1, 0], [0, 1]], rnd = (a, b) => a + Math.random() * (b - a);
export class Briars {
  constructor(G) { this.G = G; this.now = null; const L = G.A.path.slice(2, -1).filter((o) => G.packs.some((p) => p.room === o.id)); this.rooms = L.filter((_, i) => i % 2 === 0).slice(0, 4); }
  /** Every place where this room's floor runs on into a passage. */
  gaps(o) { const A = this.G.A, out = []; for (let j = o.y; j < o.y + o.h; j++) for (let i = o.x; i < o.x + o.w; i++) for (const [a, b] of STEP) { const T = A.at(i + a, j + b); if (T >= 0 && T !== o.id) out.push({ x: (i + .5 + a * .62) * U, z: (j + .5 + b * .62) * U, a, b }); } return out; }
  shut(o) {
    const G = this.G, nav = G.nav, cells = [], thorns = [], here = [G.hero, ...G.allies]; for (const q of this.gaps(o)) { for (let k = -4; k < 4; k++) for (const d of [-.25, .25]) { const x = q.x + (q.a ? d : (k + .5) * CELL), z = q.z + (q.b ? d : (k + .5) * CELL), i = nav.i(x, z); if (nav.g[i] && !here.some((u) => Math.hypot(u.x - x, u.z - z) < 1)) { nav.g[i] = 0; cells.push(i); } }
      for (const k of [-1.35, -.45, .45, 1.35]) { const m = G.prop(PROP); if (!m) break; m.scale.setScalar(rnd(.62, .85)); m.rotation.set(rnd(-.2, .2), rnd(0, 6), rnd(-.2, .2)); thorns.push({ m, x: q.x + (q.a ? 0 : k), z: q.z + (q.b ? 0 : k), wait: rnd(0, .3) }); } G.sound('dig', q.x, q.z, .8); }
    for (const p of G.packs) if (p.room === o.id && p.up) for (const f of p.live || []) if (!f.dead) f.wake(); widen(nav); this.now = { o, cells, thorns, t: 0, up: 0, open: false }; G.stage.quake(.35, G.hero.x, G.hero.z); if (!this.told) { this.told = true; G.banner('The way in has grown over', '#c8d8a0', .9); }
  }
  open(quiet) { const N = this.now; if (!N || N.open) return; N.open = true; N.t = 0; for (const i of N.cells) this.G.nav.g[i] = 1; widen(this.G.nav); this.G.goal = null; if (!quiet) this.G.sound('wood', N.o.cx, N.o.cz, .5); }
  update(dt) {
    const G = this.G, h = G.hero, N = this.now; if (!N) { if (G.boss || h.dead) return; const o = this.rooms.find((r) => h.x > r.x * U + 2.2 && h.x < (r.x + r.w) * U - 2.2 && h.z > r.y * U + 2.2 && h.z < (r.y + r.h) * U - 2.2); if (o && G.packs.some((p) => p.room === o.id && p.up && p.live?.some((f) => !f.dead))) { this.rooms.splice(this.rooms.indexOf(o), 1); this.shut(o); } return; }
    N.t += dt; N.up = Math.max(0, Math.min(1.3, N.up + (N.open ? -dt * 1.6 : dt * 2.4))); for (const q of N.thorns) { const u = Math.max(0, Math.min(1, N.up - q.wait)); q.m.position.set(q.x, -3.4 * (1 - u * (2 - u)), q.z); if (!N.open && Math.hypot(q.x - h.x, q.z - h.z) < 1) G.afflict(h, 'slow', 35, .3); }
    if (N.open) { if (N.up <= 0) this.gone(); return; } if (h.dead || N.t > LAST || !G.packs.some((p) => p.room === N.o.id && p.up && p.live?.some((f) => !f.dead))) this.open();
  }
  gone() { for (const q of this.now?.thorns || []) this.G.unprop(PROP, q.m); this.now = null; }
  clear() { this.open(true); this.gone(); }
}
