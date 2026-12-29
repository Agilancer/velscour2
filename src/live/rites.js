// Things that stand in a place and wait for a hand: seven black candles that make it worse and worth more, and chests that would like to be fed.

import { COATS } from './coats.js';
import { makeItem, RARITY } from '../data/items.js';
import { T, M } from '../render/fx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0];
const SAID = ['It takes the light', 'Two, and something turns over', 'Three. They have noticed', 'Four. The walls lean in', 'Five. Somebody is counting with you', 'Six. Nobody has ever stopped at six', 'Seven'];

/** Seven of them, along the way. Each one lit makes everything that has not yet been met stronger, and everything it leaves better. */
export class Candles {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.all = []; this.lit = 0; }
  clear() { for (const c of this.all) { if (c.m) { c.m.material.userData.u.uCoat.value.w = 0; c.m.scale.setScalar(1); this.G.unprop(c.model, c.m); } if (c.l) this.G.stage.lights.remove(c.l); if (c.k) this.G.fx.m.remove(c.k); } this.all.length = 0; this.lit = 0; if (this.G.hero) this.G.hero.candles = 0; }
  async begin() {
    const G = this.G, R = G.route, L = R.filter((r) => r.role !== 'boss'), n = Math.min(7, L.length), id = G.seed; if (!n) return; await G.wardrobe.fetch(['t_candle_floor']).catch(() => {}); if (G.seed !== id || !G.nav) return;
    for (let i = 0; i < 7; i++) { const r = L[Math.min(L.length - 1, Math.floor((i + .5) * L.length / 7))]; let p = null; for (let k = 0; k < 20 && !p; k++) { const a = rnd(0, TAU), d = rnd(1.6, 5), q = { x: r.cx + Math.cos(a) * d, z: r.cz + Math.sin(a) * d }; if (G.nav.ok(q.x, q.z) && !this.all.some((c) => Math.hypot(c.x - q.x, c.z - q.z) < 2.5)) p = q; } if (!p) continue; const m = G.prop('t_candle_floor'); if (!m) return; const u = m.material.userData.u, c = COATS.pitch; u.uCoat.value.set(...c.c, .96); u.uCoatM.value.set(.2, .3, 3); m.position.set(p.x, 0, p.z); m.rotation.set(0, rnd(0, TAU), 0); m.scale.setScalar(1.15); this.all.push({ ...p, m, model: 't_candle_floor', on: false, i, H: (m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox)).max.y * 1.15 }); }
  }
  tap(px, py) { const G = this.G, P = {}; for (const c of this.all) { if (c.on || Math.hypot(c.x - G.hero.x, c.z - G.hero.z) > 16) continue; G.stage.screen(c.x, c.H * .6, c.z, P); if (P.off || Math.hypot(P.x - px, P.y - py) > 36) continue; this.light(c); return true; } return false; }
  light(c) {
    if (c.on || this.G.over) return; const G = this.G, h = G.hero, N = G.night; c.on = true; this.lit++; h.candles = this.lit; N.life *= 1.08; N.bite *= 1.05; N.find += 9; N.gold = (N.gold || 1) + .08; N.xp = (N.xp || 1) + .05; c.l = G.stage.lights.add({ x: c.x, z: c.z, y: c.H + .3, c: [1, .10, .06], p: 26, r: 7, flick: .35, halo: .6 }); c.k = G.fx.m.add({ type: M.pit, x: c.x, z: c.z, r: 1.1, c: [2.6, .12, .08], a: .8, life: 0 }); G.sound('curse', c.x, c.z, .9, .7); G.sound('torch_light', c.x, c.z, .7); G.sound('bell', c.x, c.z, .3 + this.lit * .08, .5); G.stage.quake(.1 * this.lit, c.x, c.z); G.fx.p.burst(c.x, c.H, c.z, { n: 26, vy: [1, 4], v: [.2, 1.2], s: [.08, .22], s1: .02, c: [3.6, .25, .12], life: .9, t: T.flame }); G.banner(SAID[this.lit - 1], '#ff8a7a', .8 + this.lit * .06); this.vig.emit('candle', this.lit);
    if (this.lit === 7) G.after(1.4, () => { G.banner('An eighth was always burning', '#ff4a3a', 1.4); G.stage.quake(1); G.voiceName('roar', h.x, h.z, 1.6); if (G.boss) this.bless(G.boss); });
  }
  /** What the guardian owes for the seven. */
  bless(b) { if (this.lit < 7 || b.eighth) return; b.eighth = true; b.owes = (b.owes || 0) + 3; b.scale *= 1.14; b.name = b.F.name; b.lamp && (b.lamp.p *= 1.8); }
  update(dt) {
    const G = this.G, h = G.hero; if (!((this.wt = (this.wt || 0) - dt) > 0)) { this.wt = 4; this.wants = !![...(h.pow?.P?.self || []), ...(h.pow?.P?.perSelf || [])].some((r) => r.if?.includes('cursed') || r.of === 'candles'); } const wants = this.wants; if (G.boss) this.bless(G.boss);
    for (const c of this.all) { const d = Math.abs(c.x - h.x) + Math.abs(c.z - h.z); if (d > 26) continue; if (!c.on) { if (wants && Math.hypot(c.x - h.x, c.z - h.z) < 3.4 && h.hp > h.hpMax * .6) this.light(c); if (d < 14 && Math.random() < dt * 5) G.fx.p.one({ x: c.x + rnd(-.1, .1), y: c.H + rnd(0, .1), z: c.z + rnd(-.1, .1), vy: rnd(.3, .8), s: .09, s1: .3, c: [.03, .02, .03], a: .5, life: 1.3, t: [1, 2, 3], add: 0, weak: true }); if (d < 9) this.vig.hint('candle', 'A black candle: tap it to make this place worse, and worth more'); } else if (Math.random() < dt * 30) G.fx.p.one({ x: c.x + rnd(-.16, .16), y: c.H + rnd(-.05, .12), z: c.z + rnd(-.16, .16), vy: rnd(.6, 1.7), s: rnd(.12, .24), s1: .01, c: Math.random() < .3 ? [.02, .01, .02] : [4, .22, .10], add: 1, a: .9, life: rnd(.35, .7), t: T.flame, weak: true }); }
  }
}

