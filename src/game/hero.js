// The hero: what they are made of, what they wear, and the mind that plays when nobody else does.
import { Unit } from './unit.js';
import { CLASSES } from '../data/classes.js';
import { SKILLS, range } from '../data/skills.js';
import { score } from '../data/items.js';
import { xpFor, scarFor, TOP } from '../data/scale.js';
import { sheet, blow, rankOf, costOf, waitOf, tune, gain } from './sheet.js';
import { Powers } from './powers.js';
import { drive, nailsOf } from './nails.js';
import { GROUP } from '../data/power.js';
import { plain as newSave, furnish, mend, spendOn, slotsFor, may, buildOf } from './outfitting.js';
import { SIG, ULT } from './signatures.js';
import { greatOf } from '../skills/books.js';
import { EL } from '../data/elements.js';

const rnd = (a, b) => a + (b - a) * Math.random(), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export { xpFor };
const HANDS_ON = new Set(['melee', 'whirl', 'nova', 'leap', 'dash', 'orbit', 'zone']);

export { nailsOf, newSave, furnish };

export class Hero extends Unit {
  constructor(G, save, body) { super(G, { hero: true, team: 0, r: .42, save, cls: save.cls, C: CLASSES[save.cls], body, kind: 'hero' }); this.cds = {}; this.smite = save.smite || 0; this.sig = { n: 0, t: 0, ...(SIG[save.cls].init?.() || {}) }; this.S = SIG[save.cls]; this.U = ULT[save.cls]; this.ward = 0; mend(save); if (save.autoSkills) this.spend(); this.loadout(); if (save.autoNails) drive(save); this.pow = new Powers(this); this.recalc(); this.hp = this.hpMax; this.mp = this.mpMax; this.ward = this.wardMax; this.idle = 0; this.gcd = 0; this.steps = 0; this.flaskT = 0; }
  get lvlV() { return this.save.lvl; }
  // ------------------------------------------------------------------------------------------- numbers
  /** Everything the hero is, added up anew (sheet.js). The shares of life and mana stay what they were. */
  recalc() {
    const s = this.save, was = this.hpMax > 1 ? this.hp / this.hpMax : 1, wasM = this.mpMax > 1 ? this.mp / this.mpMax : 1, o = this.o = sheet(s, this.C, this.pow.P, this.pow.live()), F = this.pow.F; this.lvl = s.lvl; this.hpMax = o.life; let mana = o.mana; if (F.has('aura')) mana *= 1 - .125 * Math.min(5, s.slots.filter((id) => SKILLS[id]?.kind === 'buff').length); this.mpMax = Math.max(1, Math.round(mana));
    this.wardMax = o.ward; this.armor = o.armor; this.res = o.res; this.crit = o.crit; this.critD = o.critD; this.as = o.as; this.speed = o.speed; this.leech = o.leech; this.regen = F.has('onlysteal') ? 0 : o.regen; this.mregen = o.mregen; this.cdr = o.cdr; this.area = o.area; this.thorns = o.thorns; this.block = o.block; this.evade = o.evade; this.find = o.find; this.plus = o.rank; this.reduce = o.reduce; this.hp = Math.min(this.hpMax, this.hpMax * was); this.mp = Math.min(this.mpMax, this.mpMax * wasM); this.sheet = { g: o.g };
  }
  /** Something worn, nailed or bargained has changed. */
  refresh() { this.pow.read(); this.recalc(); this.G.hud?.dirty(); }
  basicK() { return this.form?.basic || SKILLS[this.save.basic]; }
  /** Something else for a while. */
  change(k, d) { this.changed = { t: d, el: k.el }; this.body.tint(EL[k.el].c, .10); this.G.stage.post.wave(this.x, 1, this.z, .6, .4, .6); this.G.voiceName('roar', this.x, this.z, .7); }
  rank(k) { return rankOf(this.save, this.o, k); }
  /** The skill as this hero uses it: more missiles, longer, wider (sheet.js). */
  way(k) { return SKILLS[k.id] ? tune(this.o, SKILLS[k.id]) : k; }
  cost(k) { return costOf(this.o, k, this.rank(k)); }
  wait(k) { return waitOf(this.o, k); }
  /** What one hit of a skill does. */
  hit(k, L = this.rank(k) || 1) { let q = this.pow.bend(k); if (k.kind === 'summon' && this.pow.F.has('alpha')) q *= 1.5 * ((SKILLS[k.id]?.m.max || Math.max(SKILLS[k.id]?.m.n || 1, 2)) + this.o.n.calls); const [a, b] = blow(this.o, k, L); return [Math.max(1, Math.round(a * q)), Math.max(2, Math.round(b * q))]; }
  can(k) { return may(this.save, k); }
  spend() { spendOn(this.save); } loadout() { slotsFor(this.save); }
  learn(k) { if (!this.can(k)) return false; const s = this.save; s.pts--; s.ranks[k.id] = (s.ranks[k.id] || 0) + 1; if (s.ranks[k.id] === 1) { if (k.m.free && !s.basic) s.basic = k.id; else if (!k.m.free) { const i = s.slots.indexOf(null); if (i >= 0) s.slots[i] = k.id; } } this.G.hud?.dirty(); return true; }
  gain(xp) { const s = this.save; s.xp += Math.round(xp * this.o.xp); if (s.lvl >= TOP) { while (s.xp >= scarFor(s.scars)) { s.xp -= scarFor(s.scars); s.scars++; this.recalc(); this.G.scar?.(s.scars); } return; } let up = false; while (s.lvl < TOP && s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); s.lvl++; s.pts += 1 + (s.lvl % 2 === 0 ? 1 : 0); up = true; } if (up) { if (s.autoSkills) { this.spend(); this.loadout(); } if (s.autoNails) drive(s); this.pow.read(); this.recalc(); this.hp = this.hpMax; this.mp = this.mpMax; this.G.levelUp(); } }
  /** Is it better than what is worn? Put it on (auto) or in the bag. */
  take(it) { const s = this.save; if (s.autoGear && this.better(it) > .012) { const old = s.gear[it.slot]; this.wear(it); if (old && old.id > 9) this.stash(old); return true; } this.stash(it); return false; }
  /** By what share this would make the hero better. */
  better(it) { return gain(this.save, this.C, it, this.pow.P, buildOf(this.save)?.suits); }
  stash(it) { const b = this.save.bag; b.push(it); if (b.length > 40) { b.sort((x, y) => y.q - x.q || score(y) - score(x)); const x = b.pop(); this.save.gold += this.G.worth(x); } }
  wear(it) { this.save.gear[it.slot] = it; const i = this.save.bag.indexOf(it); if (i >= 0) this.save.bag.splice(i, 1); this.pow.read(); this.recalc(); if (it.suit || it.slot === 'weapon' || it.slot === 'offhand') { this.G.wardrobe.dress(this.skin || this.body, this.save.gear); if (this.G.fx) { const e = this.G.vfx; e.p.burst(this.x, 1, this.z, { n: 16, r: .5, v: [.4, 1.6], vy: [.4, 1.4], s: [.04, .10], c: [2.6, 2.1, 1.2], life: [.4, .9], t: 34 }); } } this.G.hud?.dirty(); }
  // ------------------------------------------------------------------------------------------- playing
  ready(k) { if (!k || (this.cds[k.id] || 0) > 0) return false; const F = this.pow.F, g = GROUP[k.kind]; if (F.has('silence') && g === 'word') return false; if (F.has('alone') && k.kind === 'summon') return false; return F.has('bloodmagic') ? this.hp > this.lifeCost(k) + this.hpMax * .12 : this.mp >= this.cost(k); }
  lifeCost(k) { return this.cost(k) / Math.max(1, this.mpMax) * this.hpMax * .16; }
  /** Use a skill now if possible. */
  use(k, x, z, target) {
    if (!k || this.dead || this.busy > 0 || this.stun > 0 || !this.ready(k)) return false; const G = this.G, L = Math.max(1, this.rank(k)); if (this.pow.F.has('bloodmagic')) this.hp -= this.lifeCost(k); else this.mp -= this.cost(k); const cd = this.wait(k), q = this.way(k); if (cd) { this.cds[k.id] = cd; (this.cdm ||= {})[k.id] = cd; } this.busy = G.caster.start(this, q, L, x, z, target); this.vx *= .3; this.vz *= .3; this.S.cast?.(this, k, G); if (!k.m.free && this.S.per === 'cast') this.charge(1, k); this.fought = 0; this.pow.used(k, target, x, z); return true;
  }
  charge(n, k, x, z) { if (this.sig.busy) return; const f = (this.sigF || 0) + n * this.o.sig, whole = Math.floor(f + 1e-6); this.sigF = f - whole; this.sig.n = Math.min(this.S.need, this.sig.n + whole); if (k) this.S.mark?.(this, k); if (this.sig.n >= this.S.need && !this.sig.wait) { this.sig.wait = true; this.G.after(.35, () => { this.sig.wait = false; if (this.dead) return; const t = this.G.toughest(this, 10); if (!t && !this.S.any) return; this.sig.n = 0; this.G.banner(this.S.name, EL[this.S.el].css, .9); this.G.vigil.emit('sig', {}); this.S.go(this, this.G, t || this); this.pow.fire('sig', { t, u: t, el: this.S.el, x: t?.x, z: t?.z }); }); } }
  ult() { if (this.smite < 100 || this.dead) return false; const G = this.G, t = G.crowd(this, 9) || this; this.smite = 0; this.busy = .9; this.safe = 1.2; { const L = greatOf(this.cls), R = this.body.rig; if (L?.clip) { R.learn('great', L.clip); R.play('great', { fade: .06 }); this.busy = Math.max(.9, L.clip.dur * .9); } else R.play('raise', { fade: .06, speed: .9 }) || R.play('cast'); } this.face(t.x, t.z); G.ultimate(this, this.U, t); G.vigil.emit('ult', {}); this.pow.fire('ult', { t, u: t, el: this.U.el, x: t.x, z: t.z }); return true; }
  flask() { const s = this.save, F = this.pow.F; if (F.has('noflask') || s.flasks <= 0 || (this.flaskT > 0 && !(F.has('glutton') && this.flaskT < 2.8)) || this.hp >= this.hpMax * .95) return false; s.flasks--; this.flaskT = 4; const G = this.G; G.every(1.4, .14, () => G.mend(this, this.hpMax * .055 * this.o.flask * (G.laws?.on.dry ? .5 : 1), true, 'drink')); G.vigil.emit('flask', {}); this.pow.fire('flask', {}); G.vfx.heal(this); G.sound('drink', this.x, this.z, .6); this.body.rig.play('drink', { fade: .1 }); return true; }
  think(dt) {
    const G = this.G, s = this.save; for (const k in this.cds) this.cds[k] -= dt; this.busy -= dt; this.flaskT -= dt; if (this.dead) return; this.pow.tick(dt); if (this.dead) return; this.hp = Math.min(this.hpMax, this.hp + this.regen * dt); this.mp = Math.min(this.mpMax, this.mp + this.mregen * dt); this.fought = (this.fought || 0) + dt; this.S.tick?.(this, dt, G); if (this.S.fade && this.sig.n && this.fought > this.S.fade) this.sig.n = 0; const C = this.changed; if (this.cls !== 'slime_lord') this.scale += ((C ? 1.25 : 1) - this.scale) * Math.min(1, dt * 5); if (C && (C.t -= dt) <= 0) { this.changed = null; this.body.tint([0, 0, 0]); } const cap = this.whirl > 0 ? .9 : 1; if (this.push) { const p = this.push; G.nav.move(this, p.x * dt, p.z * dt); p.x *= Math.exp(-8 * dt); p.z *= Math.exp(-8 * dt); if (Math.hypot(p.x, p.z) < .3) this.push = null; }
    const I = G.input; this.lookAt = null; if (this.stun > 0) { this.vx = this.vz = 0; return; } let mx = 0, mz = 0, hand = false;
    if (I.mx || I.mz) { mx = I.mx; mz = I.mz; hand = true; I.to = null; this.manual = 1.6; } else if (I.to) { const dx = I.to.x - this.x, dz = I.to.z - this.z, d = Math.hypot(dx, dz); if (d < .4 || I.to.t > 6) I.to = null; else { I.to.t += dt; if (G.nav.clear(this.x, this.z, I.to.x, I.to.z)) { mx = dx / d; mz = dz / d; } else { if (!I.to.f) I.to.f = G.nav.field(I.to.x, I.to.z, null, 60); G.nav.down(I.to.f, this.x, this.z, G.vo); mx = G.vo.x; mz = G.vo.z; if (!mx && !mz) I.to = null; } hand = true; this.manual = .5; } } this.manual = Math.max(0, (this.manual || 0) - dt);
    if (I.cast) { const k = I.cast; I.cast = null; const t = G.nearest(this, this.x, this.z, 12), a = I.aim; if (k === 'ult') this.ult(); else if (k === 'flask') this.flask(); else { const p = a || t || { x: this.x + Math.sin(this.yaw) * 5, z: this.z + Math.cos(this.yaw) * 5 }; if (!this.use(k, p.x, p.z, t)) I.next = { k, t: .4 }; } } if (I.next) { I.next.t -= dt; const t = G.nearest(this, this.x, this.z, 12), p = t || this; if (this.use(I.next.k, p.x, p.z, t) || I.next.t < 0) I.next = null; }
    if (s.auto && !hand && G.live) { const w = this.auto(dt); if (w) { mx = w.x; mz = w.z; } } else if (!s.auto && !hand && this.busy <= 0 && G.live) { const t = G.nearest(this, this.x, this.z, 12), b = this.basicK(); if (I.fire && t) { const g = this.dist(t) - this.r - t.r; if (g < range(b)) this.use(b, t.x, t.z, t); else { const o = this.toward(t); mx = o.x; mz = o.z; } } }
    if (this.busy > 0 && !(this.whirl > 0)) { this.vx *= Math.exp(-10 * dt); this.vz *= Math.exp(-10 * dt); this.idle = 0; return; }
    const v = this.speed * (1 - this.slow) * cap * (this.charging ? 1.6 : 1), e = 1 - Math.exp(-13 * dt); this.vx += (mx * v - this.vx) * e; this.vz += (mz * v - this.vz) * e; const sp = Math.hypot(this.vx, this.vz), x0 = this.x, z0 = this.z; if (sp > .05) { const n = Math.ceil(sp * dt / .3); for (let i = 0; i < n; i++) G.nav.move(this, this.vx * dt / n, this.vz * dt / n); } if (sp > .4 && !this.spin) this.turn(Math.atan2(this.vx, this.vz), dt * 12); this.stopped = sp < .25 || Math.hypot(this.x - x0, this.z - z0) < sp * dt * .2; if (sp < .3) this.idle += dt; else this.idle = 0;
  }
  toward(t) { const G = this.G, o = { x: 0, z: 0 }, dx = t.x - this.x, dz = t.z - this.z, d = Math.hypot(dx, dz) || 1; if (G.nav.clear(this.x, this.z, t.x, t.z)) { o.x = dx / d; o.z = dz / d; return o; } if (!this.ff || this.ff.t !== t || G.t - this.ff.at > .5) this.ff = { t, at: G.t, f: G.nav.field(t.x, t.z, this.ff?.f, 50) }; G.nav.down(this.ff.f, this.x, this.z, o); return o; }
  /** What could be used now, the longest unused first: nobody wants to watch one button being pressed. */
  choices() {
    const G = this.G, s = this.save, L = (this.lately ||= {}); if (this.wove > 0 && this.mp < this.mpMax * .85 && this.tgt && !this.tgt.F?.boss) { this.wove = 0; return []; }
    let dear = 0; const O = []; for (const id of s.slots) { const k = SKILLS[id]; if (!k) continue; const m = this.pow.F.has('bloodmagic') ? 0 : this.cost(k); if ((this.cds[id] || 0) < 1.5) dear = Math.max(dear, m); if (this.ready(k) && G.t - (L[id] ?? -99) > 1.7) O.push([G.t - (L[id] ?? G.t - 12) + k.row * 2.2, k, m]); }
    return O.filter((o) => o[2] >= dear * .8 || this.mp > dear * 1.25 || this.mp > this.mpMax * .7).sort((a, b) => b[0] - a[0]).map((o) => o[1]);
  }
  /** The mind that plays. Returns where to walk, or nothing. */
  auto(dt) {
    const G = this.G, s = this.save; if (this.hp < this.hpMax * .42) this.flask(); if (this.busy > 0 && !(this.whirl > 0)) return null;
    // out of the way of what is about to land
    const D = G.danger(this.x, this.z, .5); if (D && this.safe <= 0 && D.left < .75 && D.left > .05) { const a = Math.atan2(this.x - D.x, this.z - D.z) || .1; for (const q of [0, .7, -.7, 1.4, -1.4]) { const X = Math.sin(a + q), Z = Math.cos(a + q); if (G.nav.ok(this.x + X * 1.6, this.z + Z * 1.6)) { this.dodging = .25; return { x: X, z: Z }; } } }
    const near = G.around(this, this.x, this.z, 12).filter((u) => !u.asleep || this.dist(u) < 8.5), see = near.filter((u) => G.nav.clear(this.x, this.z, u.x, u.z)); let t = this.tgt && !this.tgt.dead && see.includes(this.tgt) && this.dist(this.tgt) < 9 ? this.tgt : null; if (!t || (this.pick = (this.pick || 0) - dt) < 0) { this.pick = .5; let b = 1e9; for (const u of see) { const v = this.dist(u) - (u.champion ? 2.5 : 0) - (u.F?.keeps ? 1.2 : 0) - (u === t ? 1 : 0) + (u.fuse > 0 ? 4 : 0); if (v < b) { b = v; t = u; } } } if (!t && G.field) for (const u of near) { const w = G.field[G.nav.i(u.x, u.z)]; if (w < 13 && !(this.shun?.u === u && this.shun.t > G.t)) { t = u; break; } } this.tgt = t; if (t && this.stopped !== false && !see.includes(t)) { if ((this.jam = (this.jam || 0) + dt) > 1.5) { this.shun = { u: t, t: G.t + 9 }; this.jam = 0; this.tgt = t = null; } } else this.jam = 0;
    if (t) {
      this.lookAt = t; const gap = this.dist(t) - this.r - t.r, crowd = G.around(this, this.x, this.z, 4).length, thick = G.around(this, t.x, t.z, 3).length, clear = see.includes(t), boss = t.F?.boss; if (this.smite >= 100 && (crowd >= 4 || t.champion || boss) && clear) { this.ult(); return null; }
      if (clear) { if (!this.form) for (const k of this.choices()) { const R = range(k); let ok = gap < R * .95, P = t; switch (k.kind) { case 'buff': ok = (thick > 2 || boss || t.champion) && !Object.values(this.blessings).some((b) => b.k?.id === k.id && b.t > 1.5); break; case 'summon': ok = G.allies.filter((a) => a.key === k.id).length < (this.way(k).m.max || Math.max(k.m.n || 1, 2)); break; case 'heal': ok = this.hp < this.hpMax * .62; break; case 'nova': case 'orbit': case 'whirl': ok = crowd >= (this.mp > this.mpMax * .6 ? 2 : 3) || ((boss || t.champion) && gap < R); break; case 'aoe': case 'rain': case 'zone': case 'strike': case 'wall': case 'cyclone': ok = gap < R && (thick >= 2 || boss || t.champion || this.mp > this.mpMax * .8); if (k.m.follow) ok = crowd >= 2; break; case 'curse': ok = gap < R && (thick >= 3 || boss || t.champion) && !Object.keys(t.hexes).length; break; case 'leap': ok = gap < R && gap > 2 && (thick >= 2 || t.champion || boss); break; case 'dash': ok = gap < R && gap > 1.6; break; case 'blink': ok = k.m.nova ? gap < R && gap > 2 : crowd >= 4 && this.hp < this.hpMax * .4; if (!k.m.nova && ok) { const a = Math.atan2(this.x - t.x, this.z - t.z); P = G.nav.free(this.x + Math.sin(a) * 6, this.z + Math.cos(a) * 6) || t; } break; case 'trap': ok = gap < 6 && thick >= 2; break; case 'corpse': ok = gap < R && G.corpses.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 4); break; case 'melee': ok = gap < R; break; case 'beam': case 'chain': ok = gap < R && (thick >= 2 || this.mp > this.mpMax * .5); break; case 'fissure': ok = gap < 6; break; } if (ok && this.use(k, P.x, P.z, t)) { this.lately[k.id] = G.t; this.wove = 1; return null; } }
        const b = this.basicK(); if (gap < range(b) * .96) { const near2 = HANDS_ON.has(b.kind); if (!near2 && crowd >= 3 && gap < 2.2 && (this.back = (this.back || 0) - 1) < -1) { const a = Math.atan2(this.x - t.x, this.z - t.z); if (G.nav.ok(this.x + Math.sin(a) * 2, this.z + Math.cos(a) * 2)) { this.retreat = .45; this.back = 3; } } if (this.retreat > 0) { this.retreat -= dt; const a = Math.atan2(this.x - t.x, this.z - t.z); return { x: Math.sin(a), z: Math.cos(a) }; } if (this.use(b, t.x, t.z, t)) return null; if (this.whirl > 0) return this.toward(t); return null; } } return this.toward(t);
    }
    return G.errand(this, dt);
  }
}
