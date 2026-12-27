// Only here: grave goods. In every room there stands a piece that belonged to somebody. Whoever lifts it has it: gold, a thing to wear, and for a while the luck that lay in it. But its owner lies next to it, and has only been asleep.
// Each further piece is worth more, and who gets up for it is worse; and he at the end has counted them.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { burst, hang, fleck, stain, glow, rnd, TAU } from '../quick/matter.js';
const hyp = Math.hypot, near = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < r * r, SHUT = [1.5, .95, .28];
/** What lay in it, how much of it and what one calls it; and to whom it belonged, how many of them. The first is the first he lifts, wherever he lifts it. */
const OWNER = [['armor', 45, 'A shield arm', 'v_king_guard', 2], ['dmg', 18, 'An axe arm', 'v_king_axe', 1], ['crit', 12, 'A nose for blood', 'v_king_hound', 4], ['speed', 18, 'A horse', 'v_king_rider', 1], ['dmg', 20, 'A long arm', 'v_king_axe', 1, 'v_king_guard', 1], ['armor', 60, 'A whole wall', 'v_king_guard', 3], ['speed', 22, 'The hunt', 'v_king_rider', 1, 'v_king_hound', 3], ['as', 20, 'Four hands', 'v_king_axe', 2]];
const goods = (Part) => class extends Part {
  begin() { this.n = 0; this.L = this.R.places(12, 'v_king_prize', this).filter((p) => p.p).map((p, i) => ({ x: p.p.x, z: p.p.z, p: p.p, block: p.block, i, t: rnd(0, 6) })); for (const p of this.L) { p.ring = this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.25, c: SHUT, a: .8 }); } }
  /** A free place beside it, out of his way and where one can come from. */
  grave(p, a) { for (let i = 0; i < 9; i++) { const b = a + i * .7, q = this.G.nav.free(p.x + Math.sin(b) * rnd(2.6, 3.6), p.z + Math.cos(b) * rnd(2.6, 3.6), 1.6); if (q && !near(q, this.G.hero, 1.8) && this.G.nav.clear(q.x, q.z, this.G.hero.x, this.G.hero.z)) return q; } return null; }
  take(p) {
    const { G, X } = this, h = G.hero, k = this.n++, O = OWNER[Math.min(k, OWNER.length - 1)], [what, amt, name] = O, a0 = Math.atan2(p.x - h.x, p.z - h.z); p.off = true; this.drop(p.ring); this.play('hit', p.x, p.z); burst(G, X, p.x, 1.2, p.z, 46, { v: 5 }); glow(G, X, p.x, p.z, 2); G.stage.quake(.3, p.x, p.z);
    if (!p.p.gone) G.wreck.go(p.p, { by: 'hero', x: p.x - h.x, z: p.z - h.z, k: 1.2 }); for (let i = 0; i < 3 + Math.min(4, k); i++) { const b = rnd(0, TAU), q = G.nav.free(p.x + Math.sin(b) * 1.5, p.z + Math.cos(b) * 1.5, 1.2) || p; G.loot.drop(q.x, q.z, { gold: G.loot.coins(6, 14, G.lvl, 1 + .3 * k) }); }
    if (k % 2 === 0) G.wreck.purse?.fly({ gear: k > 3 ? 2 : 1 }, p.x, 1.2, p.z); h.bless('goods_' + what, what, amt, 40); G.banner(k ? `${name} is yours. Its owner is up` : 'You have it. Its owner is up', '#ffd98a', k < 2 ? 1.3 : .8); this.R.spoke = G.t;
    let j = 0; for (let i = 3; i < O.length; i += 2) for (let m = 0; m < O[i + 1]; m++, j++) this.rise(p, O[i], a0 + (j % 2 ? 1 : -1) * (.7 + .8 * (j >> 1)), .5 + j * .22);
  }
  /** The boards lift, and he is there. */
  rise(p, kind, a, t) { const { G, X } = this, q = this.grave(p, a); if (!q || !G.wardrobe.has(kind)) return; this.mark({ type: M.ring, x: q.x, z: q.z, r: 1.0, c: [2.2, .8, .25], a: .9, life: t + .3 }); G.after(t, () => { if (G.over || !G.build) return; burst(G, X, q.x, .2, q.z, 22, { v: 3.4 }); hang(G, X, q.x, q.z, .9, 6, 1.4); stain(G, X, q.x, q.z, .9); this.play('tell', q.x, q.z, .8); G.stage.quake(.22, q.x, q.z); G.spawn(kind, q.x, q.z, this.R.lvl, { asleep: false }); }); }
  calm(p, r = 12) { const G = this.G; return !G.foes.some((f) => !f.dead && !f.asleep && near(f, p, r)); }
  /** By himself he takes it when all is quiet, he is whole, and it is not one too many. */
  worth(p) { const h = this.G.hero; return h.hp > h.hpMax * .9 && this.calm(h) && (this.G.t - (this.last ?? -99)) > 20 && !(this.G.boss && !this.G.boss.dead); }
  tick(dt) {
    const { G, X } = this, h = G.hero;
    for (const p of this.L) { if (p.off) continue; if (p.p.gone) { this.last = G.t; this.take(p); continue; } p.t += dt; if (p.ring) p.ring.a = .55 + .25 * Math.sin(p.t * 2.2); if (Math.random() < dt * 5 && near(p, h, 14)) fleck(G, X, p.x + rnd(-.5, .5), 1.1, p.z + rnd(-.5, .5), 0, rnd(.4, 1), 0, 1.1); if (!h.dead && near(p, h, 1.35 + (p.block || 0) * .5) && (!h.save?.auto || this.worth(p))) { this.last = G.t; this.take(p); } }
    const b = G.boss; if (b && !b.dead && this.told !== b) { this.told = b; if (this.n) G.after(3.2, () => { if (b.dead) return; b.bless?.('goods', 'dmg', Math.min(20, 3 * this.n), 999); G.banner(this.n === 1 ? 'He has counted. One piece is missing' : `He has counted. ${this.n} pieces are missing`, '#ff9a7a', 1.4); }); }
  }
  want(h) { let b = 7.5, s = null; for (const p of this.L) { if (p.off) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b && this.worth(p)) { b = d; s = p; } } if (!s) return null; const q = s.q ||= this.G.nav.free(s.x, s.z, 2); return q && near(q, s, 1.3 + (s.block || 0) * .5) ? q : null; }
};
export const Goods = rule({ goods: { kind: 'goods', of: 'coins', c: [1.0, .66, .20], d: [.34, .20, .05], says: ['Everything here belongs to somebody'] } }, { own: { goods }, says: ['To the oars, says the mask', 'There was never anybody in the mantle'] });
