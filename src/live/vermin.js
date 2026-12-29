// The vermin: small gilded, waxen, burning and bookish things that cross the picture while the hero is busy. A tap catches one; the book (species.js) remembers.
// Each is a real animal on its own skeleton under another skin (coats.js), carrying what it carries. The ways of crossing are the GAITS, what a catch brings the GIFTS.
import { SPECIES, WHAT, STEPS } from './species.js';
import { Mesh } from 'three';
import { COATS } from './coats.js';
import { horns } from './horns.js';
import { EL } from '../data/elements.js';
import { FOES } from '../data/foes.js';
import { makeItem } from '../data/items.js';
import { xpFor, TOP } from '../data/scale.js';
import { T, M, B } from '../render/fx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

const ANTLERS = { id: 'antlers', horn: { long: .15, thick: .0085, curl: .9, about: [0, 0, 1], aim: [.62, .85, -.15], from: [.016, .036, -.006], rings: 0, col: [.34, .22, .12], thorn: 4, spike: .055 } };
/** How one of them crosses. c: the creature (x z yaw to v t), v: metres a second; each sets c.want = [x, z] to walk to and c.v how fast. */
const GAITS = {
  dash: (c) => { c.want = c.to; c.v = 3.5 + Math.sin(c.t * 1.7 + c.seed) * .9; },
  stop: (c) => { const q = c.t % 2.6; c.want = c.to; c.v = q < 1.5 ? 3.1 : 0; if (q > 1.5 && !c.said) { c.said = true; c.play(pick(['sniff', 'up', 'wash'])); } if (q < 1.4) c.said = false; },
  creep: (c) => { const n = c.V.near(c, 3.4); c.want = c.to; c.v = n ? 2.6 : 1.1 + Math.max(0, Math.sin(c.t * 2.2)) * .6; },
  knot: (c) => { c.want = c.to; c.v = 1.15; },
  hop: (c) => { const q = (c.t + c.seed) % 1.9; c.want = c.to; c.v = q < 1.2 ? 4 : 0; },
  sit: (c) => { c.want = c.t < 2 || c.t > 11 ? c.to : null; c.v = c.t < 2 ? 1.6 : c.t > 11 ? 5 : 0; if (c.t > 3 && !c.said) { c.said = true; c.play('wash'); } },
  stroll: (c) => { const q = c.t % 6; c.want = c.to; c.v = q < 4.2 ? 1.25 : 0; if (q > 4.2 && !c.said) { c.said = true; c.play(pick(['sit', 'groom', 'stretch'])); } if (q < 4) c.said = false; },
  cross: (c) => { c.want = c.to; c.v = c.afraid ? 7 : 1.5; const q = c.t % 7; if (q > 5 && !c.afraid) { c.v = 0; if (!c.said) { c.said = true; c.play('about'); } } else c.said = false; },
  ooze: (c) => { c.want = c.to; c.v = 1.3; },
  dig: (c) => { if (c.digs) { c.want = null; c.v = 0; } else { c.want = c.to; c.v = 3.6; if (!c.leave && c.close(.5)) c.start(); } },
  follow: (c) => { const h = c.V.G.hero, d = Math.hypot(h.x - c.x, h.z - c.z); if (c.t > c.stay) { c.want = c.to; c.v = 1.6; return; } if (d > 2.3) { c.want = [h.x, h.z]; c.v = Math.min(6.4, 1 + d * .9); c.sat = 0; } else { c.want = null; c.v = 0; c.sat = (c.sat || 0) + c.dt; if (c.sat > 1.2 && !c.busy()) { c.sat = -4; c.play(pick(['sit', 'about', 'groom', 'scratch'])); } } },
  bring: (c) => { const h = c.V.G.hero, d = Math.hypot(h.x - c.x, h.z - c.z); if (c.gave) { c.want = c.to; c.v = 1.3; return; } if (d > 1.6) { c.want = [h.x, h.z]; c.v = Math.min(5.6, 1.4 + d * .7); } else { c.v = 0; c.want = null; c.gave = true; c.V.offer(c); c.play('sit'); } },
};
GAITS.fly = (c) => { c.want = c.to; c.v = 4.4; c.high = 1.75 + Math.sin(c.t * 2.1 + c.seed) * .35; }; GAITS.swoop = (c) => { c.want = c.to; c.v = 6.2; c.high = .7 + 2 * Math.abs(Math.cos(c.t * 1.15 + c.seed)); };

