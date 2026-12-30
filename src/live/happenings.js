// Two things of the first Velscour that come over a hero on the way (its happenings.js):
//   Imp    a Treasure Imp with a sack larger than itself. It strikes nobody: it runs, and gold falls out of it with every blow. Half a minute, and it is through a hole in the world with the rest
//   Dare   Velscour's challenge: so many dead in so many seconds. He sends the first of them himself, and more when there are too few. Nothing is staked on it and nothing is lost: who fails is laughed at
import { COATS } from './coats.js';
import { WHAT } from './species.js';
import { hang, unhang, swing } from './vermin.js';
import { makeItem } from '../data/items.js';
import { EL } from '../data/elements.js';
import { T, M } from '../render/fx.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0];
const quiet = (G) => G.over || !G.build || G.siege || G.ship || G.train || G.place.lair || G.hero.dead || (G.boss && !G.boss.dead);
/** How far along its road a hero is, 0 to 1. */
const along = (G) => (G.route?.length ? G.leg / G.route.length : 0);

export class Imp {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.f = null; }
  begin() { const G = this.G; this.f = null; this.done = G.lvl < 3 || Math.random() > (this.odds ?? .4); this.at = rnd(.15, .7); if (!this.done) G.wardrobe.fetch(['kobold_digger']).catch(() => {}); }
  clear() { this.drop(); this.f = null; this.done = true; }
  drop() { for (const m of this.load || []) unhang(this.G, m); this.load = null; }
  /** Here it is. */
  come() {
    const G = this.G, h = G.hero; if (this.f || !G.wardrobe.has('kobold_digger') ) return null; const p = this.vig.arrivals.spot(h); if (!p) return null; this.done = true; const f = this.f = G.spawn('kobold_digger', p.x, p.z, G.lvl, {}), S = WHAT.imp; f.asleep = false; f.imp = true; f.name = 'Treasure Imp'; f.hp = f.hpMax *= 34; f.xpK = 6; f.speed = h.speed * .92; f.runs = true; f.born = .5; f.body.coat(COATS[S.coat]); this.load = [S.on].flat().map((o) => hang(G, f.body, o)).filter(Boolean); this.sway = { a: 0, va: 0, b: 0, vb: 0 }; this.t = 0; this.purse = f.hp; this.was = this.scared = this.told = this.jeer = undefined; f.lamp ||= G.stage.lights.add({ x: p.x, z: p.z, y: 1.2, c: EL.holy.l, p: 16, r: 5, flick: .3, halo: .7 });
    f.think = (dt) => this.run(f, dt); G.fx.p.burst(p.x, .6, p.z, { n: 26, v: [1, 3.4], s: .09, c: [2.4, 1.5, .35], life: 1, t: T.coin, g: 9, land: 3, spin: 9, up: 1 }); G.sound('coin', p.x, p.z, .9); G.banner('A Treasure Imp', '#ffd23a', 1.1); this.vig.hint('imp', 'It is full of gold, and it will not stay. Tap it to chase it', true); this.vig.emit('imp', f); return f;
  }
  /** It never strikes. It runs from whoever is near, stands and jeers at whoever is not, and is gone after half a minute. */
  run(f, dt) {
    const G = this.G, h = G.hero, n = G.nav, d = f.dist(h); if (f.lamp) { f.lamp.x = f.x; f.lamp.z = f.z; } if (this.load) { const v = Math.hypot(f.vx || 0, f.vz || 0), y = f.body.at('chest', G.va).y, vy = (y - (this.py ?? y)) / dt; swing(this.sway, this.load, clamp((v - (this.pv ?? v)) / dt, -30, 30) * .4 + v * .7, clamp((vy - (this.pvy ?? vy)) / dt, -40, 40), dt, this.t); this.py = y; this.pv = v; this.pvy = vy; } if (f.born > 0) { f.born -= dt; return; } this.t += dt; if (f.stun > 0 || f.ice > 0) { f.vx = f.vz = 0; return; }
    if (f.hp < (this.was ?? f.hp)) this.scared = this.t + 1.6; this.was = f.hp;
    if (f.hp < this.purse - f.hpMax * .045) { this.purse = f.hp; G.loot.drop(f.x + rnd(-.5, .5), f.z + rnd(-.5, .5), { gold: G.loot.coins(3, 8, G.lvl) }); G.fx.p.burst(f.x, .8, f.z, { n: 9, up: 1, v: [1, 3], s: .08, c: [2.4, 1.5, .35], life: .9, t: T.coin, g: 11, land: 3, spin: 9 }); G.sound('coin', f.x, f.z, .5, rnd(1, 1.3)); }
    if (this.t > 32) return this.leave(f); if (this.t > 27 && !this.told) { this.told = true; G.float(f.x, 1.7, f.z, 'Almost gone', '#d8b4ff', 16); G.sound('curse', f.x, f.z, .4, 1.5); }
    if (d > (f.bold ? 3.6 : 5.2) && !(this.scared > this.t && d < 9)) { f.bold = true; f.vx = f.vz = 0; f.turn(Math.atan2(h.x - f.x, h.z - f.z), dt * 7); if (!(this.jeer > this.t)) { this.jeer = this.t + 3.2; G.voice(f, 'wake'); G.float(f.x, 1.7, f.z, pick(['Hee hee hee', 'Slow', 'All mine', 'You dropped this. No you did not']), '#ffd76a', 15); } return; }
    f.bold = false; if (!this.to || (this.turn -= dt) < 0 || Math.hypot(this.to.x - f.x, this.to.z - f.z) < .7) {        // the best of a dozen ways: away from the hero, open, and not back past them
      let best = null, v = -1e9; const a0 = Math.atan2(f.x - h.x, f.z - h.z); for (let i = 0; i < 12; i++) { const a = a0 + (i - 5.5) * .5, r = rnd(2.6, 5), p = n.free(f.x + Math.sin(a) * r, f.z + Math.cos(a) * r, 1); if (!p || !n.clear(f.x, f.z, p.x, p.z)) continue; const q = Math.hypot(p.x - h.x, p.z - h.z) - Math.abs(i - 5.5) * .35 + rnd(0, 1.2); if (q > v) { v = q; best = p; } } this.to = best; this.turn = rnd(.7, 1.3);
    }
    const t = this.to; if (!t) { f.go(Math.sin(f.t * 3), Math.cos(f.t * 3), dt, 1); return; } const x = t.x - f.x, z = t.z - f.z, l = Math.hypot(x, z) || 1; f.go(x / l, z / l, dt, d < 3 ? 1.12 : 1); if (Math.random() < dt * 22) G.fx.p.one({ x: f.x + rnd(-.2, .2), y: rnd(.2, 1.1), z: f.z + rnd(-.2, .2), vy: rnd(-.2, .4), s: .05, c: [2.6, 1.7, .4], a: .9, life: rnd(.4, .9), t: T.mote, weak: true });
  }
  leave(f) {
    const G = this.G, i = G.foes.indexOf(f); this.f = null; if (i < 0 || f.dead) return; f.dead = true; G.foes.splice(i, 1); if (f.lamp) G.stage.lights.remove(f.lamp); for (const t of f.trails || []) t.t.open = false; G.fx.m.add({ type: M.pit, x: f.x, z: f.z, r: 1.3, c: [1.6, .6, 2.6], a: .9, life: 1.1 }); G.sound('curse', f.x, f.z, .7, 1.3); G.float(f.x, 1.8, f.z, 'And it is gone', '#d8b4ff', 18); f.body.u.uEdge.value.setRGB(.9, .3, 1.6);
    G.during(.7, (dt, q) => { f.body.u.uGone.value = Math.min(1, q / .6); f.body.st.y = q * .5; f.body.update(dt); }, () => { this.drop(); f.body.coat(null); G.wardrobe.give(f.body); });
  }
  kill(u) {
    if (!u.imp) return; const G = this.G, x = u.x, z = u.z; this.f = null; this.drop(); this.vig.vermin.enter({ S: WHAT.imp }); G.banner('The sack was heavier than it was', '#ffd23a', 1.1); G.sound('legend_drop', x, z, .7); this.vig.madness.feed('critter', 2); this.vig.emit('impdead', u);
    for (let i = 0; i < 16; i++) G.after(i * .06, () => G.loot.drop(x + rnd(-1.2, 1.2), z + rnd(-1.2, 1.2), { gold: G.loot.coins(4, 11, G.lvl) })); for (let i = 0; i < 3; i++) G.after(.4 + i * .2, () => G.loot.drop(x, z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: G.lvl, find: G.loot.find + 40, min: i ? 1 : 2 }))); for (let i = 0; i < 3; i++) G.after(i * .14, () => G.fx.p.burst(x, .7, z, { n: 22, up: 1, v: [1.4, 4.5], s: .10, c: [2.4, 1.5, .35], life: 1.4, t: T.coin, g: 11, land: 3, spin: 9 }));
  }
  update() { const G = this.G; if (this.done || this.f) return; if (along(G) > this.at && !quiet(G) && !this.vig.curse.on && !this.vig.dare.on) this.come(); }
}

