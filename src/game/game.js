// The run of play: an area, who is in it, time, blows and what they do, deaths, and the way through. Everything else asks this for what it needs.
import { impact } from '../skills/aftershock.js';
import { soon } from '../core/heart.js';
import * as THREE from 'three';
import { Body, Wardrobe, ASSETS, REG, cutGeo } from './body.js';
import { Gibs } from './gibs.js';
import { afflictions } from './afflictions.js';
import { Vfx } from './vfx.js';
import { Caster, MISSILE_MODELS } from './cast.js';
import { openBook, greatOf } from '../skills/books.js';
import { release, contact } from '../skills/accents.js';
import { Show } from '../skills/kit.js';
import { harvest } from '../data/reagents.js';
import { Loot } from './loot.js';
import { Foe, Ally } from './unit.js';
import { Hero, newSave } from './hero.js';
import { Mind } from './auto.js';
import { NEEDS } from './signatures.js';
import { FOES, MARKS, MINIONS } from '../data/foes.js';
import { groundOf, PLATED } from '../audio/ground.js';
import { EL } from '../data/elements.js';
import { CLASS_SKILLS, SKILLS } from '../data/skills.js';
import { KIT_HANDS } from '../data/hands.js';
import { CREATURES } from '../anim/creatures.js';
import { generate, U } from '../world/gen.js';
import { layTown } from '../world/town.js';
import { Town } from '../live/folk.js';
import { layTrain } from '../world/train.js';
import { Train } from '../live/train.js';
import { laySiege } from '../world/siege.js';
import { Siege } from '../live/siege.js';
import { layShip } from '../world/skyship.js';
import { Flight } from '../live/skyship.js';
import { muster, roll } from '../live/pirates.js';
import { enlist, called } from '../live/company.js';
import { Briars } from '../live/vale.js';
import { Wilds } from '../live/wilds.js';
import { passing, hollow } from './trade.js';
import { buildArea } from '../world/build.js';
import { fieldKit } from '../quest/great/field.js';
import { turned } from './turns.js';
import { MOODS, PALE, LEVEL } from '../world/moods.js';
import { bring, visit } from '../lands/bring.js';
import { Laws } from './laws.js';
import { mark as traitOf, woke, drive } from './traits.js';
import { BOSS } from '../data/nights.js';
import { DUEL, MANA, horde, guardOf, xpUnit, night, short } from '../data/scale.js';
import { worth } from '../data/items.js';
import { PLACES, placeOf, baseOf, fallen } from '../data/places.js';
import { Weather } from '../render/weather.js';
import { propsOf } from './strikes.js'; import { ahead } from './ahead.js';
import { modelMaterial } from '../render/surface.js';
import { SPLAT } from '../render/gore.js';
import { GPU } from '../render/gpu.js';
import { T, M, B } from '../render/fx.js';
import { rng, clamp } from '../core/math.js';
import { RARITY } from '../data/items.js';
import { Vigil } from '../live/vigil.js';
import { TWICE, FEEDS } from '../live/madness.js';
import { Wreck } from '../live/wreck.js';
import { Quests } from '../quest/quests.js'; import { Waysides } from '../quest/wayside.js'; import { Grateful, fieldOf } from '../quest/grateful.js';

const GOLDLINE = [1, .78, .28];

const rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], V = THREE.Vector3;
const HURTBONE = ['chest', 'chest', 'spine', 'head', 'armL', 'armR', 'hips', 'thighL', 'thighR'];