/** What a catch brings. c: the creature, G: the game, k: 1 for a tap, less if it only got in the hero's way. */
const GIFT = {
  gold: (c, G, n, k) => { for (let i = 0; i < 3; i++) G.after(i * .09, () => c.reward.drop(c.x, c.z, { gold: G.loot.coins(3 * n, 7 * n, G.lvl, k) })); },
  flask: (c, G, n) => { c.reward.drop(c.x, c.z, { flask: 1 }); if (G.hero.hp < G.hero.hpMax * .5) G.mend(G.hero, G.hero.hpMax * .15); return n; },
  hoard: (c, G) => { for (let i = 0; i < 5; i++) G.after(i * .12, () => c.reward.drop(c.x, c.z, { gold: G.loot.coins(6, 14, G.lvl) })); GIFT.item(c, G, 2); },
  item: (c, G, min) => c.reward.drop(c.x, c.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl, find: G.loot.find + 30, min })),
  jewel: (c, G) => c.reward.drop(c.x, c.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl, find: G.loot.find + 40, min: 2, slot: Math.random() < .7 ? 'ring' : 'amulet' })),
  xp: (c, G) => { const h = G.hero, n = xpFor(Math.min(TOP - 1, h.save.lvl)) * .035; h.gain(n); G.float(c.x, 1.6, c.z, 'A page of what came before', '#ffe6a8', 14); for (let i = 0; i < 8; i++) G.fx.p.one({ x: c.x, y: 1.5, z: c.z, vx: rnd(-1.4, 1.4), vy: rnd(.3, 1.8), vz: rnd(-1.4, 1.4), s: rnd(.07, .13), c: [1.5, 1.35, 1.0], a: .95, life: rnd(1, 2), t: T.leaf, add: 0, g: 1.4, d: 1.8, spin: 5, lit: 1, land: 1 }); },
  wrath: (c, G, n) => { const h = G.hero; h.smite = Math.min(100, h.smite + n); G.float(h.x, 2.1, h.z, 'Wrath', '#ff7a5a', 15); G.fx.b.add({ type: B.blood, a: [c.x, c.y + .4, c.z], b: [h.x, 1.2, h.z], w: .12, c: [2.4, .1, .08], k: 1, life: .45 }); },
  clock: (c, G) => { const h = G.hero; for (const k in h.cds) h.cds[k] = 0; G.float(h.x, 2.1, h.z, 'It has already happened', '#a9e0d0', 14); G.sound('bell', h.x, h.z, .5); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; G.fx.m.add({ type: M.line, x: h.x + Math.sin(a) * 1.5, z: h.z + Math.cos(a) * 1.5, yaw: a, w: .05, l: i % 3 ? .12 : .28, c: [.9, 1.9, 1.5], a: 1, life: .4 + i * .05 }); } },
  bless: (c, G, [what, amt, sec, name]) => { G.hero.bless(name, what, amt, sec); G.float(G.hero.x, 2.1, G.hero.z, name, '#ffe6a8', 14); G.vfx.pillar(G.hero.x, G.hero.z, .9, c.S.glow, .4); },
  mend: (c, G) => { const h = G.hero; G.mend(h, h.hpMax * .25); h.mp = h.mpMax; G.vfx.heal(h); G.float(c.x, .9, c.z, pick(['You may continue', 'Lower. There.', 'Hm', 'Adequate']), '#ffe6a8', 13); },
  burst: (c, G, el) => { const [a, b] = G.hero.hit(G.hero.basicK()), r = 3.4; G.vfx.boom(c.x, c.z, r, el, 1.1); G.stage.quake(.25, c.x, c.z); G.circle(G.hero, c.x, c.z, r, (u) => G.hurt(u, { c: G.hero, el, d: [a * 3.2, b * 3.2], crit: G.hero.crit, critD: G.hero.critD, m: el === 'fire' ? { burn: true } : { poison: true }, big: true }, u.x - c.x, u.z - c.z)); GIFT.gold(c, G, 1.4, 1); },
  ambush: (c, G) => { const k = pick(G.A.kit.packs.flatMap((p) => p.of.map((o) => o[0])).filter((q) => G.wardrobe.has(q) && !FOES[q].boss)), f = k && G.spawn(k, c.x, c.z, G.lvl + 1, { champion: true, mark: 'vampiric' }); if (!f) return GIFT.item(c, G, 2); f.asleep = false; f.y = .1; f.body.u.uBlood.value = .9; f.name = 'Not a Rabbit'; f.owes = 2; G.vfx.gore(c.x, .7, c.z, 0, .1, 1.6); G.gibs.meat(c.x, .4, c.z, 8, 0, 0, 1.2); G.voice(f, 'wake'); G.stage.quake(.5, c.x, c.z); G.slowmo(.4, .35); G.banner('Not a rabbit', '#ff6a5a', 1); },
  nine: (c, G) => { GIFT.item(c, G, 3); GIFT.gold(c, G, 4, 1); G.float(c.x, 1, c.z, 'That was the ninth', '#d8b4ff', 15); },
  gift: (c, G) => { GIFT.item(c, G, 1); },
  rain: (c, G) => { G.banner('The river bows', '#ffd98a', .9); const h = G.hero; G.every(2.6, .13, () => { const a = rnd(0, TAU), d = rnd(.4, 4), x = h.x + Math.cos(a) * d, z = h.z + Math.sin(a) * d; if (!G.nav.ok(x, z)) return; G.fx.b.add({ type: B.pillar, a: [x, 0, z], b: [x, 4, z], w: .10, c: [2.4, 1.5, .4], k: .8, life: .25 }); c.reward.drop(x, z, { gold: G.loot.coins(2, 6, G.lvl) }); }); },
  quiet: (c, G) => { const h = G.hero; h.bless('The Quiet Doe', 'dmg', 30, 40); h.bless('The Quiet Doe, again', 'life', 30, 40); G.vfx.pillar(h.x, h.z, 1.3, 'cold', .5); G.float(h.x, 2.1, h.z, 'She saw that you did not', '#cfe6ff', 14); },
  candles: (c, G) => { const h = G.hero; h.smite = Math.min(100, h.smite + 40); GIFT.item(c, G, 3); G.vfx.nova(c.x, c.z, 4.5, 'fire', 1); },
  dog: (c, G) => { const h = G.hero; h.bless('The Last Good Boy', 'regen', 60, 45); G.float(c.x, 1.1, c.z, pick(['Good boy', 'Yes you are', 'Who is a good boy? The last one']), '#ffe6a8', 14); const f = G.toughest(h, 9); if (f) { c.V.sic(c, f); } },
  dig: (c, G) => { if (c.digs) c.V.dug(c, true); else G.float(c.x, .9, c.z, 'He is working', '#ffe6a8', 13); },
  hunt: (c, G) => { GIFT.gold(c, G, 4, 1); G.hero.bless('Silver', 'as', 45, 18); for (const u of G.around(G.hero, c.x, c.z, 6)) { G.afflict(u, 'fear', 100, 3); } G.voiceName('roar', c.x, c.z, 1); },
};

