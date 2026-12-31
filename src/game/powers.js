// What nails, suits, relics and bargains do while the clock runs. Their words are in data/power.js; what they add up to is sheet.js; here is everything that happens:
// which conditions hold now, what is counted, what an event sets off, and the rules that go by a name (FLAG in data/god.js).
//
// The game tells it what happened: h.pow.fire('kill', {u, k, el, d}). A blow that a power struck carries H.proc: it can kill, and a kill is a kill, but it sets off nothing else,
// so that no two powers can feed each other for ever.
import { EL } from '../data/elements.js';
import { SKILLS, range, radius } from '../data/skills.js';
import { CLASS_SKILLS } from '../data/skills.js';
import { MINIONS } from '../data/foes.js';
import { GROUP } from '../data/power.js';
import { compile, sources, added, tune, worn } from './sheet.js';
import { awake } from '../data/tree.js';
import { T, M, B } from '../render/fx.js';
import { Show } from '../skills/kit.js';
import { lookOf } from '../skills/books.js';

const rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0];
const ARM = 3.2, FAR = 6;                                                        // what counts as within arm's reach, and as far away
const GOLD = '#ffd98a';
/** What a mark is worth to the one who eats it (the Godeater), for forty seconds. */
const EATEN = { burning: { fire: 50, dmg: 15 }, frozen: { cold: 50, armorP: 30 }, storm: { light: 50, crit: 8 }, vampiric: { leech: 5, lifeP: 20 }, swift: { as: 30, speed: 20 }, colossal: { dmg: 40, area: 20 }, plagued: { poison: 50, dot: 40 }, haunted: { shadow: 50, evade: 12 } };

