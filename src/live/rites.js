// Things that stand in a place and wait: seven black candles, each of which calls something when it is lit, and now and then a chest with a curse on it (both from the first Velscour, or in its manner).

import { COATS } from './coats.js';
import { makeItem } from '../data/items.js';
import { T, M } from '../render/fx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);
const SAID = ['It takes the light', 'Two, and something turns over', 'Three. They have noticed', 'Four. The walls lean in', 'Five. Somebody is counting with you', 'Six. Nobody has ever stopped at six', 'Seven'];

/** Seven of them, along the way. Whoever lights one is heard: a handful comes, more with every candle, and the last of them leaves something. All seven, and the guardian owes three things more. */
export class Candles {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.all = []; this.owed = []; this.lit = 0; }
  clear() { for (const c of this.all) { if (c.m) { c.m.material.userData.u.uCoat.value.w = 0; c.m.scale.setScalar(1); this.G.unprop(c.model, c.m); } if (c.l) this.G.stage.lights.remove(c.l); if (c.k) this.G.fx.m.remove(c.k); } this.all.length = this.owed.length = 0; this.lit = 0; if (this.G.hero) this.G.hero.candles = 0; }
  async begin() {
    const G = this.G, R = G.route, L = R.filter((r) => r.role !== 'boss'), n = Math.min(7, L.length), id = G.seed; if (!n) return; await G.wardrobe.fetch(['t_candle_floor']).catch(() => {}); if (G.seed !== id || !G.nav) return;
    for (let i = 0; i < 7; i++) { const r = L[Math.min(L.length - 1, Math.floor((i + .5) * L.length / 7))]; let p = null; for (let k = 0; k < 20 && !p; k++) { const a = rnd(0, TAU), d = rnd(1.6, 5), q = { x: r.cx + Math.cos(a) * d, z: r.cz + Math.sin(a) * d }; if (G.nav.ok(q.x, q.z) && !this.all.some((c) => Math.hypot(c.x - q.x, c.z - q.z) < 2.5)) p = q; } if (!p) continue; const m = G.prop('t_candle_floor'); if (!m) return; const u = m.material.userData.u, c = COATS.pitch; u.uCoat.value.set(...c.c, .96); u.uCoatM.value.set(.2, .3, 3); m.position.set(p.x, 0, p.z); m.rotation.set(0, rnd(0, TAU), 0); m.scale.setScalar(1.15); this.all.push({ ...p, m, model: 't_candle_floor', on: false, i, H: (m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox)).max.y * 1.15 }); }
  }
  tap(px, py) { const G = this.G, P = {}; for (const c of this.all) { if (c.on || Math.hypot(c.x - G.hero.x, c.z - G.hero.z) > 16) continue; G.stage.screen(c.x, c.H * .6, c.z, P); if (P.off || Math.hypot(P.x - px, P.y - py) > 36) continue; this.light(c); return true; } return false; }
  light(c) {
    if (c.on || this.G.over) return; const G = this.G, h = G.hero; c.on = true; this.lit++; h.candles = this.lit; c.l = G.stage.lights.add({ x: c.x, z: c.z, y: c.H + .3, c: [1, .10, .06], p: 26, r: 7, flick: .35, halo: .6 }); c.k = G.fx.m.add({ type: M.pit, x: c.x, z: c.z, r: 1.1, c: [2.6, .12, .08], a: .8, life: 0 }); G.sound('curse', c.x, c.z, .9, .7); G.sound('torch_light', c.x, c.z, .7); G.sound('bell', c.x, c.z, .3 + this.lit * .08, .5); G.stage.quake(.1 * this.lit, c.x, c.z); G.fx.p.burst(c.x, c.H, c.z, { n: 26, vy: [1, 4], v: [.2, 1.2], s: [.08, .22], s1: .02, c: [3.6, .25, .12], life: .9, t: T.flame }); G.banner(SAID[this.lit - 1], '#ff8a7a', .8 + this.lit * .06); this.vig.emit('candle', this.lit); G.after(1.1, () => { if (G.over || h.dead || (G.boss && !G.boss.dead)) return; const W = this.vig.arrivals.wave(2 + Math.ceil(this.lit / 2), undefined, { at: c, lead: this.lit > 3 ? 1 : 0 }); this.owed.push(W); });
    if (this.lit === 7) G.after(1.4, () => { G.banner('An eighth was always burning', '#ff4a3a', 1.4); G.stage.quake(1); G.voiceName('roar', h.x, h.z, 1.6); if (G.boss) this.bless(G.boss); });
  }
  /** What the guardian owes for the seven. */
  bless(b) { if (this.lit < 7 || b.eighth) return; b.eighth = true; b.owes = (b.owes || 0) + 3; b.scale *= 1.14; b.name = b.F.name; b.lamp && (b.lamp.p *= 1.8); }
  update(dt) {
    const G = this.G, h = G.hero; if (!((this.wt = (this.wt || 0) - dt) > 0)) { this.wt = 4; this.wants = !![...(h.pow?.P?.self || []), ...(h.pow?.P?.perSelf || [])].some((r) => r.if?.includes('cursed') || r.of === 'candles'); } const wants = this.wants; if (G.boss) this.bless(G.boss); for (const W of this.owed) if (W.sent && !W.paid && W.all.length && W.all.every((f) => f.dead)) { W.paid = true; const f = W.all[W.all.length - 1]; G.loot.drop(f.x, f.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: G.loot.find + 20, min: 1 + (this.lit > 3) })); }
    for (const c of this.all) { const d = Math.abs(c.x - h.x) + Math.abs(c.z - h.z); if (d > 26) continue; if (!c.on) { if (wants && Math.hypot(c.x - h.x, c.z - h.z) < 3.4 && h.hp > h.hpMax * .6) this.light(c); if (d < 14 && Math.random() < dt * 5) G.fx.p.one({ x: c.x + rnd(-.1, .1), y: c.H + rnd(0, .1), z: c.z + rnd(-.1, .1), vy: rnd(.3, .8), s: .09, s1: .3, c: [.03, .02, .03], a: .5, life: 1.3, t: 1 + (Math.random() * 3 | 0), add: 0, weak: true }); if (d < 9) this.vig.hint('candle', 'A black candle: tap it and something comes. The last of them carries a prize'); } else if (Math.random() < dt * 30) G.fx.p.one({ x: c.x + rnd(-.16, .16), y: c.H + rnd(-.05, .12), z: c.z + rnd(-.16, .16), vy: rnd(.6, 1.7), s: rnd(.12, .24), s1: .01, c: Math.random() < .3 ? [.02, .01, .02] : [4, .22, .10], add: 1, a: .9, life: rnd(.35, .7), t: T.flame, weak: true }); }
  }
}

