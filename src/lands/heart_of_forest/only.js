// Only here: sever the roots, then face what they fed. In five rooms a root comes down out of the dark, and with every beat something goes through it to the one at the end. Whoever stands before it in peace cuts it. Each one that is cut makes the heart beat faster, in all the walls, in every lamp, and leaves the Warden weaker; each one that is left goes on feeding him.
// And in the end there are two: when the Warden falls he is not refused his death, but it is not his alone.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { WORLD } from '../../render/surface.js'; import { burst, stain } from '../quick/matter.js';
const hyp = Math.hypot, GOLD = '#ffcf7a', RED = '#ff8a5a', LORD = 'v_heart_warden', WITCH = 'v_heart_witch', SAYS = ['One. It has felt that', 'Two. It beats faster', 'Three. The walls are listening', 'Four. Somebody is getting up', 'That was the last. Now go and see him'];
const roots = (Part) => class extends Part {
  begin() {
    const { G, R } = this; this.L = R.places(5, ['v_heart_root'], this).filter((p) => p.p).map((p) => ({ ...p, s: 0, hit: 0, ring: this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.15, c: [1.7, .85, .18], a: .8 }) })); this.all_ = this.L.length; this.cut = 0; this.beat = 0; this.t2 = 0; this.w = 0; this.act = 0; G.wardrobe.fetch([WITCH]).catch(() => {}); const B = G.A.boss; WORLD.uBreath.value.set(0, 0, B.cx, B.cz);
    R.refuses = (u) => u.kind === LORD && G.wardrobe.has(WITCH) && this.falls(u);
  }
  /** Beats a minute: a sleeper's at first, and at the end nobody's. */
  bpm() { const b = this.G.boss; return this.act === 2 ? 128 + 14 * (b?.phase || 0) : b ? 100 + 10 * (b.phase || 0) : 46 + 9 * this.cut; }
  pulse(dt) {
    const { G, R } = this, h = G.hero, gap = 60 / this.bpm(); this.t2 += dt; this.w += dt * 1.6; if (this.t2 >= gap) { this.t2 %= gap; const d = Math.min(1, hyp(h.x - WORLD.uBreath.value.z, h.z - WORLD.uBreath.value.w) / 60); G.sound('heart', h.x, h.z, .30 - .14 * d, .80 + this.cut * .03); }
    const u = this.t2, k = Math.exp(-(((u - .08) / .07) ** 2)) + .62 * Math.exp(-(((u - .30) / .09) ** 2)); this.beat += (k - this.beat) * Math.min(1, dt * 22); const v = WORLD.uBreath.value; v.x = this.w; v.y = this.beat; G.stage.lights.scale = .62 + .62 * this.beat; R.light(.94 + .10 * this.beat, .97 + .07 * this.beat);
  }
  awake(p, r) { return this.G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - p.x, f.z - p.z) < r); }
  sever(p, dt) {
    const { G, X } = this, h = G.hero, x = p.p.x, z = p.p.z; if ((p.s += dt) < .3 + p.hit * .42) return; p.hit++; const a = Math.atan2(x - h.x, z - h.z); if (!h.busy) h.yaw = a; burst(G, X, x - Math.sin(a) * .7, .9, z - Math.cos(a) * .7, 14, { v: 3.4 }); G.vfx.gore(x, .9, z, -Math.sin(a), -Math.cos(a), .7); this.play('run', x, z, .9, .8 + p.hit * .1); G.stage.quake(.18, x, z); if (p.hit < 4) return; G.wreck.go(p.p, { x: x - h.x, z: z - h.z, k: 1.5, by: 'urge' }); this.felled(p, a);
  }
  /** It is through: by the axe, or by whatever flew about in a fight. */
  felled(p, a = Math.random() * 6) {
    const { G, X } = this, h = G.hero, x = p.p.x, z = p.p.z; p.done = true; this.cut++; this.drop(p.ring); for (let i = 0; i < 5; i++) burst(G, X, x + (Math.random() - .5) * 1.6, .4 + i * .7, z + (Math.random() - .5) * 1.6, 12, { v: 4 }); G.vfx.gore(x, 1.4, z, -Math.sin(a), -Math.cos(a), 1.8); G.gibs.meat(x, 1.4, z, 14, 0, 0, 1.4); stain?.(G, X, x, z, 2.2); this.play('hit', x, z, 1); G.stage.quake(.7, x, z); this.t2 = 9; G.banner(this.cut >= this.all_ ? SAYS[4] : SAYS[Math.min(3, this.cut - 1)], GOLD, 1.7); G.mend?.(h, h.hpMax * .25); h.bless('rule_' + this.name, 'dmg', 18, 22);
  }
  tick(dt) {
    const { G } = this, h = G.hero; this.pulse(dt); const b = G.boss;
    if (b && b.kind === LORD && !this.act) { this.act = 1; const left = this.all_ - this.cut; if (left > 0) { b.hpMax *= 1 + .06 * left; b.hp = b.hpMax; G.after(2.2, () => G.banner(left > 1 ? 'What you have not cut still feeds him' : 'One root still feeds him', RED, 1.5)); } }
    if (this.dying) return this.rises(dt); if (h.dead) return;
    for (const p of this.L) { if (p.done) continue; if (p.p.gone) { this.felled(p); continue; } if (hyp(p.x - h.x, p.z - h.z) < 1.5 && !this.awake(p, 6.5)) this.sever(p, dt); else if (p.s > 0) p.s = Math.max(p.hit * .42, p.s - dt); }
  }
  /** He goes down on his knees like anybody. Then something takes hold of his ribs from inside. */
  falls(u) { if (this.dying || this.act === 2) return this.dying === u; const { G } = this, c = u.body.rig.clips.die; this.dying = u; this.k = 0; this.n = 0; u.hp = 1; u.safe = 9; u.busy = 9; u.act = null; u.stag = 0; u.speed = 0; G.dangers.length = 0; u.body.rig.layers.length = 0; u.body.rig.play('die', { hold: true, fade: .15 }); this.long = Math.max(1.8, (c?.dur || 2.6) * .92); G.slowmo(.3, .9); G.voice(u, 'die'); G.banner('He is not alone in there', RED, 1.8); return true; }
  rises(dt) {
    const { G, X } = this, u = this.dying; this.k += dt; u.safe = 9; u.busy = 9; u.vx = u.vz = 0; if (this.k > this.n * .22 + .5) { this.n++; const p = u.body.at('chest'); burst(G, X, p.x, p.y, p.z, 8, { v: 3 }); G.vfx.gore(p.x, p.y, p.z, Math.random() - .5, Math.random() - .5, .8); G.gibs.meat(p.x, p.y, p.z, 4, 0, .1, 1.1); G.stage.quake(.3, u.x, u.z); this.play('run', u.x, u.z, .7, .7); }
    if (this.k < this.long) return; const b = u.body, x = u.x, z = u.z; this.dying = null; this.act = 2; u.dead = true; u.hp = 0; if (u.lamp) G.stage.lights.remove(u.lamp); u.last?.(); G.foes.splice(G.foes.indexOf(u), 1); G.vfx.gore(x, 1.3, z, 0, .1, 2.4); G.vfx.boom(x, z, 4.5, 'blood', 1.6, 1.2); G.gibs.meat(x, 1.4, z, 34, 0, 0, 2); G.gibs.burst(b, 0, 0, 1.7, 255, () => G.wardrobe.give(b)); G.sound('gib', x, z, 1); G.stage.quake(1, x, z); G.hitstop?.(.1);
    const w = G.boss = G.spawn(WITCH, x, z, G.lvl + 2, { asleep: false }); w.yaw = u.yaw; w.born = (w.body.rig.clips.rise?.dur || 2.6) * .9; w.body.rig.play('rise', { fade: .001 }); G.hud?.boss(w); G.voice(w, 'roar'); G.banner('The Witch of the Wood', RED, 2);
  }
  /** Auto-play goes and cuts, once it is quiet. */
  want(h) { if (this.G.boss || this.awake(h, 9)) return null; let b = 13, s = null; for (const p of this.L) { if (p.done) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return s; }
  clear() { super.clear(); this.G.stage.lights.scale = 1; WORLD.uBreath.value.set(0, 0, 0, 0); }
};
export const Roots = rule({ roots: { kind: 'roots', of: 'metal', c: [1.9, 1.02, .24], d: [.50, .20, .04], edge: [2.9, 1.35, .28], loud: 0, says: [] } }, { own: { roots }, says: ['He pulls something out of the wall', 'She is short of hands'] });
