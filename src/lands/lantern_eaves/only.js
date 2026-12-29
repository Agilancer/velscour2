// What happens only in Lanternrest: a lantern goes out, and until it burns again nobody says a word. The whole town turns its head to it; the other lights draw in their breath; far below something pale opens its eyes and looks up. Then somebody lights it, and everybody finishes his sentence.
// Whoever plays may be quicker: touch the dead lantern, or simply walk up to it. They pay for it in coin, and in thanks. On his own the hero does it whenever he is the nearest.
import { M } from '../../render/fx.js';
import { goldOf } from '../../data/scale.js';
const rnd = (a, b) => a + Math.random() * (b - a), hyp = Math.hypot, SAID = ['It\'s gone back down. Everybody all right?', 'Third wick this week. All on the same side.', 'Right. Where was I before the screaming?', 'Quick work. Last time it got a hand over the rail.', 'Count heads, please. I\'ll count the lamps.', 'Did you see how close those eyes got?'];
export class Gutter {
  constructor(G) { this.G = G; this.wait = rnd(8, 13); this.k = null; this.n = 0; this.no = (e) => this.tapped(e); addEventListener('pointerdown', this.no); for (const p of this.lamps()) p.out.gone = true; }
  clear() { removeEventListener('pointerdown', this.no); this.k && this.hush(1); this.k = null; }
  /** Every street lantern: its post, and the two shades of which one hangs there at a time. */
  lamps() { return this.L ||= this.G.A.props.filter((p) => p.m === 'v_rest_lamp' && p.parts).map((p) => ({ x: p.x + .6, z: p.z + .5, lit: p.parts.find((q) => q.m === 'v_rest_lit'), out: p.parts.find((q) => q.m === 'v_rest_out') })).filter((p) => p.lit && p.out); }
  hush(k, s = .2) { const A = this.G.audio, g = A?.master?.gain; if (g && A.ac) g.setTargetAtTime(A.vol.master * k, A.ac.currentTime, s); }
  lights() { return [...this.G.stage.lights.all].filter((l) => l.prop && !l.life); }
  tapped(e) { const k = this.k, st = this.G.stage; if (!k || k.by || k.t < .2) return; const q = st.screen(k.p.x, 2 + (k.y || 0), k.p.z, {}), s = innerWidth / st.w; if (hyp(q.x * s - e.clientX, q.y * s - e.clientY) < 70 && hyp(this.G.hero.x - k.p.x, this.G.hero.z - k.p.z) < 8) k.by = this.G.hero; }
  begin(p) {
    const G = this.G, W = G.town, k = this.k = { p, t: 0, by: null, y: G.A.heights.at(p.x, p.z), held: [], L: this.lights().map((l) => ({ l, p: l.p, own: l.prop === p.lit })) }; G.sound('restout', p.x, p.z, 1); p.lit.gone = true; p.out.gone = false; this.hush(.22);
    for (const q of W.all) if (q.body?.rig && !q.sits && hyp(q.x - p.x, q.z - p.z) < 22) { q.busy = true; q.vx = q.vz = 0; q.held = 9; k.held.push(q); if (q.k !== 'beast') q.yaw = Math.atan2(p.x - q.x, p.z - q.z); }
    k.ring = G.fx.m.add({ type: M.ring, x: p.x, z: p.z, r: 1.2, c: [.5, .75, 1.3], a: .5, life: 0 }); for (let i = 0; i < 14; i++) G.fx.p.one({ x: p.x + rnd(-.1, .1), y: k.y + 2.6 + rnd(0, .3), z: p.z + rnd(-.1, .1), vx: rnd(-.12, .12), vz: rnd(-.12, .12), vy: rnd(.3, .9), s: rnd(.06, .16), c: [.22, .25, .30], a: .5, life: rnd(.8, 1.8), add: 0, g: 0 });
  }
  /** Two pale eyes in the depth beside the lantern; they come nearer as long as it is dark. */
  eyes(k) { const G = this.G, u = Math.min(1, k.t / 5), y = k.y - 7.5 + 2.6 * u, x = k.p.x + 3.4, z = k.p.z + 3.4; for (const s of [-.34, .34]) G.fx.p.one({ x: x + s * (1 + u), y, z: z - s * (1 + u), vy: .05, vx: 0, vz: 0, s: .20 + .16 * u, c: [.8, 1.1, 1.5], a: .35 + .4 * u, life: .22, add: 1, g: 0 }); }
  light(w) {
    const { G, k } = this, p = k.p; p.lit.gone = false; p.out.gone = true; k.on = true; k.t = 0; G.sound('restlit', p.x, p.z, 1); this.hush(1, .5); if (k.ring) { k.ring.c = [1.6, .85, .25]; k.ring.life = .8; k.ring.t = 0; }
    for (let i = 0; i < 18; i++) G.fx.p.one({ x: p.x + rnd(-.2, .2), y: k.y + 2.4 + rnd(-.2, .3), z: p.z + rnd(-.2, .2), vx: rnd(-1, 1), vz: rnd(-1, 1), vy: rnd(.4, 2.2), s: rnd(.03, .07), c: [2.4, 1.2, .3], a: 1, life: rnd(.5, 1.1), add: 1, g: 3 });
    for (const q of k.held) { q.busy = false; q.held = Math.random() * 1.2; } const h = G.hero; if (w === h) { const n = Math.round(goldOf(h.save.lvl) * rnd(1.5, 3.5)); h.save.gold += n; G.sound('coin', p.x, p.z, .7); this.gave = (this.gave || 0) + n; }
    const says = (w !== h && w?.body ? w : k.held.filter((q) => q.k !== 'beast').sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]); if (says?.body && hyp(says.x - h.x, says.z - h.z) < 12) G.town.say(says, SAID[this.n % SAID.length]); this.n++;
  }
  update(dt) {
    const G = this.G, W = G.town, h = G.hero; if (!W || h.dead) return; const k = this.k;
    if (!k) { if ((this.wait -= dt) > 0 || W.shopping) return; const p = this.lamps().map((p) => [hyp(p.x - h.x, p.z - h.z), p]).filter(([d]) => d < 13).sort((a, b) => a[0] - b[0])[0]; this.wait = rnd(24, 40); if (p) this.begin(p[1]); return; }
    k.t += dt;
    if (!k.on) {
      for (const { l, p, own } of k.L) l.p = own ? 0 : p * (1 - .48 * Math.min(1, k.t * 2.5)); if ((k.e = (k.e || 0) - dt) < 0) { k.e = .05; this.eyes(k); } const d = hyp(h.x - k.p.x, h.z - k.p.z); if (k.by || d < 1.9 || k.t > 3.2 + (d < 7 ? 1.6 : 0)) { const near = k.held.filter((q) => q.k !== 'beast').sort((a, b) => hyp(a.x - k.p.x, a.z - k.p.z) - hyp(b.x - k.p.x, b.z - k.p.z))[0]; this.light(k.by || d < 4.2 ? h : near || h); } return;
    }
    const u = Math.min(1, k.t / .8); for (const { l, p, own } of k.L) l.p = own ? p * (1 + 1.4 * (1 - u)) * Math.min(1, u * 5) : p * (.52 + .48 * u); if (u >= 1) { for (const { l, p } of k.L) l.p = p; this.k = null; }
  }
}