/** Numbers in the air: no more than this many at once, and what hits one body within this many seconds is one number. Sizes: 14 a blow, 22 a critical one, 26 whatever takes half a life. */
const NUMBERS = 18, MERGE = .35;
export class Game {
  constructor(stage, audio, hud, base = '') {
    ASSETS.base = base; ASSETS.tex = stage.Q.tex; this.base = base; this.stage = stage; this.audio = audio; this.hud = hud; this.fx = stage.fx; this.fx.p.attach = p => afflictions(this, p); this.wardrobe = new Wardrobe(stage); this.vfx = new Vfx(this); this.caster = new Caster(this); this.loot = new Loot(this); this.vigil = new Vigil(this); this.mind = new Mind(this); this.wreck = new Wreck(this); this.gibs = new Gibs(this, stage.Q.name === 'high' ? 110 : stage.Q.name === 'mid' ? 56 : 32); this.va = new V(); this.vb = new V(); this.vo = { x: 0, z: 0 }; this.input = { mx: 0, mz: 0, to: null, cast: null, fire: false, aim: null }; this.t = 0; this.rnd = rng(Date.now() % 1e9); this.props = {}; this.borrowed = new Set(); this.reset();
  }
  reset() { this.calledAt = -9; this.foes = []; this.allies = []; this.corpses = []; this.jobs = []; this.dangers = []; this.floats = []; this.stop = 0; this.slo = 0; this.streak = 0; this.streakT = 0; this.boss = null; this.guardianLoad = null; this.portal = null; this.over = false; this.live = false; this.grudge = null; }
  // ------------------------------------------------------------------------------------------- time
  /** Whoever the player wants a line round this frame (render/outline.js). */
  outlines(o) {
    const h = this.hero, W = o.want;
    if (!h?.body || (this.pose && this.hud?.what !== 'shop')) return;
    if (W.characters) this.figures(o);
    if (W.vermin && this.vigil.ready) this.vigil.outlines(o);
    if (W.breaks) this.wreck?.rims.outlines(o);
    if (W.loot) for (const l of this.loot.all) if (l.g && Math.abs(l.x - h.x) < 17 && Math.abs(l.z - h.z) < 17) { const q = RARITY[l.it.q || 0]; o.add('loot', l.g, l.it.gold ? GOLDLINE : (q.line ||= q.c.map((v) => v / Math.max(...q.c)))); }
  }
  /** Everybody who stands in the picture, one by one: o.body(kind, body). For the lines and for the shade behind them (render/pools.js). */
  figures(o) {
    const h = this.hero;
    if (!h?.body || (this.pose && this.hud?.what !== 'shop')) return;
    // The wardrobe already culls bodies against the camera. Distance from the hero and aggro can both exclude visible enemies.
    if (!h.dead) o.body('me', h.body);
    for (const mate of this.party?.others() || []) if (!mate.dead) o.body('mates', mate.body);
    for (const a of this.allies) if (!a.dead && !a.gone) o.body(a.team === 1 ? 'foes' : 'pets', a.body);
    for (const f of this.foes) if (!f.dead) {
      const kind = f.team === 0 ? 'pets' : f.champion || f.F.boss ? 'elites' : 'foes';
      o.body(kind, f.body);
      if (f.jock) o.body(kind, f.jock);
    }
    // Before a guardian rises it can have a separate model. The Grateful use one body for many hit targets.
    o.body('elites', this.lair?.sleeper);
    o.body('elites', this.briars?.body);
    o.body('elites', this.altar?.body);
    if (this.lord?.mode === 'walk' || this.lord?.mode === 'fight') for (const b of this.lord.bodies) if (!b.gone) o.body('elites', b);
    if (this.siege?.boss && !this.siege.boss.dead) {
      if (!this.siege.inner?.off) o.body('elites', this.siege.inner);
      if (!this.siege.shell?.gone) o.body('elites', this.siege.shell?.b);
    }
    if (this.town) for (const p of this.town.all) o.body('folk', p.body);
    if (this.quests) for (const p of this.quests.people.values()) if (!p.gone && !p.hidden) o.body('folk', p.body);
    if (this.wayside) for (const w of this.wayside.all) for (const p of w.souls) if (!p.gone && !p.o.kind) o.body('folk', p.body);
    if (this.siege) for (const p of this.siege.peopleOn) o.body('folk', p.b);
    if (this.throne?.hold9) for (const p of this.throne.hold9) o.body('folk', p?.b);
    if (this.throne?.on9) {
      o.body('folk', this.throne.on9.vane);
      o.body('folk', this.throne.on9.lis);
    }
    o.body('folk', this.ship?.guest?.b);
  }
  after(sec, fn) { if (sec <= 0) fn(); else this.jobs.push({ t: 0, dur: sec, done: fn }); }
  during(sec, fn, done) { this.jobs.push({ t: 0, dur: sec, fn, done }); }
  every(sec, step, fn, done) { let e = step; this.during(sec, (dt) => { e += dt; while (e >= step) { e -= step; fn(); } }, done); }
  /** A critical blow holds the picture for the blink of an eye, but never like a stutter: once in .35 s, however many it meets. */
  bite() { const t = performance.now(); if (t - (this.bitten || 0) < 350) return; this.bitten = t; this.hitstop(.03); }
  hitstop(s) { this.stop = Math.max(this.stop, s); } slowmo(k, s) { this.slo = s; this.sloK = k; }
  work(dt) { const J = this.jobs; let n = 0; const len = J.length; for (let i = 0; i < len; i++) { const j = J[i]; j.t += dt; if (j.fn) j.fn(dt, Math.min(j.t, j.dur)); if (j.t >= j.dur) { j.done?.(); if (this.jobs !== J) return; } else J[n++] = j; } J.splice(n, len - n); }
  // ------------------------------------------------------------------------------------------- places
  floorAt(x, z) { const A = this.A; return A.ground ? A.ground(x, z) : A.floor(Math.floor(x / U), Math.floor(z / U)); }
  solidAt(x, z) { const i = this.nav.i(x, z); return i < 0 ? false : this.solid[i] === 1; }
  shell(A) {                                                                  // what stops a missile: tall walls and stout things, not the low edge over the drop
    const n = this.nav, S = this.solid = new Uint8Array(n.w * n.h); for (let z = 0; z < n.h; z++) for (let x = 0; x < n.w; x++) { const i = z * n.w + x; if (n.g[i]) continue; const X = (x + .5) / 2, Z = (z + .5) / 2, a = Math.floor(X / U), b = Math.floor(Z / U), fx = X - a * U, fz = Z - b * U; if (!A.floor(a, b)) { if (A.floor(a + 1, b) || A.floor(a, b + 1)) S[i] = 1; continue; } if ((!A.floor(a - 1, b) && fx < .7) || (!A.floor(a, b - 1) && fz < .7)) S[i] = 1; } for (const p of A.props) if (p.solid > .6) for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) { const X = p.x + q * .4, Z = p.z + r * .4; if (Math.hypot(X - p.x, Z - p.z) < p.solid * .9) { const i = n.i(X, Z); if (i >= 0) S[i] = 1; } }
  }
  enemies(c) { return c && c.team === 0 ? this.foes : c && c.team === 1 ? this.friends : this.both; }
  hitable(u) { return !u.dead && !(u.meek && this.hero.save.auto && !(this.hero.manual > 0)) && !(u.born > 0 && !u.hero) && !u.fixed; }
  circle(c, x, z, r, fn) { for (const u of this.enemies(c).slice()) if (this.hitable(u) && Math.hypot(u.x - x, u.z - z) < r + u.r) fn(u); if (this.breaks(c)) for (const p of this.brittle) if (!p.gone && Math.hypot(p.x - x, p.z - z) < r + .4) this.smash(p, c, x, z); }
  /** Whose blows break things: ours, those of nobody (powder, falling stones), and of the others the heavy ones. */
  breaks(c) { return !c || c.team === 0 || !!(c.F?.heavy || c.F?.boss); }
  arc(c, x, z, yaw, r, deg, fn) { const h = deg * Math.PI / 360, ok = (X, Z, R) => { const dx = X - x, dz = Z - z, d = Math.hypot(dx, dz); if (d > r + R) return false; if (deg >= 340 || d < R + .3) return true; const a = Math.atan2(dx, dz) - yaw; return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < h + Math.asin(Math.min(1, R / d)); }; for (const u of this.enemies(c).slice()) if (this.hitable(u) && ok(u.x, u.z, u.r)) fn(u); if (this.breaks(c)) for (const p of this.brittle) if (!p.gone && ok(p.x, p.z, .4)) this.smash(p, c, x, z); }
  line(c, x0, z0, x1, z1, w, fn) { const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz || 1; for (const u of this.enemies(c).slice()) { if (!this.hitable(u)) continue; const t = clamp(((u.x - x0) * dx + (u.z - z0) * dz) / l2); if (Math.hypot(u.x - x0 - dx * t, u.z - z0 - dz * t) < w + u.r) fn(u); } if (this.breaks(c)) for (const p of this.brittle) if (!p.gone) { const t = clamp(((p.x - x0) * dx + (p.z - z0) * dz) / l2); if (Math.hypot(p.x - x0 - dx * t, p.z - z0 - dz * t) < w + .4) this.smash(p, c, p.x - dx, p.z - dz); } }
  around(c, x, z, r) { const L = []; for (const u of this.enemies(c)) if (this.hitable(u)) { const d = Math.hypot(u.x - x, u.z - z) - u.r; if (d < r) L.push([d, u]); } return L.sort((a, b) => a[0] - b[0]).map((o) => o[1]); }
  nearest(c, x, z, r, skip) { let b = null, m = r; for (const u of this.enemies(c)) { if (!this.hitable(u) || skip?.has(u) || (u.asleep && u.F?.sly && c?.hero)) continue; const d = Math.hypot(u.x - x, u.z - z) - u.r; if (d < m) { m = d; b = u; } } return b; }
  toughest(c, r) { let b = null, m = 0; for (const u of this.around(c, c.x, c.z, r)) if (u.hp > m) { m = u.hp; b = u; } return b; }
  crowd(c, r) { let b = null, m = -1; for (const u of this.around(c, c.x, c.z, r)) { const n = this.around(c, u.x, u.z, 4).reduce((a, v) => a + (v.champion || v.F.boss ? 4 : 1), 0); if (n > m) { m = n; b = u; } } return b; }
  preyOf(f) { const S = (this.siege || this.ship)?.prey(f); if (S) return S; let b = this.hero.dead ? null : this.hero, m = b ? f.dist(b) : 99; for (const p of this.party?.others() || []) if (!p.dead && f.dist(p)<m) { m=f.dist(p); b=p; } for (const a of this.allies) { if (a.way === 'none' || a.alt > 0) continue; const d = f.dist(a) - (a.way === 'taunt' ? 5 : -1.5); if (d < m) { m = d; b = a; } } return b; }
  warn(o) { this.party?.warn(o); const s = Math.sin(o.yaw || 0), c = Math.cos(o.yaw || 0); this.dangers.push({ x: o.x, z: o.z, r: (o.r || o.l) + .2, left: o.life, s, c, line: o.type === M.line ? o : null, cone: o.type === M.cone ? o : null, hole: o.hole }); return this.fx.m.add(o); }
  warnFriend(x, z, r, el, t) { this.fx.m.add({ type: M.circle, x, z, r, c: EL[el].c, a: .9, life: t }); }
  /** The common sort takes turns: no more than three (one more round a hero who fights with the hands, one more on the later Nights) are in the middle of a blow at the hero at one time, so a crowd is a rhythm and not a wall of noise. */
  turn(f) { let n = 0; for (const u of this.foes) if (u !== f && !u.dead && !u.champion && !u.F.boss && u.busy > 0 && u.act && u.act.range[1] < 2.6 && u.tgt === this.hero) n++; return n < 3 + (this.hero.near ? 1 : 0) + (this.night?.n > 6 ? 1 : 0); }
  /** What is about to land on this spot, in its true shape: a charge is a narrow lane and a breath is a wedge, not a circle round either. */
  danger(x, z, pad) { let b = null; for (const d of this.dangers) if ((!b || d.left < b.left) && this.under(d, x, z, pad)) b = d; return b; }
  under(d, x, z, pad) { const X = x - d.x, Z = z - d.z, l = Math.hypot(X, Z); if (l > d.r + pad || l < (d.hole || 0) - pad) return false; if (d.line) return Math.abs(X * d.s + Z * d.c) < d.line.l + pad && Math.abs(X * d.c - Z * d.s) < d.line.w + pad; if (d.cone) return l < .8 + pad || (X * d.s + Z * d.c) / l > .74; return true; }
  bloodNear(x, z, r) { let n = 0; for (const s of this.spills) if (Math.hypot(s.x - x, s.z - z) < r) { n++; s.k -= .4; } this.spills = this.spills.filter((s) => s.k > 0); return n; }
  // ------------------------------------------------------------------------------------------- blows
  power(c, k, L) { const K = { c, el: c.hero && c.pow.F.has('onefire') ? 'fire' : c.hero && c.pow.F.has('onecold') ? 'cold' : k.el, d: c.hero ? c.hit(k, L) : [c.dmg, c.dmg], crit: c.crit || 5, critD: c.critD || 50, m: k.m, k }; if (c.form) K.d = K.d.map((v) => v * 1.7); return K; }
  /** Against a guardian: whoever stands in its shadow strikes half as hard again, and it hardens against a skill that lands on it again and again. Blows that cost nothing are not of that kind. */
  duel(u, H) {
    const h = H.c?.hero ? H.c : this.hero, k = H.k, near = H.c === h && !H.by && !H.dot && h.dist(u) - h.r - u.r < 2.3 ? 1.5 : 1, id = k?.id || (H.dot || H.proc ? null : 'sig'); if (!id || k?.m?.free || k?.m?.chant) return near; const o = ((u.hard ||= {})[id] ||= { n: 0, t: this.t }); o.n = Math.max(0, o.n - (this.t - o.t) * 1.6) + 1; o.t = this.t; return near / (1 + .13 * Math.max(0, o.n - (id === 'sig' ? 1.5 : 4)));
  }
  /** A hero who was struck a moment ago takes the next blow of the same moment less badly: ten small blows in one instant must not do what one great one may. */
  hurt(u, H, dx = 0, dz = 0) {
    if (this.party?.guest || H.c?.retired) return 0;
    const source = H.c?.hero ? H.c : H.c?.owner?.hero ? H.c.owner : this.hero;
    if (u.dead || u.safe > 0 || (u.born > 0 && !u.hero)) return 0; const c = H.c, m = H.m || {}, l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const own = c?.team === 0 && !u.hero && !u.ally ? source.pow.against(u, H) : null; let d = rnd(H.d[0], H.d[1]), crit = Math.random() * 100 < (H.crit || 0) + (H.crit > 0 ? (own?.crit || 0) + (u.hexes.mark ? 15 : 0) : 0); if (own) d *= own.k; if (crit) d *= 1 + (H.critD + (own?.critD || 0)) / 100; if (c?.weak) d *= 1 - Math.min(.7, c.weak / 100); d *= 1 + (u.amp || 0) / 100; if (c?.team === 0 && !u.hero && !u.ally && source.mad > 0) d *= TWICE; if ((u.F?.boss || u.soul) && H.c?.team === 0) d *= this.duel(u, H) * (DUEL[source.cls || source.save.cls] || 1); const mine = c?.team === 0, s = u.scale, G9 = this.grudge?.till > this.t ? this.grudge.n : 0; if (G9) d *= u.hero ? 1 - .14 * G9 : mine ? 1 + .32 * G9 : 1;
    if (u.hero) {
      if (!H.dot && u.evade && Math.random() * 100 < u.evade) { this.float(u.x, 1.9, u.z, 'Slipped', '#bfe8c8', 13); this.sound('dodge', u.x, u.z, .4); this.fx.p.burst(u.x, 1, u.z, { n: 6, v: [.3, 1], r: .3, s: [.2, .35], s1: .5, c: [.10, .10, .12], a: .35, life: .4, t: [1, 2, 3], add: 0, d: 2 }); u.pow.fire('evade', { u: c, el: H.el }); return 0; }
      if (!H.dot && Math.random() * 100 < u.block) { this.sound('block', u.x, u.z, .7); this.vfx.impact(u.x + Math.sin(u.yaw) * .4, 1.2, u.z + Math.cos(u.yaw) * .4, 'phys', -dx, -dz, 1.2); if (u.busy <= 0) u.body.rig.play(u.body.rig.clips.guard3 && Math.random() < .5 ? 'guard3' : 'guard', { fade: .04, speed: 1.4 }); this.float(u.x, 1.9, u.z, 'Block', '#d8e4ff', 13); u.pow.fire('block', { u: c, el: 'phys' }); return 0; }
      d *= 1 - guardOf(u.armor, c?.lvl || u.lvl); { const T = this.t - (u.soreAt || 0); u.sore = Math.max(0, (u.sore || 0) - T * u.hpMax * .3); u.soreAt = this.t; d /= 1 + u.sore / (u.hpMax * (c?.F?.boss ? 1.1 : u.near ? .8 : .5)); u.sore += d; } if (H.el !== 'phys') d *= 1 - u.res / 100; d *= u.reduce; if (u.thorns && c && !c.dead && c !== u && !H.dot) { if (u.pow.F.has('mirror')) u.pow.spikes({}, 100); else this.hurt(c, { c: u, el: 'phys', d: [u.thorns, u.thorns], m: {}, quiet: true, dot: true, proc: true }, 0, 0); if (u.dead) return 0; } const felt = d; d = u.pow.soak(d); if (!H.dot) { u.pained = 0; u.pow.fire('hurt', { u: c, el: H.el, d: felt }); } if (d < .5) { this.number(u, felt, false, 'arcane', false); u.fought = 0; return felt; }
    } else if (u.ally) d *= .55;
    if (mine && u.asleep) u.wake(); if (u.meek) for (const f of u.meek.L) f.meek = null; d = Math.max(1, d); if (H.crownfire) this.audio?.field?.effect('night/crownfire', 'burst', u); if (!H.dot && H.cue) this.audio?.field?.beat(H.cue, 'hit', u); const was = u.hp; u.hp -= d; if (u.hp <= 0 && this.quests?.spares(u)) return d; if (mine && u.team === 1) { if (u.F.boss) this.vigil.parry.harm(u, d / u.hpMax); else if (u.champion && u.hp > 0 && u.hp < u.hpMax * .15 && !u.brink) this.vigil.brink.low(u); } if (u.hero) { if (was > u.hpMax / 3 && u.hp <= u.hpMax / 3) u.pow.fire('low', {}); if (u.hp <= 0 && u.pow.second()) return d; if (u.hp > 0) this.speaker?.wound(d / u.hpMax, u.hp / (u.hpMax * (u.pow.F.has('halfcap') ? .5 : 1)), H.dot); } else if (own?.exec && u.hp > 0 && !u.F?.boss && !u.spared && u.hp < u.hpMax * own.exec * (u.champion ? .5 : 1)) { u.hp = 0; H = { ...H, big: true }; } const frac = d / u.hpMax, y = u.body.height * rnd(.45, .8) * s, X = u.x - dx * u.r * .5, Z = u.z - dz * u.r * .5;
    if (!H.quiet) { if (H.s && !H.dot) contact(H.s, X, y, Z, dx, dz); const k = H.dot ? .5 : crit ? 1.5 : 1, look = H.s?.m; if (look?.hit) { const q = H.s, w = this.t + (H.dot ? .12 : .04); if (!(q.quietTill > this.t)) { q.quietTill = w; look.hit(q, u, { x: X, y, z: Z, dx, dz, k, dot: !!H.dot }); } } else this.vfx.impact(X, y, Z, H.el, dx, dz, k * (H.spray && Math.random() < .5 ? .5 : 1)); if (!H.dot || Math.random() < .35) this.vfx.bleed(X, y, Z, dx, dz, (.5 + Math.min(1.6, frac * 3)) * u.blood * k); u.body.flash(EL[H.el].c.map((v) => .4 + v * .35), H.dot ? .2 : crit ? .7 : .45); if (!H.dot && look?.snd?.hit) H.s.say(look.snd.hit, u.x, u.z, crit ? 1.2 : .8); else if (!H.dot && !H.cue?.hit) { this.sound(H.el === 'phys' || H.el === 'blood' ? 'hit' : EL[H.el].snd + '_hit', u.x, u.z, crit ? .8 : .5); } }
    if (!H.dot && !H.quiet && u.team === 1 && u.hp > 0) { if (mine && crit) { this.sound('crit', u.x, u.z, .4); if (own && !H.proc) this.bite(); } if (crit || Math.random() < .2) this.voice(u, 'hurt'); }
    if (!u.hero) u.body.u.uBlood.value = Math.min(.95, u.body.u.uBlood.value + frac * .55); else if (!u.shown) u.body.stain(frac * .3); if (!H.dot && !u.shown && frac > .1 && Math.random() < .55) u.body.wound(pick(HURTBONE), dx, dz, rnd(.05, .09) * u.body.height * (.6 + Math.min(1, frac * 1.5)), u.blood);
    if (u.body.rig) { const w = u.F?.heavy || u.F?.boss ? .15 : 1; if (!H.dot) u.body.rig.kick(dx, dz, (4 + Math.min(18, frac * 40)) * w * (u.hero ? .5 : 1)); if (!H.dot && !u.F?.boss && u.busy <= 0 && !(u.whirl > 0) && (frac > .16 || Math.random() < .25) && u.ice <= 0 && (!u.hero || frac > .12)) { this.wince(u, dx, dz, frac); if (!u.hero && !u.F?.heavy) u.busy = .22; } }
    if (H.knock && !H.dot) this.shove(u, dx, dz, H.knock * (u.F?.heavy ? .25 : 1)); if (u.hero) { this.stage.hurt = Math.min(.42, this.stage.hurt + frac * 1.1); if (frac > .08) this.stage.quake(.16 + frac, u.x, u.z); if (!H.dot) { this.quests?.struck(frac); this.wayside?.struck(frac); } u.fought = 0; } this.number(u, d, crit, H.el, mine);
    if (mine && !H.quiet) { const h = source; if (h.leech || own?.leech || m.leech || u.hexes.leech || h.form) this.mend(h, d * (h.leech + (own?.leech || 0) + (m.leech === true ? .08 : m.leech ? m.leech / 100 : 0) + (u.hexes.leech ? .05 : 0) + (h.form ? .06 : 0)) * (H.dot ? .4 : 1), true, 'leech'); h.fought = 0; h.S.hit?.(h, u, H); if (!H.dot || Math.random() < .12) { const n = +(/^hit(\d*)$/.exec(h.S.per)?.[1] || 1); if (/^hit/.test(h.S.per)) { h.sig.h = (h.sig.h || 0) + 1; if (h.sig.h >= n) { h.sig.h = 0; h.charge(1); } } } }
    if (u.hero && !H.dot && d > 0) this.vigil.madness.add(u, FEEDS.struck);
    if (own && !H.proc && !H.dot) { if (source.unfed && H.k && H.k.id === source.basicK()?.id) { source.unfed = false; source.mp = Math.min(source.mpMax, source.mp + source.mpMax * (MANA.blow[source.cls] || MANA.hit)); if (H.k.mod?.turn) turned(this, source, u, H, dx, dz); } /* a plain blow that lands gives mana back, once a blow however many it meets */ const w = source.pow, K = { u, k: H.k, el: H.el, d }; w.storm(u); if (H.by) w.fire('allyhit', K); else { w.fire('hit', K); if (crit) w.fire('crit', K); this.vigil.madness.hit(source, K); } if (u.dead) return d; }
    if (u.hp > 0) { const e = H.d[1] * (own ? source.o.ail * (1 + (source.o.t.dot || 0) / (100 + source.o.inc)) : 1); if (m.burn) this.dot(u, c, 'fire', e * .55, 2.6); if (m.poison) this.dot(u, c, 'poison', e * .7, 4); if (m.bleed) { this.dot(u, c, 'blood', e * .6, 3); if (!H.dot) this.sound('bleed', u.x, u.z, .3); } if (m.slow || H.el === 'cold') { this.afflict(u, 'slow', m.slow > 1 ? m.slow : 35, 1.8); u.chilled = u.cold = H.el === 'cold'; } if (m.freeze && !u.hero && Math.random() < .5) { u.ice = Math.max(u.ice, (u.F?.boss ? .5 : 1.7) * (own ? source.o.hold : 1)); if (own) source.pow.fire('hold', { u, k: H.k, el: H.el, d }); } if (m.stun && !H.dot && Math.random() < .45) this.afflict(u, 'stun', 100, m.stun === true ? 1.4 : m.stun * 1.4); if (u.hexes.doom && u.hp < u.hpMax * .2 && !u.F?.boss) this.kill(u, { ...H, big: true }, dx, dz, 1); } else this.kill(u, { ...H, crit, done: d }, dx, dz, -u.hp / u.hpMax); if (c && c.hexes?.thorns && !H.dot) this.hurt(c, { c: source, el: 'phys', d: [d * .6, d * .6], m: {}, quiet: true, dot: true }, 0, 0); return d;
  }
  /** A body flinches away from where the blow came from. */
  wince(u, dx, dz, frac = .2) { const R = u.body.rig, f = Math.atan2(dx, dz) - u.yaw, c = Math.cos(f), n = c > .5 ? 'hurtB' : Math.abs(c) < .5 ? (Math.sin(f) > 0 ? 'hurtR' : 'hurtL') : 'hurt'; R.play((R.clips[n] && n !== 'hurt' && n) || R.one('hurt') || 'hurt', { fade: .05, speed: frac > .3 ? .95 : 1.25 }); }
  dot(u, c, el, v, t) { const o = u.dots.find((q) => q.el === el); if (o) { o.t = Math.max(o.t, t); o.v = c?.hero && c.pow.F.has('stackdots') ? Math.min(8 * Math.max(v / t, o.v0 || 0), o.v + v / t) : Math.max(o.v, v / t); } else if (u.dots.length < 4) u.dots.push({ c, el, v: v / t, v0: v / t, t, e: 0 }); }
  mend(u, v, quiet, from) { if (u.dead || v <= 0) return; let top = u.hpMax; if (u.hero) { const F = u.pow.F; if (F.has('onlysteal') && from !== 'leech' && from !== 'drink') return; if (F.has('halfcap')) top *= .5; } u.hp = Math.max(u.hp, Math.min(top, u.hp + v)); if (!quiet && u.hero && v > u.hpMax * .02) this.float(u.x, 2, u.z, '+' + Math.round(v), '#7cf08a', 14); }
  shove(u, dx, dz, k) { if (u.F?.boss || u.fixed) return; const l = Math.hypot(dx, dz) || 1, h = u.F?.heavy ? .4 : u.hero ? .6 : 1, p = u.push ||= { x: 0, z: 0 }; p.x = clamp(p.x + dx / l * k * h * 1.5, -14, 14); p.z = clamp(p.z + dz / l * k * h * 1.5, -14, 14); }
  afflict(u, q, a, d, H) { const boss = u.F?.boss, mine = !u.hero && !u.ally; if (mine) d *= this.hero.o.hold; if (q === 'slow') { u.chilled = H?.el === 'cold'; u.slow = Math.min(.75, Math.max(u.slow, a / 100 * (boss ? .4 : 1))); u.slowT = Math.max(u.slowT, Math.min(d, 5)); return; } if (q === 'stun') { if (!boss || Math.random() < .3) { u.stun = Math.max(u.stun, Math.min(2.4, d) * (boss ? .4 : u.hero ? .5 : 1)); this.sound('stun', u.x, u.z, .35); if (!u.fuse) u.busy = Math.min(u.busy, .1); if (u.hero) u.stunUntil = this.t + u.stun; if (mine) this.hero.pow.fire('hold', { u, el: H?.el }); } return; } if (q === 'fear') { if (!boss) u.fear = Math.max(u.fear, Math.min(3, d * .6)); return; } if (q === 'decay') { this.dot(u, H?.c, 'poison', (H?.d[1] || 5) * 1.6, Math.min(8, d)); return; } u.hexes[q] = { a, t: d }; if (q === 'amp' || q === 'mark') u.amp = Math.max(u.amp, a); if (q === 'weaken') u.weak = a; }
  number(u, d, crit, el, mine) { const k = 'n' + (crit ? 1 : 0), o = u[k]; if (o && o.t < (this.grand && !u.hero ? .5 : MERGE) && o.on) { o.v += d; o.text = short(o.v); o.hw = o.text.length * o.size * .32; o.pop = Math.max(o.pop, .5); if (mine && o.size < 26 && o.v > u.hpMax * .5) o.size = 26; return; } this.thin(); u[k] = this.float(u.x + rnd(-.25, .25), u.body.height * u.scale + .15, u.z + rnd(-.25, .25), short(d), mine ? (crit ? '#ffe27a' : EL[el].css) : '#ff5a4a', mine ? (d > u.hpMax * .5 ? 26 : crit ? 22 : 14) : d > u.hpMax * .1 ? 22 : 14); u[k].v = d; if (this.grand && !u.hero) { const s = this.beside = -(this.beside || 1); u[k].side = s * rnd(74, 104); } /* beside him, not over his face */ }
  /** At most NUMBERS of them stand in the air: the smallest and oldest goes first. */
  thin() { const L = this.floats.filter((o) => o.v !== undefined); for (let n = L.length - NUMBERS; n >= 0; n--) { let w = null; for (const o of L) if (o.on && (!w || o.size < w.size)) w = o; if (!w) return; w.on = false; this.floats.splice(this.floats.indexOf(w), 1); } }
  float(x, y, z, text, css, size = 15) { const o = { x, y, z, text, css, size, t: 0, on: true, pop: 1, dx: rnd(-14, 14) }; if (this.floats.length > 60) this.floats.shift().on = false; this.floats.push(o); return o; }
  // ------------------------------------------------------------------------------------------- deaths
  kill(u, H, dx, dz, over = 0) {
    if (this.party?.guest) return; if (u.controls) return this.party.down(u); if (u.spared && this.quests?.spares(u)) return; if (u.dead) return; if (u.hero) { if (u.pow.second()) return; if (this.vigil.ready && H !== this.vigil.beatOf.last) { this.vigil.beatOf.last = H; if (this.vigil.beatOf.save(u)) return; } this.vigil.nemesis.slain(H.c); this.slayer = H.c && H.c !== u ? H.c.name || H.c.F?.name : null; } if (u.F?.boss && (this.wild?.refuses?.(u) || this.laws?.refuses(u))) return; u.dead = true; u.hp = 0; u.was = u.dots.slice(); if (u.hero) return this.fallen(dx, dz); if (u.ally) return this.dismiss(u, true); const F = u.F, b = u.body, h = this.hero, el = H.el, x = u.x, z = u.z, y = b.height * .55 * u.scale; if (u.trails) for (const t of u.trails) t.t.open = false; if (u.lamp) this.stage.lights.remove(u.lamp); u.last(); this.foes.splice(this.foes.indexOf(u), 1); this.spills.push({ x, z, k: 1 }); if (this.spills.length > 60) this.spills.shift();
    // Once per confirmed death. The Throne's last form suppresses ordinary
    // loot, while some guardians also have a second drop on their death clip.
    const drop = harvest(u, this.place.id, this.night?.n);
    if (drop) this.loot.material(drop.id, drop.n, x, z);
    b.u.uFlash.value.w = 0; b.u.uTint.value.setRGB(0, 0, 0); const R = Math.random(), boom = H.big || over > .55 || (H.crit === true && R < .7) || u.kind === 'wicker_porter'; let way = F.boss ? 'boss' : u.ice > 0 || (el === 'cold' && R < .45) ? 'shatter' : boom ? 'gib' : el === 'fire' && R < .5 ? 'burn' : el === 'holy' && R < .4 ? 'light' : (el === 'shadow' || el === 'arcane') && R < .35 ? 'void' : (el === 'acid' || el === 'poison') && R < .45 ? 'melt' : R < .40 ? 'gib' : R < .86 ? 'maim' : 'fall'; const give = () => this.wardrobe.give(b), big = u.champion ? 1.5 : 1;
    if (way === 'gib' || way === 'shatter') { b.u.uBlood.value = Math.max(.8, b.u.uBlood.value); if (way === 'shatter') { b.u.uIce.value = 1; this.sound('shatter', x, z, .9); this.fx.p.burst(x, y, z, { n: 24, v: [2, 7], r: .4, s: [.05, .16], c: EL.cold.c, life: [.6, 1.3], t: T.ice, g: 12, land: 3, spin: 6 }); this.fx.p.burst(x, y, z, { n: 7, v: [.5, 2], s: [.3, .5], s1: 1.1, c: [.35, .45, .6], a: .4, life: .9, t: [1, 2, 3], add: .3, d: 2 }); } this.vfx.gore(x, y, z, dx, dz, (way === 'shatter' ? .55 : 1) * u.blood ** .5 * big); this.gibs.burst(b, dx, dz, rnd(.85, 1.25) * (1 + Math.min(.6, over * .4)), 255, give); this.gibs.meat(x, y, z, rnd(5, 9) * u.blood * big, dx, dz); this.sound('gib', x, z, .9); this.stage.quake(.12 * big, x, z); }
    else if (way === 'boss') this.bossDies(u); else {
      const c = { u, body: b, x, z, t: 0, way, el, r: u.r }; if (way === 'maim') { const head = Math.random() < .55, arm = !head || Math.random() < .3, mask = (head ? REG.head : 0) | (arm ? (Math.random() < .5 ? REG.armL : REG.armR) : 0) | (Math.random() < .12 ? REG.legL : 0); this.gibs.burst(b, dx, dz, .9, mask); this.gibs.meat(x, y, z, 3 * u.blood, dx, dz, .8); this.vfx.gore(x, y, z, dx, dz, .5 * u.blood ** .5); if (head) this.gibs.jet(b, 'neck', 1.9, 1, 1.1); if (arm) this.gibs.jet(b, mask & REG.armL ? 'armL' : 'armR', 1.5, .5, .8); this.sound('squelch', x, z, .8); } else { this.vfx.bleed(x, y, z, dx, dz, 2); this.stage.gore.splat(x, z, 1.6, 1.6, undefined, SPLAT.pool + (Math.random() * 3 | 0), .8); }
      const f = Math.atan2(dx, dz) - u.yaw, back = Math.cos(f) < -.3, front = Math.cos(f) > .3, n = back ? 'dieB' : front ? 'dieF' : 'dieS'; if (b.rig) { b.rig.layers.length = 0; b.rig.play(b.rig.one(n) || b.rig.one('dieB') || 'dieB', { fade: .06, hold: true, speed: rnd(.95, 1.25) }); } b.st.look = null; b.st.still = true; b.st.vx = b.st.vz = 0; c.push = { x: dx * 3.4, z: dz * 3.4 }; if (way !== 'maim' && way !== 'fall') { b.u.uEdge.value.setRGB(...EL[el].c); c.fade = way === 'light' ? .35 : .5; } this.corpses.push(c); if (this.corpses.length > (this.stage.Q.name === 'high' ? 14 : 7)) { const o = this.corpses.find((q) => !q.fade); if (o) o.fade = o.t; } }
    this.vigil.kill(u, H, way); this.quests?.kill(u, H); this.wayside?.kill(u, H); if (!F.boss && (u.champion || Math.random() < .5)) this.voice(u, 'die'); const xp = F.xp * (u.xpK || 1) * xpUnit(u.lvl) * (this.night?.xp || 1) * (u.champion ? 5 : 1) / (u.many || 1) ** .9; this.party?.reward(u,xp); h.gain(xp * (1 + Math.max(-.6, Math.min(.2, (u.lvl - h.lvl) * .05)))); h.save.kills++; h.mp = Math.min(h.mpMax, h.mp + h.mpMax * (u.F.boss ? MANA.guardian : u.champion ? MANA.marked : MANA.kill)); if (!this.striking) h.smite = Math.min(100, h.smite + (F.boss ? 20 : u.champion ? 7 : 2.3 / (u.many || 1) ** .6) * h.o.ult); if (h.S.per === 'kill') { h.charge(F.boss ? 6 : u.champion ? 3 : 1); h.S.kill?.(h, u, this); } if (!(F.boss && this.lair?.plain)) this.loot.from(u); if (H.c?.team === 0 || !H.c) h.pow.killed(u, H); this.streak++; this.streakT = 1.7; if (this.streak >= 8) this.hud?.streak(this.streak); if (u.champion) { this.slowmo(.45, .28); this.stage.punch = 1; }
  }
  bossDies(u) {
    const b = u.body, D = fallen(this.hero.save); D[this.place.id] = (D[this.place.id] || 0) + 1; this.vigil.emit('boss', { u, sec: this.t - (this.bossAt || 0) }); this.boss = null; this.over = true; this.quests?.fell(); this.after(5, () => { if (!this.party?.guest && !this.trial) ahead(this).catch((e) => console.warn('ahead', e)); }); this.slowmo(.3, 1.1); this.stage.punch = 1.4; this.voice(u, 'die'); this.audio?.music('after'); this.hud?.boss(null); this.fx.m.clear(); this.dangers.length = 0; for (const f of this.foes.slice()) this.after(rnd(.3, 1.6), () => this.kill(f, { el: 'blood', big: true, m: {} }, rnd(-1, 1), rnd(-1, 1), 2)); b.rig.layers.length = 0; b.rig.play('die', { hold: true, fade: .15 }); b.st.still = true; b.st.vx = b.st.vz = 0; const len = b.rig.clips.die?.dur || 3; this.gibs.jet(b, 'neck', len, 1.6, 2); this.gibs.jet(b, 'chest', len, 1.2, 2);
    this.during(len + .3, (dt) => { b.update(dt); if (Math.random() < dt * 6) { const p = b.at(pick(HURTBONE), this.va); this.vfx.gore(p.x, p.y, p.z, rnd(-1, 1), rnd(-1, 1), .7); this.gibs.meat(p.x, p.y, p.z, 4, rnd(-1, 1), rnd(-1, 1), 1.1); this.stage.quake(.5, u.x, u.z); this.sound('squelch', u.x, u.z, 1); } }, () => { const p = b.at('chest', this.va), x = p.x, y = p.y, z = p.z; this.vfx.gore(x, y, z, 0, .1, 2.2); this.vfx.gore(x, y, z, .1, 0, 2); this.vfx.boom(x, z, 5, 'blood', 2, y); this.gibs.meat(x, y, z, 40, 0, 0, 2.2); b.u.uBlood.value = .95; this.gibs.burst(b, 0, 0, 1.9, 255, () => this.wardrobe.give(b)); this.sound('gib', x, z, 1); this.stage.quake(1, x, z); this.hitstop(.12); this.loot.from(u); this.hero.save.best = Math.max(this.hero.save.best, this.depth + 1); this.after(this.siege ? 14 : this.ship ? 12.5 : 2.2, () => this.openPortal(u.x, u.z)); this.banner(this.place.still || 'The roof is quiet', '#ffd98a', 1.6); this.speaker?.say('guardian_kill', { after: 1.4 }); this.onClear?.(); });
  }
  burstCorpse(c) { const i = this.corpses.indexOf(c); if (i < 0) return; this.corpses.splice(i, 1); const b = c.body; this.vfx.gore(c.x, .4, c.z, 0, .01, 1); this.gibs.meat(c.x, .5, c.z, 7, 0, 0, 1.2); b.u.uGone.value = 0; this.gibs.burst(b, 0, 0, 1.1, 255, () => this.wardrobe.give(b)); this.sound('gib', c.x, c.z, .8); }
  dead(dt) {
    for (let i = this.corpses.length - 1; i >= 0; i--) { const c = this.corpses[i], b = c.body; c.t += dt; if (b.u?.uRimK) b.u.uRimK.value *= Math.exp(-2.2 * dt); /* the light that tells the living from the floor goes out of him (POP) */ if (c.push) { const o = b.st; this.nav.move(o, c.push.x * dt, c.push.z * dt); c.x = o.x; c.z = o.z; c.push.x *= Math.exp(-5 * dt); c.push.z *= Math.exp(-5 * dt); } const L = b.rig?.layers.at(-1); c.lain = L && L.t < L.c.dur - .02 ? 0 : (c.lain || 0) + dt; if (c.t < 2.6 || c.t < 7 && L && c.lain < 1.2) { b.update(dt); if (c.t > .45 && !c.pool) { c.pool = true; const p = b.at('chest', this.va); this.stage.gore.splat(p.x, p.z, 2 * c.u.scale, 2 * c.u.scale, undefined, SPLAT.pool + (Math.random() * 3 | 0), .95); this.sound('fall', c.x, c.z, .4); } } if (c.fade !== undefined && c.t > c.fade) { const u = b.u.uGone; u.value += dt * (c.way === 'maim' || c.way === 'fall' ? .5 : .62); const e = EL[c.el] || EL.blood; if (u.value < .9 && Math.random() < dt * 40) { const p = b.at(pick(HURTBONE), this.va); this.fx.p.one({ x: p.x + rnd(-.2, .2), y: p.y + rnd(-.1, .3), z: p.z + rnd(-.2, .2), vy: rnd(.5, 2), vx: rnd(-.3, .3), s: rnd(.03, .1), c: e.c, life: rnd(.5, 1.2), t: c.el === 'fire' ? T.ember : e.t, weak: true }); } if (u.value >= 1) { this.wardrobe.give(b); this.corpses.splice(i, 1); } } else if (c.t > 13 && c.fade === undefined) { c.fade = c.t; if (c.way === 'maim' || c.way === 'fall') b.u.uEdge.value.setRGB(.5, .02, .01); } }
  }
  /** Whoever dies again and again on one spot comes back angrier: every time a third more in every blow and a seventh less in every wound, for half a minute. */
  fallen(dx, dz) { this.audio?.hushLine?.(); this.audio?.field?.stop(); this.loot.cancel(); const h = this.hero, b = h.body, H = hollow(h.save), g = this.grudge || {}; this.grudge = { n: this.t - (g.at ?? -999) < 90 && Math.hypot(h.x - g.x, h.z - g.z) < 16 ? Math.min(5, g.n + 1) : 0, at: this.t, x: h.x, z: h.z, till: 0 }; H.fell = (H.fell || 0) + 1; this.endForm?.(); h.whirl = 0; h.spin = 0; for (const t of h.trails || []) t.t.open = false; b.rig.layers.length = 0; b.rig.play(b.rig.clips.die2 && Math.random() < .5 ? 'die2' : 'die', { hold: true, fade: .08 }); this.vfx.gore(h.x, 1.1, h.z, dx, dz, .9); this.slowmo(.3, 1); this.stage.quake(.7); if (this.speaker?.has('death')) { this.sound('gib', h.x, h.z, 1); this.sound('bell', h.x, h.z, .6); this.speaker.say('death'); } else this.sound('herodie', h.x, h.z, 1); this.hud?.died(this); this.after(4.2, () => this.revive()); }
  revive() { const h = this.hero; if (!h.dead) return; if (this.grudge?.n) this.grudge.till = this.t + 30; h.dead = false; h.hp = h.hpMax; h.mp = h.mpMax; h.safe = 3; h.dots.length = 0; h.stun = h.slow = h.busy = 0; h.body.rig.layers.length = 0; h.body.u.uBlood.value = .25; h.body.dries = true; for (const f of this.foes) if (!f.F.boss && f.dist(h) < 7) this.shove(f, f.x - h.x, f.z - h.z, 12); this.vfx.pillar(h.x, h.z, 2.6, h.C.el, 1.2); this.sound('resurrect', h.x, h.z, .8); this.hud?.died(null); this.speaker?.say('revived', { after: .4 }); h.save.flasks = Math.max(h.save.flasks, 2); if (this.boss) { this.boss.hp = Math.min(this.boss.hpMax, this.boss.hp + this.boss.hpMax * .08); } }
  dismiss(a, slain) { if (a.gone) return; a.gone = true; a.dead = true; if (slain) this.hero.pow.fire('allydie', { u: a, x: a.x, z: a.z, el: a.el, d: (a.H?.d?.[1] || 0) }); this.stage.lights.remove(a.lamp); const e = EL[a.el], b = a.body; this.vfx.p.burst(a.x, 1, a.z, { n: 12, r: .4, v: [.4, 2], s: [.08, .2], s1: .02, c: e.c, life: [.3, .8], t: e.t }); const i = this.allies.indexOf(a); if (i >= 0) this.allies.splice(i, 1); b.u.uEdge.value.setRGB(...e.c); const wait = slain ? 1.5 : .35; this.during(wait + .7, (dt, t) => { b.u.uGone.value = Math.max(0, (t - wait) / .7); }, () => this.wardrobe.give(b)); }
  ally(c, kind, x, z, H, o) { const [model] = MINIONS[kind], name = model === 'self' ? c.body.name : model; if (!this.wardrobe.has(name)) { this.wardrobe.fetch([name]).catch(() => {}); return null; } const same = this.allies.filter((a) => a.key === o.key); if (same.length >= o.max) this.dismiss(same[0]); if (this.allies.length >= (this.stage.Q.name === 'high' ? 14 : 8)) this.dismiss(this.allies[0]); const a = new Ally(this, c, kind, x, z, H, o); this.allies.push(a); return a; }
  // ------------------------------------------------------------------------------------------- great moments
  ultimate(h, U2, t) {
    const x = t.x, z = t.z, e = EL[U2.el]; this.slowmo(.35, .45); this.stage.punch = 1.2; const L = greatOf(h.cls), S = L ? new Show(this, h, null, L) : null; if (!L?.snd?.cast || !this.audio?.lib?.on) this.sound('ult', x, z, 1); if (S) { release(S, true); if (L.snd?.cast) S.say(L.snd.cast, x, z); L.mark?.(S, x, z, U2.r, .76); } else this.fx.m.add({ type: M.circle, x, z, r: U2.r, c: e.c, a: 1, life: 1.3 }); const l = this.stage.lights.add({ x, z, y: 4, c: e.l, p: 0, r: 16 }); this.during(1.6, (dt, q) => { l.p = (q < .75 ? q * 60 : 90 * (1.6 - q)) * (S ? .28 : 1); }, () => this.stage.lights.remove(l)); U2.go(h, this, x, z, S);
    this.after(.51, () => this.during(.25, (dt, q) => { this.stage.breath = Math.min(1, q / .18); }, () => { this.stage.breath = 0; }));      // the quarter of a second before it lands: the eye goes nearer and the colours hold their breath
    this.after(.76, () => { this.striking = true; let struck = 0; if (S) { if (L.snd?.land) S.say(L.snd.land, x, z); L.land?.(S, x, z, U2.r); impact(S, x, z, U2.r); } else this.vfx.boom(x, z, U2.r, U2.el, 2); this.stage.quake(1, x, z); this.hitstop(.1); this.stage.post.wave(x, 1, z, 1.2, .9, .8); const [a, b] = h.hit(h.basicK()); this.circle(h, x, z, U2.r, (u) => { struck++; const s = u.F.boss ? .10 : u.champion ? .4 : 1.1, v = Math.max((a + b) * 6, u.hpMax * s); this.hurt(u, { c: h, el: U2.el, d: [v, v * 1.15], crit: h.crit, critD: h.critD, m: { stun: true }, big: true, knock: 9, s: S }, u.x - x, u.z - z); }); this.striking = false; this.vigil.emit('ultend', struck); });
  }
  /** The Vampire lets out what waits beneath. */
  horror(h, sec, done) {
    const old = h.body, b = this.wardrobe.take('vampire_horror', CREATURES.vampire_horror, { lod: 0 }); Object.assign(b.st, old.st); this.vfx.gore(h.x, 1.1, h.z, 0, .01, 1.8); this.gibs.meat(h.x, 1, h.z, 14, 0, 0, 1.4); this.vfx.nova(h.x, h.z, 5, 'blood', 1.4); this.stage.quake(.9, h.x, h.z); this.slowmo(.35, .5); this.voiceName('roar', h.x, h.z, 1); old.root.visible = false; h.skin = old; h.body = b; h.scale = 1; h.busy = .8; h.safe = 1; b.rig.play('rise', { fade: .02, speed: 1.4 }); b.u.uBlood.value = .6; h.form = { basic: { id: 'claw', kind: 'melee', el: 'blood', fx: 'claw', row: 1, name: 'Claw', m: { free: true, arc: 170, r: 1.35, dmg: 1.5, bleed: true }, attack: true } }; h.hp = Math.min(h.hpMax, h.hp + h.hpMax * .5); h.bless('horror', 'as', 40, sec); h.bless('horror2', 'speed', 35, sec);
    this.endForm = () => { this.endForm = null; if (h.body !== b) return; h.body = old; h.skin = null; Object.assign(old.st, b.st); old.root.visible = true; h.form = null; this.wardrobe.give(b); old.stain(1); this.vfx.gore(h.x, 1.1, h.z, 0, .01, 1); this.vfx.nova(h.x, h.z, 3, 'blood', .8); done(); }; this.after(sec, () => this.endForm?.());
  }
  /** The hero has grown, and so does everybody he has not met yet: the first temple alone is worth nine levels, and its guardian fell in a quarter of a minute. Whoever stands there already stays as he is. Not for a party (all of them must meet the same foes), nor where a test or a lair says how strong they are. */
  rise() { const p = this.place; if (!this.night || !p || p.town || p.lair || this.trial || this.walk || this.party) return; const N = night(baseOf(this.hero.save, p.id), this.night.n); if (N.lvl > this.lvl) { this.night = N; this.lvl = N.lvl; } }
  levelUp() { const h = this.hero; this.rise(); if (!this.live) return; this.vfx.pillar(h.x, h.z, 1.5, h.C.el, .6); this.watched(`Level ${h.save.lvl}`); this.sound('level', h.x, h.z, 1); this.speaker?.say('level_up', { after: .9 }); this.hud?.dirty(); this.circle(h, h.x, h.z, 3.4, (u) => this.shove(u, u.x - h.x, u.z - h.z, 8)); }
  /** Beyond the last level a hero grows by scars. He has something to say about those too. */
  scar(n) { const h = this.hero; if (!this.live) return; this.watched(`Scar ${n}`); this.sound('level', h.x, h.z, .7, .75); this.hud?.dirty(); }
  /** Velscour looks down, and the floor under the hero gives a little. No red ring or star: red on the floor means run. */
  watched(plate) { const h = this.hero; this.stage.quake(.42, h.x, h.z); this.vfx.nova(h.x, h.z, 3.4, 'phys', .45); this.fx.m.add({ type: M.crack, x: h.x, z: h.z, r: 2.6, c: [.30, .05, .03], a: .5, life: 1.6 }); this.hud?.rise(plate); }
  banner(t, css, s) { if (s >= 1.2) this.calledAt = this.t; this.hud?.banner(t, css, s); }
  // ------------------------------------------------------------------------------------------- things that are lent
  prop(n) { const m = this.props[n]?.pop(); if (m) { m.material.userData.u.uRimK.value = 0; this.stage.S.add(m); return m; } const g = this.wardrobe.ready[n]; if (!g) return null; const o = new THREE.Mesh(cutGeo(g, 255, 1), modelMaterial(g, { wounds: true })); o.material.userData.u.uRimK.value = 0; /* stone and wood have no light of the living (POP) */ o.castShadow = true; o.frustumCulled = false; this.borrowed.add(o); this.stage.S.add(o); return o; }
  /** A creature that belongs to a single moment (a signature, a spell): alive, on its own skeleton. at(dt, {x, y, z, yaw, pitch, scale, vx, vz}) moves it, play(clip) has it do something, end() sends it away. */
  beast(n, el, k = .35) {
    if (!this.wardrobe.has(n)) return null; const b = this.wardrobe.take(n), u = b.u, G = this; b.st.still = false; b.st.look = null; b.st.vx = b.st.vz = 0; b.st.pitch = b.st.roll = 0; if (el) { u.uTint.value.setRGB(...EL[el].c.map((v) => v * k)); u.uEdge.value.setRGB(...EL[el].c); u.uRimK.value = 2.2; } u.uGone.value = 0; let px, pz;
    return { b, at(dt, o) { const s = b.st; if (px !== undefined && dt > 0) { s.vx = (o.x - px) / dt; s.vz = (o.z - pz) / dt; } px = o.x; pz = o.z; Object.assign(s, o); b.update(dt); }, play(c, o) { if (b.rig?.clips[c]) b.rig.play(c, o); }, end(t = .3) { G.during(t, (dt, q) => { u.uGone.value = q / t; b.update(dt); }, () => G.wardrobe.give(b)); } };
  }
  unprop(n, m) { m.removeFromParent(); (this.props[n] ||= []).push(m); }
  ghost(m, el, k = .35) { const u = m.material.userData.u; u.uTint.value.setRGB(...EL[el].c.map((v) => v * k)); u.uEdge.value.setRGB(...EL[el].c); u.uGone.value = 0; u.uRimK.value = 2.2; }
  /** A boot on what lies here, and now and then the armour above it. */
  footfall(h) { this.sound(`${groundOf(this.place?.id)}_${Math.hypot(h.vx, h.vz) > 2.6 ? 'run' : 'walk'}`, h.x, h.z, .22); if (PLATED.has(h.cls || h.save.cls) && Math.random() < .3) this.sound('armour_move', h.x, h.z, .09); }
  /** A skill of the hero's that has a recording of its own (audio/library.js): true, and the book need not say it. */
  deed(s, list, x, z, v) { return !!this.audio?.deed?.(s, list, x - this.hero.x, z - this.hero.z, v); }
  phrase(list, x, z, v = 1) { this.audio?.phrase?.(list, x - this.hero.x, z - this.hero.z, v); }
  sound(n, x, z, v = 1, rate) { this.audio?.play(n, v, x === undefined ? 0 : x - this.hero.x, z === undefined ? 0 : z - this.hero.z, rate); }
  voice(u, what) {
    if (what !== 'idle') this.party?.sound?.(u, 'call', what, u);
    if (this.audio?.field?.voice(u, what)) return;
    if (what.startsWith('phase')) what = 'roar';
    this.audio?.voice(u.F?.voice || 'husk', what, u.x - this.hero.x, u.z - this.hero.z, u.scale); } voiceName(n, x, z, v) { this.audio?.voice('growl', n, x - this.hero.x, z - this.hero.z, 1.6 * v, true); }
  worth(it) { return worth(it); }
  /** A blow has touched a thing that breaks: whose, and from where. What comes of it: live/wreck.js. */
  smash(p, c, x, z) { if (this.party?.guest) return; this.wreck.struck(p, c, x, z); }
  open(p) { if (p.open) return; p.open = true; p.gone = false; this.sound('chest', p.x, p.z, .9); this.vfx.light(p.x, 1, p.z, 'holy', 26, 6, .8); this.fx.p.burst(p.x, .7, p.z, { n: 22, up: 1.2, v: [.6, 2.4], s: [.04, .1], c: EL.holy.c, life: [.6, 1.4], t: T.mote }); this.fx.b.add({ type: B.pillar, a: [p.x, 0, p.z], b: [p.x, 5, p.z], w: .7, c: EL.holy.c, k: .7, life: 1.2 }); this.vigil.emit('chest', p); if (this.vigil.curse.open(p)) return; this.loot.chest(p.x, p.z, this.lvl, this.loot.openChest()); }
  pray(p) { if (p.used) return; p.used = true; this.vigil.emit('pray', p); this.sound('shrine', p.x, p.z, .8); const [k, a, n] = pick([['dmg', 25, 'Shrine of Wrath'], ['as', 25, 'Shrine of Haste'], ['armor', 60, 'Shrine of the Warden'], ['speed', 30, 'Shrine of the Pilgrim'], ['crit', 18, 'Shrine of the Eye']]), h = this.hero; h.bless('shrine', k, a, 45); this.vfx.pillar(p.x, p.z, 1.4, 'holy', .7); this.vfx.nova(h.x, h.z, 2, 'holy', .6); this.banner(n, '#ffd98a', 1); }
  openPortal(x, z) { if (this.ship) ({ x, z } = this.ship.quay); const p = this.nav.free(x, z) || { x, z }; this.portal = { x: p.x, z: p.z, t: 0, ask: true, l: this.stage.lights.add({ x: p.x, z: p.z, y: 1.6, c: [1, .16, .10], p: 30, r: 11, flick: .2 }) }; this.fx.m.add({ type: M.pit, x: p.x, z: p.z, r: 1.9, c: [3.4, .3, .2], life: 0 }); this.fx.m.add({ type: M.spin, x: p.x, z: p.z, r: 1.5, c: [3, .5, .2], life: 0 }); this.vfx.nova(p.x, p.z, 4, 'blood', 1); this.sound('portal', p.x, p.z, 1); }
  // ------------------------------------------------------------------------------------------- the area
  async load(save, { seed = (Math.random() * 1e9) | 0, area = placeOf(save).id, progress = () => {} } = {}) {
    const land = await bring((PLACES[area] || PLACES.ruined_temple).kit), st = this.stage; this.vigil.clear(); this.clear(); const place = this.place = PLACES[area] || PLACES.ruined_temple, kit = place.kit; save.at = place.id; this.times = place.town ? 0 : fallen(save)[place.id] || 0; passing(save, place, this.times); this.night = night(this.trial || baseOf(save, place.id), (this.walk || this.times + 1 + (this.late || 0))); this.lvl = this.night.lvl; this.seed = seed; visit(kit, seed); const A = this.A = place.town ? (land?.lay || layTown)(seed) : place.train ? layTrain(seed, place.train) : place.siege ? laySiege(seed, place.siege) : place.ship ? layShip(seed, { ...place.ship, ...globalThis.SHIPPLAN }) : land?.lay ? land.lay(seed) : generate({ kit }, seed, this.party?.guest ? (this.party.world.field ? fieldKit(kit) : undefined) : this.noQuests || this.trial ? undefined : fieldOf(save, place)); this.nav = A.nav; this.shell(A); st.mood({ ...(MOODS[A.mood || kit] || MOODS.temple), pale: PALE.has(place.id), level: LEVEL.has(place.id) }); this.laws = new Laws(this); this.traits = null; const folk = [...new Set([...A.kit.packs.flatMap((p) => p.of.map((o) => o[0])), place.guardian])].filter(Boolean), needs = (k) => [...new Set([...FOES[k].do.flatMap((q) => q.strike?.[1].of || []), ...propsOf(FOES[k])])], soon = new Set(A.packs.filter((p) => Math.hypot(p.x - A.start.x, p.z - A.start.z) < 38).flatMap((p) => p.mix.of.map((o) => o[0]))), late = (this.needs = needs, this.whole) ? [] : place.siege ? called(A.siege.order, folk)[1] : place.ship ? roll(folk)[1] : folk.filter((k) => !soon.has(k)).sort((a, b) => (a === place.guardian) - (b === place.guardian)), here = folk.filter((k) => !late.includes(k)), names = [...new Set([...here, ...here.flatMap(needs), 'g_gib_meat', 'g_gib_ribs', 'g_gib_guts', 'g_gib_spine', 'g_gib_heart', 'g_gib_skull', 'l_gold_pile', 'l_life_flask'])]; if (place.siege) await enlist(this.wardrobe, here); if (place.ship) await muster(this.wardrobe, here); let n = 0, w = 0; const tell = () => progress((n / names.length) * .5 + w * .45);
    const [B2] = await Promise.all([buildArea(A, st, this.base, (q) => { w = q; tell(); }, this.whole), Promise.all(names.map((q) => this.wardrobe.fetch([q]).catch(() => {}).then(() => { n++; tell(); }))), this.arm(save)]); this.build = B2; this.sky = new Weather(st, A.sky || place.sky, this.audio); this.audio?.land(place); this.audio?.cast?.(place.id, folk.map((k) => FOES[k].voice || 'husk'), FOES[place.guardian]?.voice); if (!this.gibs.lump.length) this.gibs.build(); this.lamp ||= st.lights.add({ c: [1, .84, .66], p: 15, r: 8, soft: .35, halo: 0, y: 3.4 }); st.lights.all.add(this.lamp);
    await this.wear(save); const h = this.hero; if (place.town) h.body.wash(); h.x = A.start.x; h.z = A.start.z; h.yaw = Math.PI / 4; h.dead = false; h.dots.length = 0; h.hp = h.hpMax; h.mp = h.mpMax; h.busy = 0; h.vx = h.vz = 0; h.push = null; h.tgt = null; h.ff = null; h.shun = null; h.y = 0; h.spin = 0; h.whirl = 0; h.scale = 1; h.body.rig.layers.length = 0; this.friends = this.both = null; if (st.S.children.indexOf(h.body.root) < 0) st.S.add(h.body.root);
    this.packs = A.packs.map((p) => ({ ...p, up: false, rise: !place.train && this.rnd.chance(.42) })); this.route = this.plan(A); this.leg = 0; this.goal = null; this.field = null; this.fieldT = 0; this.brittle = []; this.spills = []; this.seen = new Uint8Array(this.nav.w * this.nav.h); st.at.set(h.x, 0, h.z); st.aim.copy(st.at); this.folk = folk; const most = {}; for (const q of A.kit.packs) for (const [k, , b] of q.of) most[k] = Math.max(most[k] || 0, b); this.chores = []; for (const n in this.wardrobe.ready) for (const f of this.wardrobe.warm(n, folk.includes(n) ? most[n] || 1 : 0, CREATURES[n])) f(); this.world(0); this.mind.begin(); this.vigil.begin(); this.wreck.begin(); this.town = place.town ? await new Town(this).begin() : null; this.train = place.train ? await new Train(this).begin() : null; this.siege = place.siege ? await new Siege(this).begin() : null; this.ship = place.ship ? await new Flight(this).begin() : null; this.briars = kit === 'barrow' ? new Briars(this) : kit === 'wilds' ? new Wilds(this) : land?.only ? new land.only(this) : null; this.quests = this.party?.guest || this.noQuests || this.trial ? null : new Quests(this); this.quests?.begin().catch((e) => console.warn('quests', e)); this.wayside = this.party?.guest || this.noWayside || this.trial || this.town || this.train || this.siege || this.ship || place.lair ? null : new Waysides(this); this.wayside?.begin(this.onlyWay).catch((e) => console.warn('waysides', e)); this.lord = A.lordfield && !this.party?.guest ? new Grateful(this) : null; this.lord?.begin().catch((e) => console.warn('the lord', e)); progress(1);
    const stream = () => this.stream(late, needs, most);
    if (this.siege || this.ship) (this.siege || this.ship).later = stream;
    else if (st.phone && !this.whole) this.pendingStream = stream;
    else stream();
    return this;
  }
  /** Whoever waits further in, and the furniture there: fetched while the hero already walks, nearest first, and made ready in the moments left over. */
  async stream(late, needs, most) {
    const B = this.build, L = late.slice(), chore = (f) => { if (this.build === B) this.chores.push(f); }, W = this.wardrobe, one = async () => { while (L.length && this.build === B) { const k = L.shift(); if (this.place.siege) await enlist(W, [k]).catch(() => {}); if (this.build !== B) return; if (this.place.ship) await muster(W, [k]).catch(() => {}); if (this.build !== B) return; await W.fetch(needs(k)).catch(() => {}); if (this.build !== B) return; await W.fetch([k]).catch(() => {}); if (this.build === B) for (const n of [...needs(k), k]) for (const f of W.warm(n, n === k ? most[k] || 1 : 0, CREATURES[n])) chore(f); } }; await Promise.all([B.stream(chore), one(), one()]);
  }
  /** What a class needs in the air and at its side: missiles, companions, the props of its great moments. */
  arm(save) { const sk = CLASS_SKILLS[save.cls].filter((k) => save.ranks[k.id]), sums = sk.filter((k) => k.m.sum).map((k) => MINIONS[k.m.sum]?.[0]).filter((n) => n && n !== 'self'); return Promise.all([openBook(save.cls, this), ...[...new Set([...(NEEDS[save.cls] || []), ...sums, ...MISSILE_MODELS(sk), ...(save.cls === 'slime_lord' ? ['beast_slime'] : [])])].map((n) => this.wardrobe.fetch([n]).catch(() => {}))]); }
  /** Another hero steps in, where the last one stood. */
  async wear(save, current = () => true) {
    const o = this.hero;
    if (o && o.save === save) {
      if (o.body.redress) await this.wardrobe.dress(o.body, save.gear);
      return o;
    }
    const b = await this.wardrobe.hero(save.cls, save.gear);
    if (!current() || this.hero !== o) { b.dispose(); return null; }
    if (o) { o.body.dispose(); if (o.sig?.m) this.unprop('w_frost_blade', o.sig.m); } const h = this.hero = this.stage.hero = new Hero(this, save, b); if (o) { h.x = o.x; h.z = o.z; h.yaw = o.yaw; } this.stage.S.add(b.root); if (this.vigil.ready) { this.vigil.madness.bind(h); this.vigil.weigh(); } return h; }
  /** Rooms in the order to walk them: the way through, with each side room taken as it is passed. */
  plan(A) { const out = [], done = new Set(), side = (r) => { for (const n of r.links) if (n.role === 'side' && !done.has(n)) { done.add(n); out.push(n); side(n); } }; for (const r of A.path) { done.add(r); out.push(r); if (r.role !== 'boss') side(r); } return out.slice(1); }
  clear() { this.audio?.hushLine?.(); this.audio?.field?.clear(); this.conversation = null; this.lord?.clear(); this.lord = null; this.wreck.clear(); this.wayside?.clear(); this.wayside = null; this.quests?.clear(); this.quests = null; this.town?.clear(); this.town = null; this.train?.clear(); this.train = null; this.siege?.clear(); this.siege = null; this.ship?.clear(); this.ship = null; this.briars?.clear(); this.briars = null; this.endForm?.(); for (const m of this.loose || []) m.removeFromParent(); this.loose?.clear(); if (this.hero?.wornShow) { this.hero.wornShow.end(0); this.hero.wornShow = null; } for (const q of 'fasr') this.fx[q].clear(); for (const f of this.foes) { if (f.lamp) this.stage.lights.remove(f.lamp); this.wardrobe.give(f.body); } for (const a of this.allies) { this.stage.lights.remove(a.lamp); this.wardrobe.give(a.body); } for (const c of this.corpses) this.wardrobe.give(c.body); const P = new Set(this.gibs.parts.map((p) => p.set)); this.gibs.clear(); for (const s of P) s.done?.(); this.loot.clear(); for (const s of this.caster.shots.slice()) this.caster.end(s, 0); for (const o of this.caster.orbits) for (const p of o.p) if (p.m) { p.m.removeFromParent(); p.m.material.dispose(); } this.caster.orbits.length = 0; for (const f of this.vfx.fields) this.stage.lights.remove(f.l); this.vfx.fields.length = 0; this.build?.dispose(); this.build = null; this.sky?.dispose(); this.sky = null; this.fx.m.clear(); this.fx.b.clear(); this.fx.t.all.length = 0; this.fx.p.n = 0; this.stage.lights.clear(); if (this.hero) { const S = this.hero.sig; if (S.m) this.unprop('w_frost_blade', S.m); this.hero.sig = { n: 0 }; this.hero.scale = 1; }
    this.chores = []; this.pendingStream = null;
    for (const m of this.borrowed) { m.removeFromParent(); m.material.dispose(); }
    this.borrowed.clear(); this.props = {};
    for (const [name, pool] of Object.entries(this.caster.free)) if (name !== 'arrow') {
      for (const m of pool) m.material.dispose();
      delete this.caster.free[name];
    }
    this.stage.post.lines.clear();
    if (this.hero) this.wardrobe.clear(this.hero.body);
    this.reset();
  }
  spawn(kind, x, z, lvl, o) { if (!this.wardrobe.has(kind)) { this.wardrobe.fetch([kind]).catch(() => {}); kind = this.folk.find((k) => this.wardrobe.has(k) && k !== this.place.guardian) || kind; } const f = new Foe(this, kind, x, z, lvl, o); this.foes.push(f); f.body.st.x = x; f.body.st.z = z; return f; }
  /** A sleeping pack goes back to where it came from. It is there again when somebody comes near. */
  fold(p) { for (const f of p.live) if (!f.dead) { f.dead = true; if (f.lamp) this.stage.lights.remove(f.lamp); const i = this.foes.indexOf(f); if (i >= 0) { this.wardrobe.give(f.body); this.foes.splice(i, 1); } } p.live = null; p.up = false; }
  /** Room for n more: whole packs that sleep out of sight step back for them, the farthest first. How much room there is then. */
  room(n) { const h = this.hero, far = (p) => Math.hypot(p.x - h.x, p.z - h.z), cap = this.stage.Q.foes; if (cap - this.foes.length < n) for (const p of this.packs.filter((p) => p.up && p.live?.length && far(p) > 26 && p.live.every((f) => !f.dead && f.asleep && f.dist(h) > 24)).sort((a, b) => far(b) - far(a))) { this.fold(p); if (cap - this.foes.length >= n) break; } return cap - this.foes.length; }
  pack(p) {
    if (!p.mix.of.every(([k]) => this.wardrobe.has(k))) return; const cap = this.stage.Q.foes, r = this.rnd, L = p.mix.of.flatMap(([k, a, b]) => Array.from({ length: b < 2 ? r.int(a, b) : Math.round(r.range(a, b) * horde(this.lvl)) }, () => k)); if (this.foes.length + L.length + (this.vigil?.arrivals.due || 0) > cap) return; p.up = true; p.live = []; const lvl = this.lvl + Math.floor(p.depth * 2), mark = p.elite ? r.pick(Object.keys(MARKS)) : null, main = L[L.length - 1]; L.forEach((k, i) => { const a = r.range(0, 6.28), d = i ? r.range(.8, 2.4 + L.length * .12) : 0, q = this.nav.free(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d, 3); if (!q) return; const lead = p.elite === 'unique' ? i === L.length - 1 : p.elite === 'champion' && k === main && i >= L.length - 3, f = this.spawn(k, q.x, q.z, lvl, { pack: p, ...(lead ? { champion: true, mark, three: p.elite === 'champion' } : {}) }); if (p.elite === 'champion' && lead) f.name = null; p.live.push(f); if (p.rise) { f.asleep = false; f.yaw = Math.atan2(this.hero.x - q.x, this.hero.z - q.z) + r.range(-.6, .6); const c = f.body.rig.clips.rise; if (c) { f.born = 9; f.body.root.visible = false; this.after(i * .09, () => { if (f.dead) return; f.body.root.visible = true; f.born = c.dur * .8; f.body.rig.play('rise', { fade: .001, speed: 1.15 }); }); } } }); traitOf(this, p); if (p.rise) this.voice(p.live[0] || { x: p.x, z: p.z }, 'wake');
  }
  // The guardian normally streams last. A short route can reach the arena
  // first, and a failed background fetch must not leave an empty arena.
  get waitingGuardian() {
    return !!this.guardianLoad && !this.boss && !this.over &&
      Math.hypot(this.A.boss.cx - this.hero.x, this.A.boss.cz - this.hero.z) < 8.5;
  }
  bossUp() {
    const kind = this.place.guardian;
    if (!kind) return;
    if (!this.wardrobe.has(kind)) {
      const load = this.guardianLoad ||= { next: 0, delay: 2 };
      if (this.t >= load.next) {
        load.next = Infinity;
        this.wardrobe.fetch([kind, ...this.needs(kind)]).catch(() => {
          if (this.guardianLoad !== load) return;
          load.next = this.t + load.delay;
          load.delay = Math.min(30, load.delay * 2);
        });
      }
      return;
    }
    this.guardianLoad = null; this.bossAt = this.t; this.vigil.hushed(); this.vigil.emit('bossup', {}); const E = this.A.end, B2 = this.A.boss, T0 = this.A.kit.throne || 3, p = this.nav.free(B2.cx - T0, B2.cz - T0) || E, f = this.boss = this.spawn(this.place.guardian, p.x, p.z, this.lvl + 2, { asleep: false }); f.yaw = Math.PI / 4; f.born = (f.body.rig.clips.rise?.dur || 3) * .9; f.body.rig.play('rise', { fade: .001 }); this.stage.quake(1); this.slowmo(.6, 1); this.hud?.boss(f); if (this.laws) { const L = BOSS.filter((b) => this.laws.boss[b.id]); if (L.length) this.after(this.place.rise ? 4.5 : 2.6, () => this.hud?.decree?.('It has learnt', L)); } if (this.place.rise) this.after(1.2, () => this.banner(this.place.rise, '#ffc0a8', .9)); this.audio?.music('boss'); this.after(.6, () => this.voice(f, 'roar')); this.speaker?.say('guardian_start', { after: 2.4 }); }
  /** What to do when nobody is left to fight. */
  errand(h, dt) {
    if (this.town) { const T = this.quests?.talk, q = this.town.goTo || (!T?.hold && !T?.eaves && (this.town.stop?.here || (this.town.must || this.town.beside(h)))) ? undefined : this.quests?.errand(h, dt); /* what has been begun at a counter is finished, spare gear is sold and flasks are bought before anybody is listened to, and whoever is wanted and stands beside the hero is dealt with before the hero turns away */ return q !== undefined ? q : this.town.errand(h, dt); } const W = (this.train || this.siege || this.ship)?.errand(h, dt); if (W !== undefined) { this.aim = this.train ? 'Through the train' : this.siege ? 'Holding the wall' : 'Keeping the ship afloat'; return W; }
    if (this.wreck.lesson.holds) { this.aim = 'Look: this breaks'; return null; } const go = (t) => h.toward(t), L = this.loot.want(h, this.over ? 40 : 12); if (L) { const o = h.toward(L, this.over ? 130 : 50), d = Math.hypot(L.x - h.x, L.z - h.z); if (this.fell !== L) { this.fell = L; this.far9 = !!L.it && d > 5; } if (this.over || this.far9) this.aim = 'Picking up what fell'; else this.aim ||= 'Clearing the way'; if (d < (L.dm ?? 1e9) - .4) { L.dm = d; L.dt = 0; } else L.dt = (L.dt || 0) + dt; if ((o.x || o.z) && L.dt < 7) return o; L.pass = this.t + 30; L.dt = 0; L.dm = 1e9; }          // no way there, or none that gets one nearer: let it lie, instead of standing here for ever
     for (const p of this.A.props) { if ((p.chest && !p.open) || ((p.shrine || p.m === 't_shrine') && !p.used)) { const d = Math.hypot(p.x - h.x, p.z - h.z); if (d < 13 && !((p.tired || 0) > 12) && (p === this.fond || this.near(p, h))) { this.fond = p; /* once chosen it stays chosen: on the threshold between two rooms he would turn round at every step */ const q = this.nav.free(p.x + .9, p.z + .9, 3) || p; if (d < 2 || (d < 3.4 && Math.hypot(q.x - h.x, q.z - h.z) < .45)) { h.face(p.x, p.z); if (p.chest) this.open(p); else this.pray(p); return null; } p.tired = (p.tired || 0) + dt; this.aim = p.chest ? 'To a chest' : 'To a shrine'; return go(q); } } }          // the nearest place to stand may be more than two metres from it: that has to do
    const J = this.wreck.lesson.way(dt); if (J) { this.aim = 'To something that breaks'; return go(J); }
    const K = this.lord?.errand(h); if (K !== undefined) { this.aim = 'To something very large'; return K; } const Q = this.quests?.errand(h, dt); if (Q !== undefined) return Q; const Y = this.wayside?.errand(h, dt); if (Y !== undefined) { this.aim = 'Seeing what it is'; return Y; }
    if (this.portal) { const d = Math.hypot(this.portal.x - h.x, this.portal.z - h.z); this.aim = 'To the portal'; if ((this.portal.t < 3.5 || this.choosing) && d <= 3.5) return null; return h.toward(this.portal, 1e9); }          // it stands where the guardian fell, and a promise may have led the hero back to the gate: the whole way is measured
    if (this.vigil.curse.on) { const p = this.vigil.curse.on.p; this.aim = 'Holding out at the chest'; return Math.hypot(p.x - h.x, p.z - h.z) > 3.4 ? h.toward(p) : null; }
    if (this.over) { this.aim = 'Waiting for the portal'; return null; } const b = this.wreck.urge(h, dt); if (b) { this.aim = 'Clearing the way'; return b; }
    if (this.waitingGuardian) { this.aim = 'Waiting for the guardian'; return null; }
    // A guardian that moved out of sight is no longer at the room centre.
    if (this.boss && !this.boss.dead && !this.place.lair) {
      this.aim = 'To the guardian';
      return h.toward(this.boss, 1e9);
    }
    let r = this.route[this.leg]; if (!r) return null; if (!this.goal || this.goal.r !== r) { const p = this.nav.free(r.cx, r.cz) || this.A.end; this.goal = { r, ...p, f: this.nav.field(p.x, p.z), t: 0 }; } const g = this.goal, d = Math.hypot(g.x - h.x, g.z - h.z); g.t += dt; this.aim = r.role === 'boss' ? 'To the guardian' : 'Clearing the way'; if (d < (r.role === 'boss' ? 2 : 3)) { this.leg = Math.min(this.route.length - 1, this.leg + 1); if (r.role !== 'boss') return null; } if (Math.hypot(h.x - (g.lx ?? 1e9), h.z - (g.lz ?? 1e9)) > .6) { g.lx = h.x; g.lz = h.z; g.s = 0; } else if ((g.s = (g.s || 0) + dt) > 2.5) { const a = rnd(0, 6.28), p = this.nav.free(h.x + Math.cos(a) * 1.5, h.z + Math.sin(a) * 1.5); if (p) { h.x = p.x; h.z = p.z; } g.s = 0; } const o = { x: 0, z: 0 }; this.nav.down(g.f, h.x, h.z, o); return o;
  }
  near(p, h) { const q = this.nav.free(p.x + .9, p.z + .9, 3); if (!q) return false; const a = Math.floor(q.x / U), b = Math.floor(q.z / U), c = Math.floor(h.x / U), d = Math.floor(h.z / U), A = this.A, r = A.at(a, b); return r === A.at(c, d) || (r < 1000 && this.route[this.leg - 1]?.id === r); }
  /** Shut in by something that was put down later, in a place no larger than a cupboard: a second of that, and one stands on the other side of it. */
  pocket(h) {
    if (this.train || this.siege || this.ship || h.dead) return; const N = this.nav, F = this.field, a = Math.floor(h.x / .5), b = Math.floor(h.z / .5); let n = 0; for (let z = -14; z <= 14 && n < 90; z++) for (let x = -14; x <= 14; x++) if (F[(b + z) * N.w + a + x] < 1e8) n++; if (n >= 90) { this.shut9 = 0; return; } if ((this.shut9 = (this.shut9 || 0) + 1) < 5) return; this.shut9 = 0;
    for (let r = 1; r < 14; r += .5) for (let k = 0; k < 24; k++) { const x = h.x + Math.cos(k * .2618) * r, z = h.z + Math.sin(k * .2618) * r, i = N.i(x, z); if (i >= 0 && N.g[i] && F[i] > 1e8) { h.x = x; h.z = z; this.goal = null; this.fieldT = 0; console.info('out of a pocket', this.place?.id, x | 0, z | 0); return; } }
  }
  // ------------------------------------------------------------------------------------------- every frame
  world(dt) { const h = this.hero; this.build.update(dt, h.x, h.z); this.sky?.update(dt, h.x, h.z); const S = this.audio?.score; if (S && !S.fix) { let n = 0; for (const f of this.foes) if (!f.asleep && !f.dead && Math.abs(f.x - h.x) + Math.abs(f.z - h.z) < 18) n += f.champion ? 3 : 1; S.heat = this.live ? Math.min(.8, n / 9) : 0; } }
  update(real) {
    if (!this.build) return; let dt = Math.min(.05, real); if (this.stop > 0) { this.stop -= real; dt *= .04; } else if (this.slo > 0) { this.slo -= real; dt *= this.sloK; } this.t += dt; const h = this.hero, st = this.stage; this.friends = [h, ...this.allies.filter((a) => a.way !== 'none')]; this.both = [...this.foes, h]; if ((this.scan = (this.scan || 0) - dt) <= 0) { this.scan = .4; this.brittle = this.A.breaks.filter((p) => !p.gone && Math.hypot(p.x - h.x, p.z - h.z) < 14); const R = 11, n = this.nav; for (let z = -R; z <= R; z++) for (let x = -R; x <= R; x++) if (x * x + z * z <= R * R) { const i = n.i(h.x + x, h.z + z); if (i >= 0) { this.seen[i] = this.seen[i + 1] = this.seen[i + n.w] = 1; } } }
    for (const d of this.dangers) d.left -= dt; if (this.dangers.length) this.dangers = this.dangers.filter((d) => d.left > 0); this.work(dt); if (!this.build) return; this.audio?.field?.tick(this, dt); if (this.live && (this.fieldT -= dt) <= 0) { this.fieldT = .25; this.field = this.nav.field(h.x, h.z, this.field, 26); this.pocket(h); }
    // The nearby packs and scenery are ready. Let the first picture reach the phone
    // before distant assets compete with the shader compiler and the opening uploads.
    if (this.live && this.pendingStream) {
      const start = this.pendingStream; this.pendingStream = null;
      const owner = this.build;
      soon(() => { if (this.build === owner) start(); });      // hidden, there is no next picture to wait for
    }
    if (this.party?.guest) {
      this.party.render(dt);
      this.caster.update(dt); this.vfx.update(dt); this.gibs.update(dt); this.dead(dt);
      this.town?.update(dt, real); this.train?.update(dt);
      this.floats=this.floats.filter(o=>(o.t+=real)<.95 || (o.on=false));
    } else {
    this.party?.step(dt);
    if (this.live) { for (const p of this.packs) { if (p.up) { if (p.live && Math.hypot(p.x - h.x, p.z - h.z) > 46 && p.live.every((f) => f.dead || f.asleep)) this.fold(p); continue; } const d = Math.hypot(p.x - h.x, p.z - h.z); if (p.rise ? d < 7.5 : d < 23) this.pack(p); } if (!this.boss && !this.over && Math.hypot(this.A.boss.cx - h.x, this.A.boss.cz - h.z) < 8.5) this.bossUp(); }
    h.wary(dt); h.think(dt);
    if (this.conversation?.partner && h.stopped && h.busy <= 0 && !h.dead && !h.lookAt) {
      const p = this.conversation.partner;
      h.lookAt = p;
      h.turn(Math.atan2(p.x - h.x, p.z - h.z), dt * 9);
    }
    for (const e of h.tick(dt)) if ((e === 'stepL' || e === 'stepR') && h.moving !== false) { this.vigil.madness.step(h); this.footfall(h); if (!st.gore.flow && this.bloodAt(h.x, h.z)) st.gore.splat(h.x + rnd(-.1, .1), h.z + rnd(-.1, .1), .16, .34, -h.yaw, SPLAT.foot, .6); }
    for (const f of this.foes.slice()) { if (f.dead) continue; f.think(dt); if (f.trait && !f.dead && !f.asleep && !(f.born > 0)) drive(this, f, dt); if (f.dead) continue; const far = f.dist(h) > 19; if (far && f.asleep && (f.skip = !f.skip)) continue; const E = f.tick(dt); if (f.dead) continue; for (const e of E.slice()) if (!f.dead) f.beat(e); } for (const a of this.allies.slice()) { a.think(dt); if (!a.gone) a.tick(dt); } if (st.gore.flow) st.gore.tread([h, ...this.foes, ...this.allies], this.corpses); if (GPU.has('bleed')) this.vfx.drip([h, ...this.foes, ...this.allies]);
    this.caster.update(dt); this.vfx.update(dt); this.gibs.update(dt); this.wreck.update(dt); this.dead(dt); this.loot.update(dt); this.laws?.update(dt); this.vigil.update(dt, real); this.quests?.update(dt, real); this.mind.update(dt); this.wayside?.update(dt, real); this.lord?.update(dt); this.town?.update(dt, real); this.train?.update(dt); this.siege?.update(dt, real); this.ship?.update(dt, real); this.briars?.update(dt); this.streakT -= dt; if (this.streakT <= 0) this.streak = 0; for (const o of this.floats) { o.t += real; o.pop *= Math.exp(-9 * real); } this.floats = this.floats.filter((o) => o.t < .95 || (o.on = false)); if (this.portal) this.door(dt);
    }
    const t = h.tgt && !h.tgt.dead ? h.tgt : null, k = 1 - Math.exp(-2.6 * real), lead = this.lead ||= { x: 0, z: 0 }; lead.x += ((t ? (t.x - h.x) * .28 : h.vx * .32) - lead.x) * k; lead.z += ((t ? (t.z - h.z) * .28 : h.vz * .32) - lead.z) * k;
    if (!this.pose && this.conversation) {
      const shot = this.conversation;
      st.aim.set(shot.aimX, shot.lift, shot.aimZ);
      if (shot.cut) st.at.copy(st.aim);
      st.zoom += (shot.zoom - st.zoom) * (1 - Math.exp(-5 * real));
      this.zoomNow = .22;
    } else if (!this.pose) { st.aim.set(h.x + clamp(lead.x, -2.6, 2.6), Math.min(3, h.y * .4), h.z + clamp(lead.z, -2.6, 2.6)); (this.siege || this.ship)?.look(st, real); this.briars?.look?.(st); this.quests?.look(st); this.wayside?.look(st); this.lord?.look(st); const tall = st.w < st.h ? 1.08 : this.place.id === 'throne_above' ? 1.15 : 1.10, want = this.boss ? tall : this.foes.reduce((a, f) => a + (!f.asleep && f.dist(h) < 11 ? 1 : 0), 0) > 7 ? .96 : .86; this.zoomNow = Math.max(0, (this.zoomNow || 0) - real); st.zoom += (want * ((this.train || this.siege || this.ship || this.briars)?.eye || 1) * (this.quests?.eye || 1) * (this.wayside?.eye || 1) * (this.lord?.eye || 1) * (this.userZoom || 1) - st.zoom) * (1 - Math.exp(-(this.zoomNow > 0 ? 14 : 1.6) * real));          // follows the fingers at once, and the fight at its leisure
    } if (this.chores.length) { const q = performance.now(); while (this.chores.length && performance.now() - q < 2.5) this.chores.shift()(); } if (st.gpu) this.wardrobe.rehearse(h.x, h.z); this.lamp.x = h.x + 1; this.lamp.z = h.z + 1; st.low = h.dead ? .28 : h.hp < h.hpMax * .3 ? (.14 + .07 * Math.sin(this.t * 7)) : 0; this.build.update(dt, h.x, h.z);
  }
  bloodAt(x, z) { return this.spills.some((s) => Math.hypot(s.x - x, s.z - z) < 1.6); }
  /** The doors still wait for an answer: whoever stands in the portal by chance must not be taken through unasked. */
  get choosing() { return [this.vigil.now, ...this.vigil.asks].some((q) => q?.id === 'doors'); }
  door(dt) {
    const p = this.portal, h = this.hero; p.t += dt;
    for (let i = 0; i < 3; i++) { const a = p.t * 5 + i * 2.1, r = 1.3 - (p.t * 1.7 + i * .33) % 1 * 1.1; this.fx.p.one({ x: p.x + Math.cos(a) * r, y: .1 + (1.3 - r) * 2, z: p.z + Math.sin(a) * r, vy: 1, s: .16, s1: .02, c: [3.4, .5, .2], a: .8, life: .5, t: i ? T.glow : T.ember, weak: true }); }
    // Build the choices after any last task (including a newly opened step).
    // A queued choice built when the guardian died could already be out of date.
    if (p.used || h.dead || p.t <= .6 || this.quests?.busy || this.loot?.collecting || this.vigil.curse?.on) return;
    if (p.ask) {
      if (this.quests?.pending) return;
      p.ask = false; this.vigil.doors();
    }
    if (p.t <= 2.5 || Math.hypot(h.x - p.x, h.z - p.z) >= 1.1 || this.choosing || this.quests?.pending) return;
    if (this.town && h.save.auto && !(h.manual > 0) && (this.town.stop || this.town.list.length)) return;
    p.used = true; this.sound('portal', h.x, h.z, 1); this.onPortal?.();
  }
}
export { newSave, SKILLS };
