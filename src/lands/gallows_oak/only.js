// Only here: the ropes come down. Every now and then one of them has somebody on it. He is set on his feet, he does what he can, and after a dozen breaths he is wanted above again, unless somebody has cut him down.
// And the tree: it stands on the hilltop from the first moment, one sees it before one has any business with it, and nobody walks through it.
import * as THREE from 'three'; import { rule } from '../quick.js'; import { M, T } from '../../render/fx.js'; import { THRONE } from './kit.js'; import { strand, dropped } from './foes.js';
const P = new THREE.Vector3(), IRON = [.20, .17, .16], LORD = 'v_oak_lord', CALM = '#a9d8b4', WARM = '#ffd98a', hyp = Math.hypot, S = Math.sin, C = Math.cos, TAU = Math.PI * 2, KINDS = ['v_oak_neck', 'v_oak_neck', 'v_oak_foot', 'v_oak_sack', 'v_oak_drawn'];
const ropes = (Part, Clock) => class extends Clock {
  get D() { return { tell: 2.2, last: this.G.boss ? 8 : 13 }; }
  shelter() { const { G } = this, h = G.hero; if (h.dead || h.hp < h.hpMax * .5 || G.boss?.dead || G.foes.filter((f) => !f.dead && !f.asleep).length > 9) return false; const n = 1, P = this.reach(n, 6.5, 3, 2.6); if (!P.length) return false; this.at = P; return undefined; }
  told() { const { G } = this, h = G.hero, L = KINDS.filter((k) => G.wardrobe.has(k)); this.men = []; this.last = G.boss ? 8 : 13; for (const p of this.at) { const kind = L[Math.random() * L.length | 0]; if (!kind) continue; const f = G.spawn(kind, p.x, p.z, G.lvl || this.R.lvl, { asleep: false }); f.born = this.tell; f.y = 9; f.lowered = true; f.xp = 0; f.yaw = Math.atan2(h.x - p.x, h.z - p.z); this.hold(f, 9); this.men.push({ f, x: p.x, z: p.z }); this.mark({ type: M.blob, x: p.x, z: p.z, r: .8, y: .06, c: [.012, .010, .014], a: .7, add: 0, life: this.tell, fin: .6, fout: .1 }); this.mark({ type: M.select, x: p.x, z: p.z, r: 1.2, y: .08, c: [2.0, 1.4, .6], a: .8, life: this.tell, fout: .1 }); } }
  hold(f, y) { f.y = y; const s = f.body.st; s.x = f.x; s.z = f.z; s.y = y; }
  neck(f) { return f.kind === 'v_oak_foot' ? 4.2 : f.kind === 'v_oak_sack' ? .7 : f.kind === 'v_oak_drawn' ? .8 : 1.75; }
  line(f, from = 14) { strand(this.G, [f.x, from, f.z], [f.x, (f.y || 0) + this.neck(f), f.z]); }
  coming(dt, u) { for (const m of this.men) { const f = m.f; if (f.dead) continue; const y = 9 * (1 - u) ** 1.4; this.hold(f, y); f.yaw += Math.sin(this.t * 3) * dt * .8; this.line(f); } }
  start() { const { G } = this; for (const m of this.men) { const f = m.f; if (f.dead) continue; this.hold(f, 0); f.born = 0; f.cds?.fill?.(.5); G.sound('slam', f.x, f.z, .5, 1.2); G.stage.quake(.12, f.x, f.z); G.vfx.p.burst(f.x, .1, f.z, { n: 10, up: 1.2, v: [1, 3], r: .3, s: [.05, .12], cs: [[.30, .27, .20], [.20, .22, .26]], life: [.4, .9], t: T.splinter, add: 0, lit: 1, g: 12, land: 3, spin: 8 }); G.voice(f, 'wake'); } }
  during(dt, u) { for (const m of this.men) { const f = m.f; if (f.dead) { if (!m.cut) { m.cut = true; m.t = 0; const h = this.G.hero; h.bless?.('rule_ropes', 'dmg', 18, 9); if (this.cutN = (this.cutN || 0) + 1, this.cutN < 4) this.G.banner('Cut down', CALM, 1); } m.t += dt; if (m.t < 1.2) strand(this.G, [f.x, 14, f.z], [f.x, 1.8 + m.t * m.t * 12, f.z]); continue; } this.line(f); if (u > .86) { this.told2 ??= 0; if (Math.random() < dt * 8) this.G.stage.quake(.05); } } }
  stop() {
    const { G } = this; let any = false; for (const m of this.men) { const f = m.f; if (f.dead || f.gone) continue; any = true; f.born = 9; f.vx = f.vz = 0; f.stun = 0; f.x0 = f.x; G.sound('whoosh', f.x, f.z, .7, .6);
      G.during(.95, (dt, t) => { if (f.dead) return; f.born = 9; const y = 9.5 * (t / .95) ** 2; this.hold(f, y); this.line(f); }, () => { if (f.dead) { f.y = 0; return; } f.dead = true; f.gone = true; if (f.lamp) G.stage.lights.remove(f.lamp); G.wardrobe.give(f.body); const i = G.foes.indexOf(f); if (i >= 0) G.foes.splice(i, 1); }); }
    if (any && this.said < 4) G.banner('Up again', WARM, .9); this.men = [];
  }
  clear() { for (const m of this.men || []) if (!m.f.dead) m.f.y = 0; super.clear(); }
};
const Base = rule({ ropes: { kind: 'ropes', of: 'hair', every: 27, first: .5, says: ['The ropes are coming down'] } }, { own: { ropes }, says: ['It lets go of the oldest', 'The lowest bough has begun to move'] });
export class FourHundredRopes extends Base {
  constructor(G) { super(G); const A = G.A; this.x = A.boss.cx - THRONE; this.z = A.boss.cz - THRONE; this.eye = 1; this.body = null; G.briars = this; G.wardrobe.fetch(['v_oak_hung', LORD]).catch(() => {}); this.lamps = []; }
  update(dt) { super.update(dt); this.tree(dt); this.hang(); }
  /** Whoever is of this place hangs on something. One sees it go up from each of them. */
  hang() { const { G } = this, h = G.hero; if (!h) return; for (const f of G.foes) { if (f.dead || f.asleep && !f.body?.root?.visible || (f.kind !== 'v_oak_neck' && f.kind !== 'v_oak_cage') || f.lowered || hyp(f.x - h.x, f.z - h.z) > 15) continue; const p = f.body.at?.('head', P), cage = f.kind === 'v_oak_cage'; if (!p) continue; strand(G, [f.x + (p.x - f.x) * .4, 14, f.z + (p.z - f.z) * .4], [p.x, p.y + (cage ? .5 : -.05), p.z], cage ? .13 : .10, .03, cage ? IRON : undefined); } }
  tree(dt) {
    const { G } = this, h = G.hero, B = G.boss, W = G.wardrobe; if (!h) return; if (!this.lamps.length) this.lamps.push(G.stage.lights.add({ x: this.x + .8, y: 2.0, z: this.z + .8, c: [1, .72, .34], p: 15, r: 5.5, flick: .25, halo: .2 }), G.stage.lights.add({ x: this.x + 2.2, y: 3.6, z: this.z + 2.2, c: [1, .80, .52], p: 26, r: 11, flick: .05, halo: 0 }));
    if (B?.kind === LORD) { B.amp = Math.max(B.hexes?.amp?.a || 0, hyp(h.x - this.x, h.z - this.z) < 4.4 ? 40 : 0);          // the hollow is soft: whoever dares to stand at it hurts it more
      B.yaw = Math.PI / 4; B.x = this.x; B.z = this.z; const u = B.body.u; if (u?.uFlash) u.uFlash.value.w = Math.min(.10, u.uFlash.value.w); if (u?.uRimK) u.uRimK.value = Math.min(u.uRimK.value, .5); if (this.body) { W.give(this.body); this.body = null; } this.wall(1.55); if (B.dead && !this.fell) this.falls(B); return; }
    if (B || G.over || !W.has(LORD)) return; this.wall(1.55); const far = hyp(h.x - this.x, h.z - this.z); if (far > 40) { if (this.body) this.body.root.visible = false; return; }
    if (!this.body) { const b = this.body = W.take(LORD, undefined, { lod: 0 }); if (b.u?.uBlood) b.u.uBlood.value = 0; if (b.u?.uRimK) b.u.uRimK.value = .5; Object.assign(b.st, { x: this.x, y: 0, z: this.z, yaw: Math.PI / 4, scale: 1, vx: 0, vz: 0, look: null, still: false }); } this.body.root.visible = true; this.body.update(dt);
  }
  /** It does not come to anybody: whoever fights from afar has to go as near as his spells reach. */
  fetch(h) { const B = this.G.boss; if (B?.kind === LORD && !B.dead) { const x = this.x - h.x, z = this.z - h.z, d = hyp(x, z); if (d > (this.nearer ? 7.2 : 8.8)) { this.nearer = true; const q = this.step ||= {}; q.x = h.x + x / d * 1.4; q.z = h.z + z / d * 1.4; if (this.G.nav.ok(q.x, q.z)) return q; } else this.nearer = false; } return super.fetch(h); }
  /** Nobody walks through a trunk. */
  wall(r) { const { G } = this; for (const q of [G.hero, ...G.allies, ...G.foes]) { if (q.dead || q.F?.boss) continue; const x = q.x - this.x, z = q.z - this.z, d = hyp(x, z), m = r + (q.r || .4); if (d < m && d > .01) G.nav.move(q, x / d * (m - d), z / d * (m - d)); } }
  /** When it is over it lets go of all of them. */
  falls() { this.fell = true; const { G } = this; for (let i = 0; i < 16; i++) G.after(.5 + i * .16 + Math.random() * .1, () => { const a = Math.random() * TAU, d = 2.2 + Math.random() * 5.5, x = this.x + S(a) * d, z = this.z + C(a) * d; if (G.nav.ok(x, z)) dropped(G, x, z, .55); }); }
  /** So large a thing is looked at from further off, and a little past the hero. */
  look(st) {
    const { G } = this, h = G.hero, B = G.boss, on = B?.kind === LORD && !G.over, far = h ? hyp(h.x - this.x, h.z - this.z) : 99, k = on ? 1 : Math.max(0, Math.min(1, (17 - far) / 6)) * .8; this.k = (this.k || 0) + (k - (this.k || 0)) * .05; if (this.k < .01) { this.eye = 1; return; } const tall = st.C.aspect < 1, w = Math.min(1, 9 / Math.max(1, far)) * (tall ? .62 : .50) * this.k;
    st.aim.x += (this.x - h.x) * w; st.aim.z += (this.z - h.z) * w; this.eye = 1 + (tall ? .42 : .34) * this.k + Math.max(0, far - 7) * .022 * this.k;
  }
  clear() { for (const l of this.lamps) this.G.stage.lights.remove(l); this.lamps = []; if (this.body) { this.G.wardrobe.give(this.body); this.body = null; } super.clear(); }
}