const FAIL = ['I have seen graves work faster', 'Slow. Even for you', 'They died of boredom, mostly', 'My mother kills more before breakfast. She is dead'], WON = ['Fine', 'Do not get used to it', 'I was not looking', 'That was my good chair'];
export class Dare {
  constructor(vig) { this.vig = vig; this.G = vig.G; this.on = null; }
  begin() { this.on = null; this.done = this.G.lvl < 5 || Math.random() > (this.odds ?? .45); this.at = rnd(.3, .8); }
  clear() { this.on = null; this.done = true; }
  start() { const G = this.G, h = G.hero, A = this.vig.arrivals; if (this.on) return; this.done = true; const of = Math.min(60, 22 + Math.round(G.lvl / 5)), sec = 45; this.on = { of, n: 0, sec, left: sec, W: A.wave(5, undefined, { say: false }), wait: 4 }; G.banner('Velscour dares you', '#ff5a4a', 1.2); G.sound('bell', h.x, h.z, .8, .5); G.voiceName('roar', h.x, h.z, .7); G.stage.quake(.4, h.x, h.z); this.vig.hint('dare', `${of} dead before his patience ends. Failing costs nothing but his opinion`, true); this.vig.emit('dare', of); }
  kill(u) { const S = this.on; if (!S || u.team === 0) return; S.n += 1 + (u.champion ? 1 : 0); S.beat = .3; if (S.n >= S.of) this.end(true); }
  end(won) {
    const S = this.on, G = this.G, h = G.hero; if (!S) return; this.on = null; if (!won) { G.banner(pick(FAIL), '#c8b8a8', 1.1); G.sound('bell', h.x, h.z, .5, .4); return; } G.banner(pick(WON), '#ffd98a', 1.2); G.sound('legend_drop', h.x, h.z, .7); G.vfx.pillar(h.x, h.z, 1.5, 'holy', .8); this.vig.madness.add(h, 20); h.bless('Dared', 'dmg', 20, 30); this.vig.emit('dared', S.of);
    const x = h.x, z = h.z; for (let i = 0; i < 8; i++) G.after(i * .08, () => G.loot.drop(x + rnd(-1.4, 1.4), z + rnd(-1.4, 1.4), { gold: G.loot.coins(5, 14, G.lvl) })); for (let i = 0; i < 2; i++) G.after(.4 + i * .25, () => G.loot.drop(x + rnd(-.8, .8), z + rnd(-.8, .8), makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: G.loot.find + 40, min: 2 })));
  }
  update(dt) {
    const G = this.G, S = this.on; if (!S) { if (!this.done && along(G) > this.at && !quiet(G) && !this.vig.curse.on && !this.vig.imp.f && this.vig.arrivals.place) this.start(); return; } if (quiet(G)) { this.on = null; return; } S.beat = Math.max(0, (S.beat || 0) - dt); if ((S.left -= dt) <= 0) return this.end(false);
    if ((S.wait -= dt) < 0) { S.wait = 1.8; const near = G.foes.filter((f) => !f.dead && !f.asleep && f.dist(G.hero) < 14).length; if (near < 4 && S.left > 5) this.vig.arrivals.wave(Math.min(7, S.of - S.n), undefined, { say: false }); }
  }
}