export class Powers {
  constructor(h) { this.h = h; this.on = new Set(); this.n = {}; this.rush = []; this.cd = new Map(); this.tally = new Map(); this.key = ''; this.look = 0; this.sec = 0; this.tears = []; this.last = []; this.casts = 0; this.walked = 0; this.owed = 0; this.eaten = null; this.bell = 0; this.rise = 0; this.said = {}; this.read(); }
  /** Reads everything the hero carries. Called when a nail, a thing worn or a bargain changes. */
  read() { const s = this.h.save; this.P = compile(sources(s)); this.by = {}; for (const r of this.P.rules) (this.by[r.on] ||= []).push(r); this.F = this.P.flags; this.suits = Object.keys(worn(s)).length; this.up = awake(s.nails || []); this.state(); }
  // ------------------------------------------------------------------------------------------- what holds now
  /** Which conditions hold. Returns whether anything that is counted or asked for has changed. */
  state() {
    const h = this.h, G = h.G, c = new Set(), near = G.foes ? G.around(h, h.x, h.z, 4.6).filter((u) => !u.asleep).length : 0, wide = G.foes ? G.around(h, h.x, h.z, 7.5).filter((u) => !u.asleep).length : 0, q = h.hpMax ? h.hp / h.hpMax : 1, m = h.mpMax ? h.mp / h.mpMax : 1, v = Math.hypot(h.vx, h.vz), bodies = G.corpses ? G.corpses.filter((b) => Math.hypot(b.x - h.x, b.z - h.z) < 6.5).length : 0, o = h.o;
    if (q < 1 / 3) c.add('low'); if (q > .95) c.add('full'); if (near >= 4) c.add('crowd'); if (wide === 1) c.add('alone'); if (v > 1 || h.whirl > 0) c.add('move'); if (v < .5 && !(h.whirl > 0)) c.add('still'); if (h.form || h.changed) c.add('form'); if ((G.allies?.length || 0) >= 3) c.add('army'); if (h.ward > 1) c.add('warded'); if (bodies >= 3) c.add('corpses'); if (m < .2) c.add('dry'); if (m > .85) c.add('brim');
    if (o?.shield) c.add('shield'); if (o?.twin) c.add('twin'); if (G.streak >= 10) c.add('streak'); if ((h.pained ?? 9) > 4) c.add('unhurt'); if ((h.pained ?? 9) < 2) c.add('bloody'); if (h.candles > 0) c.add('cursed'); if (h.mad > 0 || h.madness >= 50) c.add('frenzied');
    this.on = c; this.n = { corpses: bodies, foes: near, allies: G.allies?.length || 0, missing: Math.floor((1 - q) * 10), block: Math.round(o?.block || 0), speed: Math.round(o?.speedP || 0), find: Math.floor((o?.find || 0) / 10), crit: Math.round(o?.crit || 0), armor: o ? Math.floor(o.armor / (100 * o.tough)) : 0, manaB: Math.floor((h.mpMax || 0) / 100), streak: Math.floor((G.streak || 0) / 10), candles: h.candles || 0, ward: Math.round((h.ward || 0) / (h.hpMax || 1) * 20), cds: h.save.slots.filter((id) => id && h.cds?.[id] > .1).length, suits: this.suits || 0, nails: Math.floor((h.save.nails?.length || 0) / 10), flasks: h.save.flasks };
    let k = ''; for (const w of this.P.self) k += w.if.every((q2) => c.has(q2)) ? 1 : 0; for (const p of this.P.perSelf) k += '.' + (p.if.every((q2) => c.has(q2)) ? Math.min(p.max, this.n[p.of] || 0) : 0); for (const r of this.rush) k += `,${r.stat}${r.k}`; if (this.eaten) k += this.eaten.mark; const was = this.key; this.key = k; return k !== was;
  }
  /** What sheet() needs to know of this moment. */
  live() { const R = { ...this.h.G.vigil?.stats }; for (const r of this.rush) R[r.stat] = (R[r.stat] || 0) + r.amt * r.k; if (this.eaten) for (const k in EATEN[this.eaten.mark]) R[k] = (R[k] || 0) + EATEN[this.eaten.mark][k]; if (this.F.has('glutton') && this.h.flaskT > 2.4) R['more.dmg'] = (R['more.dmg'] || 0) + 35; return { on: this.on, count: (w) => this.n[w] || 0, rush: R, bless: this.h.blessings }; }
  /** What holds against this one enemy: multiplies the blow, adds to its luck. */
  against(u, H) {
    const P = this.P, h = this.h, o = h.o; let inc = 0, more = 1, crit = 0, critD = 0, exec = o.exec, leech = 0; const boss = u.F?.boss || u.champion, k = H.k?.kind ? H.k : null, G = k ? GROUP[k.kind] : null, el = H.el;
    if (P.foe.length || P.perFoe.length) {
      const d = u.dist(h), is = { boss, fresh: u.hp > u.hpMax * .98, dying: u.hp < u.hpMax / 3, near: d < ARM, far: d > FAR, stunned: u.stun > 0 || u.ice > 0, chilled: u.ice > 0 || (u.slow > 0 && u.cold), marked: false }; for (const q in u.hexes) { is.marked = true; break; } for (const q of u.dots) is[{ fire: 'burning', blood: 'bleeding', poison: 'poisoned', acid: 'poisoned' }[q.el]] = true;
      const add = (s, n = 1) => { for (const q in s) { const v = s[q] * n; if (q.startsWith('more.')) { const w = q.slice(5); if (w === 'dmg' || w === G || w === el) more *= Math.max(.1, 1 + v / 100); } else if (q === 'dmg' || q === G || q === el) inc += v; else if (q === 'dot' && H.dot) inc += v; else if (q === 'crit') crit += v; else if (q === 'critD') critD += v; else if (q === 'exec') exec += v / 100; else if (q === 'leech') leech += v / 100; } };
      for (const w of P.foe) if (w.if.every((c) => (c in is ? is[c] : this.on.has(c)))) add(w.stats); if (P.perFoe.length) { let hex = 0; for (const q in u.hexes) if (q) hex++; const n = { ails: u.dots.length + (is.chilled ? 1 : 0) + (u.stun > 0 ? 1 : 0), curses: hex }; for (const p of P.perFoe) if (p.if.every((c) => (c in is ? is[c] : this.on.has(c)))) add(p.stats, Math.min(p.max, n[p.of])); }
    }
    if (boss) inc += o.boss; const A = k ? added(o, k) : o.inc; return { k: Math.max(.1, (1 + (A + inc) / 100) / (1 + A / 100)) * more, crit, critD, exec: Math.min(.25, exec), leech };
  }
  // ------------------------------------------------------------------------------------------- what sets it off
  /** Something happened. ctx: u the one it happened to, k the skill, el, d what the blow did, x z where, t the target. */
  fire(on, ctx = {}) {
    if (this.busy > 6 || this.h.dead) return; const L = this.by[on]; if (!L) return; const G = this.h.G, g = ctx.k?.kind ? GROUP[ctx.k.kind] : null; for (const r of L) {
      if (r.of && r.of !== g && r.of !== ctx.el) continue; if (r.if.length && !r.if.every((c) => this.on.has(c) || (ctx.u && this.has(c, ctx.u)))) continue; if ((this.cd.get(r) || 0) > G.t) continue; if (on !== 'tick' && r.n > 1) { const n = (this.tally.get(r) || 0) + 1; if (n < r.n) { this.tally.set(r, n); continue; } this.tally.set(r, 0); } if (r.chance < 100 && Math.random() * 100 >= r.chance) continue;
      this.cd.set(r, G.t + Math.max(r.cd, on === 'hit' || on === 'crit' || on === 'allyhit' ? .05 : 0)); this.busy = (this.busy || 0) + 1; for (const [name, sub, ...a] of r.do) this[name === 'rush' || name === 'cast' ? name + '_' : name](ctx, ...(sub ? [sub, ...a] : a)); this.busy--; if (r.from) this.tell(r.from);
    }
  }
  has(c, u) { switch (c) { case 'boss': return !!(u.F?.boss || u.champion); case 'fresh': return u.hp > u.hpMax * .98; case 'dying': return u.hp < u.hpMax / 3; case 'burning': return u.dots?.some((d) => d.el === 'fire'); case 'bleeding': return u.dots?.some((d) => d.el === 'blood'); case 'poisoned': return u.dots?.some((d) => d.el === 'poison' || d.el === 'acid'); case 'chilled': return u.ice > 0 || (u.slow > 0 && u.cold); case 'stunned': return u.stun > 0 || u.ice > 0; case 'marked': return Object.keys(u.hexes || {}).length > 0; case 'near': return u.dist?.(this.h) < ARM; case 'far': return u.dist?.(this.h) > FAR; default: return false; } }
  /** The name of what just worked, now and then, so that a build can be seen working. */
  tell(n) { const G = this.h.G, name = n.replace(/, \d pieces$/, ''), w = this.said; if ((w[name] || 0) > G.t || (w.any || 0) > G.t) return; w[name] = G.t + 14; w.any = G.t + 2.2; G.hud?.worked?.(name); }
  basic(k = 1) { const [a, b] = this.h.hit(this.h.basicK()); return (a + b) / 2 * k; }
  worthOf(c, a) { return (c.d > 0 ? c.d : this.basic()) * a / 100; }
  strike(u, v, el, o = {}, dx = 0, dz = 0) { if (u && !u.dead && v > 0) this.h.G.hurt(u, { c: this.h, el, d: [v * .9, v * 1.1], crit: 0, critD: 0, m: {}, proc: true, ...o }, dx, dz); }
  near(r) { const h = this.h; return h.G.around(h, h.x, h.z, r); }
  // ------------------------------------------------------------------------------------------- the doing (names as in DO)
  heal(c, a) { this.h.G.mend(this.h, this.h.hpMax * a / 100, a < 4, 'power'); }
  mana(c, a) { const h = this.h; h.mp = Math.min(h.mpMax, h.mp + h.mpMax * a / 100); }
  ward(c, a) { const h = this.h, was = h.ward || 0; h.ward = Math.min(h.wardMax + h.hpMax * (this.F.has('wardhold') ? 1 : .4), was + h.hpMax * a / 100); if (was < 1 && h.ward > h.hpMax * .06) { h.G.fx.m.add({ type: M.ring, x: h.x, z: h.z, r: 1.3, c: [.5, .9, 1.6], life: .4 }); h.G.sound('ward_up', h.x, h.z, .35); } }
  cool(c, a) { const h = this.h; for (const k in h.cds) if (h.cds[k] > 0) h.cds[k] -= a; }
  echo(c, a) { if (c.k?.kind) this.again_(c.k, a, c.t || c.u, c.x, c.z, .16); }
  burst(c, a) { const u = c.u || this.h, G = this.h.G, x = u.x, z = u.z, el = c.el || 'blood', v = this.worthOf(c, a); G.after(.07, () => { G.vfx.boom(x, z, 2.3, el, .7); G.circle(this.h, x, z, 2.5, (q) => { if (q !== u) this.strike(q, v, el, { knock: 2 }, q.x - x, q.z - z); }); }); }
  ail(c, a, el, t) { if (c.u && !c.u.dead && c.u !== this.h) this.h.G.dot(c.u, this.h, el, this.worthOf(c, a) * this.h.o.ail, t); else if (!c.u || c.u === this.h) for (const u of this.near(4).slice(0, 6)) this.h.G.dot(u, this.h, el, this.worthOf(c, a) * this.h.o.ail, t); }
  bleed(c, a) { this.ail(c, a, 'blood', 3); } burn(c, a) { this.ail(c, a, 'fire', 2.6); } poison(c, a) { this.ail(c, a, 'poison', 4); }
  each(c, r, fn) { if (c.u && c.u !== this.h && !c.u.dead) fn(c.u); else for (const u of this.near(r)) fn(u); }
  chill(c) { this.each(c, 4, (u) => { this.h.G.afflict(u, 'slow', 40, 2.5); u.chilled = u.cold = true; }); }
  freeze(c, a) { this.each(c, 4, (u) => { u.ice = Math.max(u.ice, a * this.h.o.hold * (u.F?.boss ? .3 : 1)); }); }
  stun(c, a) { this.each(c, 4, (u) => this.h.G.afflict(u, 'stun', 100, a)); }
  fear(c, a) { for (const u of this.near(5)) this.h.G.afflict(u, 'fear', 100, a * 1.7); }
  mark(c) { this.each(c, 4, (u) => this.h.G.afflict(u, 'mark', 20, 8)); } weaken(c) { this.each(c, 4, (u) => this.h.G.afflict(u, 'weaken', 25, 5)); } amp(c) { this.each(c, 4, (u) => this.h.G.afflict(u, 'amp', 25, 5)); }
  pull() { const h = this.h, G = h.G; G.fx.m.add({ type: M.spin, x: h.x, z: h.z, r: 5, c: [.5, .2, .9], life: .5 }); for (const u of this.near(7.5)) G.shove(u, h.x - u.x, h.z - u.z, 6 + u.dist(h)); G.sound('blink', h.x, h.z, .5); }
  shove() { const h = this.h, G = h.G; G.vfx.nova(h.x, h.z, 4, h.C.el, .7); for (const u of this.near(4.4)) G.shove(u, u.x - h.x, u.z - h.z, 11); }
  spread(c) { const u = c.u; if (!u) return; const G = this.h.G, D = (u.was || u.dots).slice(); if (!D.length) return; for (const q of G.around(this.h, u.x, u.z, 3.8).slice(0, 7)) if (q !== u) { for (const d of D) G.dot(q, this.h, d.el, d.v * Math.max(2, d.t), Math.max(2, d.t)); G.fx.b.add({ type: B.thread, a: [u.x, .8, u.z], b: [q.x, 1, q.z], w: .08, c: EL[D[0].el].c, life: .3 }); } }
  safe(c, a) { const h = this.h; h.safe = Math.max(h.safe, a); h.G.fx.m.add({ type: M.ring, x: h.x, z: h.z, r: 1.5, c: [2, 1.8, 1.2], life: .5 }); }
  smite(c, a) { const h = this.h; h.smite = Math.min(100, h.smite + a * h.o.ult); }
  sig(c, a) { this.h.charge(a); }
  coin(c, a) { const u = c.u || this.h, G = this.h.G; G.loot.drop(u.x, u.z, { gold: G.loot.coins(4, 11, G.lvl, a) }); }
  tear(c, a) { const u = c.u || this.h, G = this.h.G; if (this.tears.length > 9) return; this.tears.push({ x: u.x, z: u.z, a, t: 0, m: G.fx.m.add({ type: M.blob, x: u.x, z: u.z, r: .5, c: [2.4, .10, .06], life: 0, add: .8 }) }); }
  raise(c, a) { const u = c.u, G = this.h.G; if (!u?.kind || u.F?.boss || G.allies.length > 9 || G.t < this.rise) return; this.rise = G.t + 1; const id = 'risen_' + u.kind; MINIONS[id] ||= [u.kind, 'shadow', u.F?.heavy ? 'heavy' : u.F?.keeps ? 'shoot' : 'melee', 'walk']; const v = this.basic(.8), x = u.x, z = u.z; G.after(.6, () => { G.vfx.m.add({ type: M.circle, x, z, r: 1.3, c: [.4, 1.4, .7], life: 1.1 }); const b = G.ally(this.h, id, x, z, { c: this.h, el: 'shadow', d: [v * .85, v * 1.15], crit: this.h.crit, critD: this.h.critD, m: {} }, { max: 4, dur: a, key: 'risen' }); if (b) b.risen = true; }); }
  spikes(c, a) { const h = this.h, v = Math.max(h.thorns, this.basic(.25)) * a / 100; if (this.F.has('mirror') && Math.random() * 100 < h.crit) return this.spines(v * (1 + h.critD / 100)); this.spines(v); }
  spines(v) { const h = this.h, G = h.G; if ((this.spined || 0) < G.t) { this.spined = G.t + .3; G.vfx.p.burst(h.x, .9, h.z, { n: 16, flat: true, r: [.4, .7], v: [5, 9], s: [.05, .10], s1: .02, c: [.75, .70, .62], life: [.2, .35], t: T.splinter, st: .16, add: 0, lit: 1 }); } for (const u of this.near(3.4)) this.strike(u, v, 'phys', { quiet: false }, u.x - h.x, u.z - h.z); }
  frenzy(c, a) { this.h.frenzy?.(a); }
  again(c, a) { if (c.k && Math.random() * 100 < a) this.h.cds[c.k.id] = 0; }
  rush_(c, stat, amt, sec, most = 1) { const h = this.h, r = this.rush.find((q) => q.stat === stat && q.amt === amt); if (r) { r.t = sec; r.k = Math.min(most || 1, r.k + 1); } else this.rush.push({ stat, amt, t: sec, k: 1 }); if (this.state()) h.recalc(); }
  /** One of the hero's own skills goes off by itself. */
  cast_(c, kind, a) { const h = this.h, G = h.G, t = c.u && !c.u.dead && c.u !== h ? c.u : G.nearest(h, h.x, h.z, 10), all = [...h.save.slots.map((id) => SKILLS[id]), h.basicK()].filter((k) => k && k.id !== c.k?.id && !(k.kind === 'corpse' && !G.corpses.length)), L = all.filter((k) => kind === 'any' ? !['buff', 'heal', 'summon', 'curse'].includes(k.kind) : GROUP[k.kind] === kind || k.el === kind), k = pick(L.length ? L : kind === 'any' ? [] : CLASS_SKILLS[h.cls].filter((q) => h.save.ranks[q.id] && (GROUP[q.kind] === kind || q.el === kind))); if (!k || (!t && !['word', 'call'].includes(GROUP[k.kind]))) return; this.again_(k, a, t, t?.x, t?.z, .1); }
  /** The skill once more, without the hero moving a hand: its own look, its own sound, its own damage at a share. */
  again_(k0, a, t, x, z, wait) {
    const h = this.h, G = h.G, C = G.caster, k = tune(h.o, SKILLS[k0.id] || k0), L = Math.max(1, h.rank(k)); if ((this.shows || 0) > 5) return; this.shows = (this.shows || 0) + 1; G.after(.5, () => { this.shows--; }); G.after(wait + rnd(0, .08), () => {
      if (h.dead || !G.build) return; const u = t && !t.dead ? t : G.nearest(h, h.x, h.z, 10), X = u ? u.x : x ?? h.x + Math.sin(h.yaw) * 3, Z = u ? u.z : z ?? h.z + Math.cos(h.yaw) * 3, H = { ...G.power(h, k, L), proc: true }; H.d = H.d.map((v) => v * a / 100); const look = lookOf(k), step = GROUP[k.kind] === 'step' || k.kind === 'whirl' || k.kind === 'beam', s = look ? new Show(G, h, k, look, L) : null; if (s) { s.turn = 0; s.x = X; s.z = Z; s.H = H; H.s = s; if (look.snd?.cast) s.say(look.snd.cast, h.x, h.z, .6); }
      if (step) { const r = Math.min(3.2, radius(k)) * h.area, go = () => G.circle(h, X, Z, r, (q) => G.hurt(q, H, q.x - X, q.z - Z)); if (s && look.land) { look.land(s, X, Z, r, 0); if (look.snd?.land) s.say(look.snd.land, X, Z, .7); } else G.vfx.boom(X, Z, r, k.el, .8); go(); return; } if (s) look.cast?.(s, X, Z); C[k.kind](h, k, L, H, X, Z, u);
    });
  }
  // ------------------------------------------------------------------------------------------- the rules with a name, as they come up
  /** A skill has just been used. */
  used(k, t, x, z) {
    const h = this.h, F = this.F, g = GROUP[k.kind], c = { k, t, x, z, el: k.el, u: t }; if (F.has('many')) { if (this.last.includes(k.id)) { if (!k.m.free) this.run = 0; } else this.run = Math.min(6, (this.run || 0) + 1); this.last.push(k.id); if (this.last.length > 4) this.last.shift(); }
    if (k.m.chant && (h.chants = (h.chants || 0) + 1) % 4) return;                    // what is thrown twice a second counts as one use in four, or everything that waits for a cast would never stop
    if (F.has('freesteps') && g === 'step') h.hp = Math.max(1, h.hp - h.hpMax * .03); if (F.has('bell') && this.bell > 11.9) { this.bell = 0; h.G.sound('bell', h.x, h.z, .8); h.G.banner('The Hour', GOLD, .8); for (let i = 1; i < 5; i++) this.again_(k, 100, t, x, z, i * .16); this.shows = 0; } if (F.has('twin') && !k.m.free && ++this.casts % 4 === 0) { this.shadow(k); this.again_(k, 70, t, x, z, .3); }
    this.fire('cast', c); if (g === 'step') this.fire('step', c); if (k.kind === 'curse') this.fire('curse', c);
  }
  /** The one behind you, for as long as a blow lasts. */
  shadow() { const h = this.h, G = h.G, a = h.yaw + Math.PI, x = h.x + Math.sin(a) * 1.1, z = h.z + Math.cos(a) * 1.1; G.vfx.p.burst(x, 1, z, { n: 22, v: [.2, .9], r: .35, s: [.25, .5], s1: .1, c: [.03, .01, .06], a: .8, life: [.4, .9], t: [1, 2, 3], add: 0, d: 2 }); }
  /** Share of a skill's strength that these rules give or take. */
  bend(k) { const h = this.h, F = this.F; let m = 1; if (F.has('onething')) m *= h.save.slots[0] === k.id ? 1.8 : .65; if (F.has('many')) m *= 1 + .08 * (this.run || 0); return m; }
  /** Harm on its way to the hero, after armour. Gives back what is felt now. */
  soak(d) {
    const h = this.h, F = this.F; if (F.has('mindshield') && h.mp > 1) { const s = d / 3, m = Math.min(h.mp, s / h.hpMax * h.mpMax * 1.1); h.mp -= m; d -= m / 1.1 / h.mpMax * h.hpMax; } if (F.has('debt')) { this.owed += d / 2; d /= 2; }
    if (h.ward > 0) { const w = Math.min(h.ward, d); h.ward -= w; d -= w; if (h.ward < 1) { h.ward = 0; h.G.vfx.p.burst(h.x, 1.1, h.z, { n: 18, v: [2, 5], r: .6, s: [.05, .13], c: [.6, 1.3, 2.4], life: [.3, .7], t: T.ice, g: 8, land: 3 }); h.G.sound('ward_down', h.x, h.z, .4); this.fire('wardgone', {}); } } return d;
  }
  /** Would die. Does not, once a minute. */
  second() { const h = this.h, G = h.G; if (!this.F.has('secondheart') || (this.heart || 0) > G.t) return false; this.heart = G.t + 60; h.hp = h.hpMax * .5; h.safe = 1.2; h.dots.length = 0; G.vfx.nova(h.x, h.z, 6, 'blood', 1.4); G.vfx.pillar(h.x, h.z, 2, 'blood', 1); G.banner('The second heart', '#ff5a4a', 1); G.sound('gib', h.x, h.z, .8); for (const u of this.near(6)) { G.shove(u, u.x - h.x, u.z - h.z, 12); G.afflict(u, 'stun', 100, 1.5); } return true; }
  /** Somebody died of it. */
  killed(u, H) { const h = this.h, c = { u, k: H.k, el: H.el, d: H.done || 0, x: u.x, z: u.z }; if (this.F.has('debt')) this.owed *= .75; if (this.F.has('godeater') && u.mark && EATEN[u.mark]) { this.eaten = { mark: u.mark, t: 40 }; h.G.banner(`You eat what it was`, '#ff9a7a', .9); if (this.state()) h.recalc(); } this.fire('kill', c); if (u.champion || u.F?.boss) this.fire('champion', c); }
  // ------------------------------------------------------------------------------------------- the clock
  tick(dt) {
    const h = this.h, G = h.G, F = this.F, o = h.o; h.pained = (h.pained ?? 9) + dt; let dirty = false; for (let i = this.rush.length - 1; i >= 0; i--) if ((this.rush[i].t -= dt) <= 0) { this.rush.splice(i, 1); dirty = true; } if (this.eaten && (this.eaten.t -= dt) <= 0) { this.eaten = null; dirty = true; }
    // ward comes back four seconds after the last wound; what is over the brim runs out
    if (h.pained > 4 && h.ward < h.wardMax) h.ward = Math.min(h.wardMax, h.ward + h.wardMax * .22 * o.wardR * dt); if (h.ward > h.wardMax && !F.has('wardhold')) h.ward = Math.max(h.wardMax, h.ward - h.hpMax * .03 * dt);
    if (this.owed > 0) { const v = Math.min(this.owed, Math.max(this.owed * dt / 2.5, h.hpMax * .004 * dt)); this.owed -= v; h.hp -= v; if (h.hp <= 0) { this.owed = 0; if (!this.second()) { G.kill(h, { el: 'blood', m: {} }, 0, 1); return; } } } if (F.has('halfcap')) h.hp = Math.min(h.hp, Math.max(h.hpMax * .5, 1));
    if ((this.look -= dt) <= 0) { this.look = .2; if (this.state()) dirty = true; } if (dirty) h.recalc(); if (!G.live) return; const fight = G.foes.some((u) => !u.asleep && !u.dead && Math.abs(u.x - h.x) + Math.abs(u.z - h.z) < 16); if (fight) this.bell += dt;
    if ((this.sec += dt) >= 1) { this.sec -= 1; if (fight) for (const r of this.by.tick || []) { const n = (this.tally.get(r) || 0) + 1; this.tally.set(r, n); if (n >= r.n) { this.tally.set(r, 0); const L = this.by.tick; this.by.tick = [r]; this.fire('tick', { d: this.basic(), el: h.C.el }); this.by.tick = L; } } this.beats(fight); }
    if (F.has('vessel')) { this.walked += Math.hypot(h.vx, h.vz) * dt; if (this.walked > 8 && Math.random() < dt * 14) G.vfx.bolt([h.x, .2, h.z], [h.x + rnd(-.7, .7), rnd(.8, 2), h.z + rnd(-.7, .7)], 'light', .4, .12); }
    for (let i = this.tears.length - 1; i >= 0; i--) { const q = this.tears[i], d = Math.hypot(q.x - h.x, q.z - h.z); q.t += dt; if (Math.random() < dt * 8) G.fx.p.one({ x: q.x + rnd(-.1, .1), y: .25, z: q.z + rnd(-.1, .1), vy: rnd(.3, .9), s: .09, c: [2.6, .14, .08], life: .7, t: T.drop, weak: true }); if (d < 3.6 && q.t > .4) { const v = Math.min(1, 8 * dt / Math.max(.1, d)); q.x += (h.x - q.x) * v; q.z += (h.z - q.z) * v; q.m.x = q.x; q.m.z = q.z; } if ((d < .8 && q.t > .4) || q.t > 20) { G.fx.m.remove(q.m); this.tears.splice(i, 1); if (d < .8) { G.mend(h, h.hpMax * q.a / 100, false, 'drink'); G.sound('potion', h.x, h.z, .4); this.fire('orb', {}); } } }
    if (F.has('cannibal') && G.corpses.length) { const c = G.corpses.find((b) => b.t > .7 && b.fade === undefined && Math.hypot(b.x - h.x, b.z - h.z) < 1.1); if (c) { G.burstCorpse(c); G.mend(h, h.hpMax * .02, true, 'drink'); this.rush_(null, 'dmg', 4, 10, 15); } }
  }
  /** Once a second. */
  beats(fight) {
    const h = this.h, G = h.G, F = this.F; if (F.has('pyre')) { h.hp = Math.max(1, h.hp - h.hpMax * .03); const v = this.basic(.55) * h.hpMax / (h.C.life * 1.35 * h.o.tough); G.fx.m.add({ type: M.ring, x: h.x, z: h.z, r: 3.4, c: [2.4, .7, .1], life: .9 }); for (const u of this.near(3.4)) this.strike(u, v, 'fire', { dot: true }); G.vfx.p.burst(h.x, .3, h.z, { n: 9, r: .5, vy: [1, 3], v: .3, s: [.15, .3], s1: .04, c: [2.6, .7, .1], life: [.3, .7], t: [21, 22, 23, 24] }); }
    if (F.has('aura')) for (const id of h.save.slots) { const k = SKILLS[id]; if (k?.kind === 'buff' && !k.m.transform && !Object.values(h.blessings).some((b) => b.k?.id === k.id && b.t > 1.5)) { const q = tune(h.o, k), L = h.rank(k); G.caster.buff(h, q, L, G.power(h, q, L)); const H = lookOf(k); if (H) { /* its look comes with the first use */ } } } if (!fight) this.run = 0;
  }
  /** The next hit lets the storm out. */
  storm(u) { if (!this.F.has('vessel') || this.walked < 8) return; this.walked = 0; const h = this.h, G = h.G, v = this.basic(1.5); let a = [u.x, 1, u.z]; this.strike(u, v, 'light'); for (const q of G.around(h, u.x, u.z, 5).slice(0, 8)) { if (q === u) continue; const b = [q.x, 1, q.z]; G.vfx.bolt(a, b, 'light', 1, .25); this.strike(q, v, 'light', {}, q.x - u.x, q.z - u.z); a = b; } G.sound('zap', u.x, u.z, .8); }
}
export { EATEN };