class Critter {
  constructor(V, S, at, to) {
    const G = V.G; Object.assign(this, { V, S, x: at.x, z: at.z, y: 0, to: [to.x, to.z], yaw: Math.atan2(to.x - at.x, to.z - at.z), t: 0, dt: 0, v: 0, seed: Math.random() * 9, hits: 0, taps: S.taps || 1, stay: rnd(26, 40), high: 0, born: .35, stuck: 0, size: S.size }); this.bodies = []; const n = S.n || 1;
    for (let i = 0; i < n; i++) { const b = G.wardrobe.take(S.body); b.coat(S.coat ? COATS[S.coat] : null); b.st.still = false; b.st.look = null; b.u.uRimK.value = 2.4; b.u.uEdge.value.setRGB(...EL[S.glow].c); b.u.uGone.value = 1; this.bodies.push(b); } this.b = this.bodies[0]; this.held = []; for (const o of [S.on || []].flat()) this.carry(o);
    this.light = G.stage.lights.add({ x: at.x, z: at.z, y: .5, c: EL[S.glow].l, p: S.flame ? 9 : 5, r: S.flame ? 4 : 2.8, flick: S.flame ? .35 : .1, halo: .5 }); this.ring = G.fx.m.add({ type: M.select, x: at.x, z: at.z, r: .1, c: EL[S.glow].c.map((v) => v * .55), a: .8, life: 0 });
  }
  /** What it has on its back, its head or in its beak: a model hung on a bone. */
  carry(o) { const G = this.V.G, i = this.b.rig?.id[o.bone]; if (i === undefined) return; let m; if (o.model === 'antlers') { const { g, m: q } = horns(ANTLERS); m = new Mesh(g, q); m.castShadow = true; m.scale.setScalar(o.size); } else { m = G.prop(o.model); if (!m) return; const B = m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox); m.scale.setScalar(o.size / (B.max.y - B.min.y)); m.userData.held = o.model; } m.removeFromParent(); this.b.o.bones[i].add(m); m.position.set(...o.at); m.rotation.set(...(o.turn || [0, 0, 0])); m.userData.tall = o.size; this.held.push(m); }
  /** It lets go of all that. */
  shed() { const G = this.V.G; for (const m of this.held) { m.removeFromParent(); if (!m.userData.held) continue; m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.setScalar(1); G.unprop(m.userData.held, m); } this.held.length = 0; }
  play(c) { for (const b of this.bodies) if (b.rig?.clips[c]) b.rig.play(c, { fade: .15 }); }
  busy() { return !!this.b.rig?.layers?.length; }
  close(d) { return Math.hypot(this.to[0] - this.x, this.to[1] - this.z) < d; }
  /** The terrier has found the place. */
  start() { const G = this.V.G; this.digs = 1; this.dug = 0; this.V.mark(this); this.play('sniff'); G.sound('dig', this.x, this.z, .4); }
  update(dt) {
    const G = this.V.G, S = this.S; this.t += dt; this.dt = dt; this.born = Math.max(0, this.born - dt); this.want = null; this.v = 0; GAITS[S.gait](this); let vx = 0, vz = 0;
    if (this.want && this.v > 0) { const dx = this.want[0] - this.x, dz = this.want[1] - this.z, d = Math.hypot(dx, dz) || 1; let a = Math.atan2(dx, dz); if (S.gait === 'dash' || S.gait === 'stop' || S.gait === 'hop' || S.gait === 'creep') { a += Math.sin(this.t * 2.3 + this.seed) * .55; const h = G.hero, hx = this.x - h.x, hz = this.z - h.z, q = Math.hypot(hx, hz); if (q < 1.7) a = Math.atan2(hx, hz) + Math.sin(this.seed) * .8; } if (!this.high && !G.nav.clear(this.x, this.z, this.want[0], this.want[1])) { const f = this.path(this.want); if (f) { G.nav.down(f, this.x, this.z, G.vo); if (G.vo.x || G.vo.z) a = Math.atan2(G.vo.x, G.vo.z); } } const m = (this.high ? 2.4 : 7) * dt; this.yaw += clamp(wrap(a - this.yaw), -m, m); const v = Math.min(this.v, d / dt); vx = Math.sin(this.yaw) * v; vz = Math.cos(this.yaw) * v; }
    const x0 = this.x, z0 = this.z; if (this.high) { this.x += vx * dt; this.z += vz * dt; this.y += (this.high - this.y) * Math.min(1, dt * 3); } else { G.nav.move(this, vx * dt, vz * dt); if (this.v > .5 && Math.hypot(this.x - x0, this.z - z0) < this.v * dt * .2) { this.stuck += dt; this.yaw += dt * 5; } }
    this.bodies.forEach((b, i) => { const s = b.st; b.u.uGone.value = Math.max(0, this.born / .35 * .9); let x = this.x, z = this.z, yaw = this.yaw; if (this.bodies.length > 1) { const a = i / this.bodies.length * TAU + this.t * .9, r = .30 * this.size; x += Math.cos(a) * r; z += Math.sin(a) * r; yaw = Math.PI / 2 - a + Math.sin(this.t * 7 + i * 2) * .5; } s.vx = (x - (b.px ?? x)) / dt; s.vz = (z - (b.pz ?? z)) / dt; b.px = x; b.pz = z; s.x = x; s.z = z; s.y = this.y; s.yaw = yaw; s.scale = this.size; b.update(dt); }); const l = this.light; l.x = this.x; l.z = this.z; l.y = this.y + .45; const r = this.ring; r.x = this.x; r.z = this.z; r.r = .34 + this.b.height * this.size * .30 + Math.sin(this.t * 6) * .03;
    if (S.flame && this.held.length) { const o = pick(this.held), p = o.getWorldPosition(G.va), k = o.userData.tall * this.size; if (Math.random() < dt * (22 + 14 * this.held.length)) G.fx.p.one({ x: p.x + rnd(-.45, .45) * k, y: p.y + k * rnd(.6, 1.02), z: p.z + rnd(-.45, .45) * k, vy: rnd(.3, .8), s: .035 + .10 * k, s1: .01, c: [4.2, 1.7, .35], a: .8, life: .35, t: T.flame, weak: true }); }
    if (S.trail && Math.random() < dt * 30) G.fx.p.one({ x: this.x - Math.sin(this.yaw) * .3, y: .12, z: this.z - Math.cos(this.yaw) * .3, vy: rnd(.2, .9), s: rnd(.06, .14), s1: .01, c: [4, 1.0, .1], a: .8, life: rnd(.3, .8), t: Math.random() < .5 ? T.flame : T.ember, weak: true });
    if (!this.flecks) this.flecks = 0; if ((this.flecks += dt) > .14) { this.flecks = 0; G.fx.p.one({ x: this.x + rnd(-.2, .2), y: this.y + rnd(.1, .4), z: this.z + rnd(-.2, .2), vy: rnd(.2, .6), s: .035, c: EL[S.glow].c, a: .8, life: .7, t: T.mote, weak: true }); }
    if (this.digs) { this.dug += dt; if (Math.random() < dt * 14) G.fx.p.one({ x: this.x + Math.sin(this.yaw) * .35, y: .1, z: this.z + Math.cos(this.yaw) * .35, vx: -Math.sin(this.yaw) * rnd(1, 2.6) + rnd(-.4, .4), vy: rnd(1.4, 3), vz: -Math.cos(this.yaw) * rnd(1, 2.6) + rnd(-.4, .4), s: rnd(.04, .1), c: [.11, .075, .05], life: .8, t: T.splinter, add: 0, g: 9, land: 3, spin: 8, lit: 1 }); if (this.dug > 15) this.V.dug(this, false); }
    const far = Math.hypot(this.x - G.hero.x, this.z - G.hero.z); return this.stuck < 3 && this.t < (S.gait === 'follow' ? this.stay + 9 : 34) && !(this.t > 2 && this.want === this.to && this.close(.7) && (S.gait !== 'dig' || this.leave)) && far < 24;
  }
  path(p) { const G = this.V.G; if (!this.f || (this.ft -= this.dt) < 0 || (p !== this.to && this.fp !== p && this.ft < 0)) { this.ft = p === this.to ? 60 : .8; this.fp = p; this.f = G.nav.field(p[0], p[1], this.f, 46); } return this.f; }
  end(way) {
    const G = this.V.G; G.stage.lights.remove(this.light); G.fx.m.remove(this.ring); const back = () => { this.shed(); for (const b of this.bodies) { b.px = b.pz = undefined; G.wardrobe.give(b); } };
    if (way === 'now') return back(); G.during(.45, (dt, q) => { for (const b of this.bodies) { b.u.uGone.value = q / .45; b.update(dt); } }, back);
  }
  /** It comes apart, as everything here does. */
  burst() { const G = this.V.G, S = this.S; G.stage.lights.remove(this.light); G.fx.m.remove(this.ring); for (const m of this.held) { const p = m.getWorldPosition(G.va); G.fx.p.burst(p.x, p.y, p.z, { n: 8, v: [1, 3], s: [.03, .07], c: [.5, .4, .3], life: .8, t: T.splinter, add: 0, g: 9, land: 3, spin: 8, lit: 1 }); } this.shed(); for (const b of this.bodies) { b.px = b.pz = undefined; b.u.uBlood.value = S.coat === 'glass' || S.coat === 'paper' ? .1 : .5; const st = b.st; G.vfx.gore(st.x, st.y + .15, st.z, 0, .05, S.coat === 'glass' ? .1 : .28); G.gibs.burst(b, rnd(-.4, .4), rnd(-.4, .4), .8, 255, () => G.wardrobe.give(b)); } }
}