/** One chest in four is cursed. It gives nothing until three waves have come for whoever opened it; then it gives twice. Whoever falls gets what is in it all the same, and no more. */
export class Curse {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.on = null; }
  clear() { this.on = null; }
  open(p) {
    const G = this.G; if (this.on || p.keep || G.lvl < 4 || !this.vig.ready || !this.vig.arrivals.place || G.over || (G.boss && !G.boss.dead) || Math.random() > (this.odds ?? .26)) return false; this.on = { p, n: 0, wait: 1.6, W: null, left: 0, k: G.fx.m.add({ type: M.pit, x: p.x, z: p.z, r: 1.7, c: [2.2, .10, .5], a: .9, life: 0 }), l: G.stage.lights.add({ x: p.x, z: p.z, y: 1.2, c: [1, .1, .3], p: 26, r: 8, flick: .4, halo: .5 }) };
    G.sound('curse', p.x, p.z, 1, .6); G.sound('bell', p.x, p.z, .7, .5); G.stage.quake(.5, p.x, p.z); G.vfx.nova(p.x, p.z, 5, 'shadow', .9); G.banner('The chest is cursed', '#ff5a7a', 1.15); this.vig.hint('curse', 'Survive three waves, and the hoard is yours', true); return true;
  }
  update(dt) {
    const S = this.on; if (!S) return; const G = this.G, h = G.hero, p = S.p; if (Math.random() < dt * 24) { const a = rnd(0, TAU), r = rnd(.3, 1.5); G.fx.p.one({ x: p.x + Math.cos(a) * r, y: .1, z: p.z + Math.sin(a) * r, vy: rnd(.8, 2.4), s: rnd(.08, .22), s1: .02, c: [2.2, .10, .6], a: .7, life: rnd(.5, 1), t: T.flame, weak: true }); }
    if (h.dead) return this.end(false); if (S.W) { S.left += dt; if (!S.W.over && !(S.left > 22)) return; S.W = null; S.wait = 1.4; if (S.n >= 3) return this.end(true); } if ((S.wait -= dt) > 0) return; S.n++; S.left = 0; G.banner(S.n === 3 ? 'The last wave' : `Wave ${S.n} of 3`, '#ff8aa0', .95); G.sound('bell', p.x, p.z, .5, .6 + S.n * .1); S.W = this.vig.arrivals.wave(2 + S.n + (G.night.n > 5 ? 1 : 0), undefined, { at: p, say: false, lead: S.n === 3 ? 1 : 0 });
  }
  end(won) {
    const S = this.on, G = this.G, p = S.p; this.on = null; G.fx.m.remove(S.k, .5); G.stage.lights.remove(S.l); const batch = G.loot.openChest(); G.loot.chest(p.x, p.z, G.lvl, batch); if (!won) return; G.banner('The curse is broken', '#ffd98a', 1.2); G.sound('legend_drop', p.x, p.z, .8); G.vfx.pillar(p.x, p.z, 1.6, 'holy', .9); G.vfx.nova(p.x, p.z, 4, 'holy', .8);
    for (let i = 0; i < 6; i++) G.after(.2 + i * .1, () => batch.drop(p.x + rnd(-.6, .6), p.z + rnd(-.6, .6), { gold: G.loot.coins(10, 24, G.lvl) })); for (let i = 0; i < 2; i++) G.after(.6 + i * .2, () => batch.drop(p.x, p.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl + 1, find: G.loot.find + 40, min: 3 }))); this.vig.emit('uncursed', p);
  }
}