/** A chest that has not finished with what is in it. Take it as it is, or let it chew: better each time, until it bites. */
export class Maw {
  constructor(vig) { this.vig = vig; this.G = vig.G; }
  open(p, batch) { if (Math.random() > .38) return false; this.batch = batch; const G = this.G; this.q = 1; this.p = p; this.vig.hint('maw', 'A chest may be fed. It may also bite'); G.sound('husk', p.x, p.z, .8); this.ask(); return true; }
  ask() { const n = this.q, G = this.G, risk = [0, 22, 35, 48, 60][n], Q = RARITY[Math.min(6, n)]; if (n > 4) return this.take(); this.vig.ask({ id: 'maw', title: n === 1 ? 'The chest is still chewing' : pick(['It swallows, and smiles', 'It would like to go on', 'It has stopped blinking']), css: '#ffcf8a', sec: 6, usual: 0, options: [{ name: 'Take it now', sign: 'take', line: `At least ${Q.name}`, css: Q.css, go: () => this.take() }, { name: 'Let it chew', sign: 'chest', line: `At least ${RARITY[Math.min(6, n + 1)].name}`, pay: `It bites: ${risk}%`, css: RARITY[Math.min(6, n + 1)].css, go: () => { if (Math.random() * 100 < risk) return this.bite(); this.q++; G.sound('squelch', this.p.x, this.p.z, .8); G.stage.quake(.2, this.p.x, this.p.z); G.gibs.meat(this.p.x, .6, this.p.z, 3, 0, 0, .8); G.after(.5, () => this.ask()); } }] }); }
  take() { const G = this.G, p = this.p, batch = this.batch; G.loot.chest(p.x, p.z, G.lvl, batch); G.after(.5, () => batch.drop(p.x, p.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl + this.q, find: G.loot.find, min: Math.min(6, this.q) }))); G.vfx.pillar(p.x, p.z, .9, 'holy', .5); this.vig.emit('maw', this.q); }
  bite() { const G = this.G, p = this.p, h = G.hero; G.banner('It bites', '#ff5a4a', 1.2); G.sound('gib', p.x, p.z, 1); G.stage.quake(.8, p.x, p.z); G.vfx.gore(p.x, .7, p.z, 0, .1, 1.6); G.gibs.meat(p.x, .7, p.z, 14, 0, 0, 1.4); h.hp = Math.max(1, h.hp - h.hpMax * .35); G.stage.hurt = .4; h.body.u.uBlood.value = .6; this.batch.pending = false; this.batch.drop(p.x, p.z, { gold: G.loot.coins(12, 30, G.lvl) }); this.batch.drop(p.x, p.z, makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: 0 })); this.vig.emit('bitten', this.q); }
}