export class Vermin {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.all = []; this.next = 8; this.spots = []; }
  begin() { this.next = rnd(6, 12); }
  clear() { for (const c of this.all) c.end('now'); this.all.length = 0; this.spots.length = 0; }
  near(c, d) { const h = this.G.hero; return Math.hypot(h.x - c.x, h.z - c.z) < d; }
  /** Who comes next: likelier what the book does not have yet. */
  choose() { const book = this.vig.s.book, L = SPECIES.filter((s) => !this.all.some((c) => c.S === s) && (!s.tame || !this.all.some((c) => c.S.tame && c.S.gait === s.gait))), w = L.map((s) => s.w * (book[s.id] ? 1 : 1.7)); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < L.length; i++) if ((r -= w[i]) <= 0) return L[i]; return L[0]; }
  /** Two places on either side of the picture. */
  way(S) { const G = this.G, h = G.hero, n = G.nav, air = S.gait === 'fly' || S.gait === 'swoop'; for (let k = 0; k < 40; k++) { const a = rnd(0, TAU), d = rnd(k < 25 ? 7.5 : 4, 9.5), p = { x: h.x + Math.cos(a) * d, z: h.z + Math.sin(a) * d }, b = a + Math.PI + rnd(-.7, .7), e = { x: h.x + Math.cos(b) * (d + 3), z: h.z + Math.sin(b) * (d + 3) }; if (air) return [p, e]; const q = n.free(p.x, p.z, 2), z = n.free(e.x, e.z, 3); if (!q || !z || (k < 9 && !n.clear(q.x, q.z, h.x, h.z))) continue; return [q, z]; } return null; }
  async call(id) { const S = id ? WHAT[id] : this.choose(), G = this.G, W = G.wardrobe, need = [...new Set([S.body, ...[S.on || []].flat().map((o) => o.model)])].filter((n) => n !== 'antlers'); if (!need.every((n) => W.has(n))) { this.calling = true; await W.fetch(need).catch(() => {}); this.calling = false; if (!need.every((n) => W.has(n))) return null; } if (!G.live) return null; const w = this.way(S); if (!w) return null; const c = new Critter(this, S, w[0], w[1]); this.all.push(c); if (S.gait === 'dig') { const h = G.hero, q = G.nav.free(h.x + rnd(-3.4, 3.4), h.z + rnd(-3.4, 3.4), 3); if (q) c.to = [q.x, q.z]; } G.sound(S.body === 'beast_raven' ? 'whisper' : S.gait === 'follow' || S.gait === 'bring' ? 'chime' : 'rattle', c.x, c.z, .3); return c; }
  update(dt) {
    const G = this.G, h = G.hero; if ((this.next -= dt) <= 0 && !this.calling && !G.over) { const most = G.boss ? 1 : 3; this.next = this.vig.beat(G.boss ? 34 : 22); if (this.all.length < most && !h.dead) this.call(); }
    for (let i = this.all.length - 1; i >= 0; i--) { const c = this.all[i]; if (!this.all.includes(c)) continue; if (!c.update(dt)) { this.all.splice(i, 1); if (c.S.shy && !c.afraid && c.t > 6) { this.enter(c); GIFT.quiet(c, G); } c.end(); continue; } if (!c.S.tame && !c.high && c.S.id !== 'notarabbit' && c.t > 1 && !c.trod && this.near(c, .75)) { c.trod = true; if (Math.random() < .55) this.hit(c, true); } }
  }
  outlines(o) { for (const c of this.all) for (const b of c.bodies) o.add('vermin', b.root, (c.S.edge ||= EL[c.S.glow].c.map((v) => v / Math.max(...EL[c.S.glow].c)))); }
  tap(px, py) { const G = this.G, P = {}; let best = null, m = 1; for (const c of this.all) { const H = c.b.height * c.size; G.stage.screen(c.x, c.y + H * .5, c.z, P); if (P.off) continue; G.stage.screen(c.x, c.y + H, c.z, this.top ||= {}); const r = Math.max(36, Math.abs(P.y - this.top.y) * 2.6), d = Math.hypot(P.x - px, P.y - py) / r; if (d < m) { m = d; best = c; } } for (const s of this.spots) { G.stage.screen(s.x, .1, s.z, P); if (!P.off && Math.hypot(P.x - px, P.y - py) < 40 && s.c && this.all.includes(s.c)) best ||= s.c; } if (!best) return false; this.hit(best, false); return true; }
  /** A finger has it, or a boot (trod: the hero got there first, and it is worth a little less). */
  hit(c, trod) {
    // Delayed gifts keep the original tap, even if the player has since
    // steered elsewhere. A critter underfoot drops ordinary ground loot.
    c.reward = trod ? this.G.loot : this.G.loot.tap();
    const G = this.G, S = c.S, k = trod ? .6 : 1, l = EL[S.glow]; if (c.t < .1 || c.done) return; c.hits++;
    if (S.shy) { c.afraid = true; c.done = true; c.play('about'); G.float(c.x, 1.7, c.z, 'She will remember', '#a9b8c8', 14); G.sound('wind', c.x, c.z, .6); return; }
    if (S.id === 'digger') { if (!c.digs) { G.float(c.x, .9, c.z, 'He is working', '#ffe6a8', 13); return; } c.digs++; G.sound('dig', c.x, c.z, .7); G.stage.quake(.08, c.x, c.z); G.fx.p.burst(c.x, .1, c.z, { n: 14, flat: true, r: [0, .3], vy: [2, 4.5], v: [.4, 1.6], s: [.05, .13], c: [.11, .075, .05], life: 1, t: T.splinter, add: 0, g: 11, land: 3, spin: 8, lit: 1 }); if (c.digs > 3) this.dug(c, true); return; }
    if (S.tame) { c.done = true; this.enter(c); GIFT[S.worth[0]](c, G, S.worth[1], 1); for (let i = 0; i < 6; i++) G.fx.p.one({ x: c.x + rnd(-.2, .2), y: c.b.height * c.size + rnd(0, .2), z: c.z + rnd(-.2, .2), vy: rnd(.5, 1.1), s: .08, c: [2.6, .5, .5], a: .9, life: rnd(.6, 1.1), t: T.petal, spin: 2 }); G.sound('chime', c.x, c.z, .5); c.play('sit'); this.vig.emit('pet', c); return; }
    G.fx.p.burst(c.x, c.y + .25, c.z, { n: 12, v: [1, 3.4], s: [.04, .10], c: l.c, life: [.3, .7], t: l.t }); G.sound('squelch', c.x, c.z, .7, 1.3); if (c.hits < c.taps && !trod) { G.float(c.x, c.y + .7, c.z, S.id === 'nine' ? `${c.taps - c.hits}` : `${c.taps - c.hits} more`, l.css, 15); if (S.id === 'nine') this.nine(c); else if (S.id === 'chandelier') { c.reward.drop(c.x, c.z, { gold: G.loot.coins(3, 8, G.lvl) }); c.t = Math.min(c.t, 20); } else if (S.id === 'crown') { c.reward.drop(c.x, c.z, { gold: G.loot.coins(4, 9, G.lvl) }); c.size *= .9; } else c.yaw += rnd(-1, 1); return; }
    if (trod && c.taps > 1) return; const i = this.all.indexOf(c); if (i >= 0) this.all.splice(i, 1); c.done = true;
    if (S.split && !c.half) { for (let j = 0; j < S.split; j++) { const w = this.way(S); if (!w) break; const d = new Critter(this, S, { x: c.x, z: c.z }, w[1]); d.half = true; d.size = c.size * .72; d.born = 0; d.yaw = rnd(0, TAU); d.kin = c.kin || (c.kin = { n: S.split }); this.all.push(d); } G.float(c.x, .8, c.z, 'It is two', l.css, 14); c.burst(); return; }
    if (c.kin && --c.kin.n > 0) { c.burst(); c.reward.drop(c.x, c.z, { gold: G.loot.coins(2, 5, G.lvl) }); return; }
    c.burst(); if (S.id === 'notarabbit') G.stage.punch = 1; G.stage.quake(.1, c.x, c.z); G.sound('gib', c.x, c.z, .45, 1.3); this.enter(c, trod); GIFT[S.worth[0]](c, G, S.worth[1], k); this.vig.emit('vermin', c);
  }
  /** Nine dies, and is elsewhere. */
  nine(c) { const G = this.G, h = G.hero; G.fx.p.burst(c.x, .3, c.z, { n: 14, v: [.4, 1.6], s: [.16, .34], s1: .6, c: [.05, .03, .08], a: .8, life: .7, t: [1, 2, 3], add: 0, d: 2 }); const q = G.nav.free(h.x + rnd(-4.2, 4.2), h.z + rnd(-4.2, 4.2), 3); if (q) { c.x = q.x; c.z = q.z; c.b.px = undefined; c.born = .2; } c.t = Math.min(c.t, 14); G.sound('curse', c.x, c.z, .35, 1 + c.hits * .08); }
  /** She lays it at the hero's feet and waits to be thanked. */
  offer(c) { const G = this.G; G.loot.drop(c.x, c.z, { gold: G.loot.coins(3, 8, G.lvl) }); G.gibs.meat(c.x, .3, c.z, 2, 0, 0, .3); G.float(c.x, .9, c.z, 'For you', '#ffe6a8', 13); }
  mark(c) { this.spots.push({ x: c.x, z: c.z, c, m: this.G.fx.m.add({ type: M.crack, x: c.x, z: c.z, r: .8, c: [2.2, 1.3, .4], a: .8, life: 0 }) }); }
  dug(c, tapped) { const G = this.G, i = this.spots.findIndex((s) => s.c === c); if (i < 0) return; G.fx.m.remove(this.spots[i].m, .4); this.spots.splice(i, 1); c.digs = 0; c.done = true; c.t = 20; const w = this.way(c.S); if (w) c.to = [w[1].x, w[1].z]; G.fx.p.burst(c.x, .1, c.z, { n: 30, flat: true, r: [0, .5], vy: [2.5, 6], v: [.6, 2.4], s: [.06, .2], c: [.11, .075, .05], life: 1.2, t: T.splinter, add: 0, g: 11, land: 3, spin: 8, lit: 1 }); G.sound('dig', c.x, c.z, 1); G.stage.quake(.3, c.x, c.z); this.enter(c); (tapped ? c.reward : G.loot).drop(c.x, c.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl + 1, find: G.loot.find + (tapped ? 60 : 0), min: tapped ? 3 : 1 })); G.gibs.meat(c.x, .2, c.z, 3, 0, 0, .7); G.banner(pick(['Somebody was still using that', 'Buried, but not deep enough', 'He is very proud']), '#ffe6a8', .8); c.leave = true; }
  /** The dog goes for the strongest of them. */
  sic(c, f) { const G = this.G, h = G.hero, [a, b] = h.hit(h.basicK()), x0 = c.x, z0 = c.z; G.afflict(f, 'stun', 100, 2); this.G.during(.4, (dt, q) => { c.x = x0 + (f.x - x0) * q / .4; c.z = z0 + (f.z - z0) * q / .4; c.y = Math.sin(q / .4 * Math.PI) * .9; }, () => { c.y = 0; if (f.dead) return; c.play('swing3'); G.hurt(f, { c: h, el: 'phys', d: [a * 4, b * 4], crit: h.crit, critD: h.critD, m: { bleed: true } }, f.x - x0, f.z - z0); G.vfx.gore(f.x, 1, f.z, 0, .1, .7); }); }
  /** Into the book. */
  enter(c) { const S = c.S, V = this.vig, b = V.s.book, was = b[S.id] || 0, n = b[S.id] = was + 1, k = STEPS.indexOf(n); if (k === 0) V.note(S.name, 'New in the vermin book', 'vermin', S.id); else if (k > 0) { V.note(S.name, `${n} caught: ${V.keepOf(S, k)} for good`, 'vermin', S.id); V.weigh(); } }
}
