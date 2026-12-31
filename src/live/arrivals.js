// They come for you: the ambushes of the first Velscour. In the middle of a place, while nothing much else is going on, a handful of them arrive in one of four ways.
//   drop  they fall from above, each onto its own shadow     tear  the air rips and they step out of it     dig  the floor splits and they climb out     wall  they break out of the wall beside the hero
// wave() is also what a black candle and a cursed chest call (rites.js), and what Velscour sends when he counts (challenge.js).
import { T, M, B } from '../render/fx.js';
import { SPLAT } from '../render/gore.js';
import { MARKS } from '../data/foes.js';
import { U } from '../world/gen.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0], hyp = Math.hypot;
export const SAYS = { drop: ['They fall from above', '#ffb060'], tear: ['Something tears through the veil', '#c08aff'], dig: ['The ground splits open', '#c8e070'], wall: ['The walls come alive', '#ff9a6a'] };

export class Arrivals {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.next = 40; this.waves = []; }
  begin() { this.next = rnd(26, 44); this.waves.length = 0; }
  clear() { this.waves.length = 0; }
  /** Seconds until the next one: the later the Night, the sooner. */
  pause() { return rnd(38, 66) / (1 + Math.min(.8, .09 * (this.G.night.n - 1))); }
  /** Is this a place, and a moment, for company? */
  get place() { const G = this.G; return !(G.siege || G.ship || G.train || G.town || G.place.lair || G.party?.guest || G.trial); }
  get free() { const G = this.G, h = G.hero, E = G.A.boss; return this.place && G.live && !G.over && !h.dead && !(G.boss && !G.boss.dead) && !G.grand && !G.lord?.mode?.match?.(/walk|fight/) && !G.quests?.busy && !this.vig.now && !this.vig.curse.on && !this.waves.length && hyp(E.cx - h.x, E.cz - h.z) > 15 && G.foes.reduce((n, f) => n + (!f.dead && !f.asleep && f.dist(h) < 12 ? 1 : 0), 0) < 5; }
  /** The rank and file of this place, as far as they have been fetched. */
  get kinds() { const G = this.G; return this.of?.id === G.seed && this.of.n === G.folk.filter((k) => G.wardrobe.has(k)).length ? this.of.L : (this.of = { id: G.seed, n: G.folk.filter((k) => G.wardrobe.has(k)).length, L: G.A.kit.packs.flatMap((p) => p.of.map((o) => o[0])).filter((k) => G.wardrobe.has(k)) }).L; }
  /** How many are announced and not here yet: their places are taken, no pack may stream in on them. */
  get due() { return this.waves.reduce((n, w) => n + w.due, 0); }
  update(dt) {
    for (const w of this.waves) w.t += dt; this.waves = this.waves.filter((w) => !(w.over = w.t > .5 && w.sent && w.all.every((f) => f.dead) || w.t > 40)); if (!this.place || this.G.hero.lvl < 3) return;
    if ((this.next -= dt) > 0) return; if (!this.free || this.G.room(3) < 2) { this.next = 2.5; return; } this.next = this.pause(); this.wave(2 + Math.floor(rnd(0, 3.4)) + Math.min(3, Math.floor((this.G.night.n - 1) / 3)));
  }
  /** So many of them, in one way or a way of its own choosing. Gives back { all, over }: who came, and whether nobody of them is left. at: round where, usually the hero. */
  wave(n, way, { at, say = true, lead = 0 } = {}) {
    const G = this.G, h = G.hero, K = this.kinds, W = { all: [], t: 0, sent: false, over: false, due: 0 }; if (!K.length) { W.over = W.sent = true; return W; } const c = at ? G.nav.free(at.x, at.z, 4) || h : h, /* a chest and a candle stand on ground where nobody can: from beside them it is seen who can come */ spots = way && way !== 'wall' ? null : this.walls(c); way ||= pick(['drop', 'drop', 'tear', 'tear', 'dig', 'dig', ...(spots.length > 2 ? ['wall', 'wall'] : [])]); if (way === 'wall' && !spots.length) way = 'dig'; const room = Math.max(0, G.room(n + this.due) - this.due);
    /* the place is full of sleepers near by: then the drums wake as many of them as cannot come. Nobody is announced and stays away */
    if (room < n) { for (const f of G.foes.filter((f) => !f.dead && f.asleep && f.pack && !f.F.boss && f.dist(h) < 27).sort((a, b) => a.dist(h) - b.dist(h)).slice(0, n - room)) { f.wake(); W.all.push(f); } n = room; }
    W.due = n; W.sent = !n; this.waves.push(W); if (say) G.banner(SAYS[way][0], SAYS[way][1], 1); G.sound('wardrum', h.x, h.z, .5); this.vig.emit('ambush', way); let left = n; const done = (f) => { if (f) W.all.push(f); W.due = --left; if (!left) W.sent = true; };
    for (let i = 0; i < n; i++) G.after(.15 + i * rnd(.10, .22), () => { if (G.over || !G.build) return done(); const s = way === 'wall' ? spots[i % spots.length] : this.spot(c) || this.spot(h); if (!s) return done(); this[way](pick(K), s, i < lead, done); }); return W;
  }
  /** Room to stand, in sight, neither on the hero's toes nor out of the picture. In a corner where chance finds none: round the corner, rather than not at all. */
  spot(c) { const G = this.G; let q = null; for (let i = 0; i < 28; i++) { const a = rnd(0, TAU), d = rnd(2.6, 6), p = G.nav.free(c.x + Math.cos(a) * d, c.z + Math.sin(a) * d, 2); if (p && G.nav.clear(p.x, p.z, c.x, c.z)) return p; q ||= p; } return q; }
  /** The foot of every high wall near by: the two sides that face the camera. n: which way is out of it. */
  walls(c) { const G = this.G, A = G.A, L = []; if (A.ground) return L; for (const [dx, dz] of [[-1, 0], [0, -1]]) for (let o = -5; o <= 5; o += 1.25) { let x = c.x + (dz ? o : 0), z = c.z + (dx ? o : 0); if (!G.nav.ok(x, z) || !G.nav.clear(x, z, c.x, c.z)) continue; for (let s = 0; s < 32 && G.nav.ok(x + dx * .25, z + dz * .25); s++) { x += dx * .25; z += dz * .25; } const X = x + dx * 1.1, Z = z + dz * 1.1; if (!A.floor(Math.floor(X / U), Math.floor(Z / U)) && G.solidAt(x + dx * .4, z + dz * .4)) L.push({ x, z, nx: -dx, nz: -dz }); } return L.sort(() => Math.random() - .5); }
  /** One of them is here. born: how long nobody can touch it and it does nothing. */
  come(kind, s, lead, born) { const G = this.G; if (G.foes.length >= G.stage.Q.foes) return null; const f = G.spawn(kind, s.x, s.z, G.lvl, lead ? { champion: true, mark: pick(Object.keys(MARKS)) } : {}); f.asleep = false; f.ambush = true; f.haste = 2; f.born = born; f.yaw = Math.atan2(G.hero.x - s.x, G.hero.z - s.z); if (!lead) f.hp = f.hpMax *= .85; return f; }
  dust(x, z, k = 1) { const G = this.G; G.fx.p.burst(x, .1, z, { n: 12 * k | 0, flat: true, r: [.1, .6], vy: [1, 3], v: 1.8, s: [.14, .34], s1: .7, c: [.12, .10, .08], a: .55, life: .8, t: [1, 2, 3], add: 0, d: 2, lit: 1 }); G.fx.p.burst(x, .1, z, { n: 10 * k | 0, flat: true, r: [0, .5], vy: [2, 5], v: [.6, 2], s: [.05, .15], c: [.11, .09, .07], life: 1, t: T.splinter, add: 0, g: 12, land: 3, spin: 9, lit: 1 }); }
  /** Whoever stands where it comes out is hit. */
  land(f, x, z, r, k) { const G = this.G; G.circle(f, x, z, r, (u) => G.hurt(u, { ...G.laws.bane(k, 'phys'), c: f, knock: 4 }, u.x - x, u.z - z)); }
  drop(kind, s, lead, done) {
    const G = this.G, sec = rnd(.85, 1.15), H = 15, f = this.come(kind, s, lead, sec + .3); done(f); if (!f) return; f.y = H; G.warn({ type: M.warn, x: s.x, z: s.z, r: 1.15, c: [2.4, .55, .16], a: .75, life: sec, fout: .05 }); G.fx.m.add({ type: M.blob, x: s.x, z: s.z, r: 1, y: .05, c: [.01, .008, .008], a: .8, life: sec });
    G.during(sec, (dt, q) => { f.y = H * (1 - (q / sec) ** 2); }, () => { f.y = 0; if (f.dead || !G.build) return; this.dust(s.x, s.z, 1.4); G.fx.m.add({ type: M.crack, x: s.x, z: s.z, r: 1.5, yaw: rnd(0, 6), c: [.7, .3, .1], a: .8, life: 2.4 }); G.vfx.nova(s.x, s.z, 1.6, 'phys', .4); G.sound('slam', s.x, s.z, .6); G.stage.quake(.26, s.x, s.z); this.land(f, s.x, s.z, 1.15, .7); });
  }
  tear(kind, s, lead, done) {
    const G = this.G, sec = .9, c = [1.5, .35, 2.6]; G.sound('portal', s.x, s.z, .35, 1.4); G.fx.m.add({ type: M.spin, x: s.x, z: s.z, r: 1.1, c, a: .9, life: sec + .4 }); for (let i = 0; i < 5; i++) G.after(i * .17, () => { const a = rnd(-.35, .35); G.fx.b.add({ type: B.bolt, a: [s.x - a, .1, s.z + a], b: [s.x + a, 2.5, s.z - a], w: .10 + i * .03, c, k: 1, life: .2 }); G.fx.p.burst(s.x, 1.2, s.z, { n: 6, v: [.6, 2.6], s: [.04, .10], c, life: .5, t: T.mote }); });
    G.after(sec, () => { if (!G.build || G.over) return done(); const f = this.come(kind, s, lead, .4); done(f); if (!f) return; const u = f.body.u; u.uEdge.value.setRGB(...c); u.uGone.value = .95; G.vfx.nova(s.x, s.z, 1.8, 'arcane', .5); G.during(.38, (dt, q) => { u.uGone.value = Math.max(0, .95 - q / .38); }, () => { u.uGone.value = 0; }); });
  }
  dig(kind, s, lead, done) {
    const G = this.G, sec = .85; G.fx.m.add({ type: M.crack, x: s.x, z: s.z, r: 1.4, yaw: rnd(0, 6), c: [.9, 1.0, .2], a: .9, life: sec + 2.4, fin: .3 }); G.sound('dig', s.x, s.z, .5); G.every(sec, .14, () => { G.stage.quake(.04, s.x, s.z); this.dust(s.x + rnd(-.4, .4), s.z + rnd(-.4, .4), .3); });
    G.after(sec, () => { if (!G.build || G.over) return done(); const f = this.come(kind, s, lead, 1); done(f); if (!f) return; const c = f.body.rig?.clips.rise; this.dust(s.x, s.z, 1.5); G.sound('dig', s.x, s.z, .7); if (c) { f.born = c.dur * .6; f.body.rig.play('rise', { fade: .001, speed: 1.6 }); } else { const H = -f.body.height * f.scale * .9; f.born = .55; f.y = H; G.during(.45, (dt, q) => { f.y = H * (1 - q / .45) ** 2; }, () => { f.y = 0; }); } });
  }
  wall(kind, s, lead, done) {
    const G = this.G, sec = .6; for (let i = 0; i < 4; i++) G.after(i * .14, () => { G.fx.p.burst(s.x, rnd(.5, 1.8), s.z, { n: 7, v: [.5, 1.8], s: [.05, .14], c: [.13, .115, .10], life: .8, t: T.splinter, add: 0, g: 11, land: 3, spin: 9, lit: 1 }); G.stage.quake(.07, s.x, s.z); G.sound('stone', s.x, s.z, .5, .7 + i * .1); });
    G.after(sec, () => { if (!G.build || G.over) return done(); const f = this.come(kind, s, lead, .4); done(f); if (!f) return; const x1 = s.x + s.nx * 1.7, z1 = s.z + s.nz * 1.7, on = G.nav.ok(x1, z1); G.sound('slam', s.x, s.z, .6); G.stage.quake(.3, s.x, s.z); G.fx.p.burst(s.x, 1, s.z, { n: 26, v: [2, 6], r: .5, up: .6, s: [.07, .26], c: [.14, .125, .11], life: 1.2, t: T.splinter, add: 0, g: 12, land: 3, spin: 9, lit: 1 }); G.fx.p.burst(s.x, .8, s.z, { n: 12, v: [.6, 2.4], r: .5, s: [.35, .7], s1: 1.2, c: [.12, .11, .10], a: .6, life: 1, t: [1, 2, 3], add: 0, d: 2, lit: 1 }); G.stage.gore.splat(x1, z1, 1, 1, undefined, SPLAT.drop, .5); f.yaw = Math.atan2(s.nx, s.nz); G.during(.3, (dt, q) => { const k = q / .3; if (on) { f.x = s.x + s.nx * 1.7 * k; f.z = s.z + s.nz * 1.7 * k; } f.y = Math.sin(k * Math.PI) * .7; }, () => { f.y = 0; if (!f.dead) this.land(f, f.x, f.z, 1.1, .6); }); });
  }
}
