// What happens only in Stiltwick: what knocks is answered. Under the boards something knocks, two to five times. Everybody stops; whoever stands nearest stamps the same number back; then trade goes on.
// Whoever plays may do it himself: stamp (tap the ring on the boards) before they do, and the crack gives something up for it. Now and then it is the hero who does it on his own.
import { M, T } from '../../render/fx.js';
import { goldOf } from '../../data/scale.js';
const rnd = (a, b) => a + Math.random() * (b - a), hyp = Math.hypot, BEAT = .52;
export class Knocking {
  constructor(G) { this.G = G; this.wait = rnd(9, 14); this.k = null; this.no = (e) => this.tapped(e); addEventListener('pointerdown', this.no); }
  clear() { removeEventListener('pointerdown', this.no); this.k = null; }
  tapped(e) { const k = this.k, st = this.G.stage; if (!k || k.by || !k.done) return; const q = st.screen(k.x, 0, k.z, {}), s = innerWidth / st.w; if (hyp(q.x * s - e.clientX, q.y * s - e.clientY) < 58 && hyp(this.G.hero.x - k.x, this.G.hero.z - k.z) < 6) this.answer(this.G.hero); }
  /** One blow from below: the boards jump, dust falls out of them, every lamp shivers. */
  hit(x, z, up = false) { const G = this.G; G.sound('stiltknock', x, z, up ? .8 : 1, up ? 1.5 : 1); G.fx.m.add({ type: M.ring, x, z, r: up ? .8 : 1.5, c: up ? [1.6, .9, .4] : [.5, .8, .75], a: up ? .5 : .7, life: .55, fin: .02, fout: .4 }); for (let i = 0; i < (up ? 5 : 11); i++) G.fx.p.one({ x: x + rnd(-1, 1), y: .06, z: z + rnd(-1, 1), vy: rnd(.6, 1.9), vx: rnd(-.3, .3), vz: rnd(-.3, .3), s: rnd(.02, .06), c: [.34, .30, .24], a: .8, life: rnd(.4, .8), t: T.soft ?? 0, add: 0, g: 5 }); if (!up) G.shake?.(.10); }
  answer(who) { const k = this.k, G = this.G; k.by = who; k.i = 0; k.t = -.25; if (who === G.hero) { k.mine = true; } }
  update(dt) {
    const G = this.G, W = G.town, h = G.hero; if (!W || h.dead) return; const k = this.k;
    if (!k) { if ((this.wait -= dt) > 0 || W.shopping) return; const a = rnd(0, 6.28), p = G.nav.free(h.x + Math.cos(a) * 3, h.z + Math.sin(a) * 3, 3); this.wait = rnd(26, 44); if (!p) return; this.k = { x: p.x, z: p.z, n: 2 + (Math.random() * 4 | 0), i: 0, t: 0, by: null, done: false }; return; }
    k.t += dt;
    if (!k.done) { if (k.i < k.n && k.t > k.i * BEAT) { k.i++; this.hit(k.x, k.z); if (k.i === 1) for (const p of W.all) if (p.body?.rig && !p.sits && p.k !== 'beast' && hyp(p.x - k.x, p.z - k.z) < 14) { p.busy = true; (k.held ||= []).push(p); p.vx = p.vz = 0; } } if (k.i >= k.n && k.t > k.n * BEAT + .3) { k.done = true; k.t = 0; G.fx.m.add({ type: M.ring, x: k.x, z: k.z, r: 1.1, c: [1.5, 1.0, .35], a: .6, life: 2.2, fin: .2, fout: .6 }); } return; }
    if (!k.by) { if (k.t > 1.5) { const near = (k.held || []).filter((p) => p.body && p.k !== 'beast').sort((a, b) => hyp(a.x - k.x, a.z - k.z) - hyp(b.x - k.x, b.z - k.z))[0]; this.answer(near && Math.random() < .7 ? near : h); } return; }
    const w = k.by; if (k.i < k.n) { if (k.t > k.i * BEAT) { k.i++; this.hit(w.x, w.z, true); if (w !== h && w.body?.rig?.clips?.stamp) W.turnTo(w, 'stamp'); } return; }
    if (k.t < k.n * BEAT + .5) return; for (const p of k.held || []) { p.busy = false; if (p === w && p.act) W.turnTo(p, p.act[0]); } if (k.mine) { const n = Math.round(goldOf(h.save.lvl) * rnd(1.5, 4)); h.save.gold += n; G.sound('coin', k.x, k.z, .7); G.fx.p.burst?.(k.x, .1, k.z, { n: 12, up: 1.4, v: [1, 3], s: [.03, .06], c: [2.4, 1.5, .4], life: .8, add: 1, g: 7 }); this.gave = (this.gave || 0) + n; const p = (k.held || []).find((q) => q.body && hyp(q.x - h.x, q.z - h.z) < 9); if (p) W.say(p, ['It likes you. Sorry about that.', 'Exactly the right number. Nicely done.', 'Take the money. It knows if you leave it.'][Math.random() * 3 | 0]); } this.n = (this.n || 0) + 1; this.k = null;
  }
}
